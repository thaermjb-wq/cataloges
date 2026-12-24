// The 3D parts library for the cable tray project: one model per catalog item, built once in its own frame
// (x along the run, y up, z across; millimetres) and placed many times. Every model is split into pieces, and every
// piece names what it is, so clicking one bolt can show every bolt of that kind in the project.
// Dimensions: side rails from catalog APP-6 (steel rail design data), fittings from L-3 to L-7 (3 in tangents,
// inside radius, reducer lengths), splice plates J-11 (8-hole pattern, RNCB bolts and SFHN nuts from J-13),
// trapeze kits J-18, clamps and guides J-16/J-17, drop-outs J-14, covers and clamps J-22/J-23, ground clamps J-15.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export type V3 = [number, number, number]
export type Tx = [string, string]
export type Mat = 'gal' | 'pre' | 'ss' | 'alu' | 'frp' | 'hw' | 'dark' | 'rack' | 'conc' | 'cu' | 'gy' | 'equip' | 'lcs' | 'red' | 'grn' | 'chan' | 'cover'
export const KMATS: Record<Mat, { c: string; m: number; r: number }> = {
  gal: { c: '#9aa1a0', m: 0.45, r: 0.68 }, pre: { c: '#cfd6da', m: 0.75, r: 0.3 }, ss: { c: '#e2e5e7', m: 0.92, r: 0.16 }, alu: { c: '#e9e6df', m: 0.55, r: 0.38 }, frp: { c: '#b4b8b2', m: 0, r: 0.62 }, hw: { c: '#8a9196', m: 0.8, r: 0.35 },
  dark: { c: '#2b3036', m: 0.1, r: 0.8 }, rack: { c: '#5d6b79', m: 0.3, r: 0.6 }, conc: { c: '#bdb7ab', m: 0, r: 0.95 }, cu: { c: '#c8763a', m: 0.85, r: 0.3 },
  gy: { c: '#4f9a3c', m: 0.1, r: 0.5 }, equip: { c: '#4c6c8c', m: 0.3, r: 0.5 }, lcs: { c: '#34373b', m: 0.1, r: 0.55 }, red: { c: '#c93c35', m: 0.1, r: 0.4 },
  grn: { c: '#2f9e4f', m: 0.1, r: 0.4 }, chan: { c: '#b9c0c4', m: 0.65, r: 0.38 }, cover: { c: '#b8c0c4', m: 0.55, r: 0.45 },
}

/* ---------- what a piece is: the thing selected when it is clicked ---------- */
// item = select the whole catalog item (a ladder, a fitting, a splice pair); any other value names a part of its own.
export type Ident = 'item' | 'rncb' | 'sfhn' | 'hhcs' | 'n525' | 'b202' | 'hn12' | 'c1205' | 'atr' | 'bclamp' | 'rack' | 'cond' | 'equip'
export const IDENTS: Record<Exclude<Ident, 'item'>, { n: Tx; pn: (fin: string) => string; d: Tx; page: string }> = {
  rncb: { n: ['Ribbed neck carriage bolt 3/8 in × 3/4 in', 'مسمار عربة بعنق مضلع 3/8 × 3/4 بوصة'], pn: f => `RNCB 3/8" x 3/4" ${f === 'G' ? 'CZ' : 'ZN'}`, page: 'J-13',
    d: ['Splice and fitting hardware. The domed head sits inside the tray so cables slide over it; the ribbed neck stops it turning while the nut is tightened. CZ (chromium zinc) for hot-dip galvanized tray, ZN for pre-galvanized; SS6 for 316 stainless.', 'عتاد الوصلات. الرأس المقبب داخل الحامل لتنزلق الكابلات فوقه، والعنق المضلع يمنعه من الدوران عند شد الصامولة.'] },
  sfhn: { n: ['Serrated flange hex nut 3/8 in-16', 'صامولة سداسية بشفة مسننة 3/8-16'], pn: f => `SFHN 3/8"-16 ${f === 'G' ? 'CZ' : 'ZN'}`, page: 'J-13',
    d: ['The nut on the outside of the side rail. Its serrated flange bites the plate so it does not loosen with vibration and keeps the earth path through the splice.', 'الصامولة على الجهة الخارجية للحافة الجانبية؛ شفتها المسننة تعض اللوح فلا ترتخي مع الاهتزاز وتحافظ على مسار التأريض.'] },
  hhcs: { n: ['Hex head cap screw 1/2 in × 7/8 in', 'برغي سداسي الرأس 1/2 × 7/8 بوصة'], pn: f => `HHC Screw 1/2 x 7/8 ${f === 'G' ? 'SS6' : 'ZN'}`, page: 'J-18',
    d: ['Fixes each hold-down/guide clamp to the trapeze channel through the channel nut. Part of the trapeze kit.', 'يثبت كل مشبك على القناة عبر صامولة القناة. جزء من طقم الحامل المعلق.'] },
  n525: { n: ['Channel nut N525WO', 'صامولة قناة N525WO'], pn: f => `N525 WO ${f === 'G' ? 'SS6' : 'ZN'}`, page: 'J-18',
    d: ['Spring-less channel nut that grips the in-turned lips of the B22 strut, so a clamp can be fixed anywhere along it.', 'صامولة تمسك بشفاه القناة B22 فيمكن تثبيت المشبك في أي موضع.'] },
  b202: { n: ['Square washer B202, 1/2 in', 'وردة مربعة B202 مقاس 1/2'], pn: f => `B202 ${f === 'G' ? 'HDG' : 'ZN'} 1/2" sq washer`, page: 'J-18',
    d: ['Spreads the rod load over the channel; one above and one below the channel on each rod.', 'توزع حمل القضيب على القناة؛ واحدة فوق وأخرى تحت القناة على كل قضيب.'] },
  hn12: { n: ['Hex nut 1/2 in', 'صامولة سداسية 1/2 بوصة'], pn: f => `HN 1/2 ${f === 'G' ? 'SS6' : 'ZN'}`, page: 'J-18',
    d: ['Locks the channel on the hanger rod at the right height: nut and washer above, nut and washer below.', 'تثبت القناة على القضيب على الارتفاع الصحيح.'] },
  c1205: { n: ['Cable tray clamp/guide 9ZN-1205', 'مشبك/دليل الحامل 9ZN-1205'], pn: f => `9${f === 'G' ? 'G' : 'ZN'}-1205`, page: 'J-16',
    d: ['No-twist clamp on the bottom flange of the side rail. Turned one way it clamps the tray (anchor); turned over it guides it and lets it slide for expansion.', 'مشبك على الشفة السفلية للحافة: في وضع يثبت الحامل وفي الوضع المقلوب يوجهه ويسمح بانزلاقه للتمدد.'] },
  atr: { n: ['All-thread rod 1/2 in-13 (ATR)', 'قضيب ملولب بالكامل 1/2 (ATR)'], pn: () => 'ATR 1/2"-13', page: 'J-15',
    d: ['Hanger rod from the steel above to the trapeze. Ordered separately from the kit and cut to length; one per side.', 'قضيب التعليق من الحديد العلوي إلى الحامل المعلق، يطلب منفصلًا ويقص بالطول.'] },
  bclamp: { n: ['Beam clamp for the hanger rod', 'مشبك عارضة لقضيب التعليق'], pn: () => 'B441-22 (confirm)', page: 'J-21',
    d: ['Hangs the rod from the steel beam flange without drilling or welding. B441-22 is one catalog option; confirm the model for the beam size and load.', 'يعلق القضيب من شفة العارضة دون ثقب أو لحام. تأكد من الطراز حسب العارضة والحمل.'] },
  rack: { n: ['Pipe rack steel (by others)', 'حديد حامل الأنابيب (من الغير)'], pn: () => 'Structural steel', page: '',
    d: ['The plant structure the tray sits on: columns and tier beams, usually by the civil/structural contractor. Not in the tray quote.', 'الهيكل الذي يرتكز عليه الحامل، عادة من مقاول الإنشاءات. ليس ضمن عرض الحامل.'] },
  cond: { n: ['Earth conductor', 'موصل التأريض'], pn: () => 'Bare Cu / green-yellow (by project spec)', page: 'J-15',
    d: ['Separate earth conductor run along the tray where the project asks for it, bonded to the tray with ground wire clamps.', 'موصل تأريض منفصل بطول الحامل عند طلب المشروع، يربط بالحامل بمشابك أسلاك التأريض.'] },
  equip: { n: ['Equipment (by others)', 'المعدات (من الغير)'], pn: () => 'Ex equipment', page: '',
    d: ['Where the cables end: motors and local control stations at grade.', 'حيث تنتهي الكابلات: المحركات ومحطات التحكم المحلية.'] },
}

export type Piece = { id: string; n: Tx; ident: Ident; mat: Mat; geo: THREE.BufferGeometry; ex: V3; q: number } // q: how many physical pieces it holds
export type Kind = 'str' | 'fit' | 'spl' | 'exp' | 'jmp' | 'hd' | 'gd' | 'trap' | 'rod' | 'post' | 'cov' | 'fcov' | 'cclamp' | 'gclamp' | 'drop' | 'rack' | 'equip' | 'cond'
export type Ends = { end: THREE.Matrix4; branch?: THREE.Matrix4[] } // where the next item starts, in this item's frame
export type ItemDef = { key: string; pn: string; kind: Kind; n: Tx; pieces: Piece[]; len: number; ends: Ends; src: 'cat' | 'approx' | 'confirm'; page: string; facts: [string, string, string][]; path?: THREE.Vector3[] }

/* ---------- rails (APP-6, steel; inches → mm) ---------- */
export type Rail = { A: number; B: number; C: number; D: number; E: number }
const IN = 25.4
const RAIL_IN: Record<string, [number, number, number, number, number]> = {
  248: [4.188, 3.14, 0.048, 1.0, 0.392], 346: [4.188, 3.13, 0.06, 1.5, 0.655], 444: [4.188, 3.11, 0.075, 1.5, 0.67],
  258: [5.188, 4.14, 0.048, 1.0, 0.392], 356: [5.188, 4.13, 0.06, 1.5, 0.655], 454: [5.188, 4.11, 0.075, 1.5, 0.67],
  268: [6.188, 5.14, 0.048, 1.0, 0.392], 366: [6.188, 5.14, 0.06, 1.5, 0.655], 464: [6.188, 5.11, 0.075, 1.5, 0.67],
  378: [7.188, 6.14, 0.048, 1.5, 0.643], 476: [7.188, 6.13, 0.06, 1.5, 0.655], 574: [7.188, 6.11, 0.075, 1.5, 0.67],
}
export function railOf(series: string): Rail {
  const r = RAIL_IN[series] ?? RAIL_IN[464]
  return { A: r[0] * IN, B: r[1] * IN, C: Math.max(1.6, r[2] * IN), D: r[3] * IN, E: r[4] * IN }
}
// Side rail cross-section in (out, up): web on the tray side, flanges and return lips outward (APP-6 drawing).
function railProfile(r: Rail): [number, number][] {
  const t = r.C, lip = Math.min(10, r.E * 0.6)
  return [[0, 0], [r.D, 0], [r.D, lip], [r.D - t, lip], [r.D - t, t], [t, t], [t, r.A - t], [r.D - t, r.A - t], [r.D - t, r.A - lip], [r.D, r.A - lip], [r.D, r.A], [0, r.A]]
}

/* ---------- frames, paths and sweeps ---------- */
type F = { p: THREE.Vector3; T: THREE.Vector3; N: THREE.Vector3; B: THREE.Vector3 }
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const F0 = (): F => ({ p: v(), T: v(1, 0, 0), N: v(0, 1, 0), B: v(0, 0, 1) })
const cf = (f: F): F => ({ p: f.p.clone(), T: f.T.clone(), N: f.N.clone(), B: f.B.clone() })
export type Seg = { L: number } | { Y: number; R: number } | { P: number; R: number } // Y: yaw toward +z (deg); P: pitch up (deg)
function walk(start: F, segs: Seg[], step = Math.PI / 40): F[] {
  const out = [cf(start)]
  let f = cf(start)
  for (const s of segs) {
    if ('L' in s) { f = { ...cf(f), p: f.p.clone().add(f.T.clone().multiplyScalar(s.L)) }; out.push(cf(f)); continue }
    const yaw = 'Y' in s, ang = ((yaw ? s.Y : s.P) * Math.PI) / 180, sg = Math.sign(ang), R = s.R
    const C = f.p.clone().add((yaw ? f.B : f.N).clone().multiplyScalar(R * sg))
    const axis = yaw ? f.N.clone() : f.B.clone(), n = Math.max(2, Math.ceil(Math.abs(ang) / step))
    const f0 = cf(f)
    for (let i = 1; i <= n; i++) {
      // yaw toward +z: rotate about N by -angle; pitch up: rotate about B by +angle
      const qq = new THREE.Quaternion().setFromAxisAngle(axis, (yaw ? -ang : ang) * i / n)
      f = { p: C.clone().add(f0.p.clone().sub(C).applyQuaternion(qq)), T: f0.T.clone().applyQuaternion(qq), N: f0.N.clone().applyQuaternion(qq), B: f0.B.clone().applyQuaternion(qq) }
      out.push(cf(f))
    }
  }
  return out
}
const off = (fs: F[], up: number, side: number): F[] => fs.map(f => ({ ...cf(f), p: f.p.clone().add(f.N.clone().multiplyScalar(up)).add(f.B.clone().multiplyScalar(side)) }))
// Sweeps a closed 2D profile (out along `sideDir`·B, up along N) through the frames; flat-shaded, with end caps.
function sweep(profile: [number, number][], fs: F[], sideDir = 1, caps = true): THREE.BufferGeometry {
  const pos: number[] = []
  const ring = (f: F) => profile.map(([a, b]) => f.p.clone().add(f.B.clone().multiplyScalar(a * sideDir)).add(f.N.clone().multiplyScalar(b)))
  const rings = fs.map(ring), n = profile.length
  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z)
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n; j++) {
    const a = rings[i][j], b = rings[i][(j + 1) % n], c = rings[i + 1][(j + 1) % n], d = rings[i + 1][j]
    if (sideDir > 0) { tri(a, b, c); tri(a, c, d) } else { tri(a, c, b); tri(a, d, c) }
  }
  if (caps) {
    const idx = THREE.ShapeUtils.triangulateShape(profile.map(([a, b]) => new THREE.Vector2(a, b)), [])
    for (const [k, r] of [[0, rings[0]], [1, rings[rings.length - 1]]] as const) for (const t of idx) {
      const [a, b, c] = t.map(i => r[i])
      if ((k === 0) === sideDir > 0) tri(a, c, b); else tri(a, b, c)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.computeVertexNormals()
  return g
}
// Oriented box: centre, along-axis, up-axis, size [along, up, across]
function obox(c: THREE.Vector3, x: THREE.Vector3, y: THREE.Vector3, s: V3) {
  const a = x.clone().normalize(), zc = a.clone().cross(y).normalize(), b = zc.clone().cross(a)
  const g = new THREE.BoxGeometry(...s)
  g.applyMatrix4(new THREE.Matrix4().makeBasis(a, b, zc).setPosition(c))
  return g.toNonIndexed()
}
const box = (cx: number, cy: number, cz: number, sx: number, sy: number, sz: number) => obox(v(cx, cy, cz), v(1, 0, 0), v(0, 1, 0), [sx, sy, sz])
function cyl(a: THREE.Vector3, b: THREE.Vector3, r: number, seg = 10, r2?: number) {
  const d = b.clone().sub(a), h = d.length(), y = d.clone().normalize()
  const ref = Math.abs(y.y) < 0.9 ? v(0, 1, 0) : v(1, 0, 0)
  const x = ref.clone().cross(y).normalize(), z = x.clone().cross(y)
  const g = new THREE.CylinderGeometry(r2 ?? r, r, h, seg)
  g.applyMatrix4(new THREE.Matrix4().makeBasis(x, y, z).setPosition(a.clone().add(b).multiplyScalar(0.5)))
  return g.toNonIndexed()
}
function hex(a: THREE.Vector3, b: THREE.Vector3, r: number) { return cyl(a, b, r, 6) }
function dome(c: THREE.Vector3, dir: THREE.Vector3, r: number) {
  const g = new THREE.SphereGeometry(r, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2)
  g.scale(1, 0.45, 1)
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v(0, 1, 0), dir.clone().normalize()))
  g.translate(c.x, c.y, c.z)
  return g.toNonIndexed()
}
const merge = (gs: THREE.BufferGeometry[]) => {
  const ok = gs.filter(Boolean).map(g => (g.index ? g.toNonIndexed() : g))
  ok.forEach(g => { if (g.getAttribute('uv')) g.deleteAttribute('uv'); if (!g.getAttribute('normal')) g.computeVertexNormals() })
  const m = ok.length ? mergeGeometries(ok) : new THREE.BufferGeometry()
  ok.forEach(g => g.dispose())
  return m ?? new THREE.BufferGeometry()
}
const P = (id: string, n: Tx, ident: Ident, mat: Mat, gs: THREE.BufferGeometry[], ex: V3 = [0, 0, 0], q = 1): Piece => ({ id, n, ident, mat, geo: merge(gs), ex, q })
const mOf = (f: F) => new THREE.Matrix4().makeBasis(f.T, f.N, f.B).setPosition(f.p)

/* ---------- ladder bits along any centreline ---------- */
const rungGeo = (f: F, W: number, r: Rail) => {
  const yt = r.A - r.B, c = f.p.clone().add(f.N.clone().multiplyScalar(yt - 1.2))
  const leg = (dx: number) => obox(f.p.clone().add(f.N.clone().multiplyScalar(yt - 12)).add(f.T.clone().multiplyScalar(dx)), f.T, f.N, [2, 22, W])
  return [obox(c, f.T, f.N, [38, 2.4, W]), leg(-18), leg(18)]
}
function ladder(fs: F[], W: number, r: Rail, pitch: number, sb = false) {
  const rails = [sweep(railProfile(r), off(fs, 0, W / 2), 1), sweep(railProfile(r), off(fs, 0, -W / 2), -1)]
  const rungs: THREE.BufferGeometry[] = []
  // solid bottom: a continuous sheet resting on the lower flanges, with shallow longitudinal stiffening ribs, in place of rungs
  if (sb) {
    const t = Math.max(1.2, r.C), z = r.C
    rungs.push(sweep([[0, z], [W, z], [W, z + t], [0, z + t]], off(fs, 0, -W / 2), 1))
    const nr = Math.max(2, Math.round(W / 150))
    for (let i = 1; i < nr; i++) { const c = (i * W) / nr; rungs.push(sweep([[c - 10, z + t], [c + 10, z + t], [c + 6, z + t + 5], [c - 6, z + t + 5]], off(fs, 0, -W / 2), 1)) }
    return { rails, rungs }
  }
  let acc = 0, next = pitch / 2
  for (let i = 0; i < fs.length - 1; i++) {
    const d = fs[i].p.distanceTo(fs[i + 1].p)
    while (next <= acc + d && next < total(fs) - 25) {
      const u = (next - acc) / d, f = lerpF(fs[i], fs[i + 1], u)
      rungs.push(...rungGeo(f, W, r)); next += pitch
    }
    acc += d
  }
  return { rails, rungs }
}
const total = (fs: F[]) => fs.reduce((a, f, i) => (i ? a + f.p.distanceTo(fs[i - 1].p) : 0), 0)
function lerpF(a: F, b: F, u: number): F {
  const N = a.N.clone().lerp(b.N, u).normalize(), T = a.T.clone().lerp(b.T, u).normalize()
  return { p: a.p.clone().lerp(b.p, u), T, N, B: T.clone().cross(N).normalize() }
}

/* ---------- catalog items ---------- */
export type Spec = { series: string; fin: 'G' | 'P'; rung: number; w: number; rad: number; m?: 'al' | 'ss' | 'frp' | 'wm'; sb?: boolean; ss?: 'SS4' | 'SS6' }
// Wire mesh basket along any centreline: 4.5 mm (0.177 in) wires (D-6), mesh about 50 × 100 mm, T-welded top wire.
// Returns the longitudinal wires as `rails` and the U-shaped cross wires as `rungs`, so callers treat it like a ladder.
const WIRE = 4.5
const sq: [number, number][] = [[-WIRE / 2, -WIRE / 2], [WIRE / 2, -WIRE / 2], [WIRE / 2, WIRE / 2], [-WIRE / 2, WIRE / 2]]
function basket(fs: F[], W: number, H: number) {
  const rails: THREE.BufferGeometry[] = [], rungs: THREE.BufferGeometry[] = []
  const nb = Math.max(2, Math.round(W / 50))
  for (let i = 0; i <= nb; i++) rails.push(sweep(sq, off(fs, WIRE / 2, -W / 2 + (i * W) / nb), 1))
  const ns = Math.max(1, Math.round(H / 50))
  for (const sd of [1, -1]) for (let j = 1; j <= ns; j++) rails.push(sweep(sq, off(fs, Math.min(H, (j * H) / ns), sd * W / 2), 1))
  let acc = 0, next = 50
  const L = total(fs)
  for (let i = 0; i < fs.length - 1; i++) {
    const d = fs[i].p.distanceTo(fs[i + 1].p)
    while (next <= acc + d && next < L - 20) {
      const f = lerpF(fs[i], fs[i + 1], (next - acc) / d), c = f.p.clone().add(f.N.clone().multiplyScalar(WIRE / 2))
      rungs.push(obox(c, f.T, f.N, [WIRE, WIRE, W]))
      for (const sd of [1, -1]) rungs.push(obox(f.p.clone().add(f.B.clone().multiplyScalar(sd * W / 2)).add(f.N.clone().multiplyScalar(H / 2)), f.T, f.N, [WIRE, H, WIRE]))
      next += 100
    }
    acc += d
  }
  return { rails, rungs }
}
const tray = (fs: F[], W: number, r: Rail, pitch: number, s: Spec) => (s.m === 'wm' ? basket(fs, W, r.A) : ladder(fs, W, r, pitch, s.sb))
const pad2 = (n: number) => String(n).padStart(2, '0')
const finName = (f: string): Tx => (f === 'G' ? ['hot-dip galvanized after fabrication (HDGAF)', 'مجلفن بالغمس الساخن بعد التصنيع'] : ['pre-galvanized', 'مجلفن مسبقًا'])
// the material the model is drawn in follows the line (aluminium, stainless, GRP) and, for steel, the finish code
const matOf = (s: Spec): Mat => (s.m === 'al' ? 'alu' : s.m === 'ss' ? 'ss' : s.m === 'frp' ? 'frp' : s.fin === 'G' ? 'gal' : 'pre')
const matName = (s: Spec): Tx => (s.m === 'al' ? ['aluminium', 'ألومنيوم'] : s.m === 'ss' ? [`stainless steel${s.ss ? ' (' + s.ss + ')' : ''}`, `فولاذ مقاوم للصدأ${s.ss ? ' (' + s.ss + ')' : ''}`] : s.m === 'frp' ? ['GRP (glass-reinforced plastic)', 'بلاستيك مقوى بالألياف الزجاجية (GRP)'] : finName(s.fin))
const rmm = (s: Spec) => s.rad * IN
const TAN = 3 * IN // fittings have 3 in tangents (L-3)
const prefix = (s: Spec) => `${Math.round(railOf(s.series).A / IN - 0.188)}${s.fin}`

export function straight(s: Spec, lenIn: number, cut?: number): ItemDef {
  const r = railOf(s.series), W = s.w * IN, L = (cut ?? lenIn) * IN
  const fs = walk(F0(), [{ L }])
  const { rails, rungs } = tray(fs, W, r, s.rung * IN, s)
  const pn = `${s.series}${s.m === 'al' ? 'A' : s.m === 'ss' ? (s.ss ?? 'SS6') : s.fin}${s.sb ? 'SB' : pad2(s.rung)}-${pad2(s.w)}-${lenIn}`
  return {
    key: `str|${pn}|${cut ?? ''}`, pn, kind: 'str', src: 'cat', page: `J-${r.A < 120 ? 3 : r.A < 145 ? 5 : r.A < 170 ? 7 : 9}`, len: L,
    n: cut ? [`Ladder straight section, field cut to ${(L / 1000).toFixed(2)} m`, `مقطع سلمي مستقيم مقصوص في الموقع إلى ${(L / 1000).toFixed(2)} م`] : s.sb ? ['Solid bottom straight section', 'مقطع مستقيم بقاع مصمت'] : ['Ladder straight section', 'مقطع سلمي مستقيم'],
    pieces: [P('rails', ['Side rails', 'الحافتان الجانبيتان'], 'item', matOf(s), rails, [0, 0, 0]), P('rungs', s.sb ? ['Solid bottom', 'القاع المصمت'] : ['Rungs', 'الدرجات'], 'item', matOf(s), rungs, [0, 120, 0])],
    ends: { end: new THREE.Matrix4().makeTranslation(L, 0, 0) },
    facts: [['Series', 'السلسلة', `${s.series}: ${Math.round(r.A / IN)} in rail, ${(r.B / IN).toFixed(2)} in loading depth`], ['Width', 'العرض', `${s.w} in (${Math.round(W)} mm) inside`], s.sb ? ['Bottom', 'القاع', 'solid bottom (no rungs)'] : ['Rungs', 'الدرجات', `${s.rung} in (${Math.round(s.rung * IN)} mm) spacing`],
      ['Length', 'الطول', `${lenIn / 12} ft (${(lenIn * IN / 1000).toFixed(2)} m)${cut ? `, cut to ${(L / 1000).toFixed(2)} m` : ''}`], ['Material / finish', 'المادة / التشطيب', matName(s)[0]], ['Splice plates', 'ألواح الوصل', 'one pair with hardware included (J-11)']],
  }
}

type FitT = 'hb' | 'vo' | 'vi' | 'ht' | 'hx' | 'sr'
const FIT_N: Record<FitT, Tx> = { hb: ['Horizontal bend', 'كوع أفقي'], vo: ['Vertical outside bend', 'كوع رأسي خارجي'], vi: ['Vertical inside bend', 'كوع رأسي داخلي'], ht: ['Horizontal tee', 'تفريعة أفقية'], hx: ['Horizontal cross', 'تقاطع أفقي'], sr: ['Straight reducer', 'مخفض مستقيم'] }
export function fitting(t: FitT, s: Spec, ang = 90, dir = 1, toW = 12): ItemDef {
  const r = railOf(s.series), W = s.w * IN, R = rmm(s), pre = prefix(s), mt = matOf(s), pitch = 9 * IN
  const pieces: Piece[] = [], gs: THREE.BufferGeometry[] = [], rg: THREE.BufferGeometry[] = []
  let ends: Ends, pn = '', len = 0, page = 'L-4'
  const path: THREE.Vector3[] = []
  if (t === 'hb' || t === 'vo' || t === 'vi') {
    const Rc = t === 'hb' ? R + W / 2 : t === 'vo' ? R : R + r.A
    const segs: Seg[] = [{ L: TAN }, t === 'hb' ? { Y: ang * dir, R: Rc } : { P: t === 'vo' ? -ang : ang, R: Rc }, { L: TAN }]
    const fs = walk(F0(), segs)
    const { rails, rungs } = tray(fs, W, r, pitch, s)
    gs.push(...rails); rg.push(...rungs)
    fs.forEach(f => path.push(f.p.clone()))
    ends = { end: mOf(fs[fs.length - 1]) }
    pn = `${pre}-${pad2(s.w)}-${ang}${t.toUpperCase()}${s.rad}`; len = total(fs)
    page = t === 'hb' ? (ang >= 60 ? 'L-4' : 'L-5') : ang === 90 ? 'L-12' : ang === 60 ? 'L-13' : ang === 45 ? 'L-14' : 'L-15'
  } else if ((t === 'ht' || t === 'hx') && s.m === 'wm') {
    const A = R + W / 2 + TAN, Lm = 2 * A
    const main = tray(walk(F0(), [{ L: Lm }]), W, r, pitch, s); gs.push(...main.rails); rg.push(...main.rungs)
    const sides = t === 'hx' ? [1, -1] : [1]
    for (const sd of sides) { const b = tray(walk({ p: v(A, 0, sd * W / 2), T: v(0, 0, sd), N: v(0, 1, 0), B: v(-sd, 0, 0) }, [{ L: A - W / 2 }]), W, r, pitch, s); gs.push(...b.rails); rg.push(...b.rungs) }
    ends = { end: new THREE.Matrix4().makeTranslation(Lm, 0, 0), branch: sides.map(sd => new THREE.Matrix4().makeBasis(v(0, 0, sd), v(0, 1, 0), v(-sd, 0, 0)).setPosition(A, 0, sd * A)) }
    pn = `${pre}-${pad2(s.w)}-${t.toUpperCase()}${s.rad}`; len = Lm; page = 'L-6'
    path.push(v(0, 0, 0), v(Lm, 0, 0))
  } else if (t === 'ht' || t === 'hx') {
    // main run along x, branch toward +z (and -z for a cross); B = 2(R + W/2 + 3 in), A = R + W/2 + 3 in (L-6)
    const A = R + W / 2 + TAN, Lm = 2 * A, xc = A
    const sides = t === 'hx' ? [1, -1] : [1]
    const profile = railProfile(r)
    if (t === 'ht') gs.push(sweep(profile, off(walk(F0(), [{ L: Lm }]), 0, -W / 2), -1))
    for (const sd of sides) {
      for (const half of [-1, 1]) {
        // from the main end, straight to the fillet, fillet radius R around the corner, out along the branch
        const x0 = half < 0 ? 0 : Lm, xs = xc + half * (W / 2 + R)
        const st: F = half < 0 ? { p: v(x0, 0, sd * W / 2), T: v(1, 0, 0), N: v(0, 1, 0), B: v(0, 0, 1) } : { p: v(x0, 0, sd * W / 2), T: v(-1, 0, 0), N: v(0, 1, 0), B: v(0, 0, -1) }
        const turn = (half < 0 ? 1 : -1) * sd * 90
        const fs = walk(st, [{ L: Math.abs(xs - x0) }, { Y: turn, R }, { L: A - W / 2 - R }])
        // outward side of the profile must face away from the tray: toward -B relative to the turn
        const outward = half < 0 ? sd : -sd
        gs.push(sweep(profile, fs, outward))
      }
    }
    // rungs: main run full width, branch legs
    for (let x = pitch / 2; x < Lm - 20; x += pitch) rg.push(...rungGeo({ p: v(x, 0, 0), T: v(1, 0, 0), N: v(0, 1, 0), B: v(0, 0, 1) }, W, r))
    for (const sd of sides) for (let z = W / 2 + pitch / 2; z < A - 20; z += pitch) rg.push(...rungGeo({ p: v(xc, 0, sd * z), T: v(0, 0, sd), N: v(0, 1, 0), B: v(-sd, 0, 0) }, W, r))
    ends = { end: new THREE.Matrix4().makeTranslation(Lm, 0, 0), branch: sides.map(sd => new THREE.Matrix4().makeBasis(v(0, 0, sd), v(0, 1, 0), v(-sd, 0, 0)).setPosition(xc, 0, sd * A)) }
    pn = `${pre}-${pad2(s.w)}-${t.toUpperCase()}${s.rad}`; len = Lm; page = 'L-6'
    path.push(v(0, 0, 0), v(Lm, 0, 0))
  } else if (s.m === 'wm') {
    const Lr = (8 + 0.29167 * (s.w - toW)) * IN, b = tray(walk(F0(), [{ L: Lr }]), (W + toW * IN) / 2, r, pitch, s)
    gs.push(...b.rails); rg.push(...b.rungs)
    ends = { end: new THREE.Matrix4().makeTranslation(Lr, 0, 0) }
    pn = `${pre}-${pad2(s.w)}-SR${pad2(toW)}`; len = Lr; page = 'L-7'
    path.push(v(0, 0, 0), v(Lr, 0, 0))
  } else {
    // straight reducer: L = 8 in + 0.2917 × (W1 − W2) in (L-7 table)
    const W2 = toW * IN, Lr = (8 + 0.29167 * (s.w - toW)) * IN, d = (W - W2) / 2
    for (const sd of [1, -1]) {
      const a = v(0, 0, sd * W / 2), b = v(TAN, 0, sd * W / 2), c = v(Lr - TAN, 0, sd * W2 / 2), e = v(Lr, 0, sd * W2 / 2)
      for (const [p0, p1] of [[a, b], [b, c], [c, e]]) {
        const T = p1.clone().sub(p0).normalize(), N = v(0, 1, 0), B = T.clone().cross(N).multiplyScalar(-1)
        const f0: F = { p: p0, T, N, B }, f1: F = { p: p1, T, N, B }
        gs.push(sweep(railProfile(r), [f0, f1], sd))
      }
    }
    for (let x = pitch / 2; x < Lr - 20; x += pitch) { const u = Math.min(1, Math.max(0, (x - TAN) / (Lr - 2 * TAN))); rg.push(...rungGeo({ p: v(x, 0, 0), T: v(1, 0, 0), N: v(0, 1, 0), B: v(0, 0, 1) }, W - 2 * d * u, r)) }
    ends = { end: new THREE.Matrix4().makeTranslation(Lr, 0, 0) }
    pn = `${pre}-${pad2(s.w)}-SR${pad2(toW)}`; len = Lr; page = 'L-7'
    path.push(v(0, 0, 0), v(Lr, 0, 0))
  }
  pieces.push(P('rails', ['Side rails', 'الحافتان'], 'item', mt, gs), P('rungs', ['Rungs', 'الدرجات'], 'item', mt, rg, [0, 120, 0]))
  const nm: Tx = t === 'sr' ? FIT_N.sr : [`${ang && t !== 'ht' && t !== 'hx' ? ang + '° ' : ''}${FIT_N[t][0].toLowerCase()}`.replace(/^./, c => c.toUpperCase()), `${FIT_N[t][1]}${t !== 'ht' && t !== 'hx' ? ` ${ang}°` : ''}`]
  return {
    key: `fit|${pn}|${dir}`, pn, kind: 'fit', n: nm, pieces, len, ends, src: 'cat', page, path,
    facts: [['Catalog no.', 'رقم الكتالوج', `${pre}-${pad2(s.w)}-... : ${pre[0]} in rail, ${s.fin === 'G' ? 'HDGAF' : 'pre-galvanized'} (L-3)`], ['Width', 'العرض', `${s.w} in (${Math.round(W)} mm)`],
      ...(t === 'sr' ? [['Reduces to', 'يخفض إلى', `${toW} in; ${Math.round(len)} mm long (L-7)`] as [string, string, string]] : [['Inside radius', 'نصف القطر الداخلي', `${s.rad} in (${Math.round(R)} mm)`] as [string, string, string]]),
      ['Tangents', 'الامتدادات المستقيمة', '3 in (76 mm) at each end for splicing (L-3)'], ['Splice plates', 'ألواح الوصل', t === 'hx' ? '3 pairs included' : t === 'ht' ? '2 pairs included' : '1 pair included'],
      ...(t === 'hb' ? [['Supports', 'الدعامات', 'within 600 mm of each end and at the 45° point (NEMA VE 2)'] as [string, string, string]] : [])],
  }
}

// Splice plate pair (J-11): plates outside the web, carriage bolt heads inside the tray, nuts outside
export function splice(s: Spec, expansion: boolean): ItemDef {
  const r = railOf(s.series), W = s.w * IN, rail = Math.round(r.A / IN - 0.188), fin = s.fin === 'G' ? 'G' : 'ZN'
  const len = 9 * IN, h = r.A - 2 * r.C - 22, t = 3.4, plates: THREE.BufferGeometry[][] = [[], []], bolts: THREE.BufferGeometry[][] = [[], []], nuts: THREE.BufferGeometry[][] = [[], []], slots: THREE.BufferGeometry[] = []
  ;[1, -1].forEach((sd, i) => {
    const zw = sd * (W / 2 + r.C), zp = zw + sd * (t / 2 + 0.3)
    plates[i].push(box(0, r.A / 2, zp, len, h, t))
    for (const dx of [-0.4, -0.17, 0.17, 0.4]) for (const dy of [-0.27, 0.27]) {
      const x = dx * len, y = r.A / 2 + dy * h
      bolts[i].push(dome(v(x, y, sd * (W / 2 - 0.4)), v(0, 0, -sd), 8.5), cyl(v(x, y, sd * (W / 2 - 1)), v(x, y, zp + sd * 11), 4.6, 8))
      nuts[i].push(hex(v(x, y, zp + sd * (t / 2)), v(x, y, zp + sd * (t / 2 + 8)), 7.6), cyl(v(x, y, zp + sd * (t / 2)), v(x, y, zp + sd * (t / 2 + 1.6)), 10.5, 14))
      if (expansion && Math.abs(dx) > 0.3) slots.push(box(x + Math.sign(dx) * 3, y, zp + sd * (t / 2 + 0.2), 28, 10.5, 0.6))
    }
  })
  const pn = `9${fin}-80${expansion ? '1' : '0'}${rail}`
  return {
    key: `${expansion ? 'exp' : 'spl'}|${pn}|${s.w}`, pn, kind: expansion ? 'exp' : 'spl', src: 'approx', page: 'J-11', len: 0,
    n: expansion ? ['Expansion splice plates (pair)', 'ألواح وصلة التمدد (زوج)'] : ['Splice plates (pair)', 'ألواح الوصل (زوج)'],
    pieces: [
      P('plateL', ['Splice plate, near side', 'لوح الوصل، الجهة القريبة'], 'item', matOf(s), [...plates[0], ...slots.filter((_, j) => j < slots.length / 2)], [0, 0, 70]),
      P('plateR', ['Splice plate, far side', 'لوح الوصل، الجهة البعيدة'], 'item', matOf(s), [...plates[1], ...slots.filter((_, j) => j >= slots.length / 2)], [0, 0, -70]),
      P('boltL', IDENTS.rncb.n, 'rncb', 'hw', bolts[0], [0, 0, -40], 8), P('boltR', IDENTS.rncb.n, 'rncb', 'hw', bolts[1], [0, 0, 40], 8),
      P('nutL', IDENTS.sfhn.n, 'sfhn', 'hw', nuts[0], [0, 0, 130], 8), P('nutR', IDENTS.sfhn.n, 'sfhn', 'hw', nuts[1], [0, 0, -130], 8),
    ],
    ends: { end: new THREE.Matrix4() },
    facts: [['Fits', 'يناسب', `${rail} in side rails`], ['Hardware', 'العتاد', '8 RNCB 3/8 in carriage bolts and 8 SFHN nuts per plate (8-hole pattern)'], ...(expansion
      ? [['Movement', 'الحركة', '1 in (25 mm) expansion or contraction'], ['Needs', 'يتطلب', 'bonding jumpers on each side rail; supports within 24 in (600 mm) on both sides']] as [string, string, string][]
      : [['Earthing', 'التأريض', 'UL classified as equipment grounding conductor: no bonding jumper needed'], ['Supplied', 'التوريد', 'one pair with each straight section']] as [string, string, string][]),
      ['Plate size', 'مقاس اللوح', 'outline from the catalog drawing; length and hole spacing approximate']],
  }
}

export function jumper(s: Spec): ItemDef {
  const r = railOf(s.series), W = s.w * IN, gs: THREE.BufferGeometry[] = [], lugs: THREE.BufferGeometry[] = []
  for (const sd of [1, -1]) {
    const z = sd * (W / 2 + r.C + 20)
    const pts = [v(-150, r.A * 0.3, z), v(-60, r.A * 0.3 - 30, z + sd * 6), v(60, r.A * 0.3 - 30, z + sd * 6), v(150, r.A * 0.3, z)]
    const curve = new THREE.CatmullRomCurve3(pts)
    gs.push(new THREE.TubeGeometry(curve, 16, 4.5, 6).toNonIndexed())
    for (const x of [-150, 150]) lugs.push(box(x, r.A * 0.3, z - sd * 2, 34, 16, 2.5), hex(v(x, r.A * 0.3, z - sd * 16), v(x, r.A * 0.3, z + sd * 6), 7))
  }
  return {
    key: 'jmp|99-N1', pn: '99-N1', kind: 'jmp', n: ['Bonding jumper #1 Cu', 'وصلة ربط نحاسية #1'], src: 'cat', page: 'J-15', len: 0,
    pieces: [P('braid', ['Jumper conductor', 'موصل الوصلة'], 'item', 'cu', gs, [0, 0, 0], 2), P('lugs', ['Lugs and bolts', 'الأطراف والمسامير'], 'item', 'hw', lugs, [0, 0, 40])],
    ends: { end: new THREE.Matrix4() },
    facts: [['Conductor', 'الموصل', '#1 copper, 600 V rating'], ['Where', 'أين', 'across every expansion splice, on each side rail (2 per joint)'], ['Why', 'لماذا', 'an expansion joint slides, so it cannot be trusted as an earth path']],
  }
}

// 9(*)-1249HD hold-down clamp and 9(*)-1249 guide (J-17): grip the beam flange beside the rail, no drilling
export function beamClamp(s: Spec, guide: boolean): ItemDef {
  const r = railOf(s.series), W = s.w * IN, body: THREE.BufferGeometry[] = [], bolt: THREE.BufferGeometry[] = []
  for (const sd of [1, -1]) {
    const zr = sd * (W / 2 + r.D), top = guide ? 6 : 2.5
    body.push(box(0, r.C + top + 4, zr - sd * 4, 44, 8, 30), box(0, -6, zr + sd * 14, 44, r.C + top + 26, 9), box(0, -22, zr + sd * 2, 44, 8, 32))
    bolt.push(hex(v(0, -60, zr + sd * 4), v(0, -48, zr + sd * 4), 9), cyl(v(0, -48, zr + sd * 4), v(0, -16, zr + sd * 4), 5.4, 8))
  }
  const pn = `9${s.fin === 'G' ? 'G' : 'ZN'}-1249${guide ? '' : 'HD'}`
  return {
    key: `${guide ? 'gd' : 'hd'}|${pn}|${s.w}|${s.series}`, pn, kind: guide ? 'gd' : 'hd', src: 'approx', page: 'J-17', len: 0,
    n: guide ? ['Cable tray guide (pair)', 'دليل الحامل (زوج)'] : ['Cable tray hold-down clamp (pair)', 'مشبك تثبيت الحامل (زوج)'],
    pieces: [P('body', ['Clamp body', 'جسم المشبك'], 'item', 'hw', body, [0, 60, 0], 2), P('screw', ['Set screw', 'برغي الضغط'], 'item', 'hw', bolt, [0, -60, 0])],
    ends: { end: new THREE.Matrix4() },
    facts: [['Holds', 'يمسك', guide ? 'the tray sideways but lets it slide: expansion guide' : 'the tray down on the beam: anchor point'], ['Beam flange', 'شفة العارضة', 'up to 1 1/8 in (28.58 mm) thick, no drilling'], ['Quantity', 'العدد', 'sold in pieces: two per tray at each support'],
      ['Finish', 'التشطيب', s.fin === 'G' ? 'HDGAF (9G-...)' : 'zinc plated (9ZN-...)'], ['Shape', 'الشكل', 'from the catalog drawing, approximate']],
  }
}

// Trapeze support kit 9(*)-55ww-22SH (J-18): B22SH channel cut to length, 2 clamp/guides, screws, channel nuts, washers, nuts
const KIT_CH: Record<number, number> = { 6: 16, 9: 18, 12: 22, 18: 28, 24: 34, 30: 40, 36: 46, 42: 52 }
export function trapezeKit(s: Spec): ItemDef {
  const W = s.w * IN, Lc = (KIT_CH[s.w] ?? s.w + 10) * IN, r = railOf(s.series), fin = s.fin
  const chan: THREE.BufferGeometry[] = [], clamps: THREE.BufferGeometry[] = [], screws: THREE.BufferGeometry[] = [], cnuts: THREE.BufferGeometry[] = [], washers: THREE.BufferGeometry[] = [], nuts: THREE.BufferGeometry[] = []
  // B22 channel 1 5/8 in square, open side up, lips turned in
  const c = 41.3, t = 2.66
  chan.push(box(0, -c + t / 2, 0, c, t, Lc), box(-c / 2 + t / 2, -c / 2, 0, t, c, Lc), box(c / 2 - t / 2, -c / 2, 0, t, c, Lc), box(-c / 2 + 6, -t / 2, 0, 9, t, Lc), box(c / 2 - 6, -t / 2, 0, 9, t, Lc))
  for (let z = -Lc / 2 + 30; z < Lc / 2 - 20; z += 48) chan.push(box(0, -c + t / 2 - 0.4, z, 14, 0.8, 28))
  for (const sd of [1, -1]) {
    const zr = sd * (W / 2 + r.D / 2 + 6)
    clamps.push(box(0, 6, zr, 38, 4, 30), box(0, r.C + 10, zr - sd * 8, 38, 4, 22), box(0, 8, zr + sd * 13, 38, 14, 4))
    screws.push(hex(v(0, 8, zr + sd * 2), v(0, 15, zr + sd * 2), 9.5), cyl(v(0, -14, zr + sd * 2), v(0, 8, zr + sd * 2), 6.3, 8))
    cnuts.push(box(0, -12, zr + sd * 2, 22, 9, 40))
    const zrod = sd * (Lc / 2 - 38)
    washers.push(box(0, 2, zrod, 41, 5, 41), box(0, -c - 2.5, zrod, 41, 5, 41))
    nuts.push(hex(v(0, 4.5, zrod), v(0, 15.5, zrod), 11), hex(v(0, -c - 5, zrod), v(0, -c - 16, zrod), 11))
  }
  const pn = `9${fin}-55${pad2(s.w)}-22SH`
  return {
    key: `trap|${pn}|${s.series}`, pn, kind: 'trap', src: 'cat', page: 'J-18', len: 0,
    n: ['Trapeze support kit', 'طقم الحامل المعلق (ترابيز)'],
    pieces: [
      P('chan', ['B22SH channel', 'قناة B22SH'], 'item', 'chan', chan, [0, -80, 0]), P('clamps', IDENTS.c1205.n, 'c1205', 'hw', clamps, [0, 90, 0], 2),
      P('screws', IDENTS.hhcs.n, 'hhcs', 'hw', screws, [0, 150, 0], 2), P('cnuts', IDENTS.n525.n, 'n525', 'hw', cnuts, [0, 30, 0], 2),
      P('washers', IDENTS.b202.n, 'b202', 'hw', washers, [0, -40, 0], 4), P('nuts', IDENTS.hn12.n, 'hn12', 'hw', nuts, [0, -110, 0], 4),
    ],
    ends: { end: new THREE.Matrix4() },
    facts: [['Tray width', 'عرض الحامل', `${s.w} in`], ['Channel', 'القناة', `B22SH cut to ${KIT_CH[s.w] ?? '?'} in (${Math.round(Lc)} mm), pre-punched slots`], ['Uniform load', 'الحمل الموزع', s.w <= 6 ? '1350 lb (6.00 kN)' : s.w <= 9 ? '1250 lb (5.56 kN)' : s.w <= 12 ? '1125 lb (5.00 kN)' : s.w <= 18 ? '865 lb (3.85 kN)' : s.w <= 24 ? '700 lb (3.11 kN)' : s.w <= 30 ? '590 lb (2.62 kN)' : '510 lb (2.27 kN)'],
      ['In the kit', 'محتوى الطقم', '1 channel, 2 × 9ZN-1205 clamp/guide, 2 × 1/2 × 7/8 hex screws, 2 × N525WO channel nuts, 4 × B202 square washers, 4 × 1/2 hex nuts'], ['Rods', 'القضبان', '1/2 in threaded rod ordered separately'], ['Safety factor', 'معامل الأمان', '3.0 on all loads']],
  }
}

// Unit-height items scaled per placement: hanger rod (1 mm long, scaled), riser post, rack steel
export function rod(): ItemDef {
  return { key: 'rod', pn: 'ATR 1/2"-13', kind: 'rod', n: IDENTS.atr.n, src: 'cat', page: 'J-15', len: 0,
    pieces: [P('rod', IDENTS.atr.n, 'atr', 'hw', [cyl(v(0, 0, 0), v(0, 1, 0), 6.35, 8)])], ends: { end: new THREE.Matrix4() }, facts: [['Size', 'المقاس', '1/2 in-13, cut to length on site']] }
}
export function rodTop(): ItemDef {
  return { key: 'bclamp', pn: 'B441-22 (confirm)', kind: 'rod', n: IDENTS.bclamp.n, src: 'confirm', page: 'J-21', len: 0,
    pieces: [P('bc', IDENTS.bclamp.n, 'bclamp', 'hw', [box(0, 0, 0, 40, 14, 60), box(0, -16, 18, 40, 30, 8), hex(v(0, -30, 0), v(0, -8, 0), 10)])], ends: { end: new THREE.Matrix4() },
    facts: [['Load', 'الحمل', 'B441-22: 1200 lb (5.34 kN) per the J-21 table'], ['Status', 'الحالة', 'confirm the clamp model for the beam']] }
}
export function rackSteel(kind: 'col' | 'beam'): ItemDef {
  // unit member: 1 mm long along +y (column) or +z (beam), H-section 200 × 200
  const g = kind === 'col'
    ? [box(-94, 0.5, 0, 12, 1, 200), box(94, 0.5, 0, 12, 1, 200), box(0, 0.5, 0, 188, 1, 9)]
    : [box(0, -6, 0.5, 150, 12, 1), box(0, -194, 0.5, 150, 12, 1), box(0, -100, 0.5, 9, 176, 1)]
  return { key: `rack|${kind}`, pn: 'Structural steel', kind: 'rack', n: kind === 'col' ? ['Rack column', 'عمود الحامل'] : ['Rack tier beam', 'عارضة طابق الحامل'], src: 'approx', page: '', len: 0,
    pieces: [P(kind, IDENTS.rack.n, 'rack', 'rack', g)], ends: { end: new THREE.Matrix4() }, facts: [['By', 'من', 'structural contractor; shown for context']] }
}
export function riserPost(s: Spec): ItemDef {
  const W = s.w * IN, r = railOf(s.series), g: THREE.BufferGeometry[] = [], br: THREE.BufferGeometry[] = []
  g.push(box(0, 0.5, 0, 41.3, 1, 41.3))
  for (const sd of [1, -1]) br.push(box(60, 0, sd * (W / 2 + r.D / 2), 120, 50, 6), box(115, 0, sd * (W / 2 - 10), 10, 50, 50))
  return { key: `post|${s.w}`, pn: `9${s.fin === 'G' ? 'G' : 'ZN'}-1241`, kind: 'post', n: ['Heavy duty hold-down bracket on strut (vertical run)', 'كتيفة تثبيت ثقيلة على قناة (مسار رأسي)'], src: 'approx', page: 'J-20', len: 0,
    pieces: [P('br', ['Heavy duty hold-down bracket 9(*)-1241', 'كتيفة تثبيت ثقيلة'], 'item', 'hw', br)], ends: { end: new THREE.Matrix4() },
    facts: [['Use', 'الاستخدام', 'recommended for support of vertical trays (J-20)'], ['Fixing', 'التثبيت', 'to B22 strut on the steel; strut by the project']] }
}

// Covers (J-22): flanged cover over the rails, ventilated louvres optional; heavy-duty wrap clamp (J-23)
export function cover(s: Spec, type: 'solid' | 'ventilated', lenIn: number, fs?: F[], fitPn?: string, cutMm?: number): ItemDef {
  const r = railOf(s.series), W = s.w * IN, L = cutMm ?? lenIn * IN, mt: Mat = 'cover'
  const path = fs ?? walk(F0(), [{ L }])
  const prof: [number, number][] = [[-W / 2 - r.D - 6, r.A + 2], [W / 2 + r.D + 6, r.A + 2], [W / 2 + r.D + 6, r.A - 18], [W / 2 + r.D + 4, r.A - 18], [W / 2 + r.D + 4, r.A], [-W / 2 - r.D - 4, r.A], [-W / 2 - r.D - 4, r.A - 18], [-W / 2 - r.D - 6, r.A - 18]]
  const g = [sweep(prof, path, 1)]
  const louv: THREE.BufferGeometry[] = []
  if (type === 'ventilated') {
    for (let i = 0; i < path.length - 1; i++) {
      const d = path[i].p.distanceTo(path[i + 1].p)
      for (let u = 60; u < d - 40; u += 150) { const f = lerpF(path[i], path[i + 1], u / d); for (const z of [-0.3, 0, 0.3]) louv.push(obox(f.p.clone().add(f.N.clone().multiplyScalar(r.A + 2.6)).add(f.B.clone().multiplyScalar(z * W)), f.T, f.N, [70, 1.2, W * 0.24])) }
    }
  }
  const typ = type === 'solid' ? '80' : '81', det = s.series.startsWith('2') ? '2' : '3', matc = s.fin === 'G' ? 'G18' : 'P'
  const pn = fitPn ?? `${typ}${det}${matc}-${pad2(s.w)}-${lenIn}`
  return { key: `cov|${pn}|${fs ? 'fit' : Math.round(L)}`, pn, kind: fs ? 'fcov' : 'cov', src: fs ? 'confirm' : 'cat', page: 'J-22', len: L,
    n: fs ? [`${type === 'solid' ? 'Solid' : 'Ventilated'} fitting cover`, 'غطاء القطعة الخاصة'] : cutMm ? [`${type === 'solid' ? 'Solid' : 'Ventilated'} flanged cover, cut to ${(L / 1000).toFixed(2)} m`, 'غطاء بشفة مقصوص'] : [`${type === 'solid' ? 'Solid' : 'Ventilated'} flanged cover`, 'غطاء بشفة'],
    pieces: [P('sheet', ['Cover', 'الغطاء'], 'item', mt, g, [0, 160, 0]), ...(louv.length ? [P('louv', ['Louvres', 'فتحات التهوية'], 'item', 'dark', louv, [0, 160, 0])] : [])],
    ends: { end: new THREE.Matrix4().makeTranslation(L, 0, 0) },
    facts: [['Type', 'النوع', `${typ} = ${type}, detail ${det}`], ['Material', 'المادة', s.fin === 'G' ? 'G18 = HDGAF, 6 ft (72) or 5 ft (60) lengths only' : 'P = pre-galvanized'], ['Width', 'العرض', `${s.w} in`]] }
}
// Flat cover over a tee or cross: the main strip plus the branch strip(s), from the fitting's L-6 dimensions
export function teeCover(s: Spec, type: 'solid' | 'ventilated', cross: boolean, pn: string): ItemDef {
  const r = railOf(s.series), W = s.w * IN, R = s.rad * IN, A = R + W / 2 + TAN, Lm = 2 * A, y = r.A + 2
  const g = [box(A, y, 0, Lm, 2, W + 2 * r.D + 12), box(A, y, (A + W / 2) / 2, W + 2 * R, 2, A - W / 2 + 6)]
  if (cross) g.push(box(A, y, -(A + W / 2) / 2, W + 2 * R, 2, A - W / 2 + 6))
  for (const sd of cross ? [1, -1] : [1]) g.push(box(A - W / 2 - r.D - 3, r.A - 8, sd * (A + W / 2) / 2 + sd * 6, 2, 18, A - W / 2), box(A + W / 2 + r.D + 3, r.A - 8, sd * (A + W / 2) / 2 + sd * 6, 2, 18, A - W / 2))
  return { key: `cov|${pn}|fit`, pn, kind: 'fcov', src: 'confirm', page: 'J-22', len: Lm, n: [`${type === 'solid' ? 'Solid' : 'Ventilated'} ${cross ? 'cross' : 'tee'} cover`, cross ? 'غطاء التقاطع' : 'غطاء التفريعة'],
    pieces: [P('sheet', ['Cover', 'الغطاء'], 'item', 'cover', g, [0, 160, 0])], ends: { end: new THREE.Matrix4() },
    facts: [['Shape', 'الشكل', 'follows the fitting outline; flat plate approximate'], ['Code', 'الرقم', 'detail 2 (flanged) + fitting suffix: confirm with Eaton']] }
}
export function coverClamp(s: Spec): ItemDef {
  const r = railOf(s.series), W = s.w * IN, g: THREE.BufferGeometry[] = [box(0, r.A + 6, 0, 32, 2.6, W + 2 * r.D + 24)]
  for (const sd of [1, -1]) { const z = sd * (W / 2 + r.D + 11); g.push(box(0, r.A / 2 + 3, z, 32, r.A + 6, 2.6), box(0, -1, z - sd * 7, 32, 2.6, 16)) }
  const rail = Math.round(r.A / IN - 0.188)
  const pn = `9${s.fin}-${pad2(s.w)}-90${rail}4`
  return { key: `cclamp|${pn}`, pn, kind: 'cclamp', n: ['Heavy duty cover clamp', 'مشبك غطاء ثقيل'], src: 'cat', page: 'J-23', len: 0, pieces: [P('strap', ['Wrap-around strap', 'الشريط الملتف'], 'item', 'hw', g, [0, 220, 0])], ends: { end: new THREE.Matrix4() },
    facts: [['Use', 'الاستخدام', 'outdoors, where wind can lift covers'], ['Quantity', 'العدد', 'half the standard clamps: 2 per 6 ft cover']] }
}
export function groundClamp(s: Spec): ItemDef {
  const r = railOf(s.series), W = s.w * IN, z = W / 2 + r.D + 8
  const g = [box(0, r.A - 20, z, 30, 34, 10), box(0, r.A - 20, z + 9, 18, 18, 8)]
  const bolt = [hex(v(0, r.A - 20, W / 2 - 2), v(0, r.A - 20, z + 16), 6)]
  return { key: `gclamp|${s.w}|${s.series}`, pn: `9${s.fin === 'G' ? 'G' : 'ZN'}-2351`, kind: 'gclamp', n: ['Ground wire clamp', 'مشبك سلك التأريض'], src: 'cat', page: 'J-15', len: 0,
    pieces: [P('body', ['Clamp body', 'جسم المشبك'], 'item', 'cu', g, [0, 0, 60]), P('bolt', ['Clamp bolt', 'مسمار المشبك'], 'item', 'hw', bolt, [0, 0, 100])], ends: { end: new THREE.Matrix4() },
    facts: [['Conductor', 'الموصل', '#1 thru 2/0 (9(*)-2351); 3/0 thru 250 MCM is 9(*)-2352'], ['Where', 'أين', 'on the side rail, bonding the earth conductor to every section']] }
}
export function dropOut(s: Spec): ItemDef {
  const r = railOf(s.series), W = s.w * IN, R = 4 * IN, g: THREE.BufferGeometry[] = []
  const yt = r.A - r.B
  const fs: F[] = []
  for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI / 2; fs.push({ p: v(Math.sin(a) * R, yt - R + Math.cos(a) * R, 0), T: v(0, 0, 1), N: v(Math.sin(a), Math.cos(a), 0), B: v(Math.cos(a), -Math.sin(a), 0) }) }
  for (let i = 0; i < fs.length - 1; i++) {
    const a = fs[i].p, b = fs[i + 1].p, m = a.clone().add(b).multiplyScalar(0.5)
    g.push(obox(m, b.clone().sub(a), v(0, 0, 1).cross(b.clone().sub(a)).normalize().multiplyScalar(-1), [a.distanceTo(b) + 1, 2, W - 8]))
  }
  return { key: `drop|${s.w}`, pn: `9${s.fin}-1104-${pad2(s.w)}`, kind: 'drop', n: ['Ladder drop-out', 'مخرج الكابلات السلمي'], src: 'cat', page: 'J-14', len: 0,
    pieces: [P('plate', ['Rounded drop-out plate', 'لوح المخرج المستدير'], 'item', matOf(s), g, [80, 40, 0])], ends: { end: new THREE.Matrix4() },
    facts: [['Radius', 'نصف القطر', '4 in (101 mm) rounded surface protects cable insulation where it leaves the tray'], ['Fixing', 'التثبيت', 'attaches to any rung']] }
}
export function equipment(kind: 'motor' | 'lcs'): ItemDef {
  const g: THREE.BufferGeometry[] = [], a: THREE.BufferGeometry[] = []
  if (kind === 'motor') {
    g.push(cyl(v(-260, 360, 0), v(260, 360, 0), 190, 22), box(0, 90, 0, 560, 180, 420), box(-330, 360, 0, 80, 200, 200))
    a.push(box(0, 580, 0, 200, 70, 160), cyl(v(300, 360, 0), v(420, 360, 0), 30, 12))
  } else {
    g.push(box(0, 600, 0, 60, 1200, 60), box(0, 1350, 40, 300, 380, 160))
    a.push(cyl(v(-60, 1400, 125), v(-60, 1400, 140), 22, 16), cyl(v(60, 1400, 125), v(60, 1400, 140), 22, 16))
  }
  return { key: `equip|${kind}`, pn: kind === 'motor' ? 'Ex eb motor (by others)' : 'Ex de LCS (by others)', kind: 'equip', n: kind === 'motor' ? ['Ex eb motor', 'محرك Ex eb'] : ['Local control station', 'محطة تحكم محلية'], src: 'approx', page: '', len: 0,
    pieces: [P('body', IDENTS.equip.n, 'equip', kind === 'motor' ? 'equip' : 'lcs', g), P('acc', IDENTS.equip.n, 'equip', kind === 'motor' ? 'hw' : 'grn', a)], ends: { end: new THREE.Matrix4() }, facts: [['Shown', 'معروض', 'for context: where the branch cables end']] }
}
// Earth conductor along a polyline (one geometry per project)
export function conductor(pts: THREE.Vector3[]): ItemDef {
  const g = pts.length > 1 ? [new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05), Math.max(8, pts.length * 3), 5.5, 6).toNonIndexed()] : []
  return { key: 'cond', pn: 'Earth conductor', kind: 'cond', n: IDENTS.cond.n, src: 'approx', page: 'J-15', len: 0, pieces: [P('c', IDENTS.cond.n, 'cond', 'gy', g)], ends: { end: new THREE.Matrix4() }, facts: [['Bonded', 'مربوط', 'to each section with ground wire clamps']] }
}
export const frameMatrix = mOf
export { walk, F0 }
