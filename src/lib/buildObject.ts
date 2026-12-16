import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three-stdlib'
import type { Part, Prim } from '../content/products3d.ts'

// Boxes get softly rounded edges so highlights catch them, as on real pressed and moulded parts.
// Very thin or tiny boxes stay sharp (the rounding would not show and costs triangles).
function boxGeo([w, h, d]: [number, number, number]) {
  const m = Math.min(w, h, d), M = Math.max(w, h, d)
  if (m < M * 0.004 || m <= 0) return new THREE.BoxGeometry(w, h, d)
  return new RoundedBoxGeometry(w, h, d, 2, Math.min(m * 0.16, M * 0.02))
}

// Turns a part's primitives into a THREE.Group named after part.node.
// Used by the 3D lab and by scripts/export-glb.ts, so both produce the same nodes.
// Surface finishes and engraved plates, drawn once per kind in the browser (none in Node, for the GLB export).
const TX = new Map<string, THREE.Texture | null>()
export function finish(tx: string | undefined, c: string): THREE.Texture | null {
  if (!tx || typeof document === 'undefined') return null
  const key = tx + '|' + (tx.startsWith('txt:') ? c : '')
  if (TX.has(key)) return TX.get(key)!
  const cv = document.createElement('canvas'), g = cv.getContext('2d')
  let t: THREE.Texture | null = null
  if (g) {
    let seed = 7
    const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    if (tx.startsWith('txt:')) {
      const lines = tx.slice(4).split('|')
      cv.width = 512; cv.height = 128 * Math.max(1, lines.length > 1 ? 2 : 1)
      g.fillStyle = c; g.fillRect(0, 0, cv.width, cv.height)
      g.fillStyle = luminance(c) > 0.55 ? '#1a1d20' : '#f4f4f0'; g.textAlign = 'center'; g.textBaseline = 'middle'
      const fs = lines.length > 1 ? 54 : 72
      g.font = `700 ${fs}px Arial, Helvetica, sans-serif`
      lines.forEach((l, i) => g.fillText(l, cv.width / 2, cv.height * ((i + 0.5) / lines.length), cv.width - 24))
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 6; g.strokeRect(3, 3, cv.width - 6, cv.height - 6)
    } else {
      cv.width = cv.height = 256
      const img = g.createImageData(256, 256)
      for (let i = 0; i < 256 * 256; i++) {
        const x = i % 256, y = (i / 256) | 0
        let v = 235
        if (tx === 'cast') v = 205 + r() * 50                                   // sand-cast aluminium, epoxy coated
        if (tx === 'grp') v = 228 + r() * 20 + (Math.sin((x + y * 0.3) * 0.9) > 0.96 ? -18 : 0) // glass-fibre strands
        if (tx === 'brushed') v = 215 + r() * 18 + Math.sin(y * 0.35 + r() * 0.4) * 10   // brushed stainless
        img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255
      }
      g.putImageData(img, 0, 0)
    }
    t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
    if (!tx.startsWith('txt:')) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2) }
  }
  TX.set(key, t)
  return t
}
function luminance(hex: string) { const c = new THREE.Color(hex); return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b }

const UP = new THREE.Vector3(0, 1, 0)
export function primMesh(p: Prim): THREE.Mesh {
  if (p.t === 'rod') {
    const a = new THREE.Vector3(...p.a), b = new THREE.Vector3(...p.b), d = b.clone().sub(a), L = d.length()
    const geo = p.sq ? new THREE.BoxGeometry(p.r * 2, L, p.r * 2) : new THREE.CylinderGeometry(p.r, p.r, L, p.seg ?? 12)
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: p.mat.c, metalness: p.mat.m ?? 0.05, roughness: p.mat.r ?? 0.6, map: finish(p.mat.tx, p.mat.c), transparent: p.mat.op != null, opacity: p.mat.op ?? 1, side: THREE.DoubleSide }))
    m.position.copy(a).add(b).multiplyScalar(0.5)
    if (L > 0) m.quaternion.setFromUnitVectors(UP, d.normalize())
    return m
  }
  const geo = p.t === 'box' ? (p.mat.tx?.startsWith('txt:') ? new THREE.BoxGeometry(...p.s) : p.rr ? new RoundedBoxGeometry(...p.s, 4, Math.min(p.rr, Math.min(...p.s) / 2 - 1e-4)) : boxGeo(p.s))
    : p.t === 'sph' ? new THREE.SphereGeometry(p.r, 24, 16)
    : new THREE.CylinderGeometry(p.r2 ?? p.r, p.r, p.h, p.seg ?? 32)
  const map = finish(p.mat.tx, p.mat.c)
  const text = !!p.mat.tx?.startsWith('txt:')
  const mat = new THREE.MeshStandardMaterial({
    color: text ? '#ffffff' : p.mat.c, metalness: p.mat.m ?? 0.05, roughness: p.mat.r ?? 0.6, map,
    transparent: p.mat.op != null, opacity: p.mat.op ?? 1, side: THREE.DoubleSide,
  })
  const m = new THREE.Mesh(geo, mat)
  m.position.set(...p.p)
  if (p.t === 'cyl' && p.ax === 'z') m.rotation.x = Math.PI / 2
  if (p.t === 'cyl' && p.ax === 'x') m.rotation.z = Math.PI / 2
  if (p.t === 'box' && p.rz) m.rotation.z = p.rz
  if (p.t === 'box' && p.ry) m.rotation.y = p.ry
  return m
}

// A GLB exported from these parts carries no textures (it is written in Node): put the finishes and engraved
// plates back on meshes named <node>_<index>. A real CAD GLB has its own materials and other names, so it is left alone.
export function refinish(obj: THREE.Object3D, part: Part) {
  obj.traverse(o => {
    const m = o as THREE.Mesh
    const i = m.isMesh ? Number(m.name.slice(part.node.length + 1)) : NaN
    const pr = Number.isInteger(i) && m.name.startsWith(part.node + '_') ? part.prims[i] : undefined
    if (!pr?.mat.tx) return
    const mat = m.material as THREE.MeshStandardMaterial
    mat.map = finish(pr.mat.tx, pr.mat.c)
    if (pr.mat.tx.startsWith('txt:')) mat.color.set('#ffffff')
    mat.needsUpdate = true
  })
  return obj
}

export function buildPart(part: Part): THREE.Group {
  const g = new THREE.Group()
  g.name = part.node
  part.prims.forEach((p, i) => { const m = primMesh(p); m.name = `${part.node}_${i}`; g.add(m) })
  return g
}

// Prepares a part object for the lab: unique materials, clipping for shell parts.
export function prepare(obj: THREE.Object3D, clip: THREE.Plane | null): THREE.Object3D {
  obj.traverse(o => {
    const m = o as THREE.Mesh
    if (!m.isMesh) return
    const mat = (m.material as THREE.MeshStandardMaterial).clone()
    mat.side = THREE.DoubleSide
    mat.clippingPlanes = clip ? [clip] : null
    m.material = mat
  })
  return obj
}

// 'hi' glows, 'dim' fades a part so the highlighted ones stand out, 'norm' restores it.
export function setLook(obj: THREE.Object3D, look: 'hi' | 'dim' | 'norm') {
  obj.traverse(o => {
    const m = o as THREE.Mesh
    if (!m.isMesh) return
    const mat = m.material as THREE.MeshStandardMaterial
    const base = (mat.userData.base ??= { op: mat.opacity, tr: mat.transparent, dw: mat.depthWrite }) as { op: number; tr: boolean; dw: boolean }
    mat.emissive?.setHex(look === 'hi' ? 0x552200 : 0)
    const dim = look === 'dim'
    mat.opacity = dim ? Math.min(base.op, 0.16) : base.op
    mat.transparent = dim || base.tr
    mat.depthWrite = dim ? false : base.dw
    mat.needsUpdate = true
  })
}
