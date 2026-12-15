// A shop-style drawing of one cable tray catalog item, drawn from its 3D model: plan, elevation and end view with
// overall dimensions and a title block. The model's sizes come from the Eaton B-Line catalog tables (where the item
// is marked "approximate", some sizes are estimated), so the drawing is a study aid: the catalog page decides.
import { forwardRef, useMemo } from 'react'
import * as THREE from 'three'
import type { Piece, Tx } from '../lib/trayKit'

type Seg = [number, number, number, number]
type V = 'plan' | 'elev' | 'end'
const AX: Record<V, [0 | 1 | 2, 0 | 1 | 2, number]> = { plan: [0, 2, -1], elev: [0, 1, 1], end: [2, 1, 1] }

function edges(pieces: Piece[]) {
  const out: THREE.Vector3[][] = []
  const box = new THREE.Box3()
  let n = 0
  for (const p of pieces) {
    const pos = p.geo.getAttribute('position')
    if (!pos || !pos.count) continue
    const e = new THREE.EdgesGeometry(p.geo, 28)
    const a = e.getAttribute('position')
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < a.count && n < 60000; i++, n++) { const v = new THREE.Vector3().fromBufferAttribute(a, i); pts.push(v); box.expandByPoint(v) }
    e.dispose()
    out.push(pts)
  }
  return { out, box }
}

function project(lines: THREE.Vector3[][], v: V): Seg[] {
  const [i, j, sg] = AX[v], segs: Seg[] = [], seen = new Set<string>()
  for (const pts of lines) for (let k = 0; k + 1 < pts.length; k += 2) {
    const a = pts[k].toArray(), b = pts[k + 1].toArray()
    const s: Seg = [a[i], a[j] * sg, b[i], b[j] * sg]
    if (Math.abs(s[0] - s[2]) < 0.4 && Math.abs(s[1] - s[3]) < 0.4) continue
    const key = s.map(x => Math.round(x)).join(',')
    if (seen.has(key)) continue
    seen.add(key); segs.push(s)
  }
  return segs
}

const fmt = (mm: number) => `${Math.round(mm)} mm (${(mm / 25.4).toFixed(mm / 25.4 < 20 ? 2 : 1)} in)`

type Props = { note?: Tx; pieces: Piece[]; name: Tx; pn: string; ours?: string; page?: string; src: 'cat' | 'approx' | 'confirm'; lang: 'en' | 'ar' }
const TrayPartDrawing = forwardRef<SVGSVGElement, Props>(function TrayPartDrawing({ note, pieces, name, pn, ours, page, src, lang }, ref) {
  const ar = lang === 'ar'
  const data = useMemo(() => {
    const { out, box } = edges(pieces)
    const size = box.getSize(new THREE.Vector3())
    return { box, size, plan: project(out, 'plan'), elev: project(out, 'elev'), end: project(out, 'end') }
  }, [pieces])
  const W = 720, H = 470
  const { box, size } = data
  const hasEndView = data.end.length > 0
  const long = Math.max(size.x, 1)
  // plan and elevation share one scale; the end view gets its own (it is usually small)
  const s1 = Math.min((hasEndView ? 420 : 560) / long, 150 / Math.max(size.z, 1), 120 / Math.max(size.y, 1))
  const s2 = Math.min(120 / Math.max(size.z, 1), 110 / Math.max(size.y, 1))
  const view = (segs: Seg[], v: V, x0: number, y0: number, s: number, label: string) => {
    const [i, j, sg] = AX[v]
    const minI = box.min.getComponent(i), minJ = sg > 0 ? box.min.getComponent(j) : -box.max.getComponent(j)
    const spanJ = (sg > 0 ? box.max.getComponent(j) : -box.min.getComponent(j)) - minJ
    const X = (a: number) => x0 + (a - minI) * s
    const Y = (b: number) => y0 + (spanJ - (b - minJ)) * s
    const wI = (box.max.getComponent(i) - minI) * s, hJ = spanJ * s
    return <g>
      <g stroke="currentColor" strokeWidth={0.6} fill="none">{segs.map((q, k) => <line key={k} x1={X(q[0])} y1={Y(q[1])} x2={X(q[2])} y2={Y(q[3])} />)}</g>
      <text x={x0} y={y0 + hJ + 30} className="tpd-lab">{label}</text>
      {/* overall dimensions */}
      <g className="tpd-dim">
        <line x1={x0} y1={y0 + hJ + 12} x2={x0 + wI} y2={y0 + hJ + 12} markerStart="url(#tpdA)" markerEnd="url(#tpdA)" />
        <text x={x0 + wI / 2} y={y0 + hJ + 9} textAnchor="middle">{fmt(box.max.getComponent(i) - box.min.getComponent(i))}</text>
        <line x1={x0 - 10} y1={y0} x2={x0 - 10} y2={y0 + hJ} markerStart="url(#tpdA)" markerEnd="url(#tpdA)" />
        <text x={x0 - 14} y={y0 + hJ / 2} textAnchor="middle" transform={`rotate(-90 ${x0 - 14} ${y0 + hJ / 2})`}>{fmt(spanJ)}</text>
      </g>
    </g>
  }
  const srcTx: Record<Props['src'], Tx> = {
    cat: ['Sizes from the catalog tables', 'المقاسات من جداول الكتالوج'],
    approx: ['Shape from the catalog drawing; some sizes estimated', 'الشكل من رسم الكتالوج؛ بعض المقاسات تقديرية'],
    confirm: ['Code and sizes to confirm with the manufacturer', 'الرمز والمقاسات للتأكيد مع المصنع'],
  }
  const T = (x: Tx) => (ar ? x[1] : x[0])
  const hasEnd = data.end.length > 0
  return <svg ref={ref} className="tpd" viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-label={T(name)} style={{ color: '#1a202c', background: '#fff' }}>
    <defs><marker id="tpdA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 2 L5 5 L0 8" fill="none" stroke="#c05621" /></marker></defs>
    <style>{'.tpd-lab{font:600 11px system-ui,sans-serif;fill:#4a5568}.tpd-dim line{stroke:#c05621;stroke-width:.7}.tpd-dim text{font:10px system-ui,sans-serif;fill:#c05621}.tpd-tb text{font:11px system-ui,sans-serif;fill:#1a202c}.tpd-tb .b{font-weight:700}'}</style>
    <rect x={4} y={4} width={W - 8} height={H - 8} fill="none" stroke="#1a202c" strokeWidth={1.2} />
    {view(data.plan, 'plan', 44, 22, s1, ar ? 'المسقط الأفقي (من الأعلى)' : 'PLAN (from above)')}
    {view(data.elev, 'elev', 44, 22 + size.z * s1 + 56, s1, ar ? 'الواجهة (من الجانب)' : 'ELEVATION (from the side)')}
    {hasEnd && view(data.end, 'end', W - 190, 22, s2, ar ? 'المنظر الطرفي (مكبّر)' : 'END VIEW (enlarged)')}
    <g className="tpd-tb">
      <rect x={W - 344} y={H - 112} width={340} height={108} fill="#fff" stroke="#1a202c" />
      <text x={W - 336} y={H - 94} className="b">{T(name).slice(0, 52)}</text>
      {note && <text x={24} y={H - 14} className="tpd-lab">{T(note)}</text>}
      <text x={W - 336} y={H - 76}>{ar ? 'رقم الكتالوج' : 'Catalog no.'}: {pn}</text>
      <text x={W - 336} y={H - 60}>{ar ? 'رقمنا' : 'Our no.'}: {ours || '—'}{page ? ` · ${ar ? 'صفحة' : 'page'} ${page}` : ''}</text>
      <text x={W - 336} y={H - 44}>{T(srcTx[src])}</text>
      <text x={W - 336} y={H - 28}>{ar ? 'مرسوم من النموذج ثلاثي الأبعاد — للتعلم؛ الكتالوج هو المرجع' : 'Drawn from the 3D model, for learning: the catalog decides'}</text>
      <text x={W - 336} y={H - 12}>{ar ? 'الأبعاد بالمليمتر (بالبوصة)' : 'Dimensions in mm (inches)'}</text>
    </g>
  </svg>
})
export default TrayPartDrawing
