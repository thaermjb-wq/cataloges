// My Maps: the academy's summarising tool. Master maps generated from the content, maps generated
// from a question, and personal cheat sheets that keep their notes when the academy's version changes.
import { useEffect, useMemo, useRef, useState } from 'react'
import { saveFile, saveMsg } from '../lib/save'
import { useLang } from '../i18n'
import { MASTER_KEYS, MASTER_TITLE, masterMap, type MasterKey } from '../content/masterMap'
import { retrieve } from '../content/knowledge'
import { structMap } from '../lib/structMap'
import { DEEP } from '../content/deep'
import { combine, countNodes, deleteMap, fingerprint, ids, saveMap, updateMap, useMaps, type MapNode, type SavedMap } from '../lib/maps'
import { getCapability, type SampleFn } from '../lib/teacher'
import { useMemory } from '../lib/memory'
import { markNodesSeen, newNodes } from '../content/updates'
import Icon, { hasIcon } from './Icon'
import AddBS from './AddBS'
import { nodeDetail } from '../lib/nodeDetail'

type L = 'en' | 'ar'
const TX = {
  en: {
    level: 'Summary level', l1: 'Overview', l2: 'Key points', l3: 'Full detail', revise: 'Revision mode', present: 'Present', svg: 'SVG', png: 'PNG', pdf: 'PDF',
    customer: 'Customer-facing export (leaves out personal notes and RFQ lessons)', save: 'Save as my cheat sheet', saved: 'Saved to Cheat sheets', open: 'Open',
    expandAll: 'Expand all', collapse: 'Collapse', reveal: 'Tap a node to reveal its explanation.', revealed: (a: number, b: number) => `${a} of ${b} revealed`,
    ask: 'Ask anything the academy teaches: a facility, a product, a market, a standard, a comparison…', gen: 'Make the map', genning: 'Building the map…',
    noAi: 'Claude is not available here, so the map is built from the academy\'s own content: the in-depth chapters (summary, main points, key facts, what it means for an Ex supplier, related chapters), the facility knowledge when you name facilities or skids, otherwise a keyword match.',
    fromAi: 'Built by the AI from the academy\'s resources first. [R] academy resources, [G] general knowledge. Check before you rely on it.',
    fromLocal: 'Built from the academy\'s own content (in-depth chapters, facility knowledge or a keyword match).', empty: 'Nothing in the academy matches that yet. Try other words.',
    sheets: 'My cheat sheets', none: 'No cheat sheets yet. Save any master map, lecture map or generated map, then add your own notes here.',
    nodes: 'nodes', rev: 'rev', del: 'Delete', delSure: 'Delete for good?', rename: 'Rename', combine: 'Combine the selected into one sheet', combineName: 'Customer visit summary',
    note: 'My note on this node', notePh: 'Your own words: what to remember, a customer\'s question, a part number…', hide: 'Hide this branch', unhide: 'Show this branch', star: 'Mark important', unstar: 'Unmark',
    outdated: 'The academy has updated this map since you saved it.', update: 'Update the map, keep my notes', updated: 'Updated. Your notes, stars and hidden branches were kept.',
    hist: 'History', hiddenN: (n: number) => `${n} hidden`, prev: 'Previous', next: 'Next', exit: 'Exit', paper: 'Paper',
    sugg: ['Compare a GOSP, a gas plant and a refinery for LCS opportunities', 'What does a tank farm need electrically, area by area?', 'Ex d vs Ex e vs Ex i in one map', 'Cable tray: how to choose type, material and size'],
    learned: 'What the academy learned', learnedQ: 'questions answered',
    freshN: (n: number) => `${n} new branches since your last visit, from the latest update (marked NEW). Branches with new content open automatically.`, markSeen: 'Mark as seen',
  },
  ar: {
    level: 'مستوى التلخيص', l1: 'نظرة عامة', l2: 'النقاط الرئيسية', l3: 'التفاصيل كاملة', revise: 'وضع المراجعة', present: 'عرض تقديمي', svg: 'SVG', png: 'PNG', pdf: 'PDF',
    customer: 'تصدير للعميل (بدون ملاحظاتي الشخصية ودروس طلبات العروض)', save: 'احفظها في ملخصاتي', saved: 'حُفظت في الملخصات', open: 'افتح',
    expandAll: 'افتح الكل', collapse: 'اطوِ', reveal: 'انقر أي عقدة لكشف شرحها.', revealed: (a: number, b: number) => `كُشف ${a} من ${b}`,
    ask: 'اسأل عن أي شيء تدرّسه الأكاديمية: منشأة، منتج، سوق، مواصفة، مقارنة…', gen: 'اصنع الخريطة', genning: 'جارٍ بناء الخريطة…',
    noAi: 'Claude غير متاح هنا، فتُبنى الخريطة من محتوى الأكاديمية: الفصول المعمّقة (الملخص والنقاط الرئيسية والحقائق وما يعنيه لمورد Ex والفصول ذات الصلة)، ومعرفة المنشآت عند ذكر منشآت أو وحدات، وإلا فمطابقة الكلمات.',
    fromAi: 'بناها الذكاء الاصطناعي من مصادر الأكاديمية أولًا. [R] مصادر الأكاديمية، [G] معرفة عامة. راجعها قبل الاعتماد عليها.',
    fromLocal: 'بُنيت من محتوى الأكاديمية (الفصول المعمّقة أو معرفة المنشآت أو مطابقة الكلمات).', empty: 'لا شيء في الأكاديمية يطابق ذلك بعد. جرّب كلمات أخرى.',
    sheets: 'ملخصاتي', none: 'لا ملخصات بعد. احفظ أي خريطة رئيسية أو خريطة محاضرة أو خريطة مولّدة، ثم أضف ملاحظاتك هنا.',
    nodes: 'عقدة', rev: 'إصدار', del: 'احذف', delSure: 'حذف نهائي؟', rename: 'إعادة تسمية', combine: 'اجمع المحدد في ملخص واحد', combineName: 'ملخص زيارة عميل',
    note: 'ملاحظتي على هذه العقدة', notePh: 'بكلماتك: ما تريد تذكره، سؤال عميل، رقم قطعة…', hide: 'أخفِ هذا الفرع', unhide: 'أظهر هذا الفرع', star: 'علّمها مهمة', unstar: 'أزل العلامة',
    outdated: 'حدّثت الأكاديمية هذه الخريطة منذ حفظتها.', update: 'حدّث الخريطة واحتفظ بملاحظاتي', updated: 'تم التحديث. بقيت ملاحظاتك وعلاماتك والفروع المخفية.',
    hist: 'السجل', hiddenN: (n: number) => `${n} مخفية`, prev: 'السابق', next: 'التالي', exit: 'خروج', paper: 'الورق',
    sugg: ['قارن بين معمل فصل الغاز ومعمل الغاز والمصفاة من حيث فرص محطات التحكم', 'ما الاحتياجات الكهربائية لمزرعة الخزانات منطقة بمنطقة؟', 'Ex d مقابل Ex e مقابل Ex i في خريطة واحدة', 'حوامل الكابلات: كيف تختار النوع والمادة والمقاس'],
    learned: 'ما تعلمته الأكاديمية', learnedQ: 'سؤالًا أُجيب',
    freshN: (n: number) => `${n} فرعًا جديدًا منذ زيارتك الأخيرة من آخر تحديث (مُعلَّمة بـ جديد). تُفتح الفروع ذات المحتوى الجديد تلقائيًا.`, markSeen: 'علّمها كمقروءة',
  },
}
const PAL = ['#e8590c', '#2b7bd8', '#1e8e4a', '#d23b2f', '#7048e8', '#0c8599', '#b07d10']

/* ---------- layout ---------- */
type Opts = { fresh?: Set<string>; level: 1 | 2 | 3; open: Set<string>; hidden: string[]; customer: boolean; revision: boolean; revealed: Set<string>; notes: Record<string, string>; star: string[] }
type P = { n: MapNode; depth: number; x: number; y: number; w: number; h: number; top: number; lines: string[]; dl: string[]; note: string[]; color: string; kids: P[]; more: number; parent?: P }
const COLW = [250, 250, 290, 300]
const wrap = (s: string, n: number, max = 99) => { const out: string[] = []; let cur = ''; for (const w of s.split(/\s+/)) { if ((cur + ' ' + w).trim().length > n && cur) { out.push(cur); cur = w } else cur = (cur + ' ' + w).trim() } if (cur) out.push(cur); return out.length > max ? [...out.slice(0, max - 1), out[max - 1] + '…'] : out }
// Which nodes show at a level: 1 = root and branches, 2 = +2 levels with short text, 3 = everything with full text
const maxDepth = (lv: number) => (lv === 1 ? 1 : lv === 2 ? 3 : 9)
function visible(n: MapNode, o: Opts): MapNode | null {
  if (o.hidden.includes(n.id)) return null
  if (o.customer && n.src === 'rfq') return null
  return { ...n, kids: n.kids?.map(k => visible(k, o)).filter((k): k is MapNode => !!k) }
}
function layout(root: MapNode, o: Opts): { all: P[]; W: number; H: number } {
  const all: P[] = []
  let y = 16
  const md = maxDepth(o.level)
  const go = (n: MapNode, depth: number, x: number, color: string, parent?: P): P => {
    const cw = COLW[Math.min(depth, 3)] - 40
    const icon = hasIcon(n.icon)
    const lines = wrap(n.t, Math.floor((cw - (icon ? 44 : 20)) / (depth <= 1 ? 8.2 : 7.6)), 3)
    const dc = Math.floor((cw - 20) / 6.3)
    const showD = !!n.d && (o.level === 3 || (o.level === 2 && depth <= 2))
    const dl = showD ? (o.revision && !o.revealed.has(n.id) ? ['· · ·'] : wrap(n.d!, dc, o.level === 3 ? 8 : 2)) : []
    const note = !o.customer && o.notes[n.id] ? wrap('✎ ' + o.notes[n.id], dc, 6) : []
    const top = Math.max(lines.length * 17 + (n.pn ? 14 : 0), icon && (dl.length || note.length) ? 30 : 0)
    const h = 14 + top + dl.length * 14 + note.length * 14
    const p: P = { n, depth, x, y: 0, w: cw, h, top, lines, dl, note, color, kids: [], more: 0, parent }
    all.push(p)
    const kids = n.kids ?? []
    const isOpen = depth < md ? !o.open.has('-' + n.id) : o.open.has(n.id)
    if (kids.length && isOpen) {
      p.kids = kids.map((k, i) => go(k, depth + 1, x + COLW[Math.min(depth, 3)], depth === 0 ? PAL[i % PAL.length] : color, p))
      p.y = (p.kids[0].y + p.kids[p.kids.length - 1].y + p.kids[p.kids.length - 1].h - p.kids[0].h) / 2
      // a parent taller than its children's span pushes the next rows down
      const bottom = p.y + h + 10
      if (bottom > y) y = bottom
    } else {
      p.more = kids.length
      p.y = y; y += h + 10
    }
    return p
  }
  go(root, 0, 16, '#343a40')
  const W = Math.max(...all.map(p => p.x + p.w)) + 24
  return { all, W, H: y + 16 }
}

/* ---------- the map ---------- */
export function MapSvg({ root, o, sel, onPick, onToggle, svgRef, lang }: { root: MapNode; o: Opts; sel?: string | null; onPick?: (n: MapNode) => void; onToggle: (id: string, depth: number, hasKids: boolean) => void; svgRef?: React.Ref<SVGSVGElement>; lang: L }) {
  const v = useMemo(() => visible(root, o), [root, o])
  const { all, W, H } = useMemo(() => (v ? layout(v, o) : { all: [], W: 100, H: 100 }), [v, o])
  const rtl = lang === 'ar'
  return <svg ref={svgRef} className="mapsvg" width={W} height={H} viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" fontFamily="Inter, 'Segoe UI', Tahoma, Arial, sans-serif" role="img" aria-label={root.t}>
    <rect width={W} height={H} fill="#fff" />
    {all.filter(p => p.parent).map(p => {
      const a = p.parent!, x1 = a.x + a.w, y1 = a.y + Math.min(a.h, 30) / 2 + 2, x2 = p.x, y2 = p.y + Math.min(p.h, 30) / 2 + 2, mx = (x1 + x2) / 2
      return <path key={'l' + p.n.id} d={`M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`} stroke={p.color} strokeWidth={p.depth === 1 ? 5 : p.depth === 2 ? 3.2 : 2} fill="none" strokeLinecap="round" opacity={0.9} />
    })}
    {all.map(p => {
      const star = o.star.includes(p.n.id), on = sel === p.n.id, icon = hasIcon(p.n.icon)
      const tx = p.x + (icon ? 34 : 10), ax = rtl ? p.x + p.w - 10 : p.x + 10  // Arabic lines start at the box's right edge
      return <g key={p.n.id} className="mnode" data-id={p.n.id} onClick={() => { onPick?.(p.n); if (o.revision) return; onToggle(p.n.id, p.depth, !!p.n.kids?.length) }} style={{ cursor: 'pointer' }}>
        <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.depth === 0 ? 12 : 8} fill={p.depth === 0 ? '#212529' : p.depth === 1 ? p.color : '#fff'} stroke={on ? '#ff6a13' : p.color} strokeWidth={on ? 3.5 : p.depth === 1 ? 0 : 2} />
        {o.fresh?.has(p.n.id) && <g><rect x={p.x + p.w - 40} y={p.y - 9} width={36} height={16} rx={8} fill="#1e8e4a" /><text x={p.x + p.w - 22} y={p.y + 3} fontSize="10" fontWeight={800} fill="#fff" textAnchor="middle">{lang === 'ar' ? 'جديد' : 'NEW'}</text></g>}
        {star && <text x={p.x + p.w - 16} y={p.y + 18} fontSize="15" fill="#f59f00">★</text>}
        {icon && <g><rect x={p.x + 5} y={p.y + 5} width={26} height={26} rx={6} fill="#fff" opacity={p.depth <= 1 ? 0.95 : 0} /><Icon k={p.n.icon} size={24} x={p.x + 6} y={p.y + 6} /></g>}
        {p.lines.map((l, i) => <text key={i} x={rtl ? ax : tx} y={p.y + 21 + i * 17} fontSize={p.depth === 0 ? 15 : 13.5} fontWeight={p.depth <= 1 ? 800 : 700} fill={p.depth <= 1 ? '#fff' : '#212529'} direction={rtl ? 'rtl' : 'ltr'} unicodeBidi="plaintext">{l}</text>)}
        {p.n.pn && <text x={tx} y={p.y + 21 + p.lines.length * 17 - 3} fontSize="11" fontFamily="ui-monospace, Consolas, monospace" fill="#7048e8">{p.n.pn}</text>}
        {p.dl.map((l, i) => <text key={'d' + i} x={ax} y={p.y + 19 + p.top + i * 14} fontSize="11.5" fill={p.depth <= 1 ? '#f1f3f5' : o.revision && !o.revealed.has(p.n.id) ? '#adb5bd' : '#495057'} direction={rtl ? 'rtl' : 'ltr'} unicodeBidi="plaintext">{l}</text>)}
        {p.note.map((l, i) => <text key={'n' + i} x={ax} y={p.y + 19 + p.top + p.dl.length * 14 + i * 14} fontSize="11.5" fontStyle="italic" fill={p.depth <= 1 ? '#ffe066' : '#c2410c'} direction={rtl ? 'rtl' : 'ltr'} unicodeBidi="plaintext">{l}</text>)}
        {p.more > 0 && <g><circle cx={p.x + p.w + 12} cy={p.y + Math.min(p.h, 30) / 2 + 2} r={10} fill={p.color} /><text x={p.x + p.w + 12} y={p.y + Math.min(p.h, 30) / 2 + 6} fontSize="10.5" fill="#fff" textAnchor="middle" fontWeight={800}>+{p.more}</text></g>}
      </g>
    })}
  </svg>
}

/* ---------- exports ---------- */
function download(blob: Blob, name: string) { saveFile(blob, name) }
const fname = (t: string) => (t.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 60) || 'map')
function svgText(el: SVGSVGElement) { return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(el) }
function exportSvg(el: SVGSVGElement, title: string) { download(new Blob([svgText(el)], { type: 'image/svg+xml' }), fname(title) + '.svg') }
// Pictures are drawn from the vector map at their final pixel size (viewBox crop + scaled width/height),
// never drawn small and stretched, so text stays sharp. Canvas size stays inside iPhone limits (~16 MP).
const MAX_PX = 16e6
function svgPart(el: SVGSVGElement, y0: number, h: number, k: number): Promise<HTMLImageElement> {
  const W = +el.getAttribute('width')!
  const c = el.cloneNode(true) as SVGSVGElement
  c.setAttribute('viewBox', `0 ${y0} ${W} ${h}`); c.setAttribute('width', String(Math.round(W * k))); c.setAttribute('height', String(Math.round(h * k)))
  return new Promise((ok, bad) => { const img = new Image(); img.onload = () => ok(img); img.onerror = () => bad(new Error('render')); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText(c)) })
}
async function partCanvas(el: SVGSVGElement, y0: number, h: number, k: number) {
  const W = +el.getAttribute('width')!
  const img = await svgPart(el, y0, h, k)
  const c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(h * k)
  const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height)
  return c
}
// PNG: 3x when it fits; a very tall map is capped by the phone's picture limit (the PDF splits it into sharp pages instead).
async function exportPng(el: SVGSVGElement, title: string) {
  const W = +el.getAttribute('width')!, H = +el.getAttribute('height')!
  const k = Math.min(3, Math.sqrt(MAX_PX / (W * H)))
  const c = await partCanvas(el, 0, H, k)
  const b = await new Promise<Blob | null>(ok => c.toBlob(ok, 'image/png'))
  if (!b) throw new Error('png')
  return { r: await saveFile(b, fname(title) + '.png'), k }
}
// A real PDF file: fitted to the page width and split over as many pages as it needs, each page drawn at 3x.
// (The browser's print dialog cannot open inside the Claude app, so the PDF is built here and saved like SVG/PNG.)
async function exportPdf(el: SVGSVGElement, title: string, paper: 'A4' | 'A3', step: (i: number, n: number) => void) {
  const W = +el.getAttribute('width')!, H = +el.getAttribute('height')!
  const { jsPDF } = await import('jspdf')
  const [pw, ph] = paper === 'A3' ? [420, 297] : [297, 210], m = 10, head = 8
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: paper.toLowerCase(), compress: true })
  const cw = pw - 2 * m, ch = ph - 2 * m - head
  const mmPerPx = Math.min(cw / W, 0.35)                   // fit the width; small maps are not blown up past print size
  const sliceH = Math.floor(ch / mmPerPx)                  // map pixels per page
  // page breaks fall in the gaps between boxes, never through one: the boxes' vertical extents come from the map itself
  const boxes = [...el.querySelectorAll('g.mnode > rect:first-of-type')].map(r => [+r.getAttribute('y')! - 4, +r.getAttribute('y')! + +r.getAttribute('height')! + 4])
  const inside = (y: number) => boxes.some(([t, b]) => y > t && y < b)
  const cuts = [0]
  while (H - cuts[cuts.length - 1] > sliceH) {
    const y0 = cuts[cuts.length - 1]
    let y = y0 + sliceH
    while (y > y0 + sliceH * 0.4 && inside(y)) y--
    cuts.push(inside(y) ? y0 + sliceH : y)                   // a box taller than most of a page: cut as before
  }
  cuts.push(H)
  const pages = cuts.length - 1
  for (let i = 0; i < pages; i++) {
    const y0 = cuts[i], h = cuts[i + 1] - y0
    step(i + 1, pages)
    const k = Math.min(3, Math.sqrt(MAX_PX / (W * h)))
    const c = await partCanvas(el, y0, h, k)
    if (i) pdf.addPage(paper.toLowerCase(), 'landscape')
    pdf.setFontSize(9); pdf.setTextColor(120)
    pdf.text(`Ex Academy · ${title.replace(/[^\x20-\x7e]/g, '').trim() || 'map'}${pages > 1 ? ` · ${i + 1}/${pages}` : ''}`, m, m + 4)
    pdf.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', m, m + head, W * mmPerPx, h * mmPerPx)
  }
  return saveFile(pdf.output('blob'), fname(title) + '.pdf')
}

/* ---------- a map with its toolbar ---------- */
export function MapBoard({ root, title, notes = {}, hidden = [], star = [], sel, onPick, extra, initLevel = 2, fresh }: { fresh?: Set<string>; root: MapNode; title: string; notes?: Record<string, string>; hidden?: string[]; star?: string[]; sel?: string | null; onPick?: (n: MapNode) => void; extra?: React.ReactNode; initLevel?: 1 | 2 | 3 }) {
  const { lang } = useLang()
  const t = TX[lang]
  const [level, setLevel] = useState<1 | 2 | 3>(initLevel)
  const [open, setOpen] = useState<Set<string>>(new Set())
  const [revision, setRevision] = useState(false)
  const [revealed, setRevealed] = useState<Set<string>>(new Set())
  const [customer, setCustomer] = useState(false)
  const [present, setPresent] = useState<number | null>(null)
  const [paper, setPaper] = useState<'A4' | 'A3'>('A3')
  const [pdfBusy, setPdfBusy] = useState<false | string>(false)
  const [pdfMsg, setPdfMsg] = useState('')
  const svg = useRef<SVGSVGElement>(null)
  const o: Opts = { fresh, level, open, hidden, customer, revision, revealed, notes, star }
  // open the branches that lead to new content from the latest update
  useEffect(() => {
    const o = new Set<string>()
    if (fresh?.size) { const w = (n: MapNode, path: string[]) => { if (fresh.has(n.id)) path.forEach(p => o.add(p)); n.kids?.forEach(k => w(k, [...path, n.id])) }; w(root, []) }
    setOpen(o)
  }, [level, root, fresh])
  const toggle = (id: string, depth: number, kids: boolean) => {
    if (!kids) return
    setOpen(s => { const n = new Set(s); const k = depth < maxDepth(level) ? '-' + id : id; if (n.has(k)) n.delete(k); else n.add(k); return n })
  }
  const [picked, setPicked] = useState<MapNode | null>(null)
  const pick = (n: MapNode) => { if (revision) setRevealed(s => new Set(s).add(n.id)); setPicked(n); onPick?.(n) }
  const pk = picked && find(root, picked.id) ? find(root, picked.id)! : root
  const withD = useMemo(() => { let c = 0; const w = (n: MapNode) => { if (n.d) c++; n.kids?.forEach(w) }; w(root); return c }, [root])
  return <div className="mapboard">
    <div className="vtools maptools">
      <span className="tp-lab">{t.level}:</span>
      {([1, 2, 3] as const).map(l => <button key={l} className={level === l ? 'on' : ''} aria-pressed={level === l} onClick={() => setLevel(l)}>{l}. {[t.l1, t.l2, t.l3][l - 1]}</button>)}
      <button className={revision ? 'on' : ''} aria-pressed={revision} onClick={() => { setRevision(r => !r); setRevealed(new Set()) }}>{t.revise}</button>
      <button onClick={() => setPresent(0)}>▶ {t.present}</button>
      <span className="sep" />
      <button onClick={() => svg.current && exportSvg(svg.current, title)}>⤓ {t.svg}</button>
      <button disabled={!!pdfBusy} onClick={async () => {
        if (!svg.current) return
        setPdfBusy('png'); setPdfMsg('')
        try { const { r, k } = await exportPng(svg.current, title); if (!r.ok) setPdfMsg(saveMsg(r.code, lang === 'ar')); else if (k < 1.5) setPdfMsg(lang === 'ar' ? 'الخريطة طويلة جدًا لصورة واحدة واضحة على الهاتف: استخدم PDF (يقسمها إلى صفحات واضحة) أو اختر مستوى تلخيص أقل.' : 'This map is too tall for one sharp picture on a phone: use PDF (it splits it into sharp pages) or a lower summary level.') }
        catch { setPdfMsg(lang === 'ar' ? 'تعذّر إنشاء الصورة.' : 'The picture could not be made.') }
        finally { setPdfBusy(false) }
      }}>⤓ {t.png}</button>
      <select aria-label={t.paper} value={paper} onChange={e => setPaper(e.target.value as 'A4' | 'A3')}><option>A4</option><option>A3</option></select>
      <button disabled={!!pdfBusy} onClick={async () => {
        if (!svg.current) return
        setPdfBusy('…'); setPdfMsg('')
        try { const r = await exportPdf(svg.current, title, paper, (i, n) => setPdfBusy(` ${i}/${n}`)); if (!r.ok) setPdfMsg(saveMsg(r.code, lang === 'ar')) }
        catch { setPdfMsg(lang === 'ar' ? 'تعذّر إنشاء ملف PDF.' : 'The PDF could not be made.') }
        finally { setPdfBusy(false) }
      }}>{pdfBusy && pdfBusy !== 'png' ? (lang === 'ar' ? 'جارٍ إنشاء PDF' + pdfBusy : 'Making PDF' + pdfBusy) : <>⤓ {t.pdf}</>}</button>
      {extra}
    </div>
    {pdfMsg && <p className="note">{pdfMsg}</p>}
    <label className="mapcust"><input type="checkbox" checked={customer} onChange={e => setCustomer(e.target.checked)} /> {t.customer}</label>
    {revision && <p className="note">{t.reveal} {t.revealed(revealed.size, withD)}</p>}
    <div className="map-add bsx"><span className="map-add-t">{lang === 'ar' ? 'إلى العصف الذهني: ' : 'To Brainstorm: '}<b>{pk.t}</b></span>
      <AddBS label={lang === 'ar' ? '＋ هذه النقطة' : '＋ This point'} item={() => ({ kind: 'map', title: pk.t, text: nodeDetail(pk, lang), pn: pk.pn, src: pk.link, srcLabel: title })} />
      {!!pk.kids?.length && <AddBS label={lang === 'ar' ? '＋ الفرع كخريطة' : '＋ Branch as a map'} item={() => ({ kind: 'map', title: pk.t, text: nodeDetail(pk, lang), map: JSON.parse(JSON.stringify(pk)), src: pk.link, srcLabel: title })} />}
    </div>
    <div className="mapscroll" dir="ltr"><MapSvg root={root} o={o} sel={sel} onPick={pick} onToggle={toggle} svgRef={svg} lang={lang} /></div>
    {present != null && <Present root={visible(root, o) ?? root} o={o} i={present} set={setPresent} lang={lang} />}
  </div>
}

function find(n: MapNode, id: string): MapNode | null { if (n.id === id) return n; for (const k of n.kids ?? []) { const f = find(k, id); if (f) return f } return null }

function Present({ root, o, i, set, lang }: { root: MapNode; o: Opts; i: number; set: (n: number | null) => void; lang: L }) {
  const t = TX[lang]
  const kids = root.kids ?? []
  const n = kids.length
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') set(null); else if (e.key === 'ArrowRight' || e.key === ' ') set(Math.min(n, i + 1)); else if (e.key === 'ArrowLeft') set(Math.max(0, i - 1)) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [i, n, set])
  // slide 0: the whole map at overview level; then one branch per slide, in full
  const slide = i === 0 ? root : { ...kids[i - 1], kids: kids[i - 1].kids }
  const so: Opts = { ...o, level: i === 0 ? 1 : 3, open: new Set() }
  return <div className="present" role="dialog" aria-modal="true" aria-label={root.t}>
    <div className="present-bar"><b>{i === 0 ? root.t : `${i} / ${n} · ${kids[i - 1].t}`}</b>
      <button onClick={() => set(Math.max(0, i - 1))} disabled={i === 0}>{t.prev}</button>
      <button onClick={() => set(Math.min(n, i + 1))} disabled={i >= n}>{t.next}</button>
      <button onClick={() => set(null)}>{t.exit} ✕</button></div>
    <div className="present-body" dir="ltr"><MapSvg root={slide} o={so} onToggle={() => {}} lang={lang} /></div>
  </div>
}

/* ---------- Academy Master Maps ---------- */
export function MasterMaps() {
  const { lang } = useLang()
  const t = TX[lang]
  const mem = useMemory()
  const [key, setKey] = useState<MasterKey>(() => (/[?&]m=mi\b/.test(location.hash) ? 'mi' : 'og'))
  const [saved, setSaved] = useState('')
  const root = useMemo(() => masterMap(key, lang), [key, lang, mem.ql.length, mem.mp, mem.mb, mem.ma]) // eslint-disable-line react-hooks/exhaustive-deps
  const title = MASTER_TITLE[key][lang === 'ar' ? 1 : 0]
  const allIds = useMemo(() => { const a: string[] = []; const w = (n: MapNode) => { a.push(n.id); n.kids?.forEach(w) }; w(root); return a }, [root])
  const [fresh, setFresh] = useState<Set<string>>(new Set())
  useEffect(() => { setFresh(newNodes(key, allIds)) }, [key, allIds])
  return <div className="mymaps">
    <div className="kids mapkeys">{MASTER_KEYS.map(k => <button key={k} className={k === key ? 'on' : ''} aria-pressed={k === key} onClick={() => { setKey(k); setSaved('') }}>{MASTER_TITLE[k][lang === 'ar' ? 1 : 0]}</button>)}</div>
    <p className="note">{countNodes(root)} {t.nodes} · {t.learned}: {mem.qa.length} {t.learnedQ}</p>
    {fresh.size > 0 && <div className="callout"><p>{t.freshN(fresh.size)}</p><button onClick={() => { markNodesSeen(key, allIds); setFresh(new Set()) }}>{t.markSeen}</button></div>}
    <MapBoard root={root} title={title} fresh={fresh} extra={<button className="primary" onClick={() => { saveMap(title, root, 'master:' + key + ':' + lang); setSaved(title) }}>{saved ? '✓ ' + t.saved : t.save}</button>} />
  </div>
}

/* ---------- Ask & Generate ---------- */
const ICONS = 'lcs esd cs jb ijb db ldb sock light flood emlt tray mcc swg vsd ups gland zone market rfq book wellhead hsep column tank sphere flare comp pumps bldg'
function cleanMapJson(v: unknown, depth = 0): MapNode | null {
  if (!v || typeof v !== 'object' || depth > 5) return null
  const o = v as Record<string, unknown>
  const t = typeof o.t === 'string' ? o.t.slice(0, 120) : ''
  if (!t) return null
  const icon = typeof o.icon === 'string' && hasIcon(o.icon) ? o.icon : undefined
  const link = typeof o.link === 'string' && /^#[a-z]+(\/[a-z0-9-]+)?(\?[a-z0-9=&,.-]*)?$/i.test(o.link) ? o.link : undefined
  const kids = Array.isArray(o.kids) ? o.kids.slice(0, 12).map(k => cleanMapJson(k, depth + 1)).filter((k): k is MapNode => !!k) : undefined
  return { id: '', t, d: typeof o.d === 'string' ? o.d.slice(0, 600) : undefined, icon, link, kids: kids?.length ? kids : undefined }
}
// Without the AI, a question that matches the in-depth chapters is answered as a map built from them:
// the summary, the main points, the key facts and what it means for an Ex supplier, plus the related chapters.
const STOP = new Set('the a an and or of to in on for is are what how why which does do with vs versus from by at it its be can i my this that one map'.split(' '))
const words = (s: string) => s.toLowerCase().split(/[^a-z0-9\u0600-\u06ff]+/).filter(w => w.length > 1 && !STOP.has(w))
function deepMap(q: string, lang: L): MapNode | null {
  const T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const qw = words(q)
  if (!qw.length) return null
  const scored = DEEP.map(c => {
    const head = words(T(c.t) + ' ' + c.t[0]), body = words(T(c.lead) + ' ' + c.p.map(T).join(' ') + ' ' + (c.facts?.rows.map(r => T(r[0]) + ' ' + T(r[1])).join(' ') ?? ''))
    const sc = qw.reduce((n, w) => n + (head.some(h => h.startsWith(w)) ? 3 : 0) + Math.min(3, body.filter(b => b.startsWith(w)).length), 0)
    return { c, sc }
  }).sort((a, b) => b.sc - a.sc)
  const top = scored[0]
  if (!top || top.sc < Math.max(4, qw.length * 1.5)) return null
  const c = top.c
  const sent = (s: string) => s.split(/(?<=[.!?؟])\s+/)[0]
  const L2 = lang === 'ar'
  const kids: MapNode[] = [
    { id: 'lead', t: L2 ? 'باختصار' : 'In short', d: T(c.lead) },
    { id: 'pts', t: L2 ? 'النقاط الرئيسية' : 'Main points', kids: c.p.slice(0, 6).map((p, i) => ({ id: 'p' + i, t: sent(T(p)).slice(0, 90), d: T(p) })) },
    ...(c.facts ? [{ id: 'facts', t: T(c.facts.h[0]) + ' / ' + T(c.facts.h[1]), kids: c.facts.rows.slice(0, 8).map((r, i) => ({ id: 'f' + i, t: T(r[0]), d: T(r[1]) })) }] : []),
    { id: 'ex', t: L2 ? 'ما يعنيه لمورد Ex' : 'What it means for an Ex supplier', d: T(c.ex) + (c.confirm ? (L2 ? ' (قواعد السلامة: للتأكيد مع المعيار الحالي)' : ' (safety rules: confirm against the current standard)') : '') },
    ...(scored[1]?.sc > 3 ? [{ id: 'rel', t: L2 ? 'فصول ذات صلة' : 'Related chapters', kids: scored.slice(1, 4).filter(x => x.sc > 3).map((x, i) => ({ id: 'r' + i, t: T(x.c.t), d: T(x.c.lead) })) }] : []),
  ]
  return { id: 'r', t: T(c.t), src: 'deep', kids }
}
function localMap(q: string, lang: L): MapNode | null {
  const cs = retrieve(q, { product: 'fac', variant: -1, lang, budget: 14000 }).filter(c => c.lang === lang).slice(0, 8)
  if (!cs.length) return null
  return { id: 'r', t: q.slice(0, 80), kids: cs.map((c, i) => ({ id: 'c' + i, t: c.title.slice(0, 80), kids: c.text.split(/(?<=[.!?؟])\s+/).filter(s => s.length > 25).slice(0, 5).map((s, j) => ({ id: `c${i}.${j}`, t: s.slice(0, 70) + (s.length > 70 ? '…' : ''), d: s })) })) }
}
export function AskMaps({ suggest }: { suggest?: string[] } = {}) {
  const { lang } = useLang()
  const t = TX[lang]
  const [q, setQ] = useState('')
  const [sample, setSample] = useState<SampleFn | null | undefined>(undefined)
  const [busy, setBusy] = useState(false)
  const [map, setMap] = useState<{ root: MapNode; ai: boolean } | null>(null)
  const [err, setErr] = useState('')
  const [saved, setSaved] = useState(false)
  useEffect(() => { getCapability<SampleFn>('sample').then(s => setSample(() => s)) }, [])
  const go = async (question = q) => {
    const qq = question.trim()
    if (!qq) return
    setQ(qq); setErr(''); setSaved(false); setBusy(true)
    try {
      if (sample) {
        const ch = retrieve(qq, { product: 'fac', variant: -1, lang, budget: 16000 })
        const prompt = `You are the summarising tool of an engineering academy on oil and gas facilities and hazardous-area electrical products (control stations, LCS, Ex DBs, LV switchgear, cable tray, lighting, sockets, JBs, glands).
Make a mind map that summarises the answer to the learner's question. Answer in ${lang === 'ar' ? 'Arabic' : 'English'}.
Use the ACADEMY RESOURCES below first; add general engineering knowledge only where they are silent, and end such a node's "d" with [G]; resource-based nodes end "d" with [R].
Never invent part numbers, certificates, prices or ratings. If something must be confirmed, say "confirm".
Return JSON only: {"t":"centre title","kids":[{"t":"branch (max 6 words)","icon":"optional icon key","d":"one or two sentences","kids":[...]}]}
3 to 7 branches, up to 6 children each, at most 4 levels. Icon keys you may use: ${ICONS}.
Optional "link" to an academy page: #og/facilities?f=<facility id>, #eto/3d, #eto/rules, #tray/project, #tray/design, #ex/products, #og/haz, #og/me.

ACADEMY RESOURCES:
${ch.map(c => `## ${c.title}\n${c.text}`).join('\n\n')}

QUESTION: ${qq}`
        const v = cleanMapJson(await sample.json(prompt, { modelTier: 'complex' }))
        if (v) { setMap({ root: ids({ ...v, id: 'r' }), ai: true }); return }
      }
      const l = structMap(qq, lang) ?? deepMap(qq, lang) ?? localMap(qq, lang)
      if (l) setMap({ root: l, ai: false }); else setErr(t.empty)
    } catch {
      const l = deepMap(qq, lang) ?? localMap(qq, lang)
      if (l) setMap({ root: l, ai: false }); else setErr(t.empty)
    } finally { setBusy(false) }
  }
  return <div className="mymaps">
    <form className="askrow" onSubmit={e => { e.preventDefault(); go() }}>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder={t.ask} aria-label={t.ask} />
      <button className="primary" disabled={busy || !q.trim()}>{busy ? t.genning : t.gen}</button>
    </form>
    <div className="kids">{(suggest ?? t.sugg).map(s => <button key={s} onClick={() => go(s)} disabled={busy}>{s}</button>)}</div>
    {sample === null && <p className="note">{t.noAi}</p>}
    {err && <p className="err">{err}</p>}
    {map && <>
      <p className="note">{map.ai ? t.fromAi : t.fromLocal}</p>
      <MapBoard root={map.root} title={map.root.t} initLevel={3} extra={<button className="primary" onClick={() => { saveMap(map.root.t, map.root, (map.ai ? 'ai: ' : 'local: ') + q.slice(0, 120)); setSaved(true) }}>{saved ? '✓ ' + t.saved : t.save}</button>} />
    </>}
  </div>
}

/* ---------- Personal cheat sheets ---------- */
const findNode = (n: MapNode, id: string): MapNode | null => (n.id === id ? n : (n.kids ?? []).reduce<MapNode | null>((a, k) => a ?? findNode(k, id), null))
function masterOf(m: SavedMap): MapNode | null {
  const x = /^master:([a-z]+):(en|ar)$/.exec(m.from)
  return x && (MASTER_KEYS as readonly string[]).includes(x[1]) ? masterMap(x[1] as MasterKey, x[2] as L) : null
}
export function CheatSheets() {
  const { lang } = useLang()
  const t = TX[lang]
  const maps = useMaps()
  const [cur, setCur] = useState<string | null>(maps[0]?.id ?? null)
  const [sel, setSel] = useState<string | null>(null)
  const [pickd, setPickd] = useState<Set<string>>(new Set())
  const [sure, setSure] = useState(false)
  const [msg, setMsg] = useState('')
  const m = maps.find(x => x.id === cur) ?? null
  const fresh = useMemo(() => (m ? masterOf(m) : null), [m])
  const outdated = !!(m && fresh && m.base && fingerprint(fresh) !== m.base)
  const node = m && sel ? findNode(m.root, sel) : null
  useEffect(() => { setSel(null); setSure(false); setMsg('') }, [cur])
  if (!maps.length) return <div><p className="lead">{t.none}</p>
    <h4>{lang === 'ar' ? 'ابدأ بورقة جاهزة' : 'Start from a ready sheet'}</h4>
    <p className="note">{lang === 'ar' ? 'انسخ خريطة رئيسية إلى أوراقك، ثم أخفِ الفروع وأضف ملاحظاتك وصدّرها.' : 'Copy a master map into your sheets, then hide branches, add your notes and export it.'}</p>
    <div className="kids">{MASTER_KEYS.map(k => <button key={k} onClick={() => saveMap(MASTER_TITLE[k][lang === 'ar' ? 1 : 0], masterMap(k, lang), 'master:' + k + ':' + lang)}>+ {MASTER_TITLE[k][lang === 'ar' ? 1 : 0]}</button>)}</div></div>
  return <div className="mymaps sheets">
    <div className="sheetlist">
      <h3>{t.sheets}</h3>
      {maps.map(x => <div key={x.id} className={'sheet' + (x.id === cur ? ' on' : '')}>
        <input type="checkbox" aria-label={x.title} checked={pickd.has(x.id)} onChange={e => setPickd(s => { const n = new Set(s); if (e.target.checked) n.add(x.id); else n.delete(x.id); return n })} />
        <button className="linkish" onClick={() => setCur(x.id)}><b>{x.title}</b><small>{countNodes(x.root)} {t.nodes} · {t.rev} {x.rev} · {new Date(x.at).toLocaleDateString(lang)}{Object.keys(x.notes).length ? ` · ✎ ${Object.keys(x.notes).length}` : ''}</small></button>
      </div>)}
      {pickd.size > 1 && <button className="primary" onClick={() => { const id = combine(t.combineName, maps.filter(x => pickd.has(x.id))); setPickd(new Set()); setCur(id) }}>{t.combine} ({pickd.size})</button>}
    </div>
    {m && <div className="sheetmain">
      <div className="row">
        <input className="sheettitle" value={m.title} aria-label={t.rename} onChange={e => updateMap(m.id, { title: e.target.value }, 'renamed')} />
        {m.hidden.length > 0 && <span className="note">{t.hiddenN(m.hidden.length)}</span>}
        <button onClick={() => { if (sure) { deleteMap(m.id); setCur(maps.find(x => x.id !== m.id)?.id ?? null) } else { setSure(true); setTimeout(() => setSure(false), 3000) } }}>{sure ? t.delSure : t.del}</button>
      </div>
      {outdated && <div className="callout"><p>{t.outdated}</p><button className="primary" onClick={() => { updateMap(m.id, { root: ids(fresh!), base: fingerprint(fresh!) }, 'updated from the academy'); setMsg(t.updated) }}>{t.update}</button></div>}
      {msg && <p className="note">{msg}</p>}
      <MapBoard root={m.root} title={m.title} notes={m.notes} hidden={m.hidden} star={m.star} sel={sel} onPick={n => setSel(n.id)} initLevel={2} />
      {node && <div className="dcard nodeedit">
        <h4>{node.t}</h4>
        {node.d && <p className="note">{node.d}</p>}
        {node.link && <a href={node.link}>{t.open} →</a>}
        <label>{t.note}<textarea rows={3} value={m.notes[node.id] ?? ''} placeholder={t.notePh} onChange={e => { const n = { ...m.notes }; if (e.target.value) n[node.id] = e.target.value; else delete n[node.id]; updateMap(m.id, { notes: n }, 'note') }} /></label>
        <div className="row">
          <button onClick={() => updateMap(m.id, { star: m.star.includes(node.id) ? m.star.filter(x => x !== node.id) : [...m.star, node.id] }, 'star')}>{m.star.includes(node.id) ? t.unstar : '★ ' + t.star}</button>
          {node.id !== m.root.id && <button onClick={() => updateMap(m.id, { hidden: m.hidden.includes(node.id) ? m.hidden.filter(x => x !== node.id) : [...m.hidden, node.id] }, 'hide')}>{m.hidden.includes(node.id) ? t.unhide : t.hide}</button>}
        </div>
      </div>}
      {m.hidden.length > 0 && <div className="kids">{m.hidden.map(h => { const n = findNode(m.root, h); return n ? <button key={h} onClick={() => updateMap(m.id, { hidden: m.hidden.filter(x => x !== h) }, 'unhide')}>{t.unhide}: {n.t}</button> : null })}</div>}
      <details><summary>{t.hist}</summary><ul>{m.history.slice().reverse().map((h, i) => <li key={i}>{new Date(h.at).toLocaleString(lang)} · {h.what}</li>)}</ul></details>
    </div>}
  </div>
}
