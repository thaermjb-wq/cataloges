// A detailed model built in Claude 3D Builds (Partdown CAD), exported as binary glTF and shown here.
// Loads models/x.glb.json ({ "glb": "<base64>" }) like the lab; fits the camera to the model.
// Tools: take apart / assemble (moves each part of the model out from the centre and back), cutaway (a clipping
// plane along side, front or top) and tap a part to highlight it. The parts are the bodies of the 3D Builds model.
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useTheme } from '../lib/theme'
import { useLang } from '../i18n'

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

type Part = { o: THREE.Object3D; home: THREE.Vector3; off: THREE.Vector3 }
export type Cut = 'off' | 'x' | 'z' | 'y'

// The parts are the children of the model's root node (one node per body in 3D Builds).
function partsOf(root: THREE.Object3D) {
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
    return { o, home: o.position.clone(), off: ground ? new THREE.Vector3() : v }
  })
}

function Model({ url, view, onBox, ex, cut, cutAt, onPick, pick }: {
  url: string; view: [number, number, number]; onBox: (b: THREE.Box3) => void
  ex: number; cut: Cut; cutAt: number; onPick: (name: string | null) => void; pick: string | null
}) {
  const [obj, setObj] = useState<THREE.Object3D | null>(null)
  const parts = useRef<Part[]>([]), box = useRef<THREE.Box3 | null>(null), shown = useRef(0)
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), [])
  useEffect(() => {
    let live = true
    load(url).then(o => {
      if (!live) return
      const c = o.clone()
      // own materials, so a cut or highlight in this window does not change other windows showing the same model
      c.traverse(m => { const me = m as THREE.Mesh; if (me.isMesh) me.material = Array.isArray(me.material) ? me.material.map(x => x.clone()) : me.material.clone() })
      parts.current = partsOf(c); box.current = new THREE.Box3().setFromObject(c)
      setObj(c); onBox(box.current.clone())
    }).catch(() => undefined)
    return () => { live = false }
  }, [url, onBox])
  // cut plane and highlight
  useEffect(() => {
    if (!obj || !box.current) return
    const b = box.current, ax = cut === 'off' ? null : cut
    if (ax) {
      const n = new THREE.Vector3(ax === 'x' ? -1 : 0, ax === 'y' ? -1 : 0, ax === 'z' ? -1 : 0)
      const lo = b.min[ax], hi = b.max[ax]
      plane.set(n, lo + (hi - lo) * cutAt)
    }
    obj.traverse(m => {
      const me = m as THREE.Mesh; if (!me.isMesh) return
      let top: THREE.Object3D | null = me
      while (top && !parts.current.some(p => p.o === top)) top = top.parent
      const on = !!pick && top?.name === pick
      for (const mt of (Array.isArray(me.material) ? me.material : [me.material]) as THREE.MeshStandardMaterial[]) {
        mt.clippingPlanes = ax ? [plane] : null
        mt.side = ax ? THREE.DoubleSide : THREE.FrontSide
        if (mt.emissive) mt.emissive.set(on ? '#d9822b' : '#000000')
        mt.needsUpdate = true
      }
    })
  }, [obj, cut, cutAt, pick, plane])
  // move the parts smoothly towards the take-apart amount
  useFrame((st, dt) => {
    if (!parts.current.length) return
    const k = shown.current + (ex - shown.current) * Math.min(1, dt * 6)
    if (Math.abs(k - shown.current) < 1e-4 && Math.abs(k - ex) < 1e-4) return
    const was = shown.current
    shown.current = Math.abs(k - ex) < 1e-3 ? ex : k
    // pull the camera back as the parts spread out, so they stay in view
    const ctl = st.controls as unknown as { target: THREE.Vector3; update: () => void } | null
    if (ctl) { const f = (1 + 0.8 * shown.current) / (1 + 0.8 * was), d = st.camera.position.clone().sub(ctl.target); st.camera.position.copy(ctl.target).addScaledVector(d, f); ctl.update() }
    for (const p of parts.current) p.o.position.copy(p.home).addScaledVector(p.off, shown.current)
  })
  if (!obj) return null
  const tap = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    let o: THREE.Object3D | null = e.object
    while (o && !parts.current.some(p => p.o === o)) o = o.parent
    const nm = o?.name || null
    onPick(nm && nm !== pick ? nm : null)
  }
  return <><primitive object={obj} onClick={tap} /><Fit obj={obj} view={view} /></>
}

export default function CadWin({ url, title, note, view = [1, 0.7, 1.3], height }: { url: string; title: string; note: string; view?: [number, number, number]; height?: string }) {
  const light = useTheme() === 'light'
  const { lang } = useLang(), ar = lang === 'ar'
  const [box, setBox] = useState<THREE.Box3 | null>(null)
  const [ex, setEx] = useState(0), [cut, setCut] = useState<Cut>('off'), [cutAt, setCutAt] = useState(0.5), [pick, setPick] = useState<string | null>(null)
  const onBox = useMemo(() => (b: THREE.Box3) => setBox(b), [])
  const y0 = box ? box.min.y : 0, cx = box ? (box.min.x + box.max.x) / 2 : 0, cz = box ? (box.min.z + box.max.z) / 2 : 0
  const sz = box ? Math.max(box.max.x - box.min.x, box.max.z - box.min.z) * 1.6 : 4
  const L = (e: string, a: string) => (ar ? a : e)
  const cuts: [Cut, string][] = [['off', L('No cut', 'بدون قطع')], ['x', L('Side', 'جانبي')], ['z', L('Front', 'أمامي')], ['y', L('Top', 'علوي')]]
  return <figure className="cadw">
    <div className="cadw-v" style={height ? { height } : undefined}>
      <Canvas camera={{ fov: 35, position: [3, 2, 4] }} dpr={[1, 2]} gl={{ preserveDrawingBuffer: true, antialias: true }} onPointerMissed={() => setPick(null)}>
        <color attach="background" args={[light ? '#eef1f4' : '#1d2227']} />
        <hemisphereLight args={['#ffffff', light ? '#8b949c' : '#3a4046', 0.7]} />
        <directionalLight position={[4, 8, 5]} intensity={1.4} />
        <directionalLight position={[-4, 3, -3]} intensity={0.45} color="#ffe2c4" />
        <Env light={light} />
        <Suspense fallback={null}><Model url={url} view={view} onBox={onBox} ex={ex} cut={cut} cutAt={cutAt} onPick={setPick} pick={pick} /></Suspense>
        {box && ex === 0 && cut === 'off' && <ContactShadows position={[cx, y0 - 0.001, cz]} scale={sz} far={sz / 12} blur={2.2} opacity={light ? 0.35 : 0.55} resolution={1024} />}
        <OrbitControls makeDefault enableDamping />
      </Canvas>
      {!box && <p className="cadw-load">…</p>}
      <b className="cadw-t">{title}</b>
      {pick && <span className="cadw-pk" dir="ltr">{pick}</span>}
    </div>
    {box && <div className="cadw-tools">
      <div className="cadw-row">
        <button type="button" className="cadw-b" onClick={() => setEx(ex > 0 ? 0 : 1)}>{ex > 0 ? L('Assemble', 'تجميع') : L('Take apart', 'تفكيك')}</button>
        <input type="range" min={0} max={1} step={0.01} value={ex} onChange={e => setEx(+e.target.value)} aria-label={L('Take apart amount', 'مقدار التفكيك')} />
      </div>
      <div className="cadw-row">
        <span className="cadw-l">{L('Cutaway', 'مقطع')}</span>
        {cuts.map(([k, t]) => <button type="button" key={k} className={'cadw-b' + (cut === k ? ' on' : '')} onClick={() => setCut(k)}>{t}</button>)}
      </div>
      {cut !== 'off' && <div className="cadw-row"><input type="range" min={0.02} max={0.98} step={0.01} value={cutAt} onChange={e => setCutAt(+e.target.value)} aria-label={L('Cut position', 'موضع القطع')} /></div>}
      <p className="cadw-h">{L('Tap a part to highlight it. Parts move out from the centre; cut faces are left open, not filled.', 'اضغط على جزء لتمييزه. تتحرك الأجزاء من المركز إلى الخارج؛ أوجه القطع تبقى مفتوحة وغير مملوءة.')}</p>
    </div>}
    <figcaption className="note">{note}</figcaption>
  </figure>
}
