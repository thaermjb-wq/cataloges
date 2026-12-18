import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { OrbitControls as OrbitImpl } from 'three-stdlib'
import { quoteTray, type TraySpec } from '../content/quoteCatalog'
import { MTL_NAME, type Mtl } from '../lib/trayMaterial'
import { buildSite, LARGE_SAMPLE, SAMPLE, type Project, type TraySys } from '../lib/trayLayout'
import TrayPartDrawing from './TrayPartDrawing'
import { IDENTS, KMATS, type Ident, type ItemDef, type Kind, type Mat, type Piece, type Tx } from '../lib/trayKit'
import { lookup } from '../lib/blineLookup'
import { projCounts, projLecture, projTurns, KIND_NAMES } from '../lib/trayPrompt'
import { useLang } from '../i18n'
import { useTheme } from '../lib/theme'
import { setHandoff, takeTrayHandoff, TRAY_EVENT } from '../lib/handoff'
import type { AnyView } from '../lib/teacher'
import Teacher from './Teacher'

const MM = 0.001
const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- what is selected ---------- */
export type Sel = { t: 'none' } | { t: 'pn'; pn: string } | { t: 'id'; id: Exclude<Ident, 'item'> } | { t: 'kinds'; kinds: Kind[]; n: Tx }
export const NONE: Sel = { t: 'none' }
export const matches = (s: Sel, d: ItemDef, p: Piece) =>
  s.t === 'pn' ? d.pn === s.pn : s.t === 'id' ? p.ident === s.id : s.t === 'kinds' ? s.kinds.includes(d.kind) : false
const selKey = (s: Sel) => (s.t === 'pn' ? 'pn:' + s.pn : s.t === 'id' ? 'id:' + s.id : s.t === 'kinds' ? 'kind:' + s.kinds.join(',') : '')

type Chip = { n: Tx; sel: Sel; c: string }
const CHIPS: Chip[] = [
  { n: ['Ladders', 'السلالم'], sel: { t: 'kinds', kinds: ['str'], n: ['All straight sections', 'كل المقاطع المستقيمة'] }, c: '#2b6cb0' },
  { n: ['Fittings', 'القطع الخاصة'], sel: { t: 'kinds', kinds: ['fit'], n: ['All fittings', 'كل القطع الخاصة'] }, c: '#6b46c1' },
  { n: ['Splice plates', 'ألواح الوصل'], sel: { t: 'kinds', kinds: ['spl', 'exp'], n: ['All splice plates', 'كل ألواح الوصل'] }, c: '#c05621' },
  { n: ['Bolts', 'المسامير'], sel: { t: 'id', id: 'rncb' }, c: '#9c4221' },
  { n: ['Nuts', 'الصواميل'], sel: { t: 'id', id: 'sfhn' }, c: '#9c4221' },
  { n: ['Expansion joints', 'وصلات التمدد'], sel: { t: 'kinds', kinds: ['exp', 'jmp'], n: ['Expansion splices and jumpers', 'وصلات التمدد ووصلات الربط'] }, c: '#dd6b20' },
  { n: ['Hold-downs and guides', 'مشابك التثبيت والأدلة'], sel: { t: 'kinds', kinds: ['hd', 'gd'], n: ['Hold-down clamps and guides', 'مشابك التثبيت والأدلة'] }, c: '#b7791f' },
  { n: ['Trapezes', 'الترابيز'], sel: { t: 'kinds', kinds: ['trap'], n: ['Trapeze support kits', 'أطقم الترابيز'] }, c: '#b7791f' },
  { n: ['Rods', 'القضبان'], sel: { t: 'kinds', kinds: ['rod'], n: ['Hanger rods and beam clamps', 'قضبان التعليق ومشابكها'] }, c: '#975a16' },
  { n: ['Vertical supports', 'الدعامات الرأسية'], sel: { t: 'kinds', kinds: ['post'], n: ['Vertical run supports', 'دعامات المسارات الرأسية'] }, c: '#975a16' },
  { n: ['Covers', 'الأغطية'], sel: { t: 'kinds', kinds: ['cov', 'fcov', 'cclamp'], n: ['Covers and cover clamps', 'الأغطية ومشابكها'] }, c: '#718096' },
  { n: ['Earthing', 'التأريض'], sel: { t: 'kinds', kinds: ['gclamp', 'cond', 'jmp'], n: ['Earthing and bonding', 'التأريض والربط'] }, c: '#2f855a' },
  { n: ['Drop-outs', 'مخارج الكابلات'], sel: { t: 'kinds', kinds: ['drop'], n: ['Cable drop-outs', 'مخارج الكابلات'] }, c: '#2c7a7b' },
  { n: ['Racks and steel', 'الحوامل والحديد'], sel: { t: 'kinds', kinds: ['rack'], n: ['Pipe rack and overhead steel', 'حامل الأنابيب والحديد العلوي'] }, c: '#4a5568' },
]
// Kinds you can hide to see what is under them
const HIDE: { k: Kind[]; n: Tx }[] = [{ k: ['cov', 'fcov', 'cclamp'], n: ['Covers', 'الأغطية'] }, { k: ['rack'], n: ['Rack steel', 'حديد الحامل'] }, { k: ['equip'], n: ['Equipment', 'المعدات'] }]

/* ---------- meshes: one instanced mesh per piece of each catalog item ---------- */
type Entry = { def: ItemDef; piece: Piece; base: THREE.InstancedMesh; hi: THREE.InstancedMesh; idxs: number[] }
export type Built = { root: THREE.Group; entries: Entry[]; mats: Record<Mat, THREE.MeshStandardMaterial>; hiMat: THREE.MeshStandardMaterial; boxes: Map<string, THREE.Box3> }
export function buildScene(p: Project): Built {
  const mats = Object.fromEntries(Object.entries(KMATS).map(([k, m]) => [k, new THREE.MeshStandardMaterial({ color: m.c, metalness: m.m, roughness: m.r, side: THREE.DoubleSide })])) as Record<Mat, THREE.MeshStandardMaterial>
  const hiMat = new THREE.MeshStandardMaterial({ color: '#f0a020', emissive: '#7a3d00', emissiveIntensity: 0.55, metalness: 0.35, roughness: 0.45, side: THREE.DoubleSide })
  const root = new THREE.Group(), entries: Entry[] = [], boxes = new Map<string, THREE.Box3>()
  const by = new Map<string, number[]>()
  p.insts.forEach((i, k) => { const a = by.get(i.item) ?? []; a.push(k); by.set(i.item, a) })
  for (const [key, idxs] of by) {
    const def = p.items.get(key)!
    const box = new THREE.Box3()
    for (const piece of def.pieces) {
      const pos = piece.geo.getAttribute('position')
      if (!pos || !pos.count) continue
      piece.geo.computeBoundingBox(); box.union(piece.geo.boundingBox!)
      const base = new THREE.InstancedMesh(piece.geo, mats[piece.mat], idxs.length)
      idxs.forEach((ix, j) => base.setMatrixAt(j, p.insts[ix].m))
      base.instanceMatrix.needsUpdate = true
      base.frustumCulled = false
      const hi = new THREE.InstancedMesh(piece.geo, hiMat, idxs.length)
      hi.instanceMatrix = base.instanceMatrix
      hi.frustumCulled = false; hi.visible = false
      base.userData = hi.userData = { key, piece: piece.id }
      root.add(base, hi)
      entries.push({ def, piece, base, hi, idxs })
    }
    boxes.set(key, box)
  }
  return { root, entries, mats, hiMat, boxes }
}
export const instBox = (b: Built, p: Project, ix: number) => (b.boxes.get(p.insts[ix].item) ?? new THREE.Box3()).clone().applyMatrix4(p.insts[ix].m)

/* ---------- the scene ---------- */
export type ViewSt = { sel: Sel; drill: number | null; cur: number | null; isolate: boolean; hide: Set<Kind> }
export function Scene({ proj, built, vs, onPick, onDrillPick, dpiece, labels, lang, onSys }: {
  onSys: (i: number) => void; proj: Project; built: Built; vs: ViewSt; onPick: (key: string, piece: string, ix: number) => void; onDrillPick: (piece: string) => void; dpiece: string | null; labels: number[]; lang: 'en' | 'ar'
}) {
  const ex = useRef(0)
  const drillG = useRef<THREE.Group>(null)
  const active = vs.sel.t !== 'none' || vs.drill != null
  useEffect(() => {
    for (const m of Object.values(built.mats)) {
      const op = vs.drill != null ? 0.07 : active ? 0.13 : 1
      m.opacity = op; m.transparent = op < 1; m.depthWrite = op >= 1; m.needsUpdate = true
    }
    for (const e of built.entries) {
      const hidden = vs.hide.has(e.def.kind)
      const hit = vs.drill == null && matches(vs.sel, e.def, e.piece)
      e.hi.visible = hit && !hidden
      e.base.visible = !hidden && !hit && !(vs.isolate && active)
    }
  }, [built, vs, active])
  // the opened item: its pieces as separate meshes that come apart
  const drilled = useMemo(() => {
    if (vs.drill == null) return null
    const inst = proj.insts[vs.drill], def = proj.items.get(inst.item)!
    return { inst, def, meshes: def.pieces.filter(pc => pc.geo.getAttribute('position')?.count).map(pc => ({ pc, mat: new THREE.MeshStandardMaterial({ color: KMATS[pc.mat].c, metalness: KMATS[pc.mat].m, roughness: KMATS[pc.mat].r, side: THREE.DoubleSide }) })) }
  }, [vs.drill, proj])
  useEffect(() => () => drilled?.meshes.forEach(m => m.mat.dispose()), [drilled])
  useEffect(() => { ex.current = 0 }, [vs.drill])
  useFrame((_, dt) => {
    if (!drilled || !drillG.current) return
    ex.current += (1 - ex.current) * (RM ? 1 : 1 - Math.exp(-dt * 3))
    drillG.current.children.forEach((c, i) => { const e = drilled.meshes[i]?.pc.ex; if (e) c.position.set(e[0] * ex.current * 2.2, e[1] * ex.current * 2.2, e[2] * ex.current * 2.2) })
  })
  useEffect(() => {
    if (!drilled) return
    for (const m of drilled.meshes) { m.mat.emissive.setHex(dpiece && (m.pc.id === dpiece || (m.pc.ident !== 'item' && drilled.meshes.find(x => x.pc.id === dpiece)?.pc.ident === m.pc.ident)) ? 0x7a3d00 : 0) }
  }, [drilled, dpiece])
  const click = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return
    const hit = e.intersections.find(h => {
      for (let o: THREE.Object3D | null = h.object; o; o = o.parent) if (!o.visible) return false
      const m = (h.object as THREE.Mesh).material as THREE.MeshStandardMaterial
      return (h.object.userData?.key || h.object.userData?.dp) && (m.opacity > 0.2 || !active)
    }) ?? e.intersections.find(h => h.object.visible && h.object.userData?.key)
    if (!hit) return
    e.stopPropagation()
    if (hit.object.userData.dp) { onDrillPick(hit.object.userData.dp); return }
    const entry = built.entries.find(x => x.base === hit.object || x.hi === hit.object)
    if (!entry || hit.instanceId == null) return
    onPick(entry.def.key, entry.piece.id, entry.idxs[hit.instanceId])
  }
  // small parts (bolts, nuts, clamps) are invisible from afar: mark each one with a dot of fixed screen size
  const beacons = useMemo(() => {
    if (vs.sel.t === 'none' || vs.drill != null) return null
    const pts: number[] = [], v = new THREE.Vector3()
    for (const e of built.entries) {
      if (!matches(vs.sel, e.def, e.piece) || vs.hide.has(e.def.kind)) continue
      const bb = e.piece.geo.boundingBox!
      if (bb.getSize(v).length() > 450) continue
      const c = bb.getCenter(new THREE.Vector3())
      for (const ix of e.idxs) { if (pts.length > 90000) break; v.copy(c).applyMatrix4(proj.insts[ix].m); pts.push(v.x, v.y, v.z) }
    }
    if (!pts.length) return null
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return g
  }, [vs.sel, vs.drill, vs.hide, built, proj])
  useEffect(() => () => beacons?.dispose(), [beacons])
  const L = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  return <group scale={MM} onClick={click}>
    <primitive object={built.root} />
    {beacons && <points geometry={beacons} renderOrder={5}><pointsMaterial color="#ff6a13" size={7} sizeAttenuation={false} depthTest={false} transparent opacity={0.9} /></points>}
    {drilled && <group matrixAutoUpdate={false} matrix={drilled.inst.m}>
      <group ref={drillG}>{drilled.meshes.map(m => <mesh key={m.pc.id} geometry={m.pc.geo} material={m.mat} userData={{ dp: m.pc.id }} />)}</group>
      {drilled.meshes.map(m => { m.pc.geo.computeBoundingBox(); const c = m.pc.geo.boundingBox!.getCenter(new THREE.Vector3()); const e = m.pc.ex
        return <Html key={m.pc.id + 'l'} position={[c.x + e[0] * 2.2, c.y + e[1] * 2.2 + 30, c.z + e[2] * 2.2]} center zIndexRange={[20, 0]}>
          <button className={'lb tp-lb' + (dpiece === m.pc.id ? ' on' : '')} onClick={() => onDrillPick(m.pc.id)}>{L(m.pc.n)}{m.pc.q > 1 ? ` ×${m.pc.q}` : ''}</button></Html> })}
    </group>}
    {vs.drill == null && vs.sel.t === 'none' && (proj.systems?.length ?? 0) > 1 && proj.systems!.map((s, i) => <Html key={'sys' + i} position={[s.at.x, s.at.y + 2500, s.at.z]} center zIndexRange={[14, 0]}>
      <button className="lb tp-sys" onClick={() => onSys(i)}>{i + 1}. {L(s.n)}</button></Html>)}
    {vs.drill == null && labels.map((ix, k) => { const b = instBox(built, proj, ix); const c = b.getCenter(new THREE.Vector3()); c.y = b.max.y + 120
      return <Html key={ix} position={c.toArray()} center zIndexRange={[15, 0]}><span className={'tp-dot' + (ix === vs.cur ? ' on' : '')}>{k + 1}</span></Html> })}
  </group>
}

/* ---------- camera: overview, a selection, one item, or a walk along the route ---------- */
export type Goal = { box: THREE.Box3 | null; key: string; walk: boolean }
export function Cam({ proj, goal }: { proj: Project; goal: Goal }) {
  const { camera, size } = useThree()
  const controls = useThree(s => s.controls) as unknown as OrbitImpl | null
  const fly = useRef<{ t: THREE.Vector3; p: THREE.Vector3; t0: number } | null>(null)
  const first = useRef(true), walkS = useRef(0)
  useEffect(() => {
    if (!controls || goal.walk) return
    const box = goal.box && !goal.box.isEmpty() ? goal.box : proj.box.clone().expandByScalar(2000)
    const c = box.getCenter(new THREE.Vector3()).multiplyScalar(MM)
    const r = Math.max(box.getSize(new THREE.Vector3()).length() * MM / 2, 0.6)
    const cam = camera as THREE.PerspectiveCamera
    const dist = r / Math.sin(cam.fov * Math.PI / 360) / Math.min(1, size.width / size.height * 1.05) * (goal.box ? 0.95 : 0.5)
    const dir = first.current || !goal.box ? new THREE.Vector3(-0.55, 0.62, 1).normalize() : cam.position.clone().sub(controls.target).normalize()
    if (dir.y < 0.2) { dir.y = 0.3; dir.normalize() }
    cam.near = 0.05; cam.far = 2000; cam.updateProjectionMatrix()
    const p = c.clone().add(dir.multiplyScalar(dist))
    if (first.current) { controls.target.copy(c); cam.position.copy(p); controls.update(); first.current = false; fly.current = null }
    else fly.current = { t: c, p, t0: performance.now() }
  }, [goal.key, controls, proj]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { walkS.current = 0 }, [goal.walk])
  useEffect(() => {
    if (!controls) return
    const off = () => { fly.current = null }
    controls.addEventListener('start', off)
    return () => controls.removeEventListener('start', off)
  }, [controls])
  const path = useMemo(() => {
    const pts = proj.walk.map(p => p.clone().multiplyScalar(MM)), cum = [0]
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]))
    return { pts, cum, total: cum[cum.length - 1] ?? 0 }
  }, [proj])
  const at = (s: number) => {
    const { pts, cum } = path
    let i = cum.findIndex(c => c >= s); if (i < 1) i = 1
    const u = (s - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1])
    return pts[i - 1].clone().lerp(pts[i], Math.min(1, Math.max(0, u)))
  }
  useFrame((_, dt) => {
    if (!controls) return
    if (goal.walk && path.total > 1) {
      walkS.current = Math.min(path.total, walkS.current + dt * 2.2)
      const p = at(walkS.current), q = at(Math.min(path.total, walkS.current + 5))
      const side = q.clone().sub(p).cross(new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(2.2)
      camera.position.lerp(p.clone().add(side).add(new THREE.Vector3(0, 0.4, 0)), RM ? 1 : 1 - Math.exp(-dt * 2))
      controls.target.lerp(q.clone().add(new THREE.Vector3(0, -1.6, 0)), RM ? 1 : 1 - Math.exp(-dt * 2)); controls.update()
      return
    }
    const g = fly.current
    if (!g) return
    const k = RM ? 1 : 1 - Math.exp(-dt * 3)
    controls.target.lerp(g.t, k); camera.position.lerp(g.p, k); controls.update()
    if (performance.now() - g.t0 > 2600) fly.current = null
  })
  return null
}
export function Env() {
  const { gl, scene } = useThree()
  const light = useTheme() === 'light'
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env; scene.environmentIntensity = light ? 0.75 : 0.55
    return () => { scene.environment = null; env.dispose(); pm.dispose() }
  }, [gl, scene, light])
  return null
}

/* ---------- texts ---------- */
const TT = {
  en: {
    inquiry: 'Inquiry', sample: 'Sample project', fromQuote: 'From your quote', rebuild: 'Build it', run: 'Straight run (m)', levels: 'Tiers', width: 'Width', rung: 'Rungs', finish: 'Finish', span: 'Support span (m)', cover: 'Cover', radius: 'Fitting radius', load: 'Cable load (kg/m)', tmax: 'Max metal temp (°C)',
    hb90: '90° horizontal bends', hb45: '45° horizontal bends', vo90: '90° vertical outside', vi90: '90° vertical inside', vo45: '45° vertical outside', vi45: '45° vertical inside', ht: 'Tees', hx: 'Crosses', sr: 'Reducers',
    hdg: 'HDG after fabrication (G)', pre: 'Pre-galvanized (P)', none: 'None', solid: 'Solid', vent: 'Ventilated',
    tap: 'Tap any part: every part of that kind in the project lights up. Tap it again to open it.', showAll: 'Show all', hide: 'Hide', isolate: 'Only these', walk: 'Walk the route', stop: 'Stop', overview: 'Whole project', back: 'Back',
    proj: 'The project', lenTot: 'tray route', secs: 'straight sections', fits: 'fittings', joints: 'joints', sups: 'supports', hw: 'bolts and nuts', bom: 'Bill of materials (as built in 3D)', recon: 'Quote against the 3D route', quoted: 'Quote', built: '3D', csv: 'Download BOM (CSV)',
    cat: 'Catalog no.', ours: 'Our no.', page: 'Catalog page', inProj: 'In this project', runs: 'on', open: 'Open one', prev: 'Previous', next: 'Next', partOf: 'Part of', change: 'Change it', facts: 'Facts', catFacts: 'From the catalog', ask: 'Ask the teacher about this',
    askQ: (n: string) => `Explain the ${n} in this project: what it does, why there are this many, and what to check when quoting and installing it.`,
    src: { cat: 'Dimensions from the catalog', approx: 'Shape from the catalog drawing, some sizes approximate', confirm: 'Code to confirm with Eaton' },
    pieces: 'Its pieces: tap one to see every one of them in the project', search: 'Find a part number, our number or name…', noHit: 'Not on this project', notes: 'Notes', tour: 'Walk me through the project', ph: 'Ask about this project: the teacher explains on the model…',
    more: 'more', fewer: 'fewer', regName: 'Catalog name', thisOne: 'This one',
    systems: 'Tray systems in this inquiry', addSys: '+ Add a system', delSys: 'Remove this system', big: 'Large inquiry sample (4 systems)', sysName: 'System name', drawing: 'Drawing of this part', dlSvg: 'Download drawing (SVG)', large: 'Open large', small: 'Close', len: 'route', editQty: 'Change the quantity: the 3D route rebuilds', newSys: 'New system', ofSys: 'System', layout: 'Layout', mtl: 'Material', onRack: 'All on one pipe rack', apart: 'Side by side', rm1: 'Remove one from the route', add1: 'Add one to the route', qtyNow: 'in this system',
  },
  ar: {
    inquiry: 'الاستفسار', sample: 'مشروع نموذجي', fromQuote: 'من عرض السعر', rebuild: 'ابنه', run: 'طول المسار المستقيم (م)', levels: 'الطوابق', width: 'العرض', rung: 'الدرجات', finish: 'التشطيب', span: 'بحر الدعامات (م)', cover: 'الغطاء', radius: 'نصف قطر القطع', load: 'حمل الكابلات (كغ/م)', tmax: 'أقصى حرارة للمعدن (°م)',
    hb90: 'أكواع أفقية 90°', hb45: 'أكواع أفقية 45°', vo90: 'رأسي خارجي 90°', vi90: 'رأسي داخلي 90°', vo45: 'رأسي خارجي 45°', vi45: 'رأسي داخلي 45°', ht: 'تفريعات', hx: 'تقاطعات', sr: 'مخفضات',
    hdg: 'غمس ساخن بعد التصنيع (G)', pre: 'مجلفن مسبقًا (P)', none: 'بلا', solid: 'مصمت', vent: 'مهوى',
    tap: 'انقر أي جزء: يضيء كل جزء من نوعه في المشروع. انقره مرة أخرى لفتحه.', showAll: 'أظهر الكل', hide: 'إخفاء', isolate: 'هذه فقط', walk: 'تجول في المسار', stop: 'توقف', overview: 'المشروع كاملًا', back: 'رجوع',
    proj: 'المشروع', lenTot: 'طول المسار', secs: 'مقطعًا مستقيمًا', fits: 'قطعة خاصة', joints: 'وصلة', sups: 'دعامة', hw: 'مسمارًا وصامولة', bom: 'قائمة المواد (كما بنيت ثلاثيًا)', recon: 'العرض مقابل المسار ثلاثي الأبعاد', quoted: 'العرض', built: 'ثلاثي', csv: 'تنزيل القائمة (CSV)',
    cat: 'رقم الكتالوج', ours: 'رقمنا', page: 'صفحة الكتالوج', inProj: 'في هذا المشروع', runs: 'على', open: 'افتح واحدة', prev: 'السابق', next: 'التالي', partOf: 'جزء من', change: 'غيّره', facts: 'معلومات', catFacts: 'من الكتالوج', ask: 'اسأل المعلم عن هذا',
    askQ: (n: string) => `اشرح ${n} في هذا المشروع: ماذا يفعل، ولماذا هذا العدد، وما الذي يجب فحصه عند التسعير والتركيب.`,
    src: { cat: 'الأبعاد من الكتالوج', approx: 'الشكل من رسم الكتالوج وبعض المقاسات تقريبية', confirm: 'رمز يجب تأكيده مع Eaton' },
    pieces: 'أجزاؤه: انقر أحدها لترى كل مثيلاته في المشروع', search: 'ابحث برقم القطعة أو رقمنا أو الاسم…', noHit: 'غير موجود في هذا المشروع', notes: 'ملاحظات', tour: 'اشرح لي المشروع', ph: 'اسأل عن هذا المشروع: يشرح المعلم على النموذج…',
    more: 'أكثر', fewer: 'أقل', regName: 'الاسم في الكتالوج', thisOne: 'هذه القطعة',
    systems: 'أنظمة الحوامل في هذا الاستفسار', addSys: '+ أضف نظامًا', delSys: 'احذف هذا النظام', big: 'استفسار كبير نموذجي (4 أنظمة)', sysName: 'اسم النظام', drawing: 'مخطط هذه القطعة', dlSvg: 'نزّل المخطط (SVG)', large: 'كبّر', small: 'أغلق', len: 'مسار', editQty: 'غيّر الكمية: يعاد بناء المسار ثلاثي الأبعاد', newSys: 'نظام جديد', ofSys: 'النظام', layout: 'التوزيع', mtl: 'المادة', onRack: 'الكل على حامل أنابيب واحد', apart: 'جنبًا إلى جنب', rm1: 'احذف واحدة من المسار', add1: 'أضف واحدة إلى المسار', qtyNow: 'في هذا النظام',
  },
}
const FITS = ['hb90', 'hb45', 'vo90', 'vi90', 'vo45', 'vi45', 'ht', 'hx', 'sr'] as const
const PER: Partial<Record<Kind, number>> = { hd: 2, gd: 2, jmp: 2 }

export default function TrayProject() {
  const { lang } = useLang()
  const t = TT[lang], L = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const theme = useTheme()
  const [sys, setSys] = useState<TraySys[]>([{ n: ['Main tray system', 'نظام الحوامل الرئيسي'], spec: SAMPLE }])
  const [edit, setEdit] = useState(0)
  const ed = Math.min(edit, sys.length - 1)
  const spec = sys[ed].spec, quote = sys[ed].quote ?? null
  const [draft, setDraft] = useState<TraySpec>(SAMPLE)
  useEffect(() => { setDraft(sys[Math.min(edit, sys.length - 1)].spec) }, [edit, sys])
  const [layout, setLayout] = useState<'rack' | 'apart'>('rack')
  const proj = useMemo(() => buildSite(sys, layout), [sys, layout])
  const sysOf = useCallback((ix: number) => Math.max(0, proj.systems?.findIndex(s => ix >= s.from && ix < s.to) ?? 0), [proj])
  const [sysFocus, setSysFocus] = useState<number | null>(null)
  const drawRef = useRef<SVGSVGElement | null>(null)
  const [bigDraw, setBigDraw] = useState(false)
  const built = useMemo(() => buildScene(proj), [proj])
  useEffect(() => () => { built.entries.forEach(e => { e.base.dispose(); e.hi.dispose() }); Object.values(built.mats).forEach(m => m.dispose()); built.hiMat.dispose() }, [built])
  useEffect(() => () => { proj.items.forEach(d => d.pieces.forEach(p => p.geo.dispose())) }, [proj])
  const [vs, setVs] = useState<ViewSt>({ sel: NONE, drill: null, cur: null, isolate: false, hide: new Set() })
  const [dpiece, setDpiece] = useState<string | null>(null)
  const [walk, setWalk] = useState(false)
  const [goalKey, setGoalKey] = useState(0)
  const [q, setQ] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [barHost, setBarHost] = useState<HTMLDivElement | null>(null)
  const fin = proj.ks.fin

  // an inquiry sent from the RFQ review or the lab
  useEffect(() => {
    const grab = () => { const h = takeTrayHandoff(); if (!h) return; setSys(h.systems?.length ? h.systems : [{ n: [h.quote.title, h.quote.title], spec: h.spec, quote: h.quote }]); setEdit(0); setVs(v => ({ ...v, sel: NONE, drill: null, cur: null })) }
    grab(); addEventListener(TRAY_EVENT, grab); return () => removeEventListener(TRAY_EVENT, grab)
  }, [])
  useEffect(() => { setVs(v => ({ ...v, sel: NONE, drill: null, cur: null })); setWalk(false); setSysFocus(null) }, [proj])

  // the instances that match the selection, in route order
  const matched = useMemo(() => {
    if (vs.sel.t === 'none') return [] as number[]
    const set = new Set<number>()
    for (const e of built.entries) if (matches(vs.sel, e.def, e.piece)) e.idxs.forEach(i => set.add(i))
    return [...set].sort((a, b) => a - b)
  }, [vs.sel, built])
  const count = useMemo(() => {
    if (vs.sel.t === 'none') return 0
    let n = 0
    for (const ix of matched) { const d = proj.items.get(proj.insts[ix].item)!; n += vs.sel.t === 'id' ? d.pieces.filter(p => p.ident === (vs.sel as { id: Ident }).id).reduce((a, p) => a + p.q, 0) : PER[d.kind] ?? 1 }
    return n
  }, [matched, vs.sel, proj])
  const runsOf = useMemo(() => [...new Set(matched.map(i => proj.insts[i].run))], [matched, proj])

  const goal: { box: THREE.Box3 | null; key: string; walk: boolean } = useMemo(() => {
    if (walk) return { box: null, key: 'walk', walk: true }
    if (vs.drill != null) { const b = instBox(built, proj, vs.drill); return { box: b.expandByScalar(250), key: 'd' + vs.drill, walk: false } }
    if (vs.cur != null) { const b = instBox(built, proj, vs.cur); return { box: b.expandByScalar(1400), key: 'c' + vs.cur, walk: false } }
    if (sysFocus != null && proj.systems?.[sysFocus]) { const s = proj.systems[sysFocus], b = new THREE.Box3(); for (let i = s.from; i < s.to; i++) b.expandByPoint(new THREE.Vector3().setFromMatrixPosition(proj.insts[i].m)); return { box: b.expandByScalar(1500), key: 'sys' + sysFocus, walk: false } }
    if (matched.length) { const b = new THREE.Box3(); matched.slice(0, 4000).forEach(i => b.expandByPoint(new THREE.Vector3().setFromMatrixPosition(proj.insts[i].m))); return { box: b.expandByScalar(1500), key: 's' + selKey(vs.sel), walk: false } }
    return { box: null, key: 'all' + goalKey, walk: false }
  }, [walk, vs.drill, vs.cur, vs.sel, matched, built, proj, goalKey, sysFocus])

  const pick = useCallback((key: string, pieceId: string, ix: number) => {
    setWalk(false)
    const d = proj.items.get(key)!, pc = d.pieces.find(p => p.id === pieceId)!
    const sel: Sel = pc.ident !== 'item' ? { t: 'id', id: pc.ident } : { t: 'pn', pn: d.pn }
    setEdit(sysOf(ix)); setSysFocus(null)
    setVs(v => {
      if (selKey(v.sel) === selKey(sel) && v.cur === ix) { setDpiece(pc.ident !== 'item' ? pc.id : null); return { ...v, drill: ix } }
      return { ...v, sel, cur: ix, drill: null }
    })
  }, [proj, sysOf])
  const drillPick = (pieceId: string) => {
    setDpiece(pieceId)
    const d = proj.items.get(proj.insts[vs.drill!].item)!, pc = d.pieces.find(p => p.id === pieceId)!
    setVs(v => ({ ...v, sel: pc.ident !== 'item' ? { t: 'id', id: pc.ident } : { t: 'pn', pn: d.pn } }))
  }
  const choose = (sel: Sel) => { setWalk(false); setSysFocus(null); setDpiece(null); setVs(v => ({ ...v, sel, drill: null, cur: null })) }
  const clear = () => { setWalk(false); setSysFocus(null); setDpiece(null); setVs(v => ({ ...v, sel: NONE, drill: null, cur: null, isolate: false })); setGoalKey(k => k + 1) }
  const back = () => { if (vs.drill != null) setVs(v => ({ ...v, drill: null })); else if (vs.cur != null) setVs(v => ({ ...v, cur: null })); else clear() }
  const step = (d: number) => { if (!matched.length) return; const at = vs.cur == null ? -1 : matched.indexOf(vs.cur); const n = matched[(at + d + matched.length) % matched.length]; setVs(v => ({ ...v, cur: n, drill: null })) }

  // what the selection is: name, numbers, facts
  const info = useMemo(() => {
    const s = vs.sel
    if (s.t === 'none') return null
    if (s.t === 'id') {
      const I = IDENTS[s.id], pn = I.pn(fin), hit = lookup(pn)
      const parents = [...new Set(built.entries.filter(e => e.piece.ident === s.id).map(e => e.def.pn))]
      return { n: I.n, pn, hit, page: hit?.fam.p ?? I.page, d: I.d, facts: [] as [string, string, string][], src: 'cat' as const, parents, def: null as ItemDef | null }
    }
    if (s.t === 'kinds') return { n: s.n, pn: '', hit: null, page: '', d: null, facts: [], src: 'cat' as const, parents: [], def: null }
    const def = [...proj.items.values()].filter(d => d.pn === s.pn).sort((a, b) => b.len - a.len)[0]
    const hit = lookup(def.pn)
    return { n: def.n, pn: def.pn, hit, page: hit?.fam.p ?? def.page, d: null, facts: def.facts, src: def.src, parents: [], def }
  }, [vs.sel, proj, built, fin])

  // BOM as built
  const bom = useMemo(() => {
    const m = new Map<string, { pn: string; n: Tx; kind: Kind; q: number; ours: string; page: string }>()
    for (const i of proj.insts) {
      const d = proj.items.get(i.item)!
      if (d.kind === 'rack' || d.kind === 'equip' || d.kind === 'cond') continue
      const e = m.get(d.pn) ?? { pn: d.pn, n: d.n, kind: d.kind, q: 0, ours: lookup(d.pn)?.ours ?? '—', page: lookup(d.pn)?.fam.p ?? d.page }
      e.q += PER[d.kind] ?? 1; m.set(d.pn, e)
      for (const pc of d.pieces) if (pc.ident !== 'item' && pc.ident !== 'rack' && pc.ident !== 'equip' && pc.ident !== 'cond' && pc.ident !== 'atr' && pc.ident !== 'bclamp') {
        const pn = IDENTS[pc.ident].pn(fin), x = m.get(pn) ?? { pn, n: IDENTS[pc.ident].n, kind: 'spl' as Kind, q: 0, ours: lookup(pn)?.ours ?? '—', page: IDENTS[pc.ident].page }
        x.q += pc.q; m.set(pn, x)
      }
    }
    return [...m.values()]
  }, [proj, fin])
  const stats = useMemo(() => {
    const { c, bolts } = projCounts(proj)
    let len = 0
    for (const i of proj.insts) { const d = proj.items.get(i.item)!; if (d.kind === 'str' || d.kind === 'fit') len += d.len }
    return { c, bolts, len }
  }, [proj])
  const labels = vs.drill == null && matched.length > 0 && matched.length <= 40 ? matched : []

  const csv = () => {
    const rows = [['Our no.', 'Catalog no.', 'Name', 'Qty', 'Catalog page'], ...bom.map(b => [b.ours, b.pn, b.n[0], String(b.q), b.page])]
    const blob = new Blob([rows.map(r => r.map(x => `"${x.replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cable-tray-project-bom.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }
  // search: catalog no., our no. or name
  const search = (s: string) => {
    const k = s.trim().toLowerCase()
    if (!k) return
    const def = [...proj.items.values()].find(d => d.pn.toLowerCase().includes(k) || (lookup(d.pn)?.ours ?? '').toLowerCase().includes(k) || d.n[0].toLowerCase().includes(k) || d.n[1].includes(s.trim()))
    if (def) { choose({ t: 'pn', pn: def.pn }); return }
    const id = (Object.keys(IDENTS) as Exclude<Ident, 'item'>[]).find(i => IDENTS[i].pn(fin).toLowerCase().includes(k) || IDENTS[i].n[0].toLowerCase().includes(k) || (lookup(IDENTS[i].pn(fin))?.ours ?? '').toLowerCase().includes(k))
    if (id && built.entries.some(e => e.piece.ident === id)) choose({ t: 'id', id })
  }
  const setD = <K2 extends keyof TraySpec>(k: K2, v: TraySpec[K2]) => setDraft(d => ({ ...d, [k]: v }))
  const apply = (next: TraySpec, at = ed) => { setSys(ss => ss.map((x, i) => (i === at ? { ...x, spec: next, quote: null } : x))); setDraft(next) }
  // live design: every change to the inquiry rebuilds the 3D route and the part list shortly after you stop typing
  useEffect(() => {
    if (JSON.stringify(draft) === JSON.stringify(sys[ed]?.spec)) return
    const h = setTimeout(() => setSys(ss => ss.map((x, i) => (i === ed ? { ...x, spec: draft, quote: null } : x))), 350)
    return () => clearTimeout(h)
  }, [draft]) // eslint-disable-line react-hooks/exhaustive-deps
  const bump = (k: keyof TraySpec, d: number) => apply({ ...spec, [k]: Math.max(0, ((spec[k] as number) || 0) + d) })
  // BOM → 3D: change a line's quantity and the route rebuilds with it
  const fitKey = (pn: string) => (pn.match(/(\d{2})(HB|VO|VI)/) ? ({ HB: 'hb', VO: 'vo', VI: 'vi' } as Record<string, string>)[pn.match(/(HB|VO|VI)/)![1]] + pn.match(/(\d{2})(HB|VO|VI)/)![1] : /HT/.test(pn) ? 'ht' : /HX/.test(pn) ? 'hx' : /SR/.test(pn) ? 'sr' : '') as keyof TraySpec | ''
  const bomEdit = (pn: string, kind: Kind, d: number) => {
    const ix = proj.insts.findIndex(i => proj.items.get(i.item)?.pn === pn)
    if (ix < 0) return
    const at = sysOf(ix), sp = sys[at].spec
    if (kind === 'str') { const secM = (proj.items.get(proj.insts[ix].item)?.len ?? 6096) / 1000; apply({ ...sp, runM: Math.max(6, Math.round(sp.runM + d * secM)) }, at); return }
    const k = fitKey(pn)
    if (k && FITS.includes(k as typeof FITS[number])) apply({ ...sp, [k]: Math.max(0, ((sp[k] as number) || 0) + d) }, at)
  }
  const canEdit = (pn: string, kind: Kind) => kind === 'str' || (kind === 'fit' && !!fitKey(pn))
  const dlDrawing = () => { const el = drawRef.current; if (!el) return; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(el)], { type: 'image/svg+xml' })); a.download = `drawing-${(info?.pn || 'part').replace(/[^\w-]+/g, '_')}.svg`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000) }
  const drawPieces = useMemo(() => {
    if (!info) return null
    if (vs.sel.t === 'id') { const id = vs.sel.id; const e = built.entries.find(x => x.piece.ident === id); return e ? { pcs: [e.piece], note: e.piece.q > 1 ? [`Shown as fitted on ${e.def.pn}: ${e.piece.q} of them`, `معروضة كما تركب على ${e.def.pn}: عددها ${e.piece.q}`] as Tx : undefined } : null }
    return info.def ? { pcs: info.def.pieces, note: undefined } : null
  }, [info, vs.sel, built])
  const ask = (name: string) => setHandoff({ view: { product: 'ctproj' }, question: t.askQ(name), context: JSON.stringify({ project: proj.quote.title, selected: name }) })

  // the teacher drives the model with kind:, pn: and id: focus items
  const applyView = useCallback((v: AnyView) => {
    const f = v.focus ?? []
    if (!f.length) { clear(); return }
    const kinds = f.filter(x => x.startsWith('kind:')).map(x => x.slice(5) as Kind)
    if (kinds.length) { choose({ t: 'kinds', kinds, n: [kinds.map(k => KIND_NAMES[k]?.[0] ?? k).join(', '), kinds.map(k => KIND_NAMES[k]?.[1] ?? k).join('، ')] }); return }
    const pn = f.find(x => x.startsWith('pn:'))?.slice(3)
    if (pn && [...proj.items.values()].some(d => d.pn === pn)) { choose({ t: 'pn', pn }); return }
    const id = f.find(x => x.startsWith('id:'))?.slice(3) as Exclude<Ident, 'item'> | undefined
    if (id && IDENTS[id]) choose({ t: 'id', id })
  }, [proj]) // eslint-disable-line react-hooks/exhaustive-deps
  const clean = useCallback((v: unknown): AnyView | undefined => {
    if (!v || typeof v !== 'object') return undefined
    const o = v as Record<string, unknown>
    return Array.isArray(o.focus) ? { focus: o.focus.filter((x): x is string => typeof x === 'string' && /^(kind|pn|id):/.test(x)).slice(0, 8) } : {}
  }, [])
  const selName = info ? L(info.n) : ''
  const turns = (qq: string, st: 'local' | 'web', web: boolean, history: { q: string; a: string }[], extra?: string) => projTurns({ p: proj, lang, q: qq, step: st, web, history, extra, sel: selName })

  const cur = vs.cur != null ? proj.insts[vs.cur] : null
  const D = vs.drill != null ? proj.items.get(proj.insts[vs.drill].item)! : null
  const num = (k: keyof TraySpec, label: string, min = 0, max = 99, stepv = 1) => <label className="pb-sel tp-num"><span>{label}</span><input type="number" min={min} max={max} step={stepv} value={draft[k] as number} onChange={e => setD(k, (+e.target.value || 0) as never)} /></label>
  const kindChange = (k: Kind | undefined) => {
    if (!k) return null
    const sel = (key: keyof TraySpec, opts: [string | number, string][]) => <select value={String(spec[key])} onChange={e => apply({ ...spec, [key]: typeof spec[key] === 'number' ? +e.target.value : e.target.value })}>{opts.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select>
    if (k === 'str') return <div className="tp-chg"><label>{t.width} {sel('widthIn', [6, 9, 12, 18, 24, 30, 36].map(w => [w, `${w} in`]))}</label><label>{t.rung} {sel('rung', [6, 9, 12].map(w => [w, `${w} in`]))}</label><label>{t.finish} {sel('finish', [['G', t.hdg], ['P', t.pre]])}</label></div>
    if (k === 'fit' && info?.def) { const key = (info.def.pn.match(/(\d{2})(HB|VO|VI)/) ? ({ HB: 'hb', VO: 'vo', VI: 'vi' } as Record<string, string>)[info.def.pn.match(/(HB|VO|VI)/)![1]] + info.def.pn.match(/(\d{2})(HB|VO|VI)/)![1] : /HT/.test(info.def.pn) ? 'ht' : /HX/.test(info.def.pn) ? 'hx' : 'sr') as keyof TraySpec
      return <div className="tp-chg"><label>{t.radius} {sel('radiusIn', [12, 24, 36, 48].map(r => [r, `${r} in`]))}</label>{FITS.includes(key as typeof FITS[number]) && <span className="tp-bump"><button onClick={() => bump(key, -1)}>− {t.fewer}</button><b>{spec[key] as number}</b><button onClick={() => bump(key, 1)}>+ {t.more}</button></span>}</div> }
    if (k === 'hd' || k === 'gd' || k === 'trap' || k === 'rod' || k === 'rack') return <div className="tp-chg"><label>{t.span} {sel('spanM', [1.8, 2.4, 3, 3.7, 4.3, 4.9, 6.1].map(s => [s, `${s} m`]))}</label></div>
    if (k === 'exp' || k === 'jmp') return <div className="tp-chg"><label>{t.tmax} {sel('tMax', [50, 60, 70, 85, 95].map(s => [s, `${s} °C`]))}</label></div>
    if (k === 'cov' || k === 'fcov' || k === 'cclamp') return <div className="tp-chg"><label>{t.cover} {sel('cover', [['ventilated', t.vent], ['solid', t.solid], ['none', t.none]])}</label></div>
    return null
  }

  return (
    <div className="tx tp">
      <div className="tx-main">
        <details className="prodbar tx-cfg tp-inq" open>
          <summary>{t.inquiry}: <b>{quote ? `${t.fromQuote} · ${proj.quote.title}` : `${t.sample} · ${proj.quote.title}`}</b></summary>
          <div className="tp-systabs" role="tablist" aria-label={t.systems}>
            {sys.map((x, i) => <button key={i} role="tab" aria-selected={i === ed} className={i === ed ? 'on' : ''} onClick={() => setEdit(i)}>{i + 1}. {L(x.n)}</button>)}
            <button onClick={() => { setSys(ss => [...ss, { n: [`${t.newSys} ${ss.length + 1}`, `${TT.ar.newSys} ${ss.length + 1}`], spec: { ...SAMPLE, widthIn: 12, runM: 60, levels: 1, hb90: 2, hb45: 0, vo90: 2, vi90: 1, vo45: 0, vi45: 0, ht: 1, hx: 0, sr: 0, radiusIn: 12 } }]); setEdit(sys.length) }}>{t.addSys}</button>
            <button onClick={() => { setSys(LARGE_SAMPLE); setEdit(0) }}>{t.big}</button>
            {sys.length > 1 && <button className="ghost" onClick={() => { setSys(ss => ss.filter((_, i) => i !== ed)); setEdit(0) }}>{t.delSys}</button>}
          </div>
          {sys.length > 1 && <div className="tp-layout" role="radiogroup" aria-label={t.layout}><span>{t.layout}:</span>{(['rack', 'apart'] as const).map(k => <button key={k} role="radio" aria-checked={layout === k} className={layout === k ? 'on' : ''} onClick={() => setLayout(k)}>{k === 'rack' ? t.onRack : t.apart}</button>)}</div>}
          {sys.length > 1 && <label className="pb-sel tp-sysname"><span>{t.sysName}</span><input value={L(sys[ed].n)} onChange={e => { const v = e.target.value; setSys(ss => ss.map((x, i) => (i === ed ? { ...x, n: lang === 'ar' ? [x.n[0], v] : [v, x.n[1]] } : x))) }} /></label>}
          <div className="tx-sels">
            {num('runM', t.run, 6, 3000, 6)}{num('levels', t.levels, 1, 4)}
            <label className="pb-sel"><span>{t.width}</span><select value={draft.widthIn} onChange={e => setD('widthIn', +e.target.value)}>{[6, 9, 12, 18, 24, 30, 36].map(w => <option key={w} value={w}>{w} in</option>)}</select></label>
            <label className="pb-sel"><span>{t.mtl}</span><select value={draft.system === 'frp' ? 'frp' : draft.mtl ?? 'st'} onChange={e => { const v = e.target.value; setDraft(d => ({ ...d, system: v === 'frp' ? 'frp' : 'steel', mtl: v === 'al' || v === 'ss' || v === 'wm' ? v : undefined })) }}>{(['st', 'al', 'ss', 'frp', 'wm'] as Mtl[]).map(m => <option key={m} value={m}>{L(MTL_NAME[m])}</option>)}</select></label>
            <label className="pb-sel"><span>{t.finish}</span><select value={draft.finish} onChange={e => setD('finish', e.target.value as 'G' | 'P')}><option value="G">{t.hdg}</option><option value="P">{t.pre}</option></select></label>
            <label className="pb-sel"><span>{t.cover}</span><select value={draft.cover} onChange={e => setD('cover', e.target.value as TraySpec['cover'])}><option value="ventilated">{t.vent}</option><option value="solid">{t.solid}</option><option value="none">{t.none}</option></select></label>
            <label className="pb-sel"><span>{t.radius}</span><select value={draft.radiusIn} onChange={e => setD('radiusIn', +e.target.value)}>{[12, 24, 36, 48].map(r => <option key={r} value={r}>{r} in</option>)}</select></label>
            {num('spanM', t.span, 1.5, 7.3, 0.1)}{num('loadKgM', t.load, 5, 600, 5)}
            {FITS.map(k => <span key={k}>{num(k, t[k], 0, 60)}</span>)}
          </div>
          <div className="row"><button className="primary" onClick={() => apply(draft)}>{t.rebuild}</button>{(quote || sys.length > 1) && <button className="ghost" onClick={() => { setSys([{ n: ['Main tray system', 'نظام الحوامل الرئيسي'], spec: SAMPLE }]); setEdit(0) }}>{t.sample}</button>}</div>
        </details>
        <div className="stagewrap">
          <div className="v3d tx-v3d tp-v3d">
            <Canvas camera={{ fov: 40, position: [30, 25, 40] }} dpr={[1, 1.75]} gl={{ preserveDrawingBuffer: true, antialias: true }} onPointerMissed={() => { if (vs.drill != null) setVs(v => ({ ...v, drill: null })) }}>
              <color attach="background" args={[theme === 'light' ? '#eef1f4' : '#1d2227']} />
              <hemisphereLight args={['#ffffff', theme === 'light' ? '#8b949c' : '#3a4046', theme === 'light' ? 0.8 : 0.55]} />
              <directionalLight position={[40, 80, 30]} intensity={1.3} />
              <directionalLight position={[-30, 20, -20]} intensity={0.45} color="#ffe2c4" />
              <Env />
              <Scene onSys={i => { setVs(v => ({ ...v, sel: NONE, drill: null, cur: null })); setEdit(i); setSysFocus(i) }} proj={proj} built={built} vs={vs} onPick={pick} onDrillPick={drillPick} dpiece={dpiece} labels={labels} lang={lang} />
              <mesh rotation-x={-Math.PI / 2} position={[proj.box.getCenter(new THREE.Vector3()).x * MM, -0.01, proj.box.getCenter(new THREE.Vector3()).z * MM]}><planeGeometry args={[Math.max(120, proj.box.getSize(new THREE.Vector3()).length() * MM * 1.6), Math.max(120, proj.box.getSize(new THREE.Vector3()).length() * MM * 1.6)]} /><meshStandardMaterial color={theme === 'light' ? '#e2ded4' : '#2a2e33'} roughness={1} /></mesh>
              <gridHelper args={[Math.ceil(Math.max(120, proj.box.getSize(new THREE.Vector3()).length() * MM * 1.6) / 6) * 6, Math.ceil(Math.max(120, proj.box.getSize(new THREE.Vector3()).length() * MM * 1.6) / 6), theme === 'light' ? '#cfc9bc' : '#3a3f45', theme === 'light' ? '#d9d4c8' : '#33383e']} position={[proj.box.getCenter(new THREE.Vector3()).x * MM, 0, proj.box.getCenter(new THREE.Vector3()).z * MM]} />
              <OrbitControls makeDefault enableDamping maxPolarAngle={Math.PI * 0.495} />
              <Cam proj={proj} goal={goal} />
            </Canvas>
            <nav className="crumbs" aria-label="breadcrumb">
              <button className={vs.sel.t === 'none' ? 'on' : ''} onClick={clear}>{t.proj}</button>
              {info && <><span>›</span><button className={vs.drill == null && vs.cur == null ? 'on' : ''} onClick={() => setVs(v => ({ ...v, drill: null, cur: null }))}>{L(info.n)} <em>×{count}</em></button></>}
              {cur && <><span>›</span><button className={vs.drill == null ? 'on' : ''} onClick={() => setVs(v => ({ ...v, drill: null }))}>{cur.tag}</button></>}
              {D && <><span>›</span><button className="on">{L(D.n)}</button></>}
            </nav>
            {subtitle ? <div className="subtitle">{subtitle}</div> : vs.sel.t === 'none' && <div className="tx-hint">{t.tap}</div>}
          </div>
          <div className="vtools">
            <button onClick={back} disabled={vs.sel.t === 'none' && !walk}>{lang === 'ar' ? '→' : '←'} {t.back}</button>
            <button className={walk ? 'on' : ''} aria-pressed={walk} onClick={() => { setVs(v => ({ ...v, drill: null, cur: null })); setWalk(w => !w) }}>{walk ? '■ ' + t.stop : '▶ ' + t.walk}</button>
            <button className={vs.isolate ? 'on' : ''} aria-pressed={vs.isolate} disabled={vs.sel.t === 'none'} onClick={() => setVs(v => ({ ...v, isolate: !v.isolate }))}>{t.isolate}</button>
            {HIDE.map(h => { const on = h.k.every(k => vs.hide.has(k)); return <button key={h.n[0]} className={on ? 'on' : ''} aria-pressed={on} onClick={() => setVs(v => { const n = new Set(v.hide); h.k.forEach(k => (on ? n.delete(k) : n.add(k))); return { ...v, hide: n } })}>{t.hide} {L(h.n).toLowerCase()}</button> })}
            <button onClick={clear} title={t.overview} aria-label={t.overview}>⟲</button>
          </div>
          <div className="vtools layers tp-chips" role="group" aria-label={t.showAll}>
            <span className="tp-lab">{t.showAll}:</span>
            {CHIPS.filter(c => built.entries.some(e => matches(c.sel, e.def, e.piece))).map(c => <button key={c.n[0]} className={selKey(vs.sel) === selKey(c.sel) ? 'on' : ''} style={{ ['--gc' as string]: c.c }} onClick={() => choose(c.sel)}><i />{L(c.n)}</button>)}
          </div>
          <form className="tp-search" onSubmit={e => { e.preventDefault(); search(q) }}><input value={q} onChange={e => setQ(e.target.value)} placeholder={t.search} aria-label={t.search} /><button type="submit">⌕</button></form>
          <div className="tbar" ref={setBarHost} />
        </div>
      </div>
      <aside className="tx-side">
        <div className="dcard" aria-live="polite">
          {!info && <>
            <h3>{proj.quote.title}</h3>
            <div className="tp-stats">
              <div><b>{(stats.len / 1000).toFixed(0)} m</b><span>{t.lenTot}</span></div>
              <div><b>{stats.c.str ?? 0}</b><span>{t.secs}</span></div>
              <div><b>{stats.c.fit ?? 0}</b><span>{t.fits}</span></div>
              <div><b>{(stats.c.spl ?? 0) + (stats.c.exp ?? 0)}</b><span>{t.joints}</span></div>
              <div><b>{(stats.c.hd ?? 0) + (stats.c.gd ?? 0) + (stats.c.trap ?? 0) + (stats.c.post ?? 0)}</b><span>{t.sups}</span></div>
              <div><b>{stats.bolts.toLocaleString()}</b><span>{t.hw}</span></div>
            </div>
            {(proj.systems?.length ?? 0) > 1 && <><h4>{t.systems}</h4><table className="facts tp-systbl"><tbody>{proj.systems!.map((s, i) => <tr key={i} className={sysFocus === i ? 'on' : ''}>
              <th><button className="linkish" onClick={() => { setEdit(i); setSysFocus(i); setVs(v => ({ ...v, sel: NONE, drill: null, cur: null })) }}>{i + 1}. {L(s.n)}</button></th>
              <td>{s.ks.w} in · {s.spec.system === 'frp' || s.spec.mtl ? L(MTL_NAME[s.spec.system === 'frp' ? 'frp' : s.spec.mtl!]) : s.ks.series} · {s.lenM} m {t.len}</td></tr>)}</tbody></table></>}
            {proj.notes.map((n, i) => <p key={i} className="note">{L(n)}</p>)}
            <h4>{t.recon}</h4>
            <table className="facts tp-recon"><thead><tr><th>{t.cat}</th><th>{t.quoted}</th><th>{t.built}</th></tr></thead><tbody>
              {proj.recon.map(r => <tr key={r.pn} className={r.quoted == null ? 'add' : r.built > r.quoted ? 'more' : r.built < r.quoted ? 'less' : 'ok'}>
                <th><button className="linkish" disabled={![...proj.items.values()].some(d => d.pn === r.pn)} onClick={() => choose({ t: 'pn', pn: r.pn })}><code>{r.pn}</code></button><small>{L(r.note)}</small></th>
                <td>{r.quoted ?? '—'}</td><td>{r.built}</td></tr>)}
            </tbody></table>
            <h4>{t.bom} <button className="ghost" onClick={csv}>{t.csv}</button></h4>
            <ul className="tp-bom">{bom.map(b => <li key={b.pn}><button onClick={() => { const def = [...proj.items.values()].find(d => d.pn === b.pn); if (def) choose({ t: 'pn', pn: b.pn }); else { const id = (Object.keys(IDENTS) as Exclude<Ident, 'item'>[]).find(i => IDENTS[i].pn(fin) === b.pn); if (id) choose({ t: 'id', id }) } }}>
              <b>{b.q.toLocaleString()}</b><span>{L(b.n)}</span><code>{b.pn}</code><small>{b.ours}{b.page && ` · ${b.page}`}</small></button>
              {canEdit(b.pn, b.kind) && <span className="tp-qty" title={t.editQty}><button aria-label={`− ${b.pn}`} onClick={() => bomEdit(b.pn, b.kind, -1)}>−</button><button aria-label={`+ ${b.pn}`} onClick={() => bomEdit(b.pn, b.kind, 1)}>+</button></span>}</li>)}</ul>
          </>}
          {info && <>
            <h3>{L(info.n)}</h3>
            {info.pn && <table className="facts tp-ids"><tbody>
              <tr><th>{t.cat}</th><td><code>{info.pn}</code></td></tr>
              <tr><th>{t.ours}</th><td><code>{info.hit?.ours ?? '—'}</code></td></tr>
              {info.hit && <tr><th>{t.regName}</th><td>{info.hit.fam.n}</td></tr>}
              {info.page && <tr><th>{t.page}</th><td>{info.page}</td></tr>}
            </tbody></table>}
            {info.def && canEdit(info.def.pn, info.def.kind) && <div className="tp-qty1"><button onClick={() => bomEdit(info.def!.pn, info.def!.kind, -1)}>− {t.rm1}</button><button onClick={() => bomEdit(info.def!.pn, info.def!.kind, 1)}>+ {t.add1}</button></div>}
            {drawPieces && info.pn && <details className={'tp-draw' + (bigDraw ? ' big' : '')} open><summary>{t.drawing}</summary>
              <TrayPartDrawing ref={drawRef} pieces={drawPieces.pcs} note={drawPieces.note} name={info.n} pn={info.pn} ours={info.hit?.ours} page={info.page} src={info.src} lang={lang} />
              <div className="row"><button className="ghost" onClick={() => setBigDraw(b => !b)}>{bigDraw ? '✕ ' + t.small : '⤢ ' + t.large}</button><button className="ghost" onClick={dlDrawing}>{t.dlSvg}</button></div></details>}
            <p className="tp-count"><b>{count.toLocaleString()}</b> {t.inProj} {t.runs} {runsOf.length} {lang === 'ar' ? 'مسار' : runsOf.length === 1 ? 'run' : 'runs'}{vs.cur != null && <> · {t.thisOne}: <em>{proj.insts[vs.cur].tag}</em></>}</p>
            <div className="row tp-nav">
              <button onClick={() => step(-1)} disabled={!matched.length}>‹ {t.prev}</button>
              <button onClick={() => step(1)} disabled={!matched.length}>{t.next} ›</button>
              <button className="primary" disabled={!matched.length} onClick={() => { const ix = vs.cur ?? matched[0]; setVs(v => ({ ...v, cur: ix, drill: ix })) }}>{t.open}</button>
            </div>
            {info.d && <p>{L(info.d)}</p>}
            {info.def && <p className={'src ' + info.src}>{t.src[info.src]}</p>}
            {D && D.pieces.length > 1 && <><h4>{t.pieces}</h4><div className="kids">{D.pieces.filter(p => p.geo.getAttribute('position')?.count).map(p => <button key={p.id} className={dpiece === p.id ? 'on' : ''} onClick={() => drillPick(p.id)}>{L(p.n)}{p.q > 1 ? ` ×${p.q}` : ''}</button>)}</div></>}
            {info.parents.length > 0 && <><h4>{t.partOf}</h4><div className="kids">{info.parents.map(pn => <button key={pn} onClick={() => choose({ t: 'pn', pn })}><code>{pn}</code></button>)}</div></>}
            {info.facts.length > 0 && <><h4>{t.facts}</h4><table className="facts"><tbody>{info.facts.map(([en, ar, v]) => <tr key={en}><th>{lang === 'ar' ? ar : en}</th><td>{v}</td></tr>)}</tbody></table></>}
            {info.hit && info.hit.fam.f.length > 0 && <><h4>{t.catFacts} ({info.hit.fam.p})</h4><ul className="rules">{info.hit.fam.f.map((x, i) => <li key={i}>{x}</li>)}</ul></>}
            {info.def && kindChange(info.def.kind) && <><h4>{t.change}</h4>{kindChange(info.def.kind)}</>}
            {vs.sel.t === 'kinds' && kindChange(vs.sel.kinds[0]) && <><h4>{t.change}</h4>{kindChange(vs.sel.kinds[0])}</>}
            {vs.sel.t === 'kinds' && <ul className="tp-bom">{[...new Set(matched.map(i => proj.insts[i].item))].map(k => proj.items.get(k)!).filter((d, i, a) => a.findIndex(x => x.pn === d.pn) === i).map(d => <li key={d.pn}><button onClick={() => choose({ t: 'pn', pn: d.pn })}><b>{matched.filter(i => proj.items.get(proj.insts[i].item)!.pn === d.pn).length}</b><span>{L(d.n)}</span><code>{d.pn}</code><small>{lookup(d.pn)?.ours ?? ''}</small></button></li>)}</ul>}
            <div className="row"><button onClick={back}>{lang === 'ar' ? '→' : '←'} {t.back}</button><button className="primary" onClick={() => ask(L(info.n))}>{t.ask}</button></div>
          </>}
        </div>
        <Teacher ctxKey="ctproj" resetKey={proj.quote.title + proj.insts.length} handoffProduct="ctproj" barHost={barHost} lecture={() => projLecture(proj, lang)} turns={turns} clean={clean}
          onView={applyView} onSubtitle={setSubtitle} lectureLabel={t.tour} askPh={t.ph}
          suggest={lang === 'ar'
            ? ['لماذا يحتاج المسار ألواح وصل أكثر مما يرفق؟', 'أين يجب أن تكون مشابك التثبيت؟', 'هل العرض كافٍ لهذا المسار؟', 'كم مسمارًا في هذا المشروع ولماذا؟']
            : ['Why does the route need more splice plates than come in the boxes?', 'Where should the hold-down clamps be?', 'Is the quote complete for this route?', 'How many bolts are in this project, and why?']} />
      </aside>
    </div>
  )
}
export { quoteTray }
