// Parametric assemblies for the private manufacturer library. Outside sizes come from the catalogue
// (passed in, in mm); inner parts follow the construction the catalogue describes and are marked
// 'approx'. 1 scene unit = 100 mm, the same scale as the lab's other products.
import type { Mat, Part, Prim } from './products3d'

const U = 0.01 // mm -> units
const box = (w: number, h: number, d: number, mat: Mat, x = 0, y = 0, z = 0): Prim => ({ t: 'box', s: [w, h, d], p: [x, y, z], mat })
const cyl = (r: number, h: number, mat: Mat, x = 0, y = 0, z = 0, ax: 'x' | 'y' | 'z' = 'z', r2?: number, seg?: number): Prim => ({ t: 'cyl', r, h, r2, ax, p: [x, y, z], mat, seg })
const sph = (r: number, mat: Mat, x: number, y: number, z: number): Prim => ({ t: 'sph', r, p: [x, y, z], mat })
// open-front shell: back + four walls
const tub = (w: number, h: number, d: number, t: number, m: Mat, z0 = 0): Prim[] => [
  box(w, h, t, m, 0, 0, z0 - d / 2 + t / 2), box(t, h, d, m, -w / 2 + t / 2, 0, z0), box(t, h, d, m, w / 2 - t / 2, 0, z0),
  box(w, t, d, m, 0, h / 2 - t / 2, z0), box(w, t, d, m, 0, -h / 2 + t / 2, z0)]
const ring = (w: number, h: number, t: number, dep: number, m: Mat, z = 0): Prim[] => [
  box(w, t, dep, m, 0, h / 2 - t / 2, z), box(w, t, dep, m, 0, -h / 2 + t / 2, z), box(t, h, dep, m, -w / 2 + t / 2, 0, z), box(t, h, dep, m, w / 2 - t / 2, 0, z)]

export const MATS: Record<string, Mat> = {
  pa: { c: '#1f2124', r: 0.55, tx: 'grp' }, grp: { c: '#26292d', r: 0.6, tx: 'grp' },
  ss: { c: '#c3c9ce', m: 0.75, r: 0.3, tx: 'brushed' }, al: { c: '#a9b0b6', m: 0.55, r: 0.5, tx: 'cast' }, iron: { c: '#8e9599', m: 0.5, r: 0.6, tx: 'cast' },
}
const SS: Mat = { c: '#c9ced2', m: 0.85, r: 0.25 }
const BRASS: Mat = { c: '#c9a64a', m: 0.8, r: 0.3 }
const WHITE: Mat = { c: '#ecece6' }
const GREY: Mat = { c: '#7d8388' }
const BLK: Mat = { c: '#141414' }
const RED: Mat = { c: '#c8262b' }
const YEL: Mat = { c: '#f0c419' }
const GRN: Mat = { c: '#2f9a44' }
const BLUE: Mat = { c: '#4f86cf' }
const PE: Mat = { c: '#3aa04a' }
const GLASS: Mat = { c: '#dfeef5', op: 0.35, r: 0.05 }
const ORANGE: Mat = { c: '#d06a20' }
const plate = (txt: string, w: number, h: number, x: number, y: number, z: number): Prim => ({ t: 'box', s: [w, h, 0.012], p: [x, y, z], mat: { c: '#f2f2ee', tx: 'txt:' + txt } })

export type Op = 'DRT' | 'DDT' | 'SGTE' | 'SLS' | 'SCT' | 'SIL' | 'AM72' | 'POT' | 'BLV'
export const OPS: [Op, string][] = [['DRT', 'Pushbutton DRT'], ['DDT', 'Double pushbutton DDT'], ['SGTE', 'Emergency stop SGTE'], ['SLS', 'Key-operated switch SLS'], ['SCT', 'Control switch SCT'], ['SIL', 'Signal lamp SIL'], ['AM72', 'Ammeter AM72 (2 areas)'], ['POT', 'Potentiometer POT'], ['BLV', 'Blanking element BLV']]
const OPDESC: Record<Op, string> = {
  DRT: 'Pushbutton with a flameproof contact element behind it (1 NO + 1 NC), labelled 0, I, START or STOP.',
  DDT: 'Two buttons in one mounting area, for START and STOP side by side.',
  SGTE: 'Latching mushroom-head emergency stop on a yellow collar; turn or key to release.',
  SLS: 'Key-operated switch: the key can only be removed in defined positions.',
  SCT: 'Control switch (selector) such as HAND - 0 - AUTO or LOCAL - REMOTE.',
  SIL: 'LED signal lamp in its own Ex d housing, so the station carries an Ex db eb marking.',
  AM72: 'Moving-iron (Ex e) or moving-coil (Ex ib) meter, 72 mm, CT-fed for motor current; it takes two mounting areas.',
  POT: 'Potentiometer for set-point or speed reference.',
  BLV: 'Blanking element that seals an unused mounting area so it can be fitted later.',
}
function operator(o: Op, y: number, z: number, s: number): Prim[] {
  const r = 0.11 * s
  switch (o) {
    case 'DRT': return [cyl(r * 1.25, 0.05, GREY, 0, y, z + 0.02), cyl(r, 0.1, WHITE, 0, y, z + 0.08)]
    case 'DDT': return [cyl(r * 0.9, 0.05, GREY, -r * 1.05, y, z + 0.02), cyl(r * 0.75, 0.1, GRN, -r * 1.05, y, z + 0.08), cyl(r * 0.9, 0.05, GREY, r * 1.05, y, z + 0.02), cyl(r * 0.75, 0.1, RED, r * 1.05, y, z + 0.08)]
    case 'SGTE': return [cyl(r * 1.9, 0.03, YEL, 0, y, z + 0.015), cyl(r * 0.6, 0.12, BLK, 0, y, z + 0.07), cyl(r * 1.6, 0.1, RED, 0, y, z + 0.17, 'z', r * 1.2)]
    case 'SLS': return [cyl(r * 1.2, 0.08, SS, 0, y, z + 0.04), box(r * 0.5, r * 1.1, 0.12, BRASS, 0, y, z + 0.12)]
    case 'SCT': return [cyl(r * 1.25, 0.05, GREY, 0, y, z + 0.02), box(r * 0.55, r * 2.1, 0.12, BLK, 0, y, z + 0.1)]
    case 'SIL': return [cyl(r * 1.15, 0.05, GREY, 0, y, z + 0.02), sph(r * 0.85, { c: '#38c26a', op: 0.85, r: 0.1 }, 0, y, z + 0.06)]
    case 'AM72': return [box(0.72, 0.72, 0.06, BLK, 0, y, z + 0.03), box(0.62, 0.5, 0.01, WHITE, 0, y + 0.04, z + 0.065), box(0.3, 0.012, 0.01, RED, 0.05, y - 0.02, z + 0.072)]
    case 'POT': return [cyl(r * 1.1, 0.05, GREY, 0, y, z + 0.02), cyl(r * 0.6, 0.12, BLK, 0, y, z + 0.1)]
    case 'BLV': return [cyl(r * 1.2, 0.02, BLK, 0, y, z + 0.01)]
  }
}

// Control station: catalogue L x W x H, n mounting areas, one operator per area
export function station(L: number, W: number, H: number, ops: Op[], mat: string, src: 'cat' | 'approx', name: string): Part[] {
  const h = L * U, w = W * U, d = H * U, m = MATS[mat] ?? MATS.pa
  const bd = d * 0.68, cd = d - bd, t = Math.max(0.035, w * 0.05)
  const zb = -cd / 2, zc = bd / 2 // body centred at zb; cover centred at zc
  const n = ops.length, pitch = (h - 0.2) / n
  const yAt = (i: number) => h / 2 - 0.1 - pitch * (i + 0.5)
  const front = zc + cd / 2
  const metal = mat === 'ss' || mat === 'al'
  const P: Part[] = [
    { node: 'body', name: 'Enclosure base', step: 0, off: [0, 0, 0], shell: true, src, prims: tub(w, h, bd, t, m, zb),
      desc: `${name}: base part, outside ${L} x ${W} mm, total depth ${H} mm (catalogue). ${metal ? 'Metal body with external earth.' : 'Impact-resistant polyamide, black; surface resistance below 1e9 ohm so it cannot hold a static charge.'}` },
    { node: 'lugs', name: 'Wall-fixing points', step: 0, off: [0, 0, -0.9], src: 'approx', desc: 'Fixing holes reached with the cover fitted; the catalogue fixing dimension X sets the hole centres.',
      prims: [-1, 1].map(sy => box(w * 0.5, 0.06, 0.04, SS, 0, sy * (h / 2 + 0.03), zb - bd / 2 + 0.02)) },
    { node: 'rail', name: 'Moulded mounting rail', step: 1, off: [-1.2, 0, 0.3], src: 'approx', desc: 'Rail moulded into the base. Built-in components snap on; notches stop them twisting.',
      prims: [box(w * 0.55, h - 0.25, 0.04, GREY, 0, 0, zb - bd / 2 + t + 0.03)] },
    { node: 'contacts', name: 'Flameproof contact elements', step: 2, off: [1.4, 0, 0.5], src: 'approx', desc: 'Each built-in component has its own Ex d contact element (switch block) rated AC-15 / DC-13, so sparks stay inside a flameproof chamber while the enclosure is Ex e.',
      prims: ops.flatMap((o, i) => (o === 'BLV' || o === 'AM72' ? [] : [box(w * 0.42, Math.min(pitch * 0.7, 0.45), bd * 0.55, WHITE, 0, yAt(i), zb + bd * 0.05)])) },
    { node: 'terminals', name: 'Terminals and earth', step: 2, off: [-1.4, -0.5, 0.5], src: 'approx', desc: 'Ex e terminals (2 x 2.5 mm2 on configured stations, 4 mm2 on individual configurations) and the protective-earth terminal.',
      prims: [...[0, 1, 2].map(i => box(0.07, 0.16, 0.14, i === 2 ? PE : BLUE, -w * 0.25 + i * 0.09, -h / 2 + 0.2, zb))] },
    { node: 'gland', name: 'Cable entry M25', step: 3, off: [0, -0.9, 0], src: 'cat', desc: 'Moulded-plastic Ex e cable gland M25, clamping range 8-17 mm (catalogue); M20 thread with brass flange as the option.',
      prims: [cyl(0.2, 0.06, BLK, 0, -h / 2 - 0.03, zb, 'y'), cyl(0.16, 0.18, BLK, 0, -h / 2 - 0.15, zb, 'y'), cyl(0.13, 0.08, BLK, 0, -h / 2 - 0.28, zb, 'y', 0.1)] },
    { node: 'gasket', name: 'Cover seal', step: 4, off: [0, 0, 0.9], shell: true, src: 'approx', desc: 'Continuous seal that gives IP66 (catalogue) and keeps dust and water out of the Ex e space.', prims: ring(w - 0.02, h - 0.02, t * 0.8, 0.015, ORANGE, bd / 2 - cd / 2 + 0.005) },
    { node: 'cover', name: 'Cover', step: 5, off: [0, 0, 1.6], shell: true, src, desc: 'Cover with the operator openings. Low side walls on the base leave room to wire before the cover goes on.',
      prims: [box(w, h, t, m, 0, 0, front - t / 2), ...ring(w, h, t, cd - t, m, zc - t / 2)] },
    { node: 'screws', name: 'Cover screws', step: 6, off: [0, 0, 2.2], src: 'approx', desc: 'Captive stainless cover screws at the corners.',
      prims: [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => cyl(0.05, 0.03, SS, sx * (w / 2 - 0.08), sy * (h / 2 - 0.08), front + 0.015)) },
    ...ops.map((o, i): Part => ({ node: `op${i}`, name: `${OPS.find(x => x[0] === o)?.[1] ?? o} (area ${i + 1})`, step: 6, off: [0, 0, 2.8], src: 'approx', desc: OPDESC[o], prims: operator(o, yAt(i) + (o === 'AM72' ? -pitch * 0.5 : 0), front, Math.min(1.25, w / 0.85)) })),
    { node: 'label', name: 'Label and marking', step: 7, off: [0, 0.6, 2.4], src: 'cat', desc: 'Type label with the marking adapted to the fitted components, e.g. Ex db eb IIC T6 Gb / Ex tb IIIC T80°C Db (certificate IECEx BKI 04.0003).',
      prims: [plate('Ex db eb IIC T6 Gb', w * 0.7, 0.12, 0, -h / 2 + 0.12, front + 0.006)] },
  ]
  return P.filter(p => p.prims.length)
}

// Ex e terminal box: L x W x H, n terminals
export function jbox(L: number, W: number, H: number, nT: number, mat: string, src: 'cat' | 'approx', name: string): Part[] {
  const h = L * U, w = W * U, d = H * U, m = MATS[mat] ?? MATS.grp
  const bd = d * 0.8, cd = d - bd, t = Math.max(0.04, Math.min(w, h) * 0.035)
  const zb = -cd / 2, zc = bd / 2, front = zc + cd / 2
  const rails = nT > 120 ? 2 : 1, perRail = Math.min(60, Math.ceil(Math.max(nT, 4) / rails))
  const tw = Math.min(0.06, (w - 0.3) / perRail)
  const termP: Prim[] = []
  for (let r = 0; r < rails; r++) {
    const y = rails === 1 ? 0 : (r === 0 ? h * 0.18 : -h * 0.18)
    termP.push(box(w - 0.3, 0.035, 0.08, SS, 0, y, zb - bd / 2 + t + 0.04))
    for (let i = 0; i < perRail; i++) termP.push(box(tw * 0.9, 0.36, 0.3, (i + 1) % 8 === 0 ? PE : BLUE, -(perRail - 1) * tw / 2 + i * tw, y, zb - bd / 2 + t + 0.2))
  }
  const ng = Math.max(1, Math.min(6, Math.floor(w / 0.6)))
  const glands: Prim[] = []
  for (let i = 0; i < ng; i++) { const x = -((ng - 1) * 0.45) / 2 + i * 0.45; glands.push(cyl(0.15, 0.05, BLK, x, -h / 2 - 0.025, zb, 'y'), cyl(0.12, 0.15, BLK, x, -h / 2 - 0.12, zb, 'y'), cyl(0.1, 0.07, BLK, x, -h / 2 - 0.23, zb, 'y', 0.08)) }
  return [
    { node: 'body', name: 'Enclosure body', step: 0, off: [0, 0, 0], shell: true, src, prims: tub(w, h, bd, t, m, zb), desc: `${name}: ${L} x ${W} x ${H} mm (catalogue). ${mat === 'ss' ? '316L stainless steel, IP66, Type 4X.' : 'Glass-fibre reinforced polyester, black, flat walls so entries can be drilled anywhere in the drilling area.'}` },
    { node: 'feet', name: 'Mounting lugs', step: 0, off: [0, 0, -0.8], src: 'approx', desc: 'External fixing lugs or holes outside the sealed space.', prims: [-1, 1].flatMap(sx => [-1, 1].map(sy => box(0.12, 0.12, 0.04, SS, sx * (w / 2 + 0.06), sy * (h / 2 - 0.12), zb - bd / 2 + 0.02))) },
    { node: 'terminals', name: `Rail with Ex e terminals (${nT || 'per order'})`, step: 1, off: [0, 0, 0.7], src: nT ? 'cat' : 'approx', desc: `Certified Ex e terminals on ${rails} rail${rails > 1 ? 's' : ''}; ${nT ? `the catalogue allows up to ${nT} terminals of 2.5 mm2 in this size` : 'the fit-out is engineered to order'}. The certificate limits terminals and current because both make heat (T-class).`, prims: termP },
    { node: 'earth', name: 'Earth stud', step: 1, off: [1.2, -0.3, 0.4], src: 'approx', desc: 'Internal earth stud bonded to the external one for the armour and any metal gland plate.', prims: [cyl(0.05, 0.25, BRASS, w / 2 - 0.2, -h / 2 + 0.25, zb - bd / 2 + t + 0.12)] },
    { node: 'glands', name: 'Cable glands', step: 2, off: [0, -1.1, 0], src: 'approx', desc: 'Metric Ex e glands drilled to order on the sides (M12 ... M63; the catalogue gives the maximum per side).', prims: glands },
    { node: 'breather', name: 'Breather / drain', step: 2, off: [0.9, -1.0, 0], src: 'approx', desc: 'Breather-drain stops condensate building up in humid sites.', prims: [cyl(0.07, 0.12, SS, w / 2 - 0.25, h / 2 + 0.06, zb, 'y')] },
    { node: 'gasket', name: 'Lid gasket', step: 3, off: [0, 0, 1.2], shell: true, src: 'approx', desc: 'Seal that keeps IP66.', prims: ring(w - 0.02, h - 0.02, t, 0.02, ORANGE, bd / 2 - cd / 2 + 0.01) },
    { node: 'lid', name: 'Lid', step: 4, off: [0, 0, 2], shell: true, src, desc: 'Lid with captive screws (or hinge and quarter-turn clamp on stainless versions).', prims: [box(w, h, cd, m, 0, 0, zc), ...[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => cyl(0.05, 0.03, SS, sx * (w / 2 - 0.1), sy * (h / 2 - 0.1), front + 0.015))] },
    { node: 'label', name: 'Marking label', step: 5, off: [0, 0.5, 2.4], src: 'approx', desc: 'Ex marking such as Ex eb IIC T6 Gb / Ex ia (Ex i circuits in blue), IP66 and certificate numbers.', prims: [plate('Ex eb IIC Gb', Math.min(1.2, w * 0.6), 0.14, 0, h / 2 - 0.15, front + 0.006)] },
  ]
}

// Explosionproof box (bolted cover) or round threaded box
export function exdBox(L: number, W: number, H: number, mat: string, round: boolean, src: 'cat' | 'approx', name: string): Part[] {
  const h = L * U, w = W * U, d = H * U, m = MATS[mat] ?? MATS.al
  const t = Math.max(0.12, Math.min(w, h) * 0.06)
  const fl = 0.14 // flange width
  const zb = -0.08, front = zb + d / 2
  const bolts: Prim[] = []
  if (round) for (let i = 0; i < 1; i++) bolts.push(cyl(Math.min(w, h) * 0.32, 0.08, m, 0, 0, front + 0.12))
  else {
    const nx = Math.max(2, Math.round(w / 0.9)), ny = Math.max(2, Math.round(h / 0.9))
    for (let i = 0; i <= nx; i++) for (const sy of [-1, 1]) bolts.push(cyl(0.06, 0.06, SS, -w / 2 - fl / 2 + (i * (w + fl)) / nx, sy * (h / 2 + fl / 2), front + 0.13))
    for (let i = 1; i < ny; i++) for (const sx of [-1, 1]) bolts.push(cyl(0.06, 0.06, SS, sx * (w / 2 + fl / 2), -h / 2 - fl / 2 + (i * (h + fl)) / ny, front + 0.13))
  }
  const devs = Array.from({ length: Math.max(2, Math.min(10, Math.floor(w * 0.75 / 0.2))) }, (_, i) => i)
  const hubs: Prim[] = [-1, 1].flatMap(sy => [cyl(0.2, 0.22, m, 0, sy * (h / 2 + 0.11), zb, 'y'), cyl(0.13, 0.05, BLK, 0, sy * (h / 2 + 0.22), zb, 'y')])
  return [
    { node: 'body', name: round ? 'Threaded body' : 'Body with machined flange', step: 0, off: [0, 0, 0], shell: true, src, desc: `${name}: inside ${Math.round(L)} x ${Math.round(W)} x ${Math.round(H)} mm. Thick cast walls ${mat === 'iron' ? '(Feraloy iron)' : '(copper-free aluminium)'} contain an internal explosion; the wide machined joint (flame path) cools escaping gas below ignition temperature.`,
      prims: round ? [cyl(Math.max(w, h) / 2 + t, d, m, 0, 0, zb, 'z', undefined, 32)] : [...tub(w + 2 * t, h + 2 * t, d, t, m, zb), ...ring(w + 2 * t + 2 * fl, h + 2 * t + 2 * fl, fl + t, 0.1, m, front - 0.05)] },
    { node: 'feet', name: 'Mounting feet', step: 0, off: [0, 0, -0.9], src: 'approx', desc: 'Detachable mounting feet / lugs.', prims: [-1, 1].map(sx => box(0.25, h * 0.7, 0.06, m, sx * (w / 2 + t + 0.15), 0, zb - d / 2 + 0.03)) },
    { node: 'plate', name: 'Mounting plate', step: 1, off: [0, 0, 0.8], src: 'approx', desc: 'Field-installed mounting plate (EJB: MP-series matching the inside size) that carries rails and devices.', prims: [box(w * 0.85, h * 0.85, 0.03, { c: '#d9dde0', m: 0.4 }, 0, 0, zb - d / 2 + t + 0.03)] },
    { node: 'devices', name: 'DIN rail and devices', step: 2, off: [0, 0, 1.4], src: 'approx', desc: 'Breakers, terminals or a motor starter mounted inside; the whole box is the explosion barrier, so the devices themselves need no Ex protection.',
      prims: [box(w * 0.75, 0.05, 0.05, SS, 0, h * 0.15, zb - d / 2 + t + 0.08), ...devs.map(i => box(0.17, 0.5, 0.45, WHITE, -((devs.length - 1) * 0.2) / 2 + i * 0.2, h * 0.15, zb - d / 2 + t + 0.32))] },
    { node: 'hubs', name: round ? 'Conduit hubs (NPT)' : 'Conduit hubs / entries', step: 3, off: [0, -1.2, 0], src: 'approx', desc: 'Taper-threaded NPT openings, drilled and tapped to the arrangement ordered. NEC: a sealing fitting goes on each conduit within 18 in where required.', prims: hubs },
    { node: 'drain', name: 'Breather / drain (ECD)', step: 3, off: [1, -1.1, 0], src: 'approx', desc: 'Certified breather-drain releases condensate without breaking the flameproof barrier.', prims: [cyl(0.06, 0.16, SS, w / 2 - 0.15, -h / 2 - t - 0.08, zb, 'y')] },
    { node: 'cover', name: round ? 'Screw cover' : 'Bolted cover', step: 4, off: [0, 0, 2.2], shell: !round, src, desc: round ? 'Threaded cover: enough engaged threads form the flame path. Neoprene O-ring for NEMA 4.' : 'Flat cover with a matching machined face. Never paint, gasket or damage the flame path; every bolt must be fitted.',
      prims: round ? [cyl(Math.max(w, h) / 2 + t * 0.6, 0.18, m, 0, 0, front + 0.09, 'z', undefined, 32)] : [box(w + 2 * t + 2 * fl, h + 2 * t + 2 * fl, 0.16, m, 0, 0, front + 0.08)] },
    { node: 'bolts', name: round ? 'Cover lugs' : 'Cover bolts', step: 5, off: [0, 0, 2.8], src: 'approx', desc: 'Stainless cover bolts (Style C) or steel (Style D).', prims: bolts },
  ]
}

// Encapsulated breaker module
export function mcb(poles: number, name: string): Part[] {
  const w = 0.18 * poles, h = 0.85, d = 0.7
  return [
    { node: 'case', name: 'Encapsulated Ex d chamber', step: 0, off: [0, 0, 0], shell: true, src: 'approx', desc: `${name}: the switching contacts sit in a sealed flameproof chamber, so the breaker can be mounted inside an Ex e board.`, prims: [box(w, h, d, { c: '#e7e7e2' }, 0, 0, 0)] },
    { node: 'clip', name: 'DIN-rail clip', step: 0, off: [0, 0, -0.6], src: 'approx', desc: 'Snaps onto a 35 mm rail.', prims: [box(w, 0.35, 0.05, GREY, 0, 0, -d / 2 - 0.02)] },
    { node: 'terms', name: 'Ex e terminals', step: 1, off: [0, 0.6, 0.3], src: 'approx', desc: 'Increased-safety terminals outside the chamber, top and bottom (up to 2 x 16 mm2 with cable lug, catalogue).', prims: Array.from({ length: poles }, (_, i) => [-1, 1].map(sy => cyl(0.05, 0.08, SS, -w / 2 + 0.09 + i * 0.18, sy * (h / 2 - 0.08), d / 2 + 0.02))).flat() },
    { node: 'toggle', name: 'Toggle', step: 2, off: [0, 0, 0.6], src: 'approx', desc: 'Operating toggle sealed through the chamber wall; a handle on the board cover can operate it.', prims: [box(Math.min(w, 0.36), 0.1, 0.2, BLK, 0, 0, d / 2 + 0.08)] },
    { node: 'label', name: 'Rating label', step: 3, off: [0, -0.5, 0.6], src: 'approx', desc: 'Characteristic and rating, e.g. C16, and the component certificate.', prims: [plate('C16', Math.min(w, 0.4), 0.12, 0, -0.25, d / 2 + 0.006)] },
  ]
}

// Linear luminaire. L x W x H is the outside size; with a catalogue source (cs) the housing plus cover fill it exactly.
export function linear(L: number, W: number, H: number, name: string, cs?: string, n = 1): Part[] {
  const l = L * U, w = W * U, h = H * U, src = cs ? 'cat' : 'approx'
  const size = cs ? `${L} x ${W} x ${H} mm (${cs})` : 'sizes here are proportions'
  const hb = h * 0.62, zc = -h / 2 + hb // housing from the back to zc, cover from zc to the front
  return [
    { node: 'body', name: 'Housing', step: 0, off: [0, 0, 0], shell: true, src, desc: `${name}: ${size}. Robust GRP / polyester housing.`, prims: [...tub(l, w, hb, 0.04, MATS.grp, -h / 2 + hb / 2), ...[-1, 1].map(sx => box(0.05, w * 0.9, hb * 0.9, MATS.grp, sx * (l / 2 - 0.025), 0, -h / 2 + hb / 2))] },
    { node: 'clips', name: 'Mounting brackets', step: 0, off: [0, 0, -0.8], src: 'approx', desc: 'Ceiling/wall brackets or pipe clamps (ordered separately).', prims: [-1, 1].map(sx => box(0.12, w * 1.15, 0.03, SS, sx * l * 0.35, 0, -h / 2 - 0.015)) },
    { node: 'driver', name: 'LED driver and terminal block', step: 1, off: [0, 0, 0.8], src: 'approx', desc: 'Driver and terminals with through wiring for single- or twin-ended feed (1/6 or 2/6 in the code).', prims: [box(l * 0.3, w * 0.45, hb * 0.4, GREY, -l * 0.25, 0, -h / 2 + hb * 0.3), box(0.15, w * 0.3, hb * 0.35, BLUE, l * 0.38, 0, -h / 2 + hb * 0.3)] },
    { node: 'leds', name: n > 1 ? `LED modules (${n})` : 'LED module', step: 2, off: [0, 0, 1.2], src: 'approx', desc: `${n} LED board${n > 1 ? 's' : ''} (the -${n} in the code); lumen package from the order code.`, prims: Array.from({ length: n }, (_, i) => box((l * 0.85) / n - 0.05, w * 0.6, 0.02, { c: '#f7f2d0' }, -l * 0.425 + ((i + 0.5) * l * 0.85) / n, 0, zc - 0.03)) },
    { node: 'cover', name: 'Cover', step: 3, off: [0, 0, 1.8], src, desc: 'Clear or frosted cover held by latches; it is the protective cover the Ex e concept relies on.', prims: [box(l * 0.97, w * 0.94, h - hb, GLASS, 0, 0, zc + (h - hb) / 2), ...[-1, 1].flatMap(sx => [-1, 1].map(sy => box(0.06, 0.03, 0.05, SS, sx * l * 0.3, sy * (w / 2 + 0.005), zc)))] },
    { node: 'gland', name: 'Cable entry', step: 3, off: [1, 0, 0], src: 'approx', desc: 'M25 plastic gland or M20/M25 metal thread, from the order code.', prims: [cyl(0.12, 0.15, BLK, l / 2 + 0.07, 0, -h / 2 + hb / 2, 'x')] },
  ]
}

// Floodlight with yoke. W x H x D is the outside size; with a catalogue source (cs) the body fills it.
export function flood(W: number, H: number, D: number, name: string, cs?: string): Part[] {
  const w = W * U, h = H * U, d = D * U, src = cs ? 'cat' : 'approx'
  const fins: Prim[] = Array.from({ length: 9 }, (_, i) => box(0.03, h * 0.9, d * 0.5, MATS.al, -w * 0.4 + (i * w * 0.8) / 8, 0, -d * 0.25))
  return [
    { node: 'housing', name: 'Die-cast housing and heat sink', step: 0, off: [0, 0, 0], src, desc: `${name}: ${W} x ${H} x ${D} mm${cs ? ` (${cs})` : ''}. The fins carry LED heat away; the T-class depends on it.`, prims: [box(w, h, d * 0.44, MATS.al, 0, 0, d * 0.22), ...fins] },
    { node: 'driver', name: 'Driver compartment', step: 1, off: [0, 0, -1], src: 'approx', desc: 'Separate driver chamber; replacement driver kits by voltage.', prims: [box(w * 0.5, h * 0.35, d * 0.3, MATS.al, 0, -h * 0.25, -d * 0.33)] },
    { node: 'leds', name: 'LED array and optics', step: 2, off: [0, 0, 0.8], src: 'approx', desc: 'LED board with the optic set from the code.', prims: [box(w * 0.8, h * 0.75, 0.02, { c: '#f7f2d0' }, 0, 0, d * 0.45)] },
    { node: 'lens', name: 'Glass lens', step: 3, off: [0, 0, 1.4], src: 'approx', desc: 'Clear glass standard; diffused glass or polycarbonate options.', prims: [box(w * 0.92, h * 0.88, d * 0.04, GLASS, 0, 0, d * 0.48)] },
    { node: 'yoke', name: 'Yoke', step: 4, off: [0, -1.4, 0], src: 'approx', desc: 'Adjustable yoke for aiming; slipfitter and wall adapters are accessories.', prims: [box(w * 1.1, 0.06, 0.12, SS, 0, -h / 2 - 0.25, -0.05), ...[-1, 1].map(sx => box(0.06, h * 0.6, 0.12, SS, sx * w * 0.55, -h * 0.25, -0.05))] },
    { node: 'entry', name: 'Entry', step: 4, off: [0, -1, -0.8], src: 'approx', desc: 'NPT or metric entry, by code.', prims: [cyl(0.11, 0.15, BLK, 0, -h / 2 - 0.07, -d * 0.33, 'y')] },
  ]
}

// Modular LED floodlight (PXLED style): n round LED modules on a frame; W x H x D from the dimension drawing.
// Columns as drawn: one module for 5L, two side by side for 10L, then two rows with the odd module alone on the left.
export function floodMod(W: number, H: number, D: number, n: number, name: string, cs: string): Part[] {
  const CAST: Mat = { ...MATS.al, c: '#4a5056' }
  const w = W * U, h = H * U, d = D * U
  const cols = n <= 2 ? n : Math.ceil(n / 2), rows = n <= 2 ? 1 : 2, cw = w / cols, ch = h / rows
  const cells: [number, number][] = []
  for (let c = 0; c < cols; c++) {
    const single = n > 2 && n % 2 === 1 && c === 0
    const x = -w / 2 + cw * (c + 0.5)
    if (rows === 1 || single) cells.push([x, 0]); else cells.push([x, ch / 2], [x, -ch / 2])
  }
  const m = Math.min(cw, ch) * 0.9, r = m * 0.36
  return [
    { node: 'frame', name: 'Swivel frame', step: 0, off: [0, 0, -0.8], src: 'cat', desc: `${name}: ${W} x ${H} x ${D} mm (${cs}). Frame and swivel bracket carry the modules.`, prims: [box(w, 0.05, d * 0.3, MATS.al, 0, -h / 2 + 0.025, -d * 0.35), box(w, 0.05, d * 0.3, MATS.al, 0, h / 2 - 0.025, -d * 0.35), ...[-1, 1].map(sx => box(0.05, h, d * 0.3, SS, sx * (w / 2 - 0.025), 0, -d * 0.35))] },
    { node: 'modules', name: `LED systems (${n})`, step: 1, off: [0, 0, 0], shell: true, src: 'cat', desc: `${n} LED system${n > 1 ? 's' : ''}: each a die-cast housing with cooling fins behind.`, prims: cells.flatMap(([x, y]) => [box(m, m, d * 0.45, CAST, x, y, d * 0.05), ...Array.from({ length: 5 }, (_, i) => box(0.025, m * 0.8, d * 0.22, CAST, x - m * 0.32 + i * m * 0.16, y, -d * 0.28))]) },
    { node: 'leds', name: 'LED boards', step: 2, off: [0, 0, 0.8], src: 'approx', desc: 'LED board per module, narrow (N) or wide (W) beam.', prims: cells.map(([x, y]) => cyl(r * 0.85, 0.02, { c: '#f7f2d0' }, x, y, d * 0.29)) },
    { node: 'glass', name: 'Round glass windows', step: 3, off: [0, 0, 1.4], src: 'approx', desc: 'Toughened glass per module, held by a screw ring.', prims: cells.flatMap(([x, y]) => [cyl(r, 0.04, GLASS, x, y, d * 0.31), cyl(r * 1.12, 0.05, CAST, x, y, d * 0.3, 'z', r * 1.12, 24)]) },
    { node: 'entry', name: 'Cable entries', step: 4, off: [0, -1, 0], src: 'approx', desc: '2 x M25 glands or plugs (E01 / E05 in the code).', prims: [-1, 1].map(sx => cyl(0.1, 0.14, BLK, sx * Math.min(0.6, w * 0.2), -h / 2 - 0.07, -d * 0.1, 'y')) },
  ]
}

// Round pendant / high-bay / low-bay (HPL, HPLN, LPL, NLE, VMVL): Ø D, height H below the hub; hub height above it.
export function round(D: number, H: number, hub: number, name: string, cs: string): Part[] {
  const r = (D * U) / 2, h = H * U, hb = hub * U
  const top = h / 2, sink = h * 0.55, body = h * 0.2
  const fins: Prim[] = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2
    return { t: 'box', s: [r * 0.42, sink * 0.9, 0.025], p: [Math.cos(a) * r * 0.74, top - sink / 2, Math.sin(a) * r * 0.74], ry: -a, mat: MATS.al } as Prim
  })
  return [
    { node: 'sink', name: 'Heat sink', step: 0, off: [0, 0.8, 0], src: 'cat', desc: `${name}: Ø ${D} x ${H} mm${hub ? ` + ${hub} mm hub` : ''} (${cs}). Radial fins carry LED heat away; the T-class depends on it.`, prims: [cyl(r * 0.5, sink, MATS.al, 0, top - sink / 2, 0, 'y'), ...fins] },
    { node: 'body', name: 'Driver housing', step: 1, off: [0, 0, 0], shell: true, src: 'cat', desc: 'Flameproof / protected driver and terminal chamber.', prims: [cyl(r, body, MATS.al, 0, top - sink - body / 2, 0, 'y', r, 48)] },
    { node: 'leds', name: 'LED board', step: 2, off: [0, -0.6, 0], src: 'approx', desc: 'LED array; lumen package from the order code.', prims: [cyl(r * 0.8, 0.02, { c: '#f7f2d0' }, 0, top - sink - body - 0.01, 0, 'y')] },
    { node: 'lens', name: 'Glass lens', step: 3, off: [0, -1.2, 0], src: 'cat', desc: 'Toughened glass or polycarbonate lens; a guard is optional.', prims: [cyl(r * 0.92, h - sink - body, GLASS, 0, -h / 2 + (h - sink - body) / 2, 0, 'y', r * 0.7, 48)] },
    ...(hub ? [{ node: 'hub', name: 'Pendant hub', step: 4, off: [0, 1.2, 0] as [number, number, number], src: 'cat' as const, desc: `Pendant hub, ${hub} mm (catalogue), threaded for the conduit; ceiling, wall, stanchion and cone adapters change it.`, prims: [cyl(r * 0.28, hb, MATS.al, 0, top + hb / 2, 0, 'y')] }] : []),
  ]
}

/* ---------------- exact-size enclosures ----------------
 * Built from one catalogue size row: w = front-view width, h = front-view height, d = depth, all mm, as read
 * from the dimension drawing. Parts marked env together fill exactly w x h x d (checked by a test); fixing
 * lugs, glands, hubs and operators stand outside it, as on the drawing. */
export type Sz = { id: string; w: number; h: number; d: number; cu?: number; co?: number; fx?: number[]; wo?: number; areas?: number; n?: number; lug?: number; pns?: string[] }
const fixHoles = (fx: number[] | undefined, w: number, h: number, z: number): Prim[] => {
  const [a, b] = fx && fx.length === 2 ? [fx[0] * U, fx[1] * U] : [w * 0.8, h * 0.8]
  if (a > w || b > h) return [] // fixing centres outside the body: drawn as external lugs instead
  return [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => cyl(0.035, 0.02, BLK, sx * a / 2, sy * b / 2, z, 'z'))
}
const extLugs = (s: Sz, h: number, z: number, m: Mat): Prim[] => {
  if (!s.wo) return []
  const wo = s.wo * U, b = (s.fx?.[1] ?? s.h * 0.8) * U
  return [-1, 1].flatMap(sx => [-1, 1].map(sy => box((wo - s.w * U) / 2, 0.16, 0.03, m, sx * (s.w * U / 2 + (wo - s.w * U) / 4), sy * Math.min(b / 2, h / 2 - 0.08), z)))
}

export type StPlan = { glands: { thread: string; od: number }[]; labels?: string[]; lamps?: string[]; span?: number[]; metal?: boolean }
// bottom-wall glands of a configured station, spaced across the width, each with its cable
function stGlands(plan: StPlan, w: number, h: number, zb: number, bd: number): Part {
  const n = plan.glands.length, sp = Math.min(0.42, (w - 0.1) / n), col = plan.metal ? BRASS : BLK
  const prims: Prim[] = plan.glands.flatMap((g, i) => {
    const x = -sp * (n - 1) / 2 + sp * i, r = thD(g.thread) * U / 2, c = Math.max(0.03, g.od * U / 2)
    const zz = zb + Math.min(0, bd * 0.1)
    return [cyl(r * 1.35, 0.04, col, x, -h / 2 - 0.02, zz, 'y'), cyl(r * 1.15, 0.12, col, x, -h / 2 - 0.1, zz, 'y', undefined, 6), cyl(r * 1.05, 0.08, col, x, -h / 2 - 0.2, zz, 'y'), cyl(c, 0.9, { c: '#2a2f36', r: 0.7 }, x, -h / 2 - 0.68, zz, 'y')]
  })
  return { node: 'gland', name: `Cable entries (${n})`, step: 3, off: [0, -0.9, 0], src: 'approx', desc: `${n} glands in the bottom wall: ${plan.glands.map(g => `${g.thread} for OD ${g.od} mm`).join(', ')}. Thread sizes and counts follow the catalogue limits for this enclosure.`, prims }
}
// read off the catalogue photos per family: cover screws, raised collars round the operators, rear mounting plate
export type StDz = { screws?: 4 | 2; pods?: boolean; plate?: boolean }
export function stationX(s: Sz, ops: Op[], mat: string, name: string, plan?: StPlan, dz?: StDz): Part[] {
  const w = s.w * U, h = s.h * U, d = s.d * U, m = MATS[mat] ?? MATS.pa
  const bd = d * 0.68, cd = d - bd, t = Math.min(0.04, w * 0.05)
  const back = -d / 2, zb = back + bd / 2, zc = back + bd + cd / 2, front = d / 2
  // a meter takes two mounting areas; every other component one
  const sl = ops.map((o, i) => plan?.span?.[i] ?? (o === 'AM72' ? 2 : 1)), st = sl.map((_, i) => sl.slice(0, i).reduce((a, b) => a + b, 0))
  const n = Math.max(1, sl.reduce((a, b) => a + b, 0)), pitch = (h - 0.12) / n
  const yAt = (i: number) => h / 2 - 0.06 - pitch * (st[i] + sl[i] / 2)
  const metal = mat === 'ss' || mat === 'al'
  const P: Part[] = [
    { node: 'body', name: 'Enclosure base', step: 0, off: [0, 0, 0], shell: true, env: true, src: 'cat', prims: tub(w, h, bd, t, m, zb),
      desc: `${name}: ${s.w} mm wide x ${s.h} mm high x ${s.d} mm deep (catalogue drawing). ${metal ? 'Metal body with external earth.' : 'Impact-resistant polyamide, black; surface resistance below 1e9 ohm so it cannot hold a static charge.'}` },
    { node: 'fix', name: s.wo ? 'External fixing lugs' : 'Fixing holes', step: 0, off: [0, 0, -0.8], src: 'cat', desc: s.fx ? `Fixing centres ${s.fx[0]} x ${s.fx[1]} mm (catalogue, X dimensions).` : 'Fixing points.', prims: s.wo ? extLugs(s, h, back + 0.015, SS) : fixHoles(s.fx, w, h, back + t + 0.012) },
    { node: 'rail', name: 'Moulded mounting rail', step: 1, off: [-1.2, 0, 0.3], src: 'approx', desc: 'Rail in the base. Built-in components snap on; notches stop them twisting.', prims: [box(w * 0.55, h - 0.16, 0.03, GREY, 0, 0, back + t + 0.03)] },
    { node: 'contacts', name: 'Flameproof contact elements', step: 2, off: [1.4, 0, 0.5], src: 'approx', desc: 'Each built-in component has its own Ex d contact element (switch block), so sparks stay inside a flameproof chamber while the enclosure is Ex e.',
      prims: ops.flatMap((o, i) => (o === 'BLV' || o === 'AM72' ? [] : [box(w * 0.42, Math.min(pitch * 0.7, 0.3), bd * 0.5, WHITE, 0, yAt(i), zb + bd * 0.05)])) },
    { node: 'terminals', name: 'Terminals and earth', step: 2, off: [-1.4, -0.5, 0.5], src: 'approx', desc: 'Ex e terminals and the protective-earth terminal.', prims: [0, 1, 2].map(i => box(0.05, 0.1, 0.1, i === 2 ? PE : BLUE, -w * 0.22 + i * 0.065, -h / 2 + 0.12, zb)) },
    plan?.glands.length ? stGlands(plan, w, h, zb, bd) : { node: 'gland', name: 'Cable entry', step: 3, off: [0, -0.9, 0], src: 'approx', desc: 'Cable gland in the bottom wall (M20 / M25 by order); it stands outside the catalogue body size.',
      prims: [cyl(0.15, 0.05, BLK, 0, -h / 2 - 0.025, zb, 'y'), cyl(0.12, 0.14, BLK, 0, -h / 2 - 0.12, zb, 'y'), cyl(0.1, 0.06, BLK, 0, -h / 2 - 0.22, zb, 'y', 0.08)] },
    { node: 'cover', name: 'Cover', step: 5, off: [0, 0, 1.6], shell: true, env: true, src: 'cat', desc: 'Cover with the operator openings.', prims: [box(w, h, t, m, 0, 0, front - t / 2), ...ring(w, h, t, cd - t, m, zc - t / 2)] },
    ...ops.map((o, i): Part => {
      const sc = Math.min(0.8, Math.min(w, pitch) / 0.42), lb = plan?.labels?.[i], y = yAt(i) + (lb && o !== 'AM72' ? pitch * 0.1 : 0)
      let pr = operator(o, y, dz?.pods ? front + 0.05 : front, sc)
      const lc = plan?.lamps?.[i]
      if (o === 'SIL' && lc) pr = pr.map((p, k) => (k === 1 ? { ...p, mat: { ...p.mat, c: lc } } : p))
      if (lb) pr = [...pr, plate(lb, Math.min(w * 0.78, 0.9), Math.min(0.07, pitch * 0.2), 0, yAt(i) - pitch * sl[i] * 0.36, front + 0.006)]
      return { node: `op${i}`, name: `${OPS.find(x => x[0] === o)?.[1] ?? o} (area ${st[i] + 1}${sl[i] > 1 ? '-' + (st[i] + sl[i]) : ''})`, step: 6, off: [0, 0, 2.6], src: 'approx', desc: OPDESC[o] + (lb ? ` Label: ${lb}.` : ''), prims: pr }
    }),
    { node: 'label', name: 'Label and marking', step: 7, off: [0, 0.6, 2.4], src: 'approx', desc: 'Type label with the marking for the fitted components.', prims: [plate(s.id, Math.min(w * 0.8, 0.9), 0.08, 0, -h / 2 + 0.07, front + 0.006)] },
  ]
  if (dz?.pods) P.push({ node: 'pods', name: 'Operator collars', step: 5, off: [0, 0, 2], src: 'cat', desc: 'Each operator sits in a raised moulded collar on the cover; two pushbuttons share one oval collar (catalogue photos).',
    prims: ops.map((o, i) => box(Math.min(w * 0.86, o === 'DDT' ? w * 0.86 : w * 0.6), Math.min(pitch * sl[i] * 0.82, 0.5), 0.05, { c: '#1d1d1d', r: 0.6 }, 0, yAt(i), front + 0.025)) })
  if (dz?.screws) {
    const pts: [number, number][] = dz.screws === 4 ? [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b]) => [a * (w / 2 - 0.07), b * (h / 2 - 0.07)]) : [1, -1].map(b => [w / 2 - 0.08, b * (h / 2 - 0.14)])
    P.push({ node: 'screws', name: `Cover screws (${pts.length})`, step: 6, off: [0, 0, 2.3], src: 'cat', desc: dz.screws === 4 ? 'Four captive cover screws, one in each corner (catalogue photos).' : 'Two cover screws on the opening side of the lid (catalogue photos).', prims: pts.map(([x, y]) => cyl(0.045, 0.025, SS, x, y, front + 0.012)) })
  }
  if (dz?.plate) P.push({ node: 'mplate', name: 'Rear mounting plate', step: 0, off: [0, 0, -1.4], src: 'approx', desc: 'Moulded plate fixed to the wall first; the station hooks onto it and is screwed down (catalogue photo; size approximate).',
    prims: [box(w * 0.9, h * 0.96, 0.025, { c: '#222', r: 0.7 }, 0, 0, back - 0.02), ...[-1, 1].flatMap(sx => [-1, 1].map(sy => box(0.06, 0.12, 0.05, { c: '#222', r: 0.7 }, sx * w * 0.35, sy * h * 0.42, back - 0.05)))] })
  return P.filter(p => p.prims.length)
}

export type Entry = { face: 'W' | 'Y' | 'X' | 'Z'; thread: string }
// nominal thread diameter in mm (M20 -> 20)
const thD = (t: string) => +t.slice(1) || 20
export type JbDz = { module?: number; bosses?: boolean; joints?: boolean; plates?: boolean; door?: boolean; locks?: number; ears?: boolean; earth?: boolean; canopy?: boolean; pe?: boolean }
export function jboxX(s: Sz, mat: string, name: string, entries?: Entry[], dz?: JbDz): Part[] {
  const w = s.w * U, h = s.h * U, d = s.d * U, m = MATS[mat] ?? MATS.grp
  const cd = s.co ? s.co * U : Math.min(d * 0.25, 0.4), bd = d - cd, t = Math.min(0.05, Math.min(w, h) * 0.04)
  const back = -d / 2, zb = back + bd / 2, front = d / 2
  const nT = s.n ?? 0
  // modules as drawn: one lid over n stacked square modules, screws at the corners and at every joint
  const nMod = dz?.module ? Math.max(1, Math.round(s.h / dz.module)) : 1
  const jointYs = Array.from({ length: nMod - 1 }, (_, k2) => -h / 2 + (h * (k2 + 1)) / nMod)
  const screwYs = [h / 2 - 0.08, ...(dz?.joints ? jointYs : []), -h / 2 + 0.08]
  const rails = h > 4 ? Math.max(1, Math.round(h / 2.7)) : 1, perRail = Math.max(4, Math.min(60, Math.floor((w - 0.3) / 0.06)))
  const tw = Math.min(0.06, (w - 0.3) / perRail)
  const termP: Prim[] = []
  for (let r = 0; r < rails; r++) {
    const y = rails === 1 ? 0 : h / 2 - (h / rails) * (r + 0.5)
    termP.push(box(w - 0.3, 0.035, 0.08, SS, 0, y, back + t + 0.04))
    for (let i = 0; i < perRail; i++) termP.push(box(tw * 0.9, Math.min(0.36, h * 0.3), Math.min(0.3, bd * 0.5), (i + 1) % 8 === 0 ? PE : BLUE, -(perRail - 1) * tw / 2 + i * tw, y, back + t + Math.min(0.2, bd * 0.35)))
  }
  const glands: Prim[] = []
  if (entries?.length) {
    // the chosen entries, evenly spread along each face at the body's mid-depth (positions indicative)
    for (const fc of ['W', 'Y', 'X', 'Z'] as const) {
      const on = entries.filter(e => e.face === fc), n = on.length
      if (!n) continue
      const horiz = fc === 'W' || fc === 'Y', len = (horiz ? w : h) - 0.24, sgn = fc === 'W' || fc === 'X' ? 1 : -1
      on.forEach((e, i) => {
        const r = thD(e.thread) * U / 2, a = -len / 2 + (len * (i + 0.5)) / n
        const at = (o: number): [number, number] => (horiz ? [a, sgn * (h / 2 + o)] : [sgn * (w / 2 + o), a])
        const ax = horiz ? 'y' : 'x'
        glands.push(cyl(r * 1.25, 0.04, BLK, ...at(0.02), zb, ax), cyl(r, r * 1.6, BLK, ...at(0.04 + r * 0.8), zb, ax), cyl(r * 0.8, r, BLK, ...at(0.04 + r * 2.1), zb, ax, r * 0.6))
      })
    }
  } else {
    const ng = Math.max(1, Math.min(8, Math.floor(w / 0.45)))
    for (let i = 0; i < ng; i++) { const x = -((ng - 1) * 0.4) / 2 + i * 0.4; glands.push(cyl(0.13, 0.05, BLK, x, -h / 2 - 0.025, zb, 'y'), cyl(0.1, 0.14, BLK, x, -h / 2 - 0.11, zb, 'y'), cyl(0.085, 0.06, BLK, x, -h / 2 - 0.21, zb, 'y', 0.07)) }
  }
  // wall brackets as photographed: bent stainless lugs welded to the sides, a slotted hole in each
  const earY = Math.min(h / 2 - 0.12, (s.fx?.[1] ?? s.h * 0.8) * U / 2)
  const ears: Prim[] = dz?.ears ? [-1, 1].flatMap(sx => [-1, 1].flatMap(sy => [box(0.2, 0.14, 0.02, SS, sx * (w / 2 + 0.1), sy * earY, back + 0.02), box(0.02, 0.14, 0.12, SS, sx * (w / 2 + 0.01), sy * earY, back + 0.07), cyl(0.035, 0.03, BLK, sx * (w / 2 + 0.13), sy * earY, back + 0.02)])) : []
  const door = !!dz?.door
  const parts: Part[] = [
    { node: 'body', name: 'Enclosure body', step: 0, off: [0, 0, 0], shell: true, env: true, src: 'cat', prims: tub(w, h, bd, t, m, zb), desc: `${name}: ${s.w} mm wide x ${s.h} mm high x ${s.d} mm deep (catalogue drawing). ${mat === 'ss' ? 'Stainless steel, IP66.' : mat === 'al' ? 'Light-alloy die casting.' : 'Glass-fibre reinforced polyester, black.'}` },
    ears.length ? { node: 'fix', name: 'Wall brackets', step: 0, off: [0, 0, -0.8], src: 'cat', desc: `Bent stainless brackets welded to the sides, top and bottom, each with a slotted hole${s.fx ? `; fixing centres ${s.fx[0]} x ${s.fx[1]} mm (catalogue)` : ''} (catalogue photos).`, prims: ears }
      : { node: 'fix', name: s.wo ? 'External fixing lugs' : 'Fixing holes', step: 0, off: [0, 0, -0.8], src: 'cat', desc: s.fx ? `Fixing centres ${s.fx[0]} x ${s.fx[1]} mm (catalogue).` : 'Fixing holes or welded lugs (centres in the catalogue row).', prims: s.wo ? extLugs(s, h, back + 0.015, SS) : fixHoles(s.fx, w, h, back + t + 0.012) },
    { node: 'terminals', name: `Rail with Ex e terminals${nT ? ` (up to ${nT})` : ''}`, step: 1, off: [0, 0, 0.7], src: 'approx', desc: `Certified Ex e terminals on ${rails} rail${rails > 1 ? 's' : ''}${nT ? `; the catalogue allows up to ${nT} terminals of 2.5 mm2 in this size` : ''}. The certificate limits terminals and current because both make heat (T-class).`, prims: termP },
    { node: 'glands', name: entries?.length ? `Cable entries (${entries.length})` : 'Cable glands', step: 2, off: [0, -1.1, 0], src: 'approx', desc: entries?.length ? `${entries.length} entries as sized from the inquiry: ${(['W', 'Y', 'X', 'Z'] as const).map(fc => { const c: Record<string, number> = {}; entries.filter(e => e.face === fc).forEach(e => (c[e.thread] = (c[e.thread] ?? 0) + 1)); return Object.keys(c).length ? `${fc} face ${Object.entries(c).map(([t, n]) => n + ' x ' + t).join(' + ')}` : '' }).filter(Boolean).join('; ')}. Counts are within the catalogue maximum per face; positions are indicative and the glands stand outside the catalogue body size.` : 'Glands drilled to order in the drilling area; they stand outside the catalogue body size.', prims: glands },
    { node: 'gasket', name: 'Lid gasket', step: 3, off: [0, 0, 1.2], shell: true, src: 'approx', desc: 'Seal that keeps IP66.', prims: ring(w - 0.02, h - 0.02, t, 0.015, ORANGE, back + bd - 0.008) },
    { node: 'lid', name: door ? 'Hinged door' : nMod > 1 ? `Lid (${nMod} modules)` : 'Lid', step: 4, off: door ? [-(w + 0.5), 0, 0.6] : [0, 0, 2], shell: true, env: true, src: 'cat', desc: door ? 'Door hinged on one side, closing on the gasket; it swings open for wiring (catalogue photos).' : nMod > 1 ? `One lid over ${nMod} stacked modules; the lines across it mark the module joints (catalogue drawing).` : 'Lid closing the terminal space.',
      prims: [box(w, h, cd, m, 0, 0, front - cd / 2), ...jointYs.map(y => box(w * 0.98, 0.02, 0.012, BLK, 0, y, front + 0.004)), ...(dz?.bosses ? screwYs.flatMap(y => [-1, 1].map(sx => cyl(0.09, 0.03, m, sx * (w / 2 - 0.08), y, front + 0.012, 'z', undefined, 24))) : [])] },
    door ? { node: 'screws', name: `Door lock${(dz?.locks ?? 1) > 1 ? 's' : ''} (${dz?.locks ?? 1})`, step: 4, off: [-(w + 0.5), 0, 0.9], src: 'cat', desc: 'Quarter-turn lock on the opening side of the door, opened with a tool (catalogue photos).', prims: Array.from({ length: dz?.locks ?? 1 }, (_, k) => { const n = dz?.locks ?? 1, y = n === 1 ? 0 : h / 2 - h * (k + 0.5) / n; return [cyl(0.07, 0.03, SS, w / 2 - 0.16, y, front + 0.015), box(0.08, 0.016, 0.012, BLK, w / 2 - 0.16, y, front + 0.032)] }).flat() } :
    { node: 'screws', name: `Captive lid screws (${screwYs.length * 2})`, step: 4, off: [0, 0, 2.3], src: dz ? 'cat' : 'approx', desc: dz ? `Captive lid screws in round bosses at the corners${dz.joints && nMod > 1 ? ' and at every module joint' : ''}, both sides (catalogue drawing).` : 'Captive stainless lid screws; the heads sit proud of the lid face.', prims: screwYs.flatMap(y => [-1, 1].map(sx => cyl(0.04, 0.02, SS, sx * (w / 2 - 0.08), y, front + 0.03))) },
    ...(dz?.plates ? [{ node: 'plates', name: 'Flanged gland plates', step: 2, off: [0, -0.8, 0] as [number, number, number], src: 'cat' as const, desc: 'Flanged gland plates on the walls carry the cable entries; drawn dashed in the catalogue because they are fitted to order and add to the outside size.', prims: [box(w * 0.86, 0.04, bd * 0.8, m, 0, -h / 2 - 0.02, zb), box(w * 0.86, 0.04, bd * 0.8, m, 0, h / 2 + 0.02, zb)] }] : []),
    { node: 'label', name: 'Marking label', step: 5, off: door ? [-(w + 0.5), 0.3, 0.9] : [0, 0.5, 2.4], src: 'approx', desc: 'Ex marking label.', prims: [plate(s.id, Math.min(1.2, w * 0.6), 0.1, 0, h / 2 - 0.12, front + 0.006)] },
  ]
  if (door) parts.push({ node: 'hinges', name: 'Hinges', step: 4, off: [0, 0, 0.3], src: 'cat', desc: 'Hinges along the left edge carry the door (catalogue photos).', prims: [-1, 1].map(sy => cyl(0.03, Math.min(0.3, h * 0.2), SS, -w / 2 - 0.02, sy * h * 0.32, front - cd / 2, 'y')) })
  if (dz?.canopy) parts.push({ node: 'canopy', name: 'Drip lip', step: 0, off: [0, 0.8, 0], src: 'cat', desc: 'The top edge of the body is folded forward over the door so rain runs off past the seal (catalogue photos).', prims: [box(w + 0.04, 0.03, cd + 0.1, m, 0, h / 2 + 0.015, front - cd / 2 + 0.05)] })
  if (dz?.earth) parts.push({ node: 'earth', name: 'External earth stud', step: 3, off: [0.8, 0, 0], src: 'cat', desc: 'External earth stud on the side wall, for the bonding conductor (catalogue photos).', prims: [cyl(0.028, 0.12, BRASS, w / 2 + 0.06, -h / 2 + Math.min(0.25, h * 0.25), zb, 'x'), cyl(0.05, 0.03, BRASS, w / 2 + 0.03, -h / 2 + Math.min(0.25, h * 0.25), zb, 'x', undefined, 6)] })
  const nPe = Math.max(4, Math.round(h * 4))
  if (dz?.pe) parts.push({ node: 'pe', name: 'PE bar', step: 1, off: [-0.8, 0, 0.6], src: 'cat', desc: 'Protective-earth bar standing along the left wall, with its link wire to the earth stud (catalogue photos).', prims: [box(0.06, h * 0.72, 0.05, BLK, -w / 2 + t + 0.08, 0, back + t + 0.06), ...Array.from({ length: nPe }, (_, k) => cyl(0.018, 0.03, SS, -w / 2 + t + 0.08, -h * 0.34 + (h * 0.68 * k) / (nPe - 1), back + t + 0.1))] })
  return parts
}

// Flameproof (Ex d) box from its OUTSIDE size: flange and cover fill w x h, the body sits behind them
export type ExdDz = { mount: 'bars' | 'lugs'; pitchX: number; pitchY: number; boss?: boolean; oring?: boolean; taper?: number; hex?: boolean; round?: boolean; corner?: boolean; ribs?: boolean; lug?: number }
export function exdX(s: Sz, mat: string, name: string, dz?: ExdDz): Part[] {
  const lug = (s.lug ?? dz?.lug ?? 0) * U
  const w = s.w * U, h = s.h * U, d = s.d * U, m = MATS[mat] ?? MATS.al
  const bars = dz?.mount === 'bars'
  const hb = bars ? h : h - 2 * lug // body height without the top / bottom lugs
  const cvt = Math.min(0.3, d * 0.18), fl = Math.min(0.25, Math.min(w, hb) * 0.07), flt = Math.min(0.25, d * 0.12)
  const back = -d / 2, front = d / 2, bodyD = d - cvt - flt
  const zb = back + bodyD / 2, zf = back + bodyD + flt / 2, zc = front - cvt / 2
  const bolts: Prim[] = []
  const hr = 0.05, seg = dz?.hex ? 6 : undefined
  if (dz?.corner) {
    // as photographed: a bolt in a round boss at every corner, more along the edges on the larger sizes
    const nx = Math.max(1, Math.round((w - fl) / (dz.pitchX * U))), ny = Math.max(1, Math.round((hb - fl) / (dz.pitchY * U)))
    for (let i = 0; i <= nx; i++) for (const sy of [-1, 1]) bolts.push(cyl(hr, 0.06, SS, -w / 2 + fl / 2 + (i * (w - fl)) / nx, sy * (hb / 2 - fl / 2), front + 0.03, 'z', undefined, seg))
    for (let i = 1; i < ny; i++) for (const sx of [-1, 1]) bolts.push(cyl(hr, 0.06, SS, sx * (w / 2 - fl / 2), -hb / 2 + fl / 2 + (i * (hb - fl)) / ny, front + 0.03, 'z', undefined, seg))
  } else if (dz?.round) {
    bolts.push(cyl(0.035, 0.05, SS, Math.min(w, hb) * 0.46, -Math.min(w, hb) * 0.1, front + 0.02))
  } else if (dz) {
    // as drawn: no bolt at the corners, the edges evenly pitched (catalogue drawing, read per family)
    const nx = Math.max(2, Math.round((w * 0.62) / (dz.pitchX * U)) + 1), ny = Math.max(2, Math.round((hb * 0.84) / (dz.pitchY * U)) + 1)
    for (let i = 0; i < nx; i++) for (const sy of [-1, 1]) bolts.push(cyl(hr, 0.06, SS, -w * 0.31 + (i * w * 0.62) / (nx - 1), sy * (hb / 2 - fl / 2), front + 0.03, 'z', undefined, seg))
    for (let i = 0; i < ny; i++) for (const sx of [-1, 1]) bolts.push(cyl(hr, 0.06, SS, sx * (w / 2 - fl / 2), -hb * 0.42 + (i * hb * 0.84) / (ny - 1), front + 0.03, 'z', undefined, seg))
  } else {
    const nx = Math.max(2, Math.round(w / 0.9)), ny = Math.max(2, Math.round(hb / 0.9))
    for (let i = 0; i <= nx; i++) for (const sy of [-1, 1]) bolts.push(cyl(0.045, 0.05, SS, -w / 2 + fl / 2 + (i * (w - fl)) / nx, sy * (hb / 2 - fl / 2), front + 0.025))
    for (let i = 1; i < ny; i++) for (const sx of [-1, 1]) bolts.push(cyl(0.045, 0.05, SS, sx * (w / 2 - fl / 2), -hb / 2 + fl / 2 + (i * (hb - fl)) / ny, front + 0.025))
  }
  // body: drawn tapering to the back when the drawing shows it (two steps of the tub)
  const tp = dz?.taper ?? 0, bt = Math.max(0.08, fl * 0.6), bw = w - fl, bh = hb - fl
  const bodyP: Prim[] = tp ? [...tub(bw * (1 - tp), bh * (1 - tp), bodyD / 2, bt, m, back + bodyD / 4), ...ring(bw, bh, bt, bodyD / 2, m, back + bodyD * 0.75)] : tub(bw, bh, bodyD, bt, m, zb)
  const mountP: Prim[] = bars
    ? [-1, 1].flatMap(sy => [box(w * 1.16, 0.12, 0.05, m, 0, sy * hb * 0.4, back - 0.025), ...[-1, 1].map(sx => cyl(0.042, 0.055, BLK, sx * w * 0.545, sy * hb * 0.4, back - 0.025))])
    : lug ? [-1, 1].map(sy => box(w * 0.5, lug, 0.06, m, 0, sy * (hb / 2 + lug / 2), back + 0.03)) : []
  const learned = dz ? ' Construction as read off the catalogue drawing.' : ''
  const nDev = Math.max(2, Math.min(12, Math.floor((w - 2 * fl) * 0.75 / 0.2)))
  return [
    { node: 'body', name: 'Body', step: 0, off: [0, 0, 0], shell: true, env: true, src: 'cat', desc: `${name}: outside ${s.w} mm wide x ${s.h} mm high x ${s.d} mm deep (catalogue). Thick cast walls contain an internal explosion; the wide machined joint (flame path) cools escaping gas below ignition temperature.${learned}`,
      prims: [...bodyP, ...ring(w, hb, fl, flt, m, zf)] },
    ...(mountP.length ? [{ node: 'mount', name: bars ? 'Mounting bars' : 'Mounting lugs', step: 0, off: [0, 0, -0.9] as [number, number, number], src: (dz ? 'cat' : 'approx') as 'cat' | 'approx', desc: bars ? 'Two bars across the back, top and bottom, standing out past the body with a fixing hole at each end (catalogue drawing).' : 'Cast lugs for wall or frame mounting.', prims: mountP }] : []),
    { node: 'plate', name: 'Mounting plate', step: 1, off: [0, 0, 0.8], src: 'approx', desc: 'Mounting plate that carries rails and devices.', prims: [box((w - 2 * fl) * 0.85, (hb - 2 * fl) * 0.85, 0.03, { c: '#d9dde0', m: 0.4 }, 0, 0, back + 0.12)] },
    { node: 'devices', name: 'DIN rail and devices', step: 2, off: [0, 0, 1.4], src: 'approx', desc: 'Breakers, terminals or a starter inside; the whole box is the explosion barrier.',
      prims: [box((w - 2 * fl) * 0.75, 0.05, 0.05, SS, 0, hb * 0.12, back + 0.17), ...Array.from({ length: nDev }, (_, i) => box(0.17, Math.min(0.5, hb * 0.3), Math.min(0.45, bodyD * 0.6), WHITE, -((nDev - 1) * 0.2) / 2 + i * 0.2, hb * 0.12, back + 0.2 + Math.min(0.45, bodyD * 0.6) / 2))] },
    { node: 'hubs', name: 'Entries', step: 3, off: [0, -1.2, 0], src: 'approx', desc: 'Threaded entries drilled and tapped to the arrangement ordered; they stand outside the catalogue body size.', prims: [cyl(0.18, 0.18, m, 0, -hb / 2 - 0.09, zb, 'y'), cyl(0.12, 0.05, BLK, 0, -hb / 2 - 0.2, zb, 'y')] },
    ...(dz?.oring ? [{ node: 'oring', name: 'O-ring', step: 4, off: [0, 0, 1.8] as [number, number, number], shell: true, src: 'cat' as const, desc: 'O-ring in a groove in the cover face, outside the flame path: it keeps water out and is not part of the explosion protection (catalogue section drawing).', prims: ring(w - fl * 0.5, hb - fl * 0.5, 0.025, 0.02, BLK, front - cvt - 0.005) }] : []),
    dz?.round ? { node: 'cover', name: 'Round screwed cover', step: 4, off: [0, 0, 2.2], shell: true, env: true, src: 'cat', desc: 'A square front frame carries a large round cover screwed in on a fine thread: the thread is the flame path, so no bolts are needed. The operating spindle and an indicator sit on the cover (catalogue photos). Keep the thread clean and greased, never damaged.',
      prims: [box(w, hb, cvt * 0.45, m, 0, 0, front - cvt * 0.78), cyl(Math.min(w, hb) * 0.45, cvt, { c: '#1b1c1e', r: 0.45 }, 0, 0, zc, 'z', undefined, 64), cyl(Math.min(w, hb) * 0.47, cvt * 0.3, m, 0, 0, front - cvt * 0.45, 'z', undefined, 64)] } :
    { node: 'cover', name: 'Bolted cover', step: 4, off: [0, 0, 2.2], shell: true, env: true, src: 'cat', desc: `Flat cover with a matching machined face${dz?.boss ? ' and a raised panel inside the bolt ring' : ''}${dz?.ribs ? ', cast cooling ribs across its top and bottom bands' : ''}. Never paint, gasket or damage the flame path; every bolt must be fitted.`,
      prims: [box(w, hb, cvt, m, 0, 0, zc), ...(dz?.boss ? [box(w - 3.2 * fl, hb - 3.2 * fl, cvt * 0.4, m, 0, 0, front + cvt * 0.2)] : []),
        ...(dz?.corner ? [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b]) => cyl(fl * 0.55, 0.03, m, a * (w / 2 - fl / 2), b * (hb / 2 - fl / 2), front + 0.015, 'z', undefined, 32)) : []),
        ...(dz?.ribs ? [-1, 1].flatMap(sy => Array.from({ length: 4 }, (_, k) => box(w * 0.5, 0.022, 0.025, m, 0, sy * (hb / 2 - fl * 0.9 - k * 0.055), front + 0.012))) : [])] },
    ...(dz?.round ? [{ node: 'spindle', name: 'Operating spindle and indicator', step: 5, off: [0, 0, 3.2] as [number, number, number], src: 'cat' as const, desc: 'The switch inside is worked through the cover by a spindle and handle; a red and green indicator shows its state (catalogue photos).',
      prims: [cyl(0.09, 0.1, SS, Math.min(w, hb) * 0.18, Math.min(w, hb) * 0.1, front + 0.05), box(0.05, 0.28, 0.04, BLK, Math.min(w, hb) * 0.18, Math.min(w, hb) * 0.1 - 0.14, front + 0.11), box(0.12, 0.07, 0.02, RED, -Math.min(w, hb) * 0.05, Math.min(w, hb) * 0.05, front + 0.01)] }] : []),
    { node: 'bolts', name: dz?.round ? 'Cover locking screw' : dz?.hex ? `Hex-head cover bolts (${bolts.length})` : 'Cover bolts', step: 5, off: [0, 0, 2.8], src: dz ? 'cat' : 'approx', desc: dz?.round ? 'A locking screw stops the round cover being unscrewed by hand.' : dz?.corner ? `${bolts.length} cover bolts: one in each corner boss, the rest evenly along the edges on the larger sizes. All must be fitted.` : dz ? `${bolts.length} hex-head bolts through the cover flange into tapped holes in the body, evenly pitched along each edge, none at the corners (as drawn). All must be fitted.` : 'Stainless cover bolts, all fitted.', prims: bolts },
    { node: 'label', name: 'Marking label', step: 5, off: [0, 0.5, 2.6], src: 'approx', desc: 'Ex d marking label.', prims: [plate(s.id, Math.min(1.2, w * 0.5), 0.1, 0, hb / 2 - fl - 0.1, front + (dz?.boss ? cvt * 0.4 + 0.006 : 0.006))] },
  ]
}

// Ex e distribution (GHG 600): mounting areas stacked, each with an actuating flap. With a plan from the
// DB designer the GHG 622 modules are drawn at their catalogue widths (36 / 54 / 72 / 106 mm) per 213 mm area.
export type DbPlan3D = { areaW: number; rows: { inc?: string; mods: { w: number; poles: number; label: string; aux: boolean }[] }[]; glands: { thread: string; od?: number }[]; metal: boolean }
const MODC: Mat = { c: '#e9e8e2', r: 0.55 }
export function distX(s: Sz, mat: string, name: string, plan?: DbPlan3D): Part[] {
  const w = s.w * U, h = s.h * U, d = s.d * U, m = MATS[mat] ?? MATS.grp
  const areas = Math.max(1, s.areas ?? 1), cd = Math.min(0.35, d * 0.25), bd = d - cd, t = 0.05
  const back = -d / 2, zb = back + bd / 2, front = d / 2
  const mod = h / areas
  const flaps: Prim[] = [], mcbs: Prim[] = [], rails: Prim[] = [], incP: Prim[] = []
  const mh = Math.min(1.66, mod * 0.62), md = Math.min(1.14, bd - t - 0.02), zm = back + t + md / 2
  for (let i = 0; i < areas; i++) {
    const y = h / 2 - mod * (i + 0.5)
    flaps.push(box(w * 0.86, Math.min(0.9, mod * 0.32), 0.04, { c: '#3b3f44', r: 0.5 }, 0, y + mod * 0.18, front + 0.02), box(w * 0.7, Math.min(0.3, mod * 0.1), 0.012, GLASS, 0, y + mod * 0.18, front + 0.045))
    if (!plan) {
      const nm = Math.max(1, Math.floor((w * 0.8) / 0.18))
      for (let k = 0; k < nm; k++) mcbs.push(box(0.17, Math.min(0.85, mod * 0.3), Math.min(0.7, bd * 0.6), { c: '#e7e7e2' }, -((nm - 1) * 0.18) / 2 + k * 0.18, y + mod * 0.18, back + t + Math.min(0.7, bd * 0.6) / 2))
      continue
    }
    const row = plan.rows[i]
    if (!row) continue
    const aw = plan.areaW * U
    rails.push(box(aw, 0.35, 0.075, SS, 0, y, back + t + 0.04))
    if (row.inc) { incP.push(box(aw * 0.96, mh, md, MODC, 0, y, zm), box(aw * 0.3, 0.3, 0.2, row.inc === 'switch' ? RED : BLK, 0, y, zm + md / 2 + 0.1), plate(row.inc === 'switch' ? 'MAIN 40A' : 'NH00', aw * 0.4, 0.14, 0, y - mh * 0.32, zm + md / 2 + 0.007)); continue }
    let x = -aw / 2
    for (const q of row.mods) {
      const mw = q.w * U, cx = x + mw / 2
      mcbs.push(box(mw * 0.97, mh, md, MODC, cx, y, zm), box(Math.min(mw * 0.6, 0.3), 0.12, 0.18, BLK, cx, y + mh * 0.08, zm + md / 2 + 0.09),
        plate(q.label, Math.min(mw * 0.8, 0.5), 0.12, cx, y - mh * 0.3, zm + md / 2 + 0.007),
        ...Array.from({ length: q.poles }, (_, k) => [-1, 1].map(sy => cyl(0.045, 0.06, SS, cx - mw / 2 + (mw * (k + 0.5)) / Math.max(q.poles, q.aux ? q.poles + 1 : q.poles), y + sy * (mh / 2 - 0.12), zm + md / 2 + 0.01))).flat())
      x += mw
    }
  }
  // cable entries in the bottom wall, spread over the width, more rows across the depth when needed
  const glandP: Prim[] = [], cableP: Prim[] = []
  const gl = plan?.glands ?? []
  if (gl.length) {
    const big = Math.max(...gl.map(g => +g.thread.slice(1) * 1.3)) * U, len = w - 0.3
    const perRow = Math.max(1, Math.floor(len / (big * 1.1))), nRows = Math.ceil(gl.length / perRow)
    gl.forEach((g, i) => {
      const r = Math.floor(i / perRow), inRow = Math.min(perRow, gl.length - r * perRow), j = i - r * perRow
      const x = -len / 2 + (len * (j + 0.5)) / inRow, z = nRows === 1 ? zb : back + t + big / 2 + ((bd - t - big) * (r + 0.5)) / nRows
      const D = +g.thread.slice(1) * U
      const gm: Mat = plan!.metal ? { c: '#c8ccd0', m: 0.85, r: 0.25 } : { c: '#151515', r: 0.45 }
      glandP.push(cyl(D * 0.72, 0.13, gm, x, -h / 2 - 0.065, z, 'y', undefined, 6), cyl(D * 0.58, 0.22, gm, x, -h / 2 - 0.24, z, 'y', D * 0.46, 24))
      if (g.od) cableP.push(cyl(g.od * U / 2, 0.6, { c: '#2a2d31', r: 0.7 }, x, -h / 2 - 0.62, z, 'y', undefined, 18))
    })
  } else glandP.push(...[-1, 0, 1].map(i => cyl(0.16, 0.16, BLK, i * w * 0.3, -h / 2 - 0.08, zb, 'y')))
  const nMods = plan ? plan.rows.reduce((a, r) => a + r.mods.length, 0) : 0
  return [
    { node: 'body', name: 'Enclosure body', step: 0, off: [0, 0, 0], shell: true, env: true, src: 'cat', prims: tub(w, h, bd, t, m, zb), desc: `${name}: ${s.w} mm wide x ${s.h} mm high x ${s.d} mm deep (catalogue drawing), ${areas} mounting area${areas > 1 ? 's' : ''}.` },
    { node: 'fix', name: s.wo ? 'External fixing lugs' : 'Fixing holes', step: 0, off: [0, 0, -0.8], src: 'cat', desc: s.fx ? `Fixing centres ${s.fx[0]} x ${s.fx[1]} mm (catalogue).` : 'Fixing points.', prims: s.wo ? extLugs(s, h, back + 0.015, SS) : fixHoles(s.fx, w, h, back + t + 0.012) },
    ...(rails.length ? [{ node: 'rails', name: 'Rails', step: 1, off: [0, 0, 0.5], src: 'approx', desc: `One rail per ${plan!.areaW} mm mounting area (catalogue 2.6.19).`, prims: rails } as Part] : []),
    ...(incP.length ? [{ node: 'incomer', name: 'Incomer', step: 1, off: [0, 0, 1.2], src: 'approx', desc: 'Main switch 40 A 4-pole or NH 00 main fuse: one whole mounting area (catalogue 2.6.19); order number to confirm.', prims: incP } as Part] : []),
    { node: 'mcbs', name: plan ? `GHG 622 MCBs (${nMods})` : 'Ex d breakers on rails (GHG 61 / 62)', step: 2, off: [0, 0, 0.9], src: plan ? 'cat' : 'approx', desc: plan ? `Encapsulated Ex de MCB modules at their catalogue widths (module size 1-4 = 36 / 54 / 72 / 106 mm, 166 mm high per the module drawing); labels show characteristic and rating.` : 'Encapsulated breakers on a rail per mounting area; terminals below.', prims: mcbs },
    { node: 'glands', name: gl.length ? `Cable glands (${gl.length})` : 'Cable glands', step: 3, off: [0, -1.1, 0], src: gl.length ? 'cat' : 'approx', desc: gl.length ? 'Glands chosen from the catalogue clamping ranges by cable OD; bottom face, positions indicative (drilling to confirm).' : 'Glands in the bottom wall; outside the catalogue body size.', prims: glandP },
    ...(cableP.length ? [{ node: 'cables', name: 'Cables', step: 4, off: [0, -0.4, 0], src: 'approx', desc: 'Cables at the OD entered in the inquiry.', prims: cableP } as Part] : []),
    { node: 'cover', name: 'Cover', step: 5, off: plan ? [-(w + 0.6), 0, 0.8] : [0, 0, 1.8], shell: true, env: true, src: 'cat', desc: 'Cover; an actuating flap per mounting area lets the breakers be switched without opening it.', prims: [box(w, h, cd, m, 0, 0, front - cd / 2)] },
    { node: 'flaps', name: 'Actuating flaps', step: 6, off: plan ? [-(w + 0.6), 0, 1.2] : [0, 0, 2.4], src: 'approx', desc: 'Lockable flap with a window over each row of breakers.', prims: flaps },
  ]
}

export type Envelope = { w: number; h: number; d: number }
// outside size of the parts marked env, in mm, from the primitives' geometry
export function envelope(parts: Part[]): Envelope {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity
  for (const p of parts) if (p.env) for (const q of p.prims) {
    let ex = 0, ey = 0, ez = 0
    if (q.t === 'box') [ex, ey, ez] = [q.s[0] / 2, q.s[1] / 2, q.s[2] / 2]
    else if (q.t === 'cyl') { const r = Math.max(q.r, q.r2 ?? 0); [ex, ey, ez] = q.ax === 'x' ? [q.h / 2, r, r] : q.ax === 'y' ? [r, q.h / 2, r] : [r, r, q.h / 2] }
    else continue
    x0 = Math.min(x0, q.p[0] - ex); x1 = Math.max(x1, q.p[0] + ex); y0 = Math.min(y0, q.p[1] - ey); y1 = Math.max(y1, q.p[1] + ey); z0 = Math.min(z0, q.p[2] - ez); z1 = Math.max(z1, q.p[2] + ez)
  }
  const r = (v: number) => Math.round(v / U * 10) / 10
  return { w: r(x1 - x0), h: r(y1 - y0), d: r(z1 - z0) }
}

// GboX GRP terminal box, modelled on the catalogue photos and drawing: rounded body with solid corner bosses
// (captive lid screws, fixing outside the seal), red silicone gasket, black lid, brass earth plate lining the
// entry faces for metal glands, TS35 rail with beige Ex e terminals (blue for Ex i) and green / yellow PE
// terminals, brass earth stud. Outside size = catalogue A x B x C (Cu body + Co lid). Terminal pitch is the
// catalogue usable rail length / maximum terminal fit; gland sizes from the gland tables (AF, length) where given.
export type GbEntry = Entry & { kind?: 'g' | 'b'; mat?: 'metal' | 'plastic'; exi?: boolean; od?: number; af?: number; L?: number }
export type GbTerm = { cs: string; n: number; pitch: number; exi?: boolean; pe?: boolean }
const NICKEL: Mat = { c: '#d3d6d8', m: 0.92, r: 0.18 }
const GRPB: Mat = { c: '#34312e', r: 0.62, tx: 'grp' }
const LID: Mat = { c: '#1b1c1e', r: 0.5, tx: 'grp' }
const SIL: Mat = { c: '#d2452f', r: 0.7 }
const BEIGE: Mat = { c: '#d9cfb3', r: 0.55 }
const CABLE: Mat = { c: '#2c2e30', r: 0.75 }
const CABLE_I: Mat = { c: '#2f62b0', r: 0.7 }
const COMPW: Mat = { c: '#3f7d3c', r: 0.6 }
const termH = (cs: number) => (cs <= 4 ? 42 : cs <= 16 ? 55 : cs <= 35 ? 66 : cs <= 95 ? 82 : 100)
export function gboxX(s: Sz, name: string, entries: GbEntry[] = [], terms: GbTerm[] = [], rails = 1, railLen?: number, metal = true): Part[] {
  const w = s.w * U, h = s.h * U, d = s.d * U
  const cu = (s.cu ?? s.d * 0.78) * U, co = d - cu
  const rr = Math.min(12, s.w * 0.09, s.h * 0.09) * U, t = 6 * U
  const back = -d / 2, zb = back + cu / 2, zl = back + cu + co / 2, front = d / 2
  const scr = s.w <= 160 ? 2 : 3 // M4 / M6 captive lid screws (head radius in mm / 2)
  // body: back plate, four walls stopping at the corner bosses, four solid bosses
  const body: Prim[] = [{ t: 'box', s: [w, h, t], p: [0, 0, back + t / 2], mat: GRPB, rr: rr * 0.9 },
    box(w - 2 * rr, t, cu, GRPB, 0, h / 2 - t / 2, zb), box(w - 2 * rr, t, cu, GRPB, 0, -h / 2 + t / 2, zb),
    box(t, h - 2 * rr, cu, GRPB, w / 2 - t / 2, 0, zb), box(t, h - 2 * rr, cu, GRPB, -w / 2 + t / 2, 0, zb),
    ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => cyl(rr, cu, GRPB, sx * (w / 2 - rr), sy * (h / 2 - rr), zb, 'z', undefined, 28))]
  const bossHoles = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => cyl(scr * 1.1 * U, 0.004, BLK, sx * (w / 2 - rr), sy * (h / 2 - rr), back + cu + 0.001))
  const fx = s.fx ?? [s.w * 0.85, s.h * 0.6]
  const fixP = [[-1, -1], [1, -1], [-1, 1], [1, 1]].flatMap(([sx, sy]) => [cyl(4.5 * U, 0.006, BLK, sx * fx[0] * U / 2, sy * fx[1] * U / 2, back - 0.002), cyl(3 * U, 0.03, BLK, sx * fx[0] * U / 2, sy * fx[1] * U / 2, back + t + 0.012)])
  // earth plate (metal glands): lines the back and every face that carries entries
  const usedFaces = [...new Set(entries.map(e => e.face))]
  const ep: Prim[] = metal && entries.some(e => e.kind !== 'b') ? [box(w - 2 * t - 0.06, h - 2 * t - 0.06, 1.2 * U, BRASS, 0, 0, back + t + 0.007),
    ...usedFaces.map(fc => fc === 'W' || fc === 'Y' ? box(w - 2 * rr - 0.04, 1.2 * U, cu - t - 0.06, BRASS, 0, (fc === 'W' ? 1 : -1) * (h / 2 - t - 0.007), zb + t / 2)
      : box(1.2 * U, h - 2 * rr - 0.04, cu - t - 0.06, BRASS, (fc === 'X' ? 1 : -1) * (w / 2 - t - 0.007), 0, zb + t / 2))] : []
  // rails and terminals
  const rl = Math.min((railLen ?? s.w * 0.7) * U, w - 2 * t - 0.1), zr = back + t + 0.03
  const railY = (i: number) => rails === 1 ? 0 : (h - 2 * t - 0.5) * (0.5 - (i + 0.5) / rails)
  const railP: Prim[] = Array.from({ length: rails }, (_, i) => box(rl, 0.35, 0.075, SS, 0, railY(i), zr))
  const termP: Prim[] = []
  const depth = Math.min(0.5, cu - t - 0.18)
  let ri = 0, x = -rl / 2
  for (const tm of terms) {
    const pw = tm.pitch * U, th = termH(+tm.cs) * U
    for (let k = 0; k < tm.n; k++) {
      if (x + pw > rl / 2 + 1e-6) { ri++; x = -rl / 2 }
      if (ri >= rails) break
      const cx = x + pw / 2, cy = railY(ri), cz = zr + 0.04 + depth / 2
      if (tm.pe) termP.push(box(pw * 0.92, th, depth, PE, cx, cy, cz), box(pw * 0.93, th * 0.18, depth * 1.01, YEL, cx, cy + th * 0.18, cz), box(pw * 0.93, th * 0.18, depth * 1.01, YEL, cx, cy - th * 0.18, cz))
      else termP.push(box(pw * 0.92, th, depth, tm.exi ? BLUE : BEIGE, cx, cy, cz), cyl(pw * 0.22, 0.01, SS, cx, cy + th * 0.32, cz + depth / 2 + 0.004), cyl(pw * 0.22, 0.01, SS, cx, cy - th * 0.32, cz + depth / 2 + 0.004))
      x += pw
    }
  }
  // entries: rows along each face clear of the corner bosses; more rows across the body depth when needed
  const glandP: Prim[] = [], cableP: Prim[] = [], nutP: Prim[] = []
  for (const fc of ['W', 'Y', 'X', 'Z'] as const) {
    const on = entries.filter(e => e.face === fc)
    if (!on.length) continue
    const horiz = fc === 'W' || fc === 'Y', len = (horiz ? w : h) - 2 * rr - 0.06, sgn = fc === 'W' || fc === 'X' ? 1 : -1
    const big = Math.max(...on.map(e => (e.af ?? +e.thread.slice(1) * 1.3) * U))
    const perRow = Math.max(1, Math.floor(len / (big * 1.12))), nRows = Math.ceil(on.length / perRow)
    const zSpan = cu - t - big
    on.forEach((e, i) => {
      const row = Math.floor(i / perRow), inRow = Math.min(perRow, on.length - row * perRow), j = i - row * perRow
      const a = -len / 2 + (len * (j + 0.5)) / inRow
      const z = nRows === 1 ? zb + t / 2 : back + t + big / 2 + (zSpan * (row + 0.5)) / nRows
      const D = +e.thread.slice(1) * U
      const at = (o: number): [number, number] => (horiz ? [a, sgn * (h / 2 + o)] : [sgn * (w / 2 + o), a])
      const ax = horiz ? 'y' : 'x'
      const P = (r: number, len2: number, m: Mat, o: number, seg?: number, r2?: number) => cyl(r, len2, m, ...at(o), z, ax, r2, seg)
      if (e.kind === 'b') { glandP.push(P(D * 0.62, 0.08, BRASS, 0.04, 6), P(D * 0.5, 0.07, BRASS, 0.115, 28, D * 0.56)); return }
      if (e.mat === 'plastic') {
        const af = (e.af ?? D / U * 1.2) * U, L = (e.L ?? D / U * 1.25) * U, m = e.exi ? CABLE_I : { c: '#151515', r: 0.45 }
        glandP.push(P(af * 0.58, L * 0.36, m, L * 0.18, 6), P(af * 0.47, L * 0.64, m, L * 0.36 + L * 0.32, 24, af * 0.36))
        if (e.od) cableP.push(P(e.od * U / 2, 0.55, e.exi ? CABLE_I : CABLE, L + 0.27, 20))
      } else {
        // Capri ADE: green composite washer, entry hex, body, cap hex; locknut inside on the earth plate
        const af = D * 1.25
        glandP.push(P(D * 0.68, 0.015, COMPW, 0.008, 28), P(af * 0.58, 0.13, NICKEL, 0.08, 6), P(D * 0.58, 0.2, NICKEL, 0.245, 28), P(af * 0.56, 0.14, NICKEL, 0.415, 6), P(D * 0.42, 0.05, NICKEL, 0.51, 28, D * 0.36))
        nutP.push(P(af * 0.6, 0.06, NICKEL, -t - 0.04, 6), P(D * 0.5, t + 0.06, NICKEL, -t / 2 - 0.01, 24))
        if (e.od) cableP.push(P(e.od * U / 2, 0.55, e.exi ? CABLE_I : CABLE, 0.8, 20))
      }
    })
  }
  const gasket = [...ring(w - 2 * t + 0.02, h - 2 * t + 0.02, 0.035, 0.03, SIL, back + cu - 0.012)]
  const lidP: Prim[] = [{ t: 'box', s: [w, h, co], p: [0, 0, zl], mat: LID, rr: Math.min(rr, co * 0.45) }]
  const screws = [[-1, -1], [1, -1], [-1, 1], [1, 1]].flatMap(([sx, sy]) => [cyl(scr * 2.2 * U, 0.02, SS, sx * (w / 2 - rr), sy * (h / 2 - rr), front + 0.006), box(scr * 2.6 * U, 0.008, 0.004, BLK, sx * (w / 2 - rr), sy * (h / 2 - rr), front + 0.017)])
  const P: Part[] = [
    { node: 'body', name: 'GRP body', step: 0, off: [0, 0, 0], shell: true, env: true, src: 'cat', prims: [...body, ...bossHoles],
      desc: `${name}: A ${s.w} x B ${s.h} x C ${s.d} mm (body Cu ${s.cu ?? '?'} + lid Co ${s.co ?? '?'} mm, catalogue drawing). Glass-reinforced polyester, anti-static (< 1e9 ohm), IP66; solid corner bosses carry the captive lid screws.` },
    { node: 'fix', name: 'Fixing holes', step: 0, off: [0, 0, -0.8], src: 'cat', desc: `4 fixing holes for M4-M6 screws at X ${fx[0]} x Y ${fx[1]} mm (catalogue), outside the lid sealing area.`, prims: fixP },
    ...(ep.length ? [{ node: 'earth', name: 'Brass earth plate', step: 1, off: [0, 0, 0.9], src: 'approx', desc: 'Internal 1.2 mm brass continuity plate (catalogue option): metal glands lock onto it so their earth path does not rely on the GRP.', prims: ep } as Part] : []),
    { node: 'rail', name: `TS35 rail${rails > 1 ? 's' : ''}`, step: 2, off: [0, 0, 1.4], src: 'cat', desc: `Usable rail length ${railLen ?? '?'} mm${rails > 1 ? ` x ${rails}` : ''} (catalogue).`, prims: railP },
    ...(termP.length ? [{ node: 'terminals', name: `Terminals (${terms.reduce((a, b) => a + b.n, 0)})`, step: 3, off: [0, 0, 1.9], src: 'approx', desc: `${terms.map(x => `${x.n} x ${x.pe ? 'PE' : x.cs + ' mm2' + (x.exi ? ' Ex i' : '')}`).join(', ')}. Pitch = catalogue usable rail length / maximum terminal fit.`, prims: termP } as Part] : []),
    { node: 'stud', name: 'Earth stud', step: 3, off: [0.8, 0, 1.6], src: 'approx', desc: 'Brass earth stud with nuts (M4-M10 by order).', prims: [cyl(3 * U, 0.12, BRASS, w / 2 - rr - 0.1, -h / 2 + rr + 0.1, back + t + 0.06), cyl(5 * U, 0.03, BRASS, w / 2 - rr - 0.1, -h / 2 + rr + 0.1, back + t + 0.1, 'z', undefined, 6)] },
    ...(glandP.length ? [{ node: 'glands', name: `Cable entries (${entries.length})`, step: 4, off: [0, 0, 0], src: 'cat', desc: entries.length ? `${entries.filter(e => e.kind !== 'b').length} glands${entries.some(e => e.kind === 'b') ? ' + breather / drain' : ''} on faces ${usedFaces.join(', ')}; gland types and counts from the catalogue tables, positions indicative.` : '', prims: glandP } as Part] : []),
    ...(nutP.length ? [{ node: 'locknuts', name: 'Locknuts', step: 4, off: [0, 0, 1.2], src: 'approx', desc: 'Nickel-plated brass locknuts inside, on the earth plate.', prims: nutP } as Part] : []),
    ...(cableP.length ? [{ node: 'cables', name: 'Cables', step: 5, off: [0, 0, 0], src: 'approx', desc: 'Cables at the OD entered in the inquiry.', prims: cableP } as Part] : []),
    { node: 'gasket', name: 'Silicone gasket', step: 6, off: [0, 0, 1.9], src: 'cat', desc: 'Red silicone lid seal, -60 to +110 C service temperature (catalogue).', prims: gasket },
    { node: 'lid', name: 'Lid', step: 7, off: [0, 0, 2.6], shell: true, env: true, src: 'cat', desc: `Black GRP lid, Co ${s.co ?? '?'} mm deep (catalogue).`, prims: lidP },
    { node: 'screws', name: 'Captive lid screws', step: 7, off: [0, 0, 2.9], src: 'cat', desc: `4 captive stainless (304) lid screws M${scr * 2} (catalogue: M4 / M6).`, prims: screws },
  ]
  return P
}

/* ---------------- lights: construction read off the catalogue drawings ----------------
   The base models above give the catalogue outside size; these add (or swap) the features each family's
   dimension drawing shows, with the drawing named in the description. */
export type LightDz = {
  lin?: { caps?: boolean; gear?: boolean; fix?: number; thread?: string; endbox?: boolean; plugs?: number; hangers?: number }
  rnd?: { ring?: boolean; stem?: number; knuckle?: boolean; tbox?: boolean; housing?: boolean; hooks?: number }
  md?: { yoke?: boolean; tbox?: boolean }
  fl?: { guard?: boolean; yoke?: 'bottom'; driverBox?: boolean; glands?: number; fins?: 'v'; trunnion?: boolean; hinge?: boolean; wall?: boolean }
}
const DARK: Mat = { c: '#2b2f33', r: 0.5 }
const CASTG: Mat = { c: '#9aa1a7', m: 0.5, r: 0.5, tx: 'cast' }
export function lightDz(parts: Part[], shape: string, d: number[], dz: LightDz | undefined): Part[] {
  if (!dz) return parts
  const out = [...parts]
  const P = (p: Part) => out.push(p)
  if (shape === 'linear' && dz.lin) {
    const l = d[0] * U, w = d[1] * U, h = d[2] * U, back = -h / 2
    if (dz.lin.fix) { const i = out.findIndex(p => p.node === 'clips'); if (i >= 0) out.splice(i, 1)
      P({ node: 'fix', name: `${dz.lin.thread ?? ''} fixing points (2)`.trim(), step: 0, off: [0, 0, -0.8], src: 'cat', desc: `Two ${dz.lin.thread ?? ''} fixing points on the top, ${dz.lin.fix} mm apart (catalogue drawing).`, prims: [-1, 1].flatMap(sx => [cyl(0.05, 0.12, SS, sx * dz.lin!.fix! * U / 2, 0, back - 0.06), cyl(0.09, 0.02, SS, sx * dz.lin!.fix! * U / 2, 0, back - 0.01, 'z', undefined, 6)]) }) }
    if (dz.lin.caps) P({ node: 'caps', name: 'End caps', step: 3, off: [0, 0, 0.6], src: 'cat', desc: 'Dark end caps with rounded ends close the body; the cable entry sits in one of them (catalogue drawing).', prims: [-1, 1].map(sx => ({ ...box(Math.min(0.9, l * 0.12), w * 1.01, h * 1.01, DARK, sx * (l / 2 - Math.min(0.9, l * 0.12) / 2), 0, 0), rr: Math.min(w, h) * 0.2 } as Prim)) })
    if (dz.lin.gear) { const n = d[0] > 850 ? 3 : 2, bw = Math.min(1.6, l * 0.2)
      P({ node: 'gear', name: `Gear housings (${n})`, step: 1, off: [0, 0, -1.2], src: 'cat', desc: `${n} grey gear housings along the top hold the LED drivers (catalogue drawing).`, prims: Array.from({ length: n }, (_, i) => box(bw, w * 0.62, 0.22, CASTG, (i - (n - 1) / 2) * bw * 1.12, 0, back - 0.11)) }) }
  }
  if (shape === 'linear' && dz.lin) {
    const l = d[0] * U, w = d[1] * U, h = d[2] * U, back = -h / 2, L = dz.lin
    if (L.endbox) P({ node: 'endbox', name: 'End box (emergency unit)', step: 1, off: [1, 0, 0], src: 'cat', desc: 'A dark box at one end holds the emergency battery and its charger on the emergency versions; a status lamp shows on it (catalogue photos).', prims: [box(Math.min(1.4, l * 0.14), w * 0.92, h * 0.9, DARK, l / 2 - Math.min(1.4, l * 0.14) / 2 + 0.02, 0, -h * 0.03), cyl(0.04, 0.03, { c: '#2fa84f' }, l / 2 - 0.25, w * 0.3, h * 0.42 + 0.01)] })
    if (L.plugs) P({ node: 'plugs', name: `Plug connectors (${L.plugs})`, step: 3, off: [1, 0, 0], src: 'cat', desc: 'Plug-in connectors at one end for through wiring, so fittings can be daisy-chained without opening them (catalogue photos).', prims: Array.from({ length: L.plugs }, (_, i) => cyl(0.07, 0.16, RED, l / 2 + 0.08, (i - (L.plugs! - 1) / 2) * 0.22, 0, 'x')) })
    if (L.hangers) P({ node: 'hangers', name: `Hangers (${L.hangers})`, step: 0, off: [0, 0, -0.8], src: 'cat', desc: 'Stainless hangers clipped along the top take the fixing (catalogue photos).', prims: Array.from({ length: L.hangers }, (_, i) => box(0.1, w * 0.7, 0.12, SS, (i - (L.hangers! - 1) / 2) * l * 0.3, 0, back - 0.06)) })
  }
  if (shape === 'round' && dz.rnd) {
    const r = d[0] * U / 2, h = d[1] * U, top = h / 2
    if (dz.rnd.ring) P({ node: 'ring', name: 'Finned ring heat sink', step: 0, off: [0, 0.4, 0], src: 'cat', desc: 'A ring of fins round the outside carries the LED heat away (catalogue drawing).', prims: Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2; return { t: 'box', s: [r * 0.16, h * 0.32, 0.02], p: [Math.cos(a) * r * 0.93, -h * 0.05, Math.sin(a) * r * 0.93], ry: -a, mat: MATS.al } as Prim }) })
    if (dz.rnd.stem) { const L = dz.rnd.stem * U
      P({ node: 'stem', name: 'Pendant stem and swivel', step: 4, off: [0, 1.4, 0], src: 'cat', desc: 'Hung from a pendant stem; the knuckle swivels 0 to 90 degrees each way (catalogue drawing).', prims: [cyl(0.12, L, SS, 0, top + L / 2 + 0.15, 0, 'y'), ...(dz.rnd.knuckle ? [sph(0.17, SS, 0, top + 0.15, 0), cyl(0.06, 0.4, SS, 0, top + 0.15, 0, 'x')] : [])] }) }
    if (dz.rnd.housing) P({ node: 'housing', name: 'Driver housing', step: 3, off: [0, 1, 0], src: 'cat', desc: 'A grey cast housing sits on top of the black heat sink and holds the LED driver and terminals; it can be opened from above (catalogue photos).', prims: [cyl(r * 0.6, h * 0.35, CASTG, 0, top - h * 0.12, 0, 'y', undefined, 40)] })
    if (dz.rnd.hooks) P({ node: 'hooks', name: `Hook lugs (${dz.rnd.hooks})`, step: 3, off: [0, 1, 0], src: 'cat', desc: 'Lugs with hooks round the housing take a reflector or a guard (catalogue photos).', prims: Array.from({ length: dz.rnd.hooks }, (_, i) => { const a2 = (i / dz.rnd!.hooks!) * Math.PI * 2; return box(0.08, 0.14, 0.08, CASTG, Math.cos(a2) * r * 0.64, top - h * 0.2, Math.sin(a2) * r * 0.64) }) })
    if (dz.rnd.tbox) P({ node: 'tbox', name: 'Terminal box', step: 4, off: [0.9, 0.9, 0], src: 'cat', desc: 'Terminal box on the top beside the stem, with its cable entry (catalogue drawing).', prims: [box(r * 0.45, 0.32, r * 0.4, MATS.al, -r * 0.5, top + 0.16, 0), cyl(0.08, 0.14, BLK, -r * 0.5 - r * 0.225 - 0.07, top + 0.16, 0, 'x')] })
  }
  if (shape === 'mod' && dz.md) {
    const w = d[0] * U, h = d[1] * U, dd = d[2] * U
    if (dz.md.yoke) { const i = out.findIndex(p => p.node === 'frame'); if (i >= 0) out.splice(i, 1)
      P({ node: 'yoke', name: 'Stainless U-bracket', step: 4, off: [0, 1.2, -0.6], src: 'cat', desc: 'A bent stainless U-bracket over the top carries the floodlight; a large bolt on each side lets it be aimed (catalogue photos).', prims: [box(w * 0.5, 0.05, dd * 0.5, SS, 0, h / 2 + h * 0.35, -dd * 0.25), ...[-1, 1].flatMap(sx => [box(0.05, h * 0.55, dd * 0.4, SS, sx * (w / 2 + 0.06), h * 0.12, -dd * 0.1), cyl(0.09, 0.08, SS, sx * (w / 2 + 0.11), 0, -dd * 0.1, 'x', undefined, 6)])] }) }
    if (dz.md.tbox) P({ node: 'tbox', name: 'Terminal box', step: 1, off: [0, 0, -1.1], src: 'cat', desc: 'A cast terminal box on the back takes the supply cable through its glands; the drivers are wired from it (catalogue photos).', prims: [box(w * 0.55, h * 0.3, dd * 0.3, { ...MATS.al, c: '#4a5056' }, 0, h * 0.12, -dd / 2 - dd * 0.12), ...[-1, 1].map(sx => cyl(0.06, 0.12, BRASS, sx * w * 0.2, h * 0.12 - h * 0.15 - 0.06, -dd / 2 - dd * 0.12, 'y'))] })
  }
  if (shape === 'flood' && dz.fl) {
    const w = d[0] * U, h = d[1] * U, dd = d[2] * U, f = dz.fl
    const drop = (node: string) => { const i = out.findIndex(p => p.node === node); if (i >= 0) out.splice(i, 1) }
    if (f.trunnion || f.wall) drop('yoke')
    if (f.guard) { const g: Prim[] = [], nx = 7, ny = 9
      for (let i = 0; i < nx; i++) g.push(cyl(0.012, h * 0.86, SS, -w * 0.42 + (i * w * 0.84) / (nx - 1), 0, dd * 0.5 + 0.05, 'y'))
      for (let j = 0; j < ny; j++) g.push(cyl(0.012, w * 0.86, SS, 0, -h * 0.42 + (j * h * 0.84) / (ny - 1), dd * 0.5 + 0.07, 'x'))
      P({ node: 'guard', name: 'Wire guard', step: 5, off: [0, 0, 1.2], src: 'cat', desc: 'Wire guard grid over the front glass (catalogue drawing).', prims: g }) }
    if (f.driverBox) P({ node: 'dbox', name: 'Driver box', step: 1, off: [0, -0.9, -0.4], src: 'cat', desc: `Driver box under the lamp head${f.glands ? ` with ${f.glands} cable entries` : ''} (catalogue drawing).`, prims: [box(w * 0.85, h * 0.2, dd * 0.6, CASTG, 0, -h / 2 - h * 0.1, -dd * 0.1), ...Array.from({ length: f.glands ?? 0 }, (_, i) => cyl(0.07, 0.12, BLK, (i - ((f.glands ?? 1) - 1) / 2) * w * 0.3, -h / 2 - h * 0.2 - 0.06, -dd * 0.1, 'y'))] })
    if (f.fins === 'v') P({ node: 'vfins', name: 'Vertical cooling fins', step: 0, off: [0, 0, -0.7], src: 'cat', desc: 'Vertical fins over the whole back carry the heat; the T-class depends on them (catalogue drawing).', prims: Array.from({ length: 10 }, (_, i) => box(0.035, h * 0.88, dd * 0.28, CASTG, -w * 0.42 + (i * w * 0.84) / 9, 0, -dd / 2 + dd * 0.14)) })
    if (f.trunnion) P({ node: 'trunnion', name: 'Trunnion brackets', step: 4, off: [0, 0, -1], src: 'cat', desc: 'Brackets on both sides, each with two fixing holes, carry and aim the housing (catalogue drawing).', prims: [-1, 1].flatMap(sx => [box(0.06, h * 0.5, dd * 0.5, SS, sx * (w / 2 + 0.03), 0, 0), box(w * 0.28, 0.05, dd * 0.5, SS, sx * (w / 2 + w * 0.14), -h * 0.25, 0), cyl(0.03, 0.06, BLK, sx * (w / 2 + w * 0.22), -h * 0.25, 0, 'y')]) })
    if (f.wall) P({ node: 'wall', name: 'Wall plate', step: 4, off: [0, 0, -1.1], src: 'cat', desc: 'Wall plate with two fixing holes (catalogue drawing).', prims: [box(w * 0.3, h * 0.2, 0.05, SS, 0, 0, -dd / 2 - 0.05), ...[-1, 1].map(sx => cyl(0.035, 0.06, BLK, sx * w * 0.08, 0, -dd / 2 - 0.08))] })
    if (f.hinge) P({ node: 'hinge', name: 'Hinge', step: 3, off: [0, -0.7, 0.4], src: 'cat', desc: 'Hinge at the bottom: the housing opens for the driver (catalogue drawing).', prims: [cyl(0.05, w * 0.2, SS, 0, -h / 2 - 0.03, dd * 0.2, 'x')] })
  }
  return out
}
