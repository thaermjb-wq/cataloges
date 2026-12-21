// The network drawn on a country's market map: the regions the facilities form (dotted outlines with their name in
// the background), the facilities' names, and the connections between them (crude, gas, water, products, power…)
// as curved arrows: solid and moving when they exist, dashed when under construction or planned. Everything comes
// from the atlas RADAR built from opened sources; with no atlas, nothing is drawn.
import { useState, type ReactNode } from 'react'
import type { Atlas, End, Facility, Flow, FlowWhat, Stream } from '../lib/marketTypes'
import { STREAM_C } from './GeoMap'
import { settingOf } from '../lib/market'
import { nm, shortNm, type Setting } from '../lib/marketTypes'

export const FLOW_C: Record<FlowWhat, string> = { crude: '#5b4330', gas: '#e08a00', ngl: '#b8569c', condensate: '#8a5a2b', water: '#1d7fd1', products: '#0a8a5a', lng: '#00a6b8', power: '#7a3fb0' }
export const FLOW_N: Record<FlowWhat, [string, string]> = { crude: ['Crude oil', 'النفط الخام'], gas: ['Gas', 'الغاز'], ngl: ['NGL', 'سوائل الغاز'], condensate: ['Condensate', 'المكثفات'], water: ['Water', 'المياه'], products: ['Refined products', 'المشتقات'], lng: ['LNG', 'الغاز المسال'], power: ['Power', 'الكهرباء'] }
export const STATUS_F: Record<Flow['status'], [string, string]> = { existing: ['existing', 'قائم'], construction: ['under construction', 'قيد الإنشاء'], planned: ['planned', 'مخطط'] }
type P = (lon: number, lat: number) => [number, number]
type Box = [number, number, number, number]
// the real width of a label (Arabic runs much narrower than a Latin estimate), in map units
let ctx2d: CanvasRenderingContext2D | null | undefined
const textW = (t: string, fs: number) => { if (ctx2d === undefined) ctx2d = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null
  if (!ctx2d) return t.length * fs * 0.55; ctx2d.font = `700 100px Arial, sans-serif`; return (ctx2d.measureText(t).width / 100) * fs * 1.04 }
const hit = (a: Box, b: Box) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]

function hull(pts: [number, number][]) {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  if (p.length < 3) return p
  const cross = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lo: [number, number][] = [], up: [number, number][] = []
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q) }
  for (const q of [...p].reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q) }
  return [...lo.slice(0, -1), ...up.slice(0, -1)]
}
// a soft outline around a group of points: the hull of a small circle round each point
function blob(pts: [number, number][], r: number) {
  const ring = pts.flatMap(([x, y]) => Array.from({ length: 12 }, (_, i) => [x + r * Math.cos(i * Math.PI / 6), y + r * Math.sin(i * Math.PI / 6)] as [number, number]))
  const h = hull(ring)
  return h.length ? 'M' + h.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('L') + 'Z' : ''
}

export type NetShow = { flows: boolean; zones: boolean; names: boolean }
export function NetLayer({ a, facs, stream, facId, P, ps, W, H, taken, named, fxy, show, hl, ar }: { a?: Atlas; facs: Facility[]; stream?: Stream | ''; facId?: string; P: P; ps: number; W: number; H: number; taken: number[][]; named?: number[][]; fxy?: Map<string, [number, number]>; show: NetShow; hl: number; ar: boolean }) {
  const endName = (e: End) => nm((e.id ? facs.find(f => f.id === e.id) : undefined) ?? e, ar)
  const xy = new Map<string, [number, number]>()
  for (const f of facs) if (f.lat != null && f.lon != null) xy.set(f.id, fxy?.get(f.id) ?? P(f.lon, f.lat))
  const endXY = (e: End): [number, number] | null => (e.id ? xy.get(e.id) ?? null : e.lat != null && e.lon != null ? P(e.lon, e.lat) : null)
  const clamp = (q: [number, number]): [number, number, boolean] => { const m = 14 * ps; const x = Math.min(W - m, Math.max(m, q[0])), y = Math.min(H - m, Math.max(m, q[1])); return [x, y, x !== q[0] || y !== q[1]] }
  const inStream = new Set(facs.filter(f => !stream || f.stream === stream).map(f => f.id))
  const touches = (fl: Flow) => (facId ? fl.from.id === facId || fl.to.id === facId : stream ? inStream.has(fl.from.id ?? '') || inStream.has(fl.to.id ?? '') : true)
  // one stream chosen: only its facilities, its own connections, and the regions that hold its facilities
  const flows = (a?.flows ?? []).filter(fl => !stream || touches(fl) || (!!facId && (fl.from.id === facId || fl.to.id === facId)))
  const ends = new Set(flows.flatMap(fl => [fl.from.id ?? '', fl.to.id ?? '']))
  if (stream) for (const id of [...xy.keys()]) if (!inStream.has(id) && !ends.has(id)) xy.delete(id)
  const boxes: Box[] = taken.map(b => [b[0], b[1], b[2], b[3]])
  for (const q of xy.values()) boxes.push([q[0] - 12 * ps, q[1] - 12 * ps, q[0] + 12 * ps, q[1] + 12 * ps])
  const pairN = new Map<string, number>()
  // regions first, far in the background
  const zones = show.zones ? (a?.zones ?? []).map((z, i) => { const pts = z.ids.filter(id => !stream || inStream.has(id)).map(id => xy.get(id)).filter((q): q is [number, number] => !!q); if (!pts.length) return null
    const d = blob(pts, 26 * ps), cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, top = Math.min(...pts.map(q => q[1])) - 30 * ps
    const fs = 11 * ps, w = nm(z, ar).length * (fs * 0.72 + 1.5 * ps), bot = Math.max(...pts.map(q => q[1])) + 30 * ps + fs
    // above the region, below it, then nudged sideways; if nothing is free the name stays in the tooltip and the list
    const spots: [number, number][] = [[cx, top], [cx, bot], [cx - w / 3, top], [cx + w / 3, top], [cx - w / 3, bot], [cx + w / 3, bot], [cx, top - fs * 1.2], [cx, bot + fs * 1.2]]
    const at = spots.map(([x, y]): Box => [x - w / 2, y - fs, x + w / 2, y + 3 * ps]).find(bx => bx[0] >= 0 && bx[2] <= W && bx[1] >= 0 && bx[3] <= H && !boxes.some(b => hit(b, bx)))
    if (at) boxes.push(at)
    return <g key={'z' + i} className="mi-zone"><path d={d} strokeWidth={1.3 * ps} strokeDasharray={`${2 * ps} ${4 * ps}`} />{at && <text x={(at[0] + at[2]) / 2} y={at[3] - 3 * ps} fontSize={fs} textAnchor="middle" letterSpacing={ar ? 0 : 1.5 * ps}>{nm(z, ar).toUpperCase()}</text>}<title>{nm(z, ar)}: {z.what}</title></g> }) : []
  const extAt = (x: number, y: number, name: string) => { const fs = 9.5 * ps, w = textW(name, fs)
    const tries: Box[] = [6, 16, 26].flatMap(o => [[x + o * ps, y - fs + 3.5 * ps, x + o * ps + w, y + 4 * ps], [x - o * ps - w, y - fs + 3.5 * ps, x - o * ps, y + 4 * ps], [x - w / 2, y - (o + 1) * ps - fs, x + w / 2, y - o * ps], [x - w / 2, y + o * ps, x + w / 2, y + (o + 1) * ps + fs]] as Box[])
    const bx = tries.find(t => t[0] >= 0 && t[2] <= W && t[1] >= 0 && t[3] <= H && !boxes.some(b => hit(b, t)))
    if (!bx) return null // no free room: the name stays in the tooltip and the list of connections
    boxes.push(bx); return <text x={bx[0]} y={bx[3] - 1.5 * ps} fontSize={fs} className="mi-ext">{name}</text> }
  // the connections, curved so that two lines between the same places do not lie on each other
  const lines = show.flows ? flows.map((fl, i) => {
    const a0 = endXY(fl.from), b0 = endXY(fl.to); if (!a0 || !b0) return null
    const [ax, ay, aOut] = clamp(a0), [bx, by, bOut] = clamp(b0)
    const key = [fl.from.id ?? fl.from.name, fl.to.id ?? fl.to.name].sort().join('|'); const k = pairN.get(key) ?? 0; pairN.set(key, k + 1)
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1
    const bend = (0.14 + 0.1 * k) * (k % 2 ? -1 : 1)
    const cx = (ax + bx) / 2 - dy / len * len * bend, cy = (ay + by) / 2 + dx / len * len * bend
    const cut = (x: number, y: number, r: number): [number, number] => { const vx = cx - x, vy = cy - y, l = Math.hypot(vx, vy) || 1; return [x + vx / l * r, y + vy / l * r] }
    const [sx, sy] = cut(ax, ay, 7 * ps), [ex, ey] = cut(bx, by, 10 * ps)
    const d = `M${sx.toFixed(1)},${sy.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`
    const on = touches(fl), lit = hl === i
    const op = hl >= 0 ? (lit ? 1 : 0.12) : on ? 0.85 : 0.14
    const c = FLOW_C[fl.what], sw = (lit ? 3.4 : fl.what === 'power' ? 1.4 : 2) * ps
    const t = `${endName(fl.from)} → ${endName(fl.to)} · ${FLOW_N[fl.what][ar ? 1 : 0]} · ${STATUS_F[fl.status][ar ? 1 : 0]}${fl.route ? ' · ' + fl.route : ''}${fl.capacity ? ' · ' + fl.capacity : ''}`
    return <g key={'f' + i} className="mi-flow" opacity={op}>
      <path d={d} fill="none" className="mi-case" strokeWidth={sw + 2.6 * ps} strokeLinecap="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeDasharray={fl.status === 'existing' ? undefined : fl.status === 'construction' ? `${6 * ps} ${3 * ps} ${1.5 * ps} ${3 * ps}` : `${5 * ps} ${4 * ps}`} markerEnd={`url(#fl-${fl.what})`}><title>{t}</title></path>
      {fl.status === 'existing' && on && <path d={d} fill="none" className="mi-flow-run" stroke="#fff" strokeWidth={sw * 0.45} pathLength={100} strokeDasharray="1.2 5" strokeLinecap="round" />}
      {aOut && <text x={ax} y={ay - 5 * ps} fontSize={10 * ps} className="mi-ext" textAnchor="middle">{endName(fl.from)} →</text>}
      {bOut && <text x={bx} y={by - 5 * ps} fontSize={10 * ps} className="mi-ext" textAnchor="middle">→ {endName(fl.to)}</text>}
      {!aOut && !fl.from.id && <circle cx={ax} cy={ay} r={3.5 * ps} fill={c} />}
      {!bOut && !fl.to.id && <><circle cx={bx} cy={by} r={3.5 * ps} fill={c} /></>}
      {lit && fl.route && <text x={cx} y={cy} fontSize={11 * ps} className="mi-ext" textAnchor="middle">{fl.route}</text>}
    </g>
  }) : []
  // names of outside places (ports, grids, straits), drawn over the lines, once each
  const seen = new Set<string>()
  const exts = show.flows ? flows.map(fl => { if (fl.to.id || seen.has(fl.to.name)) return null; const b0 = endXY(fl.to); if (!b0) return null; const [bx, by, out] = clamp(b0); if (out) return null; seen.add(fl.to.name); const t = extAt(bx, by, endName(fl.to)); return t && <g key={'x' + fl.to.name} opacity={hl >= 0 || !touches(fl) ? 0.5 : 1}>{t}</g> }) : []
  // the facilities' names, in the background; the chosen stream's first, others only where there is room
  const order = [...facs].filter(f => xy.has(f.id) && (!stream || f.stream === stream || ends.has(f.id))).sort((x, y) => Number(y.id === facId) - Number(x.id === facId) || Number(!stream || y.stream === stream) - Number(!stream || x.stream === stream))
  const endDots = stream && !show.names ? order.filter(f => f.stream !== stream).map(f => { const [x, y] = xy.get(f.id)!; return <circle key={'e' + f.id} cx={x} cy={y} r={3.5 * ps} fill={STREAM_C[f.stream]} /> }) : []
  // a numbered group square stands for five or more facilities on one spot: no single name beside it
  const sameSpot = new Map<string, number>(); for (const q of xy.values()) { const k = q.join(); sameSpot.set(k, (sameSpot.get(k) ?? 0) + 1) }
  const names = show.names ? order.map(f => {
    const [x, y] = xy.get(f.id)!; const main = !stream || f.stream === stream
    if ((sameSpot.get([x, y].join()) ?? 0) >= 5) return null
    // a project card already names the place: one name is enough
    if ((named ?? []).some(q => Math.hypot(q[0] - x, q[1] - y) < 16 * ps)) return null
    // the short name, and beside it in small grey the owner tag (dropped first when there is no room)
    const fs = (main ? 11 : 9.5) * ps, t = shortNm(nm(f, ar), ar ? 26 : 30), wn = textW(t, fs), os = 8.5 * ps
    const at = (w: number): Box[] => [[x + 13 * ps, y - fs + 3 * ps, x + 13 * ps + w, y + 4 * ps], [x - 13 * ps - w, y - fs + 3 * ps, x - 13 * ps, y + 4 * ps], [x - w / 2, y - 13 * ps - fs, x + w / 2, y - 12.5 * ps], [x - w / 2, y + 12.5 * ps, x + w / 2, y + 13 * ps + fs]]
    const ok = (b: Box) => b[0] >= 0 && b[2] <= W && !boxes.some(q => hit(q, b))
    const tag = main && f.own ? f.own : '', wt = tag ? textW(tag, os) + 4 * ps : 0
    let bx = tag ? at(wn + wt).find(ok) : undefined; const withTag = !!bx
    if (!bx) bx = at(wn).find(ok)
    if (!bx) return null
    boxes.push(bx)
    return <g key={'n' + f.id}>{stream && !main && <circle cx={x} cy={y} r={3.5 * ps} fill={STREAM_C[f.stream]} />}<text x={bx[0]} y={bx[3] - 1.5 * ps} fontSize={fs} className={'mi-fname' + (main ? '' : ' dim')} fill={STREAM_C[f.stream]}>{t}<title>{nm(f, ar)}{f.own ? ` — ${f.own}` : ''}</title></text>{withTag && <text x={bx[0] + wn + 4 * ps} y={bx[3] - 1.5 * ps} fontSize={os} className="mi-fown">{tag}</text>}</g>
  }) : []
  return <g className="mi-net">
    <defs>{(Object.keys(FLOW_C) as FlowWhat[]).map(w => <marker key={w} id={'fl-' + w} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill={FLOW_C[w]} /></marker>)}</defs>
    {zones}{lines}{exts}{endDots}{names}
  </g>
}

// under the map: "How the streams connect" (RADAR's briefing) and the list of connections, each one lit on tap
// a connection is offshore (both ends at sea), a link from offshore to shore, or onshore
const OFF_NAME = /offshore|subsea|platform|fpso|\bfso\b|\bspms?\b|\bsbms?\b|\bisland\b|بحري|مغمور|جزيرة/i
function flowSetting(fl: Flow, facs: Facility[]): Setting {
  const end = (e: End): Setting => { const f = e.id ? facs.find(x => x.id === e.id) : undefined; return f ? settingOf(f) : OFF_NAME.test(e.name) ? 'offshore' : 'onshore' }
  const a = end(fl.from), b = end(fl.to)
  return a === 'offshore' && b === 'offshore' ? 'offshore' : a === 'onshore' && b === 'onshore' ? 'onshore' : 'both'
}
const FLOW_G: Setting[] = ['offshore', 'both', 'onshore']
const FLOW_GN: Record<Setting, [string, string]> = { offshore: ['Offshore: between offshore facilities', 'بحري: بين المنشآت البحرية'], both: ['Offshore to shore: where offshore output comes ashore', 'من البحر إلى البر: حيث يصل إنتاج البحر إلى اليابسة'], onshore: ['Onshore', 'برّي'] }
export function NetPanel({ a, facs = [], brief, stream, ar, hl, setHl, show, setShow, cta }: { facs?: Facility[]; cta?: ReactNode; place?: string; a?: Atlas; brief?: string; stream?: Stream | ''; ar: boolean; hl: number; setHl: (i: number) => void; show: NetShow; setShow: (s: NetShow) => void }) {
  const [all, setAll] = useState(false)
  const story = a?.story || brief || ''
  const pEnd = (e: End) => nm((e.id ? facs.find(f => f.id === e.id) : undefined) ?? e, ar)
  const inS = new Set(facs.filter(f => !stream || f.stream === stream).map(f => f.id))
  const flows = (a?.flows ?? []).map((f, i) => ({ f, i })).filter(({ f }) => !stream || !facs.length || inS.has(f.from.id ?? '') || inS.has(f.to.id ?? ''))
  const SN: Record<string, RegExp> = { up: /^upstream/i, mid: /^midstream/i, down: /^downstream/i, power: /^power|gas-to-power/i, marine: /^marine|offshore/i }
  const paras = story.replace(/\s+(?=(Upstream|Midstream|Downstream|Gas-to-power|Power|Marine|Offshore|Exports?)\b[^:.]{0,24}:)/g, '\n').split(/\n+/).map(t => t.trim()).filter(Boolean)
  const groups = FLOW_G.map(st => ({ st, xs: flows.filter(x => flowSetting(x.f, facs) === st) })).filter(g => g.xs.length)
  const per = all ? 99 : groups.length > 1 ? 4 : 8
  const nOff = facs.filter(f => settingOf(f) === 'offshore').length, nOn = facs.filter(f => settingOf(f) === 'onshore').length, nBoth = facs.filter(f => settingOf(f) === 'both').length
  const T = (x: [string, string]) => x[ar ? 1 : 0]
  return <div className="mi-netp">
    <div className="mi-nett">
      <b>{ar ? 'كيف تترابط القطاعات' : 'How the streams connect'}</b>
      {(a?.flows?.length || a?.zones?.length) ? <span className="vtools">
        <button className={show.flows ? 'on' : ''} onClick={() => setShow({ ...show, flows: !show.flows })}>{ar ? 'الخطوط' : 'Connections'}</button>
        <button className={show.zones ? 'on' : ''} onClick={() => setShow({ ...show, zones: !show.zones })}>{ar ? 'المناطق' : 'Regions'}</button>
        <button className={show.names ? 'on' : ''} onClick={() => setShow({ ...show, names: !show.names })}>{ar ? 'الأسماء' : 'Names'}</button>
      </span> : null}
    </div>
    {paras.length ? <div className="mi-story">{paras.map((t, i) => <p key={i} className={stream && SN[stream]?.test(t) ? 'on' : ''}>{/^[^:]{2,24}:/.test(t) ? <><b>{t.slice(0, t.indexOf(':') + 1)}</b>{t.slice(t.indexOf(':') + 1)}</> : t}</p>)}</div>
      : null}
    {!a?.flows?.length && <div className="mi-netline">{cta}</div>}
    {flows.length > 0 && <>
      {facs.length > 0 && <p className="mi-netline">{ar ? `المنشآت: ${nOn} برّية · ${nOff} بحرية${nBoth ? ` · ${nBoth} روابط بحر-بر` : ''} · الروابط: ` : `Facilities: ${nOn} onshore · ${nOff} offshore${nBoth ? ` · ${nBoth} offshore-to-shore links` : ''} · Connections: `}{groups.map(g => `${g.xs.length} ${(ar ? { offshore: 'بحرية', both: 'من البحر إلى البر', onshore: 'برّية' } : { offshore: 'offshore', both: 'offshore to shore', onshore: 'onshore' })[g.st]}`).join(' · ')}</p>}
      {groups.map(g => <div key={g.st} className="mi-flowg">{groups.length > 1 && <h5>{FLOW_GN[g.st][ar ? 1 : 0]} ({g.xs.length})</h5>}
      <ul className="mi-flows">{g.xs.slice(0, per).map(({ f, i }) => <li key={i} className={hl === i ? 'on' : ''}><button className="linkbtn" onClick={() => setHl(hl === i ? -1 : i)}><i className="mi-fsw" style={{ background: FLOW_C[f.what], opacity: f.status === 'existing' ? 1 : 0.55 }} /> <b>{pEnd(f.from)}</b> → <b>{pEnd(f.to)}</b></button> <small>{T(FLOW_N[f.what])} · {T(STATUS_F[f.status])}{f.route && ' · ' + f.route}{f.capacity && ' · ' + f.capacity}</small> {f.src && <a href={f.src} target="_blank" rel="noreferrer" aria-label={ar ? 'المصدر' : 'source'}>↗</a>}</li>)}</ul></div>)}
      {flows.length > (groups.length > 1 ? 4 : 8) && <button className="ghost agd-small" onClick={() => setAll(!all)}>{all ? (ar ? 'أقل' : 'Fewer') : (ar ? `كل الروابط (${flows.length})` : `All ${flows.length} connections`)}</button>}
      {hl >= 0 && <button className="ghost agd-small" onClick={() => setHl(-1)}>{ar ? 'إظهار الكل على الخريطة' : 'Show all on the map'}</button>}
    </>}
    {a?.zones?.length ? <p className="note">{ar ? 'المناطق' : 'Regions'}: {a.zones.map(z => nm(z, ar)).join(' · ')}</p> : null}
    {a?.netAt && <small className="note">{ar ? 'شبكة RADAR بتاريخ' : 'RADAR network of'} {new Date(a.netAt).toLocaleDateString(ar ? 'ar' : 'en-GB')} · {(a.netSources ?? []).slice(0, 6).map((s, i) => <a key={i} href={s.url} target="_blank" rel="noreferrer">{(s.title || s.url).slice(0, 36)} </a>)}</small>}
  </div>
}
export function FlowKey({ ar }: { ar: boolean }) {
  return <span>{(Object.keys(FLOW_C) as FlowWhat[]).map(w => <i key={w} className="mi-key"><i className="mi-fsw" style={{ background: FLOW_C[w] }} />{FLOW_N[w][ar ? 1 : 0]}</i>)} · <i className="mi-line" /> {ar ? 'قائم (نقاط متحركة)' : 'existing (moving dots)'} · <i className="mi-line dash" /> {ar ? 'مخطط أو قيد الإنشاء' : 'planned or under construction'} · <i className="mi-zkey" /> {ar ? 'منطقة' : 'region'} · <i className="mi-fsq" /> {ar ? 'منشأة' : 'facility'}</span>
}
