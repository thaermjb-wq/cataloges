import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { ContactShadows, Grid, Html, OrbitControls } from '@react-three/drei'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { GLTFLoader, type OrbitControls as OrbitImpl } from 'three-stdlib'
import { suspend } from 'suspend-react'
import { PRODUCTS, labelAnchor, partsBounds, type Material, type Part, type Product } from '../content/products3d'
import { buildPart, prepare, refinish, setLook } from '../lib/buildObject'
import { buildInput, buildLecture, type View } from '../lib/teacher'
import Teacher, { SUGGEST, TX } from './Teacher'
import { useTheme } from '../lib/theme'
import QuotePanel, { QTX } from './QuotePanel'
import { TRAY_DEFAULT, type Quote } from '../content/quoteCatalog'
import type { ItemMap, Engine } from '../lib/rfqReview'
import { setHandoff } from '../lib/handoff'
import { isSteelTray, openTraySystem } from '../lib/trayLink'
import { useProgress } from '../lib/progress'
import { RealProductPanel, usePhoto } from './RealProduct'
import CatalogueReal from './CatalogueReal'
import { PHOTOS, PhotoFig, prodPhoto } from './Photo'
import { EQUIPMENT } from '../content/equipment3d'
const ALL: Product[] = [...PRODUCTS, ...EQUIPMENT]
import { useLang } from '../i18n'
import { localizeProduct, shortAr } from '../content/products3d.ar'
import { useBackLayer } from '../lib/back'
import { onViewBus, showView } from '../lib/viewBus'

const clip = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 1e4)
const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const ease = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

type Anim = { dir: 1 | -1; t0: number; dur: number }
export type Ctl = { explode: number; anim: Anim | null; goal: number | null }
export type ViewProps = {
  parts: Part[]; ctl: React.MutableRefObject<Ctl>; sel: number; labels: boolean; focus: Set<number>; notes: Record<string, string>
  onPick: (i: number) => void; onStep: (s: string) => void; stepText: (dir: 1 | -1, k: number, n: number, names: string[]) => string; onAnimEnd: (explode: number) => void
}

function useDisposeOnChange(objs: THREE.Object3D[], geometries: boolean) {
  useEffect(() => () => objs.forEach(o => o.traverse(x => {
    const m = x as THREE.Mesh
    if (!m.isMesh) return
    if (geometries) m.geometry.dispose()
    ;(m.material as THREE.Material).dispose()
  })), [objs, geometries])
}

export function ProceduralModel(props: ViewProps) {
  const objs = useMemo(() => props.parts.map(p => prepare(buildPart(p), p.shell ? clip : null)), [props.parts])
  useDisposeOnChange(objs, true)
  return <ModelView {...props} objs={objs} />
}

// Loads a model as plain .glb, or as .glb.json ({ "glb": "<base64>" }) for static hosts
// that only serve web file types. Both hold the same binary glTF.
function useModel(url: string): THREE.Object3D {
  return suspend(async () => {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Model ${url}: HTTP ${res.status}`)
    const buf = url.endsWith('.json')
      ? Uint8Array.from(atob((await res.json()).glb as string), c => c.charCodeAt(0)).buffer
      : await res.arrayBuffer()
    return new Promise<THREE.Object3D>((ok, err) => new GLTFLoader().parse(buf, '', g => ok(g.scene), err))
  }, [url])
}

// Manufacturer CAD converted with `npm run step:glb` lives in public/models/cad/ (kept out of git) and is listed in
// models/cad/index.json as { "<product key>": "models/cad/<file>.glb.json" }. When a product has one, the lab
// shows it instead of the teaching model; parts the CAD file does not name fall back to the teaching geometry.
let cadIndex: Promise<Record<string, string>> | null = null
function useCad(key: string) {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    let live = true
    cadIndex ??= fetch(import.meta.env.BASE_URL + 'models/cad/index.json').then(r => (r.ok ? r.json() : {})).catch(() => ({}))
    cadIndex.then(ix => { if (live) setUrl(typeof ix[key] === 'string' ? ix[key] : null) })
    return () => { live = false }
  }, [key])
  return url
}

function GlbModel({ url, ...props }: ViewProps & { url: string }) {
  const scene = useModel(import.meta.env.BASE_URL + url)
  const objs = useMemo(() => props.parts.map(p => {
    const node = scene.getObjectByName(p.node)
    if (!node) console.warn(`GLB has no node "${p.node}", using built-in geometry`)
    const o = node ? refinish(node.clone(true), p) : buildPart(p)
    o.position.set(0, 0, 0)
    return prepare(o, p.shell ? clip : null)
  }), [scene, props.parts])
  useDisposeOnChange(objs, false)
  return <ModelView {...props} objs={objs} />
}

function ModelView({ parts, objs, ctl, sel, labels, focus, notes, onPick, onStep, onAnimEnd, stepText }: ViewProps & { objs: THREE.Object3D[] }) {
  const groups = useRef<(THREE.Group | null)[]>([])
  const lastStep = useRef('')
  const n = Math.max(...parts.map(p => p.step)) + 1

  useEffect(() => { objs.forEach((o, i) => setLook(o, i === sel || focus.has(i) ? 'hi' : focus.size ? 'dim' : 'norm')) }, [objs, sel, focus])

  useFrame((_, dt) => {
    const c = ctl.current
    if (c.goal != null && !c.anim) { // glide to an exploded amount the teacher asked for
      const d = c.goal - c.explode
      if (Math.abs(d) < 0.003) { c.explode = c.goal; c.goal = null } else c.explode += d * (1 - Math.exp(-dt * (RM ? 60 : 3.5)))
    }
    let tOf: (p: Part) => number = () => c.explode
    let cap = ''
    if (c.anim) {
      const pr = Math.min(1, (performance.now() - c.anim.t0) / c.anim.dur), s = pr * n
      const names = (k: number) => parts.filter(p => p.step === k).map(p => p.name)
      if (c.anim.dir > 0) {
        tOf = p => 1 - clamp01(s - p.step)
        const k = Math.min(n - 1, Math.floor(s)); cap = stepText(1, k + 1, n, names(k))
      } else {
        tOf = p => clamp01(s - (n - 1 - p.step))
        const k = Math.min(n - 1, Math.floor(s)); cap = stepText(-1, k + 1, n, names(n - 1 - k))
      }
      if (pr >= 1) { c.explode = c.anim.dir > 0 ? 0 : 1; c.anim = null; onAnimEnd(c.explode) }
    }
    if (cap !== lastStep.current) { lastStep.current = cap; if (cap) onStep(cap) }
    parts.forEach((p, i) => {
      const g = groups.current[i]
      if (!g) return
      const e = ease(tOf(p))
      g.position.set(p.off[0] * e, p.off[1] * e, p.off[2] * e)
    })
  })

  const click = (i: number) => (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 5) return // a drag, not a tap
    if (parts[i].shell && clip.distanceToPoint(e.point) < 0) return // hit a sliced-away face: let it pass through
    e.stopPropagation()
    onPick(i)
  }

  return <>{parts.map((p, i) => (
    <group key={p.node} ref={el => { groups.current[i] = el }} onClick={click(i)}>
      <primitive object={objs[i]} />
      {(focus.size ? focus.has(i) : labels) && <Html position={labelAnchor(p)} center zIndexRange={[20, 0]}>
        <button className={'lb' + (i === sel ? ' on' : '') + (notes[p.node] ? ' call' : '')} data-pri={i === sel ? 0 : notes[p.node] ? 1 + Object.keys(notes).indexOf(p.node) : 99} onClick={() => onPick(i)}>{notes[p.node] ? p.name.replace(/,\s*[0-9A-Z][\w./-]*\d[\w./-]*$/, '') : p.name}{notes[p.node] && <code>{notes[p.node]}</code>}</button>
      </Html>}
    </group>
  ))}</>
}

// Frames the whole model, or the parts the teacher is pointing at, and glides there.
export function CamDirector({ parts, focus, explode, fitKey }: { parts: Part[]; focus: Set<number>; explode: number; fitKey: number | string }) {
  const { camera, size } = useThree()
  const controls = useThree(s => s.controls) as unknown as OrbitImpl | null
  const portrait = size.width < size.height
  const goal = useRef<{ t: THREE.Vector3; p: THREE.Vector3; t0: number } | null>(null)
  const last = useRef<{ parts: Part[]; fitKey: number | string; fkey: string; portrait: boolean } | null>(null)
  const fkey = [...focus].sort().join(',')
  useEffect(() => {
    if (!controls) return
    const L = last.current
    // the explode slider alone moves the camera only while parts are highlighted
    if (L && L.parts === parts && L.fitKey === fitKey && L.fkey === fkey && L.portrait === portrait && !focus.size) return
    const sub = focus.size ? parts.filter((_, i) => focus.has(i)) : parts
    const [lo, hi] = partsBounds(sub, focus.size ? explode : 0.6)
    const c = new THREE.Vector3((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2)
    const [alo, ahi] = partsBounds(parts, 0.6)
    const whole = new THREE.Vector3(ahi[0] - alo[0], ahi[1] - alo[1], ahi[2] - alo[2]).length() / 2
    const r = Math.max(new THREE.Vector3(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]).length() / 2, whole * 0.28)
    const cam = camera as THREE.PerspectiveCamera
    const dist = (r / Math.sin((cam.fov * Math.PI) / 360) / Math.min(1, (size.width / size.height) * 1.1)) * (focus.size ? 1.05 : 0.85)
    const fresh = !L || L.parts !== parts || L.fitKey !== fitKey
    const dir = fresh || !focus.size ? new THREE.Vector3(0.75, 0.45, 1).normalize() : cam.position.clone().sub(controls.target).normalize()
    const p = c.clone().add(dir.multiplyScalar(dist))
    cam.near = whole / 50; cam.far = whole * 40; cam.updateProjectionMatrix()
    if ((!L || L.parts !== parts || L.portrait !== portrait) && !focus.size) { controls.target.copy(c); cam.position.copy(p); controls.update(); goal.current = null }
    else goal.current = { t: c, p, t0: performance.now() }
    last.current = { parts, fitKey, fkey, portrait }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parts, fitKey, controls, portrait, fkey, explode])
  useEffect(() => {
    if (!controls) return
    const off = () => { goal.current = null }
    controls.addEventListener('start', off)
    return () => controls.removeEventListener('start', off)
  }, [controls])
  useFrame((_, dt) => {
    const g = goal.current
    if (!g || !controls) return
    const k = RM ? 1 : 1 - Math.exp(-dt * 3.2)
    controls.target.lerp(g.t, k); camera.position.lerp(g.p, k); controls.update()
    if (performance.now() - g.t0 > 2500 || camera.position.distanceTo(g.p) < 1e-3) goal.current = null
  })
  return null
}

// Studio lighting: a neutral room reflected in metal parts (built locally, no download),
// soft contact shadows and a faint floor grid that scale with the model.
export function Studio({ parts }: { parts: Part[] }) {
  const { gl, scene } = useThree()
  const light = useTheme() === 'light'
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.environmentIntensity = light ? 0.7 : 0.55
    return () => { scene.environment = null; env.dispose(); pm.dispose() }
  }, [gl, scene, light])
  const [lo, hi] = useMemo(() => partsBounds(parts, 0.6), [parts])
  const size = Math.max(hi[0] - lo[0], hi[2] - lo[2]) * 1.6
  const cx = (lo[0] + hi[0]) / 2, cz = (lo[2] + hi[2]) / 2, y = lo[1] - 0.02
  return <>
    <ContactShadows position={[cx, y, cz]} scale={size} far={(hi[1] - lo[1]) * 1.2 + 0.1} blur={2.4} opacity={light ? 0.38 : 0.55} resolution={512} color={light ? "#1c2833" : "#000000"} />
    <Grid position={[cx, y - 0.005, cz]} args={[size * 2, size * 2]} cellSize={size / 24} sectionSize={size / 4} cellColor={light ? "#d3d9de" : "#3d454c"} sectionColor={light ? "#b4bdc5" : "#5a646d"} fadeDistance={size * 1.6} fadeStrength={1.4} infiniteGrid={false} />
  </>
}

// Moves the cutaway plane smoothly to the asked depth.
export function CutPlane({ parts, cut }: { parts: Part[]; cut: number }) {
  const [lo, hi] = useMemo(() => partsBounds(parts), [parts])
  const cur = useRef(cut)
  useFrame((_, dt) => {
    cur.current += (cut - cur.current) * (RM ? 1 : 1 - Math.exp(-dt * 4))
    if (Math.abs(cut - cur.current) < 1e-3) cur.current = cut
    clip.constant = cur.current > 1e-3 ? hi[0] - (hi[0] - lo[0]) * 0.55 * cur.current : 1e4
  })
  return null
}

export default function Lab3D({ only }: { only?: string[] } = {}) {
  const LIST = only ? ALL.filter(p => only.includes(p.key)) : PRODUCTS
  const { p: prog, explorePart } = useProgress()
  const { lang, t } = useLang()
  const [key, setKey] = useState(() => LIST[0]?.key ?? 'st')
  const [variant, setVariant] = useState(0)
  const [material, setMaterial] = useState<Material>('grp')
  const [explode, setExplode] = useState(0.55)
  const [cut, setCut] = useState(0)
  const [labels, setLabels] = useState(() => innerWidth >= 700) // crowded on phones; tap parts instead
  const [sel, setSel] = useState(-1)
  useBackLayer(sel >= 0, () => setSel(-1))
  const [fitKey, setFitKey] = useState(0)
  const [cap, setCap] = useState('')
  const ctl = useRef<Ctl>({ explode: 0.55, anim: null, goal: null })
  const [focusNodes, setFocusNodes] = useState<string[]>([])
  const [notes, setNotes] = useState<Record<string, string>>({})
  const cfgFor = (k: string): ItemMap => ({ id: 'lab', engine: (k === 'ct' ? 'tray' : k) as Engine, qty: 1, tray: { ...TRAY_DEFAULT }, site: { zone: 1, gas: 'IIB', tclass: 3, taMax: 55, ip: 66 }, assumptions: [] })
  const [cfg, setCfg] = useState<ItemMap>(() => cfgFor(LIST[0]?.key ?? 'st'))
  useEffect(() => setCfg(cfgFor(key)), [key])
  const [subtitle, setSubtitle] = useState('')
  const capTimer = useRef(0)
  const photo = usePhoto(key)
  const [showPhoto, setShowPhoto] = useState(false)
  useEffect(() => setShowPhoto(false), [key])

  const product = ALL.find(p => p.key === key) as Product
  const isEq = !!product.ref
  const cad = useCad(key)
  const built = useMemo(() => product.build({ variant, material }), [product, variant, material])
  const loc = useMemo(() => lang === 'ar' ? localizeProduct(product, built, material) : { name: product.name, sum: product.sum, variants: product.variants, parts: built }, [lang, product, built, material])
  const parts = loc.parts
  const nSteps = Math.max(...parts.map(p => p.step)) + 1
  const explored = prog.parts[key]?.filter(n => parts.some(p => p.node === n)).length ?? 0

  // Hide labels that would sit on top of one already shown (selected and called-out ones win)
  const v3d = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const id = window.setInterval(() => {
      const box = v3d.current
      if (!box) return
      const els = Array.from(box.querySelectorAll<HTMLElement>('.lb'))
      els.sort((a, b) => Number(a.dataset.pri ?? 99) - Number(b.dataset.pri ?? 99))
      const shown: DOMRect[] = []
      for (const el of els) {
        el.style.visibility = ''
        const r = el.getBoundingClientRect()
        const hit = shown.some(o => r.left < o.right + 4 && r.right > o.left - 4 && r.top < o.bottom + 2 && r.bottom > o.top - 2)
        if (hit) el.style.visibility = 'hidden'; else shown.push(r)
      }
    }, 300)
    return () => clearInterval(id)
  }, [])

  const focus = useMemo(() => new Set(focusNodes.map(n => parts.findIndex(p => p.node === n)).filter(i => i >= 0)), [focusNodes, parts])

  const stop = () => { ctl.current.anim = null; setCap('') }
  const choose = (k: string) => { stop(); setKey(k); setVariant(0); setSel(-1); setFocusNodes([]); setNotes({}) }
  const play = (dir: 1 | -1) => {
    const dur = 1100 * nSteps
    ctl.current.goal = null
    ctl.current.anim = { dir, t0: performance.now() - (RM ? dur : 0), dur }
  }
  // The teacher drives the model through this: switch product, highlight, explode, cut, animate.
  const applyView = useCallback((v: View) => {
    ctl.current.anim = null; setCap('')
    let k = key, vr = variant
    if (v.product && v.product !== key && LIST.some(p => p.key === v.product)) { k = v.product; vr = 0; setKey(k); setSel(-1) }
    const nv = ALL.find(p => p.key === k)?.variants?.length ?? 1
    if (v.variant != null && v.variant < nv) vr = v.variant
    if (vr !== variant || k !== key) setVariant(vr)
    if (v.focus) { setFocusNodes(v.focus); setSel(-1) }
    if (v.notes || v.focus) setNotes(v.notes ?? {})
    if (v.explode != null) { ctl.current.goal = v.explode; setExplode(v.explode) }
    if (v.cut != null) setCut(v.cut)
    if (v.play) { const dur = 1100 * 6, dir = v.play === 'assemble' ? 1 : -1; ctl.current.goal = null; ctl.current.anim = { dir, t0: performance.now() - (RM ? dur : 0), dur } }
  }, [key, variant])
  const applyRef = useRef(applyView)
  applyRef.current = applyView
  useEffect(() => onViewBus((fo, _k, src) => { const p = fo.find(x => x.startsWith('prod:'))?.slice(5); if (src === 'card' && p) applyRef.current({ product: p }) }), [])
  useEffect(() => { showView(['prod:' + key], '3d') }, [key])
  const pick = (i: number) => { setSel(i); if (i >= 0) { setFocusNodes([]); explorePart(key, parts[i].node) } }
  const view: ViewProps = {
    parts, ctl, sel, labels, focus, notes, onPick: pick,
    onStep: s => { clearTimeout(capTimer.current); setCap(s) },
    stepText: (d, k, n, names) => (d > 0 ? t.stepFit : t.stepRemove)(k, n, names),
    onAnimEnd: e => { setExplode(e); capTimer.current = window.setTimeout(() => setCap(''), 1800) },
  }
  const s = sel >= 0 ? parts[sel] : null
  const theme = useTheme()
  const [barHost, setBarHost] = useState<HTMLDivElement | null>(null)

  const resetView = () => { stop(); ctl.current.goal = null; ctl.current.explode = 0; setExplode(0); setCut(0); setSel(-1); setFocusNodes([]); setFitKey(k => k + 1) }
  return (
    <div className="lab">
      <div className="labmain">
      <div className="prodbar">
        {LIST.length > 1 && <div className="prods">{LIST.map(p => (
          <button key={p.key} className={p.key === key ? 'on' : ''} onClick={() => choose(p.key)}>
            {lang === 'ar' ? (shortAr(p.key) ?? p.short) : p.short}{(prog.parts[p.key]?.length ?? 0) > 0 && <span className="tick" aria-label={t.explored}> ✓</span>}
          </button>))}
        </div>}
        {loc.variants && <label className="pb-sel"><span>{t.config}</span>
          <select id="var" value={variant} onChange={e => { stop(); setSel(-1); setFocusNodes([]); setVariant(+e.target.value) }}>
            {loc.variants.map((v, i) => <option key={v} value={i}>{v}</option>)}</select></label>}
        {product.materials && <label className="pb-sel pb-mat"><span>{t.material}</span>
          <select id="mat" value={material} onChange={e => { stop(); setMaterial(e.target.value as Material) }}>
            <option value="grp">{t.grp}</option><option value="ss">{t.ss}</option></select></label>}
      </div>
      {key === 'ct' && <a className="tx-banner" href="#tray/project"><b>{lang === 'ar' ? 'المشروع الكامل ثلاثي الأبعاد' : 'The whole project in 3D'}</b><span>{lang === 'ar' ? 'مسار كامل على حامل أنابيب بكل قطعه وأرقامها: انقر أي جزء لتتعمق فيه' : 'A complete route on a pipe rack, every part numbered: tap any part to go deeper'}</span><i>→</i></a>}
      <CatalogueReal pkey={key} lang={lang} />
      <div className="stagewrap">
        <div className="v3d" ref={v3d}>
        <Canvas camera={{ fov: 38 }} dpr={[1, 2]} gl={{ localClippingEnabled: true, antialias: true }} onPointerMissed={e => { if (!(e.target as HTMLElement)?.closest?.('.lb')) setSel(-1) }}>
          <hemisphereLight args={['#ffffff', theme === 'light' ? '#8b949c' : '#3a4046', theme === 'light' ? 0.7 : 0.55]} />
          <directionalLight position={[6, 9, 7]} intensity={1.35} />
          <directionalLight position={[-7, 3, -5]} intensity={0.5} color="#ffe2c4" />
          <Suspense fallback={<Html center><span className="loading">{t.loadingModel}</span></Html>}>
            {cad ? <GlbModel key={key + ':cad'} url={cad} {...view} /> : product.glb ? <GlbModel key={key} url={product.glb} {...view} /> : <ProceduralModel key={key} {...view} />}
          </Suspense>
          <OrbitControls makeDefault enableDamping />
          <CamDirector parts={parts} focus={focus} explode={explode} fitKey={fitKey} />
          <CutPlane parts={parts} cut={cut} />
          <Studio parts={parts} />
        </Canvas>
        <span className={'modeltag' + (cad ? ' cad' : '')}>{cad ? (lang === 'ar' ? 'نموذج CAD من المصنّع' : 'Manufacturer CAD model') : isEq ? (lang === 'ar' ? 'مبني من صورة مرجعية، مقاسات تقديرية' : 'Built from a reference photo, estimated sizes') : (lang === 'ar' ? 'نموذج تعليمي، مقاسات تقريبية' : 'Teaching model, approximate sizes')}</span>
        {subtitle && !cap && <div className="subtitle">{subtitle}</div>}
        {s && <div className="selcap"><b>{s.name}</b>{s.pn && <code>{s.pn}</code>}<span>{s.desc}</span></div>}
        <div className="stepcap" aria-live="polite">{cap}</div>
        {showPhoto && photo.url && <figure className="photo-over"><img src={photo.url} alt={t.photoAlt} /><button onClick={() => setShowPhoto(false)} aria-label={t.hidePhoto}>×</button></figure>}
      </div>
        <div className="vtools">
          <button onClick={() => play(1)} title={t.assemble}>▶ {t.assemble}</button>
          <button onClick={() => play(-1)} title={t.disassemble}>◀ {t.disassemble}</button>
          <label className="vt-r"><span>{t.exploded}</span><input type="range" id="ex" min={0} max={100} value={Math.round(explode * 100)}
            onChange={e => { stop(); const v = +e.target.value / 100; ctl.current.goal = null; ctl.current.explode = v; setExplode(v) }} /></label>
          <label className="vt-r"><span>{t.cutaway}</span><input type="range" id="cut" min={0} max={100} value={Math.round(cut * 100)} onChange={e => setCut(+e.target.value / 100)} /></label>
          <button className={labels ? 'on' : ''} aria-pressed={labels} onClick={() => setLabels(!labels)}>{t.labels}</button>
          <button onClick={resetView} aria-label={t.resetView} title={t.resetView}>⟲</button>
        </div>
        <div className="tbar" ref={setBarHost} />
      </div>
      {!isEq && <details className="teach cfgq"><summary>{QTX[lang].cfg}</summary>
        <p className="note">{QTX[lang].cfgNote}</p>
        <QuotePanel m={cfg} lang={lang} onChange={setCfg} label={loc.name} openInputs
          onLine={(l, q) => applyView({ product: q.product, variant: l.variant ?? q.variant, focus: [l.node!], explode: 0.55, cut: 0, notes: { [l.node!]: l.pn.length > 26 ? l.pn.split(/[ ,]/)[0] : l.pn } })}
          onExplain={(q: Quote) => {
            if (cfg.engine === 'tray' && isSteelTray(q)) { openTraySystem(cfg.tray, q, lang, { context: JSON.stringify({ inputs: cfg.tray, quote: { title: q.title, lines: q.lines.map(l => `${l.qty} ${l.unit} ${l.pn}: ${l.why}`), checks: q.checks.map(c => `${c.label}: ${c.value} (${c.note})`) } }).slice(0, 9000) }); return }
            const focusN = [...new Set(q.lines.filter(l => l.node && (l.variant ?? q.variant) === q.variant).map(l => l.node!))]
            const nts: Record<string, string> = {}
            for (const l of q.lines) if (l.node && (l.variant ?? q.variant) === q.variant) nts[l.node] = (nts[l.node] ? nts[l.node] + ' · ' : '') + (l.pn.length > 26 ? l.pn.split(/[ ,]/)[0] : l.pn)
            const question = lang === 'ar' ? 'اشرح لي عرض السعر هذا على النموذج: كل رقم قطعة، ولماذا اخترناه، وأين يُركّب، وما الذي يجب تأكيده.' : 'Walk me through this quote on the model: each part number, why it was chosen, where it fits, and what to confirm.'
            setHandoff({ view: { product: q.product, variant: q.variant, focus: focusN, explode: 0.5, cut: 0, notes: nts }, question, context: JSON.stringify({ inputs: cfg.engine === 'tray' ? cfg.tray : cfg.site, quote: { title: q.title, lines: q.lines.map(l => `${l.qty} ${l.unit} ${l.pn}: ${l.why}`), checks: q.checks.map(c => `${c.label}: ${c.value} (${c.note})`) } }).slice(0, 9000) })
          }} />
      </details>}
      </div>
      <div className="labteach">
        <Teacher ctxKey={key} resetKey={`${key}:${variant}`} handoffProduct={key} barHost={barHost}
        lecture={() => buildLecture(key, variant, loc.name, loc.sum, parts, lang, TX[lang])}
        turns={(q, step, web, history, extra) => buildInput({ product: key, variant, lang, partsOnScreen: parts, productName: loc.name, variantName: loc.variants?.[variant], selected: s?.node, history, extra }, q, step, web).turns}
        willReset={v => (!!v.product && v.product !== key) || (v.variant != null && v.variant !== variant)}
        suggest={SUGGEST[key]?.[lang] ?? []} onView={applyView} onSubtitle={setSubtitle} />
      </div>
      <div className="side">
        <div className="info" aria-live="polite">
          <b>{s ? s.name : loc.name}</b>
          {s?.pn && <p className="pn">{t.catNo} <code>{s.pn}</code></p>}
          <p>{s ? s.desc : loc.sum}</p>
          {s?.src && <p className={'src ' + s.src}>{s.src === 'cat' ? t.srcCat : t.srcApprox}</p>}
          <small>{t.partsExplored(explored, parts.length)}</small>
        </div>
        {product.ref ? <details className="real refread" open>
          <summary>{lang === 'ar' ? 'ما قُرئ من الصورة المرجعية' : 'What was read off the reference photo'}</summary>
          {PHOTOS[product.ref.photo] && <PhotoFig k={product.ref.photo} lang={lang} />}
          <ul className="rules">{product.ref.seen.map(x => <li key={x[0]}>{lang === 'ar' ? x[1] : x[0]}</li>)}</ul>
          <p className="note">{lang === 'ar' ? 'النموذج لا ينسخ الصورة: بُني من هذه الملاحظات بنسب الصورة، والأجزاء التي لا تظهر فيها تتبع الممارسة المعتادة.' : 'The model does not copy the photo: it was built from these observations at the photo\'s proportions, and parts the photo cannot show follow typical practice.'}</p>
        </details> : <>
        <PhotoFig k={prodPhoto(key)} lang={lang} />
        <RealProductPanel pkey={key} photo={photo} showing={showPhoto} onShow={setShowPhoto} /></>}
      </div>
    </div>
  )
}
