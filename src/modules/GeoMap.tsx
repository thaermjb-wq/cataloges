// The market map: real country outlines (Natural Earth), drawn in an equirectangular projection fitted to the
// view, with RADAR's projects as drop pins (red = Hot lead, blue = Normal lead), pipelines and the links
// between connected projects. Zoom with the buttons; drag to pan once zoomed in.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { COUNTRIES, CITIES } from '../content/geo'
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
export type FacPin = { id: string; name: string; lat?: number; lon?: number; stream: Stream; on?: boolean }
export default function GeoMap({ view, countries, fill, onCountry, pins, onPin, facs, onFac, badges, labels, cities, focus, children, ar, caption }: {
  view: BBox; countries?: string[]; fill?: (cc: string) => string | undefined; onCountry?: (cc: string) => void
  pins?: Pin[]; onPin?: (p: MProject) => void; facs?: FacPin[]; onFac?: (id: string) => void; badges?: Record<string, { n: number; hot: number }>; labels?: string[]; cities?: string; focus?: string; children?: ReactNode; ar?: boolean; caption?: string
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
  const pinXY = (p: MProject) => (p.lat != null && p.lon != null ? geo.P(p.lon, p.lat) : null)
  const byId = new Map((pins ?? []).map(x => [x.p.id, x.p]))
  const cityRows = cities ? CITIES.filter(c => c[3] === cities).sort((a, b) => b[4] - a[4]).slice(0, 14) : []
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
      {cityRows.map(c => { const [x, y] = geo.P(c[2], c[1]); return <g key={c[0]} className="mi-city"><circle cx={x} cy={y} r={(c[4] ? 3.2 : 2.2) * ps} /><text x={x + 5 * ps} y={y + 3.5 * ps} fontSize={(c[4] ? 11 : 9.5) * ps} fontWeight={c[4] ? 700 : 500}>{ar && c[5] ? c[5] : c[0]}</text></g> })}
      {/* pipelines and lines, then the links between connected projects */}
      {pins?.map(({ p }) => { const a = pinXY(p); if (!a || !p.to) return null; const b = geo.P(p.to.lon, p.to.lat); return <line key={'l' + p.id} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={STREAM_C[p.stream]} strokeWidth={2.4 * ps} strokeLinecap="round" opacity=".8" /> })}
      {pins?.flatMap(({ p }) => p.links.map(id => { const q = byId.get(id); if (!q || q.id < p.id) return null; const a = pinXY(p), b = pinXY(q); if (!a || !b) return null; return <line key={'k' + p.id + id} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="mi-link" strokeWidth={1.4 * ps} strokeDasharray={`${5 * ps} ${4 * ps}`} /> }))}
      {badges && Object.entries(badges).map(([cc, b]) => { if (!b.n) return null; const [x, y] = labelAt(cc, geo.P); return <g key={'b' + cc} transform={`translate(${x},${y + 8 * ps})`} className="mi-badge" onClick={() => onCountry?.(cc)}>
        <circle r={12 * ps} /><text y={4 * ps} fontSize={11 * ps} textAnchor="middle">{b.n}</text>{b.hot > 0 && <g transform={`translate(${12 * ps},${-12 * ps})`}><Drop hot size={0.5 * ps} /></g>}</g> })}
      {facs?.filter(f => f.lat != null && f.lon != null).map(f => { const [x, y] = geo.P(f.lon!, f.lat!); const r = (f.on ? 8 : 6) * ps; return <g key={'f' + f.id} className={'mi-fac' + (f.on ? ' on' : '')} transform={`translate(${x},${y})`} onClick={() => { if (!drag.current?.moved) onFac?.(f.id) }} role="button" aria-label={f.name}>
        <rect x={-r} y={-r} width={2 * r} height={2 * r} rx={2 * ps} fill="#fff" stroke={STREAM_C[f.stream]} strokeWidth={2.6 * ps} /><rect x={-r / 2.4} y={-r / 2.4} width={r / 1.2} height={r / 1.2} fill={STREAM_C[f.stream]} /><title>{f.name}</title></g> })}
      {pins?.filter(x => pinXY(x.p)).sort((a, b) => Number(!!a.on) - Number(!!b.on) || (a.p.lat! < b.p.lat! ? 1 : -1)).map(({ p, on }) => { const [x, y] = pinXY(p)!; return <g key={p.id} className={'mi-pin' + (on ? ' on' : '')} transform={`translate(${x},${y})`} onClick={() => { if (!drag.current?.moved) onPin?.(p) }} role="button" aria-label={p.name}>
        <circle r={14 * ps} fill="transparent" />
        <Drop hot={p.lead === 'hot'} letter={glyph(p)} rim={STREAM_C[p.stream]} size={(on ? 1.25 : 0.95) * ps} title={`${p.name} — ${p.loc}`} />
      </g> })}
      {children}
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
