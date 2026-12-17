// Lays several Ex products out side by side as one 3D scene (the product explorer's project and stage windows).
// Each product keeps its own catalogue-sized parts; this only moves them into a row and tags every part with
// the product it belongs to, so a click on any part can open that product.
import { partsBounds, type Part, type Prim, type V3 } from '../content/products3d'

export type ExGroup = { key: string; name: string; pn: string; parts: Part[] }
export const SEP = '::'
const mv = (v: V3, d: V3): V3 => [v[0] + d[0], v[1] + d[1], v[2] + d[2]]
const shift = (p: Prim, d: V3): Prim => (p.t === 'rod' ? { ...p, a: mv(p.a, d), b: mv(p.b, d), p: mv(p.p, d) } : { ...p, p: mv(p.p, d) })

// rows of at most `per` products, left to right, each standing on the same floor (y = 0) and centred in depth
export function layoutGroups(gs: ExGroup[], per = 4): Part[] {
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
