// Oil and gas equipment that the learner can assemble and take apart, modelled from REFERENCE PHOTOGRAPHS.
// Each model is not a copy of a photo: its structure, proportions, members, colours and fittings were read off a
// freely licensed photo (credited in photos.json / docs/PHOTO_CREDITS.md) and rebuilt as parts. Anything that
// the photo cannot show (underwater members, piles, internals) follows typical practice and says so.
// Sizes are estimated from the photo's proportions, in metres; they are not taken from the owner's drawings.
import type { Mat, Part, Prim, Product, V3 } from './products3d'

type Tx = [string, string]
const box = (w: number, h: number, d: number, mat: Mat, x = 0, y = 0, z = 0, rz?: number, ry?: number): Prim => ({ t: 'box', s: [w, h, d], p: [x, y, z], mat, rz, ry })
const cyl = (r: number, h: number, mat: Mat, x = 0, y = 0, z = 0, ax: 'x' | 'y' | 'z' = 'y', r2?: number, seg?: number): Prim => ({ t: 'cyl', r, h, r2, ax, p: [x, y, z], mat, seg })
const sph = (r: number, mat: Mat, x: number, y: number, z: number): Prim => ({ t: 'sph', r, p: [x, y, z], mat })
const rod = (a: V3, b: V3, r: number, mat: Mat, seg = 10): Prim => ({ t: 'rod', a, b, r, mat, seg, p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2] })
const lerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

// Colours sampled from the reference photo
const YEL: Mat = { c: '#e0ad1f', m: 0.25, r: 0.55 }            // topsides structural steel and cladding
const YEL_D: Mat = { c: '#c99a1c', m: 0.25, r: 0.6 }
const JK: Mat = { c: '#6d655d', m: 0.35, r: 0.75 }              // weathered jacket steel above the splash zone
const RUST: Mat = { c: '#7b4a2c', m: 0.2, r: 0.85 }             // splash zone, rust streaks
const SUB: Mat = { c: '#46575b', m: 0.1, r: 0.9 }               // underwater steel with marine growth
const COND: Mat = { c: '#b0773a', m: 0.2, r: 0.8 }              // conductors: rust and yellow coating
const COND2: Mat = { c: '#c9a03f', m: 0.2, r: 0.7 }
const GRAT: Mat = { c: '#8e9397', m: 0.5, r: 0.7 }               // grating decks seen from below and above
const RED: Mat = { c: '#c4352c', r: 0.55 }
const BLUE: Mat = { c: '#3f6fb0', m: 0.2, r: 0.5 }
const GREY: Mat = { c: '#a9afb3', m: 0.4, r: 0.5 }
const DARK: Mat = { c: '#2c3135', r: 0.7 }
const WHITE: Mat = { c: '#eef0ee', r: 0.4 }
const ORANGE: Mat = { c: '#ef6a1a', r: 0.5 }
const EX: Mat = { c: '#5b6167', m: 0.6, r: 0.4, tx: 'cast' }     // cast aluminium Ex enclosures
const SEA: Mat = { c: '#3f6f86', r: 0.2, op: 0.28 }

function rails(pts: V3[], h = 1.1, mat: Mat = YEL, post = 2): Prim[] {
  const o: Prim[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[2] - a[2])
    o.push(rod([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.04, mat, 6), rod([a[0], a[1] + h / 2, a[2]], [b[0], b[1] + h / 2, b[2]], 0.03, mat, 6))
    const n = Math.max(1, Math.round(L / post))
    for (let k = 0; k < n; k++) { const p = lerp(a, b, k / n); o.push(rod(p, [p[0], p[1] + h, p[2]], 0.035, mat, 6)) }
  }
  return o
}
const ring = (x0: number, x1: number, z0: number, z1: number, y: number): V3[] => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [x0, y, z0]]

/* ---------- Offshore wellhead / production platform on a four-leg steel jacket ---------- */
// Reference: "Morecambe North gas platform (DPPA)", ThijsReedijk, CC BY-SA 4.0, Wikimedia Commons.
const ML = -20, JT = 17, CD = 18.5, MD = 25, RD = 31.5   // mudline, jacket top, cellar, main and roof deck levels
const TOP: [number, number][] = [[-10, -8], [10, -8], [10, 8], [-10, 8]]
const BOT: [number, number][] = [[-13, -11], [13, -11], [13, 11], [-13, 11]]
const legAt = (i: number, y: number): V3 => { const t = (y - ML) / (JT - ML); return [BOT[i][0] + (TOP[i][0] - BOT[i][0]) * t, y, BOT[i][1] + (TOP[i][1] - BOT[i][1]) * t] }
const LEVELS = [ML, -8, 4, 16]

function offshore(): Part[] {
  const jacket: Prim[] = []
  for (let i = 0; i < 4; i++) {
    jacket.push(rod(legAt(i, ML), legAt(i, -1), 0.75, SUB, 16), rod(legAt(i, -1), legAt(i, 4), 0.76, RUST, 16), rod(legAt(i, 4), legAt(i, JT), 0.75, JK, 16))
    jacket.push(box(3.2, 0.3, 3.2, SUB, ...legAt(i, ML + 0.15)))                                    // mud mats
  }
  const mat = (y: number) => (y < -1 ? SUB : y < 5 ? RUST : JK)
  LEVELS.forEach((y, li) => {
    for (let i = 0; i < 4; i++) jacket.push(rod(legAt(i, y), legAt((i + 1) % 4, y), 0.38, mat(y)))   // horizontal frame
    if (li > 0) jacket.push(rod(legAt(0, y), legAt(2, y), 0.3, mat(y)), rod(legAt(1, y), legAt(3, y), 0.3, mat(y))) // plan bracing
    if (li < LEVELS.length - 1) {
      const y2 = LEVELS[li + 1]
      for (let i = 0; i < 4; i++) {                                                                // X bracing on every face
        const j = (i + 1) % 4
        jacket.push(rod(legAt(i, y), legAt(j, y2), 0.34, mat((y + y2) / 2)), rod(legAt(j, y), legAt(i, y2), 0.34, mat((y + y2) / 2)))
      }
    }
  })
  // conductor guide frames: beams from the jacket into the conductor bay at each level
  const CX = [3, 4.6, 6.2, 7.8, 9.4], CZ = [-1.3, 1.3]
  for (const y of LEVELS.slice(1)) {
    const a = legAt(1, y), b = legAt(2, y)
    for (const z of CZ) jacket.push(rod([1.6, y, z], [a[0], y, z], 0.22, mat(y)))
    jacket.push(rod([1.6, y, a[2]], [1.6, y, b[2]], 0.22, mat(y)))
  }

  const piles: Prim[] = []
  for (let i = 0; i < 4; i++) { const b = legAt(i, ML), t = legAt(i, JT - 1); piles.push(rod([b[0] - (t[0] - b[0]) * 0.45, ML - 10, b[2] - (t[2] - b[2]) * 0.45], t, 0.6, DARK, 14)) }

  const conductors: Prim[] = []
  CX.forEach((x, i) => CZ.forEach((z, k) => {
    const m = (i + k) % 2 ? COND : COND2
    conductors.push(rod([x, ML - 3, z], [x, CD + 0.4, z], 0.38, m, 14))
    // christmas tree on the cellar deck: master valves, cross, wing valve, swab cap
    const y = CD + 0.4
    conductors.push(cyl(0.5, 0.5, GREY, x, y + 0.25, z), cyl(0.22, 1.6, GREY, x, y + 1.3, z), box(0.5, 0.45, 0.5, GREY, x, y + 0.9, z), box(0.5, 0.45, 0.5, GREY, x, y + 1.6, z),
      cyl(0.32, 0.18, RED, x + 0.42, y + 0.9, z, 'x'), cyl(0.32, 0.18, RED, x + 0.42, y + 1.6, z, 'x'),
      box(0.45, 0.45, 0.45, GREY, x, y + 2.25, z), cyl(0.15, 0.9, GREY, x, y + 2.25, z + (k ? 0.7 : -0.7), 'z'), cyl(0.18, 0.3, GREY, x, y + 2.65, z))
  }))

  const boat: Prim[] = []
  const bx = 13.9
  for (const z of [-3, -1, 1, 3]) boat.push(rod([bx, -2.5, z], [bx, 4, z], 0.2, YEL_D))
  for (const y of [-1.5, 1, 3.5]) boat.push(rod([bx, y, -3.2], [bx, y, 3.2], 0.18, YEL_D))
  boat.push(rod([bx, 4, -3], [legAt(1, 4)[0], 4, -3], 0.18, RUST), rod([bx, 4, 3], [legAt(2, 4)[0], 4, 3], 0.18, RUST))
  // ladder from the boat landing to the spider deck, on the conductor side as in the photo
  for (const z of [-0.35, 0.35]) boat.push(rod([bx - 0.4, 0, z], [bx - 1.6, 14.5, z], 0.05, YEL, 6))
  for (let k = 0; k < 28; k++) { const p = lerp([bx - 0.4, 0, 0], [bx - 1.6, 14.5, 0], k / 28); boat.push(rod([p[0], p[1], -0.35], [p[0], p[1], 0.35], 0.03, YEL, 5)) }

  const risers: Prim[] = []
  for (const [k, r] of [[0, 0.32], [1, 0.22]] as const) {
    const x = 7 + k * 2.2, zb = -12.5 - k * 0.3, zt = -8.6
    risers.push(rod([x, ML + 0.6, zb], [x, JT, zt], r, k ? BLUE : DARK, 12), rod([x, ML + 0.6, zb], [x, ML + 0.6, zb - 14], r, k ? BLUE : DARK, 12),
      rod([x, JT, zt], [x, CD + 1, zt + 1.2], r, k ? BLUE : DARK), cyl(r + 0.25, 0.4, ORANGE, x, CD + 1.6, zt + 1.2))
    for (const y of [-8, 4, 12]) risers.push(box(0.9, 0.3, 0.9, GREY, x, y, zb + (zt - zb) * ((y - ML) / (JT - ML))))
  }

  // integrated deck: plate girders, columns, deck bracing, grating and rails at three levels
  const X0 = -14, X1 = 12, Z0 = -10, Z1 = 10
  const deck: Prim[] = []
  for (const [y, d] of [[CD, 1.6], [MD, 1.2], [RD, 0.9]] as const) {
    const x0 = y === RD ? -4 : X0
    deck.push(box(X1 - x0, d, 0.5, YEL, (X1 + x0) / 2, y - d / 2, Z0), box(X1 - x0, d, 0.5, YEL, (X1 + x0) / 2, y - d / 2, Z1))
    for (const x of y === RD ? [-4, 4, 12] : [-14, -7, 0, 6, 12]) deck.push(box(0.5, d, Z1 - Z0, YEL_D, x, y - d / 2, 0))
    deck.push(box(X1 - x0, 0.08, Z1 - Z0, GRAT, (X1 + x0) / 2, y + 0.04, 0))
    deck.push(...rails(ring(x0, X1, Z0, Z1, y + 0.08), 1.1, YEL, 2.5))
  }
  for (const [x, z] of TOP) deck.push(rod([x, JT, z], [x, RD, z], 0.7, YEL, 16), cyl(0.95, 0.6, YEL_D, x, JT + 0.3, z))   // deck legs on the jacket legs
  for (const z of [Z0, Z1]) {
    deck.push(rod([-10, CD, z], [0, MD - 1.2, z], 0.3, YEL), rod([10, CD, z], [0, MD - 1.2, z], 0.3, YEL))                // K bracing seen on the front face
    deck.push(rod([0, MD, z], [10, RD - 0.9, z], 0.28, YEL), rod([-10, MD, z], [-10, RD, z], 0.3, YEL))
  }
  // spider deck around the jacket top
  deck.push(box(24, 0.08, 1.4, GRAT, 0, 14.5, -9.4), box(24, 0.08, 1.4, GRAT, 0, 14.5, 9.4), box(1.4, 0.08, 18, GRAT, -11.3, 14.5, 0), box(1.4, 0.08, 18, GRAT, 11.3, 14.5, 0))
  deck.push(...rails([[-12, 14.5, -10.1], [12, 14.5, -10.1], [12, 14.5, 10.1], [-12, 14.5, 10.1], [-12, 14.5, -10.1]], 1.1, YEL, 3))

  const stair: Prim[] = []
  const SX = -15.5
  const flights: [number, number][] = [[14.5, 18.5], [18.5, 21.75], [21.75, 25], [25, 28.25], [28.25, 31.5]]
  flights.forEach(([y0, y1], i) => {
    const dir = i % 2 ? -1 : 1, xa = SX - 2 * dir, xb = SX + 2 * dir, z = -4.5 + (i % 2) * 1.3
    stair.push(box(Math.hypot(4, y1 - y0), 0.16, 1.1, GRAT, SX, (y0 + y1) / 2, z, Math.atan2(y1 - y0, xb - xa)))
    for (const dz of [-0.6, 0.6]) stair.push(rod([xa, y0 + 1, z + dz], [xb, y1 + 1, z + dz], 0.04, YEL, 6))
    stair.push(box(1.6, 0.12, 2.6, GRAT, xb + dir * 0.8, y1, -3.85))
  })
  for (const [x, z] of [[SX - 3, -5.3], [SX + 3, -5.3], [SX - 3, -2.4], [SX + 3, -2.4]] as const) stair.push(rod([x, 14.5, z], [x, RD + 1, z], 0.14, YEL))

  // clad utility / control module, overhanging the deck on the stair side, as in the photo
  const mod: Prim[] = [box(10, 6.4, 16, YEL, -9, MD + 3.2, 0)]
  for (let k = 0; k <= 16; k++) mod.push(box(0.12, 6.4, 0.08, YEL_D, -13.95 + k * 0.62, MD + 3.2, 8.04))   // profiled cladding ribs
  mod.push({ t: 'box', s: [3.4, 1.6, 0.05], p: [-10.5, MD + 4.6, 8.1], mat: { c: '#e7b724', tx: 'txt:WHP-A' } },
    box(1.1, 2.2, 0.08, GREY, -6.3, MD + 1.1, 8.08), box(1.1, 2.2, 0.08, GREY, -13.2, MD + 1.1, 8.08),
    ...[0, 1, 2].map(i => box(1.6, 0.9, 0.08, DARK, -12 + i * 2.2, MD + 2.2, 8.08)),
    box(3, 1.4, 2.4, GREY, -7, MD + 7.1, 3), box(10.4, 0.3, 16.4, YEL_D, -9, MD + 6.55, 0))
  mod.push(...[0, 1, 2, 3].map(i => box(0.6, 0.6, 0.3, RED, -13 + i * 2.5, CD + 1.2, 8.4)))           // fire-fighting points on the cellar deck

  const proc: Prim[] = []
  const vessel = (x: number, z: number, r: number, h: number, y0: number) => [cyl(r, h, GREY, x, y0 + h / 2, z), sph(r, GREY, x, y0 + h, z), sph(r * 0.98, GREY, x, y0, z), box(r * 2.2, 0.5, r * 2.2, YEL_D, x, y0 - r * 0.6, z)]
  proc.push(...vessel(2, -4.5, 1.2, 4.2, MD + 1.4), ...vessel(5.5, -5, 0.8, 3, MD + 1.2))              // test separator, KO drum
  proc.push(cyl(0.6, 5, GREY, 8.5, MD + 1.2, 3, 'x'), cyl(0.75, 0.3, GREY, 11.1, MD + 1.2, 3, 'x'))   // pig launcher and its door
  for (const z of [-1.5, -0.6, 0.3]) proc.push(rod([-3, MD + 2.6 + z * 0.3, z], [11, MD + 2.6 + z * 0.3, z], 0.22, GREY))   // production and test headers
  for (const x of [0.6, 1.4]) proc.push(rod([x, CD, 9.2], [x, RD + 0.8, 9.2], 0.18, BLUE))                  // vertical utility lines (blue in the photo)
  proc.push(rod([-3, MD + 4.5, 9.2], [11, MD + 4.5, 9.2], 0.18, BLUE), box(2.4, 2, 1.6, GREY, -1.5, MD + 1, 6), box(1.6, 1.8, 1.2, BLUE, 4.5, MD + 0.9, 7.5))
  for (let x = 3; x <= 9.4; x += 1.6) proc.push(rod([x, CD + 3, -1.3], [x, MD + 2.3, -1.5], 0.12, GREY), rod([x, CD + 3, 1.3], [x, MD + 2.5, 0.3], 0.12, GREY)) // flowlines from the trees

  const roof: Prim[] = []
  roof.push(box(6, 2.6, 2.4, RED, 0, RD + 1.3, -7), box(6, 2.6, 2.4, RED, 6.5, RD + 1.3, -7), box(6, 2.6, 2.4, RED, 3, RD + 1.3, -4.2), box(2.4, 2.6, 6, RED, 10, RD + 1.3, -3))
  for (const [x, z] of [[0, -7], [6.5, -7], [3, -4.2]] as const) for (let k = -2; k <= 2; k++) roof.push(box(0.06, 2.2, 0.03, { c: '#9e2a23' }, x + k * 1.1, RD + 1.3, z + 1.22))
  roof.push(cyl(0.12, 1.4, GREY, -1, RD + 0.7, 6), cyl(1.1, 0.35, WHITE, -1, RD + 1.7, 6.2, 'z', 0.2), sph(0.18, WHITE, -1, RD + 1.7, 6.8))   // satellite dish

  const truss: Prim[] = []
  const tx0 = -4, tx1 = -24, ty0 = RD + 1.2, ty1 = RD + 4.6
  for (const z of [-4.5, 4.5]) {
    truss.push(rod([tx0, ty0, z], [tx1, ty0 + 0.6, z], 0.25, YEL), rod([tx0, ty1, z], [tx1, ty1, z], 0.25, YEL))
    for (let k = 0; k <= 8; k++) {
      const x = tx0 + (tx1 - tx0) * (k / 8), yb = ty0 + 0.6 * (k / 8)
      truss.push(rod([x, yb, z], [x, ty1, z], 0.16, YEL))
      if (k < 8) { const x2 = tx0 + (tx1 - tx0) * ((k + 1) / 8); truss.push(rod([x, k % 2 ? ty1 : yb, z], [x2, k % 2 ? ty0 + 0.6 * ((k + 1) / 8) : ty1, z], 0.13, YEL)) }
    }
  }
  for (let k = 0; k <= 8; k += 2) { const x = tx0 + (tx1 - tx0) * (k / 8); truss.push(rod([x, ty1, -4.5], [x, ty1, 4.5], 0.15, YEL)) }
  truss.push(box(Math.abs(tx1 - tx0), 0.08, 9, GRAT, (tx0 + tx1) / 2, ty1 + 0.2, 0), ...rails(ring(tx1, tx0, -4.5, 4.5, ty1 + 0.24), 1.1, YEL, 2.5))
  truss.push(rod([-14, MD + 6.7, -4.5], [-10, ty0, -4.5], 0.22, YEL), rod([-14, MD + 6.7, 4.5], [-10, ty0, 4.5], 0.22, YEL))

  const crane: Prim[] = []
  const CXp = 9.5, CZp = 7
  crane.push(cyl(1.05, 5.5, YEL, CXp, RD + 2.75, CZp, 'y', 1.15, 24), cyl(1.4, 0.5, DARK, CXp, RD + 5.75, CZp, 'y', 1.4, 24),
    box(4.2, 1.2, 3, YEL, CXp, RD + 6.6, CZp), box(1.8, 2.2, 1.9, YEL, CXp + 1.5, RD + 8.3, CZp + 1.2), box(1.3, 1.1, 0.05, DARK, CXp + 1.5, RD + 8.7, CZp + 2.16),
    box(2, 1.8, 1.6, GREY, CXp - 1.2, RD + 8, CZp - 0.6), rod([CXp - 0.6, RD + 7.2, CZp - 1.3], [CXp + 0.2, RD + 11.5, CZp], 0.14, YEL), rod([CXp - 0.6, RD + 7.2, CZp + 1.3], [CXp + 0.2, RD + 11.5, CZp], 0.14, YEL))
  const boom: Prim[] = []
  const foot: V3 = [CXp - 1.6, RD + 7.6, CZp], tip: V3 = [-20, RD + 9.6, 0.5]
  const offs: [number, number][] = [[-0.6, -0.6], [-0.6, 0.6], [0.6, -0.6], [0.6, 0.6]]
  const tw = (t: number) => 1 - Math.abs(t - 0.45) * 1.3                                              // the boom is widest near its middle
  const pt = (t: number, o: [number, number]): V3 => { const p = lerp(foot, tip, t), w = 0.55 + 0.6 * tw(t); return [p[0], p[1] + o[0] * w, p[2] + o[1] * w] }
  for (const o of offs) boom.push(rod(pt(0, o), pt(1, o), 0.09, YEL, 6))
  const N = 18
  for (let k = 0; k < N; k++) for (const [a, b] of [[0, 1], [2, 3], [0, 2], [1, 3]] as const) boom.push(rod(pt(k / N, offs[k % 2 ? a : b]), pt((k + 1) / N, offs[k % 2 ? b : a]), 0.04, YEL, 5))
  boom.push(rod([CXp + 0.2, RD + 11.5, CZp], tip, 0.03, DARK, 4), rod(tip, [tip[0], RD + 5, tip[2]], 0.025, DARK, 4), box(0.6, 0.9, 0.4, ORANGE, tip[0], RD + 4.6, tip[2]))
  boom.push(rod([-19, ty1 + 0.2, -0.5], [-19, tip[1] - 0.8, 0.2], 0.12, YEL), rod([-19, ty1 + 0.2, 1.5], [-19, tip[1] - 0.8, 0.8], 0.12, YEL))   // boom rest on the truss deck

  const mast: Prim[] = []
  const mx = -12.5, mz = -5, my0 = MD + 6.7
  for (const [dx, dz] of [[-0.5, -0.5], [0.5, -0.5], [0, 0.5]] as const) mast.push(rod([mx + dx, my0, mz + dz], [mx + dx * 0.4, my0 + 9, mz + dz * 0.4], 0.07, YEL, 6))
  for (let k = 1; k < 9; k++) mast.push(rod([mx - 0.5 + 0.3 * k / 9, my0 + k, mz - 0.5 + 0.3 * k / 9], [mx + 0.5 - 0.3 * k / 9, my0 + k, mz - 0.5 + 0.3 * k / 9], 0.03, YEL, 4))
  mast.push(sph(0.25, RED, mx, my0 + 9.3, mz), rod([mx, my0 + 8, mz], [mx + 1.6, my0 + 8, mz], 0.03, DARK, 4), rod([mx, my0 + 6, mz], [mx, my0 + 6, mz + 1.6], 0.03, DARK, 4), cyl(0.12, 1.4, WHITE, mx, my0 + 10, mz))

  const safety: Prim[] = []
  for (const z of [-6, -3.5, 3.5, 6]) safety.push(box(0.8, 1.2, 0.8, WHITE, X1 + 0.6, MD + 0.7, z), cyl(0.38, 1.3, ORANGE, X1 + 0.6, MD + 1.6, z, 'z'))   // liferaft canisters
  safety.push(cyl(0.35, 0.2, ORANGE, X1 + 0.3, CD + 1.1, -9.8, 'z'), cyl(0.35, 0.2, ORANGE, -13.6, MD + 1.1, -10.2, 'z'))                      // lifebuoys

  // the academy's own items on this platform, at typical positions
  const ex: Prim[] = []
  for (const [x, z] of [[-4, Z0], [4, Z0], [12, -4], [-4, Z1], [4, Z1]] as const) for (const y of [CD, MD]) ex.push(box(0.6, 0.18, 0.25, EX, x, y + 2.6, z + (z > 0 ? -0.3 : 0.3)), box(0.5, 0.05, 0.2, { c: '#fff7d6', r: 0.2 }, x, y + 2.5, z + (z > 0 ? -0.3 : 0.3)))
  for (const [x, z] of [[-4, -10], [12, 10], [4, -10]] as const) ex.push(box(0.7, 0.5, 0.3, EX, x, RD + 3.4, z), rod([x, RD + 0.1, z], [x, RD + 3.2, z], 0.06, GREY, 6))   // roof floodlights on poles
  ex.push(box(0.5, 0.7, 0.25, { c: '#3b4046', tx: 'grp' }, CXp - 1.3, RD + 1.4, CZp - 1.2), box(0.5, 0.7, 0.25, { c: '#3b4046', tx: 'grp' }, 8.5, CD + 1.6, 4.3))   // LCS: crane, pig launcher area
  ex.push(box(0.45, 0.55, 0.25, { c: '#c4352c' }, SX + 2.6, RD + 1.3, -5.7), box(0.45, 0.55, 0.25, { c: '#c4352c' }, SX + 2.6, CD + 1.3, -5.7))  // ESD push buttons at the stair heads
  for (const [x, y, z] of [[-0.5, CD + 2.2, -9.7], [6.5, MD + 2.2, -9.7], [-0.5, MD + 2.2, 9.7]] as const) ex.push(box(0.6, 0.6, 0.25, EX, x, y, z))       // junction boxes on the girders
  for (const [x, z] of [[2, -2], [6, 2], [9, -6]] as const) ex.push(cyl(0.1, 0.25, WHITE, x, RD - 1.2, z))                            // gas detectors under the roof deck
  ex.push(rod([-3.8, CD + 2.9, -9.6], [11.8, CD + 2.9, -9.6], 0.12, { c: '#868e96', m: 0.6 }, 4))                                      // cable ladder along the girder

  const sea: Prim[] = [box(56, 0.06, 46, SEA, 0, 0, 0)]

  return [
    { node: 'sea', name: 'Sea surface (reference)', step: 0, off: [0, 0, 0], prims: sea, src: 'approx', desc: 'Mean sea level, shown so you can see which parts are in the splash zone and which are under water. Water depth here is taken as about 20 m, typical of shallow-water gas fields.' },
    { node: 'jacket', name: 'Steel jacket (four battered legs, X-braced)', step: 0, off: [0, -4, 0], prims: jacket, src: 'approx',
      desc: 'The substructure seen in the photo: four tubular legs that lean inward going up (batter) so the base is wider than the top, joined by horizontal frames and X-braces on every face. The splash zone (rust-stained in the photo) is where corrosion is worst; it gets extra wall thickness or sheathing. Underwater members follow typical practice: the photo cannot show them.' },
    { node: 'piles', name: 'Foundation piles', step: 1, off: [0, -14, 0], prims: piles, src: 'approx',
      desc: 'Not visible in the photo. Typical practice: after the jacket is set on the seabed, a steel pile is driven through each leg (or through sleeves at the base) 40 to 80 m into the seabed and grouted or welded at the top.' },
    { node: 'boatlanding', name: 'Boat landing and access ladder', step: 1, off: [9, 0, 0], prims: boat, src: 'approx',
      desc: 'Seen in the photo on the conductor side: fendered vertical members at sea level and a ladder up to the spider deck, used when crew arrive by boat.' },
    { node: 'risers', name: 'Risers and pipeline', step: 2, off: [0, 0, -10], prims: risers, src: 'approx',
      desc: 'Typical: the export riser (and a smaller utility line) clamped to the jacket, bending at the seabed into the pipeline. An ESD valve (orange here) sits on the riser at the top: one of the most safety-critical valves on the platform.' },
    { node: 'deck', name: 'Integrated deck: girders, columns, gratings, handrails', step: 3, off: [0, 8, 0], prims: deck, src: 'approx',
      desc: 'Seen in the photo: yellow plate girders and deck legs on top of the jacket legs, K-bracing on the faces, three levels (cellar deck, main deck, roof deck) with steel grating floors and handrails, and a spider deck walkway around the top of the jacket.' },
    { node: 'stair', name: 'Stair tower', step: 3, off: [-9, 4, 0], prims: stair, src: 'approx',
      desc: 'Seen in the photo on the left end: switch-back stairs from the spider deck up through every deck level. Escape routes like this must reach the lifeboat or liferaft stations from anywhere on the platform.' },
    { node: 'module', name: 'Clad utility and control module', step: 4, off: [-9, 13, 0], prims: mod, src: 'approx',
      desc: 'Seen in the photo: the yellow clad box with profiled sheeting, doors, louvres and the platform name board (the board here carries a made-up name). Typical contents: switchgear, the control and instrument room, batteries and HVAC, kept as a safe area by pressurisation and gas detection at the air intakes.' },
    { node: 'process', name: 'Process equipment and pipework', step: 4, off: [0, 12, 0], prims: proc, src: 'approx',
      desc: 'Seen in the photo as grey vessels, piping and blue vertical lines. Typical for a normally unmanned wellhead platform: a test separator, a knock-out drum, production and test headers, a pig launcher for the export line and a chemical injection skid. This is the Zone 1 / Zone 2 area for the electrical design.' },
    { node: 'roof', name: 'Roof deck: containers and satellite dish', step: 5, off: [0, 17, 0], prims: roof, src: 'approx',
      desc: 'Seen in the photo: red containers on the top deck (stores and temporary equipment) and a white satellite dish for the communications link to shore.' },
    { node: 'truss', name: 'Cantilevered truss deck', step: 5, off: [-12, 16, 0], prims: truss, src: 'approx',
      desc: 'Seen in the photo: a yellow lattice truss cantilevered out beyond the module, with a grating deck. Truss decks like this are used as laydown areas, a bridge landing or to carry the crane boom rest.' },
    { node: 'crane', name: 'Pedestal crane: pedestal, slew ring, cab and A-frame', step: 6, off: [9, 19, 0], prims: crane, src: 'approx',
      desc: 'Seen in the photo on the right-hand end. The crane lifts supplies from boats. Its hydraulic power unit, cab lighting and limit switches are electrical items in a hazardous area: typically Ex d or Ex e, with an LCS and an emergency stop at the pedestal.' },
    { node: 'boom', name: 'Lattice boom, hoist wire and boom rest', step: 7, off: [0, 25, 0], prims: boom, src: 'approx',
      desc: 'Seen in the photo as the long, thin member running up to the left: the lattice boom laid back on its boom rest when the crane is not working, with the pendant and hoist wires.' },
    { node: 'mast', name: 'Telecom and navigation mast', step: 6, off: [-5, 21, 0], prims: mast, src: 'approx',
      desc: 'Seen in the photo above the module: a light lattice mast with antennas and an aviation obstruction light on top.' },
    { node: 'conductors', name: 'Well conductors and christmas trees', step: 8, off: [0, 28, 0], prims: conductors, src: 'approx',
      desc: 'Seen in the photo: the cluster of vertical pipes inside the jacket on the right (ten here). Each 30-inch conductor carries one well, guided at every jacket level; a drilling rig drills through them after installation. On the cellar deck each well ends in a christmas tree: master valves, wing valve and swab cap, with actuators wired to the wellhead control panel.' },
    { node: 'safety', name: 'Liferafts and lifebuoys', step: 9, off: [10, 5, 0], prims: safety, src: 'approx',
      desc: 'Seen in the photo as orange items at the deck edge. Liferaft canisters on davits or ramps are placed at the muster points, reachable from the escape routes.' },
    { node: 'ex', name: 'Ex electrical: lighting, floodlights, JBs, LCS, ESD, detectors, cable ladder', step: 9, off: [0, 0, 11], prims: ex, src: 'approx',
      desc: 'Not visible at photo scale; placed where they typically go. Ex luminaires under every deck, floodlights on the roof, Ex e junction boxes on the girders, LCS at the crane and pig launcher, ESD buttons at the stair heads, gas detectors under the roof deck and the cable ladder that links them. Typical marking offshore: IIA/IIB T3 or T4, Gb; 316L or coated aluminium for the salt air.' },
  ]
}

export const EQUIPMENT: Product[] = [
  {
    key: 'eq_offshore', short: 'Offshore platform', seg: 'up',
    name: 'Offshore wellhead platform on a steel jacket',
    sum: 'Built from a real photo, not copied from it: the structure, members, levels, equipment and colours were read off a photograph of a North Sea gas platform and rebuilt as 17 parts you can assemble and take apart in the order a platform is built: jacket, piles, deck, modules, crane, then the wells. Sizes are estimated from the photo\'s proportions. Parts the photo cannot show (underwater members, piles, risers, internals) follow typical practice and say so.',
    ref: {
      photo: 'f_offshore',
      seen: [
        ['Four tubular legs with batter (wider at the waterline than at the deck)', 'أربع أرجل أنبوبية مائلة (أعرض عند سطح الماء منها عند السطح العلوي)'],
        ['X-bracing on the faces and horizontal frames, one just above the water', 'تقوية بشكل X على الواجهات وإطارات أفقية، أحدها فوق الماء مباشرة'],
        ['Rust-stained splash zone on legs and braces', 'منطقة الرذاذ ملطخة بالصدأ على الأرجل والدعامات'],
        ['A cluster of about ten vertical conductors inside the jacket on one side', 'مجموعة من نحو عشرة أنابيب آبار رأسية داخل القاعدة على جانب واحد'],
        ['Boat landing and a ladder up to the spider deck', 'مرسى قوارب وسلّم إلى ممر الخدمة'],
        ['Yellow plate girders and K-bracing; three deck levels with grating and handrails', 'روافد صفراء وتقوية K؛ ثلاثة مستويات بأرضيات شبكية ودرابزين'],
        ['A yellow clad module with ribbed sheeting, doors, louvres and a name board', 'وحدة صفراء مكسوة بألواح مضلعة وأبواب وفتحات تهوية ولوحة اسم'],
        ['A switch-back stair tower at the module end', 'برج سلالم متعرج عند طرف الوحدة'],
        ['A cantilevered lattice truss deck with grating', 'سطح شبكي بجملون معلّق'],
        ['A pedestal crane with its lattice boom laid back on a rest', 'رافعة على قاعدة وذراعها الشبكية مسنودة على مسند'],
        ['Red containers and a white satellite dish on the roof; blue vertical pipes; orange safety equipment', 'حاويات حمراء وطبق قمر صناعي أبيض على السطح؛ أنابيب زرقاء رأسية؛ معدات سلامة برتقالية'],
        ['A lattice mast with an obstruction light', 'سارية شبكية بضوء تحذير'],
      ],
    },
    build: offshore,
  },
]
export const EQUIP_KEYS = EQUIPMENT.map(e => e.key)

/* ---------- Arabic ---------- */
const P = (n: string, d: string): Tx => [n, d]
export const EQUIP_AR: Record<string, { short: string; name: string; sum: string; parts: Record<string, Tx> }> = {
  eq_offshore: {
    short: 'منصة بحرية', name: 'منصة آبار بحرية على قاعدة فولاذية (جاكيت)',
    sum: 'مبنية من صورة حقيقية لا منسوخة منها: قُرئ الهيكل والأعضاء والمستويات والمعدات والألوان من صورة منصة غاز في بحر الشمال، وأعيد بناؤها في 17 جزءًا تركّبها وتفككها بترتيب بناء المنصة: القاعدة، فالخوازيق، فالسطح، فالوحدات، فالرافعة، ثم الآبار. المقاسات مقدّرة من نسب الصورة. الأجزاء التي لا تظهر في الصورة (تحت الماء والخوازيق والصواعد والمكونات الداخلية) تتبع الممارسة المعتادة وتذكر ذلك.',
    parts: {
      sea: P('سطح البحر (مرجع)', 'متوسط مستوى سطح البحر، ليظهر ما في منطقة الرذاذ وما تحت الماء. العمق هنا نحو 20 م، وهو معتاد في حقول الغاز الضحلة.'),
      jacket: P('القاعدة الفولاذية (أربع أرجل مائلة بتقوية X)', 'البنية التي تظهر في الصورة: أربع أرجل أنبوبية تميل للداخل صعودًا فتكون القاعدة أعرض من القمة، تربطها إطارات أفقية ودعامات X على كل واجهة. منطقة الرذاذ (ملطخة بالصدأ في الصورة) هي الأشد تآكلًا، فتُزاد سماكتها أو تُغلّف. الأعضاء تحت الماء تتبع الممارسة المعتادة لأن الصورة لا تظهرها.'),
      piles: P('خوازيق الأساس', 'لا تظهر في الصورة. المعتاد: بعد إنزال القاعدة على القاع يُدق خازوق فولاذي عبر كل رجل (أو عبر أكمام في القاعدة) بعمق 40 إلى 80 م ثم يُحقن أو يُلحم من الأعلى.'),
      boatlanding: P('مرسى القوارب وسلّم الصعود', 'يظهر في الصورة على جانب أنابيب الآبار: أعضاء رأسية بمصدات عند سطح الماء وسلّم إلى ممر الخدمة، لوصول الطاقم بالقارب.'),
      risers: P('الصواعد وخط الأنابيب', 'المعتاد: صاعد التصدير (وخط خدمات أصغر) مثبت على القاعدة وينحني عند القاع إلى خط الأنابيب. صمام الإيقاف الطارئ (برتقالي هنا) على الصاعد في الأعلى، من أهم صمامات السلامة في المنصة.'),
      deck: P('السطح المتكامل: روافد وأعمدة وأرضيات شبكية ودرابزين', 'يظهر في الصورة: روافد وأعمدة صفراء فوق أرجل القاعدة، وتقوية K على الواجهات، وثلاثة مستويات (السطح السفلي والرئيسي والعلوي) بأرضيات شبكية ودرابزين، وممر خدمة حول قمة القاعدة.'),
      stair: P('برج السلالم', 'يظهر في الصورة عند الطرف الأيسر: سلالم متعرجة من ممر الخدمة إلى كل مستوى. يجب أن توصل طرق الهروب إلى محطات قوارب النجاة أو الأطواف من أي مكان.'),
      module: P('وحدة الخدمات والتحكم المكسوة', 'تظهر في الصورة: الصندوق الأصفر بألواح مضلعة وأبواب وفتحات تهوية ولوحة اسم المنصة (الاسم هنا مختلق). محتواها المعتاد: المفاتيح الكهربائية وغرفة التحكم والبطاريات والتكييف، وتبقى منطقة آمنة بالضغط الموجب وكشف الغاز عند مداخل الهواء.'),
      process: P('معدات المعالجة والأنابيب', 'تظهر في الصورة أوعية رمادية وأنابيب وخطوط زرقاء رأسية. المعتاد في منصة آبار غير مأهولة: فاصل اختبار، وأسطوانة فصل، ومجمّعات الإنتاج والاختبار، ومُطلق كاشط لخط التصدير، ووحدة حقن كيماويات. هذه منطقة 1 / منطقة 2 في التصميم الكهربائي.'),
      roof: P('السطح العلوي: حاويات وطبق قمر صناعي', 'يظهر في الصورة: حاويات حمراء (مخازن ومعدات مؤقتة) وطبق أبيض لاتصال الأقمار الصناعية بالبر.'),
      truss: P('سطح الجملون المعلّق', 'يظهر في الصورة: جملون شبكي أصفر بارز خارج الوحدة بأرضية شبكية. يُستخدم مثله منطقةً لوضع المعدات أو هبوطًا لجسر أو لحمل مسند ذراع الرافعة.'),
      crane: P('رافعة القاعدة: العمود وحلقة الدوران والكابينة والإطار A', 'تظهر في الصورة في الطرف الأيمن. ترفع الإمدادات من القوارب. وحدة الطاقة الهيدروليكية وإنارة الكابينة ومفاتيح الحد معدات كهربائية في منطقة خطرة: عادة Ex d أو Ex e، مع محطة تحكم محلية وإيقاف طارئ عند العمود.'),
      boom: P('الذراع الشبكية وسلك الرفع والمسند', 'تظهر في الصورة كالعضو الطويل النحيل الصاعد يسارًا: الذراع مسنودة على مسندها حين لا تعمل الرافعة، مع أسلاك التعليق والرفع.'),
      mast: P('سارية الاتصالات والملاحة', 'تظهر في الصورة فوق الوحدة: سارية شبكية خفيفة بهوائيات وضوء تحذير للطيران في قمتها.'),
      conductors: P('أنابيب الآبار وأشجار الميلاد', 'تظهر في الصورة: مجموعة الأنابيب الرأسية داخل القاعدة على اليمين (عشرة هنا). كل أنبوب 30 بوصة يحمل بئرًا، موجّه عند كل مستوى، وتحفر الحفارة عبره بعد التركيب. على السطح السفلي تنتهي كل بئر بشجرة ميلاد: صمامات رئيسية وصمام جانبي وغطاء، بمشغلات موصولة بلوحة التحكم برؤوس الآبار.'),
      safety: P('أطواف النجاة وعوامات الإنقاذ', 'تظهر في الصورة كقطع برتقالية عند حافة السطح. توضع حاويات الأطواف عند نقاط التجمع، وتصلها طرق الهروب.'),
      ex: P('المعدات الكهربائية Ex: إنارة وكشافات وصناديق توصيل ومحطات تحكم وإيقاف طارئ وكواشف ومجرى كابلات', 'لا تظهر بمقياس الصورة؛ وُضعت في مواقعها المعتادة. وحدات إنارة Ex تحت كل سطح، وكشافات على السطح العلوي، وصناديق Ex e على الروافد، ومحطات تحكم عند الرافعة والمُطلق، وأزرار إيقاف طارئ عند رؤوس السلالم، وكواشف غاز تحت السطح العلوي، وسلم الكابلات الذي يربطها. العلامة المعتادة في البحر: IIA/IIB T3 أو T4 وGb؛ فولاذ 316L أو ألمنيوم مطلي لهواء البحر المالح.'),
    },
  },
}
