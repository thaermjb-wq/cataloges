// A complete Eaton B-Line ladder route on a pipe rack, built in millimetres from the catalog rules:
// riser from the trench, vertical outside bend, straights with a quarter-span splice, an expansion joint,
// a horizontal tee to a motor branch (offset reducer, vertical bend, drop to an LCS and an Ex motor),
// a horizontal bend on trapezes, an instrument tier with barrier and cover, earthing and cables.
// Every part has sub-parts the learner can click into. The route is parametric: width, rail, rung spacing,
// finish, cover and bend radius come from the quote engine's inputs, so an inquiry is shown as built.
import * as THREE from 'three'
import type { TraySpec, Quote } from './quoteCatalog'
import { SERIES } from './trayDesign'

export type V3 = [number, number, number]
export type Tx = [string, string] // English, Arabic
export type MatKey = 'tray' | 'pre' | 'al' | 'ss' | 'frp' | 'struct' | 'conc' | 'nut' | 'dark' | 'cu' | 'cable' | 'is' | 'ctl' | 'xlpe' | 'bed' | 'arm' | 'grn' | 'motor' | 'lcs' | 'btnG' | 'btnR' | 'yel' | 'brass' | 'seal' | 'fill' | 'grout'
export const MATS: Record<MatKey, { c: string; m?: number; r?: number }> = {
  tray: { c: '#b4bcc1', m: 0.65, r: 0.42 }, pre: { c: '#cdd3d7', m: 0.7, r: 0.32 }, al: { c: '#dfe3e6', m: 0.55, r: 0.3 }, ss: { c: '#c3c9ce', m: 0.92, r: 0.18 }, frp: { c: '#c9b25e', m: 0, r: 0.75 }, struct: { c: '#6b7682', m: 0.35, r: 0.62 },
  conc: { c: '#bdb7ab', r: 0.95 }, grout: { c: '#a39d92', r: 0.95 }, nut: { c: '#8c9399', m: 0.8, r: 0.35 }, dark: { c: '#2b3036', r: 0.8 },
  cu: { c: '#c8763a', m: 0.85, r: 0.3 }, cable: { c: '#1d1e20', r: 0.55 }, is: { c: '#2f6fb3', r: 0.5 }, ctl: { c: '#3b3f45', r: 0.55 },
  xlpe: { c: '#ece8dc', r: 0.45 }, bed: { c: '#5b6068', r: 0.8 }, arm: { c: '#a3abb0', m: 0.75, r: 0.35 }, grn: { c: '#3c9a4c', r: 0.5 },
  yel: { c: '#d9b526', r: 0.5 }, motor: { c: '#4c6c8c', m: 0.3, r: 0.5 }, lcs: { c: '#34373b', r: 0.55 }, btnG: { c: '#2f9e4f', r: 0.4 },
  btnR: { c: '#c93c35', r: 0.4 }, brass: { c: '#c9a85a', m: 0.85, r: 0.3 }, seal: { c: '#23262a', r: 0.9 }, fill: { c: '#8f8a80', r: 0.9 },
}

export type Prim = { t: 'b'; s: V3; m: THREE.Matrix4; k: MatKey } | { t: 'c'; r: number; h: number; m: THREE.Matrix4; k: MatKey; r2?: number }
export type Kid = { id: string; n: Tx; d: Tx; pn?: string; g: Prim[]; ex: V3; drillOnly?: boolean }
export type Grp = 'struct' | 'sup' | 'tray' | 'fit' | 'join' | 'earth' | 'cable' | 'cover' | 'equip'
export type Fact = [string, string, string] // label en, label ar, value
export type SysPart = {
  id: string; grp: Grp; n: Tx; d: Tx; pn?: string; src: 'cat' | 'approx' | 'confirm'
  facts?: Fact[]; rules?: Tx[]; kids: Kid[]; also?: Prim[]; sysEx?: V3; route?: V3[]
}
export type Check3D = { id: string; a: V3; b: V3; t: Tx; ok: boolean | null; part: string }
export type Bottom = 'lad' | 'vb' | 'sb'
// the B-Line ladder systems the route can be drawn in; each builds its own catalogue numbers
export type TraySys = 'ST' | 'S1' | 'AL' | 'SS' | 'FG' | 'KR'
export const SYS_DRAWN: TraySys[] = ['ST', 'S1', 'AL', 'SS', 'FG', 'KR']
// series offered per system (catalogue pages I-3..I-11, K-3..K-5, M-13, KR-3): id, side-rail height in, standard lengths in
export const SYS_SERIES: Record<Exclude<TraySys, 'ST'>, { id: string; rail: number; lens: number[] }[]> = {
  AL: [{ id: '24', rail: 4, lens: [144, 120] }, { id: 'H24', rail: 4, lens: [240, 144] }, { id: '34', rail: 4, lens: [240, 144] }, { id: '25', rail: 5, lens: [144, 120] }, { id: '35', rail: 5, lens: [240, 144] },
    { id: '26', rail: 6, lens: [144, 120] }, { id: '36', rail: 6, lens: [240, 144] }, { id: '46', rail: 6, lens: [240, 288] }, { id: 'H46', rail: 6, lens: [240, 300] }, { id: '56', rail: 6, lens: [240, 288, 300, 360] },
    { id: '27', rail: 7, lens: [144, 120] }, { id: '37', rail: 7, lens: [240, 144] }, { id: '47', rail: 7, lens: [240, 288] }, { id: 'H47', rail: 7, lens: [240, 300] }, { id: '57', rail: 7, lens: [360, 300] }],
  SS: [{ id: '348', rail: 4, lens: [144, 120] }, { id: '358', rail: 5, lens: [144, 120] }, { id: '368', rail: 6, lens: [144, 120] }, { id: '464', rail: 6, lens: [144, 120] }],
  FG: [{ id: '24', rail: 4, lens: [240, 120] }, { id: '36', rail: 6, lens: [240, 120] }, { id: '46', rail: 6, lens: [240, 120] }],
  S1: [{ id: '148', rail: 4, lens: [144, 120] }, { id: '156', rail: 5, lens: [144, 120] }, { id: '166', rail: 6, lens: [144, 120] }, { id: '176', rail: 7, lens: [144, 120] }],
  KR: [{ id: 'KRA4A', rail: 4, lens: [144, 120] }, { id: 'KRB4A', rail: 4, lens: [144, 120] }, { id: 'KRB6A', rail: 6, lens: [144, 120] }],
}
export const SYS_START: Record<TraySys, Partial<SysSpec>> = {
  ST: { series: '464', rail: 6, len: undefined }, S1: { series: '166', rail: 6, len: 144 }, AL: { series: '46', rail: 6, len: 240 }, SS: { series: '464', rail: 6, len: 144 },
  FG: { series: '46', rail: 6, len: 240 }, KR: { series: 'KRB6A', rail: 6, len: 144 },
}
// fitting radii each system is catalogued in
export const SYS_RAD: Record<TraySys, number[]> = { ST: [12, 24, 36, 48], S1: [12, 24, 36], AL: [12, 24, 36, 48], SS: [12, 24, 36, 48], FG: [12, 24, 36], KR: [12, 24] }
// side-rail height and loading depth, inches, per series (catalogue selection tables, pages C-6 to C-8)
const SER_DIM: Record<string, [number, number]> = {
  'ST:248': [4.188, 3.14], 'ST:346': [4.188, 3.13], 'ST:444': [4.188, 3.11], 'ST:258': [5.188, 4.14], 'ST:356': [5.188, 4.13], 'ST:454': [5.188, 4.11],
  'ST:268': [6.188, 5.14], 'ST:366': [6.188, 5.14], 'ST:464': [6.188, 5.11], 'ST:378': [7.188, 6.14], 'ST:476': [7.188, 6.13], 'ST:574': [7.188, 6.11],
  'S1:148': [3.625, 3.077], 'S1:156': [4.188, 3.628], 'S1:166': [5.188, 4.628], 'S1:176': [6.188, 5.628],
  'AL:24': [4.12, 3.05], 'AL:H24': [4.19, 2.98], 'AL:34': [4.2, 3.08], 'AL:25': [5, 3.93], 'AL:35': [5.06, 3.96], 'AL:26': [6.12, 5.04], 'AL:36': [6.17, 5.06],
  'AL:46': [6.19, 5.08], 'AL:H46': [6.24, 5.09], 'AL:56': [6.43, 5.263], 'AL:27': [7.14, 6], 'AL:37': [7.14, 6.05], 'AL:47': [7.24, 6.13], 'AL:H47': [7.24, 6.09], 'AL:57': [7.4, 6.23],
  'SS:348': [4.188, 3.13], 'SS:358': [5.188, 4.13], 'SS:368': [6.188, 5.13], 'SS:464': [6.188, 5.11],
  'FG:24': [4, 3], 'FG:36': [6, 5], 'FG:46': [6, 5], 'KR:KRA4A': [3.86, 2.97], 'KR:KRB4A': [3.88, 2.95], 'KR:KRB6A': [5.88, 4.95],
}
export type SysSpec = { sys?: TraySys; ss?: 'SS4' | 'SS6'; w: number; series: string; rail: number; rung: number; finish: 'G' | 'P'; cover: 'none' | 'solid' | 'ventilated'; rad: number; len?: number; tint?: 'al' | 'ss' | 'frp'; bottom?: Bottom; upper?: boolean }
export const SYS_DEFAULT: SysSpec = { w: 24, series: '464', rail: 6, rung: 9, finish: 'G', cover: 'none', rad: 36, bottom: 'lad' }
export const GROUPS: { id: Grp; n: Tx; c: string }[] = [
  { id: 'struct', n: ['Structure', 'الهيكل'], c: '#7d8792' }, { id: 'sup', n: ['Supports', 'الدعامات'], c: '#b7791f' },
  { id: 'tray', n: ['Straight sections', 'المقاطع المستقيمة'], c: '#2b6cb0' }, { id: 'fit', n: ['Fittings', 'القطع الخاصة'], c: '#6b46c1' },
  { id: 'join', n: ['Joints', 'الوصلات'], c: '#c05621' }, { id: 'earth', n: ['Earthing', 'التأريض'], c: '#2f855a' },
  { id: 'cable', n: ['Cables', 'الكابلات'], c: '#1a202c' }, { id: 'cover', n: ['Covers', 'الأغطية'], c: '#718096' },
  { id: 'equip', n: ['Equipment', 'المعدات'], c: '#c53030' },
]

/* ---------------- geometry helpers (mm) ---------------- */
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const X = v(1, 0, 0), Y = v(0, 1, 0), Z = v(0, 0, 1)
function basis(x: THREE.Vector3, y: THREE.Vector3, p: THREE.Vector3) {
  const a = x.clone().normalize(), c = a.clone().cross(y).normalize(), b = c.clone().cross(a)
  return new THREE.Matrix4().makeBasis(a, b, c).setPosition(p)
}
const bxm = (s: V3, x: THREE.Vector3, y: THREE.Vector3, p: THREE.Vector3, k: MatKey): Prim => ({ t: 'b', s, m: basis(x, y, p), k })
const bw = (cx: number, cy: number, cz: number, sx: number, sy: number, sz: number, k: MatKey, ry = 0): Prim =>
  ({ t: 'b', s: [sx, sy, sz], m: new THREE.Matrix4().makeRotationY(ry).setPosition(cx, cy, cz), k })
function cyl(a: THREE.Vector3, b: THREE.Vector3, r: number, k: MatKey, r2?: number): Prim {
  const d = b.clone().sub(a), h = d.length(), y = d.clone().normalize()
  const ref = Math.abs(y.y) < 0.9 ? Y : X
  const x = ref.clone().cross(y).normalize(), z = x.clone().cross(y)
  return { t: 'c', r, h, r2, k, m: new THREE.Matrix4().makeBasis(x, y, z).setPosition(a.clone().add(b).multiplyScalar(0.5)) }
}
const cw = (cx: number, cy: number, cz: number, ax: 'x' | 'y' | 'z', r: number, h: number, k: MatKey, r2?: number) => {
  const c = v(cx, cy, cz), d = (ax === 'x' ? X : ax === 'y' ? Y : Z).clone().multiplyScalar(h / 2)
  return cyl(c.clone().sub(d), c.clone().add(d), r, k, r2)
}
// I or H section member between two points (flanges across `up`)
function hbeam(a: THREE.Vector3, b: THREE.Vector3, up: THREE.Vector3, d: number, bf: number, tf: number, tw: number, k: MatKey): Prim[] {
  const x = b.clone().sub(a), L = x.length(), m = a.clone().add(b).multiplyScalar(0.5)
  const u = up.clone().normalize()
  return [bxm([L, tf, bf], x, u, m.clone().add(u.clone().multiplyScalar(d / 2 - tf / 2)), k), bxm([L, tf, bf], x, u, m.clone().sub(u.clone().multiplyScalar(d / 2 - tf / 2)), k), bxm([L, d - 2 * tf, tw], x, u, m, k)]
}

/* ---------------- a turtle path: straights, yaw bends (horizontal) and pitch bends (vertical) ---------------- */
type Frame = { p: THREE.Vector3; T: THREE.Vector3; N: THREE.Vector3; B: THREE.Vector3 }
type PS = { t: 'L'; len: number } | { t: 'Y' | 'P'; ang: number; R: number }
type Seg = PS & { s0: number; len: number; f0: Frame }
const cloneF = (f: Frame): Frame => ({ p: f.p.clone(), T: f.T.clone(), N: f.N.clone(), B: f.B.clone() })
class Path {
  segs: Seg[] = []; length = 0
  constructor(public start: Frame, list: PS[] = []) { list.forEach(s => this.add(s)) }
  add(ps: PS) {
    const f0 = this.frameAt(this.length), len = ps.t === 'L' ? ps.len : Math.abs(ps.ang) * Math.PI / 180 * ps.R
    this.segs.push({ ...ps, s0: this.length, len, f0 }); this.length += len; return this
  }
  frameAt(s: number): Frame {
    if (!this.segs.length) return cloneF(this.start)
    const sg = this.segs.find(g => s <= g.s0 + g.len + 1e-6) ?? this.segs[this.segs.length - 1]
    const u = Math.max(0, s - sg.s0), f = sg.f0
    if (sg.t === 'L') return { p: f.p.clone().add(f.T.clone().multiplyScalar(u)), T: f.T.clone(), N: f.N.clone(), B: f.B.clone() }
    const sgn = Math.sign(sg.ang), phi = u / sg.R
    const axis = sg.t === 'Y' ? f.N : f.B
    const C = f.p.clone().add((sg.t === 'Y' ? f.B : f.N).clone().multiplyScalar(sg.R * sgn))
    const q = new THREE.Quaternion().setFromAxisAngle(axis, (sg.t === 'Y' ? -sgn : sgn) * phi)
    return { p: C.clone().add(f.p.clone().sub(C).applyQuaternion(q)), T: f.T.clone().applyQuaternion(q), N: f.N.clone().applyQuaternion(q), B: f.B.clone().applyQuaternion(q) }
  }
  pt(s: number, y = 0, z = 0) { const f = this.frameAt(s); return f.p.add(f.N.multiplyScalar(y)).add(f.B.multiplyScalar(z)) }
  breaks(s0: number, s1: number, maxAng = Math.PI / 48): number[] {
    const out = [s0]
    for (const g of this.segs) {
      const a = Math.max(s0, g.s0), b = Math.min(s1, g.s0 + g.len)
      if (b <= a) continue
      const n = g.t === 'L' ? 1 : Math.max(1, Math.ceil(((b - a) / g.R) / maxAng))
      for (let i = 1; i <= n; i++) out.push(a + (b - a) * i / n)
    }
    return [...new Set(out.map(x => +x.toFixed(4)))].sort((p, q) => p - q)
  }
  marks: Record<string, number> = {}
  mark(k: string) { this.marks[k] = this.length; return this }
}
// A strip (box chain) along the path at offset (y, z(s)) in the path frame
function strip(P: Path, s0: number, s1: number, y: number, z: number | ((s: number) => number), sy: number, sz: number, k: MatKey, extra = 0): Prim[] {
  const zf = typeof z === 'number' ? () => z : z
  let bs = P.breaks(s0, s1)
  if (extra) { const add: number[] = []; for (let i = 1; i < extra; i++) add.push(s0 + (s1 - s0) * i / extra); bs = [...new Set([...bs, ...add])].sort((a, b) => a - b) }
  const out: Prim[] = []
  for (let i = 0; i < bs.length - 1; i++) {
    const a = bs[i], b = bs[i + 1]
    if (b - a < 0.5) continue
    const p0 = P.pt(a, y, zf(a)), p1 = P.pt(b, y, zf(b)), fm = P.frameAt((a + b) / 2)
    const dth = P.frameAt(a).T.angleTo(P.frameAt(b).T)
    out.push(bxm([p0.distanceTo(p1) + Math.max(sy, sz) * dth / 2 + 0.6, sy, sz], p1.clone().sub(p0), fm.N, p0.clone().add(p1).multiplyScalar(0.5), k))
  }
  return out
}
function tube(P: Path, s0: number, s1: number, y: number, z: number, r: number, k: MatKey): Prim[] {
  const bs = P.breaks(s0, s1, Math.PI / 36), out: Prim[] = []
  for (let i = 0; i < bs.length - 1; i++) {
    const a = P.pt(bs[i], y, z), b = P.pt(bs[i + 1], y, z), d = b.clone().sub(a).normalize().multiplyScalar(r * 0.09)
    out.push(cyl(a.clone().sub(d), b.clone().add(d), r, k))
  }
  return out
}
const route = (P: Path, s0: number, s1: number, y: number, z: number): V3[] => P.breaks(s0, s1, Math.PI / 24).map(s => P.pt(s, y, z).toArray() as V3)

/* ---------------- B-Line ladder pieces on a path ---------------- */
type Rail = { A: number; Bd: number; D: number }
const RAILS: Record<number, Rail & { cat: boolean }> = {
  4: { A: 106, Bd: 80, D: 38, cat: true }, 5: { A: 132, Bd: 105, D: 38, cat: false }, 6: { A: 157, Bd: 130, D: 38, cat: true }, 7: { A: 183, Bd: 156, D: 38, cat: false },
}
function railOn(P: Path, s0: number, s1: number, z: number | ((s: number) => number), r: Rail, k: MatKey, extra = 0): Prim[] {
  return [...strip(P, s0, s1, r.A / 2, z, r.A, 2.5, k, extra), ...strip(P, s0, s1, r.A - 1.5, z, 3, r.D, k, extra), ...strip(P, s0, s1, 1.5, z, 3, r.D, k, extra)]
}
// the tray's bottom: rungs (ladder), or a continuous sheet (ventilated or solid bottom trough); set per build
let BOTTOM: Bottom = 'lad', PITCH = 229
function rungAt(P: Path, s: number, zc: number, W: number, r: Rail, k: MatKey): Prim[] {
  const f = P.frameAt(s), yt = r.A - r.Bd, c = P.pt(s, yt - 1.5, zc)
  if (BOTTOM !== 'lad') {
    const out = [bxm([PITCH + 2, 2.5, W], f.T, f.N, P.pt(s, yt - 1.25, zc), k)]
    if (BOTTOM === 'vb') for (const z of [-0.3, 0, 0.3]) out.push(bxm([60, 0.6, W * 0.2], f.T, f.N, P.pt(s, yt + 0.4, zc + z * W), 'bed'))
    return out
  }
  const leg = (dx: number) => bxm([3, 22, W], f.T, f.N, P.pt(s, yt - 14, zc).add(f.T.clone().multiplyScalar(dx)), k)
  return [bxm([38, 3, W], f.T, f.N, c, k), leg(-17.5), leg(17.5)]
}
function rungsOn(P: Path, s0: number, s1: number, zc: number, W: number, r: Rail, pitch: number, k: MatKey): Prim[] {
  const out: Prim[] = []
  if (BOTTOM !== 'lad') {
    // a sheet bottom runs continuously between the rails, following the path
    const yt = r.A - r.Bd
    out.push(...strip(P, s0, s1, yt - 1.25, zc, 2.5, W, k))
    if (BOTTOM === 'vb') for (let s = s0 + 100; s < s1 - 60; s += 150) { const f = P.frameAt(s); for (const z of [-0.3, 0, 0.3]) out.push(bxm([60, 0.6, W * 0.2], f.T, f.N, P.pt(s, yt + 0.4, zc + z * W), 'bed')) }
    return out
  }
  for (let s = s0 + pitch / 2; s < s1 - 20; s += pitch) out.push(...rungAt(P, s, zc, W, r, k))
  return out
}
function splicePair(P: Path, s: number, zc: number, W: number, r: Rail, k: MatKey, expansion = false, sides = [1, -1]): { plates: Prim[]; bolts: Prim[]; nuts: Prim[] } {
  const f = P.frameAt(s), len = r.A > 140 ? 230 : 180, h = r.A > 140 ? 140 : 90
  const plates: Prim[] = [], bolts: Prim[] = [], nuts: Prim[] = []
  for (const sd of sides) {
    const zp = zc + sd * (W / 2 + 1.25 + 4)
    plates.push(bxm([len, h, 4], f.T, f.N, P.pt(s, r.A / 2, zp), k))
    for (const dx of [-0.37, -0.17, 0.17, 0.37]) for (const dy of [-0.25, 0.25]) {
      const c = P.pt(s, r.A / 2 + dy * h, zp).add(f.T.clone().multiplyScalar(dx * len))
      const out = f.B.clone().multiplyScalar(sd)
      bolts.push(cyl(c.clone().sub(out.clone().multiplyScalar(9)), c.clone().sub(out.clone().multiplyScalar(5)), 9, 'nut'))
      nuts.push(cyl(c.clone().add(out.clone().multiplyScalar(2)), c.clone().add(out.clone().multiplyScalar(9)), 8.5, 'nut'), cyl(c.clone().add(out.clone().multiplyScalar(2)), c.clone().add(out.clone().multiplyScalar(3.5)), 12, 'nut'))
      if (expansion && Math.abs(dx) > 0.2) plates.push(bxm([30, 11, 1], f.T, f.N, c.clone().add(out.clone().multiplyScalar(2.6)).add(f.T.clone().multiplyScalar(Math.sign(dx) * 2)), 'dark'))
    }
  }
  return { plates, bolts, nuts }
}
// 9G-1249 style clamp on the bottom flange, outside each rail; as a guide it leaves a gap above the flange
function flangeClamp(P: Path, s: number, zc: number, W: number, r: Rail, guide: boolean) {
  const f = P.frameAt(s), body: Prim[] = [], bolt: Prim[] = [], nut: Prim[] = []
  for (const sd of [1, -1]) {
    const zo = zc + sd * (W / 2 + 1.25 + r.D / 2 + 16)
    const top = guide ? 9 : 5.5
    body.push(bxm([57, 5, 34], f.T, f.N, P.pt(s, top, zo - sd * 4), 'nut'), bxm([57, top + 2, 5], f.T, f.N, P.pt(s, (top + 2) / 2 - 1, zo + sd * 12), 'nut'))
    if (guide) body.push(bxm([57, 2, 12], f.T, f.N, P.pt(s, 4.5, zc + sd * (W / 2 + 1.25 + r.D / 2 - 2)), 'dark'))
    const c = P.pt(s, 0, zo + sd * 2)
    bolt.push(cyl(c.clone().add(f.N.clone().multiplyScalar(-26)), c.clone().add(f.N.clone().multiplyScalar(14)), 6.3, 'nut'))
    nut.push(cyl(c.clone().add(f.N.clone().multiplyScalar(top + 2.5)), c.clone().add(f.N.clone().multiplyScalar(top + 11)), 11, 'nut'), cyl(c.clone().add(f.N.clone().multiplyScalar(-21)), c.clone().add(f.N.clone().multiplyScalar(-13)), 11, 'nut'))
  }
  return { body, bolt, nut }
}
function coverOn(P: Path, s0: number, s1: number, zc: number, W: number, r: Rail, vent: boolean, k: MatKey): Prim[] {
  const out = [...strip(P, s0, s1, r.A + 3, zc, 2, W + 52, k), ...strip(P, s0, s1, r.A - 4, zc + W / 2 + 27, 14, 2, k), ...strip(P, s0, s1, r.A - 4, zc - W / 2 - 27, 14, 2, k)]
  if (vent) for (let s = s0 + 120; s < s1 - 90; s += 260) for (const z of [-0.25, 0.25]) { const f = P.frameAt(s); out.push(bxm([70, 0.6, W * 0.16], f.T, f.N, P.pt(s, r.A + 4.2, zc + z * W), 'bed')) }
  return out
}
// Heavy-duty wrap-around cover clamp: a strap over the cover, down the rail and hooked under the bottom flange
function hdClamp(P: Path, s: number, zc: number, W: number, r: Rail): Prim[] {
  const f = P.frameAt(s), out: Prim[] = [bxm([40, 3, W + 64], f.T, f.N, P.pt(s, r.A + 6, zc), 'nut')]
  for (const sd of [1, -1]) {
    const z = zc + sd * (W / 2 + 32)
    out.push(bxm([40, r.A + 6, 3], f.T, f.N, P.pt(s, r.A / 2 + 3, z), 'nut'), bxm([40, 3, 16], f.T, f.N, P.pt(s, -1.5, z - sd * 8), 'nut'))
  }
  return out
}
// Trapeze: B22 strut channel on two all-thread rods with nuts, square washers and beam clamps above
function trapeze(c: THREE.Vector3, along: THREE.Vector3, len: number, rodTop: number) {
  const a = along.clone().normalize(), chan: Prim[] = [], rods: Prim[] = [], hw: Prim[] = [], clamps: Prim[] = []
  chan.push(bxm([len, 41, 41], a, Y, c.clone().add(v(0, -20.5, 0)), 'pre'), bxm([len - 30, 1, 14], a, Y, c.clone().add(v(0, 0.3, 0)), 'dark'))
  for (const sd of [1, -1]) {
    const rp = c.clone().add(a.clone().multiplyScalar(sd * (len / 2 - 70)))
    rods.push(cyl(v(rp.x, c.y - 70, rp.z), v(rp.x, rodTop, rp.z), 6.35, 'nut'))
    hw.push(bxm([41, 5, 41], a, Y, rp.clone().add(v(0, 3, 0)), 'nut'), cw(rp.x, c.y + 11, rp.z, 'y', 11, 11, 'nut'), bxm([41, 5, 41], a, Y, rp.clone().add(v(0, -44, 0)), 'nut'), cw(rp.x, c.y - 55, rp.z, 'y', 11, 11, 'nut'))
    clamps.push(bw(rp.x, rodTop + 8, rp.z, 70, 16, 60, 'nut'), cw(rp.x, rodTop - 6, rp.z, 'y', 11, 11, 'nut'))
  }
  return { chan, rods, hw, clamps }
}
const bbox = (ps: Prim[]) => {
  const b = new THREE.Box3()
  for (const p of ps) { const e = p.t === 'b' ? v(p.s[0] / 2, p.s[1] / 2, p.s[2] / 2) : v(p.r, p.h / 2, p.r); for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) b.expandByPoint(v(sx * e.x, sy * e.y, sz * e.z).applyMatrix4(p.m)) }
  return b
}
export { bbox }

/* ---------------- the system ---------------- */
const pad2 = (n: number) => String(n).padStart(2, '0')
const IN = 25.4
export type System = { parts: SysPart[]; checks: Check3D[]; spec: SysSpec; sizes: Record<string, number> }

export function buildSystem(spec0: Partial<SysSpec> = {}): System {
  const sp: SysSpec = { ...SYS_DEFAULT, ...spec0 }
  sp.w = [12, 18, 24, 30, 36].includes(sp.w) ? sp.w : sp.w < 12 ? 12 : sp.w > 36 ? 36 : 24
  const sy: TraySys = sp.sys ?? 'ST'
  if (sy !== 'ST' && !SYS_SERIES[sy].some(x => x.id === sp.series)) Object.assign(sp, SYS_START[sy])
  sp.rad = SYS_RAD[sy].includes(sp.rad) ? sp.rad : SYS_RAD[sy].includes(24) ? 24 : SYS_RAD[sy][0]
  const r0 = RAILS[sp.rail] ?? RAILS[6], W = sp.w * IN, R = sp.rad * IN, tan = 76, pitch = sp.rung * IN
  const bot: Bottom = sp.bottom ?? 'lad'; BOTTOM = bot; PITCH = pitch
  const rc = bot === 'lad' ? pad2(sp.rung) : bot.toUpperCase()
  const k: MatKey = sy === 'AL' || sy === 'KR' ? 'al' : sy === 'SS' ? 'ss' : sy === 'FG' ? 'frp' : sp.tint ?? (sp.finish === 'G' ? 'tray' : 'pre'), fin = sp.finish === 'G' ? 'G' : 'ZN', F = sp.finish
  const sser = sy === 'ST' ? null : SYS_SERIES[sy].find(x => x.id === sp.series) ?? null
  if (sser) sp.rail = sser.rail
  const dim = SER_DIM[`${sy}:${sp.series}`]
  const r = dim ? { ...r0, A: Math.round(dim[0] * IN), Bd: Math.round(dim[1] * IN), cat: true } : r0
  const lenIn = sser ? (sp.len && sser.lens.includes(sp.len) ? sp.len : sser.lens[0])
    : sp.len && [120, 144, 240, 288, 300, 360].includes(sp.len) ? sp.len : sp.series.startsWith('2') ? 144 : 240
  const PN0 = {
    str: `${sp.series}${F}${rc}-${pad2(sp.w)}-${lenIn}`, str12: `${sp.series}${F}${rc}-12-${lenIn}`, ins: `346${F}${pad2(9)}-12-240`,
    vo: `${sp.rail}${F}-${pad2(sp.w)}-90VO${sp.rad}`, ht: `${sp.rail}${F}-${pad2(sp.w)}-HT${sp.rad}`, hb: `${sp.rail}${F}-${pad2(sp.w)}-90HB${sp.rad}`,
    red: `${sp.rail}${F}-${pad2(sp.w)}-RR12`, vo2: `${sp.rail}${F}-12-90VO24`, spl: `9${fin}-800${sp.rail}`, spl4: `9${fin}-8004`, exp: `9${fin}-801${sp.rail}`,
    hold: `9${fin}-1249HD`, guide: `9${fin}-1249`, cov: `${sp.cover === 'solid' ? '80' : '81'}${sp.series.startsWith('2') ? '2' : '3'}${F === 'G' ? 'G18' : 'P'}-${pad2(sp.w)}-${F === 'G' ? 72 : 144}`,
    fcov: `${sp.cover === 'solid' ? '80' : '81'}2${F}-${pad2(sp.w)}-90HB${sp.rad}`, hd: `9${F}-${pad2(sp.w)}-90${sp.rail}4`, cov2: `803${F === 'G' ? 'G18' : 'P'}-12-${F === 'G' ? 72 : 144}`, hd2: `9${F}-12-9044`,
    jump: '99-N1',
  }
  // other systems: the same parts numbered by their own catalogue section; '' = no number in the catalogue for this
  // part of this system (shown as "confirm"), never borrowed from steel
  const w2 = pad2(sp.w), ct = sp.cover === 'solid' ? '80' : '81', fx = (pre: string) => ({
    vo: `${pre}-${w2}-90VO${sp.rad}`, ht: `${pre}-${w2}-HT${sp.rad}`, hb: `${pre}-${w2}-90HB${sp.rad}`, red: `${pre}-${w2}-RR12`, vo2: `${pre}-12-90VO24` })
  const G6 = sp.ss ?? 'SS6'
  const MAT_EN: Partial<Record<TraySys, string>> = { AL: 'aluminium', SS: `${G6 === 'SS4' ? '304' : '316'} stainless steel`, FG: 'GRP, vinyl ester resin', KR: 'aluminium' }
  const MAT_AR: Partial<Record<TraySys, string>> = { AL: 'ألمنيوم', SS: `فولاذ مقاوم للصدأ ${G6 === 'SS4' ? '304' : '316'}`, FG: 'GRP براتنج فينيل إستر', KR: 'ألمنيوم' }
  const PN: typeof PN0 = sy === 'AL' ? { ...PN0, // I-3..I-25, L-3
    str: `${sp.series}A${rc}-${w2}-${lenIn}`, str12: `${sp.series}A${rc}-12-${lenIn}`, ...fx(`${sp.rail}A`),
    spl: `9A-100${sp.rail}`, exp: `9A-101${sp.rail}`, hold: '9G-1249HD', guide: '9G-1249',
    cov: `${ct}7A-${w2}-144`, fcov: `${ct}7A-${w2}-90HB${sp.rad}`, hd: `9A-${w2}-90${sp.rail}4` }
    : sy === 'SS' ? { ...PN0, // K-3..K-17, L-3 (316 for offshore and coastal plant)
      str: `${sp.series}${G6}${rc}-${w2}-${lenIn}`, str12: `${sp.series}${G6}${rc}-12-${lenIn}`, ...fx(`${sp.rail}${G6}`),
      spl: `9${G6}-800${sp.rail}`, exp: `9${G6}-801${sp.rail}`, hold: `9${G6}-1249HD`, guide: `9${G6}-1249`,
      cov: `${ct}3${G6}-${w2}-144`, fcov: `${ct}2${G6}-${w2}-90HB${sp.rad}`, hd: `9${G6}-${w2}-90${sp.rail}4` }
    : sy === 'FG' ? { ...PN0, // M-13, M-14, M-26, M-31 (vinyl ester FV for corrosive plant)
      str: `${sp.series}FV${rc}-${w2}-${lenIn}`, str12: `${sp.series}FV${rc}-12-${lenIn}`, ...fx(`${sp.rail}FV${bot === 'lad' ? '' : 'SB'}`),
      spl: `9FV-800${sp.rail}SS6`, exp: `9FV-801${sp.rail}SS6`, hold: `9SS6-1247-${sp.rail}`, guide: `9SS6-1248-${sp.rail}`,
      cov: '', fcov: '', hd: '', jump: '' }
    : sy === 'S1' ? { ...PN0, // H-3..H-26: fitting prefix 1 + height code (4 = 148 … 7 = 176) + finish
      str: `${sp.series}${F}${rc}-${w2}-${lenIn}`, str12: `${sp.series}${F}${rc}-12-${lenIn}`, ...fx(`1${sp.rail}${F}`),
      spl: `9${fin}-400${sp.rail}`, exp: `9${fin}-401${sp.rail}`, hold: '9ZN-1204', guide: '9ZN-1204',
      cov: `${ct}1${F === 'G' ? 'G18' : 'P'}-${w2}-${F === 'G' ? 72 : 144}`, fcov: '', hd: '' }
    : sy === 'KR' ? { ...PN0, // KR-3, KR-5, KR-6, KR-7, KR-17
      str: `${sp.series}${rc}-${w2}-${lenIn}`, str12: `${sp.series}${rc}-12-${lenIn}`, ...fx(`KR${sp.rail}A${bot === 'lad' ? '09' : 'SB'}`), red: '',
      spl: `KR${sp.rail}A-SSP`, exp: `KR${sp.rail}A-ESP`, hold: '9ZN-1204', guide: '9ZN-1204', jump: '99-30',
      cov: '', fcov: '', hd: '' }
    : PN0
  const Y1 = 3000, Y2 = 3900, z0 = -450, Wb = 12 * IN, hasRed = sp.w > 12
  const parts: SysPart[] = [], checks: Check3D[] = []
  const add = (p: SysPart) => { parts.push(p); return p }

  /* ---- main route path: rail-bottom centreline, from the trench outlet up the riser and along tier 1 ---- */
  const xr = -500 - tan - R, yRiserTop = Y1 - R - tan
  const Lt = W + 2 * R + 2 * tan, xt0 = 3150, xb = xt0 + Lt / 2, xt1 = xt0 + Lt
  const xh0 = Math.max(6300, xt1 + 300), Rc = R + W / 2, outLeg = 2300
  const xtExtra = 6000 - xt1 > 610 ? xt1 + 250 : 0 // secondary beam when the tee's far end is far from the next rack beam
  const start: Frame = { p: v(xr, 0, z0), T: Y.clone(), N: v(-1, 0, 0), B: Z.clone() }
  const M = new Path(start)
  M.add({ t: 'L', len: yRiserTop }).mark('riserEnd').add({ t: 'L', len: tan }).add({ t: 'P', ang: -90, R }).add({ t: 'L', len: tan }).mark('h0')
  const sx = (x: number) => M.marks.h0 + (x + 500)
  M.add({ t: 'L', len: xh0 - -500 }).mark('hb0').add({ t: 'L', len: tan }).add({ t: 'Y', ang: -90, R: Rc }).add({ t: 'L', len: tan }).mark('hb1').add({ t: 'L', len: outLeg }).mark('end')
  const sRiser0 = 300, sTee0 = sx(xt0), sTee1 = sx(xt1)
  const sJq = sx(750), sJx = sx(2700)

  /* ---- branch path: same start, turns at the tee into the motor branch, then drops ---- */
  const brList: PS[] = M.segs.slice(0, 4).map(g => ({ ...g } as PS))
  const xf = xb - W / 2 - R // fillet centre x
  const Lred = hasRed ? 610 : 0, zTeeEnd = z0 + W / 2 + R + tan
  const zVO = Math.max(1800, zTeeEnd + Lred + 400), Rb = 24 * IN, yDropEnd = 1500
  const BPsegs: PS[] = [...brList, { t: 'L', len: xf - -500 }, { t: 'Y', ang: 90, R: W / 2 + R }, { t: 'L', len: tan }]
  const BP = new Path(start, BPsegs); BP.mark('teeEnd')
  if (hasRed) BP.add({ t: 'L', len: Lred }); BP.mark('redEnd')
  BP.add({ t: 'L', len: zVO - (zTeeEnd + Lred) }).mark('vo0').add({ t: 'L', len: tan }).add({ t: 'P', ang: -90, R: Rb }).add({ t: 'L', len: tan }).mark('vo1')
  const dropLen = (Y1 - tan - Rb - tan) - yDropEnd
  BP.add({ t: 'L', len: dropLen }).mark('dropEnd')
  const zc = (W - Wb) / 2 // narrow branch centre, offset in the branch frame (offset reducer keeps one rail straight)
  const brSeg = (extra: PS[]) => new Path(start, [...BP.segs.map(g => ({ ...g } as PS)), ...extra])

  /* ================= STRUCTURE ================= */
  {
    const cols: Prim[] = [], b1: Prim[] = [], b2: Prim[] = [], gir: Prim[] = [], base: Prim[] = []
    for (const x of [0, 6000]) for (const z of [-1500, 1500]) {
      cols.push(...hbeam(v(x, 0, z), v(x, 4400, z), X, 200, 200, 15, 9, 'struct'))
      base.push(bw(x, 15, z, 420, 30, 420, 'struct'), bw(x, -20, z, 560, 40, 560, 'grout'), ...[-1, 1].flatMap(a => [-1, 1].map(b => cw(x + a * 160, 45, z + b * 160, 'y', 12, 60, 'nut'))))
    }
    for (const x of [0, 3000, 6000]) {
      b1.push(...hbeam(v(x, Y1 - 95, -1600), v(x, Y1 - 95, 1600), Y, 190, 200, 10, 6.5, 'struct'))
      b2.push(...hbeam(v(x, Y2 - 95, -1600), v(x, Y2 - 95, 1600), Y, 190, 200, 10, 6.5, 'struct'))
    }
    for (const z of [-1500, 1500]) for (const yy of [Y1, Y2]) gir.push(...hbeam(v(-100, yy - 95, z), v(6100, yy - 95, z), Y, 190, 200, 10, 6.5, 'struct'))
    add({ id: 'rack', grp: 'struct', src: 'approx', n: ['Pipe rack steel (existing)', 'هيكل حامل الأنابيب (قائم)'],
      d: ['The plant\'s structural pipe rack: portal bents every 6 m, cross beams every 3 m, two tiers. Cable tray runs on its own tier, usually above or beside the pipes, and is laid on the beams rather than hung from them. The tray must be designed for the span the rack gives it, here 3 m.',
        'حامل الأنابيب الإنشائي في المصنع: إطارات كل 6 م وعوارض عرضية كل 3 م على طابقين. تمتد حوامل الكابلات على طابق خاص بها، فوق الأنابيب أو بجانبها عادةً، وتُوضع على العوارض بدلاً من تعليقها. يجب أن يُصمَّم الحامل للبحر الذي يتيحه الهيكل، وهو هنا 3 م.'],
      facts: [['Support spacing (tray span)', 'تباعد الدعامات (البحر)', '3.0 m'], ['Tier 1, power', 'الطابق 1، القوى', `top of steel +${Y1 / 1000} m`], ['Tier 2, instruments', 'الطابق 2، الأجهزة', `top of steel +${Y2 / 1000} m`], ['Clear height between tiers', 'الارتفاع الحر بين الطابقين', `${Math.round(Y2 - 190 - Y1 - r.A)} mm`]],
      rules: [['Choose the tray series from the load table at the rack\'s span; a longer span needs a heavier series.', 'اختر سلسلة الحامل من جدول الأحمال عند بحر الهيكل؛ البحر الأطول يحتاج سلسلة أثقل.'], ['Keep working space above each tray so cables can be pulled and inspected (about 300 mm is common practice).', 'اترك فراغ عمل فوق كل حامل لسحب الكابلات وفحصها (نحو 300 مم ممارسة شائعة).']],
      kids: [
        { id: 'cols', n: ['Columns', 'الأعمدة'], d: ['H-section columns of the portal bents.', 'أعمدة بمقطع H لإطارات الحامل.'], g: cols, ex: [0, 0, 0] },
        { id: 'b1', n: ['Tier 1 beams', 'عوارض الطابق 1'], d: ['Cross beams that carry the power tray every 3 m.', 'عوارض عرضية تحمل حامل القوى كل 3 م.'], g: b1, ex: [0, -350, 0] },
        { id: 'b2', n: ['Tier 2 beams', 'عوارض الطابق 2'], d: ['Cross beams of the instrument tier.', 'عوارض طابق الأجهزة.'], g: b2, ex: [0, 450, 0] },
        { id: 'gir', n: ['Longitudinal girders', 'العوارض الطولية'], d: ['Tie the bents together and carry the intermediate beams.', 'تربط الإطارات وتحمل العوارض الوسطية.'], g: gir, ex: [0, 0, 0] },
        { id: 'base', n: ['Base plates, anchors and grout', 'ألواح القاعدة والمراسي والحشو'], d: ['Civil interface: anchor bolts cast into the foundation.', 'واجهة الأعمال المدنية: مسامير تثبيت مصبوبة في الأساس.'], g: base, ex: [0, -200, 0] },
      ] })
    const xs = hbeam(v(2400, Y1 - 75, -1500), v(2400, Y1 - 75, 1500), Y, 150, 150, 9, 6, 'struct')
    const zs = hbeam(v(3000, Y1 - 75, zTeeEnd + 250), v(6000, Y1 - 75, zTeeEnd + 250), Y, 150, 150, 9, 6, 'struct')
    const xt = xtExtra ? hbeam(v(xtExtra, Y1 - 75, -1500), v(xtExtra, Y1 - 75, 1500), Y, 150, 150, 9, 6, 'struct') : []
    add({ id: 'secsteel', grp: 'struct', src: 'approx', n: ['Secondary steel for tray supports', 'فولاذ ثانوي لدعامات الحامل'],
      d: ['Extra beams added only for the cable tray, because the rack beams are not where the rules need a support: one so both sides of the expansion joint are supported within 600 mm, one under the tee\'s branch end. Agree them early with the structural engineer.',
        'عوارض إضافية تُركّب للحامل فقط، لأن عوارض الهيكل ليست حيث تتطلب القواعد دعامة: واحدة ليُدعم جانبا وصلة التمدد ضمن 600 مم، وأخرى تحت نهاية فرع الوصلة T. اتفق عليها مبكراً مع المهندس الإنشائي.'],
      facts: [['Why', 'السبب', 'NEMA VE 2 support locations']],
      kids: [
        { id: 'xs', n: ['Beam at the expansion joint', 'عارضة عند وصلة التمدد'], d: ['Puts a support 300 mm from the joint on the left; the rack beam at 3 m is 300 mm on the right.', 'تضع دعامة على بعد 300 مم يسار الوصلة؛ وعارضة الهيكل عند 3 م على بعد 300 مم يمينها.'], g: xs, ex: [0, -300, 0] },
        { id: 'zs', n: ['Beam under the tee branch', 'عارضة تحت فرع الوصلة T'], d: ['Supports the branch end of the tee within 600 mm.', 'تدعم نهاية فرع الوصلة T ضمن 600 مم.'], g: zs, ex: [0, -300, 0] },
        ...(xt.length ? [{ id: 'xt', n: ['Beam at the tee end', 'عارضة عند طرف الوصلة T'] as Tx, d: ['This tee is shorter than the 3 m bay, so its far end needs its own support.', 'هذه الوصلة أقصر من بحر 3 م، فيحتاج طرفها البعيد دعامة خاصة.'] as Tx, g: xt, ex: [0, -300, 0] as V3 }] : []),
      ] })
  }
  // overhead platform steel for the trapezes around the horizontal bend
  const xc = xh0 + tan + Rc, zEnd = z0 - Rc - tan, s45 = M.marks.hb0 + tan + Rc * Math.PI / 4
  const p45 = M.pt(s45), Ltr45 = Math.round((W + 60) / Math.SQRT1_2 + 300), yTop = 4700
  const zTo1 = zEnd - 400, zTo2 = zEnd - 1900, chanOut = Math.round(W + 300)
  {
    const g: Prim[] = []
    for (const x of [xc - chanOut / 2 + 70, xc + chanOut / 2 - 70]) g.push(...hbeam(v(x, yTop + 75, 300), v(x, yTop + 75, zTo2 - 500), Y, 150, 150, 9, 6, 'struct'))
    g.push(...hbeam(v(p45.x - Ltr45 / 2 - 150, yTop + 75, p45.z), v(xc + chanOut / 2 - 70, yTop + 75, p45.z), Y, 150, 150, 9, 6, 'struct'))
    add({ id: 'platform', grp: 'struct', src: 'approx', n: ['Platform steel overhead (existing, shown cut)', 'فولاذ المنصة العلوي (قائم، مقطوع في الرسم)'],
      d: ['Beyond the rack the run turns under a platform. There is no beam below, so the tray is hung on trapezes from the steel above with beam clamps: no drilling or welding, which on a live plant needs a hot-work permit.',
        'بعد الحامل ينعطف المسار تحت منصة. لا توجد عارضة تحته، فيُعلَّق الحامل على أراجيح من الفولاذ العلوي بمشابك عوارض: بلا ثقب ولا لحام، فاللحام في مصنع عامل يحتاج تصريح عمل ساخن.'],
      kids: [{ id: 'beams', n: ['Platform beams', 'عوارض المنصة'], d: ['Existing structure the trapeze rods hang from.', 'الهيكل القائم الذي تتدلى منه قضبان الأراجيح.'], g, ex: [0, 250, 0] }] })
  }
  {
    const g: Prim[] = [bw(xr - r.A / 2 + 0, 150, z0, 900, 300, Math.max(900, W + 300), 'conc')]
    g.push(bw(xr - r.A / 2, 302, z0, 760, 4, W + 120, 'dark'))
    add({ id: 'trench', grp: 'struct', src: 'approx', n: ['Trench outlet (civil)', 'مخرج الخندق (أعمال مدنية)'],
      d: ['Cables come up from the buried trench or duct bank here, from the substation. Seal the opening against water and, in a classified area, against gas reaching the substation.',
        'تخرج الكابلات هنا من الخندق المدفون أو مجموعة القنوات القادمة من المحطة الفرعية. أحكم إغلاق الفتحة ضد الماء، وفي المنطقة المصنفة ضد وصول الغاز إلى المحطة.'],
      kids: [{ id: 'conc', n: ['Concrete outlet', 'مخرج خرساني'], d: ['Kerb and cover around the cable exit.', 'حافة وغطاء حول مخرج الكابلات.'], g, ex: [0, -150, 0] }] })
  }

  /* ================= TRAY: straight sections ================= */
  const ladder = (P: Path, a: number, b: number, zc2 = 0, W2 = W, rr: Rail = r, kk: MatKey = k) => ({
    railL: railOn(P, a, b, zc2 + W2 / 2 + 1.25, rr, kk), railR: railOn(P, a, b, zc2 - W2 / 2 - 1.25, rr, kk), rungs: rungsOn(P, a, b, zc2, W2, rr, pitch, kk),
  })
  const sH0 = M.marks.h0
  {
    const l = ladder(M, sH0, sJq)
    add({ id: 's1', grp: 'tray', src: 'cat', pn: PN.str, n: bot === 'lad' ? [`Ladder straight section, ${PN.str}`, `مقطع سلّم مستقيم، ${PN.str}`] : bot === 'vb' ? [`Ventilated trough straight section, ${PN.str}`, `مقطع حوضي مهوّى مستقيم، ${PN.str}`] : [`Solid bottom trough straight section, ${PN.str}`, `مقطع حوضي مصمت القاع مستقيم، ${PN.str}`],
      d: [`${sy === 'KR' ? 'KwikRail' : 'Series'} ${sp.series} ${sy === 'ST' || sy === 'S1' ? 'steel ladder' : (MAT_EN[sy] ?? '') + ' ladder'}, ${sy === 'ST' || sy === 'S1' ? (sp.finish === 'G' ? 'hot-dip galvanized after fabrication (G) for outdoor plant' : 'pre-galvanized (P), indoor and dry areas only') : sy === 'FG' ? 'non-conductive and corrosion-proof, so it is not an earth conductor: run a separate earth cable' : sy === 'SS' ? 'for offshore and highly corrosive plant' : 'light and corrosion-resistant'}, ${sp.w} in inside width, ${sp.rung} in rung spacing, ${lenIn / 12} ft catalog length (drawn shorter so every joint fits in view). Each section comes with one pair of splice plates.`,
        `${sy === 'ST' || sy === 'S1' ? 'سلّم فولاذي' : 'سلّم ' + (MAT_AR[sy] ?? '')} من السلسلة ${sp.series}، ${sy !== 'ST' && sy !== 'S1' ? (sy === 'FG' ? 'غير موصل ولا يصدأ، فلا يُعد موصل تأريض: مدّ كابل تأريض منفصلاً' : sy === 'SS' ? 'للمواقع البحرية وشديدة التآكل' : 'خفيف ومقاوم للتآكل') : sp.finish === 'G' ? 'مجلفن بالغمس الساخن بعد التصنيع (G) للمواقع الخارجية' : 'مجلفن مسبقاً (P) للأماكن الداخلية الجافة فقط'}، عرض داخلي ${sp.w} بوصة، تباعد الدرجات ${sp.rung} بوصة، طول الكتالوج ${lenIn / 12} قدماً (مرسوم أقصر لتظهر كل الوصلات). يأتي كل مقطع مع زوج ألواح وصل.`],
      facts: [['Part number', 'رقم القطعة', PN.str], ['Inside width', 'العرض الداخلي', `${sp.w} in (${Math.round(W)} mm)`], ...(sy === 'ST' ? [['Overall width', 'العرض الكلي', `${sp.w + 1.375} in`] as Fact] : sy === 'KR' ? [['Overall width', 'العرض الكلي', `${sp.w + 1.5} in`] as Fact] : []), ['Side rail height', 'ارتفاع الجانب', `${r.A} mm${r.cat ? '' : ' (approx.)'}`], ['Loading depth', 'عمق التحميل', `${r.Bd} mm`], ['Rung spacing', 'تباعد الدرجات', `${sp.rung} in (${Math.round(pitch)} mm)`], ['Catalog length', 'طول الكتالوج', `${lenIn / 12} ft`]],
      rules: [['Read the series from the load table: load per metre at the support span, safety factor 1.5 (NEMA BI 50015).', 'اقرأ السلسلة من جدول الأحمال: الحمل لكل متر عند بحر الدعامات بمعامل أمان 1.5 (NEMA BI 50015).'], ['Section length must be at least the span, and only one splice should fall between two supports.', 'يجب ألا يقل طول المقطع عن البحر، وألا تقع أكثر من وصلة واحدة بين دعامتين.'], ['9 in or wider rung spacing for large power cables; 6 in for small control cables that would sag.', 'تباعد 9 بوصات أو أكثر لكابلات القوى الكبيرة؛ و6 بوصات لكابلات التحكم الصغيرة التي قد تتدلى.']],
      kids: [
        { id: 'railL', n: ['Side rail, near side', 'القضيب الجانبي القريب'], d: [`I-beam side rail, ${r.A} mm high, 14 gauge for series 464. It carries the load to the supports and is the earth path.`, `قضيب جانبي بمقطع I بارتفاع ${r.A} مم. ينقل الحمل إلى الدعامات وهو مسار التأريض.`], g: l.railL, ex: [0, 0, 260] },
        { id: 'railR', n: ['Side rail, far side', 'القضيب الجانبي البعيد'], d: ['The second rail. Cables sit between the rails on the rungs, below the rail top by the loading depth.', 'القضيب الثاني. تستقر الكابلات بين القضيبين على الدرجات، أسفل حافة القضيب بعمق التحميل.'], g: l.railR, ex: [0, 0, -260] },
        { id: 'rungs', n: bot === 'lad' ? ['Rungs', 'الدرجات'] : ['Trough bottom', 'قاع الحوض'], d: bot !== 'lad' ? [bot === 'vb' ? 'A ventilated bottom sheet instead of rungs: it supports small cables along their whole length and still lets heat and water out through its openings.' : 'A solid bottom sheet instead of rungs: full support and shielding for small or many cables, but it holds heat and water, so check the cable rating and drainage.', bot === 'vb' ? 'قاع مهوّى بدل الدرجات: يسند الكابلات الصغيرة على طولها ويسمح بخروج الحرارة والماء من فتحاته.' : 'قاع مصمت بدل الدرجات: سند وحماية كاملان للكابلات الصغيرة أو الكثيرة، لكنه يحبس الحرارة والماء، فتحقق من تقنين الكابلات والتصريف.'] : [`Channel rungs welded to the rails every ${sp.rung} in. Their flat top supports the cables; the open ladder lets heat out and water through.`, `درجات بمقطع قناة ملحومة بالقضبان كل ${sp.rung} بوصات. سطحها المستوي يحمل الكابلات، والسلّم المفتوح يسمح بخروج الحرارة ومرور الماء.`], g: l.rungs, ex: [0, 320, 0] },
      ] })
    const segs: [string, Tx, number, number][] = [['s2', ['Section to the expansion joint', 'المقطع حتى وصلة التمدد'], sJq, sJx], ['s3', ['Short field-cut section to the tee', 'مقطع قصير مقصوص في الموقع حتى الوصلة T'], sJx, sTee0], ['s4', ['Section between tee and bend', 'المقطع بين الوصلة T والانحناء'], sTee1, M.marks.hb0], ['s5', ['Outgoing leg', 'المسار الخارج'], M.marks.hb1, M.marks.end]]
    add({ id: 'straights', grp: 'tray', src: 'cat', pn: PN.str, n: ['More straight sections, same part number', 'مقاطع مستقيمة أخرى بنفس رقم القطعة'],
      d: ['The rest of the run. Short pieces are cut on site from a full section; seal every cut edge of galvanized steel with zinc-rich paint.', 'بقية المسار. تُقص القطع القصيرة في الموقع من مقطع كامل؛ اطلِ كل حافة مقصوصة من الفولاذ المجلفن بطلاء غني بالزنك.'],
      rules: [['Order by run length ÷ catalog length, rounded up, plus offcuts for field cuts.', 'اطلب بقسمة طول المسار على طول الكتالوج مقرباً للأعلى، مع حساب بقايا القص.']],
      kids: segs.map(([id, n, a, b]) => { const q = ladder(M, a, b); return { id, n, d: ['Same ladder, same splice plates.', 'نفس السلّم ونفس ألواح الوصل.'], g: [...q.railL, ...q.railR, ...q.rungs], ex: [0, 120, 0] } }) })
    const q = ladder(M, sRiser0, M.marks.riserEnd)
    const straps: Prim[] = []
    for (let s = sRiser0 + 250; s < M.marks.riserEnd; s += 450) { const f = M.frameAt(s); straps.push(bxm([12, 70, W - 40], f.T, f.N, M.pt(s, r.A - r.Bd + 40, 0), 'dark')) }
    add({ id: 'riser', grp: 'tray', src: 'cat', pn: PN.str, n: ['Vertical riser', 'الصاعد العمودي'],
      d: ['The same ladder standing vertical, carrying the cables up from the trench to the rack. On vertical runs the cables must be fastened to the rungs, because their own weight would pull them down and load the bend at the top.',
        'نفس السلّم واقفاً عمودياً يحمل الكابلات من الخندق إلى الحامل. في المسارات العمودية يجب ربط الكابلات بالدرجات، لأن وزنها يسحبها للأسفل ويحمّل الانحناء في الأعلى.'],
      facts: [['Rise', 'الارتفاع', `${((M.marks.riserEnd - sRiser0) / 1000).toFixed(2)} m + bend`]],
      rules: [['Fasten cables to transverse members on vertical runs (NEC 392.30(B)).', 'اربط الكابلات بالدرجات في المسارات العمودية (NEC 392.30(B)).'], ['Rungs face the cables; the back of the riser is fixed to the support post.', 'الدرجات باتجاه الكابلات؛ وظهر الصاعد مثبت إلى عمود الدعم.']],
      kids: [{ id: 'lad', n: ['Riser ladder', 'سلّم الصاعد'], d: ['Straight section, same part number as the run.', 'مقطع مستقيم بنفس رقم قطعة المسار.'], g: [...q.railL, ...q.railR, ...q.rungs], ex: [-250, 0, 0] },
        { id: 'straps', n: ['Cable straps', 'أربطة الكابلات'], d: ['Stainless steel straps or cleats every few rungs hold the cables on the vertical run.', 'أربطة أو مشابك من الفولاذ المقاوم للصدأ كل بضع درجات تثبت الكابلات في المسار العمودي.'], g: straps, ex: [-500, 0, 0] }] })
    // branch narrow straight and drop
    const sb0 = BP.marks.redEnd, sb1 = BP.marks.vo0, sd0 = BP.marks.vo1, sd1 = BP.marks.dropEnd
    const nb = ladder(BP, sb0, sb1, zc, Wb), nd = ladder(BP, sd0, sd1, zc, Wb)
    add({ id: 'branch', grp: 'tray', src: 'cat', pn: PN.str12, n: [`Branch ladder 12 in, ${PN.str12}`, `سلّم الفرع 12 بوصة، ${PN.str12}`],
      d: ['After the reducer the motor branch is 12 in wide: enough for its few cables with space to spare. It crosses the rack girder, then drops to the equipment.', 'بعد المصغّر يصبح فرع المحرك بعرض 12 بوصة: يكفي كابلاته القليلة مع فائض. يعبر العارضة الطولية ثم ينزل إلى المعدات.'],
      kids: [{ id: 'flat', n: ['Horizontal branch', 'الفرع الأفقي'], d: ['Rests on the rack girder.', 'يرتكز على العارضة الطولية.'], g: [...nb.railL, ...nb.railR, ...nb.rungs], ex: [0, 200, 0] },
        { id: 'drop', n: ['Vertical drop', 'النزول العمودي'], d: ['Brings the cables down beside the equipment, fixed to a post.', 'يُنزل الكابلات بجانب المعدات، مثبتاً إلى عمود.'], g: [...nd.railL, ...nd.railR, ...nd.rungs], ex: [0, 0, 250] }] })
  }

  /* ================= FITTINGS ================= */
  {
    const a = M.marks.riserEnd, b = M.marks.h0, l = ladder(M, a, b)
    add({ id: 'vo', grp: 'fit', src: 'cat', pn: PN.vo, n: [`90° vertical outside bend, ${PN.vo}`, `انحناء رأسي خارجي 90°، ${PN.vo}`],
      d: [`Turns the run from the riser onto the rack: going along the tray from the rack, it bends downward, so the cables ride over the outside of the curve. ${sp.rad} in inside radius with 3 in straight tangents at both ends; one pair of splice plates included.`,
        `يحوّل المسار من الصاعد إلى الحامل: بالسير من الحامل ينحني إلى الأسفل، فتمر الكابلات على الجهة الخارجية للمنحنى. نصف قطر داخلي ${sp.rad} بوصة مع امتدادات مستقيمة 3 بوصات في الطرفين؛ ومعه زوج ألواح وصل.`],
      facts: [['Part number', 'رقم القطعة', PN.vo], ['Code', 'الترميز', `${PN.vo.split('-')[0]} = prefix (${sy === 'KR' ? 'KwikRail, ' : ''}${sp.rail} in rail, ${MAT_EN[sy] ?? (F === 'G' ? 'HDGAF steel' : 'pre-galvanized steel')}${sy === 'KR' ? ', 9 in rung ladder' : ''}) · ${pad2(sp.w)} = width · 90 = angle · VO = vertical outside · ${sp.rad} = radius in`], ['Inside radius', 'نصف القطر الداخلي', `${sp.rad} in (${Math.round(R)} mm)`], ['Largest cable', 'أكبر كابل', '3/C 500 kcmil, 57 mm']],
      rules: [['Radius at least the cable maker\'s minimum bending radius: 12 × 57 mm = 684 mm here.', 'يجب ألا يقل نصف القطر عن أدنى نصف قطر انحناء للكابل: 12 × 57 مم = 684 مم هنا.'], ['Fittings are chosen by rail height, not series: any 6 in series uses 6-prefix fittings.', 'تُختار القطع الخاصة حسب ارتفاع القضيب لا السلسلة: كل سلسلة 6 بوصات تستخدم قطعاً بالبادئة 6.'], ['VO goes down from horizontal; VI goes up (cables on the inside).', 'VO ينزل من الأفقي؛ وVI يصعد (الكابلات في الداخل).']],
      kids: [{ id: 'outer', n: ['Curved rail, near side', 'القضيب المنحني القريب'], d: ['Formed side rail; its inside edge sets the radius.', 'قضيب جانبي مشكّل؛ حافته الداخلية تحدد نصف القطر.'], g: l.railL, ex: [0, 0, 280] },
        { id: 'inner', n: ['Curved rail, far side', 'القضيب المنحني البعيد'], d: ['Matching rail on the other side.', 'القضيب المقابل في الجهة الأخرى.'], g: l.railR, ex: [0, 0, -280] },
        { id: 'rungs', n: ['Rungs on the curve', 'الدرجات على المنحنى'], d: ['Cables bend over these: a sharp rung edge on a tight radius can damage the sheath.', 'تنحني الكابلات فوقها: حافة درجة حادة على نصف قطر ضيق قد تتلف الغلاف.'], g: l.rungs, ex: [-300, 200, 0] }] })
  }
  {
    // horizontal tee: main straight with the branch side opened, two fillet rails, branch mouth rungs and tangents
    const sa = sTee0, sb = sTee1, gapA = sx(xb - W / 2 - R), gapB = sx(xb + W / 2 + R)
    const far = railOn(M, sa, sb, -W / 2 - 1.25, r, k)
    const near = [...railOn(M, sa, gapA, W / 2 + 1.25, r, k), ...railOn(M, gapB, sb, W / 2 + 1.25, r, k)]
    const F1 = new Path({ p: v(xf, Y1, z0 + W / 2 + 1.25), T: X.clone(), N: Y.clone(), B: Z.clone() }, [{ t: 'Y', ang: 90, R: R - 1.25 }, { t: 'L', len: tan }])
    const F2 = new Path({ p: v(xb + W / 2 + 1.25, Y1, z0 + W / 2 + R + tan), T: v(0, 0, -1), N: Y.clone(), B: X.clone() }, [{ t: 'L', len: tan }, { t: 'Y', ang: 90, R: R - 1.25 }])
    const fil = [...railOn(F1, 0, F1.length, 0, r, k), ...railOn(F2, 0, F2.length, 0, r, k)]
    const rungs = rungsOn(M, sa, sb, 0, W, r, pitch, k)
    const mouth: Prim[] = []
    const BR = new Path({ p: v(xb, Y1, z0 + W / 2), T: Z.clone(), N: Y.clone(), B: v(-1, 0, 0) }, [{ t: 'L', len: R + tan }])
    for (let s = pitch / 2 + 40; s < R + tan - 30; s += pitch) mouth.push(...rungAt(BR, s, 0, W, r, k))
    add({ id: 'tee', grp: 'fit', src: 'cat', pn: PN.ht, n: [`Horizontal tee, ${PN.ht}`, `وصلة T أفقية، ${PN.ht}`],
      d: [`Splits the run: the main cables go straight on, the motor feeders turn into the branch. The branch side rail is replaced by two curved rails of ${sp.rad} in radius so cables turning the corner keep their bending radius. Two pairs of splice plates included.`,
        `تقسم المسار: تكمل الكابلات الرئيسية مستقيمة، وتنعطف مغذيات المحرك إلى الفرع. يُستبدل قضيب جهة الفرع بقضيبين منحنيين بنصف قطر ${sp.rad} بوصة لتحافظ الكابلات المنعطفة على نصف قطر انحنائها. معها زوجا ألواح وصل.`],
      facts: [['Part number', 'رقم القطعة', PN.ht], ['Length along the run', 'الطول على المسار', `${Math.round(Lt)} mm`], ['Branch width', 'عرض الفرع', `${sp.w} in, reduced after`], ['Supports', 'الدعامات', '3 (one per end)']],
      rules: [['Support within 600 mm (2 ft) of each of its three ends (NEMA VE 2, catalog M-13).', 'دعامة ضمن 600 مم (2 قدم) من كل نهاية من نهاياتها الثلاث (NEMA VE 2، الكتالوج M-13).'], ['Put the branch cables on the branch side of the main tray before the tee, so they do not cross the through cables.', 'ضع كابلات الفرع على جهة الفرع في الحامل الرئيسي قبل الوصلة T حتى لا تتقاطع مع الكابلات المستمرة.']],
      kids: [{ id: 'far', n: ['Through rail', 'القضيب المستمر'], d: ['Uninterrupted rail on the far side.', 'قضيب غير منقطع في الجهة البعيدة.'], g: far, ex: [0, 0, -320] },
        { id: 'near', n: ['Main rail stubs', 'أطراف القضيب الرئيسي'], d: ['The near rail stops where the branch opens.', 'يتوقف القضيب القريب حيث يُفتح الفرع.'], g: near, ex: [0, 120, 120] },
        { id: 'fillets', n: [`Curved fillet rails, R ${sp.rad} in`, `قضبان التقوس، نصف قطر ${sp.rad} بوصة`], d: ['Guide the turning cables round the corner at the fitting radius.', 'توجّه الكابلات المنعطفة حول الزاوية بنصف قطر القطعة.'], g: fil, ex: [0, 120, 450] },
        { id: 'rungs', n: ['Main rungs', 'الدرجات الرئيسية'], d: ['Rungs across the main run.', 'درجات عبر المسار الرئيسي.'], g: rungs, ex: [0, 350, 0] },
        { id: 'mouth', n: ['Branch mouth rungs', 'درجات فم الفرع'], d: ['Support the cables while they turn.', 'تحمل الكابلات أثناء انعطافها.'], g: mouth, ex: [0, 350, 450] }] })
  }
  if (hasRed) {
    const a = BP.marks.teeEnd, b = BP.marks.redEnd, j0 = a + 120, j1 = b - 120
    const sm = (s: number) => { const u = Math.min(1, Math.max(0, (s - j0) / (j1 - j0))); return u * u * (3 - 2 * u) }
    const wide = W / 2 + 1.25 // straight rail on the +B side (left of the wide end)
    const straight = railOn(BP, a, b, wide, r, k)
    const jog = railOn(BP, a, b, s => -W / 2 - 1.25 + (W - Wb) * sm(s), r, k, 10)
    const rg: Prim[] = []
    for (let s = a + pitch / 2; s < b - 20; s += pitch) { const zl = -W / 2 + (W - Wb) * sm(s), Wl = W / 2 - zl; rg.push(...rungAt(BP, s, zl + Wl / 2, Wl, r, k)) }
    add({ id: 'red', grp: 'fit', src: 'confirm', pn: PN.red || undefined, n: [`Offset reducer ${sp.w} to 12 in${PN.red ? ', ' + PN.red : ''}`, `مصغّر جانبي من ${sp.w} إلى 12 بوصة${PN.red ? '، ' + PN.red : ''}`],
      d: ['Narrows the branch once only the motor feeders remain. In an offset reducer one rail stays straight, so the cables that hugged that side do not have to move. The catalog makes it left-hand (LR) and right-hand (RR) as well as centred (SR): check the hand on the layout before ordering.',
        'يضيّق الفرع حين لا يبقى إلا مغذيات المحرك. في المصغّر الجانبي يبقى أحد القضيبين مستقيماً فلا تحتاج الكابلات الملاصقة له إلى الانتقال. يصنّعه الكتالوج يسارياً (LR) ويمينياً (RR) ومتمركزاً (SR): تحقق من الجهة على المخطط قبل الطلب.'],
      facts: [['Part number', 'رقم القطعة', PN.red || 'not in this system\'s catalogue section: confirm with Eaton'], ['From / to', 'من / إلى', `${sp.w} in → 12 in`], ['Hand', 'الجهة', 'confirm LR / RR on layout']],
      kids: [{ id: 'straight', n: ['Straight rail', 'القضيب المستقيم'], d: ['Keeps the line of the cables.', 'يحافظ على خط الكابلات.'], g: straight, ex: [-250, 0, 0] },
        { id: 'jog', n: ['Offset rail', 'القضيب المائل'], d: ['Steps in by the width difference.', 'ينحرف للداخل بمقدار فرق العرض.'], g: jog, ex: [300, 0, 0] },
        { id: 'rungs', n: ['Tapering rungs', 'درجات متناقصة'], d: ['Each rung is cut to the width at that point.', 'كل درجة مقصوصة بعرض موضعها.'], g: rg, ex: [0, 300, 0] }] })
  }
  {
    const a = M.marks.hb0, b = M.marks.hb1, l = ladder(M, a, b)
    add({ id: 'hb', grp: 'fit', src: 'cat', pn: PN.hb, n: [`90° horizontal bend, ${PN.hb}`, `انحناء أفقي 90°، ${PN.hb}`],
      d: [`Turns the run 90° on the flat, here under the platform. ${sp.rad} in inside radius, 3 in tangents, one pair of splice plates included. A bend has no load rating of its own like a straight section, so it relies on supports at the places NEMA gives.`,
        `يدير المسار 90° في المستوى الأفقي، هنا تحت المنصة. نصف قطر داخلي ${sp.rad} بوصة وامتدادات 3 بوصات، ومعه زوج ألواح وصل. ليس للانحناء تقنين حمل خاص كالمقطع المستقيم، فيعتمد على دعامات في المواضع التي تحددها NEMA.`],
      facts: [['Part number', 'رقم القطعة', PN.hb], ['Centreline radius', 'نصف القطر على المحور', `${Math.round(Rc)} mm`], ['Fitting cover', 'غطاء القطعة', PN.fcov]],
      rules: [['Support within 600 mm of each end and at the 45° point (NEMA VE 2).', 'دعامة ضمن 600 مم من كل طرف وعند نقطة 45° (NEMA VE 2).'], ['Cables on the outside of the bend travel further: pull them with the bend in mind.', 'الكابلات على الجهة الخارجية للانحناء تقطع مسافة أطول: راعِ ذلك عند السحب.']],
      kids: [{ id: 'outer', n: ['Outer rail', 'القضيب الخارجي'], d: [`Radius ${Math.round(R + W)} mm.`, `نصف قطر ${Math.round(R + W)} مم.`], g: l.railL, ex: [250, 0, 250] },
        { id: 'inner', n: ['Inner rail', 'القضيب الداخلي'], d: [`Inside radius ${Math.round(R)} mm: this is the ${sp.rad} in in the part number.`, `نصف القطر الداخلي ${Math.round(R)} مم: وهو الـ ${sp.rad} بوصة في رقم القطعة.`], g: l.railR, ex: [-250, 0, -250] },
        { id: 'rungs', n: ['Radial rungs', 'الدرجات الشعاعية'], d: ['Spaced on the centreline; wider apart at the outside.', 'متباعدة على المحور؛ وأكثر تباعداً في الخارج.'], g: l.rungs, ex: [0, 320, 0] }] })
  }
  {
    const a = BP.marks.vo0, b = BP.marks.vo1, l = ladder(BP, a, b, zc, Wb)
    add({ id: 'vo2', grp: 'fit', src: 'cat', pn: PN.vo2, n: [`Branch vertical outside bend, ${PN.vo2}`, `انحناء رأسي خارجي للفرع، ${PN.vo2}`],
      d: ['Takes the 12 in branch over the edge and down to the equipment. The branch carries 4/0 cables (39 mm), so 24 in is enough: 12 × 39 = 468 mm against a 610 mm radius.', 'يأخذ فرع الـ 12 بوصة عن الحافة نزولاً إلى المعدات. يحمل الفرع كابلات 4/0 (39 مم)، فيكفي 24 بوصة: 12 × 39 = 468 مم مقابل نصف قطر 610 مم.'],
      facts: [['Part number', 'رقم القطعة', PN.vo2], ['Radius', 'نصف القطر', '24 in (610 mm)']],
      kids: [{ id: 'rails', n: ['Rails', 'القضبان'], d: ['Formed in the vertical plane.', 'مشكّلة في المستوى الرأسي.'], g: [...l.railL, ...l.railR], ex: [0, 0, 250] }, { id: 'rungs', n: ['Rungs', 'الدرجات'], d: ['The cables bend over them.', 'تنحني الكابلات فوقها.'], g: l.rungs, ex: [0, 250, 0] }] })
  }

  /* ================= JOINTS ================= */
  {
    const q = splicePair(M, sJq, 0, W, r, k, false, [1])
    const far = splicePair(M, sJq, 0, W, r, k, false, [-1])
    const others: Prim[] = [...far.plates, ...far.bolts, ...far.nuts]
    const fitJoints = [M.marks.riserEnd, sH0, sTee0, sTee1, M.marks.hb0, M.marks.hb1]
    for (const s of fitJoints) { const o = splicePair(M, s, 0, W, r, k); others.push(...o.plates, ...o.bolts, ...o.nuts) }
    for (const s of [BP.marks.teeEnd, ...(hasRed ? [BP.marks.redEnd] : [])]) { const o = splicePair(BP, s, s === BP.marks.teeEnd ? 0 : zc, s === BP.marks.teeEnd ? W : Wb, r, k); others.push(...o.plates, ...o.bolts, ...o.nuts) }
    for (const s of [BP.marks.vo0, BP.marks.vo1]) { const o = splicePair(BP, s, zc, Wb, r, k); others.push(...o.plates, ...o.bolts, ...o.nuts) }
    add({ id: 'splice', grp: 'join', src: 'approx', pn: PN.spl, sysEx: [0, 0, 0], n: [`Splice plates, ${PN.spl}`, `ألواح الوصل، ${PN.spl}`],
      d: ['A pair of plates bolted to the outside of the rail webs joins two sections. This one sits a quarter of the span from the support, where the bending moment is low: the best place for a joint (NEMA BI 50016). The same plates join every fitting; they come with each section and fitting, so they are not ordered separately.',
        'زوج ألواح مثبت بالبراغي على الوجه الخارجي لجانبي المقطعين يربطهما. هذا الزوج على ربع البحر من الدعامة حيث عزم الانحناء منخفض: أفضل موضع للوصلة (NEMA BI 50016). نفس الألواح تربط كل القطع الخاصة؛ وتأتي مع كل مقطع وقطعة فلا تُطلب منفصلة.'],
      facts: [['Part number', 'رقم القطعة', PN.spl], ['Bolts', 'البراغي', '8 × 3/8 in ribbed-neck carriage bolts per pair'], ['Earth path', 'مسار التأريض', 'UL classified; ≤ 0.00033 Ω per joint'], ['Position', 'الموضع', '¼ span from the support']],
      rules: [['Carriage bolt heads go inside the tray so nothing snags the cables.', 'رؤوس البراغي داخل الحامل حتى لا يعلق بها شيء من الكابلات.'], ['No bonding jumper needed at a standard splice: the plates are the earth path.', 'لا حاجة إلى وصلة ربط عند الوصلة القياسية: الألواح هي مسار التأريض.']],
      kids: [{ id: 'plates', n: ['Plate pair', 'زوج الألواح'], d: ['Steel plates on the outside of both rails.', 'ألواح فولاذية على الوجه الخارجي للقضيبين.'], g: q.plates, ex: [0, 0, 0] },
        { id: 'bolts', n: ['Carriage bolts 3/8 in', 'براغي عربة 3/8 بوصة'], d: ['Ribbed neck stops the bolt turning; smooth round head on the cable side.', 'العنق المضلع يمنع دوران البرغي؛ والرأس الأملس المستدير من جهة الكابلات.'], g: q.bolts, ex: [0, 0, 0] },
        { id: 'nuts', n: ['Serrated flange nuts', 'صواميل بحافة مسننة'], d: ['Bite into the plate so they do not loosen with vibration.', 'تنغرس في اللوح فلا ترتخي بالاهتزاز.'], g: q.nuts, ex: [0, 0, 0] }],
      also: others })
    // explode the hero splice sideways: plates out, nuts further out
    const sp0 = parts[parts.length - 1]
    sp0.kids[0].ex = [0, 0, 90]; sp0.kids[1].ex = [0, 0, -170]; sp0.kids[2].ex = [0, 0, 260]
    const e = splicePair(M, sJx, 0, W, r, k, true)
    const gap = M.pt(sJx, r.A + 30, 0)
    add({ id: 'exp', grp: 'join', src: 'cat', pn: PN.exp, n: [`Expansion splice plates, ${PN.exp}`, `ألواح وصل التمدد، ${PN.exp}`],
      d: ['Steel grows about 1.2 mm per metre for every 100 °C. In Gulf sun a tray reaches 70 to 85 °C, so a long run must be able to move. Slotted holes let the joint open and close by 25 mm. Leave the gap set for the temperature at installation, and support both sides within 600 mm.',
        'يتمدد الفولاذ نحو 1.2 مم لكل متر لكل 100 °م. تحت شمس الخليج يصل الحامل إلى 70–85 °م، فيجب أن يتحرك المسار الطويل. الثقوب المستطيلة تسمح للوصلة بالانفتاح والانغلاق 25 مم. اضبط الفجوة حسب حرارة التركيب، وادعم الجانبين ضمن 600 مم.'],
      facts: [['Part number', 'رقم القطعة', PN.exp], ['Movement', 'الحركة', '25 mm (1 in) per joint'], ['Spacing', 'التباعد', 'Design Guide Table 3-2, by ΔT'], ['Needs', 'يحتاج', '2 × 99-N1 jumpers, supports both sides']],
      rules: [['Expansion joints break the earth path: bond across with jumpers on both rails.', 'وصلات التمدد تقطع مسار التأريض: اربط عبرها بوصلات على القضيبين.'], ['Hold-downs at one support per segment, guides elsewhere, so the tray grows towards the joints.', 'مشابك تثبيت عند دعامة واحدة في كل قطعة، وموجّهات في الباقي، ليتمدد الحامل نحو الوصلات.']],
      kids: [{ id: 'plates', n: ['Slotted plate pair', 'زوج ألواح بثقوب مستطيلة'], d: ['Slots on one side let the sections slide.', 'الثقوب المستطيلة في جهة تسمح للمقطعين بالانزلاق.'], g: e.plates, ex: [0, 0, 0] },
        { id: 'bolts', n: ['Bolts, snug not tight', 'براغي مشدودة دون إحكام'], d: ['Tightened so the plate can still slide.', 'تُشد بحيث يبقى اللوح قادراً على الانزلاق.'], g: [...e.bolts, ...e.nuts], ex: [0, 170, 0] },
        { id: 'gap', n: ['Expansion gap', 'فجوة التمدد'], d: ['Set at install: wider when installed cold, narrower when hot.', 'تُضبط عند التركيب: أوسع إن رُكّب بارداً وأضيق إن رُكّب ساخناً.'], g: [bxm([25, 6, W + 20], X, Y, gap, 'btnR')], ex: [0, 120, 0], drillOnly: true }] })
    const jumps: Prim[] = []
    for (const sd of [1, -1]) {
      const zj = sd * (W / 2 + 26), pts: THREE.Vector3[] = []
      for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(M.pt(sJx - 140 + 280 * u, r.A * 0.35 - Math.sin(u * Math.PI) * 55, zj)) }
      for (let i = 0; i < 10; i++) jumps.push(cyl(pts[i], pts[i + 1], 6, 'cu'))
      for (const dx of [-140, 140]) { const pl = M.pt(sJx + dx, r.A * 0.35, zj); jumps.push(bxm([30, 22, 4], X, Y, pl, 'brass'), cw(pl.x, pl.y, pl.z + sd * 4, 'z', 7, 8, 'nut')) }
    }
    if (PN.jump) add({ id: 'jumper', grp: 'join', src: 'cat', pn: PN.jump, n: [`Bonding jumpers, ${PN.jump}`, `وصلات الربط، ${PN.jump}`],
      d: ['A #1 AWG copper jumper, 368 mm long, bolted across each rail of the expansion joint. It carries fault current over the gap the slotted plates leave, so the tray stays a continuous earth conductor.', 'وصلة نحاسية مقاس #1 AWG بطول 368 مم تُثبت عبر كل قضيب في وصلة التمدد. تحمل تيار العطل عبر الفجوة التي تتركها الألواح المستطيلة الثقوب، فيبقى الحامل موصّل تأريض متصلاً.'],
      facts: [['Part number', 'رقم القطعة', PN.jump], ['Per joint', 'لكل وصلة', '2 (one per rail)'], ['Conductor', 'الموصّل', '#1 AWG Cu, 368 mm']],
      kids: [{ id: 'j', n: ['Copper jumper with lugs', 'وصلة نحاسية بأطراف'], d: ['Loop leaves slack for 25 mm of movement.', 'الانحناء يترك مرونة لحركة 25 مم.'], g: jumps, ex: [0, -120, 0] }] })
  }

  /* ================= SUPPORTS ================= */
  {
    const hs = [sx(0), sx(6000)], gs = [sx(2400), sx(3000)]
    const h = flangeClamp(M, hs[0], 0, W, r, false), others: Prim[] = []
    { const o = flangeClamp(M, hs[1], 0, W, r, false); others.push(...o.body, ...o.bolt, ...o.nut) }
    add({ id: 'holddown', grp: 'sup', src: 'cat', pn: PN.hold, n: [`Hold-down clamps, ${PN.hold}`, `مشابك التثبيت، ${PN.hold}`],
      d: ['Grip the tray\'s bottom flange to the beam with no drilling. A run is anchored at only one support per expansion segment, the one nearest its middle, so it grows both ways towards the joints instead of pushing on the fittings.', 'تثبت الشفة السفلية للحامل إلى العارضة دون ثقب. يُثبَّت المسار عند دعامة واحدة فقط في كل قطعة تمدد، الأقرب إلى منتصفها، ليتمدد في الاتجاهين نحو الوصلات بدلاً من الضغط على القطع الخاصة.'],
      facts: [['Part number', 'رقم القطعة', PN.hold], ['Per support', 'لكل دعامة', '2 (one each side)'], ['Beam flange', 'شفة العارضة', 'up to 28 mm']],
      kids: [{ id: 'body', n: ['Clamp body', 'جسم المشبك'], d: ['Bears down on the tray flange.', 'يضغط على شفة الحامل.'], g: h.body, ex: [0, 120, 0] }, { id: 'bolt', n: ['1/2 in bolt', 'برغي 1/2 بوصة'], d: ['Through the clamp, under the beam flange.', 'يمر عبر المشبك تحت شفة العارضة.'], g: h.bolt, ex: [0, -140, 0] }, { id: 'nut', n: ['Nuts', 'الصواميل'], d: ['Fully tightened for a hold-down.', 'مشدودة بالكامل في مشبك التثبيت.'], g: h.nut, ex: [0, 220, 0] }],
      also: others })
    const g = flangeClamp(M, gs[0], 0, W, r, true), og: Prim[] = []
    { const o = flangeClamp(M, gs[1], 0, W, r, true); og.push(...o.body, ...o.bolt, ...o.nut) }
    add({ id: 'guide', grp: 'sup', src: 'cat', pn: PN.guide, n: [`Expansion guides, ${PN.guide}`, `موجّهات التمدد، ${PN.guide}`],
      d: ['Turned over to leave a small gap above the flange: the tray cannot jump off or move sideways, but it can slide along the beam as it expands. Used at the supports that are not anchors, especially either side of an expansion joint.', 'تُقلب لتترك فجوة صغيرة فوق الشفة: لا يقفز الحامل ولا يتحرك جانبياً، لكنه ينزلق على العارضة أثناء التمدد. تُستخدم عند الدعامات غير المثبِّتة، خاصة على جانبي وصلة التمدد.'],
      facts: [['Part number', 'رقم القطعة', PN.guide], ['Clearance', 'الخلوص', 'free to slide lengthways']],
      kids: [{ id: 'body', n: ['Guide body', 'جسم الموجّه'], d: ['Stands clear of the flange.', 'يقف بعيداً عن الشفة.'], g: g.body, ex: [0, 120, 0] }, { id: 'bolt', n: ['Bolt and nuts', 'البرغي والصواميل'], d: ['Clamp to the beam only.', 'تُثبّت على العارضة فقط.'], g: [...g.bolt, ...g.nut], ex: [0, -140, 0] }],
      also: og })
  }
  {
    const along45 = X.clone(), t45 = trapeze(v(p45.x, Y1 - 0.5, p45.z), along45, Ltr45, yTop)
    const o1 = trapeze(v(xc, Y1 - 0.5, zTo1), X.clone(), chanOut, yTop), o2 = trapeze(v(xc, Y1 - 0.5, zTo2), X.clone(), chanOut, yTop)
    add({ id: 'trapeze', grp: 'sup', src: 'cat', pn: 'B22 + ATR 1/2 in', n: ['Trapeze supports: B22 strut on ATR rods', 'دعامات أرجوحية: قناة B22 على قضبان ATR'],
      d: [`Where there is no beam below, the tray hangs on a trapeze: a 41 × 41 mm strut channel across two 1/2 in all-thread rods. This one carries the bend at its 45° point; it crosses the bend on the diagonal, so it is longer (${Ltr45} mm) than the others (${chanOut} mm). Pick B22 or back-to-back B22A from the load per level and the length.`,
        `حيث لا توجد عارضة تحته يُعلَّق الحامل على أرجوحة: قناة 41 × 41 مم على قضيبين ملولبين 1/2 بوصة. هذه تحمل الانحناء عند نقطة 45°، وتعبره قطرياً فهي أطول (${Ltr45} مم) من الأخريات (${chanOut} مم). اختر B22 أو B22A المزدوجة حسب الحمل لكل مستوى والطول.`],
      facts: [['Channel', 'القناة', 'B22 (or B22A) 41 × 41 mm, HDG'], ['Rods', 'القضبان', 'ATR 1/2 in, nuts + square washers'], ['45° trapeze length', 'طول أرجوحة 45°', `${Ltr45} mm`]],
      rules: [['Check the channel at its length against the load (L/240 deflection) and each rod against half the load.', 'تحقق من القناة عند طولها مقابل الحمل (انحراف L/240) ومن كل قضيب مقابل نصف الحمل.'], ['Beam clamps, not welding, to fix to existing steel.', 'مشابك عوارض لا لحام للتثبيت على الفولاذ القائم.']],
      kids: [{ id: 'chan', n: ['Strut channel', 'قناة الدعم'], d: ['The cross member the tray rests on.', 'العضو العرضي الذي يرتكز عليه الحامل.'], g: t45.chan, ex: [0, -250, 0] },
        { id: 'rods', n: ['All-thread rods 1/2 in', 'قضبان ملولبة 1/2 بوصة'], d: ['Hang the channel from the steel above.', 'تعلّق القناة من الفولاذ العلوي.'], g: t45.rods, ex: [0, 0, 0] },
        { id: 'hw', n: ['Nuts and square washers', 'صواميل وحلقات مربعة'], d: ['Above and below the channel to set its level.', 'فوق القناة وتحتها لضبط مستواها.'], g: t45.hw, ex: [0, -120, 220] },
        { id: 'clamps', n: ['Beam clamps', 'مشابك العوارض'], d: ['Grip the platform beam flange; no welding (confirm size for the flange).', 'تمسك شفة عارضة المنصة دون لحام (أكّد المقاس حسب الشفة).'], g: t45.clamps, ex: [0, 250, 0] }],
      also: [...o1.chan, ...o1.rods, ...o1.hw, ...o1.clamps, ...o2.chan, ...o2.rods, ...o2.hw, ...o2.clamps] })
  }
  {
    const xp = xr + 230, post = hbeam(v(xp, 0, z0), v(xp, yRiserTop + 200, z0), Z, 160, 160, 9, 6, 'struct')
    const chans: Prim[] = [], cl: Prim[] = []
    for (const yy of [900, yRiserTop - 250]) {
      chans.push(bw(xr + 20.5 + 3, yy, z0, 41, 41, W + 320, 'pre'), bw(xp - 80, yy, z0, 6, 120, 200, 'nut'))
      for (const sd of [1, -1]) cl.push(bw(xr - 6, yy, z0 + sd * (W / 2 + 12), 8, 60, 40, 'nut'), cw(xr + 20, yy, z0 + sd * (W / 2 + 22), 'x', 6, 70, 'nut'))
    }
    const base = [bw(xp, 15, z0, 320, 30, 320, 'struct'), bw(xp, -15, z0, 420, 30, 420, 'grout')]
    add({ id: 'riserpost', grp: 'sup', src: 'approx', pn: 'B22 channel + 9G-1205 clamps', n: ['Riser support post', 'عمود دعم الصاعد'],
      d: ['A steel post beside the riser with strut channels across the back of the tray. Clamps hold the rails to the channels. A vertical tray needs support at intervals like a horizontal one, and the top support must take the weight of the cables hanging below it.', 'عمود فولاذي بجانب الصاعد مع قنوات عبر ظهر الحامل. تمسك المشابك القضبان بالقنوات. يحتاج الحامل العمودي إلى دعامات على فترات كالأفقي، ويجب أن تتحمل الدعامة العليا وزن الكابلات المتدلية تحتها.'],
      kids: [{ id: 'post', n: ['Steel post', 'العمود الفولاذي'], d: ['Anchored to its own foundation.', 'مثبت على أساسه الخاص.'], g: [...post, ...base], ex: [300, 0, 0] }, { id: 'chans', n: ['Strut channels', 'قنوات الدعم'], d: ['Bolted to the post with brackets.', 'مثبتة بالعمود بزوايا.'], g: chans, ex: [180, 0, 0] }, { id: 'clamps', n: ['Rail clamps', 'مشابك القضبان'], d: ['Hold the tray flange to the channel.', 'تمسك شفة الحامل بالقناة.'], g: cl, ex: [90, 0, 280] }] })
    const fdrop = BP.frameAt(BP.marks.vo1), xd = BP.pt(BP.marks.vo1, 0, zc).x, zd = fdrop.p.z
    const dpost = hbeam(v(xd, 0, zd - 130), v(xd, Y1 - 300, zd - 130), X, 160, 160, 9, 6, 'struct')
    const dch: Prim[] = []
    for (const yy of [1900, Y1 - 700]) dch.push(bw(xd, yy, zd - 20.5 - 3, Wb + 260, 41, 41, 'pre'), ...[1, -1].map(sd => bw(xd + sd * (Wb / 2 + 40), yy, zd - 46, 40, 60, 10, 'nut')))
    add({ id: 'droppost', grp: 'sup', src: 'approx', n: ['Drop support post', 'عمود دعم النزول'],
      d: ['Holds the vertical drop beside the equipment. Keep it out of the motor\'s maintenance space and lifting path.', 'يحمل النزول العمودي بجانب المعدات. أبقه خارج مساحة صيانة المحرك ومسار رفعه.'],
      kids: [{ id: 'post', n: ['Post', 'العمود'], d: ['Free-standing steel post.', 'عمود فولاذي قائم بذاته.'], g: [...dpost, bw(xd, 15, zd - 130, 300, 30, 300, 'struct')], ex: [0, 0, -300] }, { id: 'chans', n: ['Channels and clamps', 'القنوات والمشابك'], d: ['Fix the drop to the post.', 'تثبت النزول إلى العمود.'], g: dch, ex: [0, 0, -150] }] })
  }

  /* ================= EARTHING ================= */
  {
    const ze = -W / 2 - 1.25 - 30, cond = tube(M, sH0 + 100, M.marks.hb0, 30, ze, 6, 'cu')
    const clamps: Prim[] = []
    for (let s = sH0 + 300; s < M.marks.hb0; s += 1500) { const f = M.frameAt(s); clamps.push(bxm([45, 40, 20], f.T, f.N, M.pt(s, 30, ze + 6), 'brass'), cyl(M.pt(s, 30, ze + 16), M.pt(s, 30, ze - 6), 5, 'nut')) }
    const p0 = M.pt(sx(0), 30, ze), bond: Prim[] = [cyl(p0, v(p0.x, Y1 - 300, p0.z), 6, 'cu'), cyl(v(p0.x, Y1 - 300, p0.z), v(0, Y1 - 300, -1500 + 110), 6, 'cu'), bw(0, Y1 - 300, -1500 + 104, 40, 50, 8, 'brass')]
    add({ id: 'earth', grp: 'earth', src: 'cat', pn: '9ZN-2351 + bare Cu', n: ['Earth conductor and ground clamps, 9ZN-2351', 'موصّل التأريض ومشابك الأرضي، 9ZN-2351'],
      d: ['B-Line steel tray is UL classified as an equipment grounding conductor, but IEC projects in the Gulf usually also run a bare copper earth conductor along the tray, clamped to the rail and bonded to the steel structure. The ground clamp takes #1 to 2/0 AWG.', 'حوامل B-Line الفولاذية مصنفة UL كموصّل تأريض للمعدات، لكن مشاريع IEC في الخليج تمد عادةً موصّلاً نحاسياً عارياً على طول الحامل، مثبتاً بالقضيب ومربوطاً بالهيكل الفولاذي. يستوعب مشبك الأرضي من #1 إلى 2/0 AWG.'],
      facts: [['Clamp', 'المشبك', '9ZN-2351, #1 to 2/0 AWG'], ['Conductor', 'الموصّل', 'bare Cu 2/0 AWG (≈ 70 mm²)'], ['Bond to structure', 'الربط بالهيكل', 'at each rack bent']],
      rules: [['Follow the project specification: some ask for a separate conductor even where the tray is listed as a grounding conductor.', 'اتبع مواصفات المشروع: بعضها يطلب موصّلاً منفصلاً حتى حين يكون الحامل معتمداً موصّل تأريض.']],
      kids: [{ id: 'cond', n: ['Bare copper conductor', 'موصّل نحاسي عارٍ'], d: ['Runs outside the rail, clear of the cables.', 'يمتد خارج القضيب بعيداً عن الكابلات.'], g: cond, ex: [0, 0, -200] }, { id: 'clamps', n: ['Ground clamps 9ZN-2351', 'مشابك الأرضي 9ZN-2351'], d: ['Bolt the conductor to the rail every few metres.', 'تثبت الموصّل بالقضيب كل بضعة أمتار.'], g: clamps, ex: [0, 0, -320] }, { id: 'bond', n: ['Bond to the column', 'الربط بالعمود'], d: ['Lug on the rack steel ties the tray to the plant earth.', 'طرف على فولاذ الحامل يربط الحامل بأرضي المصنع.'], g: bond, ex: [0, -150, -150] }] })
  }

  /* ================= CABLES ================= */
  const rt = r.A - r.Bd
  const nPow = W >= 450 ? 4 : 2
  const powZ = Array.from({ length: nPow }, (_, i) => -W / 2 + 40 + i * 61)
  {
    const g: Prim[] = [], rts: V3[][] = []
    for (const z of powZ) { g.push(...tube(M, 0, M.marks.end, rt + 28.5, z, 28.5, 'cable')); rts.push(route(M, 0, M.marks.end, rt + 28.5, z)) }
    // anatomy sample floating above the run when opened
    const c = M.pt(sx(1600), rt + 600, -W / 2 - 500), L = 900, A = (x0: number, len: number, rr: number, kk: MatKey, r2?: number): Prim => cyl(c.clone().add(v(x0, 0, 0)), c.clone().add(v(x0 + len, 0, 0)), rr, kk, r2)
    const cores: Prim[] = [], ins: Prim[] = []
    for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3, dy = Math.cos(a) * 13, dz = Math.sin(a) * 13; cores.push(cyl(c.clone().add(v(0, dy, dz)), c.clone().add(v(L, dy, dz)), 8.2, 'cu')); ins.push(cyl(c.clone().add(v(80, dy, dz)), c.clone().add(v(L, dy, dz)), 11.5, 'xlpe')) }
    const arm: Prim[] = []
    for (let i = 0; i < 24; i++) { const a = i * 2 * Math.PI / 24; arm.push(cyl(c.clone().add(v(300, Math.cos(a) * 25.2, Math.sin(a) * 25.2)), c.clone().add(v(L, Math.cos(a) * 25.2, Math.sin(a) * 25.2)), 1.6, 'arm')) }
    add({ id: 'pwr', grp: 'cable', src: 'cat', n: [`Power cables, ${nPow} × 3/C 500 kcmil armoured`, `كابلات القوى، ${nPow} × 3/C 500 kcmil مسلحة`], route: rts[0],
      d: ['Large power cables from the substation, laid in a single layer. For cables 4/0 AWG and larger the sum of their diameters must not exceed the tray width (NEC 392.22(A)(1)(a)), which leaves air round each cable to keep its rating. Open it to see the layers inside one cable.', 'كابلات قوى كبيرة من المحطة الفرعية، ممدودة في طبقة واحدة. للكابلات من 4/0 AWG فأكبر يجب ألا يتجاوز مجموع أقطارها عرض الحامل (NEC 392.22(A)(1)(a))، مما يترك هواءً حول كل كابل ليحافظ على تقنينه. افتحه لترى طبقات الكابل الواحد.'],
      facts: [['Diameter', 'القطر', '57 mm (2.26 in)'], ['Fill, single layer', 'الامتلاء، طبقة واحدة', `${nPow} × 57 = ${nPow * 57} mm of ${Math.round(W)} mm`], ['Min. bending radius', 'أدنى نصف قطر انحناء', '≈ 12 × OD = 684 mm']],
      rules: [['Single layer, no stacking, for 4/0 and larger.', 'طبقة واحدة دون تكديس لمقاس 4/0 فأكبر.'], ['Keep 25 % of the width free for future cables if the project asks for spare capacity.', 'اترك 25 % من العرض لكابلات مستقبلية إذا طلب المشروع سعة احتياطية.']],
      kids: [{ id: 'run', n: ['Cables in the tray', 'الكابلات في الحامل'], d: ['Laid flat on the rungs, spaced.', 'ممدودة على الدرجات بتباعد.'], g, ex: [0, 0, 0] },
        { id: 'cond', n: ['Copper conductors', 'الموصّلات النحاسية'], d: ['Three stranded copper cores, 500 kcmil (253 mm²) each.', 'ثلاثة قلوب نحاسية مجدولة، 500 kcmil (253 مم²) لكل منها.'], g: cores, ex: [-250, 0, 0], drillOnly: true },
        { id: 'ins', n: ['XLPE insulation', 'عزل XLPE'], d: ['Cross-linked polyethylene, rated 90 °C continuous.', 'بولي إيثيلين متشابك، 90 °م تشغيل مستمر.'], g: ins, ex: [-120, 0, 0], drillOnly: true },
        { id: 'bed', n: ['Bedding and fillers', 'الحشوة والفرشة'], d: ['Round the cores off and cushion the armour.', 'تجعل المقطع دائرياً وتحمي القلوب من التسليح.'], g: [A(200, L - 200, 23.5, 'bed')], ex: [0, 0, 0], drillOnly: true },
        { id: 'arm', n: ['Steel wire armour', 'تسليح أسلاك فولاذية'], d: ['Mechanical protection; terminated in the gland to earth.', 'حماية ميكانيكية؛ يُنهى في الجلاند ويؤرَّض.'], g: arm, ex: [120, 0, 0], drillOnly: true },
        { id: 'sheath', n: ['Outer sheath', 'الغلاف الخارجي'], d: ['PVC or LSZH, oil and UV resistant, black for sun.', 'PVC أو LSZH مقاوم للزيت والأشعة، أسود لمقاومة الشمس.'], g: [A(420, L - 420, 28.5, 'cable')], ex: [260, 0, 0], drillOnly: true }] })
  }
  const bu = [-55, 60], bd = [39, 20]
  const yLcs = { lcsZ: 0, motorZ: 0 }
  {
    const extraP: PS[] = [{ t: 'L', len: 300 }, { t: 'P', ang: 90, R: 350 }, { t: 'L', len: 1450 }]
    const extraC: PS[] = [{ t: 'L', len: 300 }, { t: 'P', ang: 90, R: 350 }, { t: 'L', len: 650 }, { t: 'P', ang: 90, R: 200 }, { t: 'L', len: 90 }]
    const PP = brSeg(extraP), PC = brSeg(extraC)
    const g: Prim[] = [...tube(PP, 0, PP.length, rt + bd[0] / 2, zc + bu[0], bd[0] / 2, 'cable'), ...tube(PC, 0, PC.length, rt + bd[1] / 2, zc + bu[1], bd[1] / 2, 'ctl')]
    yLcs.lcsZ = PC.pt(PC.length, rt + bd[1] / 2, zc + bu[1]).z; yLcs.motorZ = PP.pt(PP.length).z
    add({ id: 'brc', grp: 'cable', src: 'approx', route: route(PP, 0, PP.length, rt + bd[0] / 2, zc + bu[0]), n: ['Motor feeder and control cable', 'كابل تغذية المحرك وكابل التحكم'],
      d: ['A 3/C 4/0 armoured power cable to the motor, and a multicore control cable from the local control station back to the MCC. They ride on the branch side of the main tray, turn at the tee and drop to the equipment.', 'كابل قوى مسلح 3/C 4/0 إلى المحرك، وكابل تحكم متعدد القلوب من محطة التحكم المحلية إلى مركز التحكم بالمحركات. يسيران على جهة الفرع في الحامل الرئيسي، وينعطفان عند الوصلة T، وينزلان إلى المعدات.'],
      facts: [['Power', 'القوى', '3/C 4/0 AWG, 39 mm'], ['Control', 'التحكم', '12 × 1.5 mm², 20 mm']],
      kids: [{ id: 'c', n: ['Feeder and control cables', 'كابلات التغذية والتحكم'], d: ['Leave the tray over the drop-out.', 'تغادر الحامل فوق مخرج النزول.'], g, ex: [0, 0, 0] }] })
    // Equipment: Ex eb motor and LCS at the cable ends
    const pe = PP.pt(PP.length, rt + bd[0] / 2, zc + bu[0]), ce = PC.pt(PC.length, rt + bd[1] / 2, zc + bu[1])
    const glandAt = (p: THREE.Vector3, dir: THREE.Vector3, d: number) => {
      const u = dir.clone().normalize(), at = (a: number) => p.clone().add(u.clone().multiplyScalar(a))
      return {
        thread: [cyl(at(80), at(100), d / 2 + 6, 'brass')], body: [cyl(at(40), at(80), d / 2 + 11, 'brass')], cone: [cyl(at(30), at(42), d / 2 + 3, 'arm', d / 2 + 8)],
        seal: [cyl(at(14), at(32), d / 2 + 2, 'seal')], nut: [cyl(at(0), at(18), d / 2 + 10, 'brass')],
      }
    }
    const mg = glandAt(pe, PP.frameAt(PP.length).T, bd[0])
    const tb = pe.clone().add(PP.frameAt(PP.length).T.clone().multiplyScalar(100 + 110))
    const mz = tb.z + 110 + 360, my = 470
    const motor: Prim[] = [cw(pe.x + 40, my, mz, 'x', 360, 1100, 'motor')]
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; motor.push(bxm([1000, 10, 26], X, v(0, Math.cos(a), Math.sin(a)), v(pe.x + 40, my + Math.cos(a) * 366, mz + Math.sin(a) * 366), 'motor')) }
    motor.push(cw(pe.x + 40 + 600, my, mz, 'x', 300, 100, 'motor'), cw(pe.x + 40 + 700, my, mz, 'x', 45, 160, 'nut'), bw(pe.x + 40, 60, mz, 900, 120, 700, 'struct'), bw(pe.x + 40, 10, mz, 1300, 20, 900, 'conc'))
    const tbox = [bw(tb.x, tb.y + 20, tb.z, 260, 300, 220, 'motor'), bw(tb.x, tb.y + 175, tb.z, 280, 14, 240, 'motor')]
    const plate = bw(tb.x, tb.y + 60, tb.z - 111, 120, 60, 2, 'pre')
    const cg = glandAt(ce, PC.frameAt(PC.length).T, bd[1])
    const lb = ce.clone().add(v(0, 100 + 225, 0))
    const lcs = [bw(lb.x, lb.y, lb.z, 300, 450, 190, 'lcs'), bw(lb.x, lb.y, lb.z - 96, 280, 430, 4, 'lcs')]
    const ops = [cw(lb.x - 60, lb.y + 90, lb.z - 115, 'z', 24, 40, 'btnG'), cw(lb.x + 60, lb.y + 90, lb.z - 115, 'z', 24, 40, 'btnR'), bw(lb.x, lb.y - 60, lb.z - 105, 160, 50, 22, 'yel'), cw(lb.x, lb.y - 60, lb.z - 120, 'z', 18, 20, 'dark')]
    const stand = [bw(lb.x, (lb.y + 150) / 2, lb.z + 125, 41, lb.y + 150, 41, 'pre'), bw(lb.x, lb.y + 100, lb.z + 105, 200, 41, 41, 'pre'), bw(lb.x, lb.y - 120, lb.z + 105, 200, 41, 41, 'pre'), bw(lb.x, 15, lb.z + 125, 300, 30, 300, 'pre')]
    add({ id: 'motor', grp: 'equip', src: 'approx', n: ['Ex eb motor with terminal box', 'محرك Ex eb مع صندوق أطراف'],
      d: ['The load at the end of the branch: an increased-safety (Ex eb) induction motor in Zone 1 or 2. Its terminal box is Ex eb, so the cable entry must be an Ex eb certified gland that keeps IP54 or better and terminates the armour.', 'الحمل في نهاية الفرع: محرك حثي بأمان معزز (Ex eb) في المنطقة 1 أو 2. صندوق أطرافه Ex eb، فيجب أن يكون مدخل الكابل جلاند معتمداً Ex eb يحافظ على IP54 أو أفضل ويُنهي التسليح.'],
      facts: [['Protection', 'الحماية', 'Ex eb IIB T3 (example)'], ['Feeder', 'التغذية', '3/C 4/0 armoured']],
      kids: [{ id: 'frame', n: ['Motor frame', 'هيكل المحرك'], d: ['Finned cast frame on its skid.', 'هيكل مصبوب بزعانف على قاعدته.'], g: motor, ex: [0, 0, 350] }, { id: 'tbox', n: ['Terminal box', 'صندوق الأطراف'], d: ['Ex eb: no sparking parts, creepage and clearance kept.', 'Ex eb: بلا أجزاء مولدة للشرر، مع الحفاظ على مسافات الزحف والخلوص.'], g: [...tbox, plate], ex: [0, 200, 0] }] })
    add({ id: 'lcs', grp: 'equip', src: 'approx', n: ['Local control station (Ex de)', 'محطة تحكم محلية (Ex de)'],
      d: ['Start and stop buttons beside the motor, for the operator who can see it. Ex de: the switching elements are flameproof (Ex d) inside an increased-safety (Ex e) enclosure. Mounted on a strut stand at about 1.2 m.', 'زرا التشغيل والإيقاف بجانب المحرك ليستخدمهما المشغّل الذي يراه. Ex de: عناصر التحويل مضادة للهب (Ex d) داخل غلاف بأمان معزز (Ex e). مركّبة على حامل من القنوات على ارتفاع نحو 1.2 م.'],
      facts: [['Example', 'مثال', 'GHG 41 polyamide control station'], ['Operators', 'المشغّلات', 'start (green), stop (red), selector']],
      kids: [{ id: 'enc', n: ['Enclosure', 'الغلاف'], d: ['Ex e glass-fibre reinforced polyamide, IP66.', 'Ex e من البولي أميد المقوى بالألياف، IP66.'], g: lcs, ex: [0, 0, -250] }, { id: 'ops', n: ['Operators', 'المشغّلات'], d: ['Ex d contact blocks behind each button.', 'كتل تلامس Ex d خلف كل زر.'], g: ops, ex: [0, 0, -450] }, { id: 'stand', n: ['Strut stand', 'حامل القنوات'], d: ['Fixed to the floor, clear of the walkway.', 'مثبت على الأرض بعيداً عن الممر.'], g: stand, ex: [0, 0, 250] }] })
    add({ id: 'gland', grp: 'equip', src: 'approx', n: ['Ex armoured cable gland', 'جلاند كابل مسلح Ex'],
      d: ['Where the cable from the tray enters Ex equipment. It must carry the same type of protection as the enclosure (Ex eb into an Ex eb box, Ex db into a flameproof box), seal the sheath, clamp and earth the armour, and keep the IP rating. Gland and thread size come from the cable\'s diameters.', 'حيث يدخل الكابل القادم من الحامل إلى معدة Ex. يجب أن يحمل نوع الحماية نفسه للغلاف (Ex eb لصندوق Ex eb، وEx db لصندوق مضاد للهب)، وأن يحكم الغلاف، ويثبت التسليح ويؤرضه، ويحافظ على درجة IP. مقاس الجلاند والسن من أقطار الكابل.'],
      facts: [['Standard', 'المعيار', 'IEC 60079-14 selection, IEC 60079-1/-7 certification'], ['Sizing', 'التحجيم', 'inner sheath Ø, armour, outer sheath Ø']],
      rules: [['Never a plain industrial gland on Ex equipment.', 'لا يُستخدم جلاند صناعي عادي على معدات Ex أبداً.'], ['Flameproof (Ex d) entries into a box with an ignition source need a barrier gland when IEC 60079-14 requires it.', 'مداخل Ex d لصندوق فيه مصدر اشتعال تحتاج جلاند حاجز حين تتطلب ذلك IEC 60079-14.']],
      kids: [{ id: 'thread', n: ['Entry thread', 'سن الدخول'], d: ['Screws into the enclosure, e.g. M40.', 'يُثبَّت في الغلاف، مثل M40.'], g: mg.thread, ex: [0, 0, 90] }, { id: 'body', n: ['Body', 'الجسم'], d: ['Brass or stainless, certified.', 'نحاس أصفر أو فولاذ مقاوم، معتمد.'], g: mg.body, ex: [0, 0, 45] }, { id: 'cone', n: ['Armour cone and clamp', 'مخروط التسليح والمشبك'], d: ['Clamps the wires and earths them.', 'يمسك الأسلاك ويؤرضها.'], g: mg.cone, ex: [0, 0, 0] }, { id: 'seal', n: ['Outer seal', 'الحشوة الخارجية'], d: ['Seals on the outer sheath against water and dust.', 'تحكم على الغلاف الخارجي ضد الماء والغبار.'], g: mg.seal, ex: [0, 0, -45] }, { id: 'nut', n: ['Back nut', 'الصامولة الخلفية'], d: ['Tightened to compress the seal.', 'تُشد لضغط الحشوة.'], g: mg.nut, ex: [0, 0, -90] }],
      also: [...cg.thread, ...cg.body, ...cg.cone, ...cg.seal, ...cg.nut] })
  }

  /* ================= TIER 2: instrument tray, barrier, cover ================= */
  // The learning route is one tray run. The instrument tier (a second tray on the upper beams) is drawn only
  // when asked for: shown by default it read as a stray ladder above the route.
  BOTTOM = 'lad' // the instrument tier stays a 346 ladder whatever the power tier is
  if (sp.upper) {
    const r4 = RAILS[4], z2 = 500, W2 = Wb
    const T2 = new Path({ p: v(-900, Y2, z2), T: X.clone(), N: Y.clone(), B: Z.clone() }, [{ t: 'L', len: 7300 }])
    const l = ladder(T2, 0, 7300, 0, W2, r4)
    const spl: Prim[] = []
    for (const xj of [750, 3750]) { const o = splicePair(T2, xj + 900, 0, W2, r4, k); spl.push(...o.plates, ...o.bolts, ...o.nuts) }
    const holds: Prim[] = []
    for (const xs2 of [0, 3000, 6000]) { const o = flangeClamp(T2, xs2 + 900, 0, W2, r4, xs2 !== 3000); holds.push(...o.body, ...o.bolt, ...o.nut) }
    add({ id: 'tier2', grp: 'tray', src: 'cat', pn: PN.ins, n: [`Instrument ladder, ${PN.ins}`, `سلّم الأجهزة، ${PN.ins}`],
      d: ['The upper tier carries instrument and control cables on a lighter 12 in ladder with a 4 in rail (series 346). Keeping signal cables on their own tier, away from the power cables, limits interference and makes intrinsically safe circuits easy to identify.', 'يحمل الطابق العلوي كابلات الأجهزة والتحكم على سلّم أخف بعرض 12 بوصة وقضيب 4 بوصات (السلسلة 346). إبقاء كابلات الإشارة في طابق خاص بعيداً عن القوى يحدّ من التداخل ويسهّل تمييز دوائر الأمان الذاتي.'],
      facts: [['Part number', 'رقم القطعة', PN.ins], ['Rail', 'القضيب', '4 in (106 mm), loading depth 80 mm'], ['Splices', 'الوصلات', `${PN.spl4}, at ¼ span`]],
      kids: [{ id: 'lad', n: ['Ladder', 'السلّم'], d: ['346 series, 9 in rungs.', 'السلسلة 346، درجات 9 بوصات.'], g: [...l.railL, ...l.railR, ...l.rungs], ex: [0, 150, 0] }, { id: 'spl', n: [`Splices ${PN.spl4}`, `وصلات ${PN.spl4}`], d: ['Quarter-span joints.', 'وصلات عند ربع البحر.'], g: spl, ex: [0, 300, 0] }, { id: 'hold', n: ['Hold-down and guides', 'التثبيت والموجّهات'], d: ['Anchor at the middle beam, guides at the ends.', 'تثبيت عند العارضة الوسطى وموجّهات عند الطرفين.'], g: holds, ex: [0, -150, 0] }] })
    const bz = -20
    const bar = [...strip(T2, 0, 7300, rt4(r4) + 64, bz, 127 > r4.Bd ? r4.Bd + 2 : 127, 1.5, 'pre')]
    for (let s = 400; s < 7300; s += 900) { const f = T2.frameAt(s); bar.push(bxm([30, 20, 14], f.T, f.N, T2.pt(s, rt4(r4) + 10, bz - 8), 'nut')) }
    add({ id: 'barrier', grp: 'cover', src: 'confirm', pn: '73G-144 (confirm)', n: ['Barrier strip: IS separated from non-IS', 'شريط حاجز: فصل دوائر الأمان الذاتي عن غيرها'],
      d: ['A steel barrier screwed to the rungs splits the tray in two: intrinsically safe (blue) cables on one side, other control cables on the other. IEC 60079-14 asks for IS circuits to be separated from non-IS, by distance (50 mm) or by an earthed barrier. Catalog barrier 75G-144 is for a 5 in loading depth; the 3 in depth version is ordered the same way: confirm the code.', 'حاجز فولاذي مثبت على الدرجات يقسم الحامل: كابلات الأمان الذاتي (الزرقاء) في جهة، وكابلات التحكم الأخرى في الجهة الثانية. تطلب IEC 60079-14 فصل دوائر IS عن غيرها، بالمسافة (50 مم) أو بحاجز مؤرض. الحاجز 75G-144 في الكتالوج لعمق تحميل 5 بوصات؛ ويُطلب إصدار الـ 3 بوصات بالطريقة نفسها: أكّد الرمز.'],
      facts: [['Separation', 'الفصل', '≥ 50 mm or earthed barrier'], ['Fixing', 'التثبيت', '#10 self-drilling screws; 99-9982 splice']],
      kids: [{ id: 'strip', n: ['Barrier strip', 'الشريط الحاجز'], d: ['Earthed steel divider.', 'فاصل فولاذي مؤرض.'], g: bar, ex: [0, 250, 0] }] })
    const ic: Prim[] = [], cc: Prim[] = []
    for (let i = 0; i < 6; i++) ic.push(...tube(T2, 0, 7300, rt4(r4) + 7, bz + 18 + i * 19, 7, 'is'))
    for (let i = 0; i < 6; i++) cc.push(...tube(T2, 0, 7300, rt4(r4) + 9, bz - 20 - i * 20, 9, 'ctl'))
    add({ id: 'instr', grp: 'cable', src: 'approx', n: ['Instrument cables: IS (blue) and control', 'كابلات الأجهزة: الأمان الذاتي (الأزرق) والتحكم'],
      d: ['Light blue sheaths mark intrinsically safe circuits, a common convention that IEC 60079-14 allows for identification. Small cables can be laid more than one layer deep; the limit is the fill area of the tray.', 'الأغلفة الزرقاء الفاتحة تميّز دوائر الأمان الذاتي، وهو عرف شائع تسمح به IEC 60079-14 للتمييز. يمكن مد الكابلات الصغيرة في أكثر من طبقة؛ والحد هو مساحة الامتلاء في الحامل.'],
      kids: [{ id: 'is', n: ['IS cables', 'كابلات الأمان الذاتي'], d: ['Blue sheath, on their own side of the barrier.', 'غلاف أزرق، في جهتها من الحاجز.'], g: ic, ex: [0, 200, 120] }, { id: 'ctl', n: ['Control cables', 'كابلات التحكم'], d: ['Non-IS, the other side.', 'غير IS، في الجهة الأخرى.'], g: cc, ex: [0, 200, -120] }] })
    const cv = coverOn(T2, 0, 7300, 0, W2, r4, false, k), hc: Prim[] = []
    for (let s = 300; s < 7300; s += 900) hc.push(...hdClamp(T2, s, 0, W2, r4))
    add({ id: 'cover2', grp: 'cover', src: 'cat', pn: `${PN.cov2} + ${PN.hd2}`, sysEx: [0, 700, 0], n: [`Solid cover, ${PN.cov2}`, `غطاء مصمت، ${PN.cov2}`],
      d: ['The top tier takes the sun and anything dropped from above, so it is covered. Solid covers suit instrument cables, which make little heat; heavy-duty wrap-around clamps hold them in high wind.', 'يتعرض الطابق العلوي للشمس ولما يسقط من فوق، فيُغطّى. الأغطية المصمتة تناسب كابلات الأجهزة قليلة الحرارة؛ والمشابك الملتفة الثقيلة تثبتها في الرياح القوية.'],
      facts: [['Cover', 'الغطاء', PN.cov2], ['HD clamps', 'المشابك الثقيلة', PN.hd2], ['HDGAF cover lengths', 'أطوال أغطية HDGAF', '6 ft (72) or 5 ft (60) only']],
      kids: [{ id: 'sheet', n: ['Cover sheets', 'ألواح الغطاء'], d: ['Flanged sheets lapped over the rails.', 'ألواح بحواف تتراكب على القضبان.'], g: cv, ex: [0, 300, 0] }, { id: 'clamps', n: ['Heavy-duty clamps', 'المشابك الثقيلة'], d: ['Wrap over the cover and hook under the rail.', 'تلتف فوق الغطاء وتتعلق تحت القضيب.'], g: hc, ex: [0, 150, 0] }] })
  }

  /* ================= COVERS on tier 1 ================= */
  BOTTOM = bot
  if (sp.cover !== 'none') {
    const vent = sp.cover === 'ventilated', cv: Prim[] = [], cl: Prim[] = [], fc: Prim[] = []
    for (const [a, b] of [[sH0, sTee0], [sTee1, M.marks.hb0], [M.marks.hb1, M.marks.end]] as [number, number][]) {
      cv.push(...coverOn(M, a, b, 0, W, r, vent, k)); for (let s = a + 300; s < b - 100; s += 900) cl.push(...hdClamp(M, s, 0, W, r))
    }
    // the tee's run is covered too (its fitting cover), so the whole tier reads as one covered run
    fc.push(...coverOn(M, sTee0, sTee1, 0, W, r, vent, k))
    fc.push(...coverOn(M, M.marks.hb0, M.marks.hb1, 0, W, r, vent, k)); for (const s of [M.marks.hb0 + 200, (M.marks.hb0 + M.marks.hb1) / 2, M.marks.hb1 - 200]) fc.push(...hdClamp(M, s, 0, W, r))
    add({ id: 'cover', grp: 'cover', src: 'cat', pn: PN.cov ? `${PN.cov} + ${PN.hd}` : undefined, sysEx: [0, 800, 0], n: [`${vent ? 'Ventilated' : 'Solid'} cover${PN.cov ? ', ' + PN.cov : ''}`, `غطاء ${vent ? 'مهوّى' : 'مصمت'}${PN.cov ? '، ' + PN.cov : ''}`],
      d: [`${vent ? 'Ventilated covers let the power cables shed heat while keeping sun and falling objects off: preferred over solid covers on power trays.' : 'Solid covers give full shielding, but they trap heat: check the cable rating.'} Outdoors, use heavy-duty wrap-around clamps: standard clips can let a cover blow off, and a flying cover is a serious hazard. Fitting covers take the cover prefix and the fitting suffix.`,
        `${vent ? 'الأغطية المهواة تسمح لكابلات القوى بتبديد الحرارة مع حمايتها من الشمس والأجسام الساقطة: مفضلة على المصمتة في حوامل القوى.' : 'الأغطية المصمتة تعطي حماية كاملة لكنها تحبس الحرارة: تحقق من تقنين الكابلات.'} في الخارج استخدم المشابك الملتفة الثقيلة: المشابك العادية قد تسمح بتطاير الغطاء، والغطاء الطائر خطر جسيم. أغطية القطع الخاصة تأخذ بادئة الغطاء ولاحقة القطعة.`],
      facts: [['Straight cover', 'غطاء المستقيم', PN.cov || 'confirm'], ['Bend cover', 'غطاء الانحناء', PN.fcov || 'confirm'], ['HD clamp', 'المشبك الثقيل', PN.hd || 'confirm'], ['Code', 'الترميز', `${vent ? '81' : '80'} = ${vent ? 'ventilated' : 'solid'} · 3 = flange detail · ${F === 'G' ? 'G18 = HDGAF' : 'P = pre-galv'}`]],
      kids: [{ id: 'sheet', n: ['Straight covers', 'أغطية المستقيمات'], d: ['Flanged sheets, louvres for air.', 'ألواح بحواف وفتحات تهوية.'], g: cv, ex: [0, 350, 0] }, { id: 'clamps', n: ['Heavy-duty clamps', 'المشابك الثقيلة'], d: ['About half the number of standard clamps.', 'نحو نصف عدد المشابك العادية.'], g: cl, ex: [0, 180, 0] }, { id: 'fcov', n: [`Bend cover ${PN.fcov}`, `غطاء الانحناء ${PN.fcov}`], d: ['Curved to the fitting radius.', 'منحنٍ بنصف قطر القطعة.'], g: fc, ex: [0, 350, 0] }] })
  }

  /* ================= RULE CHECKS (drawn on the model) ================= */
  const pY = (x: number, z: number, y = Y1 - 230): V3 => [x, y, z]
  const ze = z0 - W / 2 - 160
  const dist = (a: number, b: number) => Math.abs(a - b)
  const nearS = (x: number, sup: number[]) => sup.reduce((a, b) => (dist(b, x) < dist(a, x) ? b : a))
  const sup1 = [0, 2400, 3000, 6000, ...(xtExtra ? [xtExtra] : [])]
  checks.push({ id: 'span', part: 'rack', a: pY(0, ze), b: pY(3000, ze), t: ['Span 3.0 m: series from the load table at 3 m', 'البحر 3.0 م: السلسلة من جدول الأحمال عند 3 م'], ok: null })
  checks.push({ id: 'quarter', part: 'splice', a: pY(0, ze, Y1 - 120), b: pY(750, ze, Y1 - 120), t: ['Splice at ¼ span: 750 mm', 'الوصلة عند ربع البحر: 750 مم'], ok: true })
  checks.push({ id: 'expL', part: 'exp', a: pY(2400, ze + 60, Y1 - 300), b: pY(2700, ze + 60, Y1 - 300), t: ['Expansion joint: support 300 mm left', 'وصلة التمدد: دعامة على 300 مم يساراً'], ok: true })
  checks.push({ id: 'expR', part: 'exp', a: pY(2700, ze + 60, Y1 - 300), b: pY(3000, ze + 60, Y1 - 300), t: ['and 300 mm right (≤ 600)', 'و300 مم يميناً (≤ 600)'], ok: true })
  const n0 = nearS(xt0, sup1), n1 = nearS(xt1, sup1), dT0 = dist(n0, xt0), dT1 = dist(n1, xt1)
  checks.push({ id: 'tee0', part: 'tee', a: pY(xt0, ze, Y1 - 400), b: pY(n0, ze, Y1 - 400), t: [`Tee end to support: ${Math.round(dT0)} mm`, `طرف الوصلة T إلى الدعامة: ${Math.round(dT0)} مم`], ok: dT0 <= 610 })
  checks.push({ id: 'tee1', part: 'tee', a: pY(xt1, ze, Y1 - 400), b: pY(n1, ze, Y1 - 400), t: [`Tee end to support: ${Math.round(dT1)} mm`, `طرف الوصلة T إلى الدعامة: ${Math.round(dT1)} مم`], ok: dT1 <= 610 })
  checks.push({ id: 'teeB', part: 'tee', a: [xb + W / 2 + 80, Y1 - 230, zTeeEnd], b: [xb + W / 2 + 80, Y1 - 230, zTeeEnd + 250], t: ['Branch end to secondary beam: 250 mm', 'طرف الفرع إلى العارضة الثانوية: 250 مم'], ok: true })
  checks.push({ id: 'hb0', part: 'hb', a: pY(6000, z0 + W / 2 + 150), b: pY(xh0, z0 + W / 2 + 150), t: [`Bend start to support: ${Math.round(xh0 - 6000)} mm`, `بداية الانحناء إلى الدعامة: ${Math.round(xh0 - 6000)} مم`], ok: xh0 - 6000 <= 610 })
  checks.push({ id: 'hb45', part: 'trapeze', a: [p45.x, Y1 + r.A + 120, p45.z], b: [p45.x, Y1 - 60, p45.z], t: ['Support at the 45° point', 'دعامة عند نقطة 45°'], ok: true })
  checks.push({ id: 'hb1', part: 'trapeze', a: [xc + W / 2 + 150, Y1 - 230, zEnd], b: [xc + W / 2 + 150, Y1 - 230, zTo1], t: ['Bend end to trapeze: 400 mm', 'نهاية الانحناء إلى الأرجوحة: 400 مم'], ok: true })
  const need = 12 * 57, up = SYS_RAD[sy].find(x => x * IN >= need)
  const pv = M.pt((M.marks.riserEnd + M.marks.h0) / 2, 0, -W / 2 - 200)
  checks.push({ id: 'rad', part: 'vo', a: [xr + R, Y1 - R, pv.z], b: pv.toArray() as V3, t: R >= need ? [`Radius ${Math.round(R)} mm vs 12 × 57 = ${need} mm`, `نصف القطر ${Math.round(R)} مم مقابل 12 × 57 = ${need} مم`] : (up ? [`Radius ${Math.round(R)} mm is under 12 × 57 = ${need} mm for the largest cable: use ${up} in`, `نصف القطر ${Math.round(R)} مم أقل من 12 × 57 = ${need} مم لأكبر كابل: استخدم ${up} بوصة`]
      : [`Radius ${Math.round(R)} mm is under 12 × 57 = ${need} mm for the largest cable, and this system's fittings stop at ${Math.max(...SYS_RAD[sy])} in: this cable needs a system with larger fittings`, `نصف القطر ${Math.round(R)} مم أقل من 12 × 57 = ${need} مم لأكبر كابل، وقطع هذا النظام تتوقف عند ${Math.max(...SYS_RAD[sy])} بوصة: يحتاج هذا الكابل نظاماً بقطع أكبر`]), ok: R >= need })
  const fillW = nPow * 57 + 39 + 20
  checks.push({ id: 'fill', part: 'pwr', a: M.pt(sx(1600), rt + 80, -W / 2).toArray() as V3, b: M.pt(sx(1600), rt + 80, W / 2).toArray() as V3, t: [`Single layer: ${fillW} mm of cable on ${Math.round(W)} mm`, `طبقة واحدة: ${fillW} مم كابلات على ${Math.round(W)} مم`], ok: fillW <= W })
  if (sp.upper) checks.push({ id: 'tiers', part: 'rack', a: [-450, Y1 + r.A, 1700], b: [-450, Y2 - 190, 1700], t: [`Clear between tiers: ${Math.round(Y2 - 190 - Y1 - r.A)} mm`, `الفراغ بين الطابقين: ${Math.round(Y2 - 190 - Y1 - r.A)} مم`], ok: Y2 - 190 - Y1 - r.A >= 300 })
  if (sp.upper) checks.push({ id: 'is', part: 'barrier', a: [2000, Y2 + 140, 480], b: [2000, Y2 + 140, 520], t: ['IS separated by earthed barrier', 'فصل IS بحاجز مؤرض'], ok: true })
  if (PN.jump) checks.push({ id: 'bond', part: 'jumper', a: M.pt(sJx - 140, 20, W / 2 + 40).toArray() as V3, b: M.pt(sJx + 140, 20, W / 2 + 40).toArray() as V3, t: ['Jumpers across the expansion joint', 'وصلات ربط عبر وصلة التمدد'], ok: true })

  const sizes = { W, R, A: r.A, Y1, Y2, xb, xh0, lcsZ: yLcs.lcsZ, motorZ: yLcs.motorZ }
  return { parts, checks, spec: sp, sizes }
}
const rt4 = (r: Rail) => r.A - r.Bd

/* ---------------- from the quote engine ---------------- */
export function specFromQuote(t: TraySpec, q?: Quote): SysSpec {
  const series = q?.title.match(/B-Line (\d{3}) steel/)?.[1] ?? '464'
  const rail = SERIES.find(s => s.id === series)?.rail ?? 6
  const radQ = q?.lines.map(l => l.pn.match(/(?:HB|VO|VI|HT|HX)(\d{2})\b/)?.[1]).find(Boolean)
  return { w: t.widthIn, series, rail, rung: t.rung, finish: t.finish, cover: t.cover, rad: radQ ? +radQ : t.radiusIn >= 36 || t.cableOdMm * 12 / 25.4 > 24 ? 36 : t.radiusIn }
}
// Which part of the system shows a quote line
export function partFor(pn: string): string | null {
  const T: [RegExp, string][] = [
    [/^8[012]2[A-Z]*-\d+-/, 'cover'], [/-\d*VO\d/, 'vo'], [/-\d*VI\d/, 'vo'], [/-\d*HB\d/, 'hb'], [/-(HT|HX)\d/, 'tee'], [/-(SR|LR|RR)\d/, 'red'],
    [/^8[012][34]/, 'cover'], [/^\d{3}[PG]\d{2}-/, 's1'], [/^9(G|ZN)-800\d/, 'splice'], [/^9(G|ZN)-801\d/, 'exp'], [/^99-N1/, 'jumper'],
    [/1249HD/, 'holddown'], [/1249$/, 'guide'], [/^9[PG]-\d+-90\d4/, 'cover'], [/^B22|^ATR/, 'trapeze'], [/2351/, 'earth'],
  ]
  return T.find(([re]) => re.test(pn))?.[1] ?? null
}
