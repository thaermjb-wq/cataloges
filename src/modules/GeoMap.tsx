// The market map: real country outlines (Natural Earth), drawn in an equirectangular projection fitted to the
// view, with RADAR's projects as drop pins (red = Hot lead, blue = Normal lead), pipelines and the links
// between connected projects. Zoom with the buttons; drag to pan once zoomed in.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { COUNTRIES, CITIES } from '../content/geo'
import { nm } from '../lib/marketTypes'
import type { MProject, Stream } from '../lib/marketTypes'

export type BBox = [number, number, number, number] // lon0, lat0, lon1, lat1
export const STREAM_C: Record<Stream, string> = { up: '#9a6a12', mid: '#7a3fb0', down: '#0a8a5a', marine: '#0a74b0', power: '#c99700' }
const W = 1000
// the letter in the drop: what kind of opportunity it is
export function glyph(p: MProject) {
  if (['tender', 'eoi', 'prequal', 'bid-eval'].includes(p.status)) return 'T'
  if (p.types.some(t => t === 'mro' || t === 'turnaround' || t === 'operating' || t === 'integrity' || t === 'led') || p.kind === 'asset') return 'M'
  return p.field === 'green' ? 'G' : 'B'
}
const DROP = 'M0,-17 C4,-9 10,-3 10,4 A10,10 0 1,1 -10,4 C-10,-3 -4,-9 0,-17Z'
const INNER = 'M0,-8 C2,-4 5,-1 5,4 A5,5 0 1,1 -5,4 C-5,-1 -2,-4 0,-8Z'
export function DropDefs() {
  return <defs>
    <linearGradient id="dropHot" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#ec5a45" /><stop offset=".45" stopColor="#d92e22" /><stop offset="1" stopColor="#5e0d08" /></linearGradient>
    <linearGradient id="dropNorm" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#6fe6f7" /><stop offset=".45" stopColor="#2f6ff0" /><stop offset="1" stopColor="#0614a8" /></linearGradient>
  </defs>
}
// one drop: the icon the user chose (red = Hot, blue = Normal), with a letter and the stream as its rim
export function Drop({ hot, letter, rim, size = 1, title }: { hot: boolean; letter?: string; rim?: string; size?: number; title?: string }) {
  return <g transform={`scale(${size})`}>
    {title && <title>{title}</title>}
    <path d={DROP} fill={hot ? 'url(#dropHot)' : 'url(#dropNorm)'} stroke={rim ?? '#fff'} strokeWidth={rim ? 2.2 : 1.2} />
    <path d={INNER} fill="#fff" stroke={hot ? '#ff8a7a' : '#8be9fb'} strokeWidth="1.4" />
    {letter && <text y="7.2" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={hot ? '#8a160c' : '#0a2a9a'} fontFamily="Arial, sans-serif">{letter}</text>}
  </g>
}
export function DropIcon({ hot, letter, rim, px = 22 }: { hot: boolean; letter?: string; rim?: string; px?: number }) {
  return <svg className="mi-drop" width={px} height={px * 1.32} viewBox="-12 -19 24 34" aria-hidden="true"><DropDefs /><Drop hot={hot} letter={letter} rim={rim} /></svg>
}

type Pin = { p: MProject; on?: boolean }
// a fixed facility of the atlas (layer 3): a square marker in the stream's colour
export type FacPin = { id: string; name: string; lat?: number; lon?: number; stream: Stream; on?: boolean; own?: string; no?: number }
export type Under = (g: { P: (lon: number, lat: number) => [number, number]; ps: number; W: number; H: number; taken: number[][]; named: number[][]; fxy: Map<string, [number, number]> }) => ReactNode
export default function GeoMap({ view, countries, fill, onCountry, pins, onPin, facs, onFac, under, pinNames, badges, labels, cities, focus, children, ar, caption }: {
  view: BBox; countries?: string[]; fill?: (cc: string) => string | undefined; onCountry?: (cc: string) => void
  pins?: Pin[]; onPin?: (p: MProject) => void; facs?: FacPin[]; onFac?: (id: string) => void; under?: Under; pinNames?: boolean; badges?: Record<string, { n: number; hot: number }>; labels?: string[]; cities?: string; focus?: string; children?: ReactNode; ar?: boolean; caption?: string
}) {
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState<[number, number]>([0, 0])
  const drag = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null)
  const svg = useRef<SVGSVGElement>(null)
  // symbols keep the same size on screen whatever the map's width (a phone or a desktop) and zoom
  const [wpx, setWpx] = useState(800)
  useEffect(() => { const el = svg.current; if (!el) return; const ro = new ResizeObserver(() => setWpx(el.clientWidth || 800)); ro.observe(el); return () => ro.disconnect() }, [])
  // fit the view: equirectangular, longitude scaled by the cosine of the middle latitude
  const geo = useMemo(() => {
    const [x0, y0, x1, y1] = view
    const k = Math.cos(((y0 + y1) / 2) * Math.PI / 180)
    const sx = W / ((x1 - x0) * k)
    const H = Math.round((y1 - y0) * sx)
    const P = (lon: number, lat: number): [number, number] => [(lon - x0) * k * sx, (y1 - lat) * sx]
    const paths: { cc: string; d: string }[] = []
    for (const [cc, c] of Object.entries(COUNTRIES)) {
      if (c.bb[2] < x0 - 1 || c.bb[0] > x1 + 1 || c.bb[3] < y0 - 1 || c.bb[1] > y1 + 1) continue
      const d = c.r.map(r => 'M' + r.map(([lo, la]) => { const [x, y] = P(lo, la); return x.toFixed(1) + ',' + y.toFixed(1) }).join('L') + 'Z').join('')
      paths.push({ cc, d })
    }
    return { P, H, paths, sx }
  }, [view])
  const vw = W / zoom, vh = geo.H / zoom
  const cx = Math.max(0, Math.min(W - vw, (W - vw) / 2 + pan[0])), cy = Math.max(0, Math.min(geo.H - vh, (geo.H - vh) / 2 + pan[1]))
  const s = vw / Math.max(240, wpx) // map units per screen pixel
  const ps = s * 0.9
  const setZ = (z: number) => { const nz = Math.max(1, Math.min(8, z)); setZoom(nz); if (nz === 1) setPan([0, 0]) }
  const toSvg = (dx: number, dy: number) => { const r = svg.current?.getBoundingClientRect(); return r ? [dx * (vw / r.width), dy * (vh / r.height)] : [0, 0] }
  const trueXY = (p: MProject) => (p.lat != null && p.lon != null ? geo.P(p.lon, p.lat) : null)
  // dense places become one bubble with the count (tap: zoom in there); two or three drops on one spot fan out in a ring
  const spread = new Map<string, [number, number]>(); const hubs: { x: number; y: number; r: number }[] = []
  const clusters: { x: number; y: number; n: number; hot: number; ids: Set<string> }[] = []
  {
    const pts = (pins ?? []).map(x => ({ p: x.p, on: x.on, q: trueXY(x.p) })).filter((x): x is { p: MProject; on: boolean | undefined; q: [number, number] } => !!x.q)
    const near = (R: number, xs: typeof pts) => { const gs: { x: number; y: number; m: typeof pts }[] = []
      for (const it of xs) { const g = gs.find(g => Math.hypot(g.x - it.q[0], g.y - it.q[1]) < R); if (g) { g.m.push(it); g.x = g.m.reduce((s, k) => s + k.q[0], 0) / g.m.length; g.y = g.m.reduce((s, k) => s + k.q[1], 0) / g.m.length } else gs.push({ x: it.q[0], y: it.q[1], m: [it] }) }
      return gs }
    const rest: typeof pts = []
    for (const g of near(30 * ps, pts.filter(x => !x.on))) { if (g.m.length >= 4 && zoom < 6) clusters.push({ x: g.x, y: g.y, n: g.m.length, hot: g.m.filter(k => k.p.lead === 'hot').length, ids: new Set(g.m.map(k => k.p.id)) }); else rest.push(...g.m) }
    rest.push(...pts.filter(x => x.on))
    for (const g of near(13 * ps, rest)) { if (g.m.length < 2) { spread.set(g.m[0].p.id, g.m[0].q); continue }
      const r = (12 + 2.2 * g.m.length) * ps; hubs.push({ x: g.x, y: g.y, r })
      g.m.forEach((it, i) => { const t = -Math.PI / 2 + (2 * Math.PI * i) / g.m.length; spread.set(it.p.id, [g.x + r * Math.cos(t), g.y + r * Math.sin(t)]) }) }
  }
  const inCluster = (p: MProject) => clusters.some(c => c.ids.has(p.id))
  const pinXY = (p: MProject) => (inCluster(p) ? null : spread.get(p.id) ?? trueXY(p))
  const byId = new Map((pins ?? []).map(x => [x.p.id, x.p]))
  // where the project names go (hot ones and the chosen one first, none on top of another); the names of the
  // facilities and regions drawn under the pins keep clear of these and of the drops themselves
  const pinBoxes = [...(pins ?? []).filter(x => pinXY(x.p)).map(({ p }) => { const [x, y] = pinXY(p)!; return [x - 11 * ps, y - 18 * ps, x + 11 * ps, y + 12 * ps] }), ...clusters.map(c => { const r = (15 + Math.min(10, c.n)) * ps; return [c.x - r, c.y - r, c.x + r, c.y + r] })]
  const cityRows = cities ? CITIES.filter(c => c[3] === cities).sort((a, b) => b[4] - a[4]).slice(0, 14) : []
  // facilities recorded at the same point (often only the town is known) are fanned out round it, so every one shows
  const fxy = new Map<string, [number, number]>(), fhubs: { x: number; y: number; r: number }[] = [], fclu: { x: number; y: number; n: number; stream: Stream; nos: string; ids: string }[] = []
  { const placed = (facs ?? []).filter(f => f.lat != null && f.lon != null).map(f => ({ f, q: geo.P(f.lon!, f.lat!) }))
    const groups: { x: number; y: number; m: typeof placed }[] = []
    for (const it of placed) { const g = groups.find(g => Math.hypot(g.x - it.q[0], g.y - it.q[1]) < 15 * ps); if (g) g.m.push(it); else groups.push({ x: it.q[0], y: it.q[1], m: [it] }) }
    for (const g of groups) { if (g.m.length < 2) { fxy.set(g.m[0].f.id, g.m[0].q); continue }
      // five or more on one spot (usually only the town is known): one numbered square until zoomed in
      if (g.m.length >= 5 && zoom < 3) { fclu.push({ x: g.x, y: g.y, n: g.m.length, stream: g.m[0].f.stream, nos: g.m.map(it => it.f.no).filter(Boolean).join(', '), ids: g.m.map(it => it.f.id).join(' ') }); for (const it of g.m) fxy.set(it.f.id, [g.x, g.y]); continue }
      const r = (11 + 3 * g.m.length) * ps; fhubs.push({ x: g.x, y: g.y, r })
      g.m.sort((a, b) => (a.f.id < b.f.id ? -1 : 1)).forEach((it, i) => { const t = -Math.PI / 2 + (2 * Math.PI * i) / g.m.length; fxy.set(it.f.id, [g.x + r * Math.cos(t), g.y + r * Math.sin(t)]) }) } }
  const facBoxes = [...fxy.values()].map(([x, y]) => [x - 10 * ps, y - 10 * ps, x + 10 * ps, y + 10 * ps])
  // a city name goes to the left of its dot when a facility square sits on its right
  const cityBoxes = cityRows.map(c => { const [x, y] = geo.P(c[2], c[1]); const fs = (c[4] ? 11 : 9.5) * ps, w = (ar && c[5] ? c[5] : c[0]).length * fs * 0.58; const r = [x - 4 * ps, y - fs, x + 5 * ps + w, y + 4 * ps]
    const busy = (b: number[]) => facBoxes.some(q => b[0] < q[2] && q[0] < b[2] && b[1] < q[3] && q[1] < b[3])
    const l = [x - 5 * ps - w, y - fs, x + 4 * ps, y + 4 * ps, 1]
    return !busy(r) ? r : !busy(l) ? l : [x, y, x, y, 2] })
  const labelsOut: { p: MProject; on?: boolean; x: number; y: number; t: string; fs: number; b: number[] }[] = []
  const left: number[][] = [] // projects with no room for a card: counted as +N on the nearest card
  if (pinNames) for (const { p, on } of (pins ?? []).filter(x => pinXY(x.p)).sort((a, b) => Number(!!b.on) - Number(!!a.on) || Number(b.p.lead === 'hot') - Number(a.p.lead === 'hot'))) {
    const [x, y] = pinXY(p)!; const fs = (on ? 11.5 : 10) * ps; const pn = nm(p, !!ar); const t = pn.length > 26 ? pn.slice(0, 25) + '…' : pn; const w = t.length * fs * 0.56 + 12 * ps, h = fs + 7 * ps
    // a small card under the drop; if that place is taken, above it, then to the right or left
    const ov = (b: number[], c: number[]) => b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3]
    const own = [x - 11 * ps, y - 18 * ps, x + 11 * ps, y + 12 * ps]
    const tries = [0, 1, 2].flatMap(k => { const o = k * 14 * ps; return [[x - w / 2, y + 9 * ps + o, x + w / 2, y + 9 * ps + h + o], [x - w / 2, y - 21 * ps - h - o, x + w / 2, y - 21 * ps - o], [x + 13 * ps + o, y - h / 2 - 3 * ps, x + 13 * ps + w + o, y + h / 2 - 3 * ps], [x - 13 * ps - w - o, y - h / 2 - 3 * ps, x - 13 * ps - o, y + h / 2 - 3 * ps]] }).filter(b => b[0] >= cx && b[2] <= cx + vw && b[1] >= cy && b[3] <= cy + vh)
    const free = (b: number[]) => !labelsOut.some(l => ov(b, l.b)) && !pinBoxes.some(q => q.join() !== own.join() && ov(b, q)) && !facBoxes.some(q => ov(b, q)) && !cityBoxes.some(q => ov(b, q))
    const b = tries.find(free) ?? (on ? tries[0] : null)
    if (!b) { left.push([x, y]); continue }
    labelsOut.push({ p, on, x: (b[0] + b[2]) / 2, y, t, fs, b })
  }
  const more = new Map<number, number>()
  for (const [x, y] of left) { let k = -1, d = 90 * ps; labelsOut.forEach((l, i) => { const q = pinXY(l.p)!; const e = Math.hypot(q[0] - x, q[1] - y); if (e < d) { d = e; k = i } }); if (k >= 0) more.set(k, (more.get(k) ?? 0) + 1) }
  return <div className={'mi-map' + (zoom > 1 ? ' zoomed' : '')} dir="ltr">
    <svg ref={svg} viewBox={`${cx.toFixed(1)} ${cy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`} role="img" aria-label={caption}
      onPointerDown={e => { if (zoom === 1) return; (e.target as Element).setPointerCapture?.(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, px: pan[0], py: pan[1], moved: false } }}
      onPointerMove={e => { const d = drag.current; if (!d) return; const [dx, dy] = toSvg(e.clientX - d.x, e.clientY - d.y); if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true; setPan([d.px - dx, d.py - dy]) }}
      onPointerUp={() => { setTimeout(() => { drag.current = null }, 0) }}>
      <DropDefs />
      <rect x={0} y={0} width={W} height={geo.H} className="mi-sea" />
      {geo.paths.map(({ cc, d }) => {
        const act = !countries || countries.includes(cc)
        return <path key={cc} d={d} className={'mi-c' + (act ? ' act' : '') + (focus === cc ? ' focus' : '') + (onCountry && act ? ' click' : '')} style={{ fill: fill?.(cc), strokeWidth: (focus === cc ? 1.6 : 0.7) * s }}
          onClick={() => { if (!drag.current?.moved && act) onCountry?.(cc) }}><title>{ar ? COUNTRIES[cc].ar || COUNTRIES[cc].n : COUNTRIES[cc].n}</title></path>
      })}
      {labels?.map(cc => { const c = COUNTRIES[cc]; if (!c) return null; const [lx, ly] = labelAt(cc, geo.P); return <text key={cc} x={lx} y={ly - 10 * ps} className="mi-cl" fontSize={11 * ps} textAnchor="middle">{ar ? c.ar || c.n : c.n}</text> })}
      {cityRows.map((c, i) => { const [x, y] = geo.P(c[2], c[1]); const left = cityBoxes[i][4] === 1; if (cityBoxes[i][4] === 2) return <g key={c[0]} className="mi-city"><circle cx={x} cy={y} r={(c[4] ? 3.2 : 2.2) * ps} /></g>; return <g key={c[0]} className="mi-city"><circle cx={x} cy={y} r={(c[4] ? 3.2 : 2.2) * ps} /><text x={left ? x - 5 * ps : x + 5 * ps} y={y + 3.5 * ps} textAnchor={left ? 'end' : undefined} fontSize={(c[4] ? 11 : 9.5) * ps} fontWeight={c[4] ? 700 : 500}>{ar && c[5] ? c[5] : c[0]}</text></g> })}
      {under?.({ P: geo.P, ps, W, H: geo.H, named: labelsOut.map(l => { const q = pinXY(l.p)!; return [q[0], q[1]] }), taken: [...pinBoxes, ...labelsOut.map(l => l.b), ...cityBoxes], fxy })}
      {/* pipelines and lines, then the links between connected projects */}
      {pins?.map(({ p }) => { const a = pinXY(p); if (!a || !p.to) return null; const b = geo.P(p.to.lon, p.to.lat); return <line key={'l' + p.id} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={STREAM_C[p.stream]} strokeWidth={2.4 * ps} strokeLinecap="round" opacity=".8" /> })}
      {pins?.flatMap(({ p }) => p.links.map(id => { const q = byId.get(id); if (!q || q.id < p.id) return null; const a = pinXY(p), b = pinXY(q); if (!a || !b) return null; return <line key={'k' + p.id + id} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="mi-link" strokeWidth={1.4 * ps} strokeDasharray={`${5 * ps} ${4 * ps}`} /> }))}
      {badges && Object.entries(badges).map(([cc, b]) => { if (!b.n) return null; const [x, y] = labelAt(cc, geo.P); return <g key={'b' + cc} transform={`translate(${x},${y + 8 * ps})`} className="mi-badge" onClick={() => onCountry?.(cc)}>
        <circle r={12 * ps} /><text y={4 * ps} fontSize={11 * ps} textAnchor="middle">{b.n}</text>{b.hot > 0 && <g transform={`translate(${12 * ps},${-12 * ps})`}><Drop hot size={0.5 * ps} /></g>}</g> })}
      {hubs.map((h, i) => <g key={'h' + i} className="mi-hub"><circle cx={h.x} cy={h.y} r={h.r} strokeWidth={1 * ps} strokeDasharray={`${2 * ps} ${3 * ps}`} /><circle cx={h.x} cy={h.y} r={2.4 * ps} className="c" /></g>)}
      {fhubs.map((h, i) => <g key={'fh' + i} className="mi-hub"><circle cx={h.x} cy={h.y} r={h.r} strokeWidth={1 * ps} strokeDasharray={`${2 * ps} ${3 * ps}`} /><circle cx={h.x} cy={h.y} r={2.4 * ps} className="c" /></g>)}
      {facs?.filter(f => fxy.has(f.id) && !fclu.some(c => c.x === fxy.get(f.id)![0] && c.y === fxy.get(f.id)![1])).map(f => { const [x, y] = fxy.get(f.id)!; const r = (f.on ? 9.5 : f.no ? 7.5 : 6) * ps; return <g key={'f' + f.id} data-id={f.id} className={'mi-fac' + (f.on ? ' on' : '')} transform={`translate(${x},${y})`} onClick={() => { if (!drag.current?.moved) onFac?.(f.id) }} role="button" aria-label={f.name}>
        <rect x={-r} y={-r} width={2 * r} height={2 * r} rx={2 * ps} fill="#fff" stroke={STREAM_C[f.stream]} strokeWidth={2.6 * ps} />{f.no ? <text y={(f.no > 9 ? 3.2 : 3.6) * ps} fontSize={(f.no > 9 ? 8.5 : 10) * ps} fontWeight={800} textAnchor="middle" fill={STREAM_C[f.stream]}>{f.no}</text> : <rect x={-r / 2.4} y={-r / 2.4} width={r / 1.2} height={r / 1.2} fill={STREAM_C[f.stream]} />}<title>{f.name}{f.own ? ` — ${f.own}` : ''}</title></g> })}
      {fclu.map((c, i) => { const r = 11 * ps; return <g key={'fc' + i} data-ids={c.ids} className="mi-fac mi-facclu" transform={`translate(${c.x},${c.y})`} role="button" aria-label={`${c.n} facilities`} onClick={() => { if (drag.current?.moved) return; setZoom(3.2); setPan([c.x - W / 2, c.y - geo.H / 2]) }}>
        <rect x={-r - 3 * ps} y={-r - 3 * ps} width={2 * r} height={2 * r} rx={2 * ps} fill="#fff" stroke={STREAM_C[c.stream]} strokeWidth={2 * ps} opacity=".6" /><rect x={-r} y={-r} width={2 * r} height={2 * r} rx={2 * ps} fill="#fff" stroke={STREAM_C[c.stream]} strokeWidth={2.6 * ps} /><text y={4.5 * ps} fontSize={12 * ps} fontWeight={800} textAnchor="middle" fill={STREAM_C[c.stream]}>{c.n}</text><title>{ar ? `${c.n} منشآت مسجلة عند موقع المدينة نفسه (${c.nos}): اضغط للتكبير` : `${c.n} facilities recorded at the same town position (${c.nos}): tap to zoom in`}</title></g> })}
      {clusters.map((c, i) => { const r = (13 + Math.min(10, c.n)) * ps; return <g key={'c' + i} className={'mi-clu' + (c.hot ? ' hot' : '')} transform={`translate(${c.x},${c.y})`} role="button" aria-label={`${c.n} projects`} onClick={() => { if (drag.current?.moved) return; setZoom(z => Math.min(8, Math.max(z * 2.6, 3))); setPan([c.x - W / 2, c.y - geo.H / 2]) }}>
        <circle r={r + 4 * ps} className="o" /><circle r={r} strokeWidth={2.6 * ps} /><text y={4.5 * ps} fontSize={13 * ps} textAnchor="middle">{c.n}</text>{c.hot > 0 && <text y={r + 13 * ps} fontSize={9.5 * ps} textAnchor="middle" className="h">{c.hot} {ar ? 'ساخن' : 'hot'}</text>}<title>{c.n} {ar ? 'مشاريع هنا: اضغط للتكبير' : 'projects here: tap to zoom in'}</title></g> })}
      {pins?.filter(x => pinXY(x.p)).sort((a, b) => Number(!!a.on) - Number(!!b.on) || (a.p.lat! < b.p.lat! ? 1 : -1)).map(({ p, on }) => { const [x, y] = pinXY(p)!; return <g key={p.id} className={'mi-pin' + (on ? ' on' : '')} transform={`translate(${x},${y})`} onClick={() => { if (!drag.current?.moved) onPin?.(p) }} role="button" aria-label={p.name}>
        <circle r={14 * ps} fill="transparent" />
        <Drop hot={p.lead === 'hot'} letter={glyph(p)} rim={STREAM_C[p.stream]} size={(on ? 1.25 : 0.95) * ps} title={`${nm(p, !!ar)} — ${p.loc}`} />
      </g> })}
      {labelsOut.map((l, i) => <g key={'pn' + l.p.id} className={'mi-pname' + (l.p.lead === 'hot' ? ' hot' : '') + (l.on ? ' on' : '')} onClick={() => { if (!drag.current?.moved) onPin?.(l.p) }}><rect x={l.b[0]} y={l.b[1]} width={l.b[2] - l.b[0]} height={l.b[3] - l.b[1]} rx={(l.b[3] - l.b[1]) / 2} strokeWidth={1.4 * ps} /><circle cx={l.b[0] + 6 * ps} cy={(l.b[1] + l.b[3]) / 2} r={2.6 * ps} /><text x={l.x + 3 * ps} y={l.b[3] - 4.2 * ps} fontSize={l.fs} textAnchor="middle">{l.t}</text>{more.get(i) ? <g className="mi-more"><circle cx={l.b[2]} cy={l.b[1]} r={8.5 * ps} /><text x={l.b[2]} y={l.b[1] + 3.3 * ps} fontSize={9 * ps} textAnchor="middle">+{more.get(i)}</text><title>{more.get(i)} more projects close by: zoom in to see their names</title></g> : null}</g>)}
      {children}
    </svg>
    {/* the map is drawn north-up (plate carrée), so the compass is fixed */}
    <svg className="mi-compass" viewBox="-30 -30 60 60" role="img" aria-label={ar ? 'الشمال إلى الأعلى' : 'North is up'}>
      <circle r="27" className="o" /><path d="M0,-21 L6,0 L0,-3 L-6,0 Z" className="n" /><path d="M0,21 L6,0 L0,3 L-6,0 Z" className="s" /><path d="M-21,0 L0,-4 L0,4 Z M21,0 L0,-4 L0,4 Z" className="s" />
      <text y="-23.5" textAnchor="middle" className="nl">{ar ? 'ش' : 'N'}</text><text y="29" textAnchor="middle">{ar ? 'ج' : 'S'}</text><text x="25" y="3.5" textAnchor="middle">{ar ? 'ق' : 'E'}</text><text x="-25" y="3.5" textAnchor="middle">{ar ? 'غ' : 'W'}</text>
    </svg>
    <div className="mi-zoom"><button type="button" aria-label="Zoom in" onClick={() => setZ(zoom * 1.6)}>+</button><button type="button" aria-label="Zoom out" onClick={() => setZ(zoom / 1.6)} disabled={zoom === 1}>−</button>{zoom > 1 && <button type="button" aria-label="Reset" onClick={() => setZ(1)}>⟲</button>}</div>
    <p className="mi-attr">© Natural Earth (public domain) · {ar ? 'حدود فعلية، ليست موقفًا من النزاعات' : 'de facto borders, not a position on disputes'}</p>
  </div>
}
// where a country's name and count go: its visual centre, nudged for a few long or hollow shapes
const NUDGE: Record<string, [number, number]> = { AE: [0.6, -0.4], OM: [0.6, 0.2], IQ: [0.3, 0], MZ: [0.6, 1.5] }
function labelAt(cc: string, P: (lon: number, lat: number) => [number, number]): [number, number] {
  const c = COUNTRIES[cc]
  const big = c.r.reduce((a, r) => (r.length > a.length ? r : a), c.r[0])
  let A = 0, X = 0, Y = 0
  for (let i = 0, j = big.length - 1; i < big.length; j = i++) { const f = big[j][0] * big[i][1] - big[i][0] * big[j][1]; A += f; X += (big[j][0] + big[i][0]) * f; Y += (big[j][1] + big[i][1]) * f }
  const [lo, la] = A ? [X / (3 * A), Y / (3 * A)] : [(c.bb[0] + c.bb[2]) / 2, (c.bb[1] + c.bb[3]) / 2]
  const n = NUDGE[cc] ?? [0, 0]
  return P(lo + n[0], la + n[1])
}
