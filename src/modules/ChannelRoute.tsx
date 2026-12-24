// Cable channel route in 3D: B-Line Cable Channel (ACC/PCC…, catalogue pages E-17 to E-32) and
// KwikSplice cable channel (KSCC…, pages E-1 to E-12). Widths, depths, vent holes, part numbering,
// splice plates, hold-downs and the load at the drawn span are taken from those pages.
// The side-rail profile is drawn as a plain U: lips and the KwikSplice dove-tail are simplified.
import { useEffect, useMemo, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Html, OrbitControls } from '@react-three/drei'
import { useTheme } from '../lib/theme'

type Sys = 'CC' | 'KS'
type Tx = [string, string]
const IN = 25.4, M = 0.001

// widths and depths (in), pages E-18 and E-3
const WIDTHS: Record<Sys, number[]> = { CC: [3, 4, 6], KS: [2, 4, 6] }
const depthOf = (s: Sys, w: number) => (s === 'KS' ? 2 : w === 3 ? 1.25 : 1.75)
// load (lb/ft, kg/m) at the drawn span: CC aluminium at 5 ft (E-19), KS at 10 ft (E-4)
const LOAD: Record<string, [number, number]> = {
  'CC:V:3': [17, 26], 'CC:V:4': [46, 69], 'CC:V:6': [60, 90], 'CC:N:3': [23, 34], 'CC:N:4': [46, 69], 'CC:N:6': [60, 90],
  'KS:2': [13, 20], 'KS:4': [27, 40], 'KS:6': [40, 60],
}
const SPAN: Record<Sys, number> = { CC: 1524, KS: 3048 }
const MATC: Record<string, { c: string; m: number; r: number; n: Tx }> = {
  A: { c: '#dfe2e4', m: 0.55, r: 0.34, n: ['Aluminium', 'ألومنيوم'] },
  G: { c: '#9aa1a0', m: 0.45, r: 0.68, n: ['Steel, hot-dip galvanized after fabrication (Type 1)', 'فولاذ مجلفن بالغمس بعد التصنيع (النوع 1)'] },
  P: { c: '#cfd6da', m: 0.75, r: 0.3, n: ['Steel, pre-galvanized (Type 2)', 'فولاذ مجلفن مسبقًا (النوع 2)'] },
  SS4: { c: '#e2e5e7', m: 0.92, r: 0.16, n: ['Stainless steel 304', 'ستانلس ستيل 304'] },
  SS6: { c: '#e2e5e7', m: 0.92, r: 0.16, n: ['Stainless steel 316', 'ستانلس ستيل 316'] },
}
// type codes: CC V = CC (ventilated), N = CCN; KS P = KSCC (pass-through), S = KSCCS (slotted), N = KSCCN
const TYPES: Record<Sys, { id: string; n: Tx }[]> = {
  CC: [{ id: 'V', n: ['Ventilated (CC)', 'مهوّاة (CC)'] }, { id: 'N', n: ['Non-ventilated (CCN)', 'غير مهوّاة (CCN)'] }],
  KS: [{ id: 'P', n: ['Ventilated with pass-through (KSCC)', 'مهوّاة بفتحات عبور (KSCC)'] }, { id: 'S', n: ['Ventilated, slotted (KSCCS)', 'مهوّاة بشقوق (KSCCS)'] }, { id: 'N', n: ['Non-ventilated (KSCCN)', 'غير مهوّاة (KSCCN)'] }],
}

const T = {
  en: { w: 'Width', type: 'Type', mat: 'Material', parts: 'Parts on this route', pn: 'Catalogue no.', page: 'Page', load: 'Load at the drawn span',
    span: (m: string, ft: number) => `Supports every ${m} m (${ft} ft)`, approx: 'Side-rail profile simplified (plain U); widths, depths, holes, numbers and loads are from the catalogue pages listed.',
    str: 'Straight section', bend: '90° horizontal bend, 12 in radius', bendS: '90° bend', spl: 'Splice plate', hd: 'Hold-down clamp', trap: 'Trapeze (strut on rods)', cab: 'Control and instrument cables',
    pNote: 'P (pre-galvanized) fittings are not made: the catalogue says to substitute G.', no2: 'The pass-through style is not made 2 in wide: slotted is used.',
    hint: 'Drag to turn, pinch to zoom.', loadNote: 'Load table for this material: see catalogue page E-19.' },
  ar: { w: 'العرض', type: 'النوع', mat: 'المادة', parts: 'قطع هذا المسار', pn: 'رقم الكتالوج', page: 'الصفحة', load: 'الحمل عند البحر المرسوم',
    span: (m: string, ft: number) => `دعامات كل ${m} م (${ft} قدم)`, approx: 'مقطع الجانب مبسّط (حرف U)؛ العرض والعمق والفتحات والأرقام والأحمال من صفحات الكتالوج المذكورة.',
    str: 'مقطع مستقيم', bend: 'انحناء أفقي 90° بنصف قطر 12 بوصة', bendS: 'انحناء 90°', spl: 'لوح وصل', hd: 'مشبك تثبيت', trap: 'حامل معلّق (قناة على قضبان)', cab: 'كابلات التحكم والأجهزة',
    pNote: 'قطع P (المجلفنة مسبقًا) غير مصنّعة: يقول الكتالوج استبدلها بـ G.', no2: 'نمط فتحات العبور غير مصنّع بعرض 2 بوصة: يُستخدم النمط المشقوق.',
    hint: 'اسحب للتدوير، وقرّب بإصبعين.', loadNote: 'جدول الأحمال لهذه المادة: انظر صفحة الكتالوج E-19.' },
}

type Pt = { p: THREE.Vector3; t: THREE.Vector3 }
// centreline: straight L1 along +x, 90° bend of radius R toward +z, straight L2 along +z
function path(L1: number, R: number, L2: number): { pts: Pt[]; bend: [number, number]; len: number } {
  const pts: Pt[] = [], step = 150
  for (let s = 0; s < L1; s += step) pts.push({ p: new THREE.Vector3(s, 0, 0), t: new THREE.Vector3(1, 0, 0) })
  const b0 = pts.length, n = 14
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; pts.push({ p: new THREE.Vector3(L1 + R * Math.sin(a), 0, R - R * Math.cos(a)), t: new THREE.Vector3(Math.cos(a), 0, Math.sin(a)) }) }
  const b1 = pts.length - 1
  for (let s = step; s <= L2; s += step) pts.push({ p: new THREE.Vector3(L1 + R, 0, R + s), t: new THREE.Vector3(0, 0, 1) })
  return { pts, bend: [b0, b1], len: L1 + (Math.PI / 2) * R + L2 }
}
const at = (pts: Pt[], s: number) => { // point at distance s along the path
  let acc = 0
  for (let i = 1; i < pts.length; i++) { const d = pts[i].p.distanceTo(pts[i - 1].p); if (acc + d >= s) { const u = (s - acc) / d; return { p: pts[i - 1].p.clone().lerp(pts[i].p, u), t: pts[i].t.clone() } } acc += d }
  return pts[pts.length - 1]
}
function boxAlong(a: THREE.Vector3, b: THREE.Vector3, off: THREE.Vector3, sx: number, sy: number, sz: number) {
  const g = new THREE.BoxGeometry(a.distanceTo(b) + sx, sy, sz), d = b.clone().sub(a)
  g.rotateY(-Math.atan2(d.z, d.x)); g.translate((a.x + b.x) / 2 + off.x, (a.y + b.y) / 2 + off.y, (a.z + b.z) / 2 + off.z)
  return g
}
const merge = (gs: THREE.BufferGeometry[]) => { const out = gs.length ? mergeAll(gs) : new THREE.BufferGeometry(); gs.forEach(g => g.dispose()); return out }
function mergeAll(gs: THREE.BufferGeometry[]) {
  const pos: number[] = [], nor: number[] = []
  for (const g0 of gs) { const g = g0.index ? g0.toNonIndexed() : g0; pos.push(...(g.getAttribute('position').array as Float32Array)); nor.push(...(g.getAttribute('normal').array as Float32Array)); if (g !== g0) g.dispose() }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return o
}

function Env({ light }: { light: boolean }) {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env; scene.environmentIntensity = light ? 0.85 : 0.6
    return () => { scene.environment = null; env.dispose(); pm.dispose() }
  }, [gl, scene, light])
  return null
}

export default function ChannelRoute({ sys, lang }: { sys: Sys; lang: 'en' | 'ar' }) {
  const t = T[lang], L = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const light = useTheme() === 'light'
  const [w, setW] = useState(4)
  const [ty, setTy] = useState(sys === 'KS' ? 'P' : 'V')
  const [mt, setMt] = useState('A')
  const mats = sys === 'KS' ? ['A'] : ['A', 'G', 'P', 'SS4', 'SS6']
  const wNow = WIDTHS[sys].includes(w) ? w : 4, tyNow = TYPES[sys].some(x => x.id === ty) ? (sys === 'KS' && ty === 'P' && wNow === 2 ? 'S' : ty) : TYPES[sys][0].id, mNow = mats.includes(mt) ? mt : 'A'
  const ww = String(wNow).padStart(2, '0')
  // part numbers built by the catalogue's own numbering rules
  const pn = useMemo(() => {
    if (sys === 'KS') { const pre = `KSCC${tyNow === 'P' ? '' : tyNow}A`; return { str: `${pre}-${ww}-240`, bend: `${pre}-${ww}-90HB12`, spl: 'KSCCA-SSP', hd: 'KSCCA-HLD', pStr: 'E-3', pBend: 'E-10', pSpl: 'E-5', pHd: 'E-6' } }
    const tc = tyNow === 'N' ? 'CCN' : 'CC', fm = mNow === 'P' ? 'G' : mNow, hm = mNow === 'P' ? 'ZN' : mNow
    return { str: `${mNow}${tc}-${ww}-144`, bend: `${fm}${tc}-${ww}-90HB12`, spl: `9${mNow}-${wNow === 3 ? '1043' : wNow === 4 ? '1044' : '1044-6'}`, hd: `9${hm}-${wNow === 3 ? '1245' : '1246'}`, pStr: 'E-18', pBend: 'E-25', pSpl: 'E-20', pHd: 'E-21' }
  }, [sys, tyNow, mNow, ww, wNow])
  const ld = sys === 'KS' ? LOAD[`KS:${wNow}`] : mNow === 'A' ? LOAD[`CC:${tyNow}:${wNow}`] : null
  const W = wNow * IN, D = depthOf(sys, wNow) * IN, tk = sys === 'KS' ? 2.3 : 1.6, R = 12 * IN, SEC = (sys === 'KS' ? 240 : 144) * IN
  const span = SPAN[sys]
  const geo = useMemo(() => {
    const L1 = SEC, L2 = sys === 'KS' ? 2400 : 1800, P = path(L1, R, L2)
    const shell: THREE.BufferGeometry[] = [], holes: THREE.BufferGeometry[] = [], hw: THREE.BufferGeometry[] = [], strut: THREE.BufferGeometry[] = [], rods: THREE.BufferGeometry[] = [], cab: THREE.BufferGeometry[][] = [[], [], []]
    const up = new THREE.Vector3(0, 1, 0)
    for (let i = 1; i < P.pts.length; i++) {
      const a = P.pts[i - 1], b = P.pts[i], n = b.t.clone().cross(up).normalize()
      shell.push(boxAlong(a.p, b.p, new THREE.Vector3(0, tk / 2, 0), 2, tk, W))
      for (const sd of [1, -1]) shell.push(boxAlong(a.p, b.p, n.clone().multiplyScalar(sd * (W / 2 - tk / 2)).setY(D / 2), 2, D, tk))
      // KwikSplice: thicker top edge where the dove-tail rail is (simplified)
      if (sys === 'KS') for (const sd of [1, -1]) shell.push(boxAlong(a.p, b.p, n.clone().multiplyScalar(sd * (W / 2 - 4)).setY(D - 4), 2, 8, 8))
      cab.forEach((c, k) => { const r = k === 0 ? 7 : 5.5, o = n.clone().multiplyScalar((k - 1) * Math.min(W / 3.2, 22)).setY(tk + r); c.push(boxAlong(a.p, b.p, o, r, r * 2, r * 2)) })
    }
    // vent holes on the straights (57 mm round every 12 in; slots for KSCCS), dark discs just above the floor
    if (tyNow !== 'N') for (let s = 150; s < P.len - 150; s += 12 * IN) {
      const q = at(P.pts, s), inBend = s > SEC - 3 * IN && s < SEC + (Math.PI / 2) * R + 3 * IN
      if (inBend) continue
      if (tyNow === 'S') { const g = new THREE.BoxGeometry(25.4, 0.6, 6.4); g.rotateY(-Math.atan2(q.t.z, q.t.x) + Math.PI / 2); g.translate(q.p.x, tk + 0.4, q.p.z); holes.push(g) }
      else if (W > 60) { const g = new THREE.CylinderGeometry(57.1 / 2, 57.1 / 2, 0.6, 20); g.translate(q.p.x, tk + 0.4, q.p.z); holes.push(g) }
    }
    // splice plates at the joint between the straight and the bend (outside of both side walls)
    const sj = at(P.pts, SEC - 3 * IN), nj = sj.t.clone().cross(up).normalize()
    for (const sd of [1, -1]) { const c = sj.p.clone().add(nj.clone().multiplyScalar(sd * (W / 2 + 2))); hw.push(boxAlong(c.clone().addScaledVector(sj.t, -76), c.clone().addScaledVector(sj.t, 76), new THREE.Vector3(0, D / 2, 0), 0, D * 0.8, 3)) }
    // supports: trapeze (B22 strut 41 mm) on two rods, hold-down at each side
    const sups: THREE.Vector3[] = []
    for (let s = 600; s < P.len - 200; s += span) {
      const q = at(P.pts, s), n = q.t.clone().cross(up).normalize(); sups.push(q.p)
      const a = q.p.clone().addScaledVector(n, -(W / 2 + 120)), b = q.p.clone().addScaledVector(n, W / 2 + 120)
      strut.push(boxAlong(a, b, new THREE.Vector3(0, -21, 0), 0, 41, 41))
      for (const e of [a, b]) { const g = new THREE.CylinderGeometry(5, 5, 1200, 8); g.translate(e.x - n.x * 0, 600 - 41, e.z); rods.push(g); const pl = new THREE.BoxGeometry(60, 8, 60); pl.translate(e.x, 1200 - 41, e.z); rods.push(pl) }
      for (const sd of [1, -1]) { const c = q.p.clone().addScaledVector(n, sd * (W / 2 + 12)); const g = new THREE.BoxGeometry(24, 30, 40); g.rotateY(-Math.atan2(q.t.z, q.t.x)); g.translate(c.x, 15, c.z); hw.push(g) }
    }
    const lab = { str: at(P.pts, SEC * 0.45).p, bend: at(P.pts, SEC + (Math.PI / 4) * R).p, spl: sj.p, hd: sups[1] ?? sups[0], cab: at(P.pts, P.len - 600).p }
    return { shell: merge(shell), holes: merge(holes), hw: merge(hw), strut: merge(strut), rods: merge(rods), cab: cab.map(merge), lab, center: new THREE.Vector3(L1 - 250, 0, R * 0.55) }
  }, [sys, W, D, tk, R, SEC, span, tyNow])
  const mc = MATC[mNow]
  const labels: [keyof typeof geo.lab, string, string][] = [['str', t.str, pn.str], ['spl', t.spl, pn.spl], ['bend', t.bendS, pn.bend], ['hd', t.hd, pn.hd]]
  const sc = M
  const c = geo.center
  return <div className="chr">
    <div className="chr-opts">
      <label className="pb-sel"><span>{t.w}</span><select value={wNow} onChange={e => setW(+e.target.value)}>{WIDTHS[sys].map(x => <option key={x} value={x}>{x} in ({Math.round(x * IN)} mm)</option>)}</select></label>
      <label className="pb-sel"><span>{t.type}</span><select value={tyNow} onChange={e => setTy(e.target.value)}>{TYPES[sys].map(x => <option key={x.id} value={x.id} disabled={sys === 'KS' && x.id === 'P' && wNow === 2}>{L(x.n)}</option>)}</select></label>
      <label className="pb-sel"><span>{t.mat}</span><select value={mNow} onChange={e => setMt(e.target.value)} disabled={mats.length < 2}>{mats.map(x => <option key={x} value={x}>{L(MATC[x].n)}</option>)}</select></label>
    </div>
    <div className="v3d chr-v3d">
      <Canvas camera={{ fov: 40, position: [c.x * sc - 1.25, 0.7, c.z * sc - 1.05] }} dpr={[1, 2]} gl={{ preserveDrawingBuffer: true, antialias: true }}>
        <color attach="background" args={[light ? '#eef1f4' : '#1d2227']} />
        <hemisphereLight args={['#ffffff', light ? '#8b949c' : '#3a4046', 0.85]} />
        <directionalLight position={[3, 6, 4]} intensity={1.3} />
        <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#ffe2c4" />
        <Env light={light} />
        <group scale={sc}>
          <mesh geometry={geo.shell}><meshStandardMaterial color={mc.c} metalness={mc.m} roughness={mc.r} side={THREE.DoubleSide} /></mesh>
          <mesh geometry={geo.holes}><meshStandardMaterial color={light ? '#3b4148' : '#0e1012'} roughness={0.9} /></mesh>
          <mesh geometry={geo.hw}><meshStandardMaterial color="#8c9399" metalness={0.8} roughness={0.35} /></mesh>
          <mesh geometry={geo.strut}><meshStandardMaterial color="#9aa1a0" metalness={0.45} roughness={0.6} /></mesh>
          <mesh geometry={geo.rods}><meshStandardMaterial color="#6f767c" metalness={0.7} roughness={0.4} /></mesh>
          {geo.cab.map((g, k) => <mesh key={k} geometry={g}><meshStandardMaterial color={['#1d1e20', '#2f6fb3', '#3b3f45'][k]} roughness={0.55} /></mesh>)}
          {labels.map(([k, n, p], i) => <Html key={k} position={[geo.lab[k].x, D + 80 + i * 150, geo.lab[k].z]} center zIndexRange={[20, 0]}><div className="chr-lb"><b>{n}</b>{p && <code>{p}</code>}</div></Html>)}
        </group>
        <mesh rotation-x={-Math.PI / 2} position={[c.x * sc, -0.6, c.z * sc]}><planeGeometry args={[40, 40]} /><meshStandardMaterial color={light ? '#e7e3da' : '#2a2e33'} roughness={1} /></mesh>
        <OrbitControls makeDefault enableDamping target={[c.x * sc, 0.05, c.z * sc]} maxPolarAngle={Math.PI * 0.495} />
      </Canvas>
      <small className="chr-hint">{t.hint}</small>
    </div>
    <p className="note">{t.span((span / 1000).toFixed(1), Math.round(span / 304.8))}{ld ? ` · ${t.load}: ${ld[0]} lb/ft (${ld[1]} kg/m), ${t.page} ${sys === 'KS' ? 'E-4' : 'E-19'}` : ` · ${t.loadNote}`}</p>
    <table className="facts chr-parts"><caption>{t.parts}</caption><thead><tr><th></th><th>{t.pn}</th><th>{t.page}</th></tr></thead><tbody>
      <tr><td>{t.str}</td><td><code>{pn.str}</code></td><td>{pn.pStr}</td></tr>
      <tr><td>{t.bend}</td><td><code>{pn.bend}</code></td><td>{pn.pBend}</td></tr>
      <tr><td>{t.spl}</td><td><code>{pn.spl}</code></td><td>{pn.pSpl}</td></tr>
      <tr><td>{t.hd}</td><td><code>{pn.hd}</code></td><td>{pn.pHd}</td></tr>
    </tbody></table>
    {sys === 'CC' && mNow === 'P' && <p className="note">{t.pNote}</p>}
    {sys === 'KS' && wNow === 2 && <p className="note">{t.no2}</p>}
    <p className="note">{t.approx}</p>
  </div>
}
