// 3D from the catalogue photo, for products whose catalogue has no dimension table we can use.
// The private design file (public/eaton/design.json, never committed) says per product which shape the
// photo shows and its proportions in mm; this file only holds generic shapes. Every part is 'approx':
// the window says the sizes are proportions read off the photo, to confirm on the dimension drawing.
import type { Mat, Part, Prim } from './products3d'
import { distX, exdX, flood, jboxX, linear, MATS, round, stationX, type Op } from './eaton3d'

export type Look = {
  b: 'station' | 'jb' | 'exd' | 'db' | 'encap' | 'din' | 'xfmr' | 'busbar' | 'switch' | 'operator' | 'gland' | 'plug' | 'socket'
    | 'linear' | 'round' | 'flood' | 'exit' | 'torch' | 'search' | 'plate' | 'cone' | 'bracket' | 'tag' | 'ring' | 'panel' | 'hub' | 'canopy' | 'guard'
  w: number; h: number; d: number // mm, proportions read off the photo
  mat?: string // grp | ss | al | iron | pa
  ops?: Op[] // station operators, top to bottom
  areas?: number // db areas / station areas
  poles?: number
  act?: 'rotary' | 'toggle' | 'button' | 'lever' | 'none'
  handle?: 'rotary' | 'red' | 'lever' // main-switch handle on the lid
  lid?: 'round' | 'flat'
  hubs?: number // threaded conduit hubs (cast US boxes)
  win?: boolean // inspection window
  n?: number // modules / pins / count
  col?: string // body colour
  k?: string // sub-kind: gland | plug | adapt | breather | seal | earth (gland), shroud
}

const U = 0.01
type V3 = [number, number, number]
const box = (w: number, h: number, d: number, mat: Mat, x = 0, y = 0, z = 0): Prim => ({ t: 'box', s: [w, h, d], p: [x, y, z], mat })
const cyl = (r: number, h: number, mat: Mat, x = 0, y = 0, z = 0, ax: 'x' | 'y' | 'z' = 'z', r2?: number, seg?: number): Prim => ({ t: 'cyl', r, h, r2, ax, p: [x, y, z], mat, seg })
const txt = (t: string, w: number, h: number, x: number, y: number, z: number): Prim => ({ t: 'box', s: [w, h, 0.012], p: [x, y, z], mat: { c: '#f2f2ee', tx: 'txt:' + t } })
const C = {
  blk: { c: '#1b1d20', r: 0.6 } as Mat, grey: { c: '#7d8388' } as Mat, light: { c: '#dcdcd6', r: 0.6 } as Mat, white: { c: '#ecece6' } as Mat,
  red: { c: '#c8262b' } as Mat, yel: { c: '#f0c419' } as Mat, grn: { c: '#2f9a44' } as Mat, cu: { c: '#c07a3c', m: 0.8, r: 0.3 } as Mat,
  ss: { c: '#c9ced2', m: 0.85, r: 0.25 } as Mat, brass: { c: '#c9a64a', m: 0.8, r: 0.3 } as Mat, glass: { c: '#dfeef5', op: 0.35, r: 0.05 } as Mat,
  led: { c: '#f7f2d0' } as Mat, blue: { c: '#4f86cf' } as Mat, steel: { c: '#8e9599', m: 0.6, r: 0.5 } as Mat, core: { c: '#3b3f44', m: 0.5, r: 0.5 } as Mat,
}
const matOf = (m?: string, col?: string): Mat => (col ? { c: col, r: 0.55 } : MATS[m ?? 'grp'] ?? MATS.grp)
const P = (node: string, name: string, step: number, off: V3, desc: string, prims: Prim[], shell?: boolean): Part => ({ node, name, step, off, desc, prims, shell, src: 'approx' })
const sz = (l: Look, name: string) => ({ id: name, w: l.w, h: l.h, d: l.d, areas: l.areas })
const PHOTO = 'Shape read from the catalogue photo; the sizes are proportions, not catalogue dimensions (confirm on the dimension drawing).'

// terminals along a row: screws on a light block
const terms = (n: number, _w: number, y: number, z: number, pitch: number): Prim[] =>
  Array.from({ length: n }, (_, i) => cyl(pitch * 0.28, 0.03, C.ss, (i - (n - 1) / 2) * pitch, y, z, 'z'))

function encap(l: Look, name: string): Part[] {
  // encapsulated breaker / contactor: black ribbed Ex d body behind a light-grey front with Ex e terminals top and bottom
  const w = l.w * U, h = l.h * U, d = l.d * U, n = l.poles ?? 3, pitch = w / n
  const fins = Array.from({ length: 10 }, (_, i) => box(w * 1.06, 0.02, d * 0.5, C.blk, 0, -h * 0.45 + (i * h * 0.9) / 9, -d * 0.2))
  return [
    P('body', 'Ex d encapsulation', 0, [0, 0, -1.2], `${name}: the switching contacts sit in a sealed flameproof body with cooling ribs. ${PHOTO}`, [box(w, h, d * 0.55, C.blk, 0, 0, -d * 0.2), ...fins], true),
    P('front', 'Front housing', 1, [0, 0, 0], 'Light-grey insulating front that carries the terminals and the operating shaft.', [box(w * 0.96, h * 0.62, d * 0.4, C.light, 0, 0, d * 0.25)]),
    P('ttop', 'Ex e terminals (line)', 2, [0, 0.9, 0.4], 'Increased-safety terminals for the incoming conductors, one per pole.', [box(w * 0.96, h * 0.17, d * 0.36, C.light, 0, h * 0.39, d * 0.23), ...terms(n, w, h * 0.39, d * 0.42, pitch)]),
    P('tbot', 'Ex e terminals (load)', 2, [0, -0.9, 0.4], 'Outgoing terminals, numbered 2 / 4 / 6 under the incoming 1 / 3 / 5.', [box(w * 0.96, h * 0.17, d * 0.36, C.light, 0, -h * 0.39, d * 0.23), ...terms(n, w, -h * 0.39, d * 0.42, pitch)]),
    ...(l.act === 'none' ? [] : [P('knob', l.act === 'toggle' ? 'Toggle' : 'Rotary actuator', 3, [0, 0, 1], 'Operated through the board cover by a handle; positions 0 / I.', l.act === 'toggle' ? [box(Math.min(w * 0.4, 0.2), 0.08, 0.16, C.blk, 0, 0, d * 0.5)] : [cyl(Math.min(w, h) * 0.2, 0.08, C.blk, 0, h * 0.02, d * 0.48), box(Math.min(w, h) * 0.08, Math.min(w, h) * 0.36, 0.06, C.blk, 0, h * 0.02, d * 0.54)])]),
    P('label', 'Rating label', 4, [0, -0.4, 0.9], 'Rating, curve and certificate data.', [txt('Ex', w * 0.5, h * 0.08, 0, -h * 0.18, d * 0.451)]),
  ]
}

function din(l: Look, name: string): Part[] {
  // modular device on a 35 mm DIN rail: MPCB / contactor / overload relay / MCCB / auxiliaries
  const w = l.w * U, h = l.h * U, d = l.d * U, n = l.poles ?? 3, pitch = w / n
  const act: Prim[] = l.act === 'rotary' ? [cyl(w * 0.2, 0.06, C.blk, 0, h * 0.08, d / 2 + 0.03), box(w * 0.07, w * 0.34, 0.05, C.red, 0, h * 0.08, d / 2 + 0.07)]
    : l.act === 'toggle' ? [box(w * 0.22, h * 0.08, 0.14, C.blk, 0, h * 0.05, d / 2 + 0.06)]
    : l.act === 'button' ? [cyl(w * 0.09, 0.05, C.blk, -w * 0.15, h * 0.05, d / 2 + 0.02), cyl(w * 0.09, 0.05, C.blue, w * 0.15, h * 0.05, d / 2 + 0.02)] : [box(w * 0.4, h * 0.12, 0.03, C.grey, 0, h * 0.05, d / 2 + 0.01)]
  return [
    P('rail', 'DIN rail', 0, [0, 0, -1], 'Top-hat rail, 35 mm wide (EN 60715).', [box(Math.max(w * 1.6, 0.6), 0.35, 0.075, C.ss, 0, 0, -d / 2 - 0.04)]),
    P('body', 'Housing', 1, [0, 0, 0], `${name}. ${PHOTO}`, [box(w, h, d * 0.7, C.white, 0, 0, -d * 0.15), box(w * 0.9, h * 0.5, d * 0.3, C.white, 0, 0, d * 0.35)], true),
    P('terms', 'Terminals', 2, [0, 0, 0.7], 'Box terminals top (line) and bottom (load), one per pole.', [...terms(n, w, h * 0.4, d * 0.21, pitch), ...terms(n, w, -h * 0.4, d * 0.21, pitch)]),
    P('act', l.act === 'rotary' ? 'Rotary handle' : l.act === 'toggle' ? 'Toggle' : l.act === 'button' ? 'Pushbuttons' : 'Front plate', 3, [0, 0, 1.1], 'How the device is switched or reset on the front.', act),
  ]
}

function xfmr(l: Look, name: string): Part[] {
  const w = l.w * U, h = l.h * U, d = l.d * U
  return [
    P('base', 'Mounting angles', 0, [0, -0.8, 0], 'Steel angles with slotted fixing holes.', [-1, 1].map(s => box(w * 1.05, 0.05, 0.2, C.steel, 0, -h / 2, s * d * 0.38))),
    P('core', 'Laminated iron core', 1, [0, 0, 0], `${name}: double-wound isolating transformer. ${PHOTO}`, [box(w, h * 0.9, d * 0.35, C.core, 0, 0, 0)], true),
    P('coils', 'Windings', 2, [0, 0, 1.2], 'Primary and secondary windings on one limb, separated for safe isolation.', [box(w * 0.55, h * 0.62, d * 0.85, C.core, 0, -h * 0.02, 0), box(w * 0.45, h * 0.6, d * 0.9, { c: '#2c5a3a', r: 0.5 }, 0, -h * 0.02, 0)]),
    P('terms', 'Ex e terminals', 3, [0, 1, 0], 'Increased-safety terminals on top for primary and secondary.', [box(w * 0.7, 0.12, 0.2, C.light, 0, h / 2 + 0.05, 0), ...Array.from({ length: 6 }, (_, i) => cyl(0.03, 0.04, C.ss, -w * 0.3 + i * w * 0.12, h / 2 + 0.12, 0, 'y'))]),
  ]
}

function busbar(l: Look, name: string): Part[] {
  const w = l.w * U, h = l.h * U, d = l.d * U, n = l.n ?? 5
  return [
    P('box', 'Enclosure', 0, [0, 0, -1], `${name}. ${PHOTO}`, [box(w, h, 0.04, C.blk, 0, 0, -d / 2), ...[-1, 1].map(s => box(w, 0.04, d, C.blk, 0, s * h / 2, 0)), ...[-1, 1].map(s => box(0.04, h, d, C.blk, s * w / 2, 0, 0))], true),
    P('ins', 'Insulators', 1, [0, 0, 0.3], 'Support insulators at each end hold the bars apart (creepage and clearance distances).', [-1, 1].map(s => box(0.1, h * 0.8, d * 0.3, C.light, s * w * 0.42, 0, -d * 0.2))),
    P('bars', `Copper bus-bars (${n})`, 2, [0, 0, 0.9], 'L1-L3, N and PE bars; branch conductors clamp on anywhere along them.', Array.from({ length: n }, (_, i) => box(w * 0.9, 0.06, 0.12, n > 4 && i === n - 1 ? { c: '#3aa04a' } : C.cu, 0, -h * 0.35 + (i * h * 0.7) / Math.max(1, n - 1), 0))),
    P('lid', 'Lid', 3, [0, 0, 2], 'Screwed lid with gasket: the enclosure is the Ex e protection.', [box(w, h, 0.05, C.blk, 0, 0, d / 2 + 0.03)]),
  ]
}

function sw(l: Look, name: string): Part[] {
  // main / safety switch: an enclosure (Ex e box or Ex d chamber) with a large padlockable handle on the lid
  const base = l.mat === 'ss' || l.mat === 'grp' || l.mat === 'pa' ? jboxX(sz(l, name), l.mat ?? 'grp', name) : exdX(sz(l, name), l.mat ?? 'al', name)
  const w = l.w * U, h = l.h * U, d = l.d * U, z = d / 2 + 0.06
  const hd: Prim[] = l.handle === 'red' ? [box(Math.min(w, h) * 0.75, Math.min(w, h) * 0.75, 0.03, C.yel, 0, h * 0.08, z - 0.03), cyl(Math.min(w, h) * 0.3, 0.06, C.red, 0, h * 0.08, z), box(Math.min(w, h) * 0.12, Math.min(w, h) * 0.6, 0.1, C.red, 0, h * 0.08, z + 0.06)]
    : l.handle === 'lever' ? [box(Math.min(w, h) * 0.12, Math.min(w, h) * 0.5, 0.08, C.blk, w * 0.3, 0, z), box(0.25, 0.08, 0.08, C.red, w * 0.3 - 0.1, h * 0.2, z + 0.05)]
    : [cyl(Math.min(w, h) * 0.42, 0.08, C.blk, 0, h * 0.18, z, 'z', undefined, 32), box(Math.min(w, h) * 0.12, Math.min(w, h) * 0.55, 0.1, C.white, 0, h * 0.18, z + 0.07)]
  return [...base.map(p => ({ ...p, src: 'approx' as const })),
    P('handle', 'Switch handle', 9, [0, 0, 2.2], `${name}: the handle works the switch through the lid and locks with a padlock in the 0 position. ${PHOTO}`, hd)]
}

function operator(l: Look, name: string): Part[] {
  const r = (l.w * U) / 2, len = l.d * U
  const head: Prim[] = l.act === 'rotary' ? [cyl(r * 1.4, 0.16, C.blk, 0, 0, 0.08), box(r * 0.5, r * 2.2, 0.14, C.blk, 0, 0, 0.22)] : [cyl(r * 1.4, 0.16, C.blk, 0, 0, 0.08), cyl(r, 0.08, l.col ? { c: l.col } : C.grn, 0, 0, 0.2)]
  return [
    P('head', l.act === 'rotary' ? 'Selector head' : 'Pushbutton head', 2, [0, 0, 1], `${name}: what the operator presses or turns on the front. ${PHOTO}`, head),
    P('barrel', 'Barrel / flame path', 1, [0, 0, 0], 'The shaft passes through a long threaded barrel: the joint length is what stops a flame getting out.', [cyl(r * 0.9, len, C.ss, 0, 0, -len / 2, 'z')], true),
    P('nut', 'Locknut', 1, [0, 0, 0.4], 'Locks the operator in the enclosure wall.', [cyl(r * 1.25, 0.06, C.ss, 0, 0, -0.06, 'z', undefined, 6)]),
    P('contacts', 'Contact block', 3, [0, 0, -1], 'Snap-on contact elements behind (NO / NC).', [box(r * 2.4, r * 2.4, 0.3, C.white, 0, 0, -len - 0.15)]),
  ]
}

function gland(l: Look, name: string): Part[] {
  // cable gland family by sub-kind; w = across flats / diameter, d = overall length
  const r = (l.w * U) / 2, len = l.d * U, k = l.k ?? 'gland', m = l.mat === 'pa' || l.mat === 'grp' ? C.blk : l.mat === 'ss' ? C.ss : C.brass
  const hex = (z: number, t: number) => cyl(r, t, m, 0, 0, z, 'z', undefined, 6)
  if (k === 'plug') return [
    P('thread', 'Thread', 0, [0, 0, -0.5], `${name}: closes an unused entry and keeps the protection type. ${PHOTO}`, [cyl(r * 0.8, len * 0.6, m, 0, 0, -len * 0.3)], true),
    P('head', 'Head', 1, [0, 0, 0.5], 'Hexagon or slotted head; metal plugs for Ex d need a tool to remove.', [hex(len * 0.1, len * 0.2)]),
    P('seal', 'Sealing washer', 1, [0, 0, 0.2], 'O-ring or washer keeps the IP rating.', [cyl(r * 0.9, 0.02, C.blk, 0, 0, 0)]),
  ]
  if (k === 'adapt') return [
    P('male', 'Male thread', 0, [0, 0, -0.5], `${name}: changes one entry thread or size to another. ${PHOTO}`, [cyl(r * 0.8, len * 0.45, m, 0, 0, -len * 0.25)], true),
    P('hex', 'Hexagon body', 1, [0, 0, 0], 'Body with the female thread inside.', [hex(len * 0.12, len * 0.3), cyl(r * 0.5, len * 0.31, C.core, 0, 0, len * 0.12)]),
  ]
  if (k === 'earth') return [
    P('tag', 'Earth tag', 0, [0, 0, 0], `${name}: sits under the gland locknut and gives an earth connection. ${PHOTO}`, [cyl(r, 0.015, C.ss, 0, 0, 0), box(r * 1.2, r * 0.9, 0.015, C.ss, r * 1.3, 0, 0)]),
    P('hole', 'Bolt hole', 1, [0, 0, 0.3], 'Lug hole for the earth conductor.', [cyl(r * 0.25, 0.03, C.core, r * 1.6, 0, 0)]),
  ]
  if (k === 'breather') return [
    P('thread', 'Thread', 0, [0, 0, -0.5], `${name}: lets the enclosure breathe and drain water without passing a flame. ${PHOTO}`, [cyl(r * 0.7, len * 0.4, m, 0, 0, -len * 0.2)], true),
    P('hex', 'Hexagon', 1, [0, 0, 0], 'Body.', [hex(len * 0.1, len * 0.2)]),
    P('element', 'Sintered element', 2, [0, 0, 0.6], 'Porous metal element: the flame path for the gas.', [cyl(r * 0.75, len * 0.3, { c: '#9a9a90', r: 0.9 }, 0, 0, len * 0.35)]),
  ]
  if (k === 'seal') return [
    P('body', 'Sealing fitting body', 0, [0, 0, 0], `${name}: filled with compound so gas cannot travel along the conduit. ${PHOTO}`, [cyl(r, len * 0.6, C.steel, 0, 0, 0, 'z', undefined, 24)], true),
    P('hubs', 'Conduit hubs', 1, [0, 0, 0.6], 'Threaded ends for the conduit.', [-1, 1].map(s => cyl(r * 0.6, len * 0.2, C.steel, 0, 0, s * len * 0.4))),
    P('plug', 'Fill plug', 2, [0, 1, 0], 'Pour the compound through here after the fibre dam.', [cyl(r * 0.25, 0.1, C.steel, 0, r + 0.04, 0, 'y')]),
  ]
  // cable gland: entry thread, body, seal, cap nut; cable through it
  return [
    P('thread', 'Entry thread and locknut', 0, [0, 0, -0.8], `${name}: holds the cable, seals it and keeps the protection type of the enclosure. ${PHOTO}`, [cyl(r * 0.75, len * 0.25, m, 0, 0, -len * 0.38), hex(-len * 0.32, 0.04)], true),
    P('body', 'Body (entry component)', 1, [0, 0, -0.3], 'Hexagon body screwed into the enclosure.', [hex(-len * 0.15, len * 0.18)]),
    P('seal', 'Seal', 2, [0, 0, 0.2], 'Elastomer seal grips the cable sheath (and the inner sheath for Ex d barrier types).', [cyl(r * 0.6, len * 0.15, C.blk, 0, 0, 0)]),
    P('cap', 'Cap nut', 3, [0, 0, 0.7], 'Tightening it squeezes the seal onto the cable.', [cyl(r * 0.95, len * 0.3, m, 0, 0, len * 0.18, 'z', r * 0.7, 6)]),
    P('cable', 'Cable', 4, [0, 0, 1.4], 'The cable size must suit the seal range on the gland label.', [cyl(r * 0.4, len * 1.2, { c: '#2d3a4a' }, 0, 0, len * 0.6)]),
  ]
}

function socket(l: Look, name: string): Part[] {
  const w = l.w * U, h = l.h * U, d = l.d * U, n = l.n ?? 4
  return [
    P('housing', 'Socket housing', 0, [0, 0, -0.8], `${name}. ${PHOTO}`, [box(w, h, d * 0.6, l.col ? { c: l.col } : C.blk, 0, h * 0.1, -d * 0.2)], true),
    P('inlet', 'Socket inlet', 1, [0, -0.6, 0.4], 'Angled socket: the plug can only be pulled out when switched off (interlock).', [cyl(w * 0.3, d * 0.4, C.blk, 0, -h * 0.35, d * 0.15, 'y')]),
    P('pins', `Contacts (${n})`, 2, [0, -1, 0.4], 'Phase, neutral and earth contacts; the earth contact makes first.', Array.from({ length: n }, (_, i) => cyl(0.02, 0.05, C.brass, Math.cos((i / n) * 6.28) * w * 0.16, -h * 0.56, Math.sin((i / n) * 6.28) * w * 0.16 + d * 0.15, 'y'))),
    P('flap', 'Spring flap', 3, [0, -1.2, 1], 'Self-closing lid keeps the socket at IP rating when nothing is plugged in.', [box(w * 0.66, 0.04, w * 0.66, C.red, 0, -h * 0.6, d * 0.15)]),
    P('plug', 'Plug', 4, [0, -2.4, 0.4], 'Matching plug with its own cable gland.', [cyl(w * 0.27, h * 0.6, l.col === '#1b1d20' ? C.red : C.blk, 0, -h * 1.1, d * 0.15, 'y'), cyl(w * 0.12, h * 0.4, C.core, 0, -h * 1.6, d * 0.15, 'y')]),
  ]
}

function plug(l: Look, name: string): Part[] {
  // in-line connector (eXLink style)
  const r = (l.w * U) / 2, len = l.d * U, n = l.n ?? 4
  return [
    P('female', 'Coupler half', 0, [0, 0, -0.8], `${name}. ${PHOTO}`, [cyl(r, len * 0.45, C.blk, 0, 0, -len * 0.25)], true),
    P('ring', 'Locking ring', 1, [0, 0, 0], 'Turn to lock; it only opens with the circuit dead.', [cyl(r * 1.08, len * 0.08, C.red, 0, 0, 0)]),
    P('insert', `Contact insert (${n} + PE)`, 2, [0, 0, 0.5], 'Coded pin insert.', [cyl(r * 0.8, 0.04, C.grn, 0, 0, 0.04), ...Array.from({ length: n }, (_, i) => cyl(0.02, 0.06, C.brass, Math.cos((i / n) * 6.28) * r * 0.45, Math.sin((i / n) * 6.28) * r * 0.45, 0.08))]),
    P('male', 'Plug half', 3, [0, 0, 1.2], 'Plug with the cable gland behind it.', [cyl(r * 0.95, len * 0.45, C.ss, 0, 0, len * 0.28)]),
  ]
}

function exitSign(l: Look, name: string): Part[] {
  const w = l.w * U, h = l.h * U, d = l.d * U
  return [
    P('housing', 'Housing', 0, [0, 0, -0.8], `${name}. ${PHOTO}`, [box(w, h, d * 0.7, MATS.al, 0, 0, -d * 0.15)], true),
    P('battery', 'Battery and charger', 1, [0, 0, -1.6], 'Emergency battery keeps it lit for the rated time after a mains failure.', [box(w * 0.4, h * 0.4, d * 0.3, C.grey, w * 0.2, 0, -d * 0.2)]),
    P('legend', 'Legend panel', 2, [0, 0, 0.5], 'EXIT or running-man legend lit from behind by LEDs.', [box(w * 0.86, h * 0.7, 0.02, l.col ? { c: l.col } : C.red, 0, 0, d * 0.21)]),
    P('lens', 'Guard / lens', 3, [0, 0, 1.2], 'Impact-resistant front.', [box(w * 0.94, h * 0.86, 0.04, C.glass, 0, 0, d * 0.32)]),
  ]
}

function torch(l: Look, name: string): Part[] {
  const r = (l.w * U) / 2, len = l.d * U
  return [
    P('tube', 'Battery tube', 0, [0, 0, -0.8], `${name}. ${PHOTO}`, [cyl(r * 0.8, len * 0.7, l.col ? { c: l.col } : C.blk, 0, 0, -len * 0.15, 'z')], true),
    P('head', 'Head and reflector', 1, [0, 0, 0.6], 'LED and reflector behind a protected glass.', [cyl(r, len * 0.25, C.blk, 0, 0, len * 0.32, 'z', r * 0.8), cyl(r * 0.8, 0.02, C.glass, 0, 0, len * 0.45)]),
    P('switch', 'Switch', 2, [0, 0.5, 0], 'Sealed switch.', [box(r * 0.5, 0.06, r * 0.8, C.red, 0, r * 0.8, len * 0.05)]),
    P('cap', 'End cap', 3, [0, 0, -1.4], 'Screw cap: only change batteries outside the hazardous area.', [cyl(r * 0.85, 0.1, C.blk, 0, 0, -len * 0.52)]),
  ]
}

function search(l: Look, name: string): Part[] {
  const w = l.w * U, h = l.h * U, d = l.d * U
  return [
    P('base', 'Battery base', 0, [0, -0.8, 0], `${name}. ${PHOTO}`, [box(w, h * 0.35, d, C.blk, 0, -h * 0.32, 0)], true),
    P('head', 'Lamp head', 1, [0, 0.3, 0.4], 'Swivelling head with a spot and a flood LED.', [cyl(w * 0.4, d * 0.6, C.blk, 0, h * 0.1, d * 0.1, 'z'), cyl(w * 0.32, 0.02, C.glass, 0, h * 0.1, d * 0.41)]),
    P('handle', 'Carrying handle', 2, [0, 1, 0], 'Handle over the top.', [box(w * 0.7, 0.07, 0.1, C.blk, 0, h * 0.48, 0), ...[-1, 1].map(s => box(0.07, h * 0.3, 0.1, C.blk, s * w * 0.32, h * 0.34, 0))]),
  ]
}

function acc(l: Look, name: string): Part[] {
  const w = l.w * U, h = l.h * U, d = l.d * U, m = matOf(l.mat, l.col)
  if (l.b === 'plate') return [
    P('plate', 'Plate', 0, [0, 0, 0], `${name}. ${PHOTO}`, [box(w, h, Math.max(d, 2) * U, m)]),
    P('holes', 'Fixing holes', 1, [0, 0, 0.4], 'Holes or slots for fixing in the enclosure and for the components.', [-1, 1].flatMap(sx => [-1, 1].map(sy => cyl(0.03, 0.03, C.core, sx * w * 0.42, sy * h * 0.42, 0)))),
  ]
  if (l.b === 'cone') return [
    P('cone', 'Shade / module', 0, [0, 0, 0], `${name}. ${PHOTO}`, [cyl(w / 2, h, m, 0, 0, 0, 'y', w * 0.08, 32)], true),
    P('lugs', 'Fixing lugs', 1, [0, -0.5, 0], 'Lugs that fix it to the luminaire.', [-1, 1].map(s => box(0.08, 0.1, 0.04, m, s * w * 0.48, -h / 2, 0))),
  ]
  if (l.b === 'bracket') return [
    P('bracket', 'Bracket', 0, [0, 0, 0], `${name}. ${PHOTO}`, [box(w, 0.04, d, m, 0, -h / 2, 0), ...[-1, 1].map(s => box(0.04, h, d, m, s * w / 2, 0, 0))]),
    P('holes', 'Fixing holes', 1, [0, 0.5, 0], 'Holes for bolting to the wall and to the luminaire.', [-1, 0, 1].map(s => cyl(0.025, 0.06, C.core, s * w * 0.3, -h / 2, 0, 'y'))),
  ]
  if (l.b === 'canopy') return [
    P('roof', 'Roof', 0, [0, 0.8, 0], `${name}. ${PHOTO}`, [box(w, 0.03, d, m, 0, h / 2, 0)]),
    P('sides', 'Side cheeks', 1, [0, 0, 0], 'Sloped sides keep rain and sun off the device below.', [-1, 1].map(s => box(0.03, h, d, m, s * w / 2, 0, 0))),
    P('back', 'Back plate and lugs', 2, [0, 0, -0.8], 'Fixes to the wall or to the enclosure lugs.', [box(w, h, 0.03, m, 0, 0, -d / 2)]),
  ]
  if (l.b === 'guard') return [
    P('frame', 'Frame', 0, [0, 0, -0.6], `${name}. ${PHOTO}`, [-1, 1].map(s => box(w, 0.02, 0.02, C.ss, 0, s * h / 2, -d / 2))),
    P('wires', 'Guard wires', 1, [0, 0, 0.6], 'Steel wires over the lens protect it from knocks.', Array.from({ length: 6 }, (_, i) => box(0.015, h, 0.015, C.ss, -w / 2 + (i * w) / 5, 0, d / 2))),
  ]
  if (l.b === 'ring') return [P('ring', 'Ring', 0, [0, 0, 0], `${name}. ${PHOTO}`, [cyl(w / 2, d, m, 0, 0, 0, 'z', undefined, 32)])]
  if (l.b === 'hub') return [
    P('body', 'Conduit body', 0, [0, 0, 0], `${name}. ${PHOTO}`, [cyl(w / 2, h, m, 0, 0, 0, 'y', undefined, 24)], true),
    P('hubs', `Threaded hubs (${l.hubs ?? 2})`, 1, [0, 0, 0.8], 'Conduit hubs threaded into the body.', Array.from({ length: l.hubs ?? 2 }, (_, i) => cyl(w * 0.18, w * 0.25, m, Math.cos((i / (l.hubs ?? 2)) * 6.28) * w * 0.55, 0, Math.sin((i / (l.hubs ?? 2)) * 6.28) * w * 0.55, 'x'))),
    P('cover', 'Threaded cover', 2, [0, 1.2, 0], 'Screwed cover: the engaged threads are the flame path.', [cyl(w * 0.48, 0.1, m, 0, h / 2 + 0.05, 0, 'y', undefined, 24)]),
  ]
  // panel-mount operator unit
  return operator({ ...l, act: l.act ?? 'button' }, name)
}

// reused builders word their sizes as catalogue sizes; here they are not
const noCat = (t: string) => t.replace(/\s*\((catalogue|catalog)[^)]*\)/gi, '').replace(/catalogue size/gi, 'size')

// one entry point: the design's look for this product, or null
export function lookParts(l: Look | undefined, name: string): Part[] | null {
  if (!l) return null
  const s = sz(l, name)
  let out: Part[]
  switch (l.b) {
    case 'station': out = stationX(s, l.ops ?? ['DRT'], l.mat ?? 'grp', name); break
    case 'jb': out = jboxX(s, l.mat ?? 'grp', name); break
    case 'exd': out = exdX(s, l.mat ?? 'al', name, l.lid === 'round' ? { mount: 'bars', pitchX: 0, pitchY: 0, round: true } : undefined); break
    case 'db': out = distX({ ...s, areas: l.areas ?? 2 }, l.mat ?? 'grp', name); break
    case 'encap': out = encap(l, name); break
    case 'din': out = din(l, name); break
    case 'xfmr': out = xfmr(l, name); break
    case 'busbar': out = busbar(l, name); break
    case 'switch': out = sw(l, name); break
    case 'operator': case 'panel': out = operator(l, name); break
    case 'gland': out = gland(l, name); break
    case 'socket': out = socket(l, name); break
    case 'plug': out = plug(l, name); break
    case 'linear': out = linear(l.w, l.h, l.d, name, undefined, l.n ?? 1); break
    case 'round': out = round(l.w, l.h, l.d, name, 'proportions from the catalogue photo'); break
    case 'flood': out = flood(l.w, l.h, l.d, name); break
    case 'exit': out = exitSign(l, name); break
    case 'torch': out = torch(l, name); break
    case 'search': out = search(l, name); break
    case 'tag': out = gland({ ...l, k: 'earth' }, name); break
    default: out = acc(l, name)
  }
  // nothing here comes from a dimension table: every part is approximate, and the first one says so
  return out.map((p, i) => ({ ...p, src: 'approx' as const, env: false, desc: noCat(i === 0 && !p.desc.includes(PHOTO) ? `${p.desc} ${PHOTO}` : p.desc) }))
}
