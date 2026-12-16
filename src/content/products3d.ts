// 3D product content. Each product is a list of parts. A part has teaching metadata
// (name, description, assembly step, explode offset, whether the cutaway slices it)
// and geometry: either primitives (below) or a named node in a GLB exported from CAD.
// To swap in real CAD: export a GLB whose node names match each part's `node`, set
// `glb` on the product, and keep the metadata here. See README.md.

import { CT_VARIANTS, buildCT } from './cableSystems'

export type V3 = [number, number, number]
// tx: surface finish ('cast' | 'grp' | 'brushed') or engraved text ('txt:START'), drawn as a texture in the browser
export type Mat = { c: string; m?: number; r?: number; op?: number; tx?: string }
export type Prim =
  | { t: 'box'; s: V3; p: V3; mat: Mat; rz?: number; ry?: number; rr?: number } // rr: edge radius (moulded parts)
  | { t: 'cyl'; r: number; h: number; r2?: number; ax: 'x' | 'y' | 'z'; p: V3; mat: Mat; seg?: number }
  | { t: 'sph'; r: number; p: V3; mat: Mat }
  // a straight member from point a to point b (braces, pipes, rails, boom chords); p is its midpoint
  | { t: 'rod'; a: V3; b: V3; r: number; p: V3; mat: Mat; seg?: number; sq?: boolean }
export type Part = {
  node: string // stable id; also the GLB node name
  name: string
  desc: string
  step: number // assembly order, 0 first
  off: V3 // exploded offset
  shell?: boolean // sliced by the cutaway plane
  prims: Prim[]
  src?: 'cat' | 'approx' // size taken from a catalog, or estimated
  pn?: string // catalog number
  env?: boolean // forms the outside envelope that must equal the catalogue size
}
export type Material = 'grp' | 'ss'
export type BuildOpts = { variant: number; material: Material }
// What was read off a reference photograph to build a model: the photo (a key in photos.json) and the features seen
export type Ref = { photo: string; seen: [string, string][] }
export type Product = {
  key: string
  short: string
  name: string
  sum: string
  variants?: string[]
  materials?: boolean
  ref?: Ref
  seg?: 'up' | 'mid' | 'down' | 'util' // equipment models: where in the chain
  glb?: string // path under public/: models/x.glb, or models/x.glb.json (base64-wrapped GLB)
  build: (o: BuildOpts) => Part[]
}

/* ---------- primitive helpers ---------- */
const box = (w: number, h: number, d: number, mat: Mat, x = 0, y = 0, z = 0, rz?: number): Prim => ({ t: 'box', s: [w, h, d], p: [x, y, z], mat, rz })
const cyl = (r: number, h: number, mat: Mat, x = 0, y = 0, z = 0, ax: 'x' | 'y' | 'z' = 'z', r2?: number): Prim => ({ t: 'cyl', r, h, r2, ax, p: [x, y, z], mat })
const sph = (r: number, mat: Mat, x: number, y: number, z: number): Prim => ({ t: 'sph', r, p: [x, y, z], mat })
const shell = (w: number, h: number, d: number, t: number, m: Mat): Prim[] => [
  box(w, h, t, m, 0, 0, -d / 2 + t / 2), box(t, h, d, m, -w / 2 + t / 2, 0, 0), box(t, h, d, m, w / 2 - t / 2, 0, 0),
  box(w, t, d, m, 0, h / 2 - t / 2, 0), box(w, t, d, m, 0, -h / 2 + t / 2, 0)]
const frame = (w: number, h: number, t: number, dep: number, m: Mat, z = 0): Prim[] => [
  box(w, t, dep, m, 0, h / 2 - t / 2, z), box(w, t, dep, m, 0, -h / 2 + t / 2, z), box(t, h, dep, m, -w / 2 + t / 2, 0, z), box(t, h, dep, m, w / 2 - t / 2, 0, z)]
const shift = (ps: Prim[], dx: number): Prim[] => ps.map(p => ({ ...p, p: [p.p[0] + dx, p.p[1], p.p[2]] as V3 }))

const ENC = (m: Material): Mat => (m === 'ss' ? { c: '#c3c9ce', m: 0.75, r: 0.3, tx: 'brushed' } : { c: '#3b4046', r: 0.62, tx: 'grp' })
const NICKEL: Mat = { c: '#c4c8cb', m: 0.85, r: 0.28 }
// a cable gland as it looks: hex entry nut, body, hex compression nut and a domed cap seal (vertical, entering from below)
const gland = (x: number, y: number, z: number, s = 1, mat: Mat = BRASS): Prim[] => [
  cyl(0.27 * s, 0.1 * s, mat, x, y - 0.05 * s, z, 'y'), { t: 'cyl', r: 0.3 * s, h: 0.14 * s, ax: 'y', p: [x, y - 0.17 * s, z], mat, seg: 6 },
  cyl(0.22 * s, 0.18 * s, mat, x, y - 0.33 * s, z, 'y'), { t: 'cyl', r: 0.26 * s, h: 0.14 * s, ax: 'y', p: [x, y - 0.49 * s, z], mat, seg: 6 },
  cyl(0.14 * s, 0.14 * s, { c: '#202326', r: 0.8 }, x, y - 0.62 * s, z, 'y', 0.2 * s)]
// hex-head bolt seen from the front (axis z)
const hexBolt = (x: number, y: number, z: number, r = 0.1, mat: Mat = { c: '#b9bec2', m: 0.9, r: 0.25 }): Prim[] => [{ t: 'cyl', r, h: r * 1.2, ax: 'z', p: [x, y, z], mat, seg: 6 }, cyl(r * 1.25, r * 0.25, mat, x, y, z - r * 0.65)]
const plate = (text: string, w: number, h: number, x: number, y: number, z: number, c = '#e6e9ec'): Prim => ({ t: 'box', s: [w, h, 0.025], p: [x, y, z], mat: { c, m: 0.4, r: 0.4, tx: 'txt:' + text } })
const LEG: Record<Op, string> = { start: 'START', stop: 'STOP', estop: 'EMERGENCY STOP', amm: 'MOTOR CURRENT', lampG: 'RUNNING', lampR: 'TRIPPED', lamp: 'POWER ON', hoa: 'HAND  OFF  AUTO', lr: 'LOCAL  REMOTE', key: 'LOCK-OFF' }
const COPPER: Mat = { c: '#c8763a', m: 0.8, r: 0.35 }
const BRASS: Mat = { c: '#c9a64a', m: 0.8, r: 0.3 }
const PE: Mat = { c: '#3aa04a', r: 0.5 }
const STEEL: Mat = { c: '#9aa1a7', m: 0.7 }
const BLACK: Mat = { c: '#1b1b1b' }
const WHITE: Mat = { c: '#e8e8e2' }
const AL: Mat = { c: '#aeb5bb', m: 0.55, r: 0.5, tx: 'cast' }

/* ---------- operators (pushbuttons, switches, meters) ---------- */
type Op = 'start' | 'stop' | 'estop' | 'amm' | 'lampG' | 'lampR' | 'lamp' | 'hoa' | 'lr' | 'key'
function operator(type: Op, x: number, y: number, z: number): Prim[] {
  const o: Prim[] = type === 'amm' ? [] : [cyl(0.36, 0.08, BLACK, x, y, z + 0.04)]
  if (type === 'start') o.push(cyl(0.25, 0.14, { c: '#2fa84f' }, x, y, z + 0.15))
  if (type === 'stop') o.push(cyl(0.25, 0.14, { c: '#d4202a' }, x, y, z + 0.15))
  if (type === 'estop') o.push(cyl(0.46, 0.06, { c: '#f2c200' }, x, y, z + 0.08), cyl(0.36, 0.2, { c: '#d0141e' }, x, y, z + 0.24, 'z', 0.24))
  if (type === 'amm') o.push(box(0.95, 0.75, 0.12, BLACK, x, y, z + 0.06), box(0.8, 0.6, 0.04, { c: '#f4f2ea' }, x, y, z + 0.13), box(0.03, 0.36, 0.02, { c: '#cc0000' }, x, y - 0.02, z + 0.16, -0.5))
  if (type === 'lampG' || type === 'lampR' || type === 'lamp') o.push(sph(0.22, { c: type === 'lampR' ? '#ff4b3a' : type === 'lampG' ? '#59e07a' : '#ffb21a', r: 0.25 }, x, y, z + 0.12))
  if (type === 'hoa' || type === 'lr') o.push(cyl(0.27, 0.1, { c: '#222' }, x, y, z + 0.12), box(0.1, 0.42, 0.14, { c: '#222' }, x, y, z + 0.2, 0.5))
  if (type === 'key') o.push(cyl(0.25, 0.12, { c: '#9aa1a7', m: 0.8, r: 0.3 }, x, y, z + 0.12), box(0.07, 0.24, 0.05, BRASS, x, y, z + 0.22))
  return o
}
const OPN: Record<Op, string> = { start: 'Start pushbutton', stop: 'Stop pushbutton', estop: 'Emergency stop, latching mushroom', amm: 'Ammeter (CT-fed, motor-start overscale)', lampG: 'Running lamp (LED, green)', lampR: 'Tripped lamp (LED, red)', lamp: 'Indicator lamp (LED)', hoa: 'Hand-Off-Auto selector switch', lr: 'Local / Remote selector switch', key: 'Key-operated lock-off switch' }
const OPD: Record<Op, string> = {
  start: 'Ex d sealed operator with an NO contact. It energises the motor contactor coil via the MCC.',
  stop: 'Ex d operator with an NC contact wired in series with the contactor hold-in circuit.',
  estop: 'Latching mushroom head with twist or key release, per ISO 13850 and IEC 60947-5-5. NC contacts are positively driven.',
  amm: 'Moving-iron meter fed from the MCC current transformer. Scale from 0 to rated current with about a 6x start overscale, and a red line at full-load current.',
  lampG: 'Ex d or Ex e LED indicator. Lamps add heat, so they count in the temperature-class calculation.',
  lampR: 'LED trip indication from the motor protection relay.',
  lamp: 'LED indicator. Low wattage keeps the T-class at T6 or T5.',
  hoa: 'Three-position cam switch. Hand runs locally, Auto hands control to the DCS or PLC.',
  lr: 'Chooses who may start the motor: this station, or the control room.',
  key: 'Key-trapped switch for maintenance lock-off, often combined with a padlockable stop.',
}
const STATION_VARIANTS: [string, Op[]][] = [
  ['Start / Stop', ['start', 'stop']],
  ['Start / Stop with ammeter', ['amm', 'start', 'stop']],
  ['Emergency stop, lockable', ['estop']],
  ['Hand-Off-Auto with lamps', ['lampG', 'hoa', 'lampR']],
  ['Local / Remote with Start / Stop', ['lr', 'start', 'stop']],
  ['Key lock-off, Stop and lamp', ['key', 'stop', 'lamp']],
]

/* ---------- products ---------- */
export const PRODUCTS: Product[] = [
  {
    key: 'st', short: 'Control station / LCS', name: 'Ex de control station / LCS', materials: true,
    variants: STATION_VARIANTS.map(v => v[0]),
    sum: 'GRP or 316L enclosure in Ex e (increased safety). Each operator is a small Ex d (flameproof) module, so the combination is marked Ex db eb. This is the most common local control station (LCS) next to motors, pumps and fans in Zone 1 and Zone 2.',
    build({ variant, material }) {
      const ops = STATION_VARIANTS[variant]?.[1] ?? STATION_VARIANTS[0][1]
      const n = ops.length, w = 2.4, h = Math.max(2.4, n * 0.95 + 0.9), d = 1.5, fz = d / 2
      const opY = (i: number) => h / 2 - 0.75 - i * 0.95
      const P: Part[] = [
        { node: 'body', name: 'Enclosure body (Ex eb)', step: 0, off: [0, 0, 0], shell: true, prims: shell(w, h, d, 0.1, ENC(material)),
          desc: material === 'ss' ? 'Electropolished 316L stainless steel for offshore and coastal sites. IP66 seal, internal and external earth studs.' : 'UV-stabilised, anti-static GRP (surface resistance limits per IEC 60079-0). It does not corrode in salty, humid Gulf air. Rated IP66.' },
        { node: 'brackets', name: 'Mounting brackets', step: 0, off: [0, 0, -1.3], desc: 'Stainless feet for wall, pipe stand or canopy mounting. In desert sites a sunshade keeps solar gain inside the ambient rating.',
          prims: [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => box(0.3, 0.6, 0.12, STEEL, sx * (w / 2 - 0.3), sy * (h / 2 - 0.2), -fz - 0.06)) },
        { node: 'terminals', name: 'DIN rail with Ex e terminals', step: 1, off: [-2.8, 0, 1.1], desc: 'Certified Ex e terminals, typically 2.5 to 6 mm². The certificate caps how many terminals fit and how much current flows, because both create heat. Green and yellow means earth.',
          prims: [box(1.9, 0.1, 0.06, { c: '#b9bec3', m: 0.8 }, 0, -h / 2 + 0.55, -fz + 0.14), ...Array.from({ length: 8 }, (_, i) => box(0.16, 0.5, 0.4, { c: i === 7 ? '#3aa04a' : '#5d8fd6' }, -0.75 + i * 0.21, -h / 2 + 0.55, -fz + 0.38))] },
        { node: 'earth', name: 'Internal earth stud (PE)', step: 1, off: [2.2, -0.6, 0.4], desc: 'M6 or M8 brass stud bonded to the external earth boss. It earths the cable armour and any metal parts.',
          prims: [cyl(0.08, 0.4, BRASS, w / 2 - 0.3, -h / 2 + 0.5, -fz + 0.25), cyl(0.15, 0.06, BRASS, w / 2 - 0.3, -h / 2 + 0.5, -fz + 0.12)] },
        { node: 'contacts', name: 'Ex d contact blocks', step: 2, off: [2.8, 0, 1.3], desc: 'Encapsulated contact elements behind each operator, rated AC-15 / DC-13. Their certified Ex d housing lets them sit inside an Ex e box.',
          prims: ops.flatMap((o, i) => (o === 'amm' ? [] : [box(0.5, 0.42, 0.45, WHITE, 0, opY(i), fz - 0.38)])) },
        { node: 'glands', name: 'Cable glands and breather', step: 2, off: [0, -1.6, 0], desc: 'Ex e certified glands sized to the cable outer and armour diameter, usually M20 or M25 brass or nickel-plated. A breather or drain stops condensate building up.',
          prims: [...[-0.7, 0, 0.7].flatMap(x => gland(x, -h / 2, 0, 0.85)), cyl(0.12, 0.25, { c: '#9aa1a7', m: 0.8 }, w / 2 - 0.35, -h / 2 - 0.12, 0.3, 'y'), cyl(0.15, 0.12, { c: '#9aa1a7', m: 0.8 }, w / 2 - 0.35, -h / 2 - 0.28, 0.3, 'y', 0.1)] },
        { node: 'gasket', name: 'Lid gasket', step: 3, off: [0, 0, 1.5], shell: true, desc: 'Silicone or neoprene seal that gives IP66 and keeps out the dust and water that would spoil Ex e clearances.', prims: frame(w - 0.04, h - 0.04, 0.08, 0.04, { c: '#d06a20' }, fz + 0.02) },
        { node: 'lid', name: 'Lid with captive screws', step: 4, off: [0, 0, 2.9], shell: true, desc: 'Same material as the body. It carries the operators and a tag plate, engraved in English and often Arabic.', prims: [box(w, h, 0.12, ENC(material), 0, 0, fz + 0.1),
          ...[[-1, 1], [1, 1], [-1, -1], [1, -1]].flatMap(([sx, sy]) => [cyl(0.11, 0.06, NICKEL, sx * (w / 2 - 0.2), sy * (h / 2 - 0.2), fz + 0.19), box(0.16, 0.025, 0.02, { c: '#5b6166' }, sx * (w / 2 - 0.2), sy * (h / 2 - 0.2), fz + 0.225)]),
          ...ops.map((o, i) => plate(LEG[o], 1.3, 0.2, 0, opY(i) - (o === 'amm' ? 0.5 : 0.47), fz + 0.17, '#f2f2ee'))] },
        ...ops.map((o, i): Part => ({ node: `op_${i}_${o}`, name: OPN[o], desc: OPD[o], step: 5, off: [0, 0, 4.3], prims: operator(o, 0, opY(i), fz + 0.16) })),
        { node: 'tag', name: 'Tag plate and Ex marking', step: 5, off: [0, 0.9, 3.4], desc: '316L plate with the tag number, the function, and the marking Ex db eb IIC T6 Gb, Ta −20 °C to +55 °C, IP66, IECEx / ATEX certificate numbers.', prims: [plate('LCS-101 | Ex db eb IIC T6 Gb', 1.5, 0.3, 0, h / 2 - 0.22, fz + 0.18)] },
      ]
      return P
    },
  },
  {
    key: 'exd', short: 'Ex d station', name: 'Ex d flameproof control station', glb: 'models/exd-station.glb.json',
    sum: 'A cast, copper-free aluminium (or cast stainless) housing that can contain an internal explosion. Hot gases cool as they escape through machined flamepaths. Choose this for harsh duty, IIC gas groups, or when the client prefers Ex d. This model loads from a GLB file, the same way your CAD exports will.',
    build() {
      const w = 2.6, h = 3, d = 1.6, fz = d / 2
      return [
        { node: 'body', name: 'Cast body (Ex db)', step: 0, off: [0, 0, 0], shell: true, desc: 'Thick-walled copper-free aluminium alloy, epoxy coated. Every design passes the overpressure type test in IEC 60079-1, and production units get a routine pressure test unless the design is exempt.', prims: [...shell(w, h, d, 0.24, AL), ...frame(w + 0.3, h + 0.3, 0.2, 0.18, AL, fz - 0.09),
          ...[-1, 1].flatMap(sx => Array.from({ length: 6 }, (_, i) => box(0.12, 0.08, d - 0.3, AL, sx * (w / 2 + 0.06), -h / 2 + 0.45 + i * 0.42, -0.1))),
          ...[-1, 1].flatMap(sx => [box(0.3, 0.5, 0.3, AL, sx * (w / 2 + 0.12), h / 2 - 0.3, -fz + 0.25), box(0.3, 0.5, 0.3, AL, sx * (w / 2 + 0.12), -h / 2 + 0.3, -fz + 0.25)])] },
        { node: 'chassis', name: 'Internal chassis', step: 1, off: [0, 0, 1.4], desc: 'Contact blocks and ordinary terminals on a removable plate. Inside an Ex d box, the internal parts do not need their own Ex certificate.',
          prims: [box(1.9, 2.2, 0.06, { c: '#d9dcdf', m: 0.5 }, 0, 0, -fz + 0.28), box(0.55, 0.45, 0.4, WHITE, -0.45, 0.5, -fz + 0.5), box(0.55, 0.45, 0.4, WHITE, 0.45, 0.5, -fz + 0.5), ...Array.from({ length: 6 }, (_, i) => box(0.18, 0.45, 0.35, { c: '#7a7f85' }, -0.6 + i * 0.24, -0.7, -fz + 0.48))] },
        { node: 'flamepath', name: 'Flamepath (machined joint)', step: 2, off: [0, 0, 2.1], desc: 'A precision-machined flange gap. Its maximum gap and minimum width come from IEC 60079-1 for the gas group and volume. Never paint it, fit an unlisted gasket, or let it corrode. Use non-setting grease only.', prims: frame(w + 0.3, h + 0.3, 0.2, 0.02, { c: '#ff6a13', m: 0.3, r: 0.4 }, fz + 0.01) },
        { node: 'glands', name: 'Ex d barrier glands', step: 2, off: [0, -1.7, 0], desc: 'Threaded entries (M20, M25 or NPT) with compound-filled barrier glands, chosen per IEC 60079-14. The thread engagement is itself a flamepath.', prims: [-0.6, 0.6].flatMap(x => [...gland(x, -h / 2, 0, 1), cyl(0.2, 0.25, { c: '#4a4f54' }, x, -h / 2 - 0.85, 0, 'y')]) },
        { node: 'plug', name: 'Ex d stopping plug', step: 2, off: [1.6, 0, 0], desc: 'A certified blanking plug for each unused entry. A plastic transit cap would void the certification.', prims: [cyl(0.2, 0.3, { c: '#8a9096', m: 0.8 }, w / 2 + 0.12, -0.6, 0, 'x')] },
        { node: 'earthlug', name: 'External earth lug', step: 2, off: [-1.4, 0, 0], desc: 'A bonding point for the plant earth grid, sized for 4 to 16 mm² conductors.', prims: [box(0.2, 0.36, 0.2, BRASS, -w / 2 - 0.1, -0.9, 0)] },
        { node: 'cover', name: 'Flameproof cover', step: 3, off: [0, 0, 3.2], shell: true, desc: 'A heavy cast cover. It is the other half of the flamepath. A window, where fitted, is toughened glass that is certified and cemented in place.', prims: [box(w + 0.3, h + 0.3, 0.28, AL, 0, 0, fz + 0.16), box(w - 0.2, 0.08, 0.05, AL, 0, h / 2 - 0.1, fz + 0.32), box(w - 0.2, 0.08, 0.05, AL, 0, -h / 2 + 0.1, fz + 0.32), plate('EXd STATION | Ex db IIC T6 Gb', 1.6, 0.32, 0, -0.75, fz + 0.31), plate('DO NOT OPEN WHEN | AN EXPLOSIVE ATMOSPHERE IS PRESENT', 1.9, 0.3, 0, -1.15, fz + 0.31, '#f2c200')] },
        { node: 'bolts', name: 'Cover bolts (stainless A4-70)', step: 4, off: [0, 0, 4.3], desc: 'Every bolt must be present and torqued. A missing bolt makes the gap too wide and voids the protection.', prims: [[-1, 1.2], [0, 1.2], [1, 1.2], [-1, -1.2], [0, -1.2], [1, -1.2], [-1.25, 0], [1.25, 0]].flatMap(([x, y]) => hexBolt(x, y, fz + 0.37)) },
        { node: 'spindles', name: 'Operator spindles', step: 4, off: [0, 0, 3.8], desc: 'Rotating shafts pass through long cylindrical flamepaths, so the operator works without opening the box.', prims: [cyl(0.07, 0.6, { c: '#9aa1a7', m: 0.9 }, -0.45, 0.5, fz + 0.1), cyl(0.07, 0.6, { c: '#9aa1a7', m: 0.9 }, 0.45, 0.5, fz + 0.1)] },
        { node: 'op_stop', name: 'Stop, padlockable', step: 5, off: [0, 0, 5.2], desc: 'A red mushroom head with a padlock shroud, for lockout-tagout during maintenance.', prims: shift(operator('estop', 0, 0.5, fz + 0.3), -0.45) },
        { node: 'op_start', name: 'Start pushbutton', step: 5, off: [0, 0, 5.2], desc: 'A green flush button with a guard ring that stops accidental starts.', prims: shift(operator('start', 0, 0.5, fz + 0.3), 0.45) },
      ]
    },
  },
  {
    key: 'db', short: 'Ex de DB', name: 'Ex de distribution board', materials: true,
    sum: 'An Ex e enclosure that carries Ex d breaker modules (MCB / RCBO) and an Ex d incomer. It is lighter and easier to extend than an all-Ex d board. Typical uses are lighting, small power, heat tracing and socket outlets in Zone 1 and Zone 2.',
    build({ material }) {
      const w = 4.6, h = 4.2, d = 1.8, fz = d / 2, MOD: Mat = { c: '#a9b0b6', m: 0.6, r: 0.4 }
      return [
        { node: 'body', name: 'Enclosure (Ex eb)', step: 0, off: [0, 0, 0], shell: true, desc: 'GRP or 316L, IP66. Size it for heat dissipation, because the total watts lost inside fix the temperature class.', prims: shell(w, h, d, 0.1, ENC(material)) },
        { node: 'plate', name: 'Mounting plate', step: 0, off: [0, 0, -1.2], desc: 'A galvanised or stainless back plate with DIN rails.', prims: [box(w - 0.4, h - 0.4, 0.06, { c: '#cfd3d6', m: 0.4 }, 0, 0, -fz + 0.14)] },
        { node: 'busbar', name: 'Busbar system (L1, L2, L3, N)', step: 1, off: [0, 1.4, 0.8], desc: 'Tinned copper in an Ex e busbar chamber. Its current rating and short-circuit withstand must match the incoming fault level from the study.',
          prims: ['#8a5a2b', '#222', '#777', '#4a6fb5'].flatMap((c, i) => [box(3.1, 0.1, 0.08, COPPER, 0.45, 1.65 - i * 0.16, -fz + 0.32), box(0.12, 0.1, 0.1, { c }, -1.15, 1.65 - i * 0.16, -fz + 0.32)]) },
        { node: 'incomer', name: 'Ex d incomer isolator / MCCB', step: 2, off: [-1.8, 0, 1.6], desc: 'A flameproof module with an external rotary handle, often door-interlocked. Typical ratings are 63 to 250 A, 4-pole.', prims: [box(1, 1.3, 0.75, MOD, -1.6, 0.75, -fz + 0.55), box(0.25, 0.25, 0.2, { c: '#222' }, -1.6, 1, -fz + 0.98)] },
        { node: 'glands', name: 'Cable glands', step: 2, off: [0, -1.6, 0], desc: 'Ex e glands, top or bottom entry as the datasheet says. For SWA cable they must earth the armour.', prims: Array.from({ length: 6 }, (_, i) => -1.8 + i * 0.72).flatMap(x => gland(x, -h / 2, 0, 0.8)) },
        { node: 'modules', name: 'Ex d MCB / RCBO modules', step: 3, off: [0, 0, 2.2], desc: 'Each breaker sits in its own small flameproof housing. Outgoing ways are typically 6 to 32 A, C curve. Socket circuits get 30 mA RCD protection; heat trace gets 30 to 300 mA. Allow about 20% spare ways.',
          prims: [0, 1].flatMap(r => Array.from({ length: 6 }, (_, i) => { const x = -0.65 + i * 0.5, y = 0.65 - r * 1.15; return [box(0.44, 0.85, 0.6, MOD, x, y, -fz + 0.5), box(0.12, 0.2, 0.12, { c: r ? '#2f6fd1' : '#222' }, x, y, -fz + 0.84)] }).flat()) },
        { node: 'neutral', name: 'Neutral and PE bars, Ex e outgoing terminals', step: 3, off: [0, -0.9, 1.3], desc: 'Ex e terminals for each outgoing circuit, plus the neutral and earth bars. Their number and size come from the certificate.',
          prims: [box(1.6, 0.12, 0.12, COPPER, -1, -1.15, -fz + 0.3), box(1.6, 0.12, 0.12, PE, 0.9, -1.15, -fz + 0.3), ...Array.from({ length: 14 }, (_, i) => box(0.18, 0.45, 0.4, { c: i > 11 ? '#3aa04a' : '#5d8fd6' }, -1.5 + i * 0.23, -1.62, -fz + 0.36))] },
        { node: 'gasket', name: 'Door gasket', step: 4, off: [0, 0, 1.4], shell: true, desc: 'A continuous seal that keeps IP66.', prims: frame(w - 0.04, h - 0.04, 0.08, 0.04, { c: '#d06a20' }, fz + 0.02) },
        { node: 'door', name: 'Door with isolator handle', step: 5, off: [0, 0, 3.6], shell: true, desc: 'A hinged door that carries the tag plate, the circuit chart pocket, and the padlockable isolator handle.',
          prims: [box(w, h, 0.12, ENC(material), 0, 0, fz + 0.08), cyl(0.3, 0.12, { c: '#d4202a' }, -1.6, 1, fz + 0.2), box(0.12, 0.5, 0.1, { c: '#f2c200' }, -1.6, 1, fz + 0.28), box(0.12, 0.7, 0.12, { c: '#222' }, w / 2 - 0.3, 0, fz + 0.2),
            ...[1.3, -1.3].map(y => cyl(0.09, 0.6, { c: '#9aa1a7', m: 0.8, r: 0.3 }, -w / 2 - 0.05, y, fz + 0.1, 'y')),
            ...[1.2, -1.2].map(y => cyl(0.14, 0.1, { c: '#202326' }, w / 2 - 0.3, y, fz + 0.2)),
            plate('DB-201  LIGHTING & SMALL POWER | Ex db eb IIC T4 Gb  IP66', 2.6, 0.36, 0.4, h / 2 - 0.4, fz + 0.16),
            plate('CIRCUIT CHART', 1.3, 0.9, 0.6, -0.7, fz + 0.16, '#f4f2ea')] },
      ]
    },
  },
  {
    key: 'sg', short: 'LV switchgear', name: 'LV switchgear / MCC lineup',
    sum: 'Main LV switchboard and motor control centre (IEC 61439-1/-2) in a safe-area substation or a pressurised E-house. It is not Ex equipment. It feeds the Ex DBs and the motors whose LCSs sit out in the plant.',
    build() {
      const W = 6.4, h = 4.4, d = 2.2, fz = d / 2, cw = 1.6, gm: Mat = { c: '#cbd0cc', m: 0.35, r: 0.5 }
      const acb = (x: number) => [box(1.2, 1.1, 1.3, { c: '#2b2f33' }, x, 0.6, 0), box(1.1, 0.9, 0.06, { c: '#3a3f45' }, x, 0.6, 0.66), box(0.4, 0.12, 0.06, { c: '#ff6a13' }, x, 0.85, 0.7), box(0.3, 0.3, 0.06, { c: '#d4202a' }, x - 0.3, 0.45, 0.7), box(0.3, 0.3, 0.06, { c: '#2fa84f' }, x + 0.3, 0.45, 0.7)]
      const mx = -W / 2 + cw * 2.5, fx = -W / 2 + cw * 3.5
      return [
        { node: 'base', name: 'Base frame', step: 0, off: [0, -1, 0], desc: 'A steel channel plinth, bolted over a cable trench and levelled so the doors align.', prims: [box(W, 0.25, d, { c: '#3b4046' }, 0, -h / 2 - 0.12, 0)] },
        { node: 'frames', name: 'Cabinet frames and segregation', step: 1, off: [0, 0, 0], shell: true, desc: 'Design-verified enclosure, IP42 to IP54 indoors. Internal partitions give Form 3b or 4b separation, so one feeder can be worked on while the others stay live.', prims: [...shell(W, h, d, 0.08, gm), ...[1, 2, 3].map(i => box(0.06, h - 0.1, d - 0.1, gm, -W / 2 + i * cw, 0, 0))] },
        { node: 'mainbus', name: 'Main horizontal busbar', step: 2, off: [0, 2.4, 0], desc: 'Tinned copper rated from about 630 to 6300 A, with short-circuit withstand (Icw) such as 50 to 100 kA for 1 s. Derate for 40 to 50 °C rooms on desert sites.', prims: [0, 1, 2, 3].map(i => box(W - 0.3, 0.1, 0.22, COPPER, 0, 1.75 - i * 0.2, -fz + 0.4)) },
        { node: 'droppers', name: 'Vertical distribution bars', step: 2, off: [0, 0, -1.6], desc: 'Droppers that feed each plug-in or withdrawable unit in the MCC and feeder sections.', prims: [2, 3].flatMap(s => [0, 1, 2].map(i => box(0.08, 3, 0.08, COPPER, -W / 2 + s * cw + cw - 0.35 + i * 0.12, -0.3, -fz + 0.3))) },
        { node: 'acb_in', name: 'Incomer ACB (withdrawable)', step: 3, off: [0, 0, 3.6], desc: 'An air circuit breaker with an electronic trip unit (LSIG) on its racking chassis, with Service, Test and Isolated positions.', prims: acb(-W / 2 + cw / 2) },
        { node: 'acb_bc', name: 'Bus-coupler ACB', step: 3, off: [0, 0, 3.6], desc: 'Joins two bus sections so the board survives a transformer outage. It is interlocked against paralleling the transformers.', prims: acb(-W / 2 + cw * 1.5) },
        { node: 'mcc', name: 'Withdrawable MCC drawers', step: 3, off: [0, 0, 3.2], desc: "DOL, star-delta, soft-starter or VFD units with motor protection relays. Each drawer controls one motor in the field, wired to that motor's LCS.",
          prims: [0, 1, 2, 3, 4].flatMap(i => { const y = 1.25 - i * 0.72; return [box(1.4, 0.62, 1.5, { c: '#dfe2e0', m: 0.3 }, mx, y, 0.1), box(0.18, 0.18, 0.06, { c: i % 2 ? '#2fa84f' : '#d4202a' }, mx - 0.45, y, 0.88), box(0.5, 0.3, 0.05, { c: '#1d2125' }, mx + 0.25, y, 0.88)] }) },
        { node: 'feeders', name: 'Outgoing MCCB feeders', step: 3, off: [0, 0, 3.2], desc: 'Molded-case breakers that feed the Ex DBs, heat tracing panels and UPSs.', prims: [0, 1, 2].flatMap(i => { const y = 1.1 - i * 1.1; return [box(1.1, 0.9, 0.9, { c: '#2b2f33' }, fx, y, 0), box(0.3, 0.2, 0.06, { c: '#d4202a' }, fx, y, 0.47)] }) },
        { node: 'glandplates', name: 'Gland plates', step: 4, off: [0, -1.6, 0], desc: 'Removable bottom plates. Use non-magnetic plates (aluminium or stainless) for single-core cables to stop eddy-current heating.', prims: [box(W - 0.2, 0.06, d - 0.2, { c: '#9aa1a7', m: 0.6 }, 0, -h / 2 + 0.1, 0)] },
        { node: 'roof', name: 'Roof and arc-venting flaps', step: 5, off: [0, 3.4, 0], desc: 'Pressure-relief flaps for internal arc classification (IEC TR 61641). They direct arc gases away from the operator.', prims: [box(W, 0.08, d, { c: '#b8bdb9', m: 0.35 }, 0, h / 2 + 0.04, 0), box(1.2, 0.05, 0.8, { c: '#888', m: 0.4 }, -2, h / 2 + 0.11, 0), box(1.2, 0.05, 0.8, { c: '#888', m: 0.4 }, 1.2, h / 2 + 0.11, 0)] },
        { node: 'doors', name: 'Doors and covers', step: 6, off: [0, 0, 5], shell: true, desc: 'Hinged doors with interlocks. Meters, relays and lamps show through cut-outs.', prims: [0, 1, 2, 3].flatMap(i => { const x = -W / 2 + cw / 2 + i * cw; return [box(cw - 0.04, h - 0.1, 0.06, { ...gm, op: 0.92 }, x, 0, fz + 0.04), box(0.06, 0.4, 0.08, { c: '#222' }, x + cw / 2 - 0.2, 0, fz + 0.1), plate(['INCOMER', 'BUS COUPLER', 'MCC', 'FEEDERS'][i], cw * 0.6, 0.18, x, h / 2 - 0.3, fz + 0.09, '#f4f2ea'), ...Array.from({ length: 5 }, (_, k) => box(cw * 0.55, 0.035, 0.03, { c: '#5a5f63' }, x, -h / 2 + 0.35 + k * 0.09, fz + 0.08))] }) },
      ]
    },
  },
  {
    key: 'ct', short: 'Cable tray', name: 'Cable ladder and tray systems',
    sum: 'Fourteen assemblies modelled from the Eaton B-Line catalogs (cable tray, fibreglass, strut systems), the Legrand Swifts ladder guide, the ABB T&B cable management catalogue (made in Dammam among others) and the Metsec trunking catalogue: real catalog numbers, rail profiles, splice plates, clamps, cleats, trunking and supports. Tray itself is not Ex-certified, but IEC 60079-14 installation rules still apply: mechanical protection, segregation, earthing and bonding. Lengths are shortened for display. Each part says whether its size comes from the catalog or is estimated.',
    variants: CT_VARIANTS,
    build: ({ variant }) => buildCT(variant),
  },
]

/* ---------- geometry helpers used by the lab and the GLB export ---------- */
export function primBounds(p: Prim): [V3, V3] {
  if (p.t === 'rod') return [[Math.min(p.a[0], p.b[0]) - p.r, Math.min(p.a[1], p.b[1]) - p.r, Math.min(p.a[2], p.b[2]) - p.r], [Math.max(p.a[0], p.b[0]) + p.r, Math.max(p.a[1], p.b[1]) + p.r, Math.max(p.a[2], p.b[2]) + p.r]]
  const e: V3 = p.t === 'box' ? [p.s[0] / 2, p.s[1] / 2, p.s[2] / 2] : p.t === 'sph' ? [p.r, p.r, p.r]
    : (() => { const r = Math.max(p.r, p.r2 ?? 0), hh = p.h / 2; return (p.ax === 'x' ? [hh, r, r] : p.ax === 'y' ? [r, hh, r] : [r, r, hh]) as V3 })()
  return [[p.p[0] - e[0], p.p[1] - e[1], p.p[2] - e[2]], [p.p[0] + e[0], p.p[1] + e[1], p.p[2] + e[2]]]
}
export function partsBounds(parts: Part[], t = 0): [V3, V3] {
  const lo: V3 = [Infinity, Infinity, Infinity], hi: V3 = [-Infinity, -Infinity, -Infinity]
  for (const part of parts) for (const pr of part.prims) {
    const [a, b] = primBounds(pr)
    for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], a[k] + part.off[k] * t); hi[k] = Math.max(hi[k], b[k] + part.off[k] * t) }
  }
  return [lo, hi]
}
export function labelAnchor(part: Part): V3 {
  const [lo, hi] = partsBounds([{ ...part, off: [0, 0, 0] }])
  return [(lo[0] + hi[0]) / 2, hi[1] + 0.12, (lo[2] + hi[2]) / 2]
}
