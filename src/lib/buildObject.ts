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
export function primMesh(p: Prim): THREE.Mesh {
  const geo = p.t === 'box' ? boxGeo(p.s)
    : p.t === 'sph' ? new THREE.SphereGeometry(p.r, 24, 16)
    : new THREE.CylinderGeometry(p.r2 ?? p.r, p.r, p.h, 32)
  const mat = new THREE.MeshStandardMaterial({
    color: p.mat.c, metalness: p.mat.m ?? 0.05, roughness: p.mat.r ?? 0.6,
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
