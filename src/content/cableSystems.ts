// Cable support systems built from two real catalogs the user supplied:
//  - Eaton B-Line series "Cable tray systems" (full NEMA catalog, 328 pages)
//  - Legrand "Swifts cable ladder product technical guide" (2016/08, 146 pages)
// Geometry is written in millimetres from the catalog tables and drawings, then
// scaled to scene units. Each part says whether its size comes from the catalog
// ('cat') or was estimated from a drawing or photo ('approx').
// Section lengths are shortened for display; the catalog lengths are in the text.
import type { Mat, Part, Prim, V3 } from './products3d'

const S = 1 / 200 // mm to scene units

/* ---------- primitives in mm ---------- */
const B = (w: number, h: number, d: number, mat: Mat, x = 0, y = 0, z = 0, rz?: number): Prim => ({ t: 'box', s: [w, h, d], p: [x, y, z], mat, rz })
const C = (r: number, h: number, mat: Mat, x = 0, y = 0, z = 0, ax: 'x' | 'y' | 'z' = 'y'): Prim => ({ t: 'cyl', r, h, ax, p: [x, y, z], mat })
const mirrorZ = (ps: Prim[]): Prim[] => [...ps, ...ps.map(p => ({ ...p, p: [p.p[0], p.p[1], -p.p[2]] as V3 }))]
// Swap the run direction from x to z (for cross-sections that need rotation about the run axis).
const runAlongZ = (ps: Prim[]): Prim[] => ps.map(p => p.t === 'box'
  ? { ...p, s: [p.s[2], p.s[1], p.s[0]] as V3, p: [p.p[2], p.p[1], p.p[0]] as V3 }
  : p.t === 'cyl' ? { ...p, ax: p.ax === 'x' ? 'z' : p.ax === 'z' ? 'x' : 'y', p: [p.p[2], p.p[1], p.p[0]] as V3 } : { ...p, p: [p.p[2], p.p[1], p.p[0]] as V3 })

type Src = NonNullable<Part['src']>
type PartMM = Part & { src: Src }
const toScene = (parts: PartMM[]): Part[] => parts.map(p => ({
  ...p,
  off: p.off.map(v => v * S) as V3,
  prims: p.prims.map(q => q.t === 'box' ? { ...q, s: q.s.map(v => v * S) as V3, p: q.p.map(v => v * S) as V3 }
    : q.t === 'cyl' ? { ...q, r: q.r * S, h: q.h * S, p: q.p.map(v => v * S) as V3 } : { ...q, r: q.r * S, p: q.p.map(v => v * S) as V3 }),
}))

/* ---------- materials ---------- */
const HDG: Mat = { c: '#b4bcc1', m: 0.65, r: 0.45 }
const PREGALV: Mat = { c: '#c9d0d4', m: 0.7, r: 0.35 }
const SS: Mat = { c: '#d2d7db', m: 0.85, r: 0.25 }
const STRUCT: Mat = { c: '#6d7680', m: 0.5, r: 0.6 }
const DARK: Mat = { c: '#2b3036', r: 0.8 }
const NUT: Mat = { c: '#8c9399', m: 0.8, r: 0.35 }
const CU: Mat = { c: '#c8763a', m: 0.8, r: 0.35 }
const TIN: Mat = { c: '#d8d2c4', m: 0.7, r: 0.35 }
const GREEN: Mat = { c: '#2f8f46', r: 0.5 }
const CABLE: Mat = { c: '#1e1f21', r: 0.55 }
const LSF: Mat = { c: '#141414', r: 0.9 }

/* ---------- Eaton B-Line steel ladder, catalog page APP-6 (rail) and J-3 to J-10 ---------- */
// Series 464: side rail A = 6.188 in (157 mm), loading depth B = 5.11 in (130 mm),
// web C = 0.075 in (1.9 mm), flange D = 1.5 in (38 mm). Overall width = W + 1 3/8 in.
type Rail = { A: number; Bd: number; C: number; D: number }
const R464: Rail = { A: 157, Bd: 130, C: 1.9, D: 38 }
const W24 = 610 // 24 in inside width

function iRail(x: number, len: number, z: number, r: Rail, m: Mat): Prim[] {
  const web = Math.max(r.C, 2.5)
  return [B(len, r.A, web, m, x, r.A / 2, z), B(len, 3, r.D, m, x, r.A - 1.5, z), B(len, 3, r.D, m, x, 1.5, z)]
}
// Ladder along x, bottom flange at y = 0. Rungs on `pitch` centres, first half a pitch in.
function ladder(x: number, len: number, W: number, r: Rail, pitch: number, m: Mat, rung: [number, number] = [38, 25]): Prim[] {
  const zr = W / 2 + 1, top = r.A - r.Bd, n = Math.floor(len / pitch)
  const ps = [...iRail(x, len, zr, r, m), ...iRail(x, len, -zr, r, m)]
  for (let i = 0; i < n; i++) ps.push(B(rung[0], rung[1], W, m, x - len / 2 + pitch / 2 + i * pitch, top - rung[1] / 2, 0))
  return ps
}
// 9G-8006 style splice plate pair: bolted to the web outside, 8 ribbed-neck carriage bolts 3/8 in.
function splice(x: number, W: number, r: Rail, m: Mat, len = 230, h = 140): Prim[] {
  const z = W / 2 + 1 + 4
  const one: Prim[] = [B(len, h, 4, m, x, r.A / 2, z)]
  for (const dx of [-85, -40, 40, 85]) for (const dy of [-35, 35]) one.push(C(9, 8, NUT, x + dx, r.A / 2 + dy, z + 6, 'z'), C(8, 4, NUT, x + dx, r.A / 2 + dy, z - 9, 'z'))
  return mirrorZ(one)
}
// B22 strut trapeze (1 5/8 in channel) hung on 1/2 in all-thread rod, catalog 9G-5524-22SH (channel 34 in).
function trapeze(x: number, chanLen: number, rodLen: number, m = PREGALV): Prim[] {
  const zr = chanLen / 2 - 60
  const ps: Prim[] = [B(41, 41, chanLen, m, x, -20.5, 0), B(14, 1, chanLen - 40, DARK, x, 0.2, 0)]
  for (const z of [-zr, zr]) ps.push(C(6.35, rodLen, NUT, x, rodLen / 2 - 60, z), C(12, 11, NUT, x, -48, z), B(41, 4, 41, NUT, x, 2, z))
  return ps
}
const beamsOver = (xs: number[], zr: number, y: number): Prim[] => [-zr, zr].flatMap(z => [
  B(Math.max(...xs) - Math.min(...xs) + 900, 10, 102, STRUCT, (Math.max(...xs) + Math.min(...xs)) / 2, y, z),
  B(Math.max(...xs) - Math.min(...xs) + 900, 200, 6, STRUCT, (Math.max(...xs) + Math.min(...xs)) / 2, y + 105, z),
  B(Math.max(...xs) - Math.min(...xs) + 900, 10, 102, STRUCT, (Math.max(...xs) + Math.min(...xs)) / 2, y + 210, z)])
// 9G-1205 clamp/guide (2 1/4 in long, 1/2 in hardware) on the bottom flange, outside each rail.
function clampAt(x: number, W: number, asGuide: boolean): Prim[] {
  const z = W / 2 + 1 + 19 + 14, y = asGuide ? 9 : 6
  return mirrorZ([B(57, 6, 30, NUT, x, y, z), C(7, 22, NUT, x, y - 8, z + 6), ...(asGuide ? [B(57, 3, 8, DARK, x, 4, z - 12)] : [])])
}
function cableRow(x: number, len: number, yTop: number, list: [number, number, Mat?][]): Prim[] {
  return list.map(([z, d, m]) => C(d / 2, len, m ?? CABLE, x, yTop + d / 2, z, 'x'))
}
// NEC 392.22(A)(1)(a): cables 4/0 and larger in one layer; sum of diameters <= inside width.
// 4 x 3/C 500 kcmil (2.26 in = 57 mm) + 6 x 3/C 4/0 (1.55 in = 39 mm) = 464 mm on a 610 mm tray.
const POWER: [number, number][] = [[-262, 57], [-202, 57], [-142, 57], [-82, 57], [-20, 39], [22, 39], [64, 39], [106, 39], [148, 39], [190, 39]]

/* ---------- variant 0: B-Line 464 steel ladder on trapezes, splice at quarter span ---------- */
function blLadder(): PartMM[] {
  const L = 1830, r = R464, top = r.A - r.Bd, xs = [-1372, 457]
  return [
    { node: 'bl_struct', name: 'Overhead steel beams (existing structure)', step: 0, off: [0, 900, 0], src: 'approx',
      desc: 'The building or pipe-rack steel the supports hang from. Use beam clamps such as B441-22 or B212: no drilling or welding of the structure, which matters on a live plant where hot work needs a permit.',
      prims: beamsOver(xs, 372, 640) },
    { node: 'bl_trapeze', name: 'Trapeze supports, 9G-5524-22SH', step: 1, off: [0, -500, 0], src: 'cat', pn: '9G-5524-22SH + ATR 1/2 in',
      desc: 'B22SH strut channel cut to 34 in (864 mm) for a 24 in tray, on 1/2 in all-thread rod. Catalog uniform load 700 lb (3.11 kN), safety factor 3. Placed at quarter span: one support 1/4 of the span from the splice, which NEMA BI 50016 recommends because it minimises stress and deflection at the joint.',
      prims: xs.flatMap(x => trapeze(x, 864, 700)) },
    { node: 'bl_a', name: 'Ladder section A, 464G09-24-240', step: 2, off: [-600, 700, 0], src: 'cat', pn: '464G09-24-240',
      desc: 'Series 464 steel ladder, hot-dip galvanised after fabrication (G), 9 in rung spacing, 24 in inside width, 20 ft long (shortened here). Side rail 6.188 in (157 mm) high, 5.11 in (130 mm) loading depth, 14 gauge. Catalog load 123 lb/ft (183 kg/m) on a 20 ft span with safety factor 1.5; NEMA class 20C.',
      prims: ladder(-L / 2, L, W24, r, 229, HDG) },
    { node: 'bl_b', name: 'Ladder section B, 464G09-24-240', step: 2, off: [600, 700, 0], src: 'cat', pn: '464G09-24-240',
      desc: 'Tray length must be equal to or longer than the support span, and only one splice should fall between two supports. Matching the length to the span keeps every splice at the quarter point.',
      prims: ladder(L / 2, L, W24, r, 229, HDG) },
    { node: 'bl_splice', name: 'Splice plates, 9G-8006', step: 3, off: [0, 300, 0], src: 'approx', pn: '9G-8006',
      desc: 'Standard 8-hole steel splice plate for a 6 in rail, furnished in pairs with 3/8 in ribbed-neck carriage bolts and serrated flange nuts (chromium-zinc for HDG tray). UL classified as an equipment grounding conductor, so no bonding jumper is needed. Specification: joint resistance not over 0.00033 ohm. Plate length estimated.',
      prims: splice(0, W24, r, HDG) },
    { node: 'bl_hold', name: 'Hold-down clamps, 9G-1205', step: 4, off: [0, -250, 900], src: 'cat', pn: '9G-1205',
      desc: 'Installed as a clamp: it grips the bottom flange to the channel. Anchor the tray with hold-downs only at the support nearest the midpoint between expansion joints, so the run can grow and shrink with temperature.',
      prims: clampAt(xs[1], W24, false) },
    { node: 'bl_guide', name: 'Expansion guides, 9G-1205', step: 4, off: [0, -250, -900], src: 'cat', pn: '9G-1205 (+ B202 washer)',
      desc: 'The same part turned over to act as a guide: it stops sideways movement but lets the tray slide lengthways. Use guides at every other support. On the outside flange of a steel rail, add a B202 square washer to raise the guide.',
      prims: clampAt(xs[0], W24, true) },
    { node: 'bl_cables', name: 'Power cables, single layer', step: 5, off: [0, 1100, 0], src: 'cat',
      desc: 'Cables 4/0 AWG and larger go in one layer, and the sum of their diameters must not exceed the inside width (NEC 392.22). Here 4 x 3/C 500 kcmil (2.26 in) and 6 x 3/C 4/0 (1.55 in) = 18.3 in on a 24 in tray, leaving room for future cables.',
      prims: cableRow(0, 2 * L - 100, top, POWER) },
    { node: 'bl_cover', name: 'Ventilated cover and heavy-duty clamps', step: 6, off: [0, 1700, 0], shell: true, src: 'approx', pn: '813G18-24-72 + 9G-24-9064',
      desc: 'Ventilated flanged cover (1/2 in flange) lets cable heat escape, which is preferred over solid covers for power cables. Outdoors, use heavy-duty wrap-around cover clamps (9G-24-9064): standard clips cannot hold covers in high wind, and a cover that flies off is a serious hazard. Half as many HD clamps are needed as standard ones. HDGAF covers come only in 6 ft (72) and 5 ft (60) lengths; 10 and 12 ft covers are pre-galvanized only (catalog J-section cover numbering).',
      prims: [B(2 * L, 3, W24 + 50, HDG, 0, r.A + 3, 0), ...mirrorZ([B(2 * L, 13, 3, HDG, 0, r.A - 3, W24 / 2 + 26)]),
        ...Array.from({ length: 10 }, (_, i) => B(260, 1, 50, DARK, -L + 180 + i * 366, r.A + 4.6, 0)),
        ...[-L / 2, L / 2].flatMap(x => [B(40, 3, W24 + 70, NUT, x, r.A + 6, 0), ...mirrorZ([B(40, r.A - 20, 3, NUT, x, r.A / 2 + 10, W24 / 2 + 34)])])] },
  ]
}

/* ---------- variant 1: standard expansion splice ---------- */
function blExpansion(): PartMM[] {
  const L = 1830, r = R464, gap = 10, xs = [-500, 500] // supports within 24 in (610 mm) of the joint
  const plate = (x: number): Prim[] => {
    const z = W24 / 2 + 1 + 4
    const one: Prim[] = [B(300, 140, 4, HDG, x, r.A / 2, z)]
    for (const dx of [-110, -60, 60, 110]) for (const dy of [-35, 35]) one.push(B(30, 12, 1, DARK, x + dx, r.A / 2 + dy, z + 2.2), C(9, 8, NUT, x + dx + (dx < 0 ? -6 : 6), r.A / 2 + dy, z + 6, 'z'))
    return mirrorZ(one)
  }
  const jumper = (x: number): Prim[] => mirrorZ([B(368, 10, 8, GREEN, x, r.A / 2 - 75, W24 / 2 + 22), B(30, 16, 4, CU, x - 170, r.A / 2 - 75, W24 / 2 + 18), B(30, 16, 4, CU, x + 170, r.A / 2 - 75, W24 / 2 + 18), B(80, 10, 8, GREEN, x, r.A / 2 - 90, W24 / 2 + 24)])
  return [
    { node: 'ex_sup', name: 'Supports within 24 in of the joint', step: 0, off: [0, -500, 0], src: 'cat', pn: '9G-5524-22SH',
      desc: 'The standard expansion splice is a hinge, not a beam. NEMA BI 50016 therefore requires a support within 24 in (610 mm) on both sides of it. That is two extra supports at every expansion joint.',
      prims: xs.flatMap(x => trapeze(x, 864, 700)) },
    { node: 'ex_a', name: 'Ladder section A', step: 1, off: [-600, 700, 0], src: 'cat', pn: '464G09-24-240',
      desc: 'Set the gap at installation from the metal temperature that day. Guide example: highest 100 °F, lowest −28 °F, installed at 50 °F gives a 3/8 in gap. Hot day: small gap; cold day: large gap.',
      prims: ladder(-L / 2 - gap / 2, L, W24, r, 229, HDG) },
    { node: 'ex_b', name: 'Ladder section B', step: 1, off: [600, 700, 0], src: 'cat', pn: '464G09-24-240',
      desc: 'NEMA Table 3-2 spacing between expansion joints for 1 in movement: steel 26 m at 83 °C range, aluminium 13 m, fibreglass 34 m. Aluminium moves about twice as much as steel.',
      prims: ladder(L / 2 + gap / 2, L, W24, r, 229, HDG) },
    { node: 'ex_plate', name: 'Expansion splice plates, 9G-8016', step: 2, off: [0, 350, 0], src: 'approx', pn: '9G-8016',
      desc: 'Slotted plates allow one inch of expansion or contraction, or movement where the supporting structure has its own expansion joint. Furnished in pairs with hardware. The bolts are snug, not tight, so the tray can slide. Plate length estimated.',
      prims: plate(0) },
    { node: 'ex_jumper', name: 'Bonding jumpers, 99-N1', step: 3, off: [0, 250, 900], src: 'cat', pn: '99-N1',
      desc: 'A sliding joint is not a reliable conductor, so the catalog requires a bonding jumper on each side rail at every expansion splice. 99-N1: #1 copper, rated 600 A, 14 1/2 in (368 mm) long, with a slack loop for movement.',
      prims: jumper(0) },
    { node: 'ex_guide', name: 'Expansion guides, 9ZN-1249 / 9G-1249', step: 4, off: [0, -250, 0], src: 'cat', pn: '9G-1249',
      desc: 'Guides let the tray move lengthways and stop it moving sideways. They clamp to the beam or channel without drilling (flange up to 1 1/8 in), and two are needed per tray. Hold-down clamps (9G-1249HD) go only at the support nearest the middle between two expansion joints.',
      prims: xs.flatMap(x => clampAt(x, W24, true)) },
  ]
}

/* ---------- variant 2: heavy-duty expansion splice at quarter span ---------- */
function blHdExpansion(): PartMM[] {
  const L = 1830, r = R464, gap = 10, xs = [-1372, 457]
  const wrap = (): Prim[] => {
    const z = W24 / 2 + 1, one: Prim[] = [B(380, 140, 5, HDG, 0, r.A / 2, z + 5), B(380, 5, 50, HDG, 0, -3, z + 10), B(380, 30, 5, HDG, 0, 10, z - 16)]
    for (const dx of [-150, -100, 100, 150]) for (const dy of [-35, 35]) one.push(C(10, 8, NUT, dx, r.A / 2 + dy, z + 13, 'z'))
    return mirrorZ(one)
  }
  return [
    { node: 'hd_sup', name: 'Supports at quarter span only', step: 0, off: [0, -500, 0], src: 'cat', pn: '9G-5524-22SH',
      desc: 'With the heavy-duty expansion splice at the quarter point, no extra supports are needed beside the joint. The Design Guide example: 2 supports saved every 65 ft (20 m) of 20 ft aluminium ladder at 100 °F range; one LNG case study saved 416 supports.',
      prims: xs.flatMap(x => trapeze(x, 864, 700)) },
    { node: 'hd_a', name: 'Ladder section A, series 464', step: 1, off: [-600, 700, 0], src: 'cat', pn: '464G09-24-240',
      desc: 'The HD splice is offered for heavy-duty ladders only: steel 464, 476 and 574, aluminium 46A, 47A, H46A, H47A, 56A and 57A, and stainless 464. It cannot be used on solid-bottom or trough tray.',
      prims: ladder(-L / 2 - gap / 2, L, W24, r, 229, HDG) },
    { node: 'hd_b', name: 'Ladder section B, series 464', step: 1, off: [600, 700, 0], src: 'cat', pn: '464G09-24-240',
      desc: 'Thermal gap set at installation as for any expansion joint. On the aluminium version, viewing windows in the plate show the gap setting.',
      prims: ladder(L / 2 + gap / 2, L, W24, r, 229, HDG) },
    { node: 'hd_plate', name: 'Heavy-duty expansion splice, 9G-6016', step: 2, off: [0, 380, 0], src: 'approx', pn: '9G-6016 (9SS6-6016 in 316)',
      desc: 'Patented "wrap-around" plate (US8459604) that supports the bottom flange of each tray section, so the joint carries load like a beam. NEMA BI 50016 compliant. Hardware included, furnished in pairs. Shape estimated from the catalog photo.',
      prims: wrap() },
    { node: 'hd_jumper', name: 'Bonding jumpers, 99-1620-24', step: 3, off: [0, 250, 900], src: 'cat', pn: '99-1620-24',
      desc: 'A 24 in (609 mm) bonding jumper is offered for the HD expansion splice. It still slides, so it still needs bonding on each side rail.',
      prims: mirrorZ([B(609, 10, 8, GREEN, 0, r.A / 2 - 78, W24 / 2 + 30), B(30, 16, 4, CU, -290, r.A / 2 - 78, W24 / 2 + 26), B(30, 16, 4, CU, 290, r.A / 2 - 78, W24 / 2 + 26)]) },
    { node: 'hd_clamps', name: 'Guide and hold-down clamps', step: 4, off: [0, -250, 0], src: 'cat', pn: '9G-1205',
      desc: 'Guides at the support next to the joint so the tray can slide; a hold-down only near the middle of the run between joints.',
      prims: [...clampAt(xs[0], W24, false), ...clampAt(xs[1], W24, true)] },
  ]
}

/* ---------- variant 3: vertical adjustable splice ---------- */
function blVertical(): PartMM[] {
  const L = 1500, r = R464, ang = 0.4 // about 23 degrees rise
  const rise = (ps: Prim[]): Prim[] => ps.map(p => {
    const [x, y, z] = p.p, c = Math.cos(ang), s = Math.sin(ang)
    const np: V3 = [x * c - y * s, x * s + y * c, z]
    return p.t === 'box' ? { ...p, p: np, rz: (p.rz ?? 0) + ang } : { ...p, p: np }
  })
  const ladB = rise(ladder(L / 2 + 40, L, W24, r, 229, HDG).filter(p => p.t === 'box'))
  const hinge = (): Prim[] => mirrorZ([B(150, 120, 4, HDG, -70, r.A / 2, W24 / 2 + 6), ...rise([B(150, 120, 4, HDG, 70, r.A / 2, W24 / 2 + 10)]), C(12, 16, NUT, 0, r.A / 2, W24 / 2 + 16, 'z')])
  return [
    { node: 'va_sup', name: 'Supports near the splice', step: 0, off: [0, -500, 0], src: 'cat', pn: '9G-5524-22SH',
      desc: 'NEMA BI 50016 asks for a support within 24 in (600 mm) on both sides of every vertical adjustable splice. Eaton testing allows the B-Line ladder to span up to half its rated span unsupported between these plates, for example 10 ft on 20 ft ladder.',
      prims: [...trapeze(-450, 864, 700), ...trapeze(450 * Math.cos(ang), 864, 700).map(p => ({ ...p, p: [p.p[0], p.p[1] + 450 * Math.sin(ang), p.p[2]] as V3 }))] },
    { node: 'va_a', name: 'Level ladder section', step: 1, off: [-600, 600, 0], src: 'cat', pn: '464G09-24',
      desc: 'Use the vertical adjustable splice for elevation changes at angles the standard vertical fittings do not cover, and for cables that do not need a large bend radius.',
      prims: ladder(-L / 2 - 40, L, W24, r, 229, HDG) },
    { node: 'va_b', name: 'Rising ladder section', step: 1, off: [600, 900, 0], src: 'cat', pn: '464G09-24',
      desc: 'The rising section pivots on the plates. Check the cable bend radius at the joint, since there is no curved fitting to support the cables.',
      prims: ladB },
    { node: 'va_plate', name: 'Vertical adjustable splice plates, 9G-8026', step: 2, off: [0, 350, 0], src: 'approx', pn: '9G-8026',
      desc: 'Hinged plate pair for a 6 in rail, UL classified as an equipment grounding conductor, so no bonding jumper is needed. Tighten the pivot bolt after setting the angle. Plate shape estimated.',
      prims: hinge() },
  ]
}

/* ---------- variant 4: solid bottom with cover and barrier ---------- */
function blSolid(): PartMM[] {
  const L = 1830, r = R464, top = r.A - r.Bd, xs = [-1372, 457]
  const sheet = (x: number): Prim[] => {
    const ps: Prim[] = [B(L, 1.5, W24, HDG, x, top + 0.8, 0)]
    for (let i = 0; i < 2; i++) for (const z of [-W24 / 2 + 15, 0, W24 / 2 - 15]) ps.push(C(3.2, 2, DARK, x - L / 2 + 457 + i * 914, top + 1.7, z))
    return ps
  }
  const small: [number, number, Mat?][] = Array.from({ length: 22 }, (_, i) => [-280 + (i % 11) * 22 + (i > 10 ? 11 : 0), 18, (i % 5 === 0 ? { c: '#3d8ee0', r: 0.5 } : CABLE) as Mat])
  return [
    { node: 'sb_sup', name: 'Trapeze supports', step: 0, off: [0, -500, 0], src: 'cat', pn: '9G-5524-22SH',
      desc: 'Same quarter-span support layout as ladder tray.',
      prims: xs.flatMap(x => trapeze(x, 864, 700)) },
    { node: 'sb_a', name: 'Solid-bottom section A, 464GSB-24', step: 1, off: [-600, 700, 0], src: 'cat', pn: '464GSB-24-144',
      desc: 'A solid flat sheet welded into the tray above rungs on 12 in centres. Used for many small control and instrument cables, and, with a solid cover and wrap-around clamps, for EMI/RFI shielding. Unlike ladder, it holds water: outdoors, drill 1/4 in weep holes at the sides and middle every 3 ft unless shielding is needed.',
      prims: [...ladder(-L / 2, L, W24, r, 305, HDG), ...sheet(-L / 2)] },
    { node: 'sb_b', name: 'Solid-bottom section B', step: 1, off: [600, 700, 0], src: 'cat', pn: '464GSB-24-144',
      desc: 'Fill rule for cables smaller than 4/0 in solid-bottom tray: the allowable cable area is 22% less than for ladder. Ampacity: with solid covers over 6 ft, use 95% of the table values.',
      prims: [...ladder(L / 2, L, W24, r, 305, HDG), ...sheet(L / 2)] },
    { node: 'sb_splice', name: 'Splice plates, 9G-8006', step: 2, off: [0, 300, 0], src: 'approx', pn: '9G-8006',
      desc: '8-hole splice plates, the same as for ladder. They also make the ground path, so no jumper is needed.',
      prims: splice(0, W24, r, HDG) },
    { node: 'sb_barrier', name: 'Barrier strip, 75G-144', step: 3, off: [0, 900, 400], src: 'cat', pn: '75G-144 + 99-9982',
      desc: 'Barrier for a 6 in rail (5 in loading depth), 12 ft long, fixed with #10 self-drilling screws and joined with a 99-9982 barrier strip splice. It separates circuits, for example power from instrumentation, in one tray.',
      prims: [B(2 * L, 127, 1.5, HDG, 0, top + 64, -40), B(72, 60, 3, NUT, 0, top + 40, -38)] },
    { node: 'sb_cables', name: 'Control and instrument cables', step: 4, off: [0, 1100, 0], src: 'approx',
      desc: 'Many small multi-conductor cables can be laid in more than one layer; their total cross-section must stay within the NEC 392.22 allowable area (42 in² for a 36 in tray less 22% for solid bottom).',
      prims: cableRow(0, 2 * L - 100, top + 1.5, small).map((p, i) => i > 10 ? { ...p, p: [p.p[0], p.p[1] + 16, p.p[2]] as V3 } : p) },
    { node: 'sb_cover', name: 'Solid cover and heavy-duty clamps', step: 5, off: [0, 1700, 0], shell: true, src: 'approx', pn: '803G18-24-72 + 9G-24-9064',
      desc: 'Solid flanged cover for maximum enclosure where heat build-up is not a concern. Outdoors, overlap covers at expansion joints so they do not buckle, and use heavy-duty wrap-around clamps against wind lift.',
      prims: [B(2 * L, 3, W24 + 50, HDG, 0, r.A + 3, 0), ...mirrorZ([B(2 * L, 13, 3, HDG, 0, r.A - 3, W24 / 2 + 26)]),
        ...[-L / 2, L / 2].flatMap(x => [B(40, 3, W24 + 70, NUT, x, r.A + 6, 0), ...mirrorZ([B(40, r.A - 20, 3, NUT, x, r.A / 2 + 10, W24 / 2 + 34)])])] },
  ]
}

/* ---------- variant 5: Flextray wire basket FT4X12 ---------- */
function flextray(): PartMM[] {
  const L = 1500, W = 300, H = 111, r = 2.25, xs = [-1100, 375]
  const basket = (x0: number): Prim[] => {
    const ps: Prim[] = []
    for (const z of [-150, -100, -50, 0, 50, 100, 150]) ps.push(C(r, L, PREGALV, x0, r, z, 'x'))
    for (const s of [-1, 1]) for (const y of [55, H]) ps.push(C(r, L, PREGALV, x0, y, s * W / 2, 'x'))
    for (let i = 0; i < L / 100; i++) {
      const x = x0 - L / 2 + 50 + i * 100
      ps.push(C(r, W, PREGALV, x, r, 0, 'z'), C(r, H, PREGALV, x, H / 2, -W / 2), C(r, H, PREGALV, x, H / 2, W / 2), C(3.5, 6, PREGALV, x, H + 3, -W / 2), C(3.5, 6, PREGALV, x, H + 3, W / 2))
    }
    return ps
  }
  const cat6: [number, number, Mat?][] = Array.from({ length: 30 }, (_, i) => [-135 + (i % 15) * 19, 6.4, (i % 3 ? { c: '#3a76c4', r: 0.5 } : { c: '#e3e3e3', r: 0.5 }) as Mat])
  return [
    { node: 'ft_sup', name: 'Trapeze supports', step: 0, off: [0, -500, 0], src: 'cat', pn: '9ZN-5512-22SH',
      desc: 'Catalog spans for FT4X12: 108 lb/ft at 5 ft, 75 at 6 ft, 55 at 7 ft and 42 at 8 ft. Wire basket needs much shorter spans than ladder.',
      prims: xs.flatMap(x => trapeze(x, 559, 600)) },
    { node: 'ft_a', name: 'Flextray section A, FT4X12X10', step: 1, off: [-500, 600, 0], src: 'cat', pn: 'FT4X12X10-EG',
      desc: '4 in deep (4.38 in / 111 mm high) x 12 in (300 mm) wide, 118.3 in (3 m) long, wire 4.5 mm minimum. "T-weld" safety edge on top protects cables and hands. Finishes: EG electro-zinc for controlled interiors, HD hot-dip for exterior, 316S for marine and wash-down. Mesh pitch estimated from photos.',
      prims: basket(-L / 2) },
    { node: 'ft_b', name: 'Flextray section B', step: 1, off: [500, 600, 0], src: 'cat', pn: 'FT4X12X10-EG',
      desc: 'Field-cut with bolt cutters and bent into bends and tees on site, so no factory fittings are needed. Cut between cross wires and splice both sides of any cut for ground continuity.',
      prims: basket(L / 2) },
    { node: 'ft_splice', name: 'Splices: side plates and bottom washers', step: 2, off: [0, 350, 0], src: 'approx', pn: 'FTS3SP + WASHER SPL KIT',
      desc: 'Most Flextray sizes are UL classified as an equipment grounding conductor when spliced with the recommended number of UL classified splices. The splicing chart gives the count per height and width. Hardware shapes estimated.',
      prims: [...mirrorZ([B(68.5, 40.6, 6.8, NUT, 0, 60, 158)]), B(40, 4, 40, NUT, 0, -2, -75), B(40, 4, 40, NUT, 0, -2, 75), C(4, 14, NUT, 0, 4, -75), C(4, 14, NUT, 0, 4, 75)] },
    { node: 'ft_ground', name: 'Ground wire (alternative)', step: 3, off: [0, 200, 400], src: 'cat',
      desc: 'Second option from the catalog, recommended by NEMA VE-2: run a ground wire along the tray and clamp it to every section and to both sides of every cut. Required for sizes that are not UL classified (sized from NEC Table 250.122).',
      prims: [C(3.5, 2 * L, GREEN, 0, 40, 165, 'x'), ...[-L / 2, L / 2].map(x => B(20, 25, 12, CU, x, 40, 165))] },
    { node: 'ft_cables', name: 'Data cables at 50% fill', step: 4, off: [0, 900, 0], src: 'cat',
      desc: 'NEC allows 50% fill (cable area / tray area); TIA recommends 40%. FT4X12 holds about 484 CAT 6 cables at 50% fill. Shown are a few of them.',
      prims: cableRow(0, 2 * L - 60, 4, cat6).map((p, i) => i >= 15 ? { ...p, p: [p.p[0], p.p[1] + 12, p.p[2] + 9] as V3 } : p) },
  ]
}

/* ---------- variant 6: trefoil cable cleats on ladder ---------- */
function cleats(): PartMM[] {
  // 9SS6-CCT4551: cable 45 to 51 mm, H 109, W 117; frame 50 x 2 mm 316L; M10 closure; LSF pad.
  const L = 1830, r = R464, top = r.A - r.Bd, d = 48, R = d / 2, pitch = 305
  const groups = [-140, 140], cleatXs = [-762.5, -457.5, -152.5, 152.5, 457.5, 762.5] // on the rungs
  const y0 = top + 6 + R
  const centres = (gz: number): [number, number][] => [[gz - R, y0], [gz + R, y0], [gz, y0 + d * 0.866]]
  const ladderZ = runAlongZ(ladder(0, L, W24, r, pitch, HDG))
  const cablesZ = runAlongZ(groups.flatMap(g => centres(g).flatMap(([z, y]) => [C(R, L + 200, CABLE, 0, y, z, 'x'), C(R * 0.62, 8, CU, L / 2 + 104, y, z, 'x')])))
  const frame = (gz: number, x: number, part: 'base' | 'top' | 'bolt'): Prim[] => {
    const off = R + 4, ang = Math.PI / 3, mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const [A, Bc, Cc] = centres(gz)
    if (part === 'base') return [B(117, 2.5, 50, SS, gz, y0 - off - 1, x), B(100, 3, 46, LSF, gz, y0 - R - 1.5, x), B(40, 6, 50, SS, gz, top + 3, x)]
    if (part === 'bolt') return [C(5, 34, NUT, gz, y0 + d * 0.866 + off + 10, x, 'x'), C(8.5, 7, NUT, gz + 18, y0 + d * 0.866 + off + 10, x, 'x')]
    const [lz, ly] = mid(A, Cc), [rz2, ry] = mid(Bc, Cc)
    return [B(96, 2.5, 50, SS, lz - Math.sin(ang) * off, ly + Math.cos(ang) * off, x, ang), B(96, 2.5, 50, SS, rz2 + Math.sin(ang) * off, ry + Math.cos(ang) * off, x, -ang),
      B(78, 3, 46, LSF, lz - Math.sin(ang) * (R + 1.5), ly + Math.cos(ang) * (R + 1.5), x, ang), B(78, 3, 46, LSF, rz2 + Math.sin(ang) * (R + 1.5), ry + Math.cos(ang) * (R + 1.5), x, -ang),
      B(14, 20, 50, SS, gz - 9, y0 + d * 0.866 + off + 10, x), B(14, 20, 50, SS, gz + 9, y0 + d * 0.866 + off + 10, x)]
  }
  // In the cleat parts the run is along z, so swap axes: x holds the across position.
  const at = (part: 'base' | 'top' | 'bolt', attached?: boolean): Prim[] => cleatXs.flatMap((x, i) => (attached === undefined || (i % 2 === 0) === attached) ? groups.flatMap(g => frame(g, x, part)) : [])
  return [
    { node: 'cl_ladder', name: 'Ladder, 12 in rung spacing', step: 0, off: [0, -400, 0], src: 'cat', pn: '464G12-24',
      desc: 'Series 464 steel ladder with rungs on 12 in (305 mm) centres. Cleats sit on rungs, so the rung spacing sets the possible cleat spacing.',
      prims: ladderZ },
    { node: 'cl_bracket', name: 'Rung brackets, 9SS6-CCB-C', step: 1, off: [0, 150, 0], src: 'approx', pn: '9SS6-CCB-C',
      desc: 'Mounting bracket for steel series 2, 3, 4 and 5 trays with standard rungs (also fibreglass). Ordered separately; the hardware to fix the cleat to the bracket comes with the cleat. Only every other cleat must be attached to the tray.',
      prims: cleatXs.filter((_, i) => i % 2 === 0).flatMap(x => groups.map(g => B(70, 6, 60, SS, g, top + 1, x))) },
    { node: 'cl_base', name: 'Cleat bases with LSF pads', step: 2, off: [0, 250, 0], src: 'cat', pn: '9SS6-CCT4551',
      desc: 'Lower half of the trefoil cleat: 50 x 2 mm marine-grade non-magnetic 316L frame with an integral low-smoke, low-fume, zero-halogen pad. Non-magnetic matters: a steel loop around single-core AC cables would heat up from induced current.',
      prims: at('base') },
    { node: 'cl_cables', name: 'Single-core cables in trefoil', step: 3, off: [0, 600, 0], src: 'cat',
      desc: 'Three single-core cables of one circuit, 48 mm diameter, touching in a triangle. Trefoil keeps the magnetic fields balanced. Bend radius 8 to 12 times the cable diameter.',
      prims: cablesZ },
    { node: 'cl_top', name: 'Cleat upper frames', step: 4, off: [0, 900, 0], src: 'cat', pn: '9SS6-CCT4551',
      desc: 'Upper half closing over the trefoil. Cleat H 109 mm, W 117 mm for 45 to 51 mm cable. Tested to BS EN / IEC 61914: 130 kA peak / 50 kA RMS at 600 mm spacing, very heavy impact, −40 to +60 °C.',
      prims: at('top') },
    { node: 'cl_bolts', name: 'M10 closure bolts', step: 5, off: [0, 1100, 0], src: 'cat',
      desc: 'Captive 316 stainless M10 bolt with nylon-lock nut, tightened with an impact wrench. Cleat spacing comes from the short-circuit table: for conductors 45 mm apart, 600 mm spacing withstands 153 kA peak, 300 mm withstands 215 kA. On bends, cleat at the start, middle and end, never more than 0.3 m apart.',
      prims: at('bolt') },
  ]
}

/* ---------- Legrand Swifts heavy duty (Sapphire) ---------- */
// Side rail 125 mm, cabling space 94 mm, 1.5 mm steel, overall W + 40. Type 1 rung 42 x 21
// at 300 mm pitch. 22 x 11 bolt slots at 37.5 mm pitch. Couplers PCF 220 x 119 x 2 mm, 8 x M10.
const SAPH = { A: 125, depth: 94 }
function swiftsRail(x: number, len: number, side: 1 | -1, m: Mat): Prim[] {
  const z = side * (300 / 2 + 1)
  const ps: Prim[] = [B(len, SAPH.A, 1.5, m, x, SAPH.A / 2, z), B(len, 1.5, 20, m, x, SAPH.A - 0.75, z + side * 10), B(len, 1.5, 20, m, x, 0.75, z + side * 10),
    B(len, 12, 1.5, m, x, SAPH.A - 6, z + side * 20), B(len, 12, 1.5, m, x, 6, z + side * 20)]
  const n = Math.floor(len / 75)
  for (let i = 0; i < n; i++) ps.push(B(22, 11, 0.5, DARK, x - len / 2 + 37.5 + i * 75, SAPH.A / 2 + 25, z + side * 1), B(22, 11, 0.5, DARK, x - len / 2 + 37.5 + i * 75, SAPH.A / 2 - 25, z + side * 1))
  return ps
}
function swifts(x: number, len: number, m = HDG): Prim[] {
  const top = SAPH.A - SAPH.depth, ps = [...swiftsRail(x, len, 1, m), ...swiftsRail(x, len, -1, m)]
  for (let i = 0; i < Math.floor(len / 300); i++) ps.push(B(42, 21, 300, m, x - len / 2 + 150 + i * 300, top - 10.5, 0))
  return ps
}
function swiftsCoupler(x: number, h: number, len: number, bolts: number): Prim[] {
  const z = 300 / 2 + 1 + 3, one: Prim[] = [B(len, h, 2, HDG, x, SAPH.A / 2, z)]
  const cols = bolts / 2
  for (let i = 0; i < cols; i++) for (const dy of [-25, 25]) {
    const dx = (i - (cols - 1) / 2) * (len / cols)
    one.push(C(10, 8, NUT, x + dx, SAPH.A / 2 + dy, z + 5, 'z'), C(9, 3, NUT, x + dx, SAPH.A / 2 + dy, z - 6, 'z'))
  }
  return mirrorZ(one)
}
const swiftrackArm = (x: number): Prim[] => [
  B(41, 900, 41, HDG, x, 120, -300 / 2 - 120), // SC channel post on the structure
  B(60, 41, 460, HDG, x, -20.5, -20), B(60, 80, 8, HDG, x, 0, -300 / 2 - 95), // HCA 300 arm and its end plate
]

function lgLadder(): PartMM[] {
  const L = 3000, xs = [-L + 150, 0, L - 150] // coupler over the middle support (Legrand guidance)
  return [
    { node: 'lg_arms', name: 'Swiftrack channel and HCA 300 cantilever arms', step: 0, off: [0, -400, -500], src: 'approx', pn: 'HCA 300 G',
      desc: 'Heavy-duty cantilever arm for 300 mm ladder, fixed to Swiftrack 41 x 41 channel or a vertical steel support with M12 fasteners. Recommended safe working load 350 kg on the arm fixed to steel (safety factor 2). Legrand advises arms wider than normal (80 to 100 mm footprint) on long spans.',
      prims: xs.flatMap(x => swiftrackArm(x)) },
    { node: 'lg_a', name: 'Sapphire ladder, PL 300 G', step: 1, off: [-700, 600, 0], src: 'cat', pn: 'PL 300 G',
      desc: 'Heavy duty (Sapphire): 125 mm side rail, 94 mm cabling space, 1.5 mm steel, 3 m standard length (6 m on request), 15.0 kg per 3 m in G finish. Overall width W + 40. Type 1 rungs 42 x 21 mm at 300 mm pitch. Tested to BS EN 61537 test type 1 or 4 with safety factor 1.7. Generally for spans up to 3.5 m.',
      prims: swifts(-L / 2, L) },
    { node: 'lg_b', name: 'Sapphire ladder, PL 300 G', step: 1, off: [700, 600, 0], src: 'cat', pn: 'PL 300 G',
      desc: 'Finishes: G hot-dip galvanised after manufacture to BS EN ISO 1461, D deep galvanised (S355JOWP), S stainless 1.4404 (316L), E powder coated. Sheared stainless edges are sharp: wear gloves.',
      prims: swifts(L / 2, L) },
    { node: 'lg_coupler', name: 'Straight couplers, PCF', step: 2, off: [0, 350, 0], src: 'cat', pn: 'PC G (PCF)',
      desc: 'Coupler 220 x 119 x 2 mm, supplied in pairs with 8 fasteners each. Slide the couplers under the return flanges of one rail, fit one bolt loosely, slide the second ladder on, align the slots and fit all bolts. Slots always line up, even on cut lengths. Legrand: couplers are best located over the support.',
      prims: swiftsCoupler(0, 119, 220, 8) },
    { node: 'lg_bolts', name: 'M10 coach bolts and flange nuts', step: 3, off: [0, 250, 700], src: 'cat', pn: 'LFGM10P50',
      desc: 'M10 x 20 coach bolt inserted through the side rail first, then a flange nut. Torque 40 Nm. Grade 8.8 for G, D and E finishes; stainless A4-70 for S finish.',
      prims: mirrorZ(Array.from({ length: 8 }, (_, i) => C(7, 22, NUT, -82.5 + (i % 4) * 55, SAPH.A / 2 + (i < 4 ? -25 : 25), 300 / 2 + 8, 'z'))) },
    { node: 'lg_hold', name: 'Hold-down brackets', step: 4, off: [0, -250, 600], src: 'approx',
      desc: 'Clip-on hold-down brackets fix the ladder bottom flange to the arm. Insulated versions isolate dissimilar metals.',
      prims: xs.flatMap(x => mirrorZ([B(50, 25, 30, NUT, x + 60, 8, 300 / 2 + 35)])) },
    { node: 'lg_earth', name: 'Earth continuity connector, LFEB', step: 5, off: [0, 300, 900], src: 'cat', pn: 'LFEB',
      desc: 'Only where a supplementary bonding conductor for equipotential earthing is required. Tinned copper braid 16 mm², 295 mm braid, 320 mm hole centres, rated 100 A, fixed with M6 brass setscrews into the earth bonding holes on 75 mm pitch, so no drilling even on cut ladder.',
      prims: [B(295, 4, 12, TIN, 0, 22, 300 / 2 + 24), B(30, 5, 18, CU, -160, 22, 300 / 2 + 24), B(30, 5, 18, CU, 160, 22, 300 / 2 + 24)] },
  ]
}

function lgExpansion(): PartMM[] {
  const L = 3000, gap = 10
  return [
    { node: 'lx_arms', name: 'Cantilever arms either side', step: 0, off: [0, -400, -500], src: 'approx', pn: 'HCA 300 G',
      desc: 'Support the ladder on both sides of the flexible joint.',
      prims: [-500, 500].flatMap(x => swiftrackArm(x)) },
    { node: 'lx_a', name: 'Sapphire ladder A', step: 1, off: [-700, 600, 0], src: 'cat', pn: 'PL 300 G',
      desc: 'Leave the movement gap between the ladder ends when fitting the flexible couplers.',
      prims: swifts(-L / 2 - gap / 2, L) },
    { node: 'lx_b', name: 'Sapphire ladder B', step: 1, off: [700, 600, 0], src: 'cat', pn: 'PL 300 G',
      desc: 'Spacing between flexible joints: L = KS / T metres, where T is the temperature range in °C and KS is 909 for mild steel or 625 for stainless. A Gulf site with a 70 °C metal temperature range needs one every 13 m in galvanised steel, every 9 m in stainless.',
      prims: swifts(L / 2 + gap / 2, L) },
    { node: 'lx_coupler', name: 'Flexible expansion couplers, PEF', step: 2, off: [0, 350, 0], src: 'cat', pn: 'PEF G',
      desc: 'Coupler 317 x 115 mm, 1.5 mm, ridged so it flexes. Install in back-to-back pairs (one set of ridges facing in). Each joint allows up to 10 mm of movement. Coefficient of expansion: mild steel 11 x 10⁻⁶/°C, stainless 16 x 10⁻⁶/°C.',
      prims: [...swiftsCoupler(0, 115, 317, 8), ...mirrorZ(Array.from({ length: 5 }, (_, i) => B(6, 112, 3, NUT, -40 + i * 20, SAPH.A / 2, 300 / 2 + 7)))] },
    { node: 'lx_earth', name: 'Earth continuity connector across the joint', step: 3, off: [0, 300, 900], src: 'cat', pn: 'LFEB',
      desc: 'A flexible braid keeps the earth path across a joint that moves. Rated 100 A, 16 mm² tinned copper.',
      prims: [B(295, 4, 12, TIN, 0, 22, 300 / 2 + 24), B(30, 5, 18, CU, -160, 22, 300 / 2 + 24), B(30, 5, 18, CU, 160, 22, 300 / 2 + 24)] },
  ]
}

/* ==========================================================================
   Catalogs added later (downloaded on request):
   - ABB "Cable Management Solutions" product catalogue SA01012016 (T&B Cable Tray, made
     in Dammam, Saudi Arabia among others): perforated tray, trunking, Superstrut, design data.
   - Eaton B-Line series cable tray catalog section M (fibreglass), already supplied.
   - Eaton B-Line series "Strut systems" catalog SS-18: B22 channel, B409 bracket, B441-22 clamp, ATR.
   - Metsec (MEF) cable trunking catalogue 2020, Unitrunk standard trunking data sheet.
   ========================================================================== */
const GRP: Mat = { c: '#8e9499', r: 0.75 }
const GRP_V: Mat = { c: '#cbbd98', r: 0.75 }
const BROWN: Mat = { c: '#6b3e1f', r: 0.6 }
const GREY: Mat = { c: '#7d7f82', r: 0.6 }
const BLUE: Mat = { c: '#2b58a8', r: 0.6 }
const GY: Mat = { c: '#3f9a43', r: 0.55 }

// ABB/T&B perforated tray, catalogue 3/3 and 3/4: base and side wall in one piece with a 15 mm
// return flange. Slots for M10 bolts on a 50 mm transverse pitch, rows 37.5 mm apart, alternate
// rows shifted 25 mm (the 50/50/25/25/75/37.5 dimensions on the pattern drawing).
function perfTray(x: number, len: number, W: number, H: number, t: number, m: Mat, zc = 0, slots = true): Prim[] {
  const ps: Prim[] = [B(len, t, W, m, x, t / 2, zc)]
  for (const s of [1, -1]) ps.push(B(len, H, t, m, x, H / 2, zc + s * (W / 2 - t / 2)), B(len, t, 15, m, x, H - t / 2, zc + s * (W / 2 - 7.5)))
  if (!slots) return ps
  const rows = Math.floor((len - 30) / 37.5)
  for (let i = 0; i < rows; i++) {
    const xr = x - len / 2 + 30 + i * 37.5, shift = i % 2 ? 25 : 0
    for (let zz = -W / 2 + 30 + shift; zz <= W / 2 - 30; zz += 50) ps.push(B(20, 0.6, 7, DARK, xr, t + 0.3, zc + zz))
  }
  // M6 holes in the side wall for couplers and covers
  for (let xx = x - len / 2 + 37.5; xx < x + len / 2; xx += 75) for (const s of [1, -1]) ps.push(B(7, 7, 0.6, DARK, xx, H * 0.55, zc + s * (W / 2 + 0.3)))
  return ps
}
// Straight coupler bolted to the outside of both side walls with M6 x 16 round-head bolts.
function perfCoupler(x: number, W: number, H: number, zc = 0): Prim[] {
  const ps: Prim[] = []
  for (const s of [1, -1]) {
    const z = zc + s * (W / 2 + 1.5)
    ps.push(B(150, H - 20, 1.5, HDG, x, H / 2, z))
    for (const dx of [-56, -19, 19, 56]) ps.push(C(5.5, 4, NUT, x + dx, H * 0.55, z + s * 2.5, 'z'), C(5, 3, NUT, x + dx, H * 0.55, z - s * 3.5, 'z'))
  }
  return ps
}
// Superstrut 41 x 41 channel trapeze with hex nuts on 1/2 in rod (WSH-*-TPK + H104-1/2).
function tbTrapeze(x: number, chanLen: number, rodLen: number, m = HDG): Prim[] {
  const zr = chanLen / 2 - 45
  const ps: Prim[] = [B(41, 41, chanLen, m, x, -20.5, 0), B(14, 1, chanLen - 30, DARK, x, 0.2, 0)]
  for (const z of [-zr, zr]) ps.push(C(6.35, rodLen, NUT, x, rodLen / 2 - 60, z), C(12, 11, NUT, x, -48, z), C(12, 11, NUT, x, 7, z))
  return ps
}

/* ---------- variant 9: ABB T&B perforated tray SHP75300SL153 on a trapeze kit ---------- */
function abPerforated(): PartMM[] {
  const L = 1500, W = 300, H = 75, t = 1.5, xs = [-1125, 375] // joint at a quarter of the 1.5 m span
  const cabs: [number, number, Mat?][] = []
  for (let i = 0; i < 11; i++) cabs.push([-125 + i * 25, 22, i % 3 === 2 ? GREY : CABLE])
  const layer2: [number, number, Mat?][] = []
  for (let i = 0; i < 9; i++) layer2.push([-100 + i * 25, 18, i % 4 === 0 ? BLUE : CABLE])
  return [
    { node: 'ab_struct', name: 'Overhead steel (existing structure)', step: 0, off: [0, 900, 0], src: 'approx',
      desc: 'The pipe-rack or building steel. ABB/T&B offers beam clamps and Superstrut fittings so nothing is drilled or welded.',
      prims: beamsOver(xs, 165, 640) },
    { node: 'ab_trapeze', name: 'Trapeze kits, WSH-300-TPK', step: 1, off: [0, -450, 0], src: 'cat', pn: 'WSH-300-TPK + H104-1/2x3HDG',
      desc: 'Hot-dip galvanised kit: strut cut to length plus nuts, screws and washers, for a 300 mm tray. Hangs on 1/2 in threaded rod H104 (design load 513 kg each, 3 m lengths; HDG, SS304 or SS316). Supports sit a quarter span from the joint: ABB notes bending moment is zero about 0.25 L either side of a support, so that is where joints belong, never mid-span or over a support.',
      prims: xs.flatMap(x => tbTrapeze(x, 420, 700)) },
    { node: 'ab_a', name: 'Perforated tray, SHP75300SL153', step: 2, off: [-600, 650, 0], src: 'cat', pn: 'SHP75300SL153',
      desc: 'Code: SHP hot-dip galvanised steel (BS EN ISO 1461 / ASTM A123), 75 mm siderail (extra heavy duty), 300 mm wide, SL straight, 1.5 mm, 3 m (shortened here). Widths 50 to 900 mm; siderails 25, 50, 75 or 100 mm; tray width must exceed siderail height. Conforms to BS EN 61537. HDG and aluminium versions are UL certified as an equipment grounding conductor.',
      prims: perfTray(-L / 2, L, W, H, t, HDG) },
    { node: 'ab_b', name: 'Perforated tray, SHP75300SL153', step: 2, off: [600, 650, 0], src: 'cat', pn: 'SHP75300SL153',
      desc: 'Perforation pattern: burr-free slots for M10 bolts on a 50 mm pitch, rows staggered 25 mm, repeating every 75 mm; squares for barrier strips and Ty-Rap cable ties; M6 holes in the 15 mm return flange. Thickness rule: 1.5 mm for 75 to 300 mm wide heavy-duty trays, 2 mm for 450 to 900 mm.',
      prims: perfTray(L / 2, L, W, H, t, HDG) },
    { node: 'ab_coupler', name: 'Straight couplers, SHP-75-SSP', step: 3, off: [0, 300, 0], src: 'approx', pn: 'SHP-75-SSP',
      desc: 'Connects straight sections and fittings; electro-galvanised M6 hardware included (add -S6 for 316 stainless). Also available: reducer RSP, expansion ESP (up to 25 mm movement), 45° cranked CCP, horizontal HAP and vertical VSP adjustable couplers. Plate size estimated from the drawing.',
      prims: perfCoupler(0, W, H) },
    { node: 'ab_fish', name: 'Fish plate under the joint', step: 3, off: [0, -200, 0], src: 'approx', pn: 'Fish plate, M6 x 12 roofing bolts',
      desc: 'ABB recommends a fish plate together with the couplers, particularly on trays wider than 200 mm. It ties the two bases so the joint does not hinge. Fixed with M6 x 12 roofing bolts, nuts and washers.',
      prims: [B(160, 1.5, W - 40, HDG, 0, -0.8, 0), ...[-50, 50].flatMap(dx => [-80, 0, 80].map(dz => C(5, 6, NUT, dx, -3, dz)))] },
    { node: 'ab_bond', name: 'Bonding jumper, FBJ C16 x 100', step: 4, off: [0, 250, 600], src: 'cat', pn: 'FBJ C16 x 100',
      desc: 'Braided tinned copper, 16 mm², 112 mm centre to centre, M6 copper lugs both ends, fixed with M6 x 12 roofing bolts (ordered separately). Use it where earth continuity matters, at every expansion coupler and wherever paint or insulation breaks the metal path.',
      prims: [B(112, 4, 14, TIN, 0, H * 0.3, W / 2 + 5), B(24, 3, 18, CU, -56, H * 0.3, W / 2 + 6), B(24, 3, 18, CU, 56, H * 0.3, W / 2 + 6)] },
    { node: 'ab_cables', name: 'Control and instrument cables', step: 5, off: [0, 900, 0], src: 'approx',
      desc: 'Perforated tray suits many smaller cables: the base supports them continuously while the slots let heat out and water drain. Tie with Ty-Rap ties through the slots. Allow 20% for future cables (ABB).',
      prims: [...cableRow(0, 2 * L - 80, t, cabs), ...cableRow(0, 2 * L - 80, t + 21, layer2)] },
    { node: 'ab_cover', name: 'Flanged cover with cover brackets', step: 6, off: [0, 1400, 0], shell: true, src: 'approx', pn: 'Cover + cover bracket (6 per straight)',
      desc: 'Solid or ventilated flanged covers for every width. Six cover brackets per straight section, four on bends, six on tees, eight on crosses; half that number with the heavy-duty cover clamp. Outdoors in the Gulf, covers shade cables from the sun but must be held against shamal winds.',
      prims: [B(2 * L, 1.5, W + 16, HDG, 0, H + 2, 0), ...[1, -1].map(s => B(2 * L, 18, 1.5, HDG, 0, H - 7, s * (W / 2 + 8))),
        ...[-1200, -600, 0, 600, 1200].flatMap(x => [1, -1].map(s => B(30, 30, 2, NUT, x, H - 10, s * (W / 2 + 10))))] },
  ]
}

/* ---------- variant 10: Metsec standard trunking TSL/100/100 (BS EN 50085) ---------- */
// Inside 100 x 100 mm, 3 m lengths, inturned strengthening flanges, lid on turnbuckles.
function trunkBody(x: number, len: number, w: number, d: number, t: number, m: Mat): Prim[] {
  return [B(len, t, w, m, x, t / 2, 0), ...[1, -1].flatMap(s => [B(len, d, t, m, x, d / 2, s * (w / 2 + t / 2)), B(len, t, 12, m, x, d - t / 2, s * (w / 2 - 6))])]
}
function mtTrunking(): PartMM[] {
  const L = 1300, w = 100, d = 100, t = 1.0, xs = [-900, 400]
  const singles: [number, number, Mat?][] = []
  const cols = [BROWN, CABLE, GREY, BLUE, GY]
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) singles.push([-40 + i * 10, 7.5, cols[(i + row) % 5]])
  const cab = singles.map(([z, dd, mm], i) => C(dd / 2, 2 * L - 60, mm ?? CABLE, 0, t + dd / 2 + Math.floor(i / 9) * 8, z, 'x'))
  return [
    { node: 'mt_hanger', name: 'Hanger brackets, THB/100/PG', step: 0, off: [0, -350, 0], src: 'approx', pn: 'THB/100/PG',
      desc: 'Metsec hanger bracket for 100 mm trunking, here on threaded rod from the steel above. Trunking can also be screwed straight to a wall or ceiling (classified for surface mounting on walls and ceilings). Bracket shape estimated.',
      prims: xs.flatMap(x => [B(30, 3, w + 30, PREGALV, x, -2, 0), ...[1, -1].flatMap(s => [B(30, d + 20, 3, PREGALV, x, d / 2 - 8, s * (w / 2 + 14)), C(5, 600, NUT, x, d + 300, s * (w / 2 + 14)), C(9, 8, NUT, x, d + 6, s * (w / 2 + 14))])]) },
    { node: 'mt_a', name: 'Trunking body, TSL/100/100/PG3', step: 1, off: [-600, 500, 0], src: 'cat', pn: 'TSL/100/100/PG3',
      desc: 'Standard distribution trunking, 100 mm wide by 100 mm deep (inside), 3 m long, pre-galvanised steel to BS EN 10346, supplied with lid and coupler. Sizes 50 x 50 up to 300 x 300 mm. Machine-formed inturned flanges stiffen the open top. For outdoor plant, ABB/T&B makes the same shape in hot-dip galvanised (SHT) or 316L stainless (SS6T), 1.0 to 2.0 mm, to BS 4678 Part 1. Sheet thickness here 1.0 mm (estimate).',
      prims: trunkBody(-L / 2, L, w, d, t, PREGALV) },
    { node: 'mt_b', name: 'Trunking body, TSL/100/100/PG3', step: 1, off: [600, 500, 0], src: 'cat', pn: 'TSL/100/100/PG3',
      desc: 'Tested to BS EN 50085-1 and 50085-2-1: impact 2 J, non-flame-propagating, has electrical continuity, IP30 as standard (IP4X with clip kits), cover only opened with a tool. Not to be used for equipotential bonding: run a separate protective conductor.',
      prims: trunkBody(L / 2, L, w, d, t, PREGALV) },
    { node: 'mt_conn', name: 'Trunking connector, TC/100/100/PG', step: 2, off: [0, 250, -350], src: 'approx', pn: 'TC/100/100/PG',
      desc: 'Internal U-shaped coupler with plunged, pre-tapped holes, so no loose nuts or washers inside the trunking where they could damage cable insulation. Screws to about 2 N·m (BS EN 50085 test torque).',
      prims: [B(150, 1.2, w - 4, PREGALV, 0, t + 0.8, 0), ...[1, -1].flatMap(s => [B(150, d - 15, 1.2, PREGALV, 0, (d - 15) / 2 + 2, s * (w / 2 - 1.2)), ...[-45, 45].map(dx => C(3.5, 6, NUT, dx, d * 0.45, s * (w / 2 + 2.5), 'z'))])] },
    { node: 'mt_earth', name: 'Earth link, TES', step: 3, off: [0, 200, 400], src: 'approx', pn: 'TES/PK10',
      desc: 'Copper link across each joint and lid so the metalwork stays continuous for fault current. Continuity of the trunking is not a reason to use it as the protective conductor: Metsec says the system should not be used for equipotential bonding.',
      prims: [B(70, 3, 14, CU, 0, d * 0.25, -(w / 2 + 3)), C(4, 5, NUT, -28, d * 0.25, -(w / 2 + 5), 'z'), C(4, 5, NUT, 28, d * 0.25, -(w / 2 + 5), 'z')] },
    { node: 'mt_cables', name: 'Single-insulated conductors', step: 4, off: [0, 750, 0], src: 'approx',
      desc: 'Unsheathed single-core cables are only allowed inside an enclosure rated IP4X or IPXXD (BS 7671); that is why trunking exists. Keep the space factor to 45% or less of the trunking area so cables can be drawn in without damage and stay cool.',
      prims: cab },
    { node: 'mt_ret', name: 'Cable retainers, TCR/100/PG', step: 5, off: [0, 550, 0], src: 'approx', pn: 'TCR/100/PG/PK10',
      desc: 'Straps across the open top that hold cables in place while the lid is off, especially on vertical runs and when the trunking is fixed to a ceiling.',
      prims: [-1000, -500, 500, 1000].map(x => B(18, 2, w, PREGALV, x, d - 6, 0)) },
    { node: 'mt_lid', name: 'Lid with turnbuckles, TSC/100/PG/3 + TB1', step: 6, off: [0, 1000, 0], shell: true, src: 'cat', pn: 'TSC/100/PG/3 + TB1/PK10',
      desc: 'Turnbuckle-fixed lid: a quarter turn with a screwdriver locks the bar under the inturned flanges; the slot shows the bar position. Screw-fix (TSSC) and tamper-proof versions are available. Turnbuckle positions estimated.',
      prims: [B(2 * L, 1.2, w + 4, PREGALV, 0, d + 0.6, 0), ...[1, -1].map(s => B(2 * L, 6, 1.2, PREGALV, 0, d - 2, s * (w / 2 + 2))), ...[-1100, -550, 0, 550, 1100].flatMap(x => [C(7, 3, NUT, x, d + 2.5, 0), B(10, 1, 1.5, DARK, x, d + 4.1, 0)])] },
    { node: 'mt_end', name: 'Stop end, TSE4X/100/100/PG', step: 7, off: [-500, 400, 0], src: 'cat', pn: 'TSE4X/100/100/PG',
      desc: 'Closes the open end of a run to keep IP4X; the 4X in the code is the IP rating.',
      prims: [B(1.5, d, w + 2, PREGALV, -L - 1, d / 2, 0)] },
  ]
}

/* ---------- variant 11: Eaton B-Line fibreglass ladder 24F09-24-120 ---------- */
// Catalog M-11: side rail 4.00 in (101.6 mm) with 1 1/8 in (28 mm) and 1 in (25 mm) flanges,
// NEMA 3 in loading depth, overall width = W + 7/8 in. 9 in rung spacing.
function grpRail(x: number, len: number, z: number, side: 1 | -1, m: Mat): Prim[] {
  return [B(len, 101.6, 5, m, x, 50.8, z), B(len, 5, 28, m, x, 99, z - side * 14), B(len, 5, 25, m, x, 2.5, z - side * 12.5)]
}
function grpLadder(x: number, len: number, W: number, m: Mat): Prim[] {
  const zr = W / 2 + 5.5, ps = [...grpRail(x, len, zr, 1, m), ...grpRail(x, len, -zr, -1, m)]
  for (let i = 0; i < Math.floor(len / 228.6); i++) ps.push(B(38, 22, W, m, x - len / 2 + 114 + i * 228.6, 25.4 - 11, 0))
  return ps
}
function grpTrapeze(x: number, chanLen: number, rodLen: number): Prim[] {
  const zr = chanLen / 2 - 50
  const ps: Prim[] = [B(41.3, 82.5, chanLen, GRP, x, -41.3, 0)]
  for (const z of [-zr, zr]) ps.push(C(6.35, rodLen, GRP_V, x, rodLen / 2 - 100, z), C(13, 14, GRP_V, x, -90, z), B(41, 8, 41, GRP_V, x, 4, z))
  return ps
}
function frpLadder(): PartMM[] {
  const L = 1500, W = 610, xs = [-1125, 375]
  return [
    { node: 'gf_struct', name: 'Overhead steel (existing structure)', step: 0, off: [0, 900, 0], src: 'approx',
      desc: 'Fibreglass tray is chosen where steel corrodes: offshore, chemical plant, coastal Gulf sites, sour service (the corrosion guide rates H₂S, wet or dry, to 77 °C in polyester and 99 °C in vinyl ester).',
      prims: beamsOver(xs, 380, 640) },
    { node: 'gf_trapeze', name: 'Fibreglass trapeze, BF22A strut on BFVATR rod', step: 1, off: [0, -450, 0], src: 'cat', pn: 'BF22A + BFVATR 1/2 + BFVATRHN 1/2 + BFV202',
      desc: 'Back-to-back fibreglass strut on 1/2 in fibreglass all-thread rod with fibreglass nuts and spacers. Maximum uniform load 1,500 lb (680 kg) with a 3:1 safety factor; rods no more than 2 in (51 mm) from the tray edge. Nuts only snug: 3 to 4 ft·lb. Trapeze spacing must not exceed the distance between splice plates.',
      prims: xs.flatMap(x => grpTrapeze(x, 760, 700)) },
    { node: 'gf_a', name: 'Fibreglass ladder, 24F09-24-120', step: 2, off: [-650, 650, 0], src: 'cat', pn: '24F09-24-120',
      desc: 'Series 24, F = fire-retardant polyester (grey), 9 in rungs, 24 in wide, 10 ft (shortened here). Pultruded rails 4 in high, 3 in NEMA fill, NEMA 12C / CSA E-3m. Safe load with safety factor 1.5: 958 kg/m at 1.8 m, 539 at 2.4 m, 345 at 3.0 m, 240 at 3.7 m. ASTM E-84 Class 1, UL94 V-0, self-extinguishing to ASTM D-635.',
      prims: grpLadder(-L / 2, L, W, GRP) },
    { node: 'gf_b', name: 'Fibreglass ladder, 24FV09-24-120', step: 2, off: [650, 650, 0], src: 'cat', pn: '24FV09-24-120',
      desc: 'FV = vinyl ester (beige): better corrosion resistance and a higher heat distortion temperature, for severe environments. Strength falls with heat: 90% at 38 °C (100 °F), 78% at 52 °C, 68% at 66 °C. Cut ends must be sealed with resin (RSK-010).',
      prims: grpLadder(L / 2, L, W, GRP_V) },
    { node: 'gf_splice', name: 'Lay-in splice plates, 9F-4004SS6', step: 3, off: [0, 300, 0], src: 'approx', pn: '9F-4004SS6',
      desc: 'L-shaped lay-in splice plates, four-bolt pattern for the 4 in system, 3/8 in 316 stainless hardware, one pair supplied with each straight section. Place splices at quarter span. Fibreglass plates do not conduct, so they carry no earth current. Plate size estimated.',
      prims: [1, -1].flatMap(s => [B(230, 80, 6, GRP, 0, 50, s * (W / 2 + 11)), B(230, 6, 30, GRP, 0, 8, s * (W / 2 + 23)), ...[-80, -40, 40, 80].map(dx => C(8, 10, SS, dx, 50, s * (W / 2 + 17), 'z'))]) },
    { node: 'gf_earth', name: 'Separate earth conductor', step: 4, off: [0, 450, 500], src: 'approx',
      desc: 'Fibreglass is non-conductive (dielectric strength 200 V/mil), so it can never be the earthing path. Run a dedicated green-and-yellow or bare copper earth conductor along the tray and bond every metal item to it. In gas hazardous areas, also check static: many project specifications require antistatic GRP (surface resistance below 1 GΩ), following the electrostatics guidance IEC TS 60079-32-1. The standard grades in this catalog do not claim that, so ask the maker.',
      prims: [C(6, 2 * L - 60, GY, 0, 25.4 + 6, W / 2 - 20, 'x')] },
    { node: 'gf_cables', name: 'Armoured power cables', step: 5, off: [0, 1000, 0], src: 'approx',
      desc: 'Single layer of large cables on 9 in rungs. Fibreglass expands only 5 x 10⁻⁶ per °F (less than half of steel): one expansion connector every 42 m for a 42 °C range.',
      prims: cableRow(0, 2 * L - 100, 25.4, [[-230, 52], [-160, 52], [-90, 52], [-20, 44], [40, 44], [100, 44], [160, 36], [210, 36]]) },
    { node: 'gf_cover', name: 'Flat cover with heavy-duty clamps, FC-24-120', step: 6, off: [0, 1500, 0], shell: true, src: 'cat', pn: 'FC-24-120 + 9F-24-9044',
      desc: 'Polyester cover 0.090 in (2.3 mm) thick, 10 ft long, ten #10 stainless self-drilling screws. Heavy-duty clamps (recommended outdoors) at half the standard quantity. Covers also shade the tray, which helps fibreglass keep its strength in the sun.',
      prims: [B(2 * L, 2.3, W + 30, GRP, 0, 103, 0), ...[-L / 2, L / 2].flatMap(x => [B(40, 3, W + 50, SS, x, 106, 0), ...[1, -1].map(s => B(40, 85, 3, SS, x, 62, s * (W / 2 + 24)))])] },
  ]
}

/* ---------- variant 12: Eaton B-Line B22 strut support frame with cantilever brackets ---------- */
function strutFrame(): PartMM[] {
  const posts = [-900, 900], zc = -140 // tray centred on the bracket
  const W = 300, H = 75, L = 2800, levels = [0, 420], zPost = -340
  const bracket = (x: number, y: number): Prim[] => [B(41.3, 41.3, 356, HDG, x, y - 20.6, zPost + 20.6 + 178), B(50, 117.5, 6, HDG, x, y - 58, zPost + 24)]
  return [
    { node: 'sf_col', name: 'Steel column (existing structure)', step: 0, off: [0, 0, -500], src: 'approx',
      desc: 'A wide-flange column of the pipe rack. Supports are clamped to it rather than welded or drilled: no hot-work permit and no damage to galvanising or fire protection.',
      prims: posts.flatMap(x => [B(200, 1400, 12, STRUCT, x, 150, zPost - 52), B(12, 1400, 200, STRUCT, x, 150, zPost - 152), B(200, 1400, 12, STRUCT, x, 150, zPost - 252)]) },
    { node: 'sf_clamp', name: 'Beam clamps, B441-22', step: 1, off: [0, 0, -300], src: 'cat', pn: 'B441-22 HDG',
      desc: 'Design load 1,850 lb (8.23 kN) when used in pairs, safety factor 5, for flanges up to 3/4 in (19 mm), torque 150 in·lb (16.9 N·m). For 13/16 to 1 5/8 in channel.',
      prims: posts.flatMap(x => [-220, 520].flatMap(y => [B(76, 44, 30, NUT, x - 65, y, zPost - 40), B(76, 44, 30, NUT, x + 65, y, zPost - 40), C(6, 60, NUT, x - 65, y, zPost - 30, 'z'), C(6, 60, NUT, x + 65, y, zPost - 30, 'z')])) },
    { node: 'sf_post', name: 'Strut post, B22SH-120 HDG', step: 2, off: [0, 0, -150], src: 'cat', pn: 'B22SH-120 HDG',
      desc: 'B22 channel 1 5/8 x 1 5/8 in (41.3 x 41.3 mm), 12 gauge (2.6 mm), 2.83 kg/m, slot opening 7/8 in (22.2 mm). SH = pre-punched slots on 2 in (50.8 mm) centres in the back, so brackets bolt on without drilling. Section modulus 3.48 cm³ about the X axis. Finishes: plain, DURA GREEN, pre-galvanised, hot-dip galvanised, 304 or 316 stainless, aluminium (multiply loads by 0.38).',
      prims: posts.flatMap(x => [B(41.3, 1000, 41.3, HDG, x, 150, zPost + 20.6), B(22.2, 1000, 1, DARK, x, 150, zPost + 41.6)]) },
    { node: 'sf_bracket', name: 'Single channel brackets, B409-14', step: 3, off: [0, 0, 250], src: 'cat', pn: 'B409-14 HDG + N228 + HHCS 3/8 in',
      desc: 'Cantilever arm 14 in (356 mm), uniform load 800 lb (3.56 kN), safety factor 2.5. Bolted to the post with a 3/8 in hex head cap screw into an N228 spring channel nut (slip resistance 1,100 lb / 4.89 kN, pull-out 800 lb). A cantilever carries only a quarter of the uniform load of the same channel as a simple beam (B-Line load factor 0.25), which is why proper brackets are used.',
      prims: posts.flatMap(x => levels.flatMap(y => bracket(x, y))) },
    { node: 'sf_tray', name: 'Perforated trays, two levels', step: 4, off: [0, 300, 350], src: 'cat', pn: 'SHP75300SL153',
      desc: 'Power on one level, control and instrument on the other: segregation by level is the simplest way to keep intrinsically safe circuits apart from non-IS circuits, which IEC 60079-14 requires (separate cables, separate trays or a partition). Upper levels need clear access above for cable pulling.',
      prims: levels.flatMap(y => perfTray(0, L, W, H, 1.5, HDG, zc, false).map(p => ({ ...p, p: [p.p[0], p.p[1] + y, p.p[2]] as V3 }))) },
    { node: 'sf_hold', name: 'Hold-down clips', step: 5, off: [0, 200, 500], src: 'approx',
      desc: 'Clip the tray to the arm at each bracket so wind and cable pulling cannot lift it. Leave the expansion-side clips loose (guides) on long runs.',
      prims: posts.flatMap(x => levels.flatMap(y => [1, -1].map(s => B(40, 20, 20, NUT, x, y + 10, zc + s * (W / 2 + 12))))) },
  ]
}

/* ---------- registry ---------- */

/* ---------- variant 13: Series 2–5 fittings, 90° horizontal bend (catalog L-2 to L-4, M-13 NEMA support locations) ---------- */
// Series 346 rail: 4.188 in (106 mm) high, 3.13 in (80 mm) loading depth (catalog B-3 table).
// Fitting 4G-24-90HB24: 4 in rail, HDGAF, 24 in wide, 90°, 24 in (610 mm) inside radius, 3 in (76 mm) tangents,
// 1 pair splice plates included. NEMA VE 2: support within 2 ft (0.6 m) of each fitting end and at the 45° point.
const R346: Rail = { A: 106, Bd: 80, C: 1.5, D: 38 }
const shift = (ps: Prim[], dx: number, dy: number, dz: number): Prim[] => ps.map(q => ({ ...q, p: [q.p[0] + dx, q.p[1] + dy, q.p[2] + dz] as V3 }))
// Rotates prims about a vertical axis through (cx, cz). Boxes turn with them (ry); cylinders on the x/z axes are swapped at 90°.
const turnY = (ps: Prim[], a: number, cx = 0, cz = 0): Prim[] => ps.map(q => {
  const x = q.p[0] - cx, z = q.p[2] - cz, c = Math.cos(a), sn = Math.sin(a)
  const p: V3 = [cx + x * c + z * sn, q.p[1], cz - x * sn + z * c]
  return q.t === 'box' ? { ...q, p, ry: (q.ry ?? 0) + a } : { ...q, p }
})
// One arc of a rail or cover strip, as short chords: radius rho about (0, -Rc), from 0 to 90°.
function arc(rho: number, Rc: number, n: number, mk: (len: number) => Prim[]): Prim[] {
  const out: Prim[] = [], d = Math.PI / 2 / n
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) * d, len = 2 * rho * Math.sin(d / 2) + 1, r = rho * Math.cos(d / 2)
    out.push(...turnY(mk(len), t).map(q => ({ ...q, p: [q.p[0] + r * Math.sin(t), q.p[1], q.p[2] - Rc + r * Math.cos(t)] as V3 })))
  }
  return out
}
function blBend(): PartMM[] {
  const r = R346, W = W24, R = 610, Rc = R + W / 2, tan = 76, top = r.A - r.Bd, L = 1100
  const rail = (len: number): Prim[] => [B(len, r.A, 2.5, HDG, 0, r.A / 2, 0), B(len, 3, r.D, HDG, 0, r.A - 1.5, 0), B(len, 3, r.D, HDG, 0, 1.5, 0)]
  // the fitting: two curved rails, radial rungs at 9 in on the centreline, short straight tangents at both ends
  const bend: Prim[] = [...arc(R - 1, Rc, 14, rail), ...arc(R + W + 1, Rc, 18, rail)]
  const nR = Math.floor((Math.PI / 2 * Rc) / 229)
  for (let i = 0; i <= nR; i++) { const t = (i + 0.5) / (nR + 1) * Math.PI / 2; bend.push(...turnY([B(38, 25, W, HDG, 0, top - 12.5, 0)], t).map(q => ({ ...q, p: [Rc * Math.sin(t), q.p[1], -Rc + Rc * Math.cos(t)] as V3 }))) }
  bend.push(...ladder(-tan / 2, tan, W, r, 229, HDG, [38, 25]).filter(q => q.t === 'box' && q.s[2] !== W))
  const tanOut = turnY(ladder(0, tan, W, r, 229, HDG).filter(q => q.t === 'box' && q.s[2] !== W), Math.PI / 2)
  bend.push(...shift(tanOut, Rc, 0, -Rc - tan / 2))
  // straight sections either side
  const inSec = ladder(-tan - L / 2, L, W, r, 229, HDG)
  const outSec = shift(turnY(ladder(0, L, W, r, 229, HDG), Math.PI / 2), Rc, 0, -Rc - tan - L / 2)
  // splice pairs at both fitting ends
  const spl = [...splice(-tan, W, r, HDG, 200, 90), ...shift(turnY(splice(0, W, r, HDG, 200, 90), Math.PI / 2), Rc, 0, -Rc - tan)]
  // NEMA support locations: 0.6 m from each end, and at the 45° point of the bend
  const t45 = Math.PI / 4
  const sup = [...trapeze(-tan - 450, 914, 600), ...shift(turnY(trapeze(0, 914, 600), Math.PI / 2), Rc, 0, -Rc - tan - 450),
    ...turnY(trapeze(0, 914 + 120, 600), t45).map(q => ({ ...q, p: [q.p[0] + Rc * Math.sin(t45), q.p[1], q.p[2] - Rc + Rc * Math.cos(t45)] as V3 }))]
  // fitting cover over the bend: thin plate chords plus flange strips
  const cover: Prim[] = []
  for (let k = 0; k <= 8; k++) cover.push(...arc(R - 20 + k * (W + 40) / 8, Rc, 16, len => [B(len, 3, (W + 40) / 8 + 4, HDG, 0, r.A + 3, 0)]))
  cover.push(...arc(R - 26, Rc, 14, len => [B(len, 13, 3, HDG, 0, r.A - 3, 0)]), ...arc(R + W + 26, Rc, 18, len => [B(len, 13, 3, HDG, 0, r.A - 3, 0)]))
  return [
    { node: 'hb_trapeze', name: 'Supports at the NEMA locations', step: 0, off: [0, -500, 0], src: 'cat', pn: 'B22 trapeze + ATR rod',
      desc: 'NEMA VE 2 (catalog M-13): put a support within 2 ft (0.6 m) of each end of a fitting, and for a horizontal bend another at its 45° point. A bend has no load rating of its own like a straight section, so it relies on these supports. The 45° trapeze is longer because it crosses the bend on the diagonal.',
      prims: sup },
    { node: 'hb_in', name: 'Straight section in, 346G09-24-240', step: 1, off: [-900, 150, 0], src: 'cat', pn: '346G09-24-240',
      desc: 'Series 346 steel ladder, 4 in rail, HDGAF, 24 in wide (shortened here). Fittings are chosen by rail height, not series: any 4 in series (248, 346, 444) uses 4G fittings.',
      prims: inSec },
    { node: 'hb_bend', name: '90° horizontal bend, 4G-24-90HB24', step: 2, off: [150, 450, 150], src: 'cat', pn: '4G-24-90HB24',
      desc: 'Catalog L-2 numbering: 4 = 4 in side rail, G = hot-dip galvanized after fabrication, 24 = width, 90 = angle, HB = horizontal bend, 24 = inside radius in inches (12, 24, 36 or 48). Made with 3 in (76 mm) straight tangents for a sound splice. Choose the radius from the largest cable: it must be at least the cable maker\'s minimum bending radius (often 8 to 12 times the cable diameter for armoured power cable). One pair of splice plates comes with the fitting.',
      prims: bend },
    { node: 'hb_out', name: 'Straight section out, 346G09-24-240', step: 1, off: [0, 150, -900], src: 'cat', pn: '346G09-24-240',
      desc: 'The run continues at 90°. Other fittings in the same family: 4G-24-HT24 (horizontal tee, 2 pairs of splice plates included), 4G-24-HX24 (cross, 3 pairs), 4G-24-90VO24 and 4G-24-90VI24 (vertical outside and inside bends), 4G-24-SR12 (straight reducer from 24 to 12 in, also LR and RR for left and right).',
      prims: outSec },
    { node: 'hb_splice', name: 'Splice plates, 9G-8004 (included with the bend)', step: 3, off: [0, 300, 0], src: 'approx', pn: '9G-8004',
      desc: 'The standard splice pair for a 4 in rail. The bend is supplied with one pair and each straight section with another, so a bend needs no extra splice plates on the order.',
      prims: spl },
    { node: 'hb_cover', name: 'Fitting cover, 812G-24-90HB24', step: 4, off: [150, 1000, 150], shell: true, src: 'approx', pn: '812G-24-90HB24',
      desc: 'Fitting covers take the cover prefix and the fitting suffix (catalog K-section): 81 = ventilated, 2 = flanged (detail 2 is used for all fittings), G = HDGAF, then -24-90HB24. A vertical outside bend cover also adds the rail height, for example 802G-24-90VO24-4. Clamps are ordered separately.',
      prims: cover },
  ]
}

export const CT_VARIANTS = [
  'Eaton B-Line 464 steel ladder, quarter-span splice',
  'Eaton expansion splice (9G-8016)',
  'Eaton heavy-duty expansion splice (9G-6016)',
  'Eaton vertical adjustable splice (9G-8026)',
  'Eaton solid bottom with barrier and cover',
  'Eaton Flextray wire basket (FT4X12)',
  'Eaton trefoil cable cleats (9SS6-CCT)',
  'Legrand Swifts Sapphire ladder (PL 300 G)',
  'Legrand flexible expansion coupler (PEF)',
  'ABB T&B perforated tray (SHP75300SL153)',
  'Metsec cable trunking (TSL/100/100)',
  'Eaton fibreglass GRP ladder (24F09-24)',
  'Eaton B22 strut support frame (B409, B441)',
  'Eaton B-Line fittings: 90° horizontal bend (4G-24-90HB24)',
]
const BUILDERS = [blLadder, blExpansion, blHdExpansion, blVertical, blSolid, flextray, cleats, lgLadder, lgExpansion, abPerforated, mtTrunking, frpLadder, strutFrame, blBend]
export function buildCT(variant: number): Part[] {
  return toScene((BUILDERS[variant] ?? blLadder)())
}
