// Reads an RFQ in the browser: PDF, Word (.docx), Excel (.xlsx), text and images.
// Nothing is uploaded anywhere: the text (or page pictures of a scanned PDF) is handed to Claude.
import { unzipSync, strFromU8 } from 'fflate'

export type ReadFile = { name: string; kind: 'pdf' | 'docx' | 'xlsx' | 'text' | 'image'; text: string; pages?: number; images: Blob[]; note?: string }

const xml = (s: string) => new DOMParser().parseFromString(s, 'application/xml')

async function readPdf(f: File, maxImages: number): Promise<ReadFile> {
  const pdfjs = await import('pdfjs-dist')
  // Run the PDF parser on the page itself (no Web Worker): works inside sandboxed frames.
  const g = globalThis as unknown as { pdfjsWorker?: unknown }
  if (!g.pdfjsWorker) g.pdfjsWorker = await import('pdfjs-dist/build/pdf.worker.min.mjs')
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await f.arrayBuffer()), isEvalSupported: false }).promise
  const out: string[] = []
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i)
    const tc = await page.getTextContent()
    let line = '', lastY: number | null = null
    const lines: string[] = []
    for (const it of tc.items as { str?: string; transform?: number[]; hasEOL?: boolean }[]) {
      if (typeof it.str !== 'string') continue
      const y = it.transform?.[5] ?? 0
      if (lastY !== null && Math.abs(y - lastY) > 3) { lines.push(line); line = '' }
      line += (line && !line.endsWith(' ') ? ' ' : '') + it.str
      lastY = y
      if (it.hasEOL) { lines.push(line); line = ''; lastY = null }
    }
    if (line) lines.push(line)
    out.push(`--- page ${i} ---\n` + lines.map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n'))
  }
  const text = out.join('\n')
  const words = text.replace(/--- page \d+ ---/g, '').trim().length
  const images: Blob[] = []
  let note: string | undefined
  // A scanned PDF has (almost) no text: send pictures of its first pages instead.
  if (words < 60 * doc.numPages && maxImages > 0) {
    for (let i = 1; i <= Math.min(doc.numPages, maxImages); i++) {
      const page = await doc.getPage(i)
      const vp = page.getViewport({ scale: 1 })
      const scale = Math.min(2, 1600 / Math.max(vp.width, vp.height))
      const v = page.getViewport({ scale })
      const c = document.createElement('canvas'); c.width = v.width; c.height = v.height
      await page.render({ canvasContext: c.getContext('2d')!, viewport: v }).promise
      const b = await new Promise<Blob | null>(r => c.toBlob(r, 'image/jpeg', 0.85))
      if (b) images.push(b)
    }
    note = images.length < doc.numPages ? `scanned: first ${images.length} of ${doc.numPages} pages sent as pictures` : 'scanned: pages sent as pictures'
  }
  return { name: f.name, kind: 'pdf', text, pages: doc.numPages, images, note }
}

function readDocx(buf: Uint8Array, name: string): ReadFile {
  const z = unzipSync(buf, { filter: f => /^word\/(document|header\d*|footer\d*)\.xml$/.test(f.name) })
  const parts = Object.keys(z).sort((a, b) => (a.includes('document') ? -1 : b.includes('document') ? 1 : a.localeCompare(b)))
  const text = parts.map(k => {
    const d = xml(strFromU8(z[k]))
    const body: string[] = []
    const walk = (n: Element) => {
      for (const c of Array.from(n.children)) {
        const tag = c.localName
        if (tag === 'tbl') { body.push(Array.from(c.getElementsByTagNameNS('*', 'tr')).map(tr => Array.from(tr.getElementsByTagNameNS('*', 'tc')).map(tc => Array.from(tc.getElementsByTagNameNS('*', 't')).map(t => t.textContent).join('').trim()).join(' | ')).join('\n')) }
        else if (tag === 'p') { const s = Array.from(c.getElementsByTagNameNS('*', 't')).map(t => t.textContent).join(''); if (s.trim()) body.push(s) }
        else walk(c)
      }
    }
    if (d.documentElement) walk(d.documentElement)
    return body.join('\n')
  }).join('\n')
  return { name, kind: 'docx', text, images: [] }
}

function readXlsx(buf: Uint8Array, name: string): ReadFile {
  const z = unzipSync(buf, { filter: f => /^xl\/(sharedStrings|workbook)\.xml$|^xl\/worksheets\/sheet\d+\.xml$|^xl\/_rels\/workbook\.xml\.rels$/.test(f.name) })
  const ss = z['xl/sharedStrings.xml'] ? Array.from(xml(strFromU8(z['xl/sharedStrings.xml'])).getElementsByTagNameNS('*', 'si')).map(si => Array.from(si.getElementsByTagNameNS('*', 't')).map(t => t.textContent).join('')) : []
  const names: Record<string, string> = {}
  if (z['xl/workbook.xml'] && z['xl/_rels/workbook.xml.rels']) {
    const rels: Record<string, string> = {}
    for (const r of Array.from(xml(strFromU8(z['xl/_rels/workbook.xml.rels'])).getElementsByTagNameNS('*', 'Relationship'))) rels[r.getAttribute('Id') ?? ''] = (r.getAttribute('Target') ?? '').replace(/^\/?xl\//, '')
    for (const s of Array.from(xml(strFromU8(z['xl/workbook.xml'])).getElementsByTagNameNS('*', 'sheet'))) {
      const rid = s.getAttribute('r:id') ?? s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') ?? ''
      if (rels[rid]) names['xl/' + rels[rid]] = s.getAttribute('name') ?? ''
    }
  }
  const sheets = Object.keys(z).filter(k => k.includes('worksheets/')).sort((a, b) => parseInt(a.replace(/\D/g, '')) - parseInt(b.replace(/\D/g, '')))
  const text = sheets.map(k => {
    const rows = Array.from(xml(strFromU8(z[k])).getElementsByTagNameNS('*', 'row')).map(r => Array.from(r.getElementsByTagNameNS('*', 'c')).map(c => {
      const t = c.getAttribute('t'), v = c.getElementsByTagNameNS('*', 'v')[0]?.textContent ?? ''
      if (t === 's') return ss[+v] ?? ''
      if (t === 'inlineStr') return Array.from(c.getElementsByTagNameNS('*', 't')).map(x => x.textContent).join('')
      return v
    }).map(s => s.trim()).filter(Boolean).join(' | ')).filter(Boolean)
    return `--- sheet ${names[k] || k.replace(/\D/g, '')} ---\n` + rows.join('\n')
  }).join('\n')
  return { name, kind: 'xlsx', text, images: [] }
}

export async function readRfqFile(f: File, maxImages: number): Promise<ReadFile> {
  const n = f.name.toLowerCase()
  if (n.endsWith('.pdf') || f.type === 'application/pdf') return readPdf(f, maxImages)
  if (n.endsWith('.docx')) return readDocx(new Uint8Array(await f.arrayBuffer()), f.name)
  if (n.endsWith('.xlsx') || n.endsWith('.xlsm')) return readXlsx(new Uint8Array(await f.arrayBuffer()), f.name)
  if (/^image\/(jpeg|png|webp|gif)$/.test(f.type)) return { name: f.name, kind: 'image', text: '', images: [f] }
  if (n.endsWith('.doc') || n.endsWith('.xls')) throw new Error('old-office')
  return { name: f.name, kind: 'text', text: await f.text(), images: [] }
}
