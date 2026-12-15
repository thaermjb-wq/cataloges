import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { Box, SceneDef } from '../content/scenes/types'
import { bidi } from '../content/scenes/kit'

// The illustrated stage. It shows one drawing, moves a camera (the SVG viewBox) onto the parts
// being explained, dims everything else, rings the parts and writes their callouts.
const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2)

type Props = {
  scene: SceneDef
  lang: 'en' | 'ar'
  focus: string[]
  notes: Record<string, string>
  zoom?: number
  picked: string | null
  onPick: (id: string) => void
}

const union = (bs: Box[]): Box => {
  const x0 = Math.min(...bs.map(b => b[0])), y0 = Math.min(...bs.map(b => b[1]))
  const x1 = Math.max(...bs.map(b => b[0] + b[2])), y1 = Math.max(...bs.map(b => b[1] + b[3]))
  return [x0, y0, x1 - x0, y1 - y0]
}
// grow a box to the stage's aspect ratio around its centre
const fit = (b: Box, ar: number): Box => {
  let [x, y, w, h] = b
  if (w / h > ar) { const nh = w / ar; y -= (nh - h) / 2; h = nh } else { const nw = h * ar; x -= (nw - w) / 2; w = nw }
  return [x, y, w, h]
}

export default function Stage({ scene, lang, focus, notes, zoom, picked, onPick }: Props) {
  const svg = useRef<SVGSVGElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const cur = useRef<Box>(scene.vb)
  const anim = useRef<{ from: Box; to: Box; t0: number } | null>(null)
  const [boxes, setBoxes] = useState<Record<string, Box>>({})
  const [target, setTarget] = useState<Box>(scene.vb)
  const [size, setSize] = useState({ w: 960, h: 540 })
  const s = (en: string, ar: string) => (lang === 'ar' ? ar : en)
  const body = useMemo(() => scene.draw ? scene.draw(s) : null, [scene, lang]) // eslint-disable-line react-hooks/exhaustive-deps
  const raw = useMemo(() => scene.raw ? scene.raw(lang) : '', [scene, lang])
  const shown = picked ? [...new Set([...focus, picked])] : focus

  useEffect(() => {
    const el = host.current
    if (!el) return
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth || 960, h: el.clientHeight || 540 }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Where each pointed-at part is, in drawing units
  useLayoutEffect(() => {
    const root = svg.current
    if (!root) return
    const out: Record<string, Box> = {}
    const ctm = root.getScreenCTM()
    for (const id of shown) {
      const fixed = scene.boxes?.[id]
      if (fixed) { out[id] = fixed; continue }
      const el = root.querySelector(`[data-p="${CSS.escape(id)}"]`) as SVGGraphicsElement | null
      if (!el || !ctm) continue
      const r = el.getBoundingClientRect()
      if (!r.width && !r.height) continue
      const inv = ctm.inverse()
      const p0 = new DOMPoint(r.left, r.top).matrixTransform(inv), p1 = new DOMPoint(r.right, r.bottom).matrixTransform(inv)
      out[id] = [p0.x, p0.y, p1.x - p0.x, p1.y - p0.y]
    }
    setBoxes(out)
    // highlight classes on the drawing itself
    root.querySelectorAll('[data-p]').forEach(el => el.classList.toggle('hl', shown.includes(el.getAttribute('data-p')!)))
    root.classList.toggle('focusing', shown.length > 0)
  }, [scene, lang, shown.join('|')]) // eslint-disable-line react-hooks/exhaustive-deps

  // Camera target: the parts being explained, or the whole drawing
  useEffect(() => {
    const ar = size.w / Math.max(1, size.h)
    const bs = focus.map(id => boxes[id]).filter(Boolean)
    let t: Box
    if (bs.length && zoom !== 0) {
      const u = union(bs), pad = Math.max(u[2], u[3]) * 0.28 + scene.vb[2] * 0.03
      const minW = scene.vb[2] * (zoom ?? 0.6)
      let b: Box = [u[0] - pad, u[1] - pad * 0.8, u[2] + 2 * pad, u[3] + 1.8 * pad]
      if (b[2] < minW) b = [b[0] - (minW - b[2]) / 2, b[1], minW, b[3]]
      t = fit(b, ar)
      // keep within the drawing where possible
      const [vx, vy, vw, vh] = fit(scene.vb, ar)
      if (t[2] <= vw) t[0] = Math.min(Math.max(t[0], vx), vx + vw - t[2])
      if (t[3] <= vh) t[1] = Math.min(Math.max(t[1], vy), vy + vh - t[3])
    } else t = fit(scene.vb, ar)
    setTarget(t)
  }, [boxes, focus.join('|'), zoom, size.w, size.h, scene]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { anim.current = { from: cur.current, to: target, t0: performance.now() } }, [target])
  // a new drawing starts from its own full view
  useEffect(() => { cur.current = fit(scene.vb, size.w / Math.max(1, size.h)); anim.current = null; svg.current?.setAttribute('viewBox', cur.current.join(' ')) }, [scene]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let raf = 0
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const a = anim.current
      if (!a) return
      const k = RM ? 1 : Math.min(1, (now - a.t0) / 1100), e = ease(k)
      cur.current = a.from.map((v, i) => v + (a.to[i] - v) * e) as Box
      svg.current?.setAttribute('viewBox', cur.current.map(n => n.toFixed(2)).join(' '))
      if (k >= 1) anim.current = null
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Callouts are sized for the final camera so text stays readable
  const u = target[2] / Math.max(1, size.w) // drawing units per screen pixel
  const fs = 14 * u, padX = 8 * u, padY = 5 * u
  const callouts = shown.map((id, i) => {
    const b = boxes[id]
    if (!b) return null
    const txt = notes[id] ?? (id === picked ? s(...(scene.parts[id] ?? [id, id])) : '')
    const ring = <rect key={'r' + id} className={'ring' + (id === picked && !focus.includes(id) ? ' pk' : '')} x={b[0] - 6 * u} y={b[1] - 6 * u} width={b[2] + 12 * u} height={b[3] + 12 * u} rx={10 * u} strokeWidth={3 * u} style={{ animationDelay: `${i * 0.12}s` }} />
    if (!txt) return ring
    const w = Math.min(txt.length * fs * (lang === 'ar' ? 0.5 : 0.53) + 2 * padX, target[2] * 0.9), h = fs + 2 * padY
    const above = b[1] - target[1] > h + 22 * u
    let x = b[0] + b[2] / 2 - w / 2
    x = Math.min(Math.max(x, target[0] + 6 * u), target[0] + target[2] - w - 6 * u)
    const y = above ? b[1] - 14 * u - h : Math.min(b[1] + b[3] + 14 * u, target[1] + target[3] - h - 4 * u)
    const ax = Math.min(Math.max(b[0] + b[2] / 2, x + 8 * u), x + w - 8 * u)
    return <g key={'c' + id} className="callout" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
      {ring}
      <line x1={ax} y1={above ? y + h : y} x2={ax} y2={above ? b[1] - 6 * u : b[1] + b[3] + 6 * u} strokeWidth={2 * u} />
      <rect x={x} y={y} width={w} height={h} rx={6 * u} />
      <text x={x + w / 2} y={y + padY + fs * 0.82} fontSize={fs} textAnchor="middle">{bidi(txt)}</text>
    </g>
  })

  const click = (e: React.MouseEvent<SVGSVGElement>) => {
    const el = (e.target as Element).closest('[data-p]')
    if (el) { onPick(el.getAttribute('data-p')!); return }
    if (!scene.boxes || !svg.current) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM()!.inverse())
    const hit = Object.entries(scene.boxes).filter(([, b]) => p.x >= b[0] && p.x <= b[0] + b[2] && p.y >= b[1] && p.y <= b[1] + b[3])
      .sort((a, b) => a[1][2] * a[1][3] - b[1][2] * b[1][3])[0]
    if (hit) onPick(hit[0])
  }

  return <div className="stage2d" ref={host} style={scene.sky ? { background: scene.sky } : undefined}>
    <svg ref={svg} viewBox={scene.vb.join(' ')} preserveAspectRatio="xMidYMid meet" role="img" aria-label={s(scene.en, scene.ar)} onClick={click} direction="ltr">
      <g key={scene.id + lang} className="scene-in">
        {raw ? <g dangerouslySetInnerHTML={{ __html: raw }} /> : body}
      </g>
      <g className="ovl">{callouts}</g>
    </svg>
  </div>
}
