// A detailed model built in Claude 3D Builds (Partdown CAD), exported as binary glTF and shown here.
// Loads models/x.glb.json ({ "glb": "<base64>" }) like the lab; fits the camera to the model.
// Tools: take apart / assemble (moves each part of the model out from the centre and back), cutaway (a clipping
// plane along side, front or top), tap a part (or pick it in the list) to see its name and role, show only that
// part, and step-by-step assembly in the order the parts go on. The parts are the bodies of the 3D Builds model;
// bodies with the same name (screws[0], screws[1] …) form one group.
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import * as THREE from 'three'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useTheme } from '../lib/theme'
import { useLang } from '../i18n'
import { partGroup, partInfo } from '../content/cadParts'

const cache = new Map<string, Promise<THREE.Object3D>>()
function load(url: string) {
  let p = cache.get(url)
  if (!p) {
    p = fetch(import.meta.env.BASE_URL + url).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then((j: { glb: string }) => new Promise<THREE.Object3D>((ok, err) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(Uint8Array.from(atob(j.glb), c => c.charCodeAt(0)).buffer, '', g => ok(g.scene), err)))
    cache.set(url, p)
  }
  return p
}

function Env({ light }: { light: boolean }) {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env; scene.environmentIntensity = light ? 0.9 : 0.65
    gl.localClippingEnabled = true
    return () => { scene.environment = null; env.dispose(); pm.dispose() }
  }, [gl, scene, light])
  return null
}

function Fit({ obj, view }: { obj: THREE.Object3D; view: [number, number, number] }) {
  const { camera, controls } = useThree() as unknown as { camera: THREE.PerspectiveCamera; controls: { target: THREE.Vector3; update: () => void } | null }
  useEffect(() => {
    const b = new THREE.Box3().setFromObject(obj), c = b.getCenter(new THREE.Vector3()), r = b.getSize(new THREE.Vector3()).length() / 2
    const d = r / Math.sin((camera.fov * Math.PI) / 360) * 0.92, dir = new THREE.Vector3(...view).normalize()
    camera.position.copy(c).addScaledVector(dir, d); camera.near = d / 100; camera.far = d * 20; camera.updateProjectionMatrix()
    if (controls) { controls.target.copy(c); controls.update() } else camera.lookAt(c)
  }, [obj, camera, controls, view])
  return null
}

// oil & gas models sit in models/<name>.glb.json, Ex product models in models/cad/
const facModel = (url: string) => (url.includes('/cad/') ? null : /([^/]+)\.glb\.json$/.exec(url)?.[1] ?? null)

type Part = { o: THREE.Object3D; home: THREE.Vector3; off: THREE.Vector3; g: string; k: number }
export type Cut = 'off' | 'x' | 'z' | 'y'
export type Group = { g: string; n: number; s: number }

// The parts are the children of the model's root node (one node per body in 3D Builds).
function partsOf(root: THREE.Object3D, model: string | null) {
  root.updateMatrixWorld(true)
  let n = root
  while (n.children.length === 1 && !(n.children[0] as THREE.Mesh).isMesh) n = n.children[0]
  const list = n.children.length > 1 ? n.children : [n]
  const all = new THREE.Box3().setFromObject(root), c = all.getCenter(new THREE.Vector3()), s = all.getSize(new THREE.Vector3())
  const R = Math.max(s.x, s.y, s.z) / 2
  return list.map((o): Part => {
    const b = new THREE.Box3().setFromObject(o), pc = b.getCenter(new THREE.Vector3()), ps = b.getSize(new THREE.Vector3())
    // ground slabs and pads (bottom of the model, most of its footprint) stay put
    const ground = b.min.y - all.min.y < s.y * 0.02 && ps.x * ps.z > s.x * s.z * 0.45 && ps.y < s.y * 0.25
    const v = pc.clone().sub(c)
    if (v.length() < R * 0.08) v.set(0, R * 0.35, 0)
    v.y = Math.max(v.y, 0) * 1.2 + R * 0.08
    v.multiplyScalar(0.55)
    // offset is worked out in world units; turn it into the part's parent units (the model root scales mm to m)
    if (o.parent) v.applyMatrix3(new THREE.Matrix3().setFromMatrix4(o.parent.matrixWorld).invert())
    return { o, home: o.position.clone(), off: ground ? new THREE.Vector3() : v, g: partGroup(o.name || 'part', model), k: 0 }
  })
}

// groups in assembly order (step of the part kind, then the order the model lists them)
function groupsOf(parts: Part[], model: string | null): Group[] {
  const m = new Map<string, Group & { i: number }>()
  parts.forEach((p, i) => { const e = m.get(p.g); if (e) e.n++; else m.set(p.g, { g: p.g, n: 1, s: partInfo(p.g, model).s, i }) })
  return [...m.values()].sort((a, b) => a.s - b.s || a.i - b.i).map(({ g, n, s }) => ({ g, n, s }))
}

function Model({ url, view, onBox, onGroups, ex, cut, cutAt, onPick, pick, only, step, order }: {
  url: string; view: [number, number, number]; onBox: (b: THREE.Box3) => void; onGroups: (g: Group[]) => void
  ex: number; cut: Cut; cutAt: number; onPick: (g: string | null) => void; pick: string | null; only: boolean
  step: number | null; order: string[]
}) {
  const [obj, setObj] = useState<THREE.Object3D | null>(null)
  const fam = facModel(url)
  const parts = useRef<Part[]>([]), box = useRef<THREE.Box3 | null>(null), shown = useRef(0)
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), [])
  useEffect(() => {
    let live = true
    load(url).then(o => {
      if (!live) return
      const c = o.clone()
      // own materials, so a cut or highlight in this window does not change other windows showing the same model
      c.traverse(m => { const me = m as THREE.Mesh; if (me.isMesh) me.material = Array.isArray(me.material) ? me.material.map(x => x.clone()) : me.material.clone() })
      parts.current = partsOf(c, fam); box.current = new THREE.Box3().setFromObject(c)
      setObj(c); onBox(box.current.clone()); onGroups(groupsOf(parts.current, fam))
    }).catch(() => undefined)
    return () => { live = false }
  }, [url, onBox, onGroups, fam])
  // cut plane and highlight
  useEffect(() => {
    if (!obj || !box.current) return
    const b = box.current, ax = cut === 'off' ? null : cut
    if (ax) {
      const n = new THREE.Vector3(ax === 'x' ? -1 : 0, ax === 'y' ? -1 : 0, ax === 'z' ? -1 : 0)
      const lo = b.min[ax], hi = b.max[ax]
      plane.set(n, lo + (hi - lo) * cutAt)
    }
    const hl = step != null && step > 0 ? order[step - 1] : pick
    for (const p of parts.current) p.o.traverse(m => {
      const me = m as THREE.Mesh; if (!me.isMesh) return
      const on = !!hl && p.g === hl
      for (const mt of (Array.isArray(me.material) ? me.material : [me.material]) as THREE.MeshStandardMaterial[]) {
        mt.clippingPlanes = ax ? [plane] : null
        mt.side = ax ? THREE.DoubleSide : THREE.FrontSide
        if (mt.emissive) mt.emissive.set(on ? '#d9822b' : '#000000')
        mt.needsUpdate = true
      }
    })
  }, [obj, cut, cutAt, pick, plane, step, order])
  // which parts show: all; only the picked group; or, step by step, the groups put on so far
  useEffect(() => {
    for (const p of parts.current) {
      const gi = order.indexOf(p.g)
      const vis = step != null ? gi < step : only && pick ? p.g === pick : true
      if (!vis) p.k = 1 // a part that comes back flies in from its taken-apart place
      p.o.visible = vis
    }
  }, [obj, step, order, only, pick])
  // move the parts smoothly towards their take-apart amount
  useFrame((st, dt) => {
    if (!parts.current.length) return
    const tgt = step != null ? 0 : ex, a = Math.min(1, dt * 6)
    const was = shown.current
    shown.current = Math.abs(shown.current - tgt) < 1e-3 ? tgt : shown.current + (tgt - shown.current) * a
    // pull the camera back as the parts spread out, so they stay in view
    const ctl = st.controls as unknown as { target: THREE.Vector3; update: () => void } | null
    if (ctl && was !== shown.current) { const f = (1 + 0.8 * shown.current) / (1 + 0.8 * was), d = st.camera.position.clone().sub(ctl.target); st.camera.position.copy(ctl.target).addScaledVector(d, f); ctl.update() }
    for (const p of parts.current) {
      if (!p.o.visible) continue
      const t = step != null ? 0 : ex
      if (p.k === t) continue
      p.k = Math.abs(p.k - t) < 1e-3 ? t : p.k + (t - p.k) * a
      p.o.position.copy(p.home).addScaledVector(p.off, p.k)
    }
  })
  if (!obj) return null
  const tap = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    let o: THREE.Object3D | null = e.object
    while (o && !parts.current.some(p => p.o === o)) o = o.parent
    const g = o ? parts.current.find(p => p.o === o)?.g ?? null : null
    onPick(g && g !== pick ? g : null)
  }
  return <><primitive object={obj} onClick={tap} /><Fit obj={obj} view={view} /></>
}

export default function CadWin({ url, title, note, view = [1, 0.7, 1.3], height, toolsHost, bare }: {
  url: string; title: string; note: string; view?: [number, number, number]; height?: string
  // toolsHost: put the tools and note in this element (the window then fills its parent); bare: no title badge
  toolsHost?: HTMLElement | null; bare?: boolean
}) {
  const light = useTheme() === 'light'
  const { lang } = useLang(), ar = lang === 'ar', li = ar ? 1 : 0
  const [box, setBox] = useState<THREE.Box3 | null>(null), [groups, setGroups] = useState<Group[]>([])
  const [ex, setEx] = useState(0), [cut, setCut] = useState<Cut>('off'), [cutAt, setCutAt] = useState(0.5), [pick, setPick] = useState<string | null>(null)
  const [only, setOnly] = useState(false), [step, setStep] = useState<number | null>(null)
  const onBox = useMemo(() => (b: THREE.Box3) => setBox(b), [])
  const onGroups = useMemo(() => (g: Group[]) => setGroups(g), [])
  const order = useMemo(() => groups.map(g => g.g), [groups])
  const y0 = box ? box.min.y : 0, cx = box ? (box.min.x + box.max.x) / 2 : 0, cz = box ? (box.min.z + box.max.z) / 2 : 0
  const sz = box ? Math.max(box.max.x - box.min.x, box.max.z - box.min.z) * 1.6 : 4
  const L = (e: string, a: string) => (ar ? a : e)
  const cuts: [Cut, string][] = [['off', L('No cut', 'بدون قطع')], ['x', L('Side', 'جانبي')], ['z', L('Front', 'أمامي')], ['y', L('Top', 'علوي')]]
  const fm = facModel(url)
  const nm = (g: Group | string) => { const k = typeof g === 'string' ? g : g.g, n = typeof g === 'string' ? groups.find(x => x.g === k)?.n ?? 1 : g.n; return partInfo(k, fm).n[li] + (n > 1 ? ' ×' + n : '') }
  const cur = step != null && step > 0 ? order[step - 1] : pick
  const info = cur ? partInfo(cur, fm) : null
  const pickG = (g: string | null) => { setStep(null); setPick(g); if (!g) setOnly(false) }
  const startSteps = () => { setPick(null); setOnly(false); setEx(0); setStep(1) }
  const tools = box && <div className="cadw-tools">
    <div className="cadw-row">
      <button type="button" className="cadw-b" onClick={() => { setStep(null); setEx(ex > 0 ? 0 : 1) }}>{ex > 0 && step == null ? L('Assemble', 'تجميع') : L('Take apart', 'تفكيك')}</button>
      <input type="range" min={0} max={1} step={0.01} value={step != null ? 0 : ex} onChange={e => { setStep(null); setEx(+e.target.value) }} aria-label={L('Take apart amount', 'مقدار التفكيك')} />
      {groups.length > 1 && <button type="button" className={'cadw-b' + (step != null ? ' on' : '')} onClick={() => (step != null ? setStep(null) : startSteps())}>{step != null ? L('End steps', 'إنهاء الخطوات') : L('Assemble step by step', 'التجميع خطوة بخطوة')}</button>}
    </div>
    {step != null && <div className="cadw-row cadw-steps">
      <button type="button" className="cadw-b" disabled={step <= 1} onClick={() => setStep(step - 1)} aria-label={L('Previous part', 'الجزء السابق')}>{ar ? '→' : '←'}</button>
      <b>{L('Step', 'الخطوة')} {step} / {groups.length}</b>
      <button type="button" className="cadw-b" disabled={step >= groups.length} onClick={() => setStep(step + 1)} aria-label={L('Next part', 'الجزء التالي')}>{ar ? '←' : '→'}</button>
    </div>}
    {info && <div className="cadw-info" role="status"><b>{cur && nm(cur)}</b>{info.d && <span>{info.d[li]}</span>}
      {step == null && <button type="button" className={'cadw-b' + (only ? ' on' : '')} onClick={() => setOnly(!only)}>{only ? L('Show all parts', 'إظهار كل الأجزاء') : L('Only this part', 'هذا الجزء فقط')}</button>}</div>}
    <div className="cadw-row">
      <span className="cadw-l">{L('Cutaway', 'مقطع')}</span>
      {cuts.map(([k, t]) => <button type="button" key={k} className={'cadw-b' + (cut === k ? ' on' : '')} onClick={() => setCut(k)}>{t}</button>)}
    </div>
    {cut !== 'off' && <div className="cadw-row"><input type="range" min={0.02} max={0.98} step={0.01} value={cutAt} onChange={e => setCutAt(+e.target.value)} aria-label={L('Cut position', 'موضع القطع')} /></div>}
    {groups.length > 1 && <details className="cadw-parts">
      <summary>{L('Parts', 'الأجزاء')} ({groups.length}) · {L('in assembly order', 'بترتيب التجميع')}</summary>
      <ol>{groups.map((g, i) => <li key={g.g}><button type="button" className={'cadw-p' + (cur === g.g ? ' on' : '') + (step != null && i >= step ? ' off' : '')} aria-pressed={cur === g.g} onClick={() => (step != null ? setStep(i + 1) : pickG(cur === g.g ? null : g.g))}>{nm(g)}</button></li>)}</ol>
    </details>}
    <p className="cadw-h">{L('Tap a part, or pick it in the list, to see what it is. Parts move out from the centre; cut faces are left open, not filled. Part roles are general descriptions; no part numbers are shown for the parts.', 'اضغط على جزء أو اختره من القائمة لتعرف ما هو. تتحرك الأجزاء من المركز إلى الخارج؛ أوجه القطع تبقى مفتوحة وغير مملوءة. أدوار الأجزاء وصف عام، ولا تُعرض أرقام قطع للأجزاء.')}</p>
  </div>
  const below = <>{tools}<figcaption className="note">{note}</figcaption></>
  return <figure className={'cadw' + (toolsHost !== undefined ? ' cadw-fill' : '')}>
    <div className="cadw-v" style={height ? { height } : undefined}>
      <Canvas camera={{ fov: 35, position: [3, 2, 4] }} dpr={[1, 2]} gl={{ preserveDrawingBuffer: true, antialias: true }} onPointerMissed={() => pickG(null)}>
        <color attach="background" args={[light ? '#eef1f4' : '#1d2227']} />
        <hemisphereLight args={['#ffffff', light ? '#8b949c' : '#3a4046', 0.7]} />
        <directionalLight position={[4, 8, 5]} intensity={1.4} />
        <directionalLight position={[-4, 3, -3]} intensity={0.45} color="#ffe2c4" />
        <Env light={light} />
        <Suspense fallback={null}><Model url={url} view={view} onBox={onBox} onGroups={onGroups} ex={ex} cut={cut} cutAt={cutAt} onPick={pickG} pick={pick} only={only} step={step} order={order} /></Suspense>
        {box && ex === 0 && cut === 'off' && step == null && !only && <ContactShadows position={[cx, y0 - 0.001, cz]} scale={sz} far={sz / 12} blur={2.2} opacity={light ? 0.35 : 0.55} resolution={1024} />}
        <OrbitControls makeDefault enableDamping />
      </Canvas>
      {!box && <p className="cadw-load">…</p>}
      {!bare && <b className="cadw-t">{title}</b>}
      {cur && <span className="cadw-pk">{nm(cur)}</span>}
    </div>
    {toolsHost === undefined ? below : toolsHost ? createPortal(<div className="cadw cadw-out">{below}</div>, toolsHost) : null}
  </figure>
}
