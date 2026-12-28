// A 3D assembly view for a Part[] list: assemble / disassemble, explode and cut sliders, labels and a parts
// list. Shared by the manufacturer library and the RFQ size stepper (lazy-loaded: it pulls in three.js).
import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useTheme } from '../lib/theme'
import { CamDirector, CutPlane, ProceduralModel, Studio, type Ctl, type ViewProps } from './Lab3D'
import type { Part } from '../content/products3d'
import { useElReport } from '../lib/elPick'

export type View3DText = { assemble: string; disassemble: string; exploded: string; cut: string; labels: string; cat: string; approx: string; ph?: [string, string, string] }
export const V3D_TX: Record<'en' | 'ar', View3DText> = {
  en: { assemble: 'Assemble', disassemble: 'Disassemble', exploded: 'Exploded', cut: 'Cutaway', labels: 'Labels', cat: 'Size from the catalogue', approx: 'Inner part: typical construction, size approximate', ph: ['Component', 'What it is', 'Catalogue no.'] },
  ar: { assemble: 'التجميع', disassemble: 'التفكيك', exploded: 'مفكك', cut: 'مقطع', labels: 'التسميات', cat: 'المقاس من الكتالوج', approx: 'جزء داخلي: تركيب نموذجي، المقاس تقريبي', ph: ['المكوّن', 'ما هو', 'رقم الكتالوج'] },
}

// list: true = names, 'table' = every part with its description and catalogue number; onOpen adds an open button to the selected part
export default function PartsView3D({ parts, fitKey, t, tag, list = true, onOpen, openLabel, pnHead, tall, labelsOff }: { parts: Part[]; fitKey: string; t: View3DText; tag?: string; list?: boolean | 'table'; onOpen?: (node: string) => void; openLabel?: string; pnHead?: [string, string, string]; tall?: boolean; labelsOff?: boolean }) {
  const theme = useTheme()
  const ctl = useRef<Ctl>({ explode: 0.5, anim: null, goal: null })
  const [explode, setExplode] = useState(0.5)
  const [cut, setCut] = useState(0)
  const [labels, setLabels] = useState(() => !labelsOff && innerWidth >= 700)
  const [sel, setSel] = useState(-1)
  const [cap, setCap] = useState('')
  const focus = useMemo(() => new Set<number>(), [])
  const nSteps = Math.max(...parts.map(p => p.step)) + 1
  const play = (dir: 1 | -1) => { ctl.current.goal = null; ctl.current.anim = { dir, t0: performance.now(), dur: 900 * nSteps } }
  const view: ViewProps = { parts, ctl, sel, labels, focus, notes: {}, onPick: setSel, onStep: setCap,
    stepText: (dir, k, n, names) => `${dir > 0 ? t.assemble : t.disassemble} ${k}/${n}: ${names.slice(0, 2).map(x => x.split(': ').pop()).join(', ')}${names.length > 2 ? ` +${names.length - 2}` : ''}`, onAnimEnd: e => { setExplode(e); setTimeout(() => setCap(''), 1500) } }
  const s = sel >= 0 ? parts[sel] : null
  useElReport(s ? { key: s.node, name: s.name, desc: s.desc, pn: s.pn, cat: s.src === 'cat' } : null)
  return <>
    <div className="stagewrap"><div className={'v3d' + (tall ? ' v3d-tall' : '')}>
      <Canvas camera={{ fov: 38 }} dpr={[1, 2]} gl={{ preserveDrawingBuffer: true, localClippingEnabled: true, antialias: true }} onPointerMissed={() => setSel(-1)}>
        <hemisphereLight args={['#ffffff', theme === 'light' ? '#8b949c' : '#3a4046', theme === 'light' ? 0.7 : 0.55]} />
        <directionalLight position={[6, 9, 7]} intensity={1.35} />
        <directionalLight position={[-7, 3, -5]} intensity={0.5} color="#ffe2c4" />
        <Suspense fallback={null}><ProceduralModel key={parts.map(p => p.node).join() + fitKey} {...view} /></Suspense>
        <OrbitControls makeDefault enableDamping />
        <CamDirector parts={parts} focus={focus} explode={explode} fitKey={fitKey} />
        <CutPlane parts={parts} cut={cut} />
        <Studio parts={parts} />
      </Canvas>
      {tag && <span className="modeltag">{tag}</span>}
      {s && <div className="selcap"><button className="selx" aria-label="close" onClick={() => setSel(-1)}>×</button><b>{s.name}</b><span>{s.desc}</span>{s.pn && <code>{s.pn}</code>}<em className={'src ' + s.src}>{s.src === 'cat' ? t.cat : t.approx}</em>{onOpen && <button className="primary" onClick={() => onOpen(s.node)}>{openLabel} →</button>}</div>}
      <div className="stepcap" aria-live="polite">{cap}</div>
    </div>
    <div className="vtools">
      <button onClick={() => play(1)}>▶ {t.assemble}</button><button onClick={() => play(-1)}>◀ {t.disassemble}</button>
      <label className="vt-r"><span>{t.exploded}</span><input type="range" min={0} max={100} value={Math.round(explode * 100)} onChange={e => { const x = +e.target.value / 100; ctl.current.anim = null; ctl.current.goal = null; ctl.current.explode = x; setExplode(x) }} /></label>
      <label className="vt-r"><span>{t.cut}</span><input type="range" min={0} max={100} value={Math.round(cut * 100)} onChange={e => setCut(+e.target.value / 100)} /></label>
      <button className={labels ? 'on' : ''} aria-pressed={labels} onClick={() => setLabels(!labels)}>{t.labels}</button>
    </div></div>
    {list === 'table' ? <details className="eat-pdet" open={innerWidth >= 700}><summary>{(pnHead ?? t.ph)?.[0] ?? 'Parts'} ({parts.length})</summary><table className="facts eat-ptab"><thead><tr><th>{(pnHead ?? t.ph)?.[0]}</th><th>{(pnHead ?? t.ph)?.[1]}</th><th>{(pnHead ?? t.ph)?.[2]}</th></tr></thead><tbody>
      {parts.map((p, i) => <tr key={p.node} className={i === sel ? 'on' : ''} onClick={() => setSel(i)}><td><b>{p.name}</b></td><td>{p.desc} <small className={'src ' + p.src}>{p.src === 'cat' ? t.cat : t.approx}</small></td><td>{p.pn ? <code>{p.pn}</code> : '—'}</td></tr>)}
    </tbody></table></details>
    : list && <ol className="eat-parts">{parts.map((p, i) => <li key={p.node}><button className={i === sel ? 'on' : ''} onClick={() => setSel(i)}><b>{p.name}</b> <small className={'src ' + p.src}>{p.src === 'cat' ? t.cat : t.approx}</small></button></li>)}</ol>}
  </>
}
