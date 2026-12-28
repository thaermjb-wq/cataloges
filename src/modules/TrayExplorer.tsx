import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { ContactShadows, Html, Line, OrbitControls } from '@react-three/drei'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { OrbitControls as OrbitImpl } from 'three-stdlib'
import { buildSystem, bbox, GROUPS, MATS, partFor, specFromQuote, SYS_DEFAULT, SYS_DRAWN, SYS_RAD, SYS_SERIES, SYS_START, type TraySys, type Grp, type Kid, type Prim, type SysPart, type SysSpec, type Tx, type V3 } from '../content/traySystem'
import { SERIES } from '../content/trayDesign'
import type { Quote } from '../content/quoteCatalog'
import { useLang } from '../i18n'
import { useTheme } from '../lib/theme'
import { useProgress } from '../lib/progress'
import { setHandoff, takeTrayHandoff, TRAY_EVENT } from '../lib/handoff'
import type { AnyView, Seg } from '../lib/teacher'
import { sysTurns, TOUR } from '../lib/trayPrompt'
import AddBS from './AddBS'
import Teacher from './Teacher'
import TrayOptions, { type Pick } from './TrayOptions'
import { SAMPLE } from '../lib/trayLayout'
const ChannelRoute = lazy(() => import('./ChannelRoute'))
const DeepLayers = lazy(() => import('./DeepLib').then(m => ({ default: m.DeepLayers })))
import { deepFor } from '../content/deep'

const MM = 0.001
const ProjectWin = lazy(() => import('./TrayWin3D').then(m => ({ default: m.ProjectWin })))
const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const PNTAIL = /[,،]\s*[0-9A-Z][\w./ +-]*\d[\w./-]*\)?$/
const GCOL = Object.fromEntries(GROUPS.map(g => [g.id, g.c])) as Record<Grp, string>

/* ---------- meshes: one merged geometry per material per sub-part ---------- */
type BKid = { kid: Kid; g: THREE.Group; box: THREE.Box3; mats: THREE.MeshStandardMaterial[] }
type BPart = { part: SysPart; g: THREE.Group; kids: BKid[]; also: THREE.Group | null; alsoMats: THREE.MeshStandardMaterial[]; box: THREE.Box3 }
function geoOf(p: Prim) {
  const g = p.t === 'b' ? new THREE.BoxGeometry(...p.s) : new THREE.CylinderGeometry(p.r2 ?? p.r, p.r, p.h, p.r > 20 ? 22 : p.r > 6 ? 12 : 8)
  g.applyMatrix4(p.m)
  return g
}
function meshes(prims: Prim[], tag: Record<string, string>) {
  const g = new THREE.Group(), mats: THREE.MeshStandardMaterial[] = []
  const by = new Map<string, Prim[]>()
  for (const p of prims) { const a = by.get(p.k) ?? []; a.push(p); by.set(p.k, a) }
  for (const [k, ps] of by) {
    const geos = ps.map(geoOf), merged = mergeGeometries(geos)
    geos.forEach(x => x.dispose())
    if (!merged) continue
    const m = MATS[k as keyof typeof MATS]
    const mat = new THREE.MeshStandardMaterial({ color: m.c, metalness: m.m ?? 0.05, roughness: m.r ?? 0.6, side: THREE.DoubleSide })
    mats.push(mat)
    const mesh = new THREE.Mesh(merged, mat)
    mesh.userData = tag
    g.add(mesh)
    // an orange rim (the piece's own shape pushed out a few mm, drawn from behind), shown only while it is selected
    const hull = merged.clone(), pos = hull.getAttribute('position'), nor = hull.getAttribute('normal')
    for (let i = 0; i < pos.count; i++) pos.setXYZ(i, pos.getX(i) + nor.getX(i) * 38, pos.getY(i) + nor.getY(i) * 38, pos.getZ(i) + nor.getZ(i) * 38)
    const edge = new THREE.Mesh(hull, new THREE.MeshBasicMaterial({ color: 0xff5a00, side: THREE.BackSide }))
    edge.userData.rim = true
    edge.visible = false; edge.raycast = () => {}
    mat.userData.edge = edge
    g.add(edge)
  }
  return { g, mats }
}
function buildAll(parts: SysPart[]): BPart[] {
  return parts.map(part => {
    const g = new THREE.Group()
    const kids = part.kids.map(kid => {
      const m = meshes(kid.g, { part: part.id, kid: kid.id })
      g.add(m.g)
      return { kid, g: m.g, box: bbox(kid.g), mats: m.mats }
    })
    let also: THREE.Group | null = null, alsoMats: THREE.MeshStandardMaterial[] = []
    if (part.also?.length) { const m = meshes(part.also, { part: part.id, kid: '' }); also = m.g; alsoMats = m.mats; g.add(also) }
    const box = new THREE.Box3()
    kids.filter(k => !k.kid.drillOnly).forEach(k => box.union(k.box))
    return { part, g, kids, also, alsoMats, box }
  })
}
// the two tiers are always named on the whole-route view, so the upper tray reads as the instrument tier
const TIER: Record<string, Tx> = {}
type Look = 'norm' | 'hi' | 'dim' | 'ghost' | 'soft'
function look(mats: THREE.MeshStandardMaterial[], l: Look) {
  for (const m of mats) {
    // a highlighted piece turns solid orange with a pulsing rim, so it is seen at once; the rest fades back
    if (!m.userData.c0) m.userData.c0 = m.color.getHex()
    m.color.setHex(l === 'hi' ? 0xff6a00 : m.userData.c0 as number)
    // the selected piece must be seen at once: a strong orange glow and a thick bright rim
    m.emissive.setHex(l === 'hi' ? 0x8a3000 : 0); m.emissiveIntensity = 1
    if (m.userData.edge) (m.userData.edge as THREE.Mesh).visible = l === 'hi'
    const op = l === 'ghost' ? 0.06 : l === 'dim' ? 0.1 : l === 'soft' ? 0.16 : 1
    m.opacity = op; m.transparent = op < 1; m.depthWrite = op >= 1; m.needsUpdate = true
  }
}

/* ---------- view state ---------- */
type St = { drill: string | null; kid: string | null; focus: string[] }
const kidBoxAt = (b: BKid, e: number) => b.box.clone().translate(new THREE.Vector3(...b.kid.ex).multiplyScalar(e))

function Model({ built, st, hidden, sysEx, partEx, onPick, labels, notes, quoted, lang, rules, checks, onCheck }: {
  built: BPart[]; st: St; hidden: Set<Grp>; sysEx: number; partEx: number; onPick: (part: string, kid: string | null) => void; labels: boolean
  notes: Record<string, string>; quoted: Record<string, string>; lang: 'en' | 'ar'; rules: boolean; checks: ReturnType<typeof buildSystem>['checks']; onCheck: (p: string) => void
}) {
  const drillE = useRef<Record<string, number>>({}), sysE = useRef(0)
  const L = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  // looks
  useEffect(() => {
    const hero = st.drill ? built.find(b => b.part.id === st.drill) : null
    const near = hero ? hero.box.clone().expandByScalar(700) : null
    for (const b of built) {
      const isD = st.drill === b.part.id, inFocus = st.focus.includes(b.part.id)
      const ctx = !hero || isD || (!!near && near.intersectsBox(b.box) && b.box.min.y < hero.box.max.y + 250)
      const base: Look = st.drill ? (isD ? 'norm' : 'ghost') : st.focus.length ? (inFocus ? 'hi' : 'dim') : 'norm'
      for (const k of b.kids) look(k.mats, isD && st.kid ? (k.kid.id === st.kid ? 'hi' : 'soft') : base)
      look(b.alsoMats, isD ? 'soft' : base)
      b.g.visible = (!hidden.has(b.part.grp) || isD || inFocus) && ctx
      for (const k of b.kids) k.g.visible = !k.kid.drillOnly || isD
    }
  }, [built, st, hidden])
  const pulseA = useMemo(() => new THREE.Color(0xff5a00), []), pulseB = useMemo(() => new THREE.Color(0xffd000), [])
  useFrame((_, dt) => {
    const a = RM ? 1 : 1 - Math.exp(-dt * 4)
    // the rim of the selected piece pulses orange-yellow so it is found at a glance
    const k = RM ? 0 : 0.5 + 0.5 * Math.sin(performance.now() / 180)
    for (const b of built) for (const kk of b.kids) for (const m of kk.mats) { const e = m.userData.edge as THREE.Mesh | undefined; if (e?.visible) (e.material as THREE.MeshBasicMaterial).color.copy(pulseA).lerp(pulseB, k) }
    sysE.current += (sysEx - sysE.current) * a
    for (const b of built) {
      const id = b.part.id, goal = st.drill === id ? partEx : 0
      const cur = (drillE.current[id] ?? 0) + (goal - (drillE.current[id] ?? 0)) * a
      drillE.current[id] = Math.abs(goal - cur) < 1e-3 ? goal : cur
      const se = b.part.sysEx ?? [0, 0, 0]
      b.g.position.set(se[0] * sysE.current, se[1] * sysE.current, se[2] * sysE.current)
      for (const k of b.kids) k.g.position.set(k.kid.ex[0] * cur, k.kid.ex[1] * cur, k.kid.ex[2] * cur)
    }
  })
  const click = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return
    const shown = (o: THREE.Object3D | null) => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true }
    const hits = e.intersections.filter(h => shown(h.object) && (h.object.userData as { part?: string }).part)
    if (!hits.length) return
    e.stopPropagation()
    const solid = hits.find(h => { const m = (h.object as THREE.Mesh).material as THREE.MeshStandardMaterial; return m.opacity > 0.2 }) ?? hits[0]
    const u = solid.object.userData as { part: string; kid: string }
    onPick(u.part, u.kid || null)
  }
  const drilled = st.drill ? built.find(b => b.part.id === st.drill) : null
  return <group scale={MM} onClick={click}>
    {built.map(b => <primitive key={b.part.id} object={b.g} />)}
    {/* part labels at system level */}
    {!drilled && built.filter(b => ((labels && !rules) || (!rules && !st.focus.length && TIER[b.part.id]) || st.focus.includes(b.part.id) || notes[b.part.id] || quoted[b.part.id]) && !hidden.has(b.part.grp) && !b.box.isEmpty()).map(b => {
      const c = b.box.getCenter(new THREE.Vector3()), tl = !labels && TIER[b.part.id]
      // tier names sit apart: tier 2 above its far end, tier 1 under its run
      const top: V3 = tl && b.part.id === 'tier2' ? [b.box.max.x - (b.box.max.x - b.box.min.x) * 0.15, b.box.max.y + 60, c.z] : tl ? [c.x, b.box.min.y - 120, c.z] : [c.x, b.box.max.y + 60, c.z]
      const nt = notes[b.part.id] || quoted[b.part.id]
      const pri = st.focus.includes(b.part.id) ? 1 : nt ? 2 : 50 + GROUPS.findIndex(g => g.id === b.part.grp)
      return <Html key={b.part.id} position={top} center zIndexRange={[20, 0]}>
        <button className={'lb sys' + (nt ? ' call' : '')} data-pri={pri} style={{ borderInlineStartColor: GCOL[b.part.grp] }} onClick={() => onPick(b.part.id, null)}>
          {!labels && TIER[b.part.id] && !nt ? L(TIER[b.part.id]) : L(b.part.n).replace(PNTAIL, '')}{nt && <code>{nt}</code>}</button>
      </Html>
    })}
    {drilled && drilled.kids.filter(k => k.kid.id !== st.kid).map(k => {
      const bx = kidBoxAt(k, partEx), c = bx.getCenter(new THREE.Vector3())
      return <Html key={k.kid.id} position={[c.x, bx.max.y + 40, c.z]} center zIndexRange={[20, 0]}>
        <button className={'lb' + (st.kid === k.kid.id ? ' on' : '')} data-pri={st.kid === k.kid.id ? 0 : 5} onClick={() => onPick(drilled.part.id, k.kid.id)}>{L(k.kid.n)}</button>
      </Html>
    })}
    {rules && !drilled && checks.map(c => {
      const mid: V3 = [(c.a[0] + c.b[0]) / 2, (c.a[1] + c.b[1]) / 2, (c.a[2] + c.b[2]) / 2]
      const col = c.ok === false ? '#d64545' : c.ok ? '#2f9e5a' : '#d08a17'
      return <group key={c.id}>
        <Line points={[c.a, c.b]} color={col} lineWidth={3} dashed={c.ok === null} dashSize={60} gapSize={40} />
        {[c.a, c.b].map((p, i) => <mesh key={i} position={p}><sphereGeometry args={[22, 12, 8]} /><meshBasicMaterial color={col} /></mesh>)}
        <Html position={mid} center zIndexRange={[30, 10]}>
          <button className={'chkb ' + (c.ok === false ? 'bad' : c.ok ? 'ok' : 'info')} data-pri={c.ok === false ? 0 : 3} onClick={() => onCheck(c.part)}>
            <i>{c.ok === false ? '✕' : c.ok ? '✓' : 'i'}</i>{L(c.t)}</button>
        </Html>
      </group>
    })}
    {drilled?.part.route && <Pulse route={drilled.part.route} />}
  </group>
}

// Light travelling along a cable: shows where it comes from and where it goes
function Pulse({ route }: { route: V3[] }) {
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const { pts, cum, total } = useMemo(() => {
    const pts = route.map(p => new THREE.Vector3(...p)), cum = [0]
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]))
    return { pts, cum, total: cum[cum.length - 1] }
  }, [route])
  useFrame(({ clock }) => {
    refs.current.forEach((m, j) => {
      if (!m) return
      const d = ((clock.elapsedTime * 2600 + j * total / 4) % total)
      let i = cum.findIndex(c => c >= d); if (i < 1) i = 1
      const u = (d - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1])
      m.position.lerpVectors(pts[i - 1], pts[i], u)
    })
  })
  return <>{[0, 1, 2, 3].map(j => <mesh key={j} ref={el => { refs.current[j] = el }}><sphereGeometry args={[45, 16, 12]} /><meshBasicMaterial color="#ffb020" transparent opacity={0.85} /></mesh>)}</>
}

function Cam({ built, st, fitKey, partEx }: { built: BPart[]; st: St; fitKey: number; partEx: number }) {
  const { camera, size } = useThree()
  const controls = useThree(s => s.controls) as unknown as OrbitImpl | null
  const goal = useRef<{ t: THREE.Vector3; p: THREE.Vector3; t0: number } | null>(null)
  const first = useRef(true)
  const exq = st.drill ? Math.round(partEx * 4) : 0
  const key = `${st.drill}|${st.kid}|${st.focus.join(',')}|${fitKey}|${exq}`
  useEffect(() => {
    if (!controls) return
    const box = new THREE.Box3()
    const d = st.drill ? built.find(b => b.part.id === st.drill) : null
    if (d) { const only = d.kids.filter(k => k.kid.drillOnly); (st.kid ? d.kids.filter(k => k.kid.id === st.kid) : only.length ? only : d.kids).forEach(k => box.union(kidBoxAt(k, exq / 4))) }
    else if (st.focus.length) built.filter(b => st.focus.includes(b.part.id)).forEach(b => box.union(b.box))
    if (box.isEmpty()) built.filter(b => b.part.grp !== 'struct' || b.part.id === 'rack').forEach(b => box.union(b.box))
    const c = box.getCenter(new THREE.Vector3()).multiplyScalar(MM)
    const r = Math.max(box.getSize(new THREE.Vector3()).length() * MM / 2, 0.35)
    const cam = camera as THREE.PerspectiveCamera
    const dist = r / Math.sin(cam.fov * Math.PI / 360) / Math.min(1, size.width / size.height * 1.05) * (st.drill || st.focus.length ? 1.18 : size.width < size.height * 1.1 ? 0.6 : 0.74)
    const dir = first.current || (!st.drill && !st.focus.length) ? new THREE.Vector3(0.95, 0.55, 1).normalize() : cam.position.clone().sub(controls.target).normalize()
    if (dir.y < 0.15) dir.y = 0.25
    dir.normalize()
    const p = c.clone().add(dir.multiplyScalar(dist))
    cam.near = 0.02; cam.far = 200; cam.updateProjectionMatrix()
    if (first.current) { controls.target.copy(c); cam.position.copy(p); controls.update(); first.current = false; goal.current = null }
    else goal.current = { t: c, p, t0: performance.now() }
  }, [key, controls, built]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!controls) return
    const off = () => { goal.current = null }
    controls.addEventListener('start', off)
    return () => controls.removeEventListener('start', off)
  }, [controls])
  useFrame((_, dt) => {
    const g = goal.current
    if (!g || !controls) return
    const k = RM ? 1 : 1 - Math.exp(-dt * 3)
    controls.target.lerp(g.t, k); camera.position.lerp(g.p, k); controls.update()
    if (performance.now() - g.t0 > 2600) goal.current = null
  })
  return null
}

function Env() {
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
    sys: 'Tray system', overview: 'B-Line ladder route on a pipe rack', overviewD: 'A complete route as it is built on a plant: from the trench up a riser, along the rack with every kind of joint, a tee to a motor branch, a bend on trapezes, an instrument tier above. Tap any part to open it; tap again inside it to go deeper.',
    tapHint: 'Tap any part of the route to open it.', back: 'Back', explode: 'Lift layers', apart: 'Take apart', rules: 'Rule check', labels: 'Labels', layers: 'Show', reset: 'Reset view',
    width: 'Width', mat: 'Material', mats: { G: 'Steel, HDG after fabrication (G)', P: 'Steel, pre-galvanized (P)', AL: 'Aluminium', SS: 'Stainless steel', FG: 'GRP (glass-reinforced plastic)', KR: 'KwikRail aluminium' } as Record<string, string>, sysN: { ST: 'Series 2-5 steel', S1: 'Series 1 steel', AL: 'Series 2-5 aluminium', SS: 'Series 3 & 4 stainless steel', FG: 'GRP', KR: 'KwikRail aluminium' } as Record<string, string>,
    noDraw: (n: string) => `${n} is not drawn in this route window: the 3D and its numbers stay on the last ladder system. Its parts and catalogue numbers are in the B-Line options below.`,
    fxNote: 'Flextray wire basket drawn as its own route: its load chart (catalogue page D-3) stops at an 8 ft (2.4 m) support span, so supports are every 2.4 m here, not 3.0 m as on the ladder rack. Bends, tees and reducers are cut and formed on site from straight sections. Catalogue numbers are in the B-Line options below.',
    why: { FX: '',
      KS: 'KwikSplice cable channel is made 2, 4 and 6 in wide (page E-2) for a few small cables; it cannot replace this 24 in power ladder. The 3D stays on the last ladder system; its parts and numbers are in the B-Line options below.',
      CC: 'Cable channel is made 3, 4 and 6 in wide (pages E-23 to E-32) for a few small cables; it cannot replace this 24 in power ladder. The 3D stays on the last ladder system; its parts and numbers are in the B-Line options below.' } as Record<string, string>, other: 'Other system (see B-Line options)', bottom: 'Bottom', bots: { lad: 'Ladder (rungs)', vb: 'Ventilated trough', sb: 'Solid bottom trough' } as Record<string, string>, botH: 'Bottom', botTip: { lad: 'Ladder: large power cables; 9 or 12 in rungs (catalogue page C-25).', sb: 'Solid bottom: small flexible or sensitive cables such as fibre; not allowed in Class II, Division 2 (NEC 502.4(B), page C-25).' } as Record<string, string> as Record<string, string>, series: 'Series (rail)', rung: 'Rungs', finish: 'Finish', cover: 'Cover (power tier)', radius: 'Fitting radius', hdg: 'HDG after fabrication (G)', pre: 'Pre-galvanized (P)',
    none: 'None', solid: 'Solid', vent: 'Ventilated', facts: 'Facts', rulesH: 'Rules and why', kids: 'Inside this part: tap to go deeper', ask: 'Ask the teacher about this', askQ: (n: string) => `Explain the ${n} on this route: what it does, how it is specified and installed, and what goes wrong if it is missing.`,
    src: { cat: 'From the catalog', approx: 'Shape estimated from catalog drawings', confirm: 'Code to confirm with Eaton' }, pn: 'Part no.', also: 'The same part is used in other places on the route (shown lighter).',
    bom: 'Parts of the route', quote: 'Your quote on the model', notOn: 'not drawn', open: 'Open', clearQ: 'Clear quote', fromQ: 'Built from your quote inputs', cfg: 'Build the route', tour: 'Walk the route', ph: 'Ask about this tray system: the teacher explains on the model…',
    checksH: 'Checks on this layout', pass: 'pass', fail: 'fail', info: 'info', modelNote: 'Sections are drawn shorter than their catalog length so every kind of joint fits in one view.',
  },
  ar: {
    sys: 'منظومة الحوامل', overview: 'مسار سلّم B-Line على حامل أنابيب', overviewD: 'مسار كامل كما يُبنى في المصنع: من الخندق صعوداً بالصاعد، على الحامل مع كل أنواع الوصلات، ووصلة T إلى فرع محرك، وانحناء على أراجيح، وطابق أجهزة في الأعلى. انقر أي جزء لفتحه، ثم انقر داخله للتعمق.',
    tapHint: 'انقر أي جزء من المسار لفتحه.', back: 'رجوع', explode: 'رفع الطبقات', apart: 'فكّ القطعة', rules: 'فحص القواعد', labels: 'التسميات', layers: 'إظهار', reset: 'إعادة العرض',
    width: 'العرض', mat: 'المادة', mats: { G: 'فولاذ مجلفن بالغمس بعد التصنيع (G)', P: 'فولاذ مجلفن مسبقًا (P)', AL: 'ألمنيوم', SS: 'فولاذ مقاوم للصدأ', FG: 'GRP (بلاستيك مقوّى بالألياف الزجاجية)', KR: 'ألمنيوم KwikRail' } as Record<string, string>, sysN: { ST: 'فولاذ السلسلة 2-5', S1: 'فولاذ السلسلة 1', AL: 'ألمنيوم السلسلة 2-5', SS: 'فولاذ مقاوم للصدأ السلسلة 3 و4', FG: 'GRP', KR: 'ألمنيوم KwikRail' } as Record<string, string>,
    noDraw: (n: string) => `${n} غير مرسوم في نافذة المسار: يبقى المجسم وأرقامه على آخر نظام سلّم. أجزاؤه وأرقام كتالوجه في خيارات B-Line أدناه.`,
    fxNote: 'سلال Flextray السلكية مرسومة كمسار خاص بها: جدول أحمالها (صفحة الكتالوج D-3) يتوقف عند بحر 8 أقدام (2.4 م)، لذلك الدعامات هنا كل 2.4 م وليس 3.0 م كما في حامل السلالم. الانحناءات والتفرعات والمخفضات تُقص وتُشكّل في الموقع من المقاطع المستقيمة. أرقام الكتالوج في خيارات B-Line أدناه.',
    why: { FX0: 'سلال Flextray السلكية لا تحمل هذا المسار: جدول أحمالها (صفحة الكتالوج D-3) يتوقف عند بحر 8 أقدام (2.4 م)، ودعامات هذا الحامل كل 3.0 م. يبقى المجسم على آخر نظام سلّم؛ أجزاء Flextray وأرقامها في خيارات B-Line أدناه.',
      KS: 'قناة KwikSplice تُصنع بعرض 2 و4 و6 بوصات (صفحة E-2) لعدد قليل من الكابلات الصغيرة؛ لا تحل محل سلّم القوى هذا بعرض 24 بوصة. يبقى المجسم على آخر نظام سلّم؛ أجزاؤها وأرقامها في خيارات B-Line أدناه.',
      CC: 'قناة الكابلات تُصنع بعرض 3 و4 و6 بوصات (الصفحات E-23 إلى E-32) لعدد قليل من الكابلات الصغيرة؛ لا تحل محل سلّم القوى هذا بعرض 24 بوصة. يبقى المجسم على آخر نظام سلّم؛ أجزاؤها وأرقامها في خيارات B-Line أدناه.' } as Record<string, string>, other: 'منظومة أخرى (انظر خيارات B-Line)', bottom: 'القاع', bots: { lad: 'سلّم (درجات)', vb: 'حوض مهوّى', sb: 'حوض مصمت القاع' } as Record<string, string>, botH: 'القاع', botTip: { lad: 'السلّم: لكابلات القوى الكبيرة؛ درجات 9 أو 12 بوصة (صفحة الكتالوج C-25).', sb: 'القاع المصمت: للكابلات الصغيرة المرنة أو الحساسة مثل الألياف الضوئية؛ غير مسموح في Class II, Division 2 (NEC 502.4(B)، صفحة C-25).' } as Record<string, string> as Record<string, string>, series: 'السلسلة (القضيب)', rung: 'الدرجات', finish: 'التشطيب', cover: 'الغطاء (طابق القوى)', radius: 'نصف قطر القطع', hdg: 'غمس ساخن بعد التصنيع (G)', pre: 'مجلفن مسبقاً (P)',
    none: 'بلا', solid: 'مصمت', vent: 'مهوّى', facts: 'معلومات', rulesH: 'القواعد وأسبابها', kids: 'داخل هذه القطعة: انقر للتعمق', ask: 'اسأل المعلم عن هذا', askQ: (n: string) => `اشرح ${n} في هذا المسار: ماذا يفعل، وكيف يُحدَّد ويُركَّب، وما الذي يحدث إن غاب.`,
    src: { cat: 'من الكتالوج', approx: 'الشكل تقديري من رسومات الكتالوج', confirm: 'رمز يجب تأكيده مع Eaton' }, pn: 'رقم القطعة', also: 'تُستخدم القطعة نفسها في مواضع أخرى من المسار (تظهر أفتح).',
    bom: 'أجزاء المسار', quote: 'عرض السعر على النموذج', notOn: 'غير مرسوم', open: 'افتح', clearQ: 'إزالة العرض', fromQ: 'مبني من مدخلات عرض السعر', cfg: 'ابنِ المسار', tour: 'جولة في المسار', ph: 'اسأل عن منظومة الحوامل: يشرح المعلم على النموذج…',
    checksH: 'فحوصات هذا التخطيط', pass: 'ناجح', fail: 'غير مطابق', info: 'معلومة', modelNote: 'المقاطع مرسومة أقصر من طولها في الكتالوج لتظهر كل أنواع الوصلات في مشهد واحد.',
  },
}

export default function TrayExplorer() {
  const { lang } = useLang()
  const t = TT[lang], L = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const theme = useTheme()
  const { explorePart } = useProgress()
  const [spec, setSpec] = useState<SysSpec>(SYS_DEFAULT)
  const [bsys, setBsys] = useState('ST')
  const sys = useMemo(() => buildSystem(spec), [spec])
  const SYS_NAME: Record<string, string> = { FX: 'Flextray wire basket', KS: 'KwikSplice cable channel', CC: 'Cable channel (ACC/PCC)' }
  const sy: TraySys = spec.sys ?? 'ST', drawn = (SYS_DRAWN as string[]).includes(bsys)
  // Flextray: the wire basket route from the line builder, supports at its 8 ft (2.4 m) chart limit
  const fxSys = useMemo(() => [{ n: [SYS_NAME.FX, SYS_NAME.FX] as Tx, spec: { ...SAMPLE, mtl: 'wm' as const, widthIn: Math.min(spec.w, 24), spanM: 2.4, levels: 1, cover: 'none' as const, runM: 14, hb90: 1, hb45: 0, vo90: 0, vi90: 0, vo45: 0, vi45: 0, ht: 1, hx: 0, sr: 0 } }], [spec.w]) // eslint-disable-line react-hooks/exhaustive-deps
  // a tray system chosen from the tiles or the material list: the route is rebuilt in it, with its own numbers
  const chooseSys = (x: string) => {
    setBsys(x); setAlts({}); setQuote(null)
    if (!(SYS_DRAWN as string[]).includes(x)) return
    const n = x as TraySys
    setSpec(s => ({ ...s, sys: n, ...(n === 'ST' ? (SERIES.some(y => y.id === s.series) ? {} : SYS_START.ST) : SYS_SERIES[n].some(y => y.id === s.series) ? {} : SYS_START[n]) }))
  }
  const built = useMemo(() => buildAll(sys.parts), [sys])
  useEffect(() => () => built.forEach(b => b.g.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose() } })), [built])
  const [st, setSt] = useState<St>({ drill: null, kid: null, focus: [] })
  const stRef = useRef(st); stRef.current = st
  const [hidden, setHidden] = useState<Set<Grp>>(new Set())
  const [sysEx, setSysEx] = useState(0)
  // one part opened: it shows assembled; the slider takes it apart
  const [partEx, setPartEx] = useState(0)
  const [rules, setRules] = useState(false)
  const [labels, setLabels] = useState(() => innerWidth >= 700)
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [fitKey, setFitKey] = useState(0)
  const [quote, setQuote] = useState<Quote | null>(null)
  const [subtitle, setSubtitle] = useState('')
  const [barHost, setBarHost] = useState<HTMLDivElement | null>(null)
  const v3d = useRef<HTMLDivElement>(null)
  const byId = useMemo(() => Object.fromEntries(sys.parts.map(p => [p.id, p])), [sys])
  // B-Line options chosen per part that the route cannot draw: the number changes, the shape stays standard
  const [alts, setAlts] = useState<Record<string, Pick>>({})
  const pnOf = (id: string) => alts[id]?.pn ?? byId[id]?.pn

  // a quote sent from the RFQ review or the lab
  useEffect(() => {
    const grab = () => { const h = takeTrayHandoff(); if (!h) return; setSpec(specFromQuote(h.spec, h.quote)); setBsys('ST'); setQuote(h.quote); setRules(false) }
    grab(); addEventListener(TRAY_EVENT, grab); return () => removeEventListener(TRAY_EVENT, grab)
  }, [])
  const qmap = useMemo(() => {
    const m: Record<string, string> = {}
    for (const l of quote?.lines ?? []) { const p = partFor(l.pn); if (p && byId[p]) m[p] = (m[p] ? m[p] + ' · ' : '') + (l.pn.length > 24 ? l.pn.split(/[ ,]/)[0] : l.pn) }
    return m
  }, [quote, byId])

  // de-overlap labels, priority first (as in the lab)
  useEffect(() => {
    const id = window.setInterval(() => {
      const box = v3d.current
      if (!box) return
      const els = Array.from(box.querySelectorAll<HTMLElement>('.lb,.chkb'))
      els.sort((a, b) => Number(a.dataset.pri ?? 99) - Number(b.dataset.pri ?? 99))
      const shown: DOMRect[] = []
      for (const el of els) {
        el.style.visibility = ''
        const r = el.getBoundingClientRect()
        if (shown.some(o => r.left < o.right + 3 && r.right > o.left - 3 && r.top < o.bottom + 2 && r.bottom > o.top - 2)) el.style.visibility = 'hidden'; else shown.push(r)
      }
    }, 300)
    return () => clearInterval(id)
  }, [])

  const pick = useCallback((part: string, kid: string | null) => {
    setSt(s => {
      if (s.drill === part) return { drill: part, kid: kid && kid !== s.kid ? kid : null, focus: [] }
      return { drill: part, kid: null, focus: [] }
    })
    if (stRef.current.drill !== part) setPartEx(0)
    explorePart('ctsys', part)
  }, [explorePart])
  // a name tapped in a list below the window: open it and bring the window into view, so the highlight is seen
  const show = (part: string, kid: string | null) => {
    pick(part, kid)
    const el = v3d.current
    if (!el) return
    const r = el.getBoundingClientRect(), head = (document.querySelector('header') as HTMLElement | null)?.getBoundingClientRect().bottom ?? 0
    if (r.top < head || r.bottom > innerHeight) scrollTo({ top: scrollY + r.top - Math.max(0, head) - 8, behavior: 'smooth' })
  }
  const back = () => setSt(s => (s.kid ? { ...s, kid: null } : { drill: null, kid: null, focus: [] }))
  const applyView = useCallback((v: AnyView) => {
    const f = (v.focus ?? []).filter(x => byId[x.split('.')[0]])
    setNotes(v.notes ?? {})
    if (f.length === 1) { setPartEx(v.explode ?? 0)
    } else if (v.explode != null) setSysEx(v.explode)
    if (f.length === 1) { const [p, k] = f[0].split('.'); setSt({ drill: p, kid: k && byId[p].kids.some(x => x.id === k) ? k : null, focus: [] }) }
    else setSt({ drill: null, kid: null, focus: f.map(x => x.split('.')[0]) })
  }, [byId])
  const clean = useCallback((v: unknown): AnyView | undefined => {
    if (!v || typeof v !== 'object') return undefined
    const o = v as Record<string, unknown>, r: AnyView = {}
    if (Array.isArray(o.focus)) r.focus = o.focus.filter((x): x is string => typeof x === 'string' && !!byId[x.split('.')[0]]).slice(0, 10)
    if (o.notes && typeof o.notes === 'object') r.notes = Object.fromEntries(Object.entries(o.notes as Record<string, unknown>).filter(([k, x]) => typeof x === 'string' && byId[k]).slice(0, 10).map(([k, x]) => [k, (x as string).slice(0, 60)]))
    if (typeof o.explode === 'number' && isFinite(o.explode)) r.explode = Math.min(1, Math.max(0, o.explode))
    return r
  }, [byId])

  const lecture = (): Seg[] => TOUR.map(s => ({ text: s[lang], view: { focus: s.f, notes: Object.fromEntries(Object.entries(s.n ?? {}).map(([k, x]) => [k, L(x)])), explode: s.x ?? 0 } }))
  const turns = (q: string, step: 'local' | 'web', web: boolean, history: { q: string; a: string }[], extra?: string) =>
    sysTurns({ sys, lang, q, step, web, history, extra, drill: st.drill, kid: st.kid, quote })

  const D = st.drill ? byId[st.drill] : null
  const K = D && st.kid ? D.kids.find(k => k.id === st.kid) ?? null : null
  const ask = (name: string, id: string) => setHandoff({ view: { product: 'ctsys', focus: [id] }, question: t.askQ(name), context: JSON.stringify({ part: name, spec }) })
  const set = <K2 extends keyof SysSpec>(k: K2, val: SysSpec[K2]) => { setSpec(s => ({ ...s, [k]: val })); setQuote(null) }
  const counts = useMemo(() => ({ ok: sys.checks.filter(c => c.ok).length, bad: sys.checks.filter(c => c.ok === false).length }), [sys])
  const steel = SERIES.filter(s => s.rail === 4 || s.rail === 6 || s.rail === 5 || s.rail === 7)

  return (
    <div className="tx trx">
      <div className="tx-main">
        <details className="prodbar tx-cfg" open={innerWidth >= 900}>
          <summary>{t.cfg}{quote && <em> · {t.fromQ}</em>} <code>{byId.s1?.pn}</code></summary>
          <div className="tx-sels">
            <label className="pb-sel"><span>{t.width}</span><select value={spec.w} onChange={e => set('w', +e.target.value)}>{[12, 18, 24, 30, 36].map(w => <option key={w} value={w}>{w} in ({Math.round(w * 25.4)} mm)</option>)}</select></label>
            <label className="pb-sel"><span>{t.series}</span><select value={spec.series} onChange={e => { const v = e.target.value, s = sy === 'ST' ? SERIES.find(x => x.id === v) : SYS_SERIES[sy].find(x => x.id === v); if (!s) return; setSpec(p => ({ ...p, series: v, rail: s.rail, len: undefined })); setQuote(null) }}>{sy === 'ST' ? steel.map(s => <option key={s.id} value={s.id}>{s.id} ({s.rail} in, {s.gauge} ga)</option>) : SYS_SERIES[sy].map(s => <option key={s.id} value={s.id}>{s.id} ({s.rail} in)</option>)}</select></label>
            <label className="pb-sel"><span>{t.rung}</span><select disabled={(spec.bottom ?? 'lad') !== 'lad'} value={spec.rung} onChange={e => set('rung', +e.target.value)}>{[6, 9, 12].map(x => <option key={x} value={x}>{x} in</option>)}</select></label>
            <label className="pb-sel"><span>{t.mat}</span><select value={bsys === 'ST' || bsys === 'S1' ? spec.finish : ['AL', 'SS', 'FG', 'KR'].includes(bsys) ? bsys : 'other'} onChange={e => { const x = e.target.value
              if (x === 'G' || x === 'P') { if (bsys !== 'S1') chooseSys('ST'); setSpec(s => ({ ...s, finish: x })) } else chooseSys(x) }}>{['G', 'P', 'AL', 'SS', 'FG', 'KR'].map(x => <option key={x} value={x}>{t.mats[x]}</option>)}{!['ST', 'S1', 'AL', 'SS', 'FG', 'KR'].includes(bsys) && <option value="other" disabled>{t.other}</option>}</select></label>
            <label className="pb-sel"><span>{t.bottom}</span><select value={spec.bottom ?? 'lad'} onChange={e => set('bottom', e.target.value as SysSpec['bottom'])}>{['lad', 'sb'].map(x => <option key={x} value={x}>{t.bots[x]}</option>)}</select></label>
            <label className="pb-sel"><span>{t.cover}</span><select value={spec.cover} onChange={e => set('cover', e.target.value as SysSpec['cover'])}><option value="ventilated">{t.vent}</option><option value="solid">{t.solid}</option><option value="none">{t.none}</option></select></label>
            <label className="pb-sel"><span>{t.radius}</span><select value={spec.rad} onChange={e => set('rad', +e.target.value)}>{SYS_RAD[sy].map(x => <option key={x} value={x}>{x} in ({Math.round(x * 25.4)} mm)</option>)}</select></label>
          </div>
        </details>
        {bsys === 'FX' && <div className="stagewrap"><div className="v3d tw3-on tx-fx">
          <Suspense fallback={<p className="note">…</p>}><ProjectWin systems={fxSys} lang={lang} title={SYS_NAME.FX} /></Suspense>
        </div><p className="note">{t.fxNote}</p></div>}
        {(bsys === 'KS' || bsys === 'CC') && <div className="stagewrap"><Suspense fallback={<p className="note">…</p>}><ChannelRoute key={bsys} sys={bsys} lang={lang} /></Suspense></div>}
        <div className="stagewrap" hidden={bsys === 'FX' || bsys === 'KS' || bsys === 'CC'}>
          <div className="tx-bot" role="group" aria-label={t.botH}>
            <span>{t.botH}</span>
            {(['lad', 'sb'] as const).map(x => <button key={x} className={(spec.bottom ?? 'lad') === x ? 'on' : ''} aria-pressed={(spec.bottom ?? 'lad') === x} onClick={() => set('bottom', x)}>{t.bots[x]}</button>)}
            <small>{t.botTip[spec.bottom ?? 'lad']}</small>
          </div>
          <div className="v3d tx-v3d" ref={v3d}>
            <Canvas camera={{ fov: 36, position: [8, 7, 12] }} dpr={[1, 2]} gl={{ preserveDrawingBuffer: true, antialias: true }} onPointerMissed={e => { if (!(e.target as HTMLElement)?.closest?.('.lb,.chkb')) { if (st.drill) back() } }}>
              <hemisphereLight args={['#ffffff', theme === 'light' ? '#8b949c' : '#3a4046', theme === 'light' ? 0.75 : 0.55]} />
              <directionalLight position={[6, 12, 8]} intensity={1.35} />
              <directionalLight position={[-8, 4, -6]} intensity={0.45} color="#ffe2c4" />
              <Env />
              <Model built={built} st={st} hidden={hidden} sysEx={sysEx} partEx={partEx} onPick={pick} labels={labels} notes={notes} quoted={qmap} lang={lang} rules={rules} checks={sys.checks} onCheck={p => setSt({ drill: null, kid: null, focus: [p] })} />
              <ContactShadows position={[3, -0.005, 0.4]} scale={16} far={5} blur={2.2} opacity={theme === 'light' ? 0.32 : 0.5} resolution={1024} color={theme === 'light' ? '#1c2833' : '#000'} />
              <mesh rotation-x={-Math.PI / 2} position={[3, -0.01, 0.4]}><planeGeometry args={[160, 160]} /><meshStandardMaterial color={theme === 'light' ? '#e7e3da' : '#2a2e33'} roughness={1} /></mesh>
              <OrbitControls makeDefault enableDamping maxPolarAngle={Math.PI * 0.495} />
              <Cam built={built} st={st} fitKey={fitKey} partEx={partEx} />
            </Canvas>
            <nav className="crumbs" aria-label="breadcrumb">
              <button onClick={() => setSt({ drill: null, kid: null, focus: [] })} className={!D ? 'on' : ''}>{t.sys}{!D && <small className="crumb-sys"> · {t.sysN[sy]}</small>}</button>
              {D && <><span>›</span><button className={!K ? 'on' : ''} onClick={() => setSt({ drill: D.id, kid: null, focus: [] })}>{L(D.n).replace(PNTAIL, '')}</button></>}
              {K && <><span>›</span><button className="on">{L(K.n)}</button></>}
              {D && (K?.pn ?? pnOf(D.id)) && <code className="crumb-pn">{K?.pn ?? pnOf(D.id)}</code>}{D && <small className="crumb-mat">{t.sysN[sy]}</small>}
            </nav>
            {!drawn && !['FX', 'KS', 'CC'].includes(bsys) && <div className="tx-nodraw" role="status">{t.why[bsys] ?? t.noDraw(SYS_NAME[bsys] ?? bsys)}</div>}
            {subtitle ? <div className="subtitle">{subtitle}</div> : !D && <div className="tx-hint">{t.tapHint}</div>}
          </div>
          <div className="tbar" ref={setBarHost} />
          <div className="vtools">
            <button onClick={back} disabled={!D} title={t.back}>{lang === 'ar' ? '→' : '←'} {t.back}</button>
            {D ? <label className="vt-r"><span>{t.apart}</span><input type="range" min={0} max={100} value={Math.round(partEx * 100)} onChange={e => setPartEx(+e.target.value / 100)} /></label>
              : <label className="vt-r"><span>{t.explode}</span><input type="range" min={0} max={100} value={Math.round(sysEx * 100)} onChange={e => setSysEx(+e.target.value / 100)} /></label>}
            <button className={rules ? 'on' : ''} aria-pressed={rules} onClick={() => { setRules(!rules); setSt({ drill: null, kid: null, focus: [] }) }}>{t.rules} <span className="cnt ok">✓{counts.ok}</span>{counts.bad > 0 && <span className="cnt bad">✕{counts.bad}</span>}</button>
            <button className={labels ? 'on' : ''} aria-pressed={labels} onClick={() => setLabels(!labels)}>{t.labels}</button>
            <button onClick={() => { setSt({ drill: null, kid: null, focus: [] }); setSysEx(0); setPartEx(0); setFitKey(k => k + 1) }} title={t.reset} aria-label={t.reset}>⟲</button>
          </div>
          <div className="vtools layers" role="group" aria-label={t.layers}>
            {GROUPS.map(g => <button key={g.id} className={hidden.has(g.id) ? '' : 'on'} aria-pressed={!hidden.has(g.id)} style={{ ['--gc' as string]: g.c }}
              onClick={() => setHidden(h => { const n = new Set(h); if (n.has(g.id)) n.delete(g.id); else n.add(g.id); return n })}><i />{L(g.n)}</button>)}
          </div>
        </div>
        <TrayOptions sys={bsys} onSys={chooseSys} part={D?.id ?? null} name={D ? L(D.n).replace(PNTAIL, '') : ''} pnNow={D?.pn} spec={spec} lang={lang} chosen={D ? alts[D.id] : undefined}
          onChoose={c => { if (!D) return; const id = D.id; setAlts(a => { const n = { ...a }; if (c) n[id] = c; else delete n[id]; return n }) }}
          onSpec={x => { setSpec(s => ({ ...s, ...x })); setQuote(null) }} />
      </div>
      <aside className="tx-side">
        <div className="dcard" aria-live="polite">
          <h3 className="fx-step"><span>1</span>{lang === 'ar' ? 'نظرة عامة' : 'Overview'}</h3>
          {!D && <>
            <h3>{t.overview}</h3>
            <p>{t.overviewD}</p>
            <p className="note">{t.modelNote}</p>
            {quote && <div className="tx-quote">
              <h4>{t.quote}: {quote.title} <button className="ghost" onClick={() => setQuote(null)}>{t.clearQ}</button></h4>
              <ul>{quote.lines.map((l, i) => { const p = partFor(l.pn); return <li key={i}>
                <button disabled={!p || !byId[p]} onClick={() => p && pick(p, null)}><b>{l.qty} {l.unit}</b> <code>{l.pn}</code> <span>{p && byId[p] ? L(byId[p].n).replace(PNTAIL, '') : t.notOn}</span></button></li> })}</ul>
            </div>}
            {rules && <div className="tx-checks"><h4>{t.checksH}</h4><ul>{sys.checks.map(c => <li key={c.id} className={c.ok === false ? 'bad' : c.ok ? 'ok' : 'info'}><button onClick={() => setSt({ drill: null, kid: null, focus: [c.part] })}><i>{c.ok === false ? '✕' : c.ok ? '✓' : 'i'}</i>{L(c.t)}</button></li>)}</ul></div>}
            <div className="row bsx"><AddBS label={lang === 'ar' ? '＋ المسار وقائمة المواد إلى العصف الذهني' : '＋ Route and bill of materials to Brainstorm'} shot={() => v3d.current} item={() => ({ kind: 'model', title: lang === 'ar' ? 'مسار حامل الكابلات وقائمة المواد' : 'Cable tray route and bill of materials', text: [t.overviewD, '', (lang === 'ar' ? 'المكوّن | رقم الكتالوج' : 'Part | Catalogue number'), ...sys.parts.map(p => `${L(p.n).replace(PNTAIL, '')} | ${pnOf(p.id) || (lang === 'ar' ? 'يُؤكَّد' : 'confirm')}`)].join('\n') })} />
              {quote && <AddBS label={lang === 'ar' ? '＋ طلب العرض' : '＋ RFQ lines'} item={() => ({ kind: 'rfq', conf: true, title: quote.title, text: [(lang === 'ar' ? 'الكمية | رقم الكتالوج' : 'Qty | Catalogue number'), ...quote.lines.map(l => `${l.qty} ${l.unit} | ${l.pn}`)].join('\n') })} />}</div>
            <h4>{t.bom}</h4>
            {GROUPS.map(g => { const ps = sys.parts.filter(p => p.grp === g.id); return ps.length ? <details key={g.id} className="bomg"><summary><h5 style={{ color: g.c }}>{L(g.n)}</h5><small>{ps.length}</small></summary><ul>{ps.map(p => <li key={p.id}><button onClick={() => show(p.id, null)}>{L(p.n).replace(PNTAIL, '')}{pnOf(p.id) && <code>{pnOf(p.id)}</code>}{alts[p.id] && <small className="px-cf"> ✎</small>}</button></li>)}</ul></details> : null })}
          </>}
          {D && <>
            <p className="grp" style={{ color: GCOL[D.grp] }}>{L(GROUPS.find(g => g.id === D.grp)!.n)}</p>
            <h3>{K ? L(K.n) : L(D.n)}</h3>
            {(K?.pn ?? pnOf(D.id)) && <p className="pn">{t.pn} <code>{K?.pn ?? pnOf(D.id)}</code></p>}
            {K ? <p>{L(K.d)}</p> : <p>{L(D.d)}</p>}
            {!K && <p className={'src ' + D.src}>{t.src[D.src]}</p>}
            {D.facts && <><h4>{t.facts}</h4><table className="facts"><tbody>{D.facts.map(([en, ar, val]) => <tr key={en}><th>{lang === 'ar' ? ar : en}</th><td>{val}</td></tr>)}</tbody></table></>}
            {D.rules && <><h4>{t.rulesH}</h4><ul className="rules">{D.rules.map((r, i) => <li key={i}>{L(r)}</li>)}</ul></>}
            {D.kids.length > 1 && <><h4>{t.kids}</h4><div className="kids">{D.kids.map(k => <button key={k.id} className={k.id === st.kid ? 'on' : ''} onClick={() => show(D.id, k.id)}>{L(k.n)}</button>)}</div></>}
            {D.also && <p className="note">{t.also}</p>}
            <div className="row bsx"><AddBS shot={() => v3d.current} item={() => ({ kind: 'product', title: (K ? L(K.n) : L(D.n)).replace(PNTAIL, ''), pn: K?.pn ?? pnOf(D.id) ?? undefined, text: [K ? L(K.d) : L(D.d), ...(D.facts ?? []).map(([en, ar, val]) => `${lang === 'ar' ? ar : en}: ${val}`), ...(D.rules ?? []).map(r => '• ' + L(r))].join('\n') })} /><button onClick={back}>{lang === 'ar' ? '→' : '←'} {t.back}</button><button className="primary" onClick={() => ask(K ? L(K.n) : L(D.n), K ? `${D.id}.${K.id}` : D.id)}>{t.ask}</button></div>
          </>}
        </div>
        <h3 className="fx-step fx-ask-h tx-ask-h"><span>2</span>{lang === 'ar' ? `اسأل عن ${D ? (D ? L(D.n).replace(PNTAIL, '') : '') : 'مسار حامل الكابلات'}` : `Ask about ${D ? 'the ' + (D ? L(D.n).replace(PNTAIL, '') : '') : 'the cable tray route'}`}</h3>
        <Teacher ctxKey="tray3d" resetKey={JSON.stringify(spec)} handoffProduct="ctsys" barHost={barHost} lecture={lecture} turns={turns} clean={clean}
          place={D ? `${bsys}:${D.id}` : `${bsys}:route`} placeName={D ? D.n[0].replace(PNTAIL, '') : 'route'}
          onView={applyView} onSubtitle={setSubtitle} lectureLabel={t.tour} askPh={t.ph} />
        {D ? <section className="dcard fx-deep">
          <h3 className="fx-step"><span>3</span>{lang === 'ar' ? `بعمق: ${(D ? L(D.n).replace(PNTAIL, '') : '')}` : `In depth: ${(D ? L(D.n).replace(PNTAIL, '') : '')}`}</h3>
          <p className="note">{lang === 'ar' ? (D.grp === 'equip' ? 'فصول منتجات Ex التي تشرح هذا الجزء.' : 'فصول حوامل الكابلات التي تشرح هذا الجزء.') : (D.grp === 'equip' ? 'The Ex product chapters that explain this part.' : 'The cable tray chapters that explain this part.')}</p>
          <Suspense fallback={<p className="note">…</p>}><DeepLayers ids={[]} chapters={deepFor(D.grp === 'equip' ? 'ex' : 'tray')} focus={D.n[0].replace(PNTAIL, '')} place={[D.n[0].replace(PNTAIL, ''), D.n[1].replace(PNTAIL, '')]}
            onAsk={q => { setHandoff({ view: { product: 'ctsys', focus: [D.id] }, question: q, context: JSON.stringify({ part: L(D.n), spec }) }); document.querySelector('.tx-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
            empty={<p className="note">{lang === 'ar' ? 'لا يوجد بعد فصل خاص بهذا الجزء؛ فصول حوامل الكابلات كلها في «بعمق» أسفل الصفحة.' : 'No chapter covers this part yet; all the cable tray chapters are in In depth further down the page.'}</p>} /></Suspense>
        </section>
          : <section className="dcard fx-deep">
            <h3 className="fx-step"><span>3</span>{lang === 'ar' ? 'بعمق: منظومة حوامل الكابلات' : 'In depth: the cable tray system'}</h3>
            <p className="note">{lang === 'ar' ? 'المسار مبني من خطوط منتجات الكتالوج أدناه؛ فصولها «بعمق» في نهاية الصفحة. اضغط أي جزء في النموذج لترى فصوله هنا.' : 'The route is built from the catalogue product lines below; their In depth chapters are at the end of the page. Tap any part in the model to see its own chapters here.'}</p>
            <button className="linkish" onClick={() => { const e = [...document.querySelectorAll('.tpx .fx-deep')].pop(); e?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{lang === 'ar' ? 'إلى فصول «بعمق» ↓' : 'Go to the In depth chapters ↓'}</button>
          </section>}
      </aside>
    </div>
  )
}
