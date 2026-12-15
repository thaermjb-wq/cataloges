import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitImpl } from 'three-stdlib'
import { FAC, FACILITIES, ITEMS, IT_ORDER, LOC_TX, SEG, ZONE_TX, facTotals, facilityLecture, itemName, skidCount, type Facility, type FView, type It, type Shape, type Skid } from '../content/facilities'
import { useLang } from '../i18n'
import { useTheme } from '../lib/theme'
import { cleanFac, facTurns, fromFocus, toFocus } from '../lib/facPrompt'
import { saveMap, type MapNode } from '../lib/maps'
import { setHandoff } from '../lib/handoff'
import { hashQuery, productHash } from '../lib/nav'
import type { AnyView } from '../lib/teacher'
import Icon from './Icon'
import Teacher from './Teacher'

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
type Layout = { insts: Inst[]; rackX: [number, number]; proc: THREE.Box3 | null; safe: THREE.Box3 | null; box: THREE.Box3 }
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
  return { insts, rackX: [0, rackEnd], proc: bx(insts.filter(i => i.skid.zone !== 'safe')), safe: bx(insts.filter(i => i.skid.zone === 'safe')), box: all }
}

/* ---------- equipment shapes (representative, not a project model) ---------- */
const M = {
  steel: new THREE.MeshStandardMaterial({ color: '#9aa3ab', metalness: 0.6, roughness: 0.45 }),
  vessel: new THREE.MeshStandardMaterial({ color: '#d9dde1', metalness: 0.3, roughness: 0.5 }),
  dark: new THREE.MeshStandardMaterial({ color: '#4a5259', metalness: 0.4, roughness: 0.6 }),
  blue: new THREE.MeshStandardMaterial({ color: '#2f6db5', metalness: 0.3, roughness: 0.5 }),
  red: new THREE.MeshStandardMaterial({ color: '#c0392b', roughness: 0.6 }),
  yellow: new THREE.MeshStandardMaterial({ color: '#e0b31f', roughness: 0.6 }),
  conc: new THREE.MeshStandardMaterial({ color: '#c9c4b8', roughness: 0.95 }),
  wall: new THREE.MeshStandardMaterial({ color: '#e9e4d8', roughness: 0.9, transparent: true, opacity: 0.35, depthWrite: false }),
  roof: new THREE.MeshStandardMaterial({ color: '#8b949c', roughness: 0.7, transparent: true, opacity: 0.55, depthWrite: false }),
  tray: new THREE.MeshStandardMaterial({ color: '#b6bcc2', metalness: 0.7, roughness: 0.35 }),
  flame: new THREE.MeshBasicMaterial({ color: '#ff7a1a' }),
}
const B = ({ p, s, m }: { p: [number, number, number]; s: [number, number, number]; m: THREE.Material }) => <mesh position={p} material={m}><boxGeometry args={s} /></mesh>
const C = ({ p, r, h, m, rot }: { p: [number, number, number]; r: number; h: number; m: THREE.Material; rot?: [number, number, number] }) => <mesh position={p} rotation={rot} material={m}><cylinderGeometry args={[r, r, h, 24]} /></mesh>
function ShapeMesh({ i }: { i: Inst }) {
  const { w, d, h } = i
  switch (i.skid.shape) {
    case 'hsep': return <><C p={[0, h * 0.55, 0]} r={h * 0.3} h={w * 0.85} m={M.vessel} rot={[0, 0, Math.PI / 2]} /><B p={[-w * 0.3, h * 0.12, 0]} s={[0.6, h * 0.25, d * 0.5]} m={M.steel} /><B p={[w * 0.3, h * 0.12, 0]} s={[0.6, h * 0.25, d * 0.5]} m={M.steel} /><B p={[0, h * 0.88, 0]} s={[w * 0.7, 0.2, 2]} m={M.yellow} /></>
    case 'vsep': case 'reactor': return <><C p={[0, h / 2, 0]} r={w * 0.35} h={h} m={M.vessel} /><B p={[0, h * 0.7, w * 0.4]} s={[w * 0.8, 0.2, 1.4]} m={M.yellow} /></>
    case 'column': return <><C p={[0, h / 2, 0]} r={w * 0.22} h={h} m={M.vessel} />{[0.25, 0.5, 0.75, 0.95].map(f => <C key={f} p={[0, h * f, 0]} r={w * 0.34} h={0.25} m={M.yellow} />)}<B p={[w * 0.32, h / 2, 0]} s={[0.4, h, 0.4]} m={M.dark} /></>
    case 'furnace': return <><B p={[0, h * 0.3, 0]} s={[w, h * 0.6, d]} m={M.steel} /><C p={[0, h * 0.8, 0]} r={1.4} h={h * 0.45} m={M.dark} /><B p={[0, 0.8, d / 2 + 0.1]} s={[w * 0.8, 1.2, 0.2]} m={M.red} /></>
    case 'pumps': return <><B p={[0, 0.3, 0]} s={[w, 0.6, d * 0.6]} m={M.conc} />{[-0.35, -0.12, 0.12, 0.35].map(f => <group key={f} position={[w * f, 1.2, 0]}><C p={[-0.9, 0, 0]} r={0.7} h={1} m={M.blue} rot={[Math.PI / 2, 0, 0]} /><C p={[0.6, 0, 0]} r={0.55} h={1.8} m={M.dark} rot={[0, 0, Math.PI / 2]} /></group>)}</>
    case 'comp': return <><B p={[0, 0.5, 0]} s={[w, 1, d * 0.7]} m={M.conc} /><B p={[-w * 0.2, 2.6, 0]} s={[w * 0.4, 3.2, d * 0.4]} m={M.blue} /><B p={[w * 0.22, 2.4, 0]} s={[w * 0.35, 2.8, d * 0.35]} m={M.dark} /><B p={[0, h, 0]} s={[w * 1.05, 0.3, d * 1.05]} m={M.roof} />{[-1, 1].map(a => [-1, 1].map(b => <B key={a + ':' + b} p={[a * w * 0.5, h / 2, b * d * 0.5]} s={[0.4, h, 0.4]} m={M.steel} />))}</>
    case 'aircool': return <>{[-1, 1].map(a => [-1, 1].map(b => <B key={a + ':' + b} p={[a * w * 0.45, h * 0.4, b * d * 0.4]} s={[0.5, h * 0.8, 0.5]} m={M.steel} />))}<B p={[0, h * 0.85, 0]} s={[w, 1.4, d]} m={M.vessel} />{[-0.3, 0, 0.3].map(f => <C key={f} p={[w * f, h * 0.85 - 0.9, 0]} r={1.6} h={0.4} m={M.dark} />)}</>
    case 'tank': return <><C p={[0, h / 2, 0]} r={w * 0.45} h={h} m={M.vessel} /><C p={[0, h * 0.8, 0]} r={w * 0.44} h={0.3} m={M.steel} /><B p={[0, 0.6, 0]} s={[w * 1.25, 1.2, 0.4]} m={M.conc} /></>
    case 'lngtank': return <><C p={[0, h / 2, 0]} r={w * 0.45} h={h} m={M.conc} /><mesh position={[0, h, 0]} material={M.conc} scale={[1, 0.25, 1]}><sphereGeometry args={[w * 0.45, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh></>
    case 'sphere': return <><mesh position={[0, h * 0.55, 0]} material={M.vessel}><sphereGeometry args={[w * 0.45, 32, 20]} /></mesh>{[-1, 1].map(a => [-1, 1].map(b => <B key={a + ':' + b} p={[a * w * 0.3, h * 0.25, b * w * 0.3]} s={[0.5, h * 0.5, 0.5]} m={M.steel} />))}</>
    case 'silo': return <><C p={[0, h * 0.6, 0]} r={w * 0.45} h={h * 0.7} m={M.vessel} /><mesh position={[0, h * 0.18, 0]} material={M.vessel}><coneGeometry args={[w * 0.45, h * 0.15, 24]} /></mesh>{[-1, 1].map(a => <B key={a} p={[a * w * 0.4, h * 0.13, 0]} s={[0.4, h * 0.26, 0.4]} m={M.steel} />)}</>
    case 'flare': return <><C p={[0, h / 2, 0]} r={0.7} h={h} m={M.steel} /><mesh position={[0, h + 3, 0]} material={M.flame}><coneGeometry args={[1.6, 6, 12]} /></mesh>{[0, 2.1, 4.2].map(a => <B key={a} p={[Math.cos(a) * 5, h * 0.45, Math.sin(a) * 5]} s={[0.15, h * 0.9, 0.15]} m={M.dark} />)}</>
    case 'bldg': return <><B p={[0, h / 2, 0]} s={[w, h, d]} m={M.wall} /><B p={[0, h + 0.15, 0]} s={[w + 0.6, 0.3, d + 0.6]} m={M.roof} /></>
    case 'shelter': return <><B p={[0, h, 0]} s={[w, 0.25, d]} m={M.roof} />{[-1, 1].map(a => [-1, 1].map(b => <B key={a + ':' + b} p={[a * w * 0.45, h / 2, b * d * 0.45]} s={[0.25, h, 0.25]} m={M.steel} />))}<B p={[0, 1.2, 0]} s={[w * 0.5, 2.4, 1]} m={M.dark} /></>
    case 'wellhead': return <><B p={[0, 0.1, 0]} s={[w, 0.2, d]} m={M.conc} /><C p={[0, 1.8, 0]} r={0.35} h={3.6} m={M.dark} />{[1.2, 2.4].map(y => <C key={y} p={[0, y, 0]} r={0.45} h={0.35} m={M.red} />)}<C p={[0.9, 2, 0]} r={0.2} h={1.8} m={M.dark} rot={[0, 0, Math.PI / 2]} /></>
    case 'pumpjack': return <><B p={[0, 0.3, 0]} s={[w, 0.6, d * 0.6]} m={M.conc} /><B p={[0, 3, 0]} s={[0.4, 5, 0.4]} m={M.steel} /><B p={[0, 5.5, 0]} s={[w * 0.85, 0.5, 0.5]} m={M.dark} /><B p={[w * 0.3, 1.2, 0]} s={[1.6, 1.4, 1]} m={M.blue} /></>
    case 'manifold': case 'meter': case 'pig': case 'valve': return <><B p={[0, 0.2, 0]} s={[w, 0.4, d]} m={M.conc} />{[-0.3, -0.1, 0.1, 0.3].map(f => <C key={f} p={[0, 1.2, d * f]} r={0.3} h={w * 0.9} m={M.steel} rot={[0, 0, Math.PI / 2]} />)}{[-0.25, 0.25].map(f => <B key={f} p={[w * f, 1.9, 0]} s={[0.6, 0.9, 0.6]} m={M.red} />)}{i.skid.shape === 'meter' && <B p={[0, h, 0]} s={[w, 0.2, d]} m={M.roof} />}</>
    case 'loading': return <><B p={[0, h, 0]} s={[w, 0.4, d]} m={M.roof} />{[-0.45, 0, 0.45].map(f => <B key={f} p={[w * f, h / 2, 0]} s={[0.4, h, 0.4]} m={M.steel} />)}{[-0.3, 0, 0.3].map(f => <C key={f} p={[w * f, 1.6, d * 0.25]} r={1.2} h={7} m={M.vessel} rot={[Math.PI / 2, 0, 0]} />)}</>
    case 'jetty': return <><B p={[0, 1, 0]} s={[w, 2, d]} m={M.conc} />{[-0.3, 0, 0.3].map(f => <group key={f} position={[w * f, 2, -d * 0.3]}><B p={[0, 3, 0]} s={[0.5, 6, 0.5]} m={M.steel} /><B p={[0, 6, 2]} s={[0.4, 0.4, 4]} m={M.yellow} /></group>)}</>
    case 'cooltower': return <><B p={[0, h / 2, 0]} s={[w, h, d]} m={M.conc} />{[-0.3, 0, 0.3].map(f => <C key={f} p={[w * f, h + 1, 0]} r={3} h={2} m={M.steel} />)}</>
    case 'gt': return <><B p={[0, h / 2, 0]} s={[w, h, d]} m={M.blue} /><B p={[w * 0.35, h + 2, 0]} s={[3, 4, 3]} m={M.steel} /></>
    case 'coldbox': return <><B p={[0, h / 2, 0]} s={[w * 0.7, h, d * 0.7]} m={M.blue} />{[0.3, 0.6, 0.9].map(f => <B key={f} p={[0, h * f, d * 0.4]} s={[w, 0.3, 1.5]} m={M.yellow} />)}</>
    default: return <><B p={[0, 0.2, 0]} s={[w, 0.4, d]} m={M.conc} /><B p={[-w * 0.2, 1.5, 0]} s={[w * 0.35, 2.2, d * 0.5]} m={M.vessel} /><C p={[w * 0.25, 1.3, 0]} r={0.8} h={1.6} m={M.blue} /></>
  }
}

/* ---------- electrical markers: one instanced mesh per item type ---------- */
const MARK: It[] = ['lcs', 'esd', 'cs', 'jb', 'ijb', 'db', 'sock', 'htp', 'light', 'flood', 'emlt', 'fgd', 'beacon', 'mcc', 'swg', 'vsd', 'ups', 'ldb']
const INDOOR: It[] = ['mcc', 'swg', 'vsd', 'ups', 'ldb']
const MSIZE: Partial<Record<It, [number, number, number, number]>> = { // w, h, d, mount height
  lcs: [0.5, 0.7, 0.3, 1.3], esd: [0.4, 0.4, 0.3, 1.3], cs: [0.9, 1, 0.4, 1.3], jb: [0.6, 0.5, 0.3, 1], ijb: [0.6, 0.5, 0.3, 1], db: [1, 1.6, 0.4, 0.9], sock: [0.4, 0.5, 0.3, 1.1],
  htp: [1, 1.4, 0.4, 0.9], light: [0.8, 0.3, 0.4, 4], flood: [0.9, 0.6, 0.4, 8], emlt: [0.7, 0.3, 0.3, 3], fgd: [0.3, 0.3, 0.3, 2.5], beacon: [0.3, 0.5, 0.3, 3.5],
  mcc: [6, 2.2, 0.8, 0], swg: [5, 2.2, 1, 0], vsd: [2, 2.2, 0.8, 0], ups: [1.6, 2, 0.8, 0], ldb: [0.8, 1.4, 0.3, 0.6],
}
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
    const mat = new THREE.MeshStandardMaterial({ color: ITEMS[k].c, roughness: 0.5, metalness: 0.2 })
    const im = new THREE.InstancedMesh(geo, mat, e.m.length)
    e.m.forEach((m, j) => im.setMatrixAt(j, m)); im.instanceMatrix.needsUpdate = true; im.frustumCulled = false
    // posts for pole-mounted items
    let post: THREE.InstancedMesh | null = null
    const mh = MSIZE[k]![3]
    if (mh > 0.5) {
      post = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, mh, 0.12), M.steel, e.m.length)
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
      x.mat.color.set(hi.size && !on ? '#b8bec4' : ITEMS[x.k].c)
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

/* ---------- a facility in 3D ---------- */
function FacilityScene({ f, L, marks, skid, hi, zones, onSkid, lang }: { f: Facility; L: Layout; marks: Marks; skid: string | null; hi: Set<It>; zones: boolean; onSkid: (id: string) => void; lang: 'en' | 'ar' }) {
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const [r0, r1] = L.rackX
  return <group>
    {/* site pads: process (gravel) and safe area (paved) */}
    {L.proc && <mesh rotation-x={-Math.PI / 2} position={[(L.proc.min.x + L.proc.max.x) / 2, 0.02, (L.proc.min.z + L.proc.max.z) / 2]}><planeGeometry args={[L.proc.max.x - L.proc.min.x + 24, L.proc.max.z - L.proc.min.z + 24]} /><meshStandardMaterial color="#d8d0bd" roughness={1} /></mesh>}
    {L.safe && <mesh rotation-x={-Math.PI / 2} position={[(L.safe.min.x + L.safe.max.x) / 2, 0.03, (L.safe.min.z + L.safe.max.z) / 2]}><planeGeometry args={[L.safe.max.x - L.safe.min.x + 14, L.safe.max.z - L.safe.min.z + 14]} /><meshStandardMaterial color="#c8d8c4" roughness={1} /></mesh>}
    {/* main pipe rack with cable ladder on the top tier, from the substation to the far end */}
    <group>
      {Array.from({ length: Math.ceil((r1 - (L.safe ? L.safe.max.x : r0) + 6) / 6) + 1 }, (_, n) => (L.safe ? L.safe.max.x : r0) - 2 + n * 6).filter(x => x <= r1 + 2).map(x => <group key={x} position={[x, 0, 0]}><B p={[0, 3.5, -2.5]} s={[0.35, 7, 0.35]} m={M.steel} /><B p={[0, 3.5, 2.5]} s={[0.35, 7, 0.35]} m={M.steel} /><B p={[0, 4.5, 0]} s={[0.3, 0.3, 5.4]} m={M.steel} /><B p={[0, 6.8, 0]} s={[0.3, 0.3, 5.4]} m={M.steel} /></group>)}
      <C p={[(r1 + (L.safe ? L.safe.max.x : r0)) / 2, 4.9, -1.2]} r={0.3} h={r1 - (L.safe ? L.safe.max.x : r0) + 4} m={M.vessel} rot={[0, 0, Math.PI / 2]} />
      <C p={[(r1 + (L.safe ? L.safe.max.x : r0)) / 2, 4.9, 0.4]} r={0.22} h={r1 - (L.safe ? L.safe.max.x : r0) + 4} m={M.dark} rot={[0, 0, Math.PI / 2]} />
      <mesh position={[(r1 + (L.safe ? L.safe.max.x : r0)) / 2, 7.05, 0]} userData={{ it: 'tray' }}><boxGeometry args={[r1 - (L.safe ? L.safe.max.x : r0) + 4, 0.15, 0.9]} /><meshStandardMaterial color={hi.has('tray') ? '#ff8a3d' : '#b6bcc2'} emissive={hi.has('tray') ? '#7a3d00' : '#000'} metalness={0.6} roughness={0.4} /></mesh>
      {L.insts.filter(i => i.skid.zone !== 'safe').map(i => <mesh key={i.skid.id + i.k} position={[i.x, 6.9, i.z / 2]}><boxGeometry args={[0.6, 0.1, Math.abs(i.z) - 1]} /><meshStandardMaterial color={hi.has('tray') ? '#ff8a3d' : '#b6bcc2'} metalness={0.6} roughness={0.4} /></mesh>)}
    </group>
    {L.insts.map(i => {
      const on = skid === i.skid.id
      return <group key={i.skid.id + ':' + i.k} position={[i.x, 0, i.z]} onClick={e => { if (e.delta > 6) return; e.stopPropagation(); onSkid(i.skid.id) }}>
        <ShapeMesh i={i} />
        {(i.skid.loc === 'in' && i.skid.shape !== 'bldg') && <><B p={[0, i.h / 2 + 1, 0]} s={[i.w + 2, i.h + 2, i.d + 2]} m={M.wall} /><B p={[0, i.h + 2.1, 0]} s={[i.w + 2.6, 0.3, i.d + 2.6]} m={M.roof} /></>}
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

/* ---------- the value chain map ---------- */
const PX = 100, PZ = 100
function ChainScene({ onFac, lang, hi }: { onFac: (id: string) => void; lang: 'en' | 'ar'; hi: Set<It> }) {
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const links = FACILITIES.flatMap(f => f.feeds.filter(id => FAC[id]).map(id => [f, FAC[id]] as const))
  return <group>
    {links.map(([a, b]) => {
      const p = new THREE.Vector3(a.pos[0] * PX, 1.2, a.pos[1] * PZ), q = new THREE.Vector3(b.pos[0] * PX, 1.2, b.pos[1] * PZ)
      const mid = p.clone().add(q).multiplyScalar(0.5), len = p.distanceTo(q)
      const rot = new THREE.Euler(0, -Math.atan2(q.z - p.z, q.x - p.x), Math.PI / 2)
      return <mesh key={a.id + b.id} position={mid} rotation={rot}><cylinderGeometry args={[1.1, 1.1, len, 10]} /><meshStandardMaterial color={SEG[a.seg].c} metalness={0.4} roughness={0.5} /></mesh>
    })}
    {FACILITIES.map(f => {
      const tot = facTotals(f), n = [...hi].reduce((a, k) => a + (tot[k] ?? 0), 0)
      return <group key={f.id} position={[f.pos[0] * PX, 0, f.pos[1] * PZ]} onClick={e => { if (e.delta > 6) return; e.stopPropagation(); onFac(f.id) }}>
        <mesh position={[0, 0.5, 0]}><boxGeometry args={[60, 1, 44]} /><meshStandardMaterial color={f.color} roughness={0.9} /></mesh>
        {f.skids.filter(s => s.zone !== 'safe').slice(0, 4).map((s, k) => { const [w, d, h] = DIM[s.shape]; const sc = Math.min(1, 16 / Math.max(w, d), 22 / h); return <group key={s.id} position={[-18 + k * 12, 1, k % 2 ? 8 : -8]} scale={sc}><ShapeMesh i={{ skid: s, k: 0, x: 0, z: 0, w, d, h, rot: 0 }} /></group> })}
        <Html position={[0, 26, 0]} center zIndexRange={[10, 0]}><button className="fx-fac" data-dc={1 + FACILITIES.indexOf(f)} style={{ borderColor: f.color }} onPointerDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); onFac(f.id) }}><b className="lfull">{T(f.n)}</b><b className="lshort">{T(f.n).replace(/\s*\(.*\)\s*$/, '')}</b><small>{T(SEG[f.seg].n)}{hi.size > 0 && n > 0 && <> · <em>{n}</em></>}</small></button></Html>
      </group>
    })}
  </group>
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
    const dist = r / Math.sin(cam.fov * Math.PI / 360) / Math.min(1, size.width / size.height * 1.05) * (chain ? 0.8 : tall ? 0.55 : size.width < 700 ? 0.68 : 0.8)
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
  en: { chain: 'Value chain', zones: 'Hazardous zones', showAll: 'Show all', back: 'Back', tap: 'Tap a facility to go inside.', tapIn: 'Tap any skid or building. Zoom in for more labels.', area: 'Hazardous areas', env: 'Environment', skids: 'What is inside', items: 'Electrical items (typical, whole facility)', opp: 'Opportunities', feeds: 'Sends product to', from: 'Receives from', where: 'Where', zone: 'Classification', needs: 'Each one typically needs', ours: 'Academy product', learn: 'Learn this product', ask: 'Ask the teacher about this', save: 'Save to My Maps', saved: 'Saved to My Maps', lecture: 'Start the full lecture', facLecture: 'Lecture on this facility', ph: 'Ask about any facility, skid or electrical item…', repr: 'Representative engineering model: layouts, sizes and quantities are typical, for teaching. A real project follows its own plot plan, area classification drawings and datasheets.', count: 'typical in this facility', shown: 'shown in 3D', segs: 'The chain', x: 'Remember', remark: 'Typical quantities' },
  ar: { chain: 'سلسلة القيمة', zones: 'المناطق الخطرة', showAll: 'أظهر كل', back: 'رجوع', tap: 'انقر منشأة لتدخلها.', tapIn: 'انقر أي وحدة أو مبنى. قرّب لترى عناوين أكثر.', area: 'المناطق الخطرة', env: 'البيئة', skids: 'ما بداخلها', items: 'المعدات الكهربائية (نموذجية، المنشأة كاملة)', opp: 'الفرص', feeds: 'ترسل المنتج إلى', from: 'تستقبل من', where: 'الموقع', zone: 'التصنيف', needs: 'تحتاج كل واحدة عادة', ours: 'منتج الأكاديمية', learn: 'تعلّم هذا المنتج', ask: 'اسأل المعلم عن هذا', save: 'احفظ في خرائطي', saved: 'حُفظت في خرائطي', lecture: 'ابدأ المحاضرة كاملة', facLecture: 'محاضرة هذه المنشأة', ph: 'اسأل عن أي منشأة أو وحدة أو معدة كهربائية…', repr: 'نموذج هندسي تمثيلي: التخطيط والمقاسات والكميات نموذجية للتعليم. المشروع الحقيقي يتبع مخطط الموقع ورسومات تصنيف المناطق وصحائف البيانات الخاصة به.', count: 'نموذجيًا في المنشأة', shown: 'معروضة ثلاثيًا', segs: 'السلسلة', x: 'تذكّر', remark: 'كميات نموذجية' },
}
const CHIP_ITEMS: It[] = ['lcs', 'esd', 'cs', 'jb', 'ijb', 'db', 'sock', 'htp', 'light', 'flood', 'tray', 'mcc']

export function facilityMap(f: Facility, lang: 'en' | 'ar'): MapNode {
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0]), tot = facTotals(f)
  return { id: 'r', t: T(f.n), icon: f.skids[0]?.shape, link: '#og/facilities', d: T(f.d[0]).slice(0, 220), kids: [
    { id: 'a', t: lang === 'ar' ? 'ما بداخلها' : 'Inside', icon: 'skid', kids: f.skids.map(s => ({ id: s.id, t: T(s.n), icon: s.shape, d: `${T(LOC_TX[s.loc])} · ${s.zone === 'safe' ? T(ZONE_TX.safe) : 'Zone ' + s.zone}` })) },
    { id: 'b', t: lang === 'ar' ? 'المناطق الخطرة' : 'Hazardous areas', icon: 'zone', d: T(f.area).slice(0, 260) },
    { id: 'c', t: lang === 'ar' ? 'المعدات الكهربائية' : 'Electrical items', icon: 'lcs', kids: IT_ORDER.filter(k => tot[k] && ITEMS[k].ours).map(k => ({ id: k, t: `${tot[k]} × ${T(ITEMS[k].n)}`, icon: k, d: ITEMS[k].ex })) },
    { id: 'd', t: lang === 'ar' ? 'الفرص' : 'Opportunities', icon: 'market', kids: f.opp.map((o, i) => ({ id: 'o' + i, t: T(o).split(/[:.]/)[0].slice(0, 60), d: T(o) })) },
  ] }
}

export default function FacilityExplorer() {
  const { lang } = useLang()
  const t = TT[lang], T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const theme = useTheme()
  // an RFQ or a map node can open the explorer on a place: #og/facilities?f=gosp&s=tsub&i=lcs,light&z=1
  const q0 = useMemo(hashQuery, [])
  const f0 = q0.get('f'), s0 = q0.get('s')
  const [fac, setFac] = useState<string | null>(f0 && FAC[f0] ? f0 : null)
  const [skid, setSkid] = useState<string | null>(f0 && FAC[f0]?.skids.some(x => x.id === s0) ? s0 : null)
  const [hi, setHi] = useState<Set<It>>(() => new Set((q0.get('i') ?? '').split(',').filter((x): x is It => x in ITEMS)))
  const [zones, setZones] = useState(q0.get('z') === '1')
  const [subtitle, setSubtitle] = useState('')
  const [saved, setSaved] = useState('')
  const [barHost, setBarHost] = useState<HTMLDivElement | null>(null)
  const f = fac ? FAC[fac] : null
  const L = useMemo(() => (f ? layout(f) : null), [f])
  const marks = useMemo(() => (L ? buildMarks(L) : new Map() as Marks), [L])
  const s = f && skid ? f.skids.find(x => x.id === skid) ?? null : null
  const chainBox = useMemo(() => { const b = new THREE.Box3(); FACILITIES.forEach(x => b.expandByPoint(new THREE.Vector3(x.pos[0] * PX, 0, x.pos[1] * PZ))); return b.expandByScalar(40) }, [])
  const camBox = useMemo(() => {
    if (!f || !L) return chainBox
    if (s) { const b = new THREE.Box3(); L.insts.filter(i => i.skid.id === s.id).forEach(i => b.expandByPoint(new THREE.Vector3(i.x - i.w / 2 - 4, 0, i.z - i.d / 2 - 4)).expandByPoint(new THREE.Vector3(i.x + i.w / 2 + 4, i.h, i.z + i.d / 2 + 4))); return b }
    return L.box.clone().expandByScalar(6)
  }, [f, L, s, chainBox])
  const go = (id: string | null) => { setFac(id); setSkid(null); setSaved('') }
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
          <Canvas camera={{ fov: 40, position: [400, 300, 500] }} dpr={[1, 1.75]} gl={{ antialias: true }} onPointerMissed={() => setSkid(null)}>
            <color attach="background" args={[theme === 'light' ? '#e8eef2' : '#1d2227']} />
            <hemisphereLight args={['#ffffff', '#8b8070', 0.9]} />
            <directionalLight position={[200, 300, 120]} intensity={1.4} />
            <mesh rotation-x={-Math.PI / 2} position={[f ? 0 : 450, -0.05, 0]}><planeGeometry args={[4000, 4000]} /><meshStandardMaterial color={theme === 'light' ? '#e6dcc6' : '#2a2e33'} roughness={1} /></mesh>
            {f && L ? <FacilityScene f={f} L={L} marks={marks} skid={skid} hi={hi} zones={zones} onSkid={id => setSkid(x => (x === id ? null : id))} lang={lang} /> : <ChainScene onFac={go} lang={lang} hi={hi} />}
            <OrbitControls makeDefault enableDamping maxPolarAngle={Math.PI * 0.48} />
            <Cam box={camBox} chain={!f} k={(fac ?? 'chain') + ':' + (skid ?? '')} />
            <Declutter />
          </Canvas>
          <nav className="crumbs" aria-label="breadcrumb">
            <button className={!f ? 'on' : ''} onClick={() => go(null)}>{t.chain}</button>
            {f && <><span>›</span><button className={!s ? 'on' : ''} onClick={() => setSkid(null)}>{T(f.n)}</button></>}
            {s && <><span>›</span><button className="on">{T(s.n)}</button></>}
          </nav>
          {subtitle ? <div className="subtitle">{subtitle}</div> : (!s && <div className="tx-hint">{f ? t.tapIn : t.tap}</div>)}
        </div>
        <div className="vtools">
          <button onClick={() => (s ? setSkid(null) : go(null))} disabled={!f}>{lang === 'ar' ? '→' : '←'} {t.back}</button>
          <button className={zones ? 'on' : ''} aria-pressed={zones} onClick={() => setZones(z => !z)}><Icon k="zone" size={18} /> {t.zones}</button>
          {hi.size > 0 && <button onClick={() => setHi(new Set())}>⟲</button>}
        </div>
        <div className="vtools layers tp-chips" role="group" aria-label={t.showAll}>
          <span className="tp-lab">{t.showAll}:</span>
          {CHIP_ITEMS.map(k => <button key={k} className={hi.has(k) ? 'on' : ''} aria-pressed={hi.has(k)} style={{ ['--gc' as string]: ITEMS[k].c }} onClick={() => toggle(k)}><Icon k={k} size={18} />{T(ITEMS[k].n).split(' (')[0]}{tot?.[k] ? ` ${tot[k]}` : ''}</button>)}
        </div>
        <p className="note fx-repr">{t.repr}</p>
        <div className="tbar" ref={setBarHost} />
      </div>
    </div>
    <aside className="tx-side">
      <div className="dcard" aria-live="polite">
        {!f && <>
          <h3>{t.segs}</h3>
          {(['up', 'mid', 'down', 'util'] as const).map(sg => <div key={sg} className="fx-seg"><h4 style={{ color: SEG[sg].c }}>{T(SEG[sg].n)}</h4><p className="note">{T(SEG[sg].d)}</p>
            <div className="kids">{FACILITIES.filter(x => x.seg === sg).map(x => <button key={x.id} onClick={() => go(x.id)}><Icon k={x.skids[0]?.shape} size={18} /> {T(x.n)}</button>)}</div></div>)}
        </>}
        {f && !s && tot && <>
          <h3>{T(f.n)}</h3>
          <p className="note">{T(SEG[f.seg].n)} · {f.gas !== '—' ? `${f.gas} ${f.t}` : T(ZONE_TX.safe)}</p>
          {f.d.slice(0, 2).map((p, i) => <p key={i}>{T(p)}</p>)}
          {f.feeds.length > 0 && <p><b>{t.feeds}:</b> {f.feeds.map(id => <button key={id} className="linkish" onClick={() => go(id)}>{T(FAC[id].n)}</button>)}</p>}
          {FACILITIES.some(x => x.feeds.includes(f.id)) && <p><b>{t.from}:</b> {FACILITIES.filter(x => x.feeds.includes(f.id)).map(x => <button key={x.id} className="linkish" onClick={() => go(x.id)}>{T(x.n)}</button>)}</p>}
          <h4>{t.skids}</h4>
          <div className="kids">{f.skids.map(x => <button key={x.id} onClick={() => setSkid(x.id)}><Icon k={x.shape} size={18} /> {T(x.n)}{skidCount(x) > 1 ? ` ×${skidCount(x)}` : ''}</button>)}</div>
          <h4>{t.area}</h4><p>{T(f.area)}</p>
          <h4>{t.env}</h4><p>{T(f.env)}</p>
          <h4>{t.items}</h4>
          <ul className="fx-items">{IT_ORDER.filter(k => tot[k]).map(k => <li key={k}><button className={hi.has(k) ? 'on' : ''} onClick={() => toggle(k)}><Icon k={k} size={22} /><b>{tot[k]}</b><span>{T(ITEMS[k].n)}</span></button></li>)}</ul>
          <h4>{t.opp}</h4><ul className="rules">{f.opp.map((o, i) => <li key={i}>{T(o)}</li>)}</ul>
          <div className="row"><button onClick={save}>{saved ? '✓ ' + t.saved : t.save}</button><button className="primary" onClick={() => ask(lang === 'ar' ? `ما فرص المعدات الكهربائية في ${T(f.n)}، ولماذا؟` : `What are the electrical product opportunities in the ${T(f.n)}, and why?`)}>{t.ask}</button></div>
        </>}
        {f && s && <>
          <h3><Icon k={s.shape} size={26} /> {T(s.n)}</h3>
          <p>{T(s.d)}</p>
          <table className="facts"><tbody>
            <tr><th>{t.where}</th><td>{T(LOC_TX[s.loc])}</td></tr>
            <tr><th>{t.zone}</th><td>{T(ZONE_TX[s.zone])}{s.zone !== 'safe' ? ` · ${s.gas ?? f.gas} ${s.t ?? f.t}` : ''}</td></tr>
            <tr><th>{lang === 'ar' ? 'العدد' : 'How many'}</th><td>{skidCount(s)} {t.count}</td></tr>
          </tbody></table>
          {s.x && <p className="tp-count"><b>{t.x}:</b> {T(s.x)}</p>}
          <h4>{t.needs}</h4>
          <ul className="fx-items">{IT_ORDER.filter(k => s.items[k]).map(k => <li key={k}><button className={hi.has(k) ? 'on' : ''} onClick={() => toggle(k)}><Icon k={k} size={22} /><b>{s.items[k]}</b><span>{itemName(k, lang, s.zone === 'safe')}<small>{ITEMS[k].ex}</small></span></button>{prodLink(k) && <a className="fx-go" href={prodLink(k)!}>{t.learn} →</a>}</li>)}</ul>
          <p className="note">{t.remark}: {lang === 'ar' ? 'للتعليم؛ مخططات المشروع وصحائف بياناته هي المرجع.' : 'for teaching; the project\'s drawings and datasheets decide.'}</p>
          <div className="row"><button onClick={() => setSkid(null)}>{lang === 'ar' ? '→' : '←'} {t.back}</button><button className="primary" onClick={() => ask(lang === 'ar' ? `اشرح ${T(s.n)} في ${T(f.n)}: ما وظيفتها، وأين المناطق الخطرة حولها، وما المعدات الكهربائية التي تحتاجها ولماذا؟` : `Explain the ${T(s.n)} in the ${T(f.n)}: what it does, where the hazardous zones are around it, and which electrical items it needs and why.`)}>{t.ask}</button></div>
        </>}
      </div>
      <Teacher ctxKey="facilities" resetKey={fac ?? 'chain'} handoffProduct="fac" barHost={barHost} lecture={lecture} clean={cleanFac} onView={applyView} onSubtitle={setSubtitle}
        lectureLabel={f ? t.facLecture : t.lecture} askPh={t.ph}
        turns={(q, step, web, history, extra) => facTurns({ lang, q, step, web, history, extra, view })}
        suggest={lang === 'ar'
          ? ['ما الفرق بين معمل فصل الغاز ومعمل معالجة الغاز؟', 'لماذا تحتاج المصفاة معدات IIC؟', 'أين أجد أكبر عدد من محطات التحكم المحلية في مزرعة الخزانات؟', 'ما المعدات الكهربائية في محطة الضغط؟']
          : ['What is the difference between a GOSP and a gas plant?', 'Why does a refinery need IIC equipment?', 'Where are most of the LCS in a tank farm?', 'Which electrical items does a compressor station need?']} />
    </aside>
  </div>
}
