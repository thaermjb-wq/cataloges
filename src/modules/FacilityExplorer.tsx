import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { buildSite, equip, groundTex, matX, mats, rack, type Part, type ShapeKey } from './fx/equip'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitImpl } from 'three-stdlib'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { FAC, FACILITIES, ITEMS, IT_ORDER, LOC_TX, SEG, UPGRP, ZONE_TX, upGrp, facTotals, facilityLecture, itemName, skidCount, type Facility, type FView, type It, type Seg, type Shape, type Skid } from '../content/facilities'
import { useLang } from '../i18n'
import { useTheme } from '../lib/theme'
import { cleanFac, facTurns, fromFocus, toFocus } from '../lib/facPrompt'
import { saveMap, type MapNode } from '../lib/maps'
import { setHandoff } from '../lib/handoff'
import { hashQuery, productHash, syncQuery } from '../lib/nav'
import type { AnyView } from '../lib/teacher'
import Icon from './Icon'
import Teacher from './Teacher'
import PageAI, { AgentOv } from './PageAI'
import OvAdds, { OvReg } from './OvAdds'
import { SecFig, TopicMap } from './AnsLesson'
import { FAC_OWN, ON_CHAIN, ZONES_PIC } from '../content/ovPics'
import { analyse, analyseFacility } from '../content/facilities/analysis'
import { FAC_CH, FAC_PARTS } from '../content/deep/fac'
import { PhotoFig, PhotoOverlay, facPhoto, skidPhoto } from './Photo'
const CadWin = lazy(() => import('./CadWin'))
import { cadFor } from '../content/cad3d'
const DeepLayers = lazy(() => import('./DeepLib').then(m => ({ default: m.DeepLayers })))

const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
type Tx = [string, string]

/* ---------- footprints (m): width along the rack, depth, height ---------- */
const DIM: Record<Shape, [number, number, number]> = {
  wellhead: [4, 4, 4], pumpjack: [10, 4, 6], esp: [3, 3, 5], manifold: [16, 8, 3], hsep: [22, 7, 8], vsep: [6, 6, 12], column: [10, 10, 42], furnace: [14, 10, 22],
  pumps: [18, 8, 3], comp: [20, 12, 9], aircool: [24, 10, 14], exch: [12, 6, 4], tank: [40, 40, 18], sphere: [18, 18, 18], flare: [10, 10, 70], bldg: [26, 14, 7],
  shelter: [10, 8, 4], meter: [14, 8, 4], pig: [14, 5, 3], valve: [8, 6, 3], loading: [28, 12, 8], jetty: [16, 10, 12], cooltower: [30, 14, 14], gt: [22, 8, 8],
  lngtank: [60, 60, 45], coldbox: [12, 12, 55], reactor: [12, 12, 30], silo: [8, 8, 30], skid: [10, 6, 4],
}
const STORE = new Set<Shape>(['tank', 'lngtank', 'sphere', 'silo'])
const MAXI = 4 // instances shown per skid type

type Inst = { skid: Skid; k: number; x: number; z: number; w: number; d: number; h: number; rot: number }
type Layout = { insts: Inst[]; rackX: [number, number]; proc: THREE.Box3 | null; safe: THREE.Box3 | null; box: THREE.Box3; lift: number }
function layout(f: Facility): Layout {
  const insts: Inst[] = []
  const proc = f.skids.filter(s => s.zone !== 'safe' && !STORE.has(s.shape))
  const store = f.skids.filter(s => STORE.has(s.shape))
  const safe = f.skids.filter(s => s.zone === 'safe' && !STORE.has(s.shape))
  let xa = 0, xb = 0 // two sides of the rack
  for (const s of proc) for (let k = 0; k < Math.min(MAXI, skidCount(s)); k++) {
    const [w, d, h] = DIM[s.shape]
    const side = xa <= xb ? 1 : -1
    const x = side > 0 ? xa : xb
    insts.push({ skid: s, k, x: x + w / 2, z: side * (d / 2 + 7), w, d, h, rot: 0 })
    if (side > 0) xa += w + 6; else xb += w + 6
  }
  const rackEnd = Math.max(xa, xb, 30)
  let xs = 0
  for (const s of store) for (let k = 0; k < Math.min(MAXI, skidCount(s)); k++) {
    const [w, d, h] = DIM[s.shape]
    insts.push({ skid: s, k, x: xs + w / 2, z: 30 + d / 2 + Math.max(...proc.map(p => DIM[p.shape][1]), 8), w, d, h, rot: 0 }); xs += w + 14
  }
  let xn = -24
  for (const s of safe) for (let k = 0; k < Math.min(2, skidCount(s)); k++) {
    const [w, d, h] = DIM[s.shape]
    insts.push({ skid: s, k, x: xn - w / 2, z: k % 2 ? 20 : -6, w, d, h, rot: 0 }); if (k % 2 === 0) xn -= w + 8
  }
  const bx = (list: Inst[]) => { if (!list.length) return null; const b = new THREE.Box3(); list.forEach(i => b.expandByPoint(new THREE.Vector3(i.x - i.w / 2, 0, i.z - i.d / 2)).expandByPoint(new THREE.Vector3(i.x + i.w / 2, i.h, i.z + i.d / 2))); return b }
  const all = bx(insts) ?? new THREE.Box3(new THREE.Vector3(-10, 0, -10), new THREE.Vector3(10, 10, 10))
  return { lift: f.sea ? 22 : 0, insts, rackX: [0, rackEnd], proc: bx(insts.filter(i => i.skid.zone !== 'safe')), safe: bx(insts.filter(i => i.skid.zone === 'safe')), box: all }
}

/* ---------- equipment: detailed teaching models (see fx/equip.ts) ---------- */
// Building walls turn see-through when that building is selected, so the switchgear inside shows.
function EquipMesh({ i, sel = false, rackZ = true }: { i: Inst; sel?: boolean; rackZ?: boolean }) {
  const M = mats()
  const proc = rackZ && i.skid.zone !== 'safe' && !STORE.has(i.skid.shape)
  const parts = equip(i.skid.shape as ShapeKey, i.w, i.d, i.h, i.skid.id, proc ? -Math.sign(i.z || 1) : 0, proc ? Math.abs(i.z) : 0)
  return <>{parts.map(p => <mesh key={p.key} geometry={p.geo} material={sel && (i.skid.shape === 'bldg' || i.skid.loc === 'in') && (p.key === 'wall' || p.key === 'roof') ? matX(p.key) : M[p.key]} castShadow={p.key !== 'flame' && p.key !== 'grat'} receiveShadow />)}</>
}
function ShapeMesh({ i }: { i: Inst }) { return <EquipMesh i={i} rackZ={false} /> }

/* ---------- electrical markers: one instanced mesh per item type ---------- */
const MARK: It[] = ['lcs', 'esd', 'cs', 'jb', 'ijb', 'db', 'sock', 'light', 'flood', 'emlt', 'mcc', 'swg', 'vsd', 'ups', 'ldb']
const INDOOR: It[] = ['mcc', 'swg', 'vsd', 'ups', 'ldb']
const MSIZE: Partial<Record<It, [number, number, number, number]>> = { // w, h, d, mount height
  lcs: [0.5, 0.7, 0.3, 1.3], esd: [0.4, 0.4, 0.3, 1.3], cs: [0.9, 1, 0.4, 1.3], jb: [0.6, 0.5, 0.3, 1], ijb: [0.6, 0.5, 0.3, 1], db: [1, 1.6, 0.4, 0.9], sock: [0.4, 0.5, 0.3, 1.1],
  htp: [1, 1.4, 0.4, 0.9], light: [0.8, 0.3, 0.4, 4], flood: [0.9, 0.6, 0.4, 8], emlt: [0.7, 0.3, 0.3, 3], fgd: [0.3, 0.3, 0.3, 2.5], beacon: [0.3, 0.5, 0.3, 3.5],
  mcc: [6, 2.2, 0.8, 0], swg: [5, 2.2, 1, 0], vsd: [2, 2.2, 0.8, 0], ups: [1.6, 2, 0.8, 0], ldb: [0.8, 1.4, 0.3, 0.6],
}
// what the item really looks like on site (enclosure colour); the item colour is used only when highlighted
const REAL: Partial<Record<It, string>> = { lcs: '#9aa1a6', esd: '#c0392b', cs: '#b5bcc1', jb: '#2f3337', ijb: '#2f5f9e', db: '#a9b0b4', sock: '#8d959a', htp: '#a9b0b4', light: '#c8cdd0', flood: '#6d757b', emlt: '#e9ecee', fgd: '#e0b31f', beacon: '#c0392b', mcc: '#c9ccd0', swg: '#c9ccd0', vsd: '#c9ccd0', ups: '#d6d9dc', ldb: '#c9ccd0' }
type Marks = Map<It, { m: THREE.Matrix4[]; skid: string[] }>
function buildMarks(L: Layout): Marks {
  const out: Marks = new Map()
  const push = (k: It, x: number, y: number, z: number, ry: number, skid: string) => { const e = out.get(k) ?? { m: [], skid: [] }; e.m.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(1, 1, 1))); e.skid.push(skid); out.set(k, e) }
  for (const i of L.insts) {
    const field = MARK.filter(k => i.skid.items[k] && !INDOOR.includes(k))
    const indoor = MARK.filter(k => i.skid.items[k] && INDOOR.includes(k))
    // field items walk round the skid perimeter, 1.5 m out
    const per = 2 * (i.w + i.d), slots: [It][] = []
    field.forEach(k => { for (let n = 0; n < Math.min(i.skid.items[k]!, 8); n++) slots.push([k]) })
    slots.forEach(([k], n) => {
      const s = ((n + 0.5) / slots.length) * per
      const hw = i.w / 2 + 1.5, hd = i.d / 2 + 1.5
      let x = 0, z = 0, ry = 0
      if (s < i.w) { x = -hw + s * (2 * hw / i.w); z = hd; ry = 0 } else if (s < i.w + i.d) { x = hw; z = hd - (s - i.w) * (2 * hd / i.d); ry = Math.PI / 2 } else if (s < 2 * i.w + i.d) { x = hw - (s - i.w - i.d) * (2 * hw / i.w); z = -hd; ry = Math.PI } else { x = -hw; z = -hd + (s - 2 * i.w - i.d) * (2 * hd / i.d); ry = -Math.PI / 2 }
      push(k, i.x + x, MSIZE[k]![3] + MSIZE[k]![1] / 2, i.z + z, ry, i.skid.id)
    })
    // switchgear lines up inside the building
    let xi = -i.w / 2 + 1
    indoor.forEach(k => { for (let n = 0; n < Math.min(i.skid.items[k]!, 4); n++) { const [w, h] = MSIZE[k]!; if (xi + w > i.w / 2 - 1) break; push(k, i.x + xi + w / 2, h / 2, i.z - i.d / 2 + 1.2, 0, i.skid.id); xi += w + 0.3 } })
  }
  return out
}
function Markers({ marks, hi, skid }: { marks: Marks; hi: Set<It>; skid: string | null }) {
  const meshes = useMemo(() => [...marks.entries()].map(([k, e]) => {
    const [w, h, d] = MSIZE[k]!
    const geo = new THREE.BoxGeometry(w, h, d)
    const mat = new THREE.MeshStandardMaterial({ color: REAL[k] ?? ITEMS[k].c, roughness: 0.45, metalness: 0.3 })
    const im = new THREE.InstancedMesh(geo, mat, e.m.length)
    e.m.forEach((m, j) => im.setMatrixAt(j, m)); im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; im.castShadow = true
    // posts for pole-mounted items
    let post: THREE.InstancedMesh | null = null
    const mh = MSIZE[k]![3]
    if (mh > 0.5) {
      post = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, mh, 0.12), mats().galv, e.m.length)
      post.castShadow = true
      e.m.forEach((m, j) => { const p = new THREE.Vector3().setFromMatrixPosition(m); post!.setMatrixAt(j, new THREE.Matrix4().makeTranslation(p.x, mh / 2, p.z)) })
      post.frustumCulled = false
    }
    return { k, im, mat, post, e }
  }), [marks])
  useEffect(() => () => meshes.forEach(x => { x.im.geometry.dispose(); x.mat.dispose(); x.post?.geometry.dispose() }), [meshes])
  useEffect(() => {
    for (const x of meshes) {
      const on = hi.has(x.k)
      x.mat.emissive.set(on ? ITEMS[x.k].c : '#000'); x.mat.emissiveIntensity = on ? 0.6 : 0
      x.mat.color.set(on ? ITEMS[x.k].c : REAL[x.k] ?? ITEMS[x.k].c)
      const sc = on ? 1.8 : 1
      x.e.m.forEach((m, j) => { const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(); m.decompose(p, q, s); x.im.setMatrixAt(j, new THREE.Matrix4().compose(p, q, new THREE.Vector3(sc, sc, sc))) })
      x.im.instanceMatrix.needsUpdate = true
    }
  }, [meshes, hi, skid])
  // dots of fixed screen size so the highlighted items are visible from far away
  const dots = useMemo(() => {
    const pts: number[] = []
    for (const x of meshes) if (hi.has(x.k)) x.e.m.forEach(m => { const p = new THREE.Vector3().setFromMatrixPosition(m); pts.push(p.x, p.y + 1.5, p.z) })
    if (!pts.length) return null
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); return g
  }, [meshes, hi])
  useEffect(() => () => dots?.dispose(), [dots])
  return <>{meshes.map(x => <group key={x.k}><primitive object={x.im} />{x.post && <primitive object={x.post} />}</group>)}
    {dots && <points geometry={dots} renderOrder={5}><pointsMaterial color="#ff6a13" size={8} sizeAttenuation={false} depthTest={false} transparent opacity={0.9} /></points>}</>
}

/* ---------- sky, sun and reflections ---------- */
function SkyDome({ dim }: { dim: boolean }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(dim ? '#5f7f9f' : '#6f9fd0') }, hor: { value: new THREE.Color(dim ? '#b9c3c9' : '#eef2f3') } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; varying vec3 vP; void main(){ float t = pow(clamp(vP.y,0.0,1.0),0.55); gl_FragColor = vec4(mix(hor, top, t),1.0); }',
  }), [dim])
  useEffect(() => () => mat.dispose(), [mat])
  const cam = useThree(s => s.camera)
  const ref = useRef<THREE.Mesh>(null)
  useFrame(() => { ref.current?.position.copy(cam.position) })
  return <mesh ref={ref} material={mat} renderOrder={-1} frustumCulled={false}><sphereGeometry args={[4500, 32, 16]} /></mesh>
}
function Sun({ box, dim }: { box: THREE.Box3; dim: boolean }) {
  const ref = useRef<THREE.DirectionalLight>(null)
  const scene = useThree(s => s.scene)
  useEffect(() => {
    const l = ref.current; if (!l) return
    const c = box.getCenter(new THREE.Vector3()), r = Math.max(30, box.getSize(new THREE.Vector3()).length() / 2 + 10)
    l.position.copy(c).add(new THREE.Vector3(-0.55, 0.85, 0.45).multiplyScalar(r * 2))
    l.target.position.copy(c); scene.add(l.target)
    const sc = l.shadow.camera
    sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 1; sc.far = r * 4.5; sc.updateProjectionMatrix()
    l.shadow.bias = -0.0004; l.shadow.normalBias = 0.04
    return () => { scene.remove(l.target) }
  }, [box, scene])
  return <directionalLight ref={ref} castShadow intensity={dim ? 1.6 : 2.2} color="#fff4e0" shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
}
function Env() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env; scene.environmentIntensity = 0.35
    return () => { scene.environment = null; env.dispose(); pm.dispose() }
  }, [gl, scene])
  return null
}

/* ---------- site helpers ---------- */
function Parts({ parts }: { parts: Part[] }) {
  const M = mats()
  return <>{parts.map(p => <mesh key={p.key} geometry={p.geo} material={M[p.key]} castShadow={p.key !== 'grat' && p.key !== 'black'} receiveShadow />)}</>
}
const GT = { cur: null as ReturnType<typeof groundTex> | null }
const gtex = () => (GT.cur ??= groundTex())
// a ground plane whose texture keeps its real-world scale (tile metres)
function Ground({ w, d, x = 0, y = 0, z = 0, tex, tile, color }: { w: number; d: number; x?: number; y?: number; z?: number; tex: 'sand' | 'gravel' | 'asphalt' | 'sea' | 'conc'; tile: number; color: string }) {
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(w, d); const uv = g.getAttribute('uv'); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tile, uv.getY(i) * d / tile); return g }, [w, d, tile])
  useEffect(() => () => geo.dispose(), [geo])
  const map = tex === 'conc' ? (mats().conc.map ?? null) : gtex()[tex]
  const m = useMemo(() => { const t = map?.clone(); if (t) { t.repeat.set(1, 1); t.needsUpdate = true } return t ?? null }, [map])
  return <mesh geometry={geo} rotation-x={-Math.PI / 2} position={[x, y, z]} receiveShadow><meshStandardMaterial color={color} map={m} roughness={tex === 'sea' ? 0.25 : 1} metalness={tex === 'sea' ? 0.1 : 0} /></mesh>
}
function Pad({ box, pad, tex, y }: { box: THREE.Box3; pad: number; tex: 'gravel' | 'conc'; y: number }) {
  return <Ground w={box.max.x - box.min.x + pad * 2} d={box.max.z - box.min.z + pad * 2} x={(box.min.x + box.max.x) / 2} y={y} z={(box.min.z + box.max.z) / 2} tex={tex} tile={tex === 'gravel' ? 3 : 4} color={tex === 'gravel' ? '#b9b3a6' : '#cfcac0'} />
}

/* ---------- a facility in 3D ---------- */
function FacilityScene({ f, L, marks, skid, hi, zones, onSkid, lang }: { f: Facility; L: Layout; marks: Marks; skid: string | null; hi: Set<It>; zones: boolean; onSkid: (id: string) => void; lang: 'en' | 'ar' }) {
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const [r0, r1] = L.rackX
  const rx0 = (L.safe ? L.safe.max.x : r0) - 2, rx1 = r1 + 2
  const rackParts = useMemo(() => rack(rx0, rx1), [rx0, rx1])
  const site = useMemo(() => buildSite(L.box, [L.proc, L.safe].filter((x): x is THREE.Box3 => !!x), L.lift, f.id === 'jetty'), [L, f.id])
  return <group position={[0, L.lift, 0]}>
    {/* site: gravel process pad, paved safe area, roads and fence (or the offshore jacket and decks) */}
    {L.proc && <Pad box={L.proc} pad={12} tex="gravel" y={0.02} />}
    {L.safe && <Pad box={L.safe} pad={7} tex="conc" y={0.03} />}
    <Parts parts={site} />
    {/* main pipe rack: pipes on two tiers, cable ladders on the top tier, from the substation to the far end */}
    <Parts parts={rackParts} />
    {hi.has('tray') && <mesh position={[(rx0 + rx1) / 2, 8.85, 0]}><boxGeometry args={[rx1 - rx0, 0.2, 3.2]} /><meshStandardMaterial color="#ff8a3d" emissive="#7a3d00" /></mesh>}
    {L.insts.filter(i => i.skid.zone !== 'safe' && !STORE.has(i.skid.shape)).map(i => <mesh key={i.skid.id + i.k} position={[i.x + i.w * 0.42, 6.9, i.z / 2]} castShadow><boxGeometry args={[0.6, 0.12, Math.abs(i.z) - 3]} /><meshStandardMaterial color={hi.has('tray') ? '#ff8a3d' : '#b9c0c5'} emissive={hi.has('tray') ? '#7a3d00' : '#000'} metalness={0.7} roughness={0.35} /></mesh>)}
    {L.insts.map(i => {
      const on = skid === i.skid.id
      return <group key={i.skid.id + ':' + i.k} position={[i.x, 0, i.z]} onClick={e => { if (e.delta > 6) return; e.stopPropagation(); onSkid(i.skid.id) }}>
        <EquipMesh i={i} sel={on} />
        {(i.skid.loc === 'in' && i.skid.shape !== 'bldg') && <><mesh position={[0, i.h / 2 + 1, 0]} material={on ? matX('wall') : mats().wall} castShadow receiveShadow><boxGeometry args={[i.w + 2, i.h + 2, i.d + 2]} /></mesh><mesh position={[0, i.h + 2.1, 0]} material={on ? matX('roof') : mats().roof} castShadow><boxGeometry args={[i.w + 2.6, 0.3, i.d + 2.6]} /></mesh></>}
        {on && <mesh position={[0, 0.06, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[Math.max(i.w, i.d) * 0.62, Math.max(i.w, i.d) * 0.62 + 0.8, 48]} /><meshBasicMaterial color="#ff6a13" /></mesh>}
        {i.k === 0 && (!skid || on) && <Html position={[0, i.h + 3 + (f.skids.indexOf(i.skid) % 3) * 7, 0]} center zIndexRange={[10, 0]}><button className={'fx-lb' + (on ? ' on' : '')} data-dc={on ? 0 : 1 + f.skids.indexOf(i.skid)} onPointerDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); onSkid(i.skid.id) }}><Icon k={i.skid.shape} size={16} /><span>{T(i.skid.n)}</span>{skidCount(i.skid) > 1 ? ` ×${skidCount(i.skid)}` : ''}</button></Html>}
        {zones && i.skid.zone === '1' && <mesh position={[0, i.h / 2 + 1, 0]} renderOrder={3}><boxGeometry args={[i.w + 6, i.h + 3, i.d + 6]} /><meshBasicMaterial color="#ff3b30" transparent opacity={0.18} depthWrite={false} /></mesh>}
        {zones && STORE.has(i.skid.shape) && i.skid.shape !== 'silo' && <mesh position={[0, i.h * 0.45, 0]} renderOrder={3}><cylinderGeometry args={[i.w * 0.43, i.w * 0.43, i.h * 0.85, 32]} /><meshBasicMaterial color="#b00020" transparent opacity={0.35} depthWrite={false} /></mesh>}
        {zones && (i.skid.zone === '21' || i.skid.zone === '22') && <mesh position={[0, i.h / 2, 0]} renderOrder={3}><boxGeometry args={[i.w + 6, i.h + 2, i.d + 6]} /><meshBasicMaterial color="#8d6e63" transparent opacity={0.25} depthWrite={false} /></mesh>}
      </group>
    })}
    {zones && L.proc && <mesh position={[(L.proc.min.x + L.proc.max.x) / 2, 3, (L.proc.min.z + L.proc.max.z) / 2]} renderOrder={2}><boxGeometry args={[L.proc.max.x - L.proc.min.x + 16, 6, L.proc.max.z - L.proc.min.z + 16]} /><meshBasicMaterial color="#ffd60a" transparent opacity={0.13} depthWrite={false} /></mesh>}
    <Markers marks={marks} hi={hi} skid={skid} />
    <Html position={[L.box.min.x, 0, L.box.max.z + 16]} zIndexRange={[5, 0]}><span className="fx-tag" data-dc={999}>{T(f.n)} · {lang === 'ar' ? 'نموذج هندسي تمثيلي' : 'representative engineering model'}</span></Html>
  </group>
}

/* ---------- label de-clutter: hide labels that would overlap a more important one, the overlay bar or the edge ---------- */
function Declutter() {
  const gl = useThree(s => s.gl)
  const tick = useRef(0)
  useFrame(() => {
    if ((tick.current = (tick.current + 1) % 6) !== 0) return
    const box = gl.domElement.parentElement?.closest('.v3d')
    if (!box) return
    const c = box.getBoundingClientRect()
    const els = [...box.querySelectorAll<HTMLElement>('[data-dc]')].sort((a, b) => +a.dataset.dc! - +b.dataset.dc!)
    const keep: DOMRect[] = [...box.querySelectorAll<HTMLElement>('.crumbs button, .tx-hint, .subtitle')].map(e => e.getBoundingClientRect())
    const hit = (a: DOMRect, b: DOMRect) => a.left < b.right + 3 && b.left < a.right + 3 && a.top < b.bottom + 3 && b.top < a.bottom + 3
    for (const el of els) {
      const r = el.getBoundingClientRect()
      const inside = r.width > 0 && r.left >= c.left - 2 && r.right <= c.right + 2 && r.top >= c.top - 2 && r.bottom <= c.bottom + 2
      const show = inside && !keep.some(k => hit(r, k))
      el.style.visibility = show ? '' : 'hidden'
      if (show) keep.push(r)
    }
  })
  return null
}

type Loc3 = 'up' | 'mid' | 'down'
const LOC3: Loc3[] = ['up', 'mid', 'down']
/* ---------- the value chain map: three locations side by side, one flow arrow between them ---------- */
const LOCX = { up: 0, mid: 380, down: 760, util: 380 } as const
const LOCZ = { up: 0, mid: 0, down: 0, util: 330 } as const
function chainPos(f: Facility): [number, number] {
  // Upstream: onshore in the left column, offshore in the right column
  const up = f.seg === 'up', fs = FACILITIES.filter(x => x.seg === f.seg && (!up || !!x.sea === !!f.sea)), i = fs.indexOf(f)
  const cols = f.seg === 'util' ? 1 : 2, rows = up ? Math.max(...(['on', 'off'] as const).map(g => FACILITIES.filter(x => x.seg === 'up' && !!x.sea === (g === 'off')).length)) : Math.ceil(fs.length / cols)
  const c = up ? (f.sea ? 1 : 0) : i % cols, r = up ? i : Math.floor(i / cols)
  return [LOCX[f.seg] + (cols === 1 ? 0 : c * 140 - 70), LOCZ[f.seg] + (r - (rows - 1) / 2) * 125]
}
function segBox(sg: Seg) {
  const b = new THREE.Box3()
  FACILITIES.filter(f => f.seg === sg).forEach(f => { const [x, z] = chainPos(f); b.expandByPoint(new THREE.Vector3(x - 55, 0, z - 45)).expandByPoint(new THREE.Vector3(x + 55, 30, z + 45)) })
  return b
}
function FlowArrow({ x0, x1 }: { x0: number; x1: number }) {
  const len = x1 - x0 - 30
  return <group position={[(x0 + x1) / 2, 2, 0]}>
    <mesh position={[-15, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[5, 5, len, 16]} /><meshStandardMaterial color="#f26a1b" /></mesh>
    <mesh position={[len / 2, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[14, 30, 20]} /><meshStandardMaterial color="#f26a1b" /></mesh>
  </group>
}
function ChainScene({ onFac, onSeg, seg, lang, hi }: { onFac: (id: string) => void; onSeg: (s: Loc3 | null) => void; seg: Loc3 | null; lang: 'en' | 'ar'; hi: Set<It> }) {
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  return <group>
    {(['up', 'mid', 'down', 'util'] as Seg[]).map(sg => {
      const b = segBox(sg), c = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3())
      const on = sg === 'util' || !seg || seg === sg
      return <group key={sg}>
        <mesh position={[c.x, 0.3, c.z]} receiveShadow onClick={e => { if (e.delta > 6 || sg === 'util') return; e.stopPropagation(); onSeg(sg as Loc3) }}>
          <boxGeometry args={[sz.x + 30, 0.6, sz.z + 40]} /><meshStandardMaterial color={SEG[sg].c} transparent opacity={on ? 0.28 : 0.1} roughness={0.9} />
        </mesh>
        {sg !== 'util' && !seg && <Html position={[c.x, 60, b.min.z - 30]} center zIndexRange={[12, 0]}>
          <button className={'fx-loc' + (seg === sg ? ' on' : '')} style={{ ['--sc' as string]: SEG[sg].c }} onPointerDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); onSeg(seg === sg ? null : sg as Loc3) }}>
            <b>{T(SEG[sg].n)}</b><small>{FACILITIES.filter(f => f.seg === sg).length} {lang === 'ar' ? 'منشآت' : 'facilities'}</small>
          </button></Html>}
      </group>
    })}
    {UPGRP.map(g => { const fs = FACILITIES.filter(f => f.seg === 'up' && upGrp(f) === g.k); if (!fs.length) return null
      const ps = fs.map(chainPos), x = ps[0][0], z0 = Math.min(...ps.map(p => p[1])), z1 = Math.max(...ps.map(p => p[1]))
      return <group key={g.k}>
        {g.k === 'off' && <mesh position={[x, 0.7, (z0 + z1) / 2]}><boxGeometry args={[124, 0.4, z1 - z0 + 104]} /><meshStandardMaterial color="#4f7c99" roughness={0.4} metalness={0.1} /></mesh>}
        {seg === 'up' && <Html position={[x + (g.k === 'off' ? 60 : -60), 2, z1 + 70]} center zIndexRange={[11, 0]}><span className="fx-grp" style={{ ['--sc' as string]: SEG.up.c }}>{T(g.n)}</span></Html>}
      </group> })}
    <group position={[0, 0, segBox('up').min.z - 30]}><FlowArrow x0={LOCX.up + 110} x1={LOCX.mid - 110} /><FlowArrow x0={LOCX.mid + 110} x1={LOCX.down - 110} /></group>
    {FACILITIES.map(f => {
      const [x, z] = chainPos(f)
      const tot = facTotals(f), n = [...hi].reduce((a, k) => a + (tot[k] ?? 0), 0)
      const show = f.seg === 'util' ? !!seg : seg === f.seg
      return <group key={f.id} position={[x, 0, z]} onClick={e => { if (e.delta > 6) return; e.stopPropagation(); if (f.seg !== 'util' && seg !== f.seg) onSeg(f.seg as Loc3); else onFac(f.id) }}>
        <mesh position={[0, 0.8, 0]}><boxGeometry args={[100, 1, 76]} /><meshStandardMaterial color={f.color} roughness={0.9} /></mesh>
        {f.skids.filter(sk => sk.zone !== 'safe').slice(0, 6).map((sk, k) => { const [w, d, h] = DIM[sk.shape]; const sc = Math.min(1.4, 26 / Math.max(w, d), 30 / h); return <group key={sk.id} position={[-32 + (k % 3) * 32, 1.3, k < 3 ? -16 : 16]} scale={sc}><ShapeMesh i={{ skid: sk, k: 0, x: 0, z: 0, w, d, h, rot: 0 }} /></group> })}
        {show && <Html position={[f.seg === 'up' ? (f.sea ? 40 : -40) : 0, 34 + (f.seg !== 'util' && f.seg !== 'up' && FACILITIES.filter(x => x.seg === f.seg).indexOf(f) % 2 ? 26 : 0), 0]} center zIndexRange={[10, 0]}><button className={'fx-fac' + (f.seg === 'up' ? ' fx-wide' : '')} data-dc={1 + FACILITIES.indexOf(f)} style={{ borderColor: f.color }} onPointerDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); onFac(f.id) }}><b className="lfull">{T(f.n)}</b><b className="lshort">{T(f.n).replace(/\s*\(.*\)\s*$/, '').split(/ and | \/ |, |،/)[0]}</b><small>{lang === 'ar' ? 'ادخل ←' : 'Go inside →'}{hi.size > 0 && n > 0 && <> · <em>{n}</em></>}</small></button></Html>}
      </group>
    })}
  </group>
}

/* ---------- value chain: a clear flow, no tangled lines ---------- */
const FLOW: Record<'up' | 'mid', Tx> = {
  up: ['crude, gas and condensate', 'الخام والغاز والمكثفات'],
  mid: ['crude, gas, NGL and LNG to market', 'الخام والغاز وسوائل الغاز والغاز المسال إلى السوق'],
}
const KEYS4: [It[], Tx][] = [[['lcs', 'esd', 'cs'], ['control stations', 'محطات تحكم']], [['jb', 'ijb'], ['junction boxes', 'صناديق توصيل']], [['light', 'flood', 'emlt'], ['Ex lights', 'إنارة Ex']], [['db', 'ldb'], ['Ex DBs and panels', 'لوحات Ex']]]
function worstZone(f: Facility) {
  const z: string | undefined = f.skids.map(s => s.zone).filter(x => x === '0' || x === '1' || x === '2').sort()[0]
  return z ?? 'safe'
}
function ChainBoard({ onFac, lang, hi, seg, setSeg }: { onFac: (id: string) => void; lang: 'en' | 'ar'; hi: Set<It>; seg: Loc3 | null; setSeg: (s: Loc3 | null) => void }) {
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const ar = lang === 'ar'
  const sum = (fs: Facility[]) => KEYS4.map(([ks, lab]) => [fs.reduce((a, f) => { const tot = facTotals(f); return a + ks.reduce((b, k) => b + (tot[k] ?? 0), 0) }, 0), lab] as const)
  const card = (f: Facility) => {
    const tot = facTotals(f), z = worstZone(f)
    const n = [...hi].reduce((a, k) => a + (tot[k] ?? 0), 0)
    return <button key={f.id} className="vc-card" style={{ ['--fc' as string]: f.color }} onClick={() => onFac(f.id)}>
      <b>{T(f.n)}</b>
      <span className="vc-zone"><i className={'z' + z}>{z === 'safe' ? (ar ? 'منطقة آمنة' : 'Safe area') : (ar ? 'المنطقة ' : 'Zone ') + z}</i> {f.gas !== '—' && <em>{f.gas} {f.t}</em>}</span>
      <span className="vc-ex">{KEYS4.map(([ks, lab]) => { const v = ks.reduce((a, k) => a + (tot[k] ?? 0), 0); return v ? <span key={lab[0]}><strong>{v}</strong> {T(lab)}</span> : null })}</span>
      {hi.size > 0 && n > 0 && <span className="vc-hi">{n} {ar ? 'من المحدد' : 'of the selected items'}</span>}
      {f.opp[0] && <span className="vc-opp">{T(f.opp[0])}</span>}
      {f.feeds.length > 0 && <span className="vc-feeds">→ {f.feeds.filter(id => FAC[id]).map(id => T(FAC[id].n).replace(/\s*\(.*\)\s*$/, '')).join(' · ')}</span>}
      <span className="vc-go">{ar ? 'ادخل ثلاثي الأبعاد ←' : 'Go inside in 3D →'}</span>
    </button>
  }
  if (!seg) return <div className="vc">
    <p className="vc-lead">{ar ? 'اختر موقعًا: تظهر كل منشآته جاهزة لتدخلها.' : 'Pick a location: all its facilities open, ready to explore.'}</p>
    <div className="vc-locs">{LOC3.map((sg, n) => { const fs = FACILITIES.filter(f => f.seg === sg); return <div key={sg} className="vc-locw">
      <button className="vc-loc" style={{ ['--sc' as string]: SEG[sg].c }} onClick={() => setSeg(sg)}>
        <small>{n + 1}</small><b>{T(SEG[sg].n)}</b><span className="vc-locd">{T(SEG[sg].d)}</span>
        <span className="vc-locf">{sg === 'up' ? UPGRP.map(g => <span key={g.k}><b>{T(g.n)}:</b> {fs.filter(f => upGrp(f) === g.k).map(f => T(f.n).replace(/\s*\(.*\)\s*$/, '')).join(' · ')} </span>) : fs.map(f => T(f.n).replace(/\s*\(.*\)\s*$/, '')).join(' · ')}</span>
        <span className="vc-ex">{sum(fs).map(([v, lab]) => v ? <span key={lab[0]}><strong>{v}</strong> {T(lab)}</span> : null)}</span>
        <span className="vc-go">{fs.length} {ar ? 'منشآت، افتح ←' : 'facilities, open →'}</span>
      </button>
      {n < 2 && <div className="vc-arrow" aria-hidden="true"><span>{T(FLOW[sg as 'up' | 'mid'])}</span></div>}
    </div> })}</div>
    <div className="vc-col vc-util" style={{ ['--sc' as string]: SEG.util.c }}><h4>{T(SEG.util.n)}</h4><div className="vc-row">{FACILITIES.filter(f => f.seg === 'util').map(card)}</div></div>
  </div>
  const k = LOC3.indexOf(seg)
  return <div className="vc">
    <div className="vc-nav">
      <button onClick={() => setSeg(null)}>{ar ? '→ المواقع الثلاثة' : '← The three locations'}</button>
      {LOC3.map(sg => <button key={sg} className={sg === seg ? 'on' : ''} style={{ ['--sc' as string]: SEG[sg].c }} onClick={() => setSeg(sg)}>{T(SEG[sg].n)}</button>)}
    </div>
    <div className="vc-col" style={{ ['--sc' as string]: SEG[seg].c }}>
      <h4>{T(SEG[seg].n)}</h4><p className="note">{T(SEG[seg].d)}</p>
      {seg === 'up' ? UPGRP.map(g => <div key={g.k} className="vc-grp"><h5>{T(g.n)}</h5><p className="note">{T(g.d)}</p>
        <div className="vc-row">{FACILITIES.filter(f => f.seg === 'up' && upGrp(f) === g.k).map(card)}</div></div>)
        : <div className="vc-row">{FACILITIES.filter(f => f.seg === seg).map(card)}</div>}
    </div>
    {k < 2 && <button className="vc-next" onClick={() => setSeg(LOC3[k + 1])}>{ar ? 'التالي: ' : 'Next: '}{T(SEG[LOC3[k + 1]].n)} {ar ? '←' : '→'} <small>{T(FLOW[seg as 'up' | 'mid'])}</small></button>}
  </div>
}

/* ---------- camera ---------- */
function Cam({ box, k, chain }: { box: THREE.Box3; k: string; chain: boolean }) {
  const { camera, size } = useThree()
  const controls = useThree(s => s.controls) as unknown as OrbitImpl | null
  const fly = useRef<{ t: THREE.Vector3; p: THREE.Vector3; t0: number } | null>(null)
  useEffect(() => {
    if (!controls) return
    const c = box.getCenter(new THREE.Vector3()), r = Math.max(box.getSize(new THREE.Vector3()).length() / 2, 8)
    const cam = camera as THREE.PerspectiveCamera
    // portrait screens (phones): look along the long axis of the plot, so the facility fills the frame
    const tall = size.width / size.height < 0.95
    const dist = r / Math.sin(cam.fov * Math.PI / 360) / Math.min(1, size.width / size.height * 1.05) * (chain ? (tall && !k.startsWith('chain::') ? 0.5 : 0.8) : tall ? 0.55 : size.width < 700 ? 0.68 : 0.8)
    cam.near = 0.5; cam.far = 6000; cam.updateProjectionMatrix()
    const dir = (chain ? new THREE.Vector3(0, 1.5, 1) : tall ? new THREE.Vector3(-1, 0.9, 0.4) : new THREE.Vector3(-0.45, 0.75, 1)).normalize()
    fly.current = { t: c, p: c.clone().add(dir.multiplyScalar(dist)), t0: performance.now() }
  }, [k, controls]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!controls) return; const off = () => { fly.current = null }; controls.addEventListener('start', off); return () => controls.removeEventListener('start', off) }, [controls])
  useFrame((_, dt) => {
    const g = fly.current
    if (!g || !controls) return
    const a = RM ? 1 : 1 - Math.exp(-dt * 3)
    controls.target.lerp(g.t, a); camera.position.lerp(g.p, a); controls.update()
    if (performance.now() - g.t0 > 2500) fly.current = null
  })
  return null
}

/* ---------- page ---------- */
const TT = {
  en: { chain: 'Value chain', zones: 'Hazardous zones', showAll: 'Show all', back: 'Back', tap: 'Tap a facility to go inside.', tapIn: 'Tap any skid or building. Zoom in for more labels.', area: 'Hazardous areas', env: 'Environment', skids: 'What is inside', items: 'Electrical items (typical, whole facility)', opp: 'Opportunities', feeds: 'Sends product to', from: 'Receives from', where: 'Where', zone: 'Classification', needs: 'Each one typically needs', ours: 'Academy product', learn: 'Learn this product', ask: 'Ask the teacher about this', save: 'Save to My Maps', saved: 'Saved to My Maps', lecture: 'Start the full lecture', facLecture: 'Lecture on this facility', ph: 'Ask about any facility, skid or electrical item…', repr: 'Representative engineering model: layouts, sizes and quantities are typical, for teaching. A real project follows its own plot plan, area classification drawings and datasheets.', count: 'typical in this facility', shown: 'shown in 3D', segs: 'The chain', x: 'Remember', remark: 'Typical quantities', photo: 'Real photo', assemble: 'Assemble this platform in 3D', assembleSub: 'Built part by part from the reference photo: jacket, piles, decks, modules, crane, wells' },
  ar: { chain: 'سلسلة القيمة', zones: 'المناطق الخطرة', showAll: 'أظهر كل', back: 'رجوع', tap: 'انقر منشأة لتدخلها.', tapIn: 'انقر أي وحدة أو مبنى. قرّب لترى عناوين أكثر.', area: 'المناطق الخطرة', env: 'البيئة', skids: 'ما بداخلها', items: 'المعدات الكهربائية (نموذجية، المنشأة كاملة)', opp: 'الفرص', feeds: 'ترسل المنتج إلى', from: 'تستقبل من', where: 'الموقع', zone: 'التصنيف', needs: 'تحتاج كل واحدة عادة', ours: 'منتج الأكاديمية', learn: 'تعلّم هذا المنتج', ask: 'اسأل المعلم عن هذا', save: 'احفظ في خرائطي', saved: 'حُفظت في خرائطي', lecture: 'ابدأ المحاضرة كاملة', facLecture: 'محاضرة هذه المنشأة', ph: 'اسأل عن أي منشأة أو وحدة أو معدة كهربائية…', repr: 'نموذج هندسي تمثيلي: التخطيط والمقاسات والكميات نموذجية للتعليم. المشروع الحقيقي يتبع مخطط الموقع ورسومات تصنيف المناطق وصحائف البيانات الخاصة به.', count: 'نموذجيًا في المنشأة', shown: 'معروضة ثلاثيًا', segs: 'السلسلة', x: 'تذكّر', remark: 'كميات نموذجية', photo: 'صورة حقيقية', assemble: 'ركّب هذه المنصة ثلاثيًا', assembleSub: 'مبنية جزءًا جزءًا من الصورة المرجعية: القاعدة والخوازيق والأسطح والوحدات والرافعة والآبار' },
}
// facilities that have a part-by-part model built from a reference photo
const EQ_OF: Record<string, string> = { offshore: 'eq_offshore' }
const CHIP_ITEMS: It[] = ['lcs', 'esd', 'cs', 'jb', 'ijb', 'db', 'sock', 'light', 'flood', 'tray', 'mcc']

export function facilityMap(f: Facility, lang: 'en' | 'ar'): MapNode {
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0]), tot = facTotals(f)
  return { id: 'r', t: T(f.n), icon: f.skids[0]?.shape, link: '#og/facilities', d: T(f.d[0]).slice(0, 220), kids: [
    { id: 'a', t: lang === 'ar' ? 'ما بداخلها' : 'Inside', icon: 'skid', kids: f.skids.map(s => ({ id: s.id, t: T(s.n), icon: s.shape, d: `${T(LOC_TX[s.loc])} · ${s.zone === 'safe' ? T(ZONE_TX.safe) : 'Zone ' + s.zone}` })) },
    { id: 'b', t: lang === 'ar' ? 'المناطق الخطرة' : 'Hazardous areas', icon: 'zone', d: T(f.area).slice(0, 260) },
    { id: 'c', t: lang === 'ar' ? 'المعدات الكهربائية' : 'Electrical items', icon: 'lcs', kids: IT_ORDER.filter(k => tot[k] && ITEMS[k].ours).map(k => ({ id: k, t: `${tot[k]} × ${T(ITEMS[k].n)}`, icon: k, d: ITEMS[k].ex })) },
    { id: 'd', t: lang === 'ar' ? 'الفرص' : 'Opportunities', icon: 'market', kids: f.opp.map((o, i) => ({ id: 'o' + i, t: T(o).split(/[:.]/)[0].slice(0, 60), d: T(o) })) },
  ] }
}

// In depth for each facility: only the chapters about that place, then the hazardous-area chapters that apply there
export default function FacilityExplorer() {
  const { lang } = useLang()
  const t = TT[lang], T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const theme = useTheme()
  // an RFQ or a map node can open the explorer on a place: #og/facilities?f=gosp&s=tsub&i=lcs,light&z=1
  const q0 = useMemo(hashQuery, [])
  const f0 = q0.get('f'), s0 = q0.get('s')
  const [fac, setFac] = useState<string | null>(f0 && FAC[f0] ? f0 : null)
  const [seg, setSeg] = useState<Loc3 | null>(null)
  const [skid, setSkid] = useState<string | null>(f0 && FAC[f0]?.skids.some(x => x.id === s0) ? s0 : null)
  const [hi, setHi] = useState<Set<It>>(() => new Set((q0.get('i') ?? '').split(',').filter((x): x is It => x in ITEMS)))
  const [zones, setZones] = useState(q0.get('z') === '1')
  const [subtitle, setSubtitle] = useState('')
  const [saved, setSaved] = useState('')
  const [barHost, setBarHost] = useState<HTMLDivElement | null>(null)
  const [open20, setOpen20] = useState(false)
  const [photoOn, setPhotoOn] = useState(false)
  const f = fac ? FAC[fac] : null
  const L = useMemo(() => (f ? layout(f) : null), [f])
  const marks = useMemo(() => (L ? buildMarks(L) : new Map() as Marks), [L])
  const s = f && skid ? f.skids.find(x => x.id === skid) ?? null : null
  const phKey = s ? skidPhoto(s) : f ? facPhoto(f.id) : null
  useEffect(() => setPhotoOn(false), [fac, skid])
  const chainBox = useMemo(() => (seg ? segBox(seg).expandByScalar(30) : (['up', 'mid', 'down', 'util'] as Seg[]).reduce((b, sg) => b.union(segBox(sg)), new THREE.Box3()).expandByScalar(20)), [seg])
  const camBox = useMemo(() => {
    if (!f || !L) return chainBox
    const up = new THREE.Vector3(0, L.lift, 0)
    if (s) { const b = new THREE.Box3(); L.insts.filter(i => i.skid.id === s.id).forEach(i => b.expandByPoint(new THREE.Vector3(i.x - i.w / 2 - 4, 0, i.z - i.d / 2 - 4)).expandByPoint(new THREE.Vector3(i.x + i.w / 2 + 4, i.h, i.z + i.d / 2 + 4))); return b.translate(up) }
    return L.box.clone().expandByScalar(6).translate(up)
  }, [f, L, s, chainBox])
  const go = (id: string | null) => { if (!id && fac && FAC[fac] && FAC[fac].seg !== 'util') setSeg(FAC[fac].seg as Loc3); setFac(id); setSkid(null); setSaved('') }
  const navFirst = useRef(true)
  useEffect(() => { syncQuery({ f: fac, s: fac ? skid : null }, navFirst.current); navFirst.current = false }, [fac, skid])
  const toggle = (k: It) => setHi(h => { const n = new Set(h); if (n.has(k)) n.delete(k); else n.add(k); return n })
  const view: FView = { fac: fac ?? undefined, skid: skid ?? undefined, items: [...hi], zones }
  const applyView = useCallback((v: AnyView) => {
    const fv = fromFocus(v.focus ?? [])
    setFac(fv.fac && FAC[fv.fac] ? fv.fac : null)
    setSkid(fv.fac && fv.skid ? fv.skid : null)
    setHi(new Set(fv.items ?? []))
    if (fv.zones != null) setZones(fv.zones)
  }, [])
  const lecture = () => facilityLecture(lang, fac ?? undefined).map(x => ({ text: x.text, view: { focus: toFocus(x.view) } }))
  const ask = (q: string) => setHandoff({ view: { product: 'fac', focus: toFocus(view) }, question: q, context: '' })
  const save = () => { if (!f) return; saveMap(T(f.n), facilityMap(f, lang), 'Oil & Gas Academy'); setSaved(T(f.n)) }
  const tot = f ? facTotals(f) : null
  const prodLink = (k: It) => productHash(ITEMS[k].prod, k)

  return <div className="tx fx">
    <div className="tx-main">
      <div className="stagewrap">
        <div className="v3d tx-v3d fx-v3d">
          <Canvas shadows camera={{ fov: 40, position: [400, 300, 500] }} dpr={[1, 1.75]} gl={{ preserveDrawingBuffer: true, antialias: true }} onPointerMissed={() => setSkid(null)}>
            <SkyDome dim={theme !== 'light'} />
            <fog attach="fog" args={[theme === 'light' ? '#dde6ec' : '#9eacb6', 700, 3200]} />
            <hemisphereLight args={['#dfeaf5', '#9c8a6c', 0.55]} />
            <Sun box={f && L ? L.box.clone().translate(new THREE.Vector3(0, L.lift, 0)) : chainBox} dim={theme !== 'light'} />
            <Env />
            {f?.sea ? <Ground w={5000} d={5000} x={0} y={0} tex="sea" tile={24} color="#4f7c99" />
              : f?.id === 'jetty' && L ? <><Ground w={5000} d={2500} x={0} y={-0.05} z={L.box.max.z + 33 - 1250} tex="sand" tile={8} color="#d9c6a0" /><Ground w={5000} d={2500} x={0} y={-0.8} z={L.box.max.z + 33 + 1250} tex="sea" tile={24} color="#4f7c99" /></>
              : <Ground w={5000} d={5000} x={f ? 0 : 300} y={-0.05} tex="sand" tile={8} color="#d9c6a0" />}
            {f && L ? <FacilityScene f={f} L={L} marks={marks} skid={skid} hi={hi} zones={zones} onSkid={id => setSkid(x => (x === id ? null : id))} lang={lang} /> : <ChainScene onFac={go} onSeg={setSeg} seg={seg} lang={lang} hi={hi} />}
            <OrbitControls makeDefault enableDamping maxPolarAngle={Math.PI * 0.48} />
            <Cam box={camBox} chain={!f} k={(fac ?? 'chain:' + (seg ?? '')) + ':' + (skid ?? '')} />
            <Declutter />
          </Canvas>
          <nav className="crumbs" aria-label="breadcrumb">
            <button className={!f && !seg ? 'on' : ''} onClick={() => { go(null); setSeg(null) }}>{t.chain}</button>
            {(f ? f.seg !== 'util' : seg) && <><span>›</span><button className={!f && seg ? 'on' : ''} onClick={() => { const sg = (f ? f.seg : seg) as Loc3; go(null); setSeg(sg) }}>{T(SEG[(f ? f.seg : seg) as Loc3].n)}</button></>}
            {f && <><span>›</span><button className={!s ? 'on' : ''} onClick={() => setSkid(null)}>{T(f.n)}</button></>}
            {s && <><span>›</span><button className="on">{T(s.n)}</button></>}
          </nav>
          {photoOn && phKey && <PhotoOverlay k={phKey} lang={lang} onClose={() => setPhotoOn(false)} />}
          {subtitle ? <div className="subtitle">{subtitle}</div> : (!s && <div className="tx-hint">{f ? t.tapIn : seg ? t.tap : (lang === 'ar' ? 'اختر موقعًا: المنبع أو الوسط أو المصب.' : 'Pick a location: upstream, midstream or downstream.')}</div>)}
        </div>
        <div className="vtools">
          <button onClick={() => (s ? setSkid(null) : f ? go(null) : setSeg(null))} disabled={!f && !seg}>{lang === 'ar' ? '→' : '←'} {t.back}</button>
          <button className={zones ? 'on' : ''} aria-pressed={zones} onClick={() => setZones(z => !z)}><Icon k="zone" size={18} /> {t.zones}</button>
          {phKey && <button className={photoOn ? 'on' : ''} aria-pressed={photoOn} onClick={() => setPhotoOn(o => !o)}>📷 {t.photo}</button>}
          {hi.size > 0 && <button onClick={() => setHi(new Set())}>⟲</button>}
        </div>
        <div className="vtools layers tp-chips" role="group" aria-label={t.showAll}>
          <span className="tp-lab">{t.showAll}:</span>
          {CHIP_ITEMS.map(k => <button key={k} className={hi.has(k) ? 'on' : ''} aria-pressed={hi.has(k)} style={{ ['--gc' as string]: ITEMS[k].c }} onClick={() => toggle(k)}><Icon k={k} size={18} />{T(ITEMS[k].n).split(' (')[0]}{tot?.[k] ? ` ${tot[k]}` : ''}</button>)}
        </div>
        <p className="note fx-repr">{t.repr}</p>
        <div className="tbar" ref={setBarHost} />
      </div>
      {!f && <div className="fx-board"><ChainBoard onFac={go} lang={lang} hi={hi} seg={seg} setSeg={setSeg} /></div>}
    </div>
    <aside className="tx-side">
      <div className="dcard" aria-live="polite">
        {!f && <>
          <h3>{t.segs}</h3>
          {(['up', 'mid', 'down', 'util'] as const).map(sg => <div key={sg} className="fx-seg"><h4 style={{ color: SEG[sg].c }}>{T(SEG[sg].n)}</h4><p className="note">{T(SEG[sg].d)}</p>
            <div className="kids">{FACILITIES.filter(x => x.seg === sg).map(x => <button key={x.id} onClick={() => go(x.id)}><Icon k={x.skids[0]?.shape} size={18} /> {T(x.n)}</button>)}</div></div>)}
        </>}
        {f && !s && tot && <>
          <h3 className="fx-step"><span>1</span>{lang === 'ar' ? 'نظرة عامة' : 'Overview'}</h3>
          <h3>{T(f.n)}</h3>
          <p className="note">{T(SEG[f.seg].n)} · {f.gas !== '—' ? `${f.gas} ${f.t}` : T(ZONE_TX.safe)}</p>
          {(() => { const ar = lang === 'ar', fromF = FACILITIES.filter(x => x.feeds.includes(f.id)), its = IT_ORDER.filter(k => tot[k])
            const parts = [
              ...(f.feeds.length || fromF.length ? [{ k: 'chain', h: ar ? 'موقعها في السلسلة' : 'Where it sits in the chain', points: [...fromF.map(x => T(x.n)), ...f.feeds.map(id => T(FAC[id].n))].slice(0, 4), pic: !!ON_CHAIN[f.id] }] : []),
              { k: 'skids', h: t.skids, points: f.skids.slice(0, 3).map(x => T(x.n)), pic: !!FAC_OWN[f.id] },
              { k: 'area', h: t.area, points: [f.gas !== '—' ? `${f.gas} ${f.t}` : T(ZONE_TX.safe)], pic: f.gas !== '—' },
              { k: 'env', h: t.env, points: [] },
              ...(its.length ? [{ k: 'items', h: t.items, points: [...its].sort((a, b) => (tot[b] ?? 0) - (tot[a] ?? 0)).slice(0, 3).map(k => `${tot[k]} ${T(ITEMS[k].n)}`) }] : []),
              ...(f.opp.length ? [{ k: 'opp', h: t.opp, points: [] }] : []),
              { k: 'all', h: ar ? 'المنشأة كلها: 20 نقطة' : 'The whole facility: the 20 points', points: [] },
            ]
            return <><OvReg k={'f:' + f.id} parts={parts.map(x => ({ k: x.k, h: x.h }))} />
              <TopicMap title={T(f.n)} lang={lang} branches={parts.map(x => ({ h: x.h, points: x.points, pic: x.pic, at: 'fxo-' + x.k }))} /></> })()}
          <PhotoFig k={phKey} lang={lang} onOpen={() => setPhotoOn(true)} />
          {EQ_OF[f.id] && <a className="tx-banner" href={`#og/equip?p=${EQ_OF[f.id]}`}><b>{t.assemble}</b><span>{t.assembleSub}</span><i>→</i></a>}
          <AgentOv k={'f:' + f.id}>{f.d.slice(0, 2).map((p, i) => <p key={i}>{T(p)}</p>)}</AgentOv>
          <span id="fxo-chain" className="fxo-a" />
          {f.feeds.length > 0 && <p><b>{t.feeds}:</b> {f.feeds.map(id => <button key={id} className="linkish" onClick={() => go(id)}>{T(FAC[id].n)}</button>)}</p>}
          {FACILITIES.some(x => x.feeds.includes(f.id)) && <p><b>{t.from}:</b> {FACILITIES.filter(x => x.feeds.includes(f.id)).map(x => <button key={x.id} className="linkish" onClick={() => go(x.id)}>{T(x.n)}</button>)}</p>}
          {ON_CHAIN[f.id] && <SecFig s={{ fig: 's.chain', parts: ON_CHAIN[f.id], look: lang === 'ar' ? `موقع ${T(f.n)} على سلسلة القيمة من الحقل إلى التصدير.` : `Where the ${T(f.n)} sits on the value chain from field to export.` }} lang={lang} />}
          <OvAdds k={'f:' + f.id} part="chain" />
          <h4 id="fxo-skids">{t.skids}</h4>
          <div className="kids">{f.skids.map(x => <button key={x.id} onClick={() => setSkid(x.id)}><Icon k={x.shape} size={18} /> {T(x.n)}{skidCount(x) > 1 ? ` ×${skidCount(x)}` : ''}</button>)}</div>
          {FAC_OWN[f.id] && <SecFig s={{ ...FAC_OWN[f.id], look: T(FAC_OWN[f.id].look) }} lang={lang} />}
          <OvAdds k={'f:' + f.id} part="skids" />
          <h4 id="fxo-area">{t.area}</h4><p>{T(f.area)}</p>
          {f.gas !== '—' && <SecFig s={{ ...ZONES_PIC, look: T(ZONES_PIC.look) }} lang={lang} />}
          <OvAdds k={'f:' + f.id} part="area" />
          <h4 id="fxo-env">{t.env}</h4><p>{T(f.env)}</p>
          <OvAdds k={'f:' + f.id} part="env" />
          <h4 id="fxo-items">{t.items}</h4>
          <ul className="fx-items">{IT_ORDER.filter(k => tot[k]).map(k => <li key={k}><button className={hi.has(k) ? 'on' : ''} onClick={() => toggle(k)}><Icon k={k} size={22} /><b>{tot[k]}</b><span>{T(ITEMS[k].n)}</span></button></li>)}</ul>
          <OvAdds k={'f:' + f.id} part="items" />
          <h4 id="fxo-opp">{t.opp}</h4><ul className="rules">{f.opp.map((o, i) => <li key={i}>{T(o)}</li>)}</ul>
          <OvAdds k={'f:' + f.id} part="opp" />
          <OvAdds k={'f:' + f.id} known={['chain', 'skids', 'area', 'env', 'items', 'opp', 'all']} />
          <span id="fxo-all" className="fxo-a" />
          <details className="fx-20 fx-20f"><summary>{lang === 'ar' ? 'المنشأة كلها: 20 نقطة' : 'The whole facility: the 20 points'}</summary>
            <ol className="fx-20l">{analyseFacility(f).map(p => <li key={p.k}><b>{T(p.h)}</b><span>{T(p.v)}</span></li>)}</ol>
            <button onClick={() => { const pts = analyseFacility(f); saveMap(`${T(f.n)} · ${lang === 'ar' ? '20 نقطة' : '20 points'}`, { id: 'r', t: T(f.n), d: lang === 'ar' ? 'تحليل المنشأة' : 'Facility analysis', src: 'og', kids: pts.map(p => ({ id: 'p' + p.k, t: `${p.k}. ${T(p.h)}`, d: T(p.v), src: 'og' })) }, 'Oil & Gas Academy'); setSaved('fac:' + f.id) }}>{saved === 'fac:' + f.id ? '✓ ' + t.saved : (lang === 'ar' ? 'احفظ تحليل المنشأة في خرائطي' : 'Save the facility analysis to My Maps')}</button>
          </details>
          <div className="row"><button onClick={save}>{saved ? '✓ ' + t.saved : t.save}</button><button className="primary" onClick={() => ask(lang === 'ar' ? `ما فرص المعدات الكهربائية في ${T(f.n)}، ولماذا؟` : `What are the electrical product opportunities in the ${T(f.n)}, and why?`)}>{t.ask}</button></div>
        </>}
        {f && s && <>
          <h3 className="fx-step"><span>1</span>{lang === 'ar' ? 'نظرة عامة' : 'Overview'}</h3>
          <h3><Icon k={s.shape} size={26} /> {T(s.n)}</h3>
          <PhotoFig k={phKey} lang={lang} onOpen={() => setPhotoOn(true)} />
          <p>{T(s.d)}</p>
          {(() => { const cm = cadFor(s.shape, s.n[0]); return cm && <Suspense fallback={<p className="note">…</p>}><CadWin key={cm.url} url={cm.url} title={T(cm.t)} note={T(cm.note)} view={cm.view} /></Suspense> })()}
          <table className="facts"><tbody>
            <tr><th>{t.where}</th><td>{T(LOC_TX[s.loc])}</td></tr>
            <tr><th>{t.zone}</th><td>{T(ZONE_TX[s.zone])}{s.zone !== 'safe' ? ` · ${s.gas ?? f.gas} ${s.t ?? f.t}` : ''}</td></tr>
            <tr><th>{lang === 'ar' ? 'العدد' : 'How many'}</th><td>{skidCount(s)} {t.count}</td></tr>
          </tbody></table>
          {s.x && <p className="tp-count"><b>{t.x}:</b> {T(s.x)}</p>}
          <h4>{t.needs}</h4>
          <ul className="fx-items">{IT_ORDER.filter(k => s.items[k]).map(k => <li key={k}><button className={hi.has(k) ? 'on' : ''} onClick={() => toggle(k)}><Icon k={k} size={22} /><b>{s.items[k]}</b><span>{itemName(k, lang, s.zone === 'safe')}<small>{ITEMS[k].ex}</small></span></button>{prodLink(k) && <a className="fx-go" href={prodLink(k)!}>{t.learn} →</a>}</li>)}</ul>
          <details className="fx-20" open={open20} onToggle={e => setOpen20((e.target as HTMLDetailsElement).open)}>
            <summary>{lang === 'ar' ? 'التحليل الكامل: 20 نقطة' : 'Full analysis: the 20 points'}</summary>
            <ol className="fx-20l">{analyse(f, s).map(p => <li key={p.k}><b>{T(p.h)}</b><span>{T(p.v)}</span></li>)}</ol>
            <button onClick={() => { const pts = analyse(f, s); saveMap(`${T(s.n)} · ${T(f.n)}`, { id: 'r', t: T(s.n), icon: s.shape, d: T(f.n), src: 'og', kids: pts.map(p => ({ id: 'p' + p.k, t: `${p.k}. ${T(p.h)}`, d: T(p.v), src: 'og' })) }, 'Oil & Gas Academy'); setSaved(T(s.n)) }}>{saved === T(s.n) ? '✓ ' + t.saved : (lang === 'ar' ? 'احفظ التحليل في خرائطي' : 'Save the 20 points to My Maps')}</button>
          </details>
          <p className="note">{t.remark}: {lang === 'ar' ? 'للتعليم؛ مخططات المشروع وصحائف بياناته هي المرجع.' : 'for teaching; the project\'s drawings and datasheets decide.'}</p>
          <div className="row"><button onClick={() => setSkid(null)}>{lang === 'ar' ? '→' : '←'} {t.back}</button><button className="primary" onClick={() => ask(lang === 'ar' ? `اشرح ${T(s.n)} في ${T(f.n)}: ما وظيفتها، وأين المناطق الخطرة حولها، وما المعدات الكهربائية التي تحتاجها ولماذا؟` : `Explain the ${T(s.n)} in the ${T(f.n)}: what it does, where the hazardous zones are around it, and which electrical items it needs and why.`)}>{t.ask}</button></div>
        </>}
      </div>
      {f && <PageAI ov={!!s} inline={!!s || !FAC_CH[f.id]} focus={s ? { key: 'sk:' + f.id + ':' + s.id, title: `${T(s.n)} · ${T(f.n)}`, sec: 'og', href: `#og/learn?f=${encodeURIComponent(f.id)}`, kind: 'skid', text: analyse(f, s).map(p => `${T(p.h)}: ${T(p.v)}`).join('\n') } : { key: 'f:' + f.id, title: T(f.n), sec: 'og', href: `#og/learn?f=${encodeURIComponent(f.id)}`, kind: 'facility', text: f.d.map(x => T(x)).join('\n') }} />}
      {f && <h3 className="fx-step fx-ask-h"><span>2</span>{lang === 'ar' ? `اسأل عن ${T((s ?? f).n)}` : `Ask about the ${T((s ?? f).n)}`}</h3>}
      <Teacher ctxKey="facilities" resetKey={fac ?? 'chain'} place={s && fac ? `${fac}:${s.id}` : (fac ?? 'chain')} placeName={(s ?? f)?.n[0].split(' (')[0]} handoffProduct="fac" barHost={barHost} lecture={lecture} clean={cleanFac} onView={applyView} onSubtitle={setSubtitle}
        lectureLabel={f ? t.facLecture : t.lecture} askPh={t.ph}
        turns={(q, step, web, history, extra) => facTurns({ lang, q, step, web, history, extra, view })}
        suggest={lang === 'ar'
          ? ['ما الفرق بين معمل فصل الغاز ومعمل معالجة الغاز؟', 'لماذا تحتاج المصفاة معدات IIC؟', 'أين أجد أكبر عدد من محطات التحكم المحلية في مزرعة الخزانات؟', 'ما المعدات الكهربائية في محطة الضغط؟']
          : ['What is the difference between a GOSP and a gas plant?', 'Why does a refinery need IIC equipment?', 'Where are most of the LCS in a tank farm?', 'Which electrical items does a compressor station need?']} />
      {f && s && FAC_CH[f.id] && <section className="dcard fx-deep">
        <h3 className="fx-step"><span>3</span>{lang === 'ar' ? `بعمق: ${T(s.n)}` : `In depth: ${T(s.n)}`}</h3>
        <p className="note">{lang === 'ar' ? `فصول ${T(f.n)} التي تشرح هذه الوحدة.` : `The chapters of the ${T(f.n)} that explain this unit.`}</p>
        <Suspense fallback={<p className="note">…</p>}><DeepLayers agentKey={'f:' + f.id} ids={FAC_CH[f.id]} focus={s.n[0]} place={s.n} onAsk={q => { ask(q); document.querySelector('.fx-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
          empty={<p className="note">{lang === 'ar' ? `لا يوجد بعد فصل خاص بهذه الوحدة في «بعمق» الخاص بـ${T(f.n)}؛ ارجع إلى المنشأة لقراءة فصولها كلها.` : `The ${T(f.n)}'s In depth has no chapter on this unit yet; go back to the facility to read all its chapters.`}</p>} /></Suspense>
      </section>}
      {f && !s && FAC_CH[f.id] && <section className="dcard fx-deep">
        <h3 className="fx-step"><span>3</span>{lang === 'ar' ? `بعمق: ${T(f.n)}` : `In depth: the ${T(f.n)}`}</h3>
        <Suspense fallback={<p className="note">…</p>}><DeepLayers agentKey={'f:' + f.id} ids={FAC_CH[f.id]} parts={FAC_PARTS[f.id]} place={f.n} onAsk={q => { ask(q); document.querySelector('.fx-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} /></Suspense>
      </section>}
    </aside>
  </div>
}
