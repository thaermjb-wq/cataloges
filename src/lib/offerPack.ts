// Technical offer pack for an RFQ: a printable technical offer (HTML -> PDF from the browser), a DXF drawing per
// sized enclosure (front, side and the drilled faces, drawn from the catalogue dimensions) and a 3D model (GLB).
// These are drawings made by this app from catalogue dimensions, not the manufacturer's CAD. No prices: the price
// columns are left for the person quoting.
import * as THREE from 'three'
import type { Part } from '../content/products3d'
import type { SizeFam, SizeRow } from './sizes'
import type { Face, Placed } from './gboxFill'

// ---------- DXF (R12 ASCII, mm) ----------
type Ent = string[]
const L = (ly: string, x1: number, y1: number, x2: number, y2: number): Ent => ['0', 'LINE', '8', ly, '10', f(x1), '20', f(y1), '30', '0', '11', f(x2), '21', f(y2), '31', '0']
const C = (ly: string, x: number, y: number, r: number): Ent => ['0', 'CIRCLE', '8', ly, '10', f(x), '20', f(y), '30', '0', '40', f(r)]
const T = (ly: string, x: number, y: number, h: number, s: string, rot = 0): Ent => ['0', 'TEXT', '8', ly, '10', f(x), '20', f(y), '30', '0', '40', f(h), '1', s.replace(/[^\x20-\x7e]/g, '?'), '50', f(rot)]
const R = (ly: string, x: number, y: number, w: number, h: number): Ent[] => [L(ly, x, y, x + w, y), L(ly, x + w, y, x + w, y + h), L(ly, x + w, y + h, x, y + h), L(ly, x, y + h, x, y)]
const f = (n: number) => (Math.round(n * 1000) / 1000).toString()
const th = (t: string) => +t.slice(1) || 20
// horizontal or vertical dimension: extension lines, dimension line with ticks, value text
function dim(x1: number, y1: number, x2: number, y2: number, off: number, label: string): Ent[] {
  const hz = Math.abs(y2 - y1) < 1e-6, o: Ent[] = []
  if (hz) { const y = y1 + off; o.push(L('DIMS', x1, y1, x1, y), L('DIMS', x2, y2, x2, y), L('DIMS', x1, y, x2, y), L('DIMS', x1 - 2, y - 2, x1 + 2, y + 2), L('DIMS', x2 - 2, y - 2, x2 + 2, y + 2), T('DIMS', (x1 + x2) / 2 - label.length * 1.6, y + 1.5, 3.5, label)) }
  else { const x = x1 + off; o.push(L('DIMS', x1, y1, x, y1), L('DIMS', x2, y2, x, y2), L('DIMS', x, y1, x, y2), L('DIMS', x - 2, y1 - 2, x + 2, y1 + 2), L('DIMS', x - 2, y2 - 2, x + 2, y2 + 2), T('DIMS', x - 1.5, (y1 + y2) / 2 - label.length * 1.6, 3.5, label, 90)) }
  return o
}
// gland positions on a face, in the same arrangement as the 3D model (rows along the face, more rows across the depth)
export function facePositions(len: number, depth: number, on: Placed[]): { a: number; z: number; d: number }[] {
  if (!on.length) return []
  const big = Math.max(...on.map(e => e.af ?? th(e.thread) * 1.3))
  const perRow = Math.max(1, Math.floor(len / (big * 1.12))), nRows = Math.ceil(on.length / perRow)
  return on.map((e, i) => {
    const row = Math.floor(i / perRow), inRow = Math.min(perRow, on.length - row * perRow), j = i - row * perRow
    return { a: -len / 2 + (len * (j + 0.5)) / inRow, z: (depth * (row + 0.5)) / nRows, d: th(e.thread) }
  })
}
export function dxfOf(f: SizeFam, r: SizeRow, pn: string, tag: string, layout: Placed[] = [], bottomGlands: string[] = []): string {
  const E: Ent[] = []
  const w = r.w, h = r.h, d = r.d, gap = 70
  // front view at origin (lower-left corner)
  E.push(...R('OUTLINE', 0, 0, w, h), ...R('HIDDEN', w * 0.05, h * 0.05, w * 0.9, h * 0.9))
  if (r.wo && r.wo > w) E.push(...R('OUTLINE', -(r.wo - w) / 2, h * 0.12, r.wo, h * 0.76))
  if (r.fx) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) E.push(C('HOLES', w / 2 + sx * r.fx[0] / 2, h / 2 + sy * r.fx[1] / 2, 3))
  if (r.fx) E.push(...dim(w / 2 - r.fx[0] / 2, h, w / 2 + r.fx[0] / 2, h, 12, 'X ' + r.fx[0]), ...dim(w, h / 2 - r.fx[1] / 2, w, h / 2 + r.fx[1] / 2, 14, 'X ' + r.fx[1]))
  E.push(...dim(0, 0, w, 0, -14, String(w)), ...dim(0, 0, 0, h, -16, String(h)), T('TEXT', 0, h + 30, 5, 'FRONT VIEW'))
  // side view
  const sx0 = w + gap
  E.push(...R('OUTLINE', sx0, 0, d, h), ...dim(sx0, 0, sx0 + d, 0, -14, String(d)), T('TEXT', sx0, h + 30, 5, 'SIDE VIEW'))
  if (r.cu) E.push(L('HIDDEN', sx0 + r.cu, 0, sx0 + r.cu, h), T('DIMS', sx0, h + 8, 3, `Cu ${r.cu} / Co ${r.co ?? ''}`))
  // drilled faces: each face drawn flat (length x depth) with its entries, under the views
  let y0 = -60
  const faces: [Face | 'B', number, Placed[]][] = []
  for (const fc of ['W', 'Y', 'X', 'Z'] as Face[]) { const on = layout.filter(e => e.face === fc); if (on.length) faces.push([fc, fc === 'W' || fc === 'Y' ? w : h, on]) }
  if (bottomGlands.length) faces.push(['B', w, bottomGlands.map(t => ({ face: 'Y', thread: t }))])
  for (const [fc, len, on] of faces) {
    const dep = r.cu ?? d
    y0 -= dep + 30
    E.push(...R('OUTLINE', 0, y0, len, dep), T('TEXT', 0, y0 + dep + 6, 4, `FACE ${fc === 'B' ? 'BOTTOM' : fc}: ${on.length} entries (${[...new Set(on.map(e => e.thread))].join(', ')}) - positions indicative`))
    for (const p of facePositions(len - 30, dep - 10, on)) E.push(C('HOLES', len / 2 + p.a, y0 + 5 + p.z, p.d / 2), T('DIMS', len / 2 + p.a - 4, y0 + 5 + p.z + p.d / 2 + 1.5, 2.5, 'M' + p.d))
  }
  // title block
  const tb = y0 - 50
  E.push(...R('TEXT', 0, tb, Math.max(w + gap + d, 260), 36), T('TEXT', 4, tb + 26, 5, `${tag} - ${r.id}`), T('TEXT', 4, tb + 16, 4, `Order no.: ${pn || 'confirm'}`),
    T('TEXT', 4, tb + 6, 3, `${f.name} - outside ${w} x ${h} x ${d} mm (catalogue). Drawn from catalogue dimensions; not manufacturer CAD.`))
  const out = ['0', 'SECTION', '2', 'HEADER', '9', '$INSUNITS', '70', '4', '0', 'ENDSEC', '0', 'SECTION', '2', 'TABLES', '0', 'TABLE', '2', 'LAYER', '70', '5',
    ...[['OUTLINE', 7], ['HIDDEN', 8], ['HOLES', 1], ['DIMS', 3], ['TEXT', 5]].flatMap(([n, c]) => ['0', 'LAYER', '2', String(n), '70', '0', '62', String(c), '6', n === 'HIDDEN' ? 'DASHED' : 'CONTINUOUS']),
    '0', 'ENDTAB', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES', ...E.flat(), '0', 'ENDSEC', '0', 'EOF']
  return out.join('\r\n') + '\r\n'
}

// ---------- GLB ----------
export async function glbOf(parts: Part[]): Promise<Blob> {
  const [{ GLTFExporter }, { buildPart }] = await Promise.all([import('three/examples/jsm/exporters/GLTFExporter.js'), import('./buildObject')])
  const root = new THREE.Group(); root.name = 'assembly'
  for (const p of parts) { const g = buildPart(p); g.name = p.name; root.add(g) }
  root.scale.setScalar(100) // scene units (100 mm) -> mm
  const res = await new GLTFExporter().parseAsync(root, { binary: true, onlyVisible: false })
  return new Blob([res as ArrayBuffer], { type: 'model/gltf-binary' })
}

// ---------- technical offer ----------
export type OfferItem = { no: number; tag: string; title: string; qty: number; lines: { pn: string; qty: number; unit: string; desc: string; status: string; why?: string }[]; checks: { label: string; value: string; ok: boolean | null; note?: string }[]; svg?: string; data?: [string, string][] }
export type OfferHead = { ref: string; site: [string, string][]; lang: 'en' | 'ar' }
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))
export function offerHtml(head: OfferHead, items: OfferItem[]): string {
  const A = head.lang === 'ar'
  const t = A ? { h: 'عرض فني', ref: 'المرجع', site: 'بيانات الموقع', item: 'البند', pn: 'رقم الطلب', qty: 'الكمية', desc: 'الوصف', st: 'الحالة', up: 'سعر الوحدة', tot: 'الإجمالي', cat: 'من الكتالوج', conf: 'يُؤكد', checks: 'الفحوص الفنية', data: 'البيانات الفنية', draw: 'المخطط', note: 'مسودة عرض فني أعدّها التطبيق من جداول الكتالوج. البنود "يُؤكد" تحتاج تأكيد المصنّع. لا توجد أسعار: أعمدة السعر يملؤها المسعّر. التطبيق غير تابع لشركة Eaton.', sum: 'ملخص البنود' }
    : { h: 'Technical offer', ref: 'Reference', site: 'Site data', item: 'Item', pn: 'Order no.', qty: 'Qty', desc: 'Description', st: 'Status', up: 'Unit price', tot: 'Total', cat: 'catalogue', conf: 'confirm', checks: 'Technical checks', data: 'Technical data', draw: 'Drawing', note: 'Draft technical offer prepared by this app from the catalogue tables. Lines marked "confirm" need the manufacturer\'s confirmation. No prices: the price columns are for the person quoting. Not affiliated with Eaton.', sum: 'Item summary' }
  const css = `body{font:12px/1.4 system-ui,Segoe UI,Arial,sans-serif;color:#111;margin:18mm}h1{font-size:20px;margin:0}h2{font-size:15px;margin:18px 0 6px;border-bottom:2px solid #e8590c;padding-bottom:3px}table{border-collapse:collapse;width:100%;margin:6px 0}th,td{border:1px solid #bbb;padding:3px 5px;vertical-align:top;text-align:start}th{background:#f2f2f2}code{font:11px ui-monospace,Consolas,monospace;font-weight:600}.conf{background:#fff7e6}.bad{color:#b00}.ok{color:#080}small{color:#555}.item{page-break-inside:avoid;break-inside:avoid}.svg svg{width:100%;height:auto;max-height:180mm;border:1px solid #ccc}.note{color:#555;font-size:11px}@page{size:A4;margin:12mm}`
  const sumRows = items.map(i => `<tr><td>${i.no}</td><td>${esc(i.tag || '—')}</td><td>${esc(i.title)}</td><td><code>${esc(i.lines[0]?.pn ?? '')}</code></td><td>${i.qty}</td><td></td><td></td></tr>`).join('')
  const body = items.map(i => `<section class="item"><h2>${t.item} ${i.no}${i.tag ? ' · ' + esc(i.tag) : ''} — ${esc(i.title)} × ${i.qty}</h2>
${i.data?.length ? `<table><tbody>${i.data.map(([k, v]) => `<tr><th style="width:28%">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>` : ''}
<table><thead><tr><th>#</th><th>${t.pn}</th><th>${t.qty}</th><th>${t.desc}</th><th>${t.st}</th><th>${t.up}</th><th>${t.tot}</th></tr></thead><tbody>${i.lines.map((l, k) => `<tr class="${l.status === 'cat' ? '' : 'conf'}"><td>${i.no}.${k + 1}</td><td><code>${esc(l.pn)}</code></td><td>${l.qty} ${esc(l.unit)}</td><td>${esc(l.desc)}${l.why ? `<br><small>${esc(l.why)}</small>` : ''}</td><td>${l.status === 'cat' ? t.cat : t.conf}</td><td></td><td></td></tr>`).join('')}</tbody></table>
${i.checks.length ? `<h3>${t.checks}</h3><table><tbody>${i.checks.map(c => `<tr><th style="width:28%">${esc(c.label)}</th><td>${esc(c.value)}</td><td class="${c.ok === false ? 'bad' : c.ok ? 'ok' : ''}">${c.ok === false ? '✗' : c.ok ? '✓' : '◐'} ${esc(c.note ?? '')}</td></tr>`).join('')}</tbody></table>` : ''}
${i.svg ? `<h3>${t.draw}</h3><div class="svg">${i.svg}</div>` : ''}</section>`).join('\n')
  return `<!DOCTYPE html><html lang="${head.lang}" dir="${A ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><title>${t.h} ${esc(head.ref)}</title><style>${css}</style></head><body>
<h1>${t.h}</h1><p>${t.ref}: <b>${esc(head.ref)}</b> · ${new Date().toLocaleDateString(head.lang)}</p><p class="note">${t.note}</p>
<h2>${t.site}</h2><table><tbody>${head.site.map(([k, v]) => `<tr><th style="width:28%">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
<h2>${t.sum}</h2><table><thead><tr><th>#</th><th>Tag</th><th>${t.desc}</th><th>${t.pn}</th><th>${t.qty}</th><th>${t.up}</th><th>${t.tot}</th></tr></thead><tbody>${sumRows}</tbody></table>
${body}</body></html>`
}
