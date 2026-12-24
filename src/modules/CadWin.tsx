// A detailed model built in Claude 3D Builds (Partdown CAD), exported as binary glTF and shown here.
// Loads models/x.glb.json ({ "glb": "<base64>" }) like the lab; fits the camera to the model.
import { Suspense, useEffect, useMemo, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useTheme } from '../lib/theme'

const cache = new Map<string, Promise<THREE.Object3D>>()
function load(url: string) {
  let p = cache.get(url)
  if (!p) {
    p = fetch(import.meta.env.BASE_URL + url).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then((j: { glb: string }) => new Promise<THREE.Object3D>((ok, err) => new GLTFLoader().parse(Uint8Array.from(atob(j.glb), c => c.charCodeAt(0)).buffer, '', g => ok(g.scene), err)))
    cache.set(url, p)
  }
  return p
}

function Env({ light }: { light: boolean }) {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env; scene.environmentIntensity = light ? 0.9 : 0.65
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

function Model({ url, view, onBox }: { url: string; view: [number, number, number]; onBox: (b: THREE.Box3) => void }) {
  const [obj, setObj] = useState<THREE.Object3D | null>(null)
  useEffect(() => { let live = true; load(url).then(o => { if (live) { const c = o.clone(); setObj(c); onBox(new THREE.Box3().setFromObject(c)) } }).catch(() => undefined); return () => { live = false } }, [url, onBox])
  if (!obj) return null
  return <><primitive object={obj} /><Fit obj={obj} view={view} /></>
}

export default function CadWin({ url, title, note, view = [1, 0.7, 1.3], height }: { url: string; title: string; note: string; view?: [number, number, number]; height?: string }) {
  const light = useTheme() === 'light'
  const [box, setBox] = useState<THREE.Box3 | null>(null)
  const onBox = useMemo(() => (b: THREE.Box3) => setBox(b), [])
  const y0 = box ? box.min.y : 0, cx = box ? (box.min.x + box.max.x) / 2 : 0, cz = box ? (box.min.z + box.max.z) / 2 : 0
  const sz = box ? Math.max(box.max.x - box.min.x, box.max.z - box.min.z) * 1.6 : 4
  return <figure className="cadw">
    <div className="cadw-v" style={height ? { height } : undefined}>
      <Canvas camera={{ fov: 35, position: [3, 2, 4] }} dpr={[1, 2]} gl={{ preserveDrawingBuffer: true, antialias: true }}>
        <color attach="background" args={[light ? '#eef1f4' : '#1d2227']} />
        <hemisphereLight args={['#ffffff', light ? '#8b949c' : '#3a4046', 0.7]} />
        <directionalLight position={[4, 8, 5]} intensity={1.4} />
        <directionalLight position={[-4, 3, -3]} intensity={0.45} color="#ffe2c4" />
        <Env light={light} />
        <Suspense fallback={null}><Model url={url} view={view} onBox={onBox} /></Suspense>
        {box && <ContactShadows position={[cx, y0 - 0.001, cz]} scale={sz} far={sz / 12} blur={2.2} opacity={light ? 0.35 : 0.55} resolution={1024} />}
        <OrbitControls makeDefault enableDamping />
      </Canvas>
      {!box && <p className="cadw-load">…</p>}
      <b className="cadw-t">{title}</b>
    </div>
    <figcaption className="note">{note}</figcaption>
  </figure>
}
