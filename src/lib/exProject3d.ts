// Lays several Ex products out side by side as one 3D scene (the product explorer's project and stage windows).
// Each product keeps its own catalogue-sized parts; this only moves them into a row and tags every part with
// the product it belongs to, so a click on any part can open that product.
import { partsBounds, type Part, type Prim, type V3 } from '../content/products3d'

export type ExGroup = { key: string; name: string; pn: string; parts: Part[] }
export const SEP = '::'
const mv = (v: V3, d: V3): V3 => [v[0] + d[0], v[1] + d[1], v[2] + d[2]]
const shift = (p: Prim, d: V3): Prim => (p.t === 'rod' ? { ...p, a: mv(p.a, d), b: mv(p.b, d), p: mv(p.p, d) } : { ...p, p: mv(p.p, d) })

// rows of at most `per` products, left to right, each standing on the same floor (y = 0) and centred in depth
export type RackDz = { canopy?: boolean; rails?: number; braced?: boolean }
const GALV = { c: '#b7bec4', m: 0.6, r: 0.45 }
const box = (s: V3, p: V3, mat = GALV): Prim => ({ t: 'box', s, p, mat })
// with a rack design (read off the board photos) the products hang in one row on a galvanised rack
export function layoutGroups(gs: ExGroup[], per = 4, rack?: RackDz): Part[] {
  if (rack) return onRack(gs, rack)
  const out: Part[] = []
  const boxes = gs.map(g => partsBounds(g.parts))
  const size = boxes.map(([lo, hi]) => [hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]] as V3)
  // spacing follows the products' own size (the models are in scene units, not a fixed scale)
  const big = Math.max(...size.map(s => Math.max(s[0], s[1], s[2])), 1e-6)
  const gap = big * 0.45
  let x = 0, z = 0, rowDepth = 0
  gs.forEach((g, i) => {
    if (i > 0 && i % per === 0) { x = 0; z += rowDepth + gap * 1.6; rowDepth = 0 }
    const [lo] = boxes[i], s = size[i]
    const d: V3 = [x - lo[0], -lo[1], z - lo[2] - s[2] / 2]
    g.parts.forEach(p => out.push({ ...p, node: g.key + SEP + p.node, name: `${g.name.split(/[:(]/)[0].trim()}: ${p.name}`, prims: p.prims.map(q => shift(q, d)) }))
    x += s[0] + gap; rowDepth = Math.max(rowDepth, s[2])
  })
  return out
}

function onRack(gs: ExGroup[], rk: RackDz): Part[] {
  const out: Part[] = []
  const boxes = gs.map(g => partsBounds(g.parts))
  const size = boxes.map(([lo, hi]) => [hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]] as V3)
  const big = Math.max(...size.map(s => Math.max(s[0], s[1])), 1e-6), gap = big * 0.12
  const tall = Math.max(...size.map(s => s[1])), deep = Math.max(...size.map(s => s[2]))
  const yc = tall / 2 + big * 1.1 // centre line of the row, above the ground
  const railZ = -deep / 2 - 0.08 // rails just behind the deepest product
  let x = 0
  gs.forEach((g, i) => {
    const [lo, hi] = boxes[i], s = size[i]
    const d: V3 = [x - lo[0], yc - (lo[1] + hi[1]) / 2, railZ + 0.06 - lo[2]]
    g.parts.forEach(p => out.push({ ...p, node: g.key + SEP + p.node, name: `${g.name.split(/[:(]/)[0].trim()}: ${p.name}`, prims: p.prims.map(q => shift(q, d)) }))
    x += s[0] + gap
  })
  const L = x - gap, cx = L / 2, top = yc + tall / 2, legs = Math.max(2, Math.ceil(L / (big * 2.2)) + 1)
  const prims: Prim[] = []
  const nr = rk.rails ?? 2
  for (let r = 0; r < nr; r++) prims.push(box([L + big * 0.6, 0.1, 0.08], [cx, yc - tall * 0.35 + (r * tall * 0.7) / Math.max(1, nr - 1), railZ]))
  for (let k = 0; k < legs; k++) { const lx = -big * 0.3 + (k * (L + big * 0.6)) / (legs - 1)
    prims.push(box([0.12, top + big * 0.5, 0.12], [lx, (top + big * 0.5) / 2, railZ - 0.1]))
    if (rk.braced) prims.push({ t: 'rod', a: [lx, top * 0.55, railZ - 0.1], b: [lx, 0, railZ - 0.1 - top * 0.45], r: 0.04, p: [lx, top * 0.275, railZ - 0.1 - top * 0.225], mat: GALV }) }
  if (rk.canopy) prims.push({ t: 'box', s: [L + big * 0.9, 0.05, deep + big * 0.9], p: [cx, top + big * 0.55, railZ + (deep + big * 0.9) / 2 - 0.2], mat: GALV, rr: 0 } as Prim, ...[0].map(() => box([L + big * 0.9, 0.04, 0.3], [cx, top + big * 0.5, railZ + deep + big * 0.6])))
  out.unshift({ node: 'rack', name: 'Galvanised rack', desc: `Steel rack the boards hang on: ${legs} legs${rk.braced ? ' braced to the ground' : ''}, ${nr} horizontal channel rails${rk.canopy ? ', a sun canopy over the top' : ''} (as in the catalogue's board photos; sizes indicative).`, step: 0, off: [0, 0, -2], prims, src: 'approx' })
  return out
}
