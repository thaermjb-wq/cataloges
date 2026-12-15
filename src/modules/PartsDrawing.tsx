// An engineering sheet generated from the same model the 3D lab shows: front and side elevations,
// an exploded view in assembly order, balloons and a parts list with catalog numbers where the catalog gives one.
// Schematic: it is not a manufacturer's general arrangement drawing.
import { forwardRef, useMemo } from 'react'
import { PRODUCTS, primBounds, type Material, type Part, type Prim, type V3 } from '../content/products3d'
import { productParts } from '../content/knowledge'

const wrapT = (s: string, n: number) => { const o: string[] = []; let c = ''; for (const w of s.split(' ')) { if ((c + ' ' + w).trim().length > n && c) { o.push(c); c = w } else c = (c + ' ' + w).trim() } if (c) o.push(c); return o }
type Box2 = { x0: number; y0: number; x1: number; y1: number }
const PAL = ['#e8590c', '#2b7bd8', '#1e8e4a', '#d23b2f', '#7048e8', '#0c8599', '#b07d10', '#495057']
const TX = {
  en: { front: 'FRONT ELEVATION', side: 'SIDE ELEVATION', exploded: 'EXPLODED VIEW (assembly order)', list: 'PARTS LIST', no: 'No.', part: 'Part', pn: 'Catalog no.', step: 'Step', src: 'Size',
    cat: 'catalog', approx: 'estimated', note: 'Schematic sheet generated from the academy 3D model. Not a manufacturer GA drawing and not to scale for manufacture: confirm against the manufacturer\'s drawings and certificate.', sheet: 'Sheet', item: 'Item' },
  ar: { front: 'المسقط الأمامي', side: 'المسقط الجانبي', exploded: 'المنظر المفكك (ترتيب التجميع)', list: 'قائمة القطع', no: 'رقم', part: 'القطعة', pn: 'رقم الكتالوج', step: 'الخطوة', src: 'المقاس',
    cat: 'كتالوج', approx: 'تقديري', note: 'لوحة تخطيطية مولّدة من نموذج الأكاديمية ثلاثي الأبعاد. ليست مخطط GA من المصنّع وليست بمقياس للتصنيع: راجعها مقابل مخططات المصنّع وشهادته.', sheet: 'اللوحة', item: 'البند' },
}

// projections: front = (x, y), side = (z, y), oblique for the exploded view
const proj = {
  front: (v: V3): [number, number] => [v[0], v[1]],
  side: (v: V3): [number, number] => [v[2], v[1]],
  obl: (v: V3): [number, number] => [v[0] + v[2] * 0.55, v[1] + v[2] * 0.32],
}
function rects(parts: Part[], f: (v: V3) => [number, number], explode: number) {
  const out: { i: number; b: Box2; prim: Prim; ln?: [[number, number], [number, number]] }[] = []
  parts.forEach((pt, i) => pt.prims.forEach(prim => {
    const [a, b] = primBounds(prim)
    const o = pt.off.map(x => x * explode) as V3
    const cs: V3[] = [[a[0], a[1], a[2]], [b[0], b[1], b[2]], [a[0], b[1], a[2]], [b[0], a[1], b[2]], [a[0], a[1], b[2]], [b[0], b[1], a[2]], [a[0], b[1], b[2]], [b[0], a[1], a[2]]]
    const pp = cs.map(c => f([c[0] + o[0], c[1] + o[1], c[2] + o[2]]))
    const ln = prim.t === 'rod' ? [f([prim.a[0] + o[0], prim.a[1] + o[1], prim.a[2] + o[2]]), f([prim.b[0] + o[0], prim.b[1] + o[1], prim.b[2] + o[2]])] as [[number, number], [number, number]] : undefined
    out.push({ i, prim, ln, b: { x0: Math.min(...pp.map(p => p[0])), y0: Math.min(...pp.map(p => p[1])), x1: Math.max(...pp.map(p => p[0])), y1: Math.max(...pp.map(p => p[1])) } })
  }))
  return out
}
const ext = (rs: { b: Box2 }[]): Box2 => ({ x0: Math.min(...rs.map(r => r.b.x0)), y0: Math.min(...rs.map(r => r.b.y0)), x1: Math.max(...rs.map(r => r.b.x1)), y1: Math.max(...rs.map(r => r.b.y1)) })

function View({ rs, x, y, w, h, title, balloons, lang }: { rs: ReturnType<typeof rects>; x: number; y: number; w: number; h: number; title: string; balloons?: boolean; lang: 'en' | 'ar' }) {
  const e = ext(rs), sw = e.x1 - e.x0 || 1, sh = e.y1 - e.y0 || 1
  const k = Math.min((w - 40) / sw, (h - 50) / sh)
  const ox = x + (w - sw * k) / 2, oy = y + 22 + (h - 30 - sh * k) / 2
  const X = (v: number) => ox + (v - e.x0) * k, Y = (v: number) => oy + (e.y1 - v) * k // y up
  // one balloon per part, at the centre of its largest rectangle, leaders fanned to the right
  const byPart = new Map<number, Box2>()
  for (const r of rs) { const c = byPart.get(r.i); const a = (r.b.x1 - r.b.x0) * (r.b.y1 - r.b.y0); if (!c || a > (c.x1 - c.x0) * (c.y1 - c.y0)) byPart.set(r.i, r.b) }
  const order = [...byPart.entries()].sort((a, b) => b[1].y1 - a[1].y1)
  return <g>
    <text x={x + 8} y={y + 14} fontSize="11" fontWeight={700} fill="#212529" letterSpacing=".06em" direction={lang === 'ar' ? 'rtl' : 'ltr'}>{title}</text>
    {rs.map((r, j) => r.ln
      ? <line key={j} x1={X(r.ln[0][0])} y1={Y(r.ln[0][1])} x2={X(r.ln[1][0])} y2={Y(r.ln[1][1])} stroke={PAL[r.i % PAL.length]} strokeWidth={Math.max(0.6, Math.min(3, (r.prim as { r: number }).r * 2 * k))} />
      : r.prim.t === 'cyl' || r.prim.t === 'sph'
      ? <ellipse key={j} cx={(X(r.b.x0) + X(r.b.x1)) / 2} cy={(Y(r.b.y0) + Y(r.b.y1)) / 2} rx={Math.max(0.5, (X(r.b.x1) - X(r.b.x0)) / 2)} ry={Math.max(0.5, (Y(r.b.y0) - Y(r.b.y1)) / 2)} fill="none" stroke={PAL[r.i % PAL.length]} strokeWidth={0.9} />
      : <rect key={j} x={X(r.b.x0)} y={Y(r.b.y1)} width={Math.max(0.5, (r.b.x1 - r.b.x0) * k)} height={Math.max(0.5, (r.b.y1 - r.b.y0) * k)} fill="none" stroke={PAL[r.i % PAL.length]} strokeWidth={0.9} />)}
    {balloons && order.map(([i, b], n) => {
      const cx = (X(b.x0) + X(b.x1)) / 2, cy = (Y(b.y0) + Y(b.y1)) / 2
      const bx = x + w - 16, by = y + 34 + n * Math.min(26, (h - 50) / Math.max(1, order.length))
      return <g key={i}><path d={`M${cx} ${cy}L${bx - 9} ${by}`} stroke="#495057" strokeWidth={0.7} /><circle cx={cx} cy={cy} r={1.8} fill="#495057" />
        <circle cx={bx} cy={by} r={9} fill="#fff" stroke="#212529" strokeWidth={1.2} /><text x={bx} y={by + 3.5} fontSize="10" textAnchor="middle" fontWeight={700}>{i + 1}</text></g>
    })}
  </g>
}

export type DrawingProps = { product: string; variant: number; material?: Material; lang: 'en' | 'ar'; title: string; tag?: string; sheet?: string; pns?: Record<string, string> }
const PartsDrawing = forwardRef<SVGSVGElement, DrawingProps>(function PartsDrawing({ product, variant, material = 'grp', lang, title, tag, sheet = '1', pns = {} }, ref) {
  const t = TX[lang]
  const loc = useMemo(() => productParts(product, variant, lang, material), [product, variant, lang, material])
  const parts = loc.parts.filter(p => p.prims.length)
  const W = 1188, H = 840 // A-series proportions (landscape)
  const front = useMemo(() => rects(parts, proj.front, 0), [parts])
  const side = useMemo(() => rects(parts, proj.side, 0), [parts])
  const expl = useMemo(() => rects(parts, proj.obl, 1), [parts])
  const P = PRODUCTS.find(p => p.key === product)
  const rowH = Math.min(24, 470 / Math.max(1, parts.length))
  return <svg ref={ref} className="drawsvg" viewBox={`0 0 ${W} ${H}`} width="100%" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter, 'Segoe UI', Tahoma, Arial, sans-serif" role="img" aria-label={title}>
    <rect width={W} height={H} fill="#fff" />
    <rect x={10} y={10} width={W - 20} height={H - 20} fill="none" stroke="#212529" strokeWidth={2} />
    <View rs={front} x={20} y={20} w={360} h={380} title={t.front} lang={lang} />
    <View rs={side} x={390} y={20} w={240} h={380} title={t.side} lang={lang} />
    <View rs={expl} x={20} y={410} w={610} h={410} title={t.exploded} balloons lang={lang} />
    <line x1={640} y1={10} x2={640} y2={H - 10} stroke="#212529" />
    <line x1={20} y1={405} x2={640} y2={405} stroke="#adb5bd" strokeDasharray="4 4" />
    {/* parts list */}
    <text x={652} y={36} fontSize="12" fontWeight={800}>{t.list}</text>
    <g fontSize="10.5">
      <rect x={650} y={44} width={528} height={20} fill="#f1f3f5" />
      <text x={656} y={58} fontWeight={700}>{t.no}</text><text x={690} y={58} fontWeight={700}>{t.part}</text><text x={900} y={58} fontWeight={700}>{t.pn}</text><text x={1060} y={58} fontWeight={700}>{t.step}</text><text x={1100} y={58} fontWeight={700}>{t.src}</text>
      {parts.map((p, i) => { const y = 64 + i * rowH; const pn = pns[p.node] ?? p.pn ?? '—'
        return <g key={p.node}><line x1={650} y1={y + rowH} x2={1178} y2={y + rowH} stroke="#dee2e6" />
          <circle cx={664} cy={y + rowH / 2} r={7.5} fill="#fff" stroke={PAL[i % PAL.length]} strokeWidth={1.6} /><text x={664} y={y + rowH / 2 + 3.5} textAnchor="middle" fontWeight={700}>{i + 1}</text>
          <text x={690} y={y + rowH / 2 + 3.5} direction={lang === 'ar' ? 'rtl' : 'ltr'} unicodeBidi="plaintext">{p.name.length > 36 ? p.name.slice(0, 35) + '…' : p.name}</text>
          <text x={900} y={y + rowH / 2 + 3.5} fontFamily="ui-monospace, Consolas, monospace" fill="#7048e8">{pn.length > 24 ? pn.slice(0, 23) + '…' : pn}</text>
          <text x={1066} y={y + rowH / 2 + 3.5}>{p.step + 1}</text><text x={1100} y={y + rowH / 2 + 3.5} fill={p.src === 'cat' ? '#1e8e4a' : '#868e96'}>{p.src === 'cat' ? t.cat : t.approx}</text></g> })}
    </g>
    {/* title block */}
    <g>
      <rect x={650} y={H - 170} width={528} height={150} fill="none" stroke="#212529" />
      <text x={660} y={H - 146} fontSize="16" fontWeight={800} direction={lang === 'ar' ? 'rtl' : 'ltr'} unicodeBidi="plaintext">{title}</text>
      <text x={660} y={H - 126} fontSize="11.5" fill="#495057" unicodeBidi="plaintext">{P?.name}{loc.variants?.[variant] ? ' · ' + loc.variants[variant] : ''}{P?.materials ? ' · ' + (material === 'ss' ? '316L' : 'GRP') : ''}</text>
      {tag && <text x={660} y={H - 108} fontSize="11.5">{t.item}: {tag}</text>}
      <text x={1168} y={H - 108} fontSize="11.5" textAnchor="end">{t.sheet} {sheet}</text>
      {wrapT(t.note, 92).map((l, i) => <text key={i} x={660} y={H - 86 + i * 14} fontSize="10.5" fill="#495057" direction={lang === 'ar' ? 'rtl' : 'ltr'} unicodeBidi="plaintext">{l}</text>)}
    </g>
  </svg>
})
export default PartsDrawing
