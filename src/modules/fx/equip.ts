// Detailed, representative process equipment for the facility explorer.
// Built from primitives at typical proportions (vessels with heads, saddles, skirts and nozzles;
// platforms, handrails, caged ladders and stairs; pumps with motors and couplings; pipe racks with pipes and
// cable ladder). Each item is merged into one mesh per material and cached, so a whole plant stays light.
// These are teaching models, not a project's 3D model.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export type MatKey = 'steel' | 'galv' | 'white' | 'clad' | 'grat' | 'yellow' | 'red' | 'blue' | 'motor' | 'conc' | 'dark' | 'wall' | 'roof' | 'glass' | 'orange' | 'flame' | 'tank' | 'green' | 'black' | 'road'
export type Part = { key: MatKey; geo: THREE.BufferGeometry }

/* ---------------- procedural textures (1 texture unit = 1 m, see worldUV) ---------------- */
function canvasTex(size: number, draw: (g: CanvasRenderingContext2D, s: number) => void, repeat = 1): THREE.Texture | null {
  if (typeof document === 'undefined') return null
  const c = document.createElement('canvas'); c.width = c.height = size
  const g = c.getContext('2d'); if (!g) return null
  draw(g, size)
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
  return t
}
function rnd(seed: number) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 }
const noise = (lo: number, hi: number, seed: number) => (g: CanvasRenderingContext2D, s: number) => {
  const r = rnd(seed), img = g.createImageData(s, s)
  for (let i = 0; i < s * s; i++) { const v = lo + (hi - lo) * r(); img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255 }
  g.putImageData(img, 0, 0)
  // soft blotches
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${0.008 + r() * 0.02})`; g.beginPath(); g.arc(r() * s, r() * s, 6 + r() * s * 0.2, 0, 7); g.fill() }
}
const TEX = {
  noise: () => canvasTex(128, noise(236, 255, 7), 0.5),
  conc: () => canvasTex(256, noise(222, 252, 11), 0.25),
  ribs: () => canvasTex(128, (g, s) => { g.fillStyle = '#fff'; g.fillRect(0, 0, s, s); for (let i = 0; i < 5; i++) { const x = (i / 5) * s; const gr = g.createLinearGradient(x, 0, x + s / 5, 0); gr.addColorStop(0, '#d9d9d9'); gr.addColorStop(0.25, '#ffffff'); gr.addColorStop(0.55, '#f2f2f2'); gr.addColorStop(0.8, '#c4c4c4'); gr.addColorStop(1, '#d9d9d9'); g.fillStyle = gr; g.fillRect(x, 0, s / 5, s) } }, 1),
  seams: () => canvasTex(128, (g, s) => { noise(242, 255, 3)(g, s); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, 0, s, 2); g.fillRect(0, s / 2, s, 1) }, 1),
  plates: () => canvasTex(256, (g, s) => { noise(236, 255, 5)(g, s); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 0, s, 2); for (let i = 0; i < 3; i++) g.fillRect(((i + (i % 2) * 0.5) / 3) * s, 0, 2, s) }, 1 / 2.4),
  grat: () => canvasTex(64, (g, s) => { g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, s, s); g.fillStyle = '#ffffff'; for (let i = 0; i < s; i += 4) g.fillRect(i, 0, 1.4, s); for (let j = 0; j < s; j += 16) g.fillRect(0, j, s, 1.4) }, 2),
  sand: () => canvasTex(256, noise(222, 250, 13), 1 / 6),
  gravel: () => canvasTex(256, (g, s) => { noise(150, 230, 17)(g, s); const r = rnd(5); for (let i = 0; i < 900; i++) { const v = 120 + r() * 120 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(r() * s, r() * s, 1 + r() * 2.5, 1 + r() * 2.5) } }, 1 / 3),
  asphalt: () => canvasTex(256, noise(60, 110, 19), 1 / 4),
  sea: () => canvasTex(256, (g, s) => { const r = rnd(23); g.fillStyle = '#7fa6bf'; g.fillRect(0, 0, s, s); for (let i = 0; i < 500; i++) { g.strokeStyle = `rgba(255,255,255,${0.05 + r() * 0.15})`; g.beginPath(); const x = r() * s, y = r() * s; g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - 2, x + 12 + r() * 10, y); g.stroke() } }, 1 / 20),
}

let MATS: Record<MatKey, THREE.MeshStandardMaterial> | null = null
const MATS_X: Partial<Record<MatKey, THREE.MeshStandardMaterial>> = {}
export function mats() {
  if (MATS) return MATS
  const S = (color: string, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.2, ...o })
  const noise = TEX.noise(), conc = TEX.conc(), ribs = TEX.ribs(), seams = TEX.seams(), plates = TEX.plates(), grat = TEX.grat()
  MATS = {
    steel: S('#7f8b95', { metalness: 0.35, roughness: 0.55, map: noise }),
    galv: S('#b9c0c5', { metalness: 0.8, roughness: 0.38, map: noise }),
    white: S('#e6e9eb', { roughness: 0.42, metalness: 0.15, map: noise }),
    clad: S('#cfd5d9', { metalness: 0.75, roughness: 0.32, map: seams }),
    grat: S('#6b747b', { metalness: 0.5, roughness: 0.6, map: grat }),
    yellow: S('#e9b514', { roughness: 0.45 }),
    red: S('#b8322a', { roughness: 0.45 }),
    blue: S('#2b5e9c', { roughness: 0.4, metalness: 0.3 }),
    motor: S('#7d8a93', { roughness: 0.45, metalness: 0.35 }),
    conc: S('#c3bdb1', { roughness: 0.95, metalness: 0, map: conc }),
    dark: S('#3e464c', { roughness: 0.6, metalness: 0.4 }),
    wall: S('#e4dfd2', { roughness: 0.7, metalness: 0.1, map: ribs }),
    roof: S('#99a3ab', { roughness: 0.55, metalness: 0.45, map: ribs }),
    glass: S('#4f7189', { roughness: 0.12, metalness: 0.4 }),
    orange: S('#e0691d', { roughness: 0.45 }),
    flame: new THREE.MeshStandardMaterial({ color: '#ffb347', emissive: '#ff7a1a', emissiveIntensity: 2.2, transparent: true, opacity: 0.88, depthWrite: false }),
    tank: S('#eceeef', { roughness: 0.45, metalness: 0.12, map: plates }),
    green: S('#4d7f52', { roughness: 0.5 }),
    black: S('#1f2326', { roughness: 0.8 }),
    road: S('#6e6c68', { roughness: 0.95, metalness: 0, map: conc }),
  }
  return MATS
}
// a see-through version of a material, for walls of a selected building
export function matX(k: MatKey) {
  const m = mats()[k]
  return (MATS_X[k] ??= Object.assign(m.clone(), { transparent: true, opacity: 0.22, depthWrite: false }))
}
export const groundTex = () => ({ sand: TEX.sand(), gravel: TEX.gravel(), asphalt: TEX.asphalt(), sea: TEX.sea() })

/* ---------------- builder ---------------- */
type V3 = [number, number, number]
const UP = new THREE.Vector3(0, 1, 0)
class Bld {
  parts: Part[] = []
  put(g: THREE.BufferGeometry, key: MatKey, p: V3, r: V3 = [0, 0, 0], s: V3 = [1, 1, 1]) {
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s)))
    this.parts.push({ key, geo: g }); return this
  }
  box(w: number, h: number, d: number, p: V3, key: MatKey, ry = 0) { return this.put(new THREE.BoxGeometry(w, h, d), key, p, [0, ry, 0]) }
  cyl(r: number, h: number, p: V3, key: MatKey, axis: 'x' | 'y' | 'z' = 'y', seg = 20, rTop?: number) {
    return this.put(new THREE.CylinderGeometry(rTop ?? r, r, h, seg), key, p, axis === 'x' ? [0, 0, Math.PI / 2] : axis === 'z' ? [Math.PI / 2, 0, 0] : [0, 0, 0])
  }
  // ellipsoidal (2:1) head; dir = axis direction it points to
  head(r: number, p: V3, key: MatKey, dir: 'x+' | 'x-' | 'y+' | 'y-' | 'z+' | 'z-') {
    const g = new THREE.SphereGeometry(r, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2)
    const rot: Record<string, V3> = { 'y+': [0, 0, 0], 'y-': [Math.PI, 0, 0], 'x+': [0, 0, -Math.PI / 2], 'x-': [0, 0, Math.PI / 2], 'z+': [Math.PI / 2, 0, 0], 'z-': [-Math.PI / 2, 0, 0] }
    g.scale(1, 0.5, 1)
    return this.put(g, key, p, rot[dir])
  }
  sph(r: number, p: V3, key: MatKey, seg = 24) { return this.put(new THREE.SphereGeometry(r, seg, Math.max(8, seg / 2)), key, p) }
  cone(r: number, h: number, p: V3, key: MatKey, seg = 24) { return this.put(new THREE.ConeGeometry(r, h, seg), key, p) }
  torus(R: number, t: number, p: V3, key: MatKey, r: V3 = [Math.PI / 2, 0, 0], arc = Math.PI * 2) { return this.put(new THREE.TorusGeometry(R, t, 6, 28, arc), key, p, r) }
  // horizontal arc of a circle: th0 and arc in radians, measured from +x towards +z
  arcXZ(R: number, t: number, p: V3, th0: number, arc: number, key: MatKey) {
    const g = new THREE.TorusGeometry(R, t, 5, Math.max(8, Math.round(arc * 8)), arc)
    g.rotateX(Math.PI / 2); g.rotateY(-th0); g.translate(...p)
    this.parts.push({ key, geo: g }); return this
  }
  pipe(a: V3, b: V3, r: number, key: MatKey, seg = 10) {
    const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), v = Bv.clone().sub(A), len = v.length()
    if (len < 1e-3) return this
    const g = new THREE.CylinderGeometry(r, r, len, seg, 1, true)
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, v.normalize()))
    g.translate((A.x + Bv.x) / 2, (A.y + Bv.y) / 2, (A.z + Bv.z) / 2)
    this.parts.push({ key, geo: g }); return this
  }
  run(pts: V3[], r: number, key: MatKey) { for (let i = 1; i < pts.length; i++) this.pipe(pts[i - 1], pts[i], r, key); for (let i = 1; i < pts.length - 1; i++) this.sph(r * 1.02, pts[i], key, 10); return this }
  flange(r: number, p: V3, axis: 'x' | 'y' | 'z') { return this.cyl(r * 1.7, r * 0.5, p, 'steel', axis, 14) }
  valve(r: number, p: V3, axis: 'x' | 'z', wheel: MatKey = 'red') {
    this.box(axis === 'x' ? r * 3 : r * 2.2, r * 2.2, axis === 'x' ? r * 2.2 : r * 3, p, 'dark')
    this.cyl(r * 0.35, r * 3, [p[0], p[1] + r * 2.4, p[2]], 'dark', 'y', 8)
    return this.torus(r * 1.6, r * 0.18, [p[0], p[1] + r * 3.9, p[2]], wheel)
  }
  // handrail along a polyline at deck level y: top rail, knee rail and posts
  rail(pts: [number, number][], y: number, closed = false) {
    const P = closed ? [...pts, pts[0]] : pts
    for (let i = 1; i < P.length; i++) {
      const [x0, z0] = P[i - 1], [x1, z1] = P[i]
      this.pipe([x0, y + 1.1, z0], [x1, y + 1.1, z1], 0.03, 'yellow', 6).pipe([x0, y + 0.55, z0], [x1, y + 0.55, z1], 0.025, 'yellow', 6)
      const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 1.8))
      for (let k = 0; k <= n; k++) { if (k === n && i < P.length - 1) continue; const f = k / n; this.box(0.05, 1.1, 0.05, [x0 + (x1 - x0) * f, y + 0.55, z0 + (z1 - z0) * f], 'yellow') }
    }
    return this
  }
  deck(x0: number, x1: number, z0: number, z1: number, y: number, rails: ('n' | 's' | 'e' | 'w')[] = ['n', 's', 'e', 'w'], legs = false) {
    this.box(x1 - x0, 0.08, z1 - z0, [(x0 + x1) / 2, y, (z0 + z1) / 2], 'grat')
    this.box(x1 - x0, 0.2, 0.08, [(x0 + x1) / 2, y - 0.12, z0], 'steel').box(x1 - x0, 0.2, 0.08, [(x0 + x1) / 2, y - 0.12, z1], 'steel')
    const e: Record<string, [number, number][]> = { n: [[x0, z0], [x1, z0]], s: [[x0, z1], [x1, z1]], w: [[x0, z0], [x0, z1]], e: [[x1, z0], [x1, z1]] }
    for (const k of rails) this.rail(e[k], y)
    if (legs) for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) this.box(0.22, y, 0.22, [x, y / 2, z], 'steel')
    return this
  }
  // caged ladder on a wall whose outward normal points at angle a (radians in xz)
  ladder(x: number, z: number, y0: number, y1: number, a: number, cage = true) {
    const n = [Math.cos(a), Math.sin(a)], t = [-Math.sin(a), Math.cos(a)]
    const xs = x + n[0] * 0.25, zs = z + n[1] * 0.25
    for (const s of [-1, 1]) this.pipe([xs + t[0] * 0.22 * s, y0, zs + t[1] * 0.22 * s], [xs + t[0] * 0.22 * s, y1 + 1.1, zs + t[1] * 0.22 * s], 0.03, 'yellow', 6)
    for (let y = y0 + 0.3; y < y1; y += 0.3) this.pipe([xs - t[0] * 0.22, y, zs - t[1] * 0.22], [xs + t[0] * 0.22, y, zs + t[1] * 0.22], 0.015, 'yellow', 4)
    if (cage && y1 - y0 > 3) {
      const cx = xs + n[0] * 0.35, cz = zs + n[1] * 0.35
      for (let y = y0 + 2.4; y < y1 + 1; y += 1) this.arcXZ(0.38, 0.02, [cx, y, cz], a - Math.PI * 0.625, Math.PI * 1.25, 'yellow')
      for (let k = 0; k < 5; k++) { const ang = a - Math.PI * 0.55 + k * (Math.PI * 1.1 / 4); this.pipe([cx + Math.cos(ang) * 0.38, y0 + 2.4, cz + Math.sin(ang) * 0.38], [cx + Math.cos(ang) * 0.38, y1 + 1, cz + Math.sin(ang) * 0.38], 0.015, 'yellow', 4) }
    }
    return this
  }
  // straight stair from (x0,z0,y0) to (x1,z1,y1)
  stair(x0: number, z0: number, y0: number, x1: number, z1: number, y1: number, w = 0.9) {
    const L = Math.hypot(x1 - x0, z1 - z0), ang = Math.atan2(z1 - z0, x1 - x0), n = Math.max(2, Math.round((y1 - y0) / 0.2))
    const px = -Math.sin(ang), pz = Math.cos(ang)
    for (let k = 1; k <= n; k++) { const f = k / n; this.box(L / n + 0.05, 0.05, w, [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, z0 + (z1 - z0) * f], 'grat', -ang) }
    for (const s of [-1, 1]) {
      const ox = px * w / 2 * s, oz = pz * w / 2 * s
      this.pipe([x0 + ox, y0, z0 + oz], [x1 + ox, y1, z1 + oz], 0.06, 'steel', 6).pipe([x0 + ox, y0 + 0.95, z0 + oz], [x1 + ox, y1 + 0.95, z1 + oz], 0.03, 'yellow', 6)
    }
    return this
  }
  // annular grating platform round a vertical vessel, with outer handrail
  // start and arc are measured from +x towards +z, like arcXZ
  ring(R: number, y: number, wdt = 1.1, arc = Math.PI * 2, start = 0) {
    const g = new THREE.LatheGeometry([new THREE.Vector2(R, 0), new THREE.Vector2(R + wdt, 0), new THREE.Vector2(R + wdt, 0.08), new THREE.Vector2(R, 0.08), new THREE.Vector2(R, 0)], 36, Math.PI / 2 - start - arc, arc)
    this.put(g, 'grat', [0, y, 0])
    this.arcXZ(R + wdt, 0.03, [0, y + 1.1, 0], start, arc, 'yellow').arcXZ(R + wdt, 0.025, [0, y + 0.55, 0], start, arc, 'yellow')
    const n = Math.max(4, Math.round(arc * (R + wdt) / 1.8))
    for (let k = 0; k <= n; k++) { const a = start + (arc * k) / n; this.box(0.05, 1.1, 0.05, [Math.cos(a) * (R + wdt), y + 0.55, Math.sin(a) * (R + wdt)], 'yellow') }
    return this
  }
  // lattice mast (3 or 4 legs) tapering from rb at the base to rt at the top
  lattice(rb: number, rt: number, h: number, legs: number, key: MatKey = 'steel', step = 5, x = 0, z = 0) {
    const at = (k: number, y: number) => { const r = rb + (rt - rb) * (y / h), a = (k / legs) * Math.PI * 2 + Math.PI / legs; return [x + Math.cos(a) * r, y, z + Math.sin(a) * r] as V3 }
    for (let k = 0; k < legs; k++) this.pipe(at(k, 0), at(k, h), 0.16, key, 8)
    for (let y = 0; y < h; y += step) for (let k = 0; k < legs; k++) {
      const y1 = Math.min(h, y + step)
      this.pipe(at(k, y1), at((k + 1) % legs, y1), 0.07, key, 5).pipe(at(k, y), at((k + 1) % legs, y1), 0.06, key, 5)
    }
    return this
  }
  // a nozzle with flange sticking out of a surface point along an axis
  nozzle(p: V3, axis: 'x' | 'y' | 'z', sign: number, r = 0.18, len = 0.5) {
    const d: V3 = axis === 'x' ? [sign * len / 2, 0, 0] : axis === 'y' ? [0, sign * len / 2, 0] : [0, 0, sign * len / 2]
    this.cyl(r, len, [p[0] + d[0], p[1] + d[1], p[2] + d[2]], 'white', axis, 12)
    return this.flange(r, [p[0] + d[0] * 2, p[1] + d[1] * 2, p[2] + d[2] * 2], axis)
  }
  // pipe from a point on the equipment across to the pipe rack (rack centre is at local z = toward * reach)
  toRack(x: number, y: number, z: number, r: number, toward: number, reach: number, key: MatKey = 'galv', tier = 4.95) {
    if (!reach) return this
    const zr = toward * (reach - 2.2)
    return this.run([[x, y, z], [x, tier + r, z], [x, tier + r, zr]], r, key)
  }
}

/* ---------------- equipment ---------------- */
export type ShapeKey = 'wellhead' | 'pumpjack' | 'esp' | 'manifold' | 'hsep' | 'vsep' | 'column' | 'furnace' | 'pumps' | 'comp' | 'aircool' | 'exch'
  | 'tank' | 'sphere' | 'flare' | 'bldg' | 'shelter' | 'meter' | 'pig' | 'valve' | 'loading' | 'jetty' | 'cooltower' | 'gt' | 'skid' | 'lngtank' | 'coldbox' | 'reactor' | 'silo'

function hsep(b: Bld, w: number, d: number, h: number, tw: number, reach: number) {
  const R = Math.min(d * 0.32, h * 0.3), L = w * 0.66, cy = R + 1.3
  b.cyl(R, L, [0, cy, 0], 'white', 'x', 28).head(R, [L / 2, cy, 0], 'white', 'x+').head(R, [-L / 2, cy, 0], 'white', 'x-')
  for (const x of [-L * 0.32, L * 0.32]) { b.box(1.2, 1.1, R * 1.9, [x, 0.55, 0], 'conc').box(0.5, R * 0.9, R * 1.6, [x, 1.1 + R * 0.35, 0], 'steel') }
  for (const x of [-L * 0.3, -L * 0.05, L * 0.15, L * 0.36]) b.nozzle([x, cy + R, 0], 'y', 1, 0.16, 0.45)
  b.nozzle([L / 2 + R * 0.5, cy, 0], 'x', 1, 0.35, 0.3) // manway on the head
  // level bridle
  b.pipe([L * 0.1, cy - R * 0.7, R + 0.5], [L * 0.1, cy + R * 0.7, R + 0.5], 0.08, 'white').pipe([L * 0.1, cy - R * 0.6, R], [L * 0.1, cy - R * 0.6, R + 0.5], 0.06, 'white').pipe([L * 0.1, cy + R * 0.6, R], [L * 0.1, cy + R * 0.6, R + 0.5], 0.06, 'white')
  // second level bridle, sight glasses and an instrument JB on a post (as on the field photos)
  b.pipe([-L * 0.15, cy - R * 0.7, R + 0.5], [-L * 0.15, cy + R * 0.5, R + 0.5], 0.08, 'white').pipe([-L * 0.15, cy - R * 0.6, R], [-L * 0.15, cy - R * 0.6, R + 0.5], 0.06, 'white').pipe([-L * 0.15, cy + R * 0.4, R], [-L * 0.15, cy + R * 0.4, R + 0.5], 0.06, 'white')
  for (const x of [L * 0.22, L * 0.26]) b.box(0.12, R * 1.1, 0.12, [x, cy - R * 0.1, R + 0.35], 'glass')
  b.box(0.1, 1.5, 0.1, [-L * 0.05, 0.75, R + 1.4], 'galv').box(0.5, 0.45, 0.25, [-L * 0.05, 1.6, R + 1.4], 'blue')
  // skid base frame
  for (const z of [-R * 0.95, R * 0.95]) b.box(L * 0.85, 0.35, 0.3, [0, 0.18, z], 'steel')
  // PSV on top
  b.cyl(0.18, 0.9, [L * 0.36, cy + R + 1.2, 0], 'red', 'y', 10)
  // top platform with ladder
  const py = cy + R + 0.05
  b.deck(-L * 0.35, L * 0.35, -0.8, 0.8, py, ['n', 's', 'w']).ladder(L * 0.35 + 0.2, 0.3, 0, py, 0)
  // inlet and outlet to the rack
  b.toRack(-L * 0.42, cy + R * 0.6, 0, 0.22, tw, reach).toRack(L * 0.45, cy - R * 0.2, 0, 0.18, tw, reach, 'white')
}
function vvessel(b: Bld, w: number, h: number, tw: number, reach: number, insulated: boolean, platforms = 1) {
  const R = w * 0.3, skirt = 2.2, top = h - R * 0.5, key: MatKey = insulated ? 'clad' : 'white'
  b.cyl(R * 1.02, skirt, [0, skirt / 2, 0], 'steel', 'y', 28).cyl(R, top - skirt, [0, skirt + (top - skirt) / 2, 0], key, 'y', 28).head(R, [0, top, 0], key, 'y+')
  b.box(R * 2.6, 0.3, R * 2.6, [0, 0.15, 0], 'conc')
  for (let k = 1; k <= platforms; k++) { const y = skirt + (top - skirt) * (k / (platforms + 0.4)); b.ring(R, y, 1.1, Math.PI * 1.5, Math.PI * 0.25) }
  b.ring(R * 0.55, top + R * 0.5, 0.9, Math.PI * 2, 0)
  b.ladder(0, R + 1.15, 0, top + R * 0.5, Math.PI / 2)
  for (let k = 0; k < 4; k++) b.nozzle([Math.cos(k * 1.6) * R, skirt + (top - skirt) * (0.2 + k * 0.2), Math.sin(k * 1.6) * R], 'x', Math.cos(k * 1.6) > 0 ? 1 : -1, 0.14, 0.4)
  b.cyl(0.18, 0.9, [0, top + R * 0.5 + 0.5, 0], 'red', 'y', 10)
  b.toRack(R * 0.2, top + R * 0.45, 0, 0.2, tw, reach, insulated ? 'clad' : 'galv').toRack(-R * 0.4, skirt + 0.4, R * 0.5, 0.18, tw, reach)
}
function column(b: Bld, w: number, h: number, tw: number, reach: number) {
  const R = w * 0.2, skirt = 3, tr = h * 0.62, R2 = R * 0.78, top = h - R2 * 0.5
  b.box(R * 3, 0.4, R * 3, [0, 0.2, 0], 'conc').cyl(R * 1.02, skirt, [0, skirt / 2, 0], 'steel', 'y', 28)
  b.cyl(R, tr - skirt, [0, skirt + (tr - skirt) / 2, 0], 'clad', 'y', 28).cyl(R, 2, [0, tr + 1, 0], 'clad', 'y', 28, R2).cyl(R2, top - tr - 2, [0, tr + 2 + (top - tr - 2) / 2, 0], 'clad', 'y', 28).head(R2, [0, top, 0], 'clad', 'y+')
  for (let y = skirt + 6; y < top - 2; y += 7.5) b.ring(y > tr ? R2 : R, y, 1.2, Math.PI * 1.4, Math.PI * 0.3)
  b.ring(R2 * 0.5, top + R2 * 0.5, 0.9)
  b.ladder(0, R + 1.25, 0, top + R2 * 0.5, Math.PI / 2)
  // davit at the top
  b.pipe([R2 + 0.2, top - 1, -0.3], [R2 + 0.2, top + 3, -0.3], 0.1, 'yellow').pipe([R2 + 0.2, top + 3, -0.3], [R2 + 2.2, top + 3, -0.3], 0.08, 'yellow')
  // overhead vapour line down the side to the rack, reboiler return and side draws
  b.run([[0, top + R2 * 0.45, 0], [0, top + 1.6, 0], [-R - 1.4, top + 1.6, 0], [-R - 1.4, 7.1, 0], [-R - 1.4, 7.1, tw * (reach - 2.2)]], 0.32, 'clad')
  for (const f of [0.3, 0.55, 0.8]) b.nozzle([R * Math.cos(2.4), skirt + (tr - skirt) * f, R * Math.sin(2.4)], 'z', 1, 0.15, 0.5)
  b.toRack(R * 0.6, skirt + 0.6, 0, 0.22, tw, reach)
}
function furnace(b: Bld, w: number, d: number, h: number, tw: number, reach: number) {
  const bw = w * 0.78, bd = d * 0.72, legs = 2.6, bh = h * 0.42
  for (const x of [-bw / 2, bw / 2]) for (const z of [-bd / 2, bd / 2]) b.box(0.5, legs, 0.5, [x, legs / 2, z], 'steel')
  b.box(bw, bh, bd, [0, legs + bh / 2, 0], 'steel')
  for (let x = -bw / 2 + 1; x < bw / 2; x += 1.6) for (const z of [-bd / 2 - 0.08, bd / 2 + 0.08]) b.box(0.15, bh, 0.15, [x, legs + bh / 2, z], 'dark')
  for (let x = -bw / 2 + 1.5; x < bw / 2 - 1; x += 2.2) for (let z = -bd / 2 + 1.5; z < bd / 2 - 1; z += 2.2) b.cyl(0.35, 1.2, [x, legs - 0.6, z], 'dark', 'y', 10)
  const cw = bw * 0.6, cd = bd * 0.65, ch = h * 0.14, cy = legs + bh
  b.cyl(cw * 0.5, 1.4, [0, cy + 0.7, 0], 'steel', 'y', 4, cw * 0.3).box(cw, ch, cd, [0, cy + 1.4 + ch / 2, 0], 'steel')
  const sy = cy + 1.4 + ch
  b.cyl(0.9, h - sy + 4, [0, sy + (h - sy + 4) / 2, 0], 'dark', 'y', 18).ring(0.9, h - 2, 0.9)
  b.deck(-bw / 2 - 1.2, bw / 2 + 1.2, -bd / 2 - 1.2, -bd / 2, legs + bh * 0.45, ['n', 'e', 'w'])
  b.deck(-bw / 2 - 1.2, bw / 2 + 1.2, bd / 2, bd / 2 + 1.2, legs + bh * 0.45, ['s', 'e', 'w'])
  b.stair(-bw / 2 - 1.2 - 4.5, -bd / 2 - 0.6, 0, -bw / 2 - 1.2, -bd / 2 - 0.6, legs + bh * 0.45)
  b.ladder(0.9 * Math.cos(1.2), 0.9 * Math.sin(1.2), sy, h - 2, 1.2)
  b.toRack(bw * 0.3, cy + 2, cd / 2, 0.2, tw, reach).toRack(-bw * 0.3, cy + 2, cd / 2 * tw, 0.2, tw, reach)
}
function pumps(b: Bld, w: number, d: number, tw: number, reach: number, n = 4) {
  b.box(w, 0.25, d * 0.75, [0, 0.12, 0], 'conc')
  for (let k = 0; k < n; k++) {
    const x = -w / 2 + (w / n) * (k + 0.5)
    b.box(1.1, 0.35, 3.2, [x, 0.42, 0], 'conc').box(0.95, 0.12, 3, [x, 0.66, 0], 'dark')
    b.cyl(0.42, 0.55, [x, 1.15, -0.9], 'green', 'z', 20).cyl(0.2, 0.6, [x, 1.15, -1.45], 'green', 'z', 12) // volute and suction
    b.box(0.5, 0.42, 0.5, [x, 1.05, -0.2], 'yellow') // coupling guard
    b.cyl(0.4, 1.2, [x, 1.15, 0.65], 'motor', 'z', 22).cyl(0.36, 0.3, [x, 1.15, 1.4], 'dark', 'z', 18) // motor and fan cowl
    for (let f = 0; f < 6; f++) b.box(0.04, 0.84, 1.1, [x, 1.15, 0.65], 'motor', f * Math.PI / 6)
    b.box(0.26, 0.26, 0.3, [x + 0.45, 1.25, 0.65], 'motor') // terminal box
    b.run([[x, 1.15, -1.75], [x, 1.15, -2.3], [x, 5.1, -2.3], [x, 5.1, tw * (reach - 2.2)]], 0.15, 'galv')
    b.valve(0.13, [x, 2.2, -2.3], 'x').run([[x, 1.6, -0.9], [x, 3.2, -0.9], [x + 0.5, 3.2, -0.9]], 0.11, 'galv').valve(0.1, [x, 2.4, -0.9], 'x')
  }
  b.pipe([-w / 2 + 0.5, 3.2, -0.9], [w / 2 - 0.5, 3.2, -0.9], 0.18, 'galv')
  b.toRack(w / 2 - 0.5, 3.2, -0.9, 0.18, tw, reach)
}
function compressor(b: Bld, w: number, d: number, h: number, tw: number, reach: number) {
  b.box(w, 0.3, d, [0, 0.15, 0], 'conc')
  for (const x of [-w / 2, -w / 6, w / 6, w / 2]) for (const z of [-d / 2, d / 2]) b.box(0.35, h, 0.35, [x, h / 2, z], 'steel')
  for (const z of [-d / 2, d / 2]) b.box(w, 0.4, 0.3, [0, h, z], 'steel')
  b.box(w + 1, 0.15, d + 1.4, [0, h + 0.6, 0], 'roof')
  for (const x of [-w / 2, -w / 6, w / 6, w / 2]) b.put(new THREE.CylinderGeometry(0.1, 0.1, d, 4), 'steel', [x, h + 0.3, 0], [Math.PI / 2, 0, 0])
  b.box(w * 0.95, 0.35, 0.35, [0, h - 1, 0], 'yellow') // crane beam
  b.box(w * 0.55, 1.2, d * 0.45, [-w * 0.1, 0.9, 0], 'conc').box(w * 0.4, 1.2, d * 0.22, [-w * 0.1, 2.1, 0], 'dark')
  for (let k = 0; k < 3; k++) for (const s of [-1, 1]) { const x = -w * 0.25 + k * w * 0.15; b.cyl(0.65, d * 0.22, [x, 2.2, s * d * 0.22], 'motor', 'z', 18).cyl(0.75, 0.25, [x, 2.2, s * d * 0.34], 'dark', 'z', 18).cyl(0.55, 2.4, [x, 4.2, s * d * 0.22], 'white', 'z', 18) }
  b.cyl(1.25, w * 0.22, [w * 0.25, 1.85, 0], 'motor', 'x', 26).box(1.2, 0.9, 1, [w * 0.25, 3.3, 1], 'motor')
  b.toRack(-w * 0.25, 4.2, 0, 0.25, tw, reach, 'white').toRack(-w * 0.05, 4.2, 0, 0.25, tw, reach, 'white')
}
function aircool(b: Bld, w: number, d: number, h: number, tw: number, reach: number) {
  const top = h * 0.78
  for (const x of [-w / 2 + 0.5, 0, w / 2 - 0.5]) for (const z of [-d / 2 + 0.5, d / 2 - 0.5]) b.box(0.4, top, 0.4, [x, top / 2, z], 'steel')
  for (const z of [-d / 2 + 0.5, d / 2 - 0.5]) b.box(w, 0.35, 0.3, [0, top - 1.8, z], 'steel')
  const bays = 3
  for (let k = 0; k < bays; k++) {
    const x = -w / 2 + (w / bays) * (k + 0.5)
    b.box(w / bays - 0.3, 1.3, d - 1, [x, top - 1.1, 0], 'galv') // plenum
    for (const z of [-d * 0.22, d * 0.22]) { b.cyl(1.7, 0.5, [x, top - 2, z], 'galv', 'y', 28).torus(1.7, 0.08, [x, top - 2.25, z], 'dark'); for (let f = 0; f < 4; f++) b.box(3.2, 0.03, 0.35, [x, top - 2.3, z], 'dark', f * Math.PI / 4); b.cyl(0.3, 0.6, [x, top - 2.7, z], 'motor', 'y', 12) }
  }
  b.box(w, 0.5, d - 0.8, [0, top + 0.1, 0], 'galv')
  for (const x of [-w / 2 - 0.5, w / 2 + 0.5]) b.box(1, 1.2, d - 0.8, [x, top + 0.2, 0], 'dark') // headers
  b.deck(-w / 2 - 1, w / 2 + 1, d / 2 - 0.4, d / 2 + 0.8, top + 0.9, ['s', 'e', 'w']).ladder(w / 2 + 1, d / 2 + 0.3, 0, top + 0.9, 0)
  b.toRack(-w / 2 - 0.5, top + 0.4, 0, 0.25, tw, reach, 'clad').toRack(w / 2 + 0.5, top + 0.4, 0, 0.22, tw, reach)
}
function exch(b: Bld, w: number, d: number, tw: number, reach: number) {
  for (const [y, z] of [[1.4, -d * 0.2], [3.1, -d * 0.2], [1.4, d * 0.22]] as [number, number][]) {
    const R = 0.55, L = w * 0.6
    b.cyl(R, L, [0, y, z], 'white', 'x', 20).cyl(R * 1.25, 0.2, [L / 2, y, z], 'steel', 'x', 20).cyl(R, 0.8, [L / 2 + 0.5, y, z], 'white', 'x', 20).head(R, [L / 2 + 0.9, y, z], 'white', 'x+').head(R, [-L / 2, y, z], 'white', 'x-')
    for (const x of [-L * 0.3, L * 0.3]) b.box(0.4, y - 0.2, 1.2, [x, (y - 0.2) / 2, z], y > 2 ? 'steel' : 'conc')
    b.nozzle([L / 2 + 0.5, y + R, z], 'y', 1, 0.14, 0.4).nozzle([-L * 0.3, y + R, z], 'y', 1, 0.14, 0.4)
  }
  b.toRack(-w * 0.18, 3.9, -d * 0.2, 0.15, tw, reach)
}
function tank(b: Bld, w: number, h: number, id = '') {
  const efr = id === 'tk'
  const R = w * 0.38, bund = w * 0.5
  for (const [x, z, l, rot] of [[0, -bund, 2 * bund, 0], [0, bund, 2 * bund, 0], [-bund, 0, 2 * bund, Math.PI / 2], [bund, 0, 2 * bund, Math.PI / 2]] as [number, number, number, number][]) b.box(l, 1.3, 0.35, [x, 0.65, z], 'conc', rot)
  b.cyl(R + 0.6, 0.5, [0, 0.25, 0], 'conc', 'y', 40)
  if (efr) b.put(new THREE.CylinderGeometry(R, R, h, 48, 1, true), 'tank', [0, h / 2 + 0.5, 0]).cyl(R, 0.2, [0, 0.6, 0], 'tank', 'y', 48)
  else b.cyl(R, h, [0, h / 2 + 0.5, 0], 'tank', 'y', 48)
  b.torus(R + 0.15, 0.12, [0, h - 0.4, 0], 'steel')
  if (efr) {
    // external floating roof: open top, roof deck riding on the liquid, rolling ladder, wind girder and top walkway
    const ry = h * 0.62
    b.cyl(R - 0.3, 0.6, [0, ry, 0], 'steel', 'y', 48).torus(R - 0.25, 0.12, [0, ry + 0.35, 0], 'dark')
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; b.cyl(0.25, 0.8, [Math.cos(a) * R * 0.5, ry + 0.6, Math.sin(a) * R * 0.5], 'grat', 'y', 8) }
    b.pipe([R - 0.4, h + 0.5, 0], [R * 0.2, ry + 0.4, 0], 0.06, 'yellow', 6).pipe([R - 0.4, h + 0.5, 0.6], [R * 0.2, ry + 0.4, 0.6], 0.06, 'yellow', 6)
    b.ring(R, h - 1.1, 1.2, Math.PI * 2, 0) // wind girder doubling as walkway
    b.torus(R + 0.1, 0.03, [0, h + 1.6, 0], 'yellow')
  } else {
    b.cone(R * 1.01, R * 0.18, [0, h + 0.5 + R * 0.09, 0], 'tank', 48)
    b.torus(R - 0.2, 0.03, [0, h + 1.6, 0], 'yellow').torus(R - 0.2, 0.025, [0, h + 1.05, 0], 'yellow')
  }
  // spiral stair round the shell
  const n = Math.round(h / 0.21), turn = Math.PI * 0.85, w0 = 0.9
  for (let k = 0; k < n; k++) { const a = (k / n) * turn, y = 0.5 + (k / n) * h; b.box(0.28, 0.05, w0, [Math.cos(a) * (R + w0 / 2 + 0.05), y, Math.sin(a) * (R + w0 / 2 + 0.05)], 'grat', -a) }
  const seg = 18
  for (let k = 0; k < seg; k++) { const a0 = (k / seg) * turn, a1 = ((k + 1) / seg) * turn, y0 = 0.5 + (k / seg) * h, y1 = 0.5 + ((k + 1) / seg) * h; const Ro = R + w0 + 0.05; b.pipe([Math.cos(a0) * Ro, y0 + 1, Math.sin(a0) * Ro], [Math.cos(a1) * Ro, y1 + 1, Math.sin(a1) * Ro], 0.03, 'yellow', 5).pipe([Math.cos(a0) * Ro, y0 - 0.1, Math.sin(a0) * Ro], [Math.cos(a1) * Ro, y1 - 0.1, Math.sin(a1) * Ro], 0.06, 'steel', 5) }
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; b.box(0.5, 0.6, 0.5, [Math.cos(a) * (R - 0.1), h + 0.1, Math.sin(a) * (R - 0.1)], 'red') } // foam chambers
  for (const a of [Math.PI * 1.2, Math.PI * 1.45]) { const x = Math.cos(a) * R, z = Math.sin(a) * R; b.nozzle([x, 1.3, z], 'x', -1, 0.3, 0.6).run([[x - 0.6, 1.3, z], [x - 0.6, 1.3, z - 6], [-bund - 1, 1.3, z - 6]], 0.28, 'galv') }
}
function sphere(b: Bld, w: number, h: number) {
  const R = w * 0.42, cy = h * 0.55, legs = 8
  b.sph(R, [0, cy, 0], 'white', 36)
  for (let k = 0; k < legs; k++) { const a = (k / legs) * Math.PI * 2; b.box(0.5, cy, 0.5, [Math.cos(a) * R, cy / 2, Math.sin(a) * R], 'white'); b.box(1.2, 0.4, 1.2, [Math.cos(a) * R, 0.2, Math.sin(a) * R], 'conc') }
  for (let k = 0; k < legs; k++) { const a0 = (k / legs) * Math.PI * 2, a1 = ((k + 1) / legs) * Math.PI * 2; b.pipe([Math.cos(a0) * R, 1, Math.sin(a0) * R], [Math.cos(a1) * R, cy * 0.75, Math.sin(a1) * R], 0.05, 'steel', 5).pipe([Math.cos(a1) * R, 1, Math.sin(a1) * R], [Math.cos(a0) * R, cy * 0.75, Math.sin(a0) * R], 0.05, 'steel', 5) }
  b.ring(R * 0.35, cy + R - 0.15, 1)
  b.stair(R + 6, -R * 0.2, 0, R * 0.2, -R * 0.2, cy + R * 0.95, 0.9)
  b.nozzle([0, cy - R, 0], 'y', -1, 0.3, 1).run([[0, cy - R - 1, 0], [0, 1, 0], [R + 3, 1, 0]], 0.25, 'galv')
}
function lng(b: Bld, w: number, h: number) {
  const R = w * 0.45
  b.cyl(R, h * 0.82, [0, h * 0.41, 0], 'conc', 'y', 56).put(new THREE.SphereGeometry(R, 48, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.22, 1), 'conc', [0, h * 0.82, 0])
  b.box(w * 0.35, 1, 4, [0, h * 0.82 + R * 0.22 + 0.5, 0], 'grat').rail([[-w * 0.17, -2], [w * 0.17, -2], [w * 0.17, 2], [-w * 0.17, 2]], h * 0.82 + R * 0.22 + 0.55, true)
  for (let k = 0; k < 4; k++) b.cyl(0.6, 4, [-w * 0.12 + k * w * 0.08, h * 0.82 + R * 0.22 + 2.5, 0], 'white', 'y', 14)
  b.lattice(2.5, 2.5, h * 0.95, 4, 'steel', 4, R + 4, 0)
  for (let y = 4; y < h * 0.95; y += 4) b.box(5, 0.08, 5, [R + 4, y, 0], 'grat')
  b.run([[R + 4, h * 0.9, 0], [R * 0.5, h * 0.9 + R * 0.12, 0]], 0.5, 'clad')
}
function flare(b: Bld, h: number, tw: number, reach: number) {
  b.lattice(6, 1.8, h - 4, 3, 'steel', 6)
  b.cyl(0.6, h, [0, h / 2, 0], 'dark', 'y', 14).cyl(0.95, 3, [0, h + 1.5, 0], 'steel', 'y', 14)
  b.put(new THREE.ConeGeometry(1.7, 7, 14), 'flame', [0.4, h + 6.4, 0], [0, 0, -0.12]).put(new THREE.ConeGeometry(1, 4.5, 12), 'flame', [0.2, h + 5.3, 0])
  b.ring(1, h - 4.5, 1.1).ring(1, h * 0.55, 1.1, Math.PI)
  b.ladder(0, 2.2, 0, h - 4.5, Math.PI / 2)
  // knock-out drum and header
  b.cyl(1.6, 9, [0, 2.1, 6 * tw], 'white', 'x', 22).head(1.6, [4.5, 2.1, 6 * tw], 'white', 'x+').head(1.6, [-4.5, 2.1, 6 * tw], 'white', 'x-')
  for (const x of [-2.5, 2.5]) b.box(0.6, 1, 2.6, [x, 0.5, 6 * tw], 'conc')
  b.run([[0, 3.7, 6 * tw], [0, 3.7, 0.4], [0, 0.9, 0.4]], 0.45, 'galv').run([[-4, 3.7, 6 * tw], [-4, 7.1, 6 * tw], [-4, 7.1, tw * (reach - 2.2)]], 0.45, 'galv')
}
function building(b: Bld, w: number, d: number, h: number) {
  b.box(w + 1.2, 0.3, d + 1.2, [0, 0.15, 0], 'conc')
  b.box(w, h, d, [0, h / 2 + 0.3, 0], 'wall') // shell: see-through when selected
  b.box(w + 0.4, 0.5, d + 0.4, [0, h + 0.55, 0], 'roof')
  for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) b.box(0.25, h + 0.6, 0.25, [x, (h + 0.6) / 2, z], 'dark')
  for (const x of [-w * 0.3, w * 0.1]) { b.box(1.8, 2.4, 0.12, [x, 1.5, d / 2 + 0.04], 'dark'); b.stair(x, d / 2 + 2.6, 0, x, d / 2 + 0.6, 0.3, 1.6) }
  for (const x of [-w * 0.42, w * 0.32, w * 0.42]) b.box(1.1, 0.8, 0.1, [x, h * 0.65, d / 2 + 0.05], 'dark')
  for (let k = 0; k < 3; k++) { const x = -w * 0.3 + k * w * 0.3; b.box(2.2, 1.1, 1.6, [x, h + 1.35, 0], 'galv').cyl(0.6, 0.1, [x, h + 1.95, 0], 'dark', 'y', 16) }
  b.box(0.12, 1.2, w * 0.25, [w / 2 + 0.07, h * 0.6, 0], 'glass', Math.PI / 2)
  // transformer bays beside the building
  for (const z of [-d * 0.2, d * 0.2]) { b.box(3.2, 3, 2.4, [-w / 2 - 3.5, 1.5, z], 'motor'); for (let f = 0; f < 6; f++) b.box(0.08, 2.4, 2.6, [-w / 2 - 4.9 + f * 0.5, 1.5, z], 'motor'); for (let i = 0; i < 3; i++) b.cyl(0.12, 0.8, [-w / 2 - 3.5 + (i - 1) * 0.6, 3.4, z], 'white', 'y', 8) }
}
function shelter(b: Bld, w: number, d: number, h: number) {
  b.box(w, 0.25, d, [0, 0.12, 0], 'conc')
  for (const x of [-w / 2 + 0.3, w / 2 - 0.3]) for (const z of [-d / 2 + 0.3, d / 2 - 0.3]) b.box(0.2, h, 0.2, [x, h / 2, z], 'galv')
  b.box(w + 0.6, 0.15, d + 0.6, [0, h + 0.1, 0], 'roof')
  for (let k = 0; k < 3; k++) b.box(1, 2, 0.5, [-w * 0.3 + k * w * 0.3, 1.25, 0], k === 1 ? 'galv' : 'motor')
}
function manifold(b: Bld, w: number, d: number, tw: number, reach: number, kind: string) {
  for (let x = -w / 2 + 1; x < w / 2; x += 3) b.box(0.6, 0.5, d * 0.9, [x, 0.25, 0], 'conc')
  const n = kind === 'pig' ? 1 : 4
  for (let k = 0; k < n; k++) {
    const z = -d * 0.3 + (d * 0.6) * (n > 1 ? k / (n - 1) : 0.5), y = 1.1
    if (kind === 'pig') { b.cyl(0.55, w * 0.55, [w * 0.1, y + 0.3, 0], 'galv', 'x', 18).cyl(0.75, 0.3, [w * 0.39, y + 0.3, 0], 'dark', 'x', 18).cyl(0.38, w * 0.4, [-w * 0.35, y + 0.3, 0], 'galv', 'x', 14).valve(0.3, [-w * 0.2, y + 0.3, 0], 'x').run([[0, y + 0.85, 0], [0, y + 2, 0], [-w * 0.3, y + 2, 0], [-w * 0.3, y + 0.6, 0]], 0.15, 'galv'); continue }
    b.pipe([-w / 2 + 0.5, y, z], [w / 2 - 0.5, y, z], 0.22, 'galv', 12)
    for (const x of [-w * 0.3, 0.1 * w, w * 0.3]) b.flange(0.22, [x, y, z], 'x')
    b.valve(0.2, [-w * 0.18, y, z], 'x', kind === 'valve' ? 'yellow' : 'red')
    if (kind === 'valve') b.box(0.6, 0.8, 0.6, [-w * 0.18, y + 1.3, z], 'yellow')
    if (kind === 'meter') b.cyl(0.3, 0.9, [w * 0.15, y, z], 'motor', 'x', 14).box(0.25, 0.4, 0.2, [w * 0.15, y + 0.6, z], 'galv')
  }
  if (kind === 'meter') { b.box(w + 0.6, 0.15, d + 0.6, [0, 4.1, 0], 'roof'); for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) b.box(0.2, 4, 0.2, [x, 2, z], 'galv') }
  if (kind === 'manifold') b.pipe([w * 0.42, 1.1, -d * 0.35], [w * 0.42, 1.1, d * 0.35], 0.3, 'galv')
  b.toRack(w * 0.42, 1.1, 0, 0.28, tw, reach)
}
function wellhead(b: Bld, w: number) {
  // Pad with a cellar, then the wellhead spools and a Christmas tree as seen on producing wells:
  // studded flanges, gate valves with handwheels, a crossover tee with an actuated wing valve and a choke.
  b.box(w, 0.25, w, [0, 0.12, 0], 'conc').box(2.2, 0.06, 2.2, [0, 0.26, 0], 'grat')
  b.rail([[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1]], 0.26)
  const studs = (y: number, r: number) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; b.cyl(0.025, 0.22, [Math.cos(a) * r, y, Math.sin(a) * r], 'dark', 'y', 6) } }
  const spool = (y: number, r: number, hh: number, key: MatKey) => { b.cyl(r * 1.55, 0.1, [0, y + 0.05, 0], 'steel', 'y', 20); studs(y + 0.05, r * 1.35); b.cyl(r, hh, [0, y + 0.1 + hh / 2, 0], key, 'y', 18); b.cyl(r * 1.55, 0.1, [0, y + 0.15 + hh, 0], 'steel', 'y', 20); studs(y + 0.15 + hh, r * 1.35); return y + 0.2 + hh }
  // casing head and tubing head with side outlets and annulus valves
  let y = spool(0.3, 0.42, 0.45, 'red')
  for (const s of [-1, 1]) { b.pipe([s * 0.4, 0.55, 0], [s * 1.0, 0.55, 0], 0.07, 'steel'); b.box(0.24, 0.24, 0.2, [s * 0.85, 0.55, 0], 'dark'); b.torus(0.13, 0.025, [s * 0.85, 0.78, 0], 'red', [0, 0, 0]) }
  y = spool(y, 0.36, 0.4, 'red')
  b.pipe([0.36, y - 0.25, 0], [0.9, y - 0.25, 0], 0.06, 'steel'); b.cyl(0.08, 0.06, [0.95, y - 0.25, 0], 'white', 'x', 12) // gauge on the tubing head
  // gate valve: body, bonnet, stem and handwheel facing the operator (z+)
  const gate = (yy: number) => { b.box(0.5, 0.42, 0.42, [0, yy + 0.21, 0], 'dark'); studs(yy, 0.32); b.cyl(0.13, 0.35, [0, yy + 0.21, 0.36], 'dark', 'z', 10).cyl(0.03, 0.25, [0, yy + 0.21, 0.66], 'steel', 'z', 6).torus(0.22, 0.03, [0, yy + 0.21, 0.8], 'red', [0, 0, 0]); return yy + 0.48 }
  y = gate(y + 0.05) // lower master
  // upper master: actuated (cylinder on top would clash with the stack, so the actuator sits on the side)
  b.box(0.5, 0.42, 0.42, [0, y + 0.21, 0], 'dark'); b.cyl(0.18, 0.5, [0, y + 0.21, 0.5], 'yellow', 'z', 14).cyl(0.2, 0.06, [0, y + 0.21, 0.78], 'dark', 'z', 14); y += 0.48
  // crossover tee with two wing branches
  b.box(0.46, 0.46, 0.46, [0, y + 0.23, 0], 'red'); const ty = y + 0.23; y += 0.5
  for (const s of [-1, 1]) {
    b.pipe([s * 0.23, ty, 0], [s * 0.6, ty, 0], 0.1, 'red'); b.box(0.4, 0.38, 0.38, [s * 0.78, ty, 0], 'dark')
    if (s > 0) { b.cyl(0.17, 0.55, [0.78, ty + 0.48, 0], 'yellow', 'y', 14).cyl(0.19, 0.06, [0.78, ty + 0.78, 0], 'dark', 'y', 14) } // actuated production wing
    else b.cyl(0.03, 0.3, [-0.78, ty + 0.34, 0], 'steel', 'y', 6).torus(0.2, 0.03, [-0.78, ty + 0.5, 0], 'red', [Math.PI / 2, 0, 0]) // manual kill wing
  }
  // choke and flowline to the manifold
  b.pipe([0.98, ty, 0], [1.3, ty, 0], 0.09, 'steel').box(0.36, 0.3, 0.3, [1.48, ty, 0], 'dark').cyl(0.08, 0.35, [1.48, ty + 0.32, 0], 'steel', 'y', 8)
  b.run([[1.66, ty, 0], [1.9, ty, 0], [1.9, 0.6, 0], [w / 2 + 3, 0.6, 0]], 0.09, 'galv')
  // swab valve, tree cap and pressure gauge
  y = gate(y)
  b.cyl(0.2, 0.3, [0, y + 0.15, 0], 'red', 'y', 14).cyl(0.03, 0.25, [0, y + 0.42, 0], 'steel', 'y', 6).cyl(0.1, 0.05, [0, y + 0.58, 0.02], 'white', 'z', 14)
  // wellhead control panel line (hydraulic tubing) to the actuators
  b.run([[0.2, ty + 0.8, 0], [0.2, ty + 0.8, -1.4], [0.2, 0.4, -1.4]], 0.015, 'steel')
}
function pumpjack(b: Bld, w: number, d: number) {
  b.box(w, 0.4, d * 0.6, [0, 0.2, 0], 'conc')
  b.pipe([-0.9, 0.4, -0.9], [0, 5.2, 0], 0.18, 'steel').pipe([-0.9, 0.4, 0.9], [0, 5.2, 0], 0.18, 'steel').pipe([0.9, 0.4, 0], [0, 5.2, 0], 0.18, 'steel')
  b.box(w * 0.8, 0.55, 0.45, [-w * 0.05, 5.5, 0], 'dark')
  b.put(new THREE.CylinderGeometry(1.6, 1.6, 0.5, 18, 1, false, -Math.PI * 0.35, Math.PI * 0.7), 'dark', [-w * 0.45 + 1.6, 5.5, 0], [Math.PI / 2, 0, 0])
  b.pipe([-w * 0.45 + 0.1, 5.3, 0], [-w * 0.45 + 0.1, 0.6, 0], 0.02, 'black', 4).cyl(0.06, 2.5, [-w * 0.45 + 0.1, 1.4, 0], 'galv', 'y', 6)
  b.box(1.6, 1.5, 1.1, [w * 0.3, 1.2, 0], 'dark')
  for (const s of [-1, 1]) b.box(0.25, 3.3, 0.5, [w * 0.33, 2.6, s * 0.7], 'red').box(1.2, 1.1, 0.3, [w * 0.33, 1.2, s * 0.82], 'dark')
  b.pipe([w * 0.33, 4, 0], [w * 0.25, 5.3, 0], 0.08, 'dark')
  b.cyl(0.5, 1.1, [w * 0.45, 0.95, 0], 'motor', 'x', 16)
  b.cyl(0.25, 0.8, [-w * 0.45 + 0.1, 0.8, 0], 'red', 'y', 12).cyl(0.35, 0.12, [-w * 0.45 + 0.1, 1.25, 0], 'dark', 'y', 12)
}
function loading(b: Bld, w: number, d: number, h: number) {
  b.box(w, 0.2, d, [0, 0.1, 0], 'conc')
  for (const x of [-w * 0.45, -w * 0.15, w * 0.15, w * 0.45]) for (const z of [-d * 0.45, d * 0.45]) b.box(0.4, h, 0.4, [x, h / 2, z], 'steel')
  b.box(w + 1, 0.4, d + 1, [0, h + 0.2, 0], 'roof')
  b.deck(-w / 2, w / 2, -1, 1, 4, ['n', 's'], false).stair(-w / 2 - 5, 0, 0, -w / 2, 0, 4)
  for (const x of [-w * 0.3, 0, w * 0.3]) {
    for (const s of [-1, 1]) {
      const z = s * d * 0.28
      b.box(2.4, 2.4, 2.2, [x + 4.6, 1.7, z], 'white').box(0.05, 0.9, 1.9, [x + 5.8, 2.1, z], 'glass') // cab
      b.cyl(1.2, 7.5, [x, 2.1, z], 'white', 'x', 22).head(1.2, [x + 3.75, 2.1, z], 'white', 'x+').head(1.2, [x - 3.75, 2.1, z], 'white', 'x-')
      for (const wx of [x - 2.8, x - 1.6, x + 4.2]) for (const ss of [-1, 1]) b.cyl(0.5, 0.35, [wx, 0.5, z + ss * 1.05], 'black', 'z', 14)
      b.run([[x, 4, s * 1], [x, 5.5, s * 1.4], [x + 0.8, 4.2, z * 0.7], [x + 0.8, 3.4, z * 0.85]], 0.1, 'galv')
    }
  }
}
function jetty(b: Bld, w: number, d: number) {
  for (let x = -w / 2 + 1; x < w / 2; x += 3.5) for (const z of [-d / 2 + 1, 0, d / 2 - 1]) b.cyl(0.4, 4, [x, -1, z], 'conc', 'y', 10)
  b.box(w, 0.8, d, [0, 1, 0], 'conc')
  for (const x of [-w * 0.3, 0, w * 0.3]) {
    b.cyl(0.35, 9, [x, 5.9, -d * 0.25], 'white', 'y', 14)
    b.pipe([x, 10.4, -d * 0.25], [x, 10.4, d * 0.25], 0.25, 'white').pipe([x, 10.4, d * 0.25], [x, 4.5, d * 0.55], 0.22, 'white').box(1, 1.2, 1.2, [x, 10.4, -d * 0.25 - 1.3], 'dark')
  }
  for (let x = -w / 2 + 1; x < w / 2; x += 3) b.box(1.2, 1.4, 0.5, [x, 1.2, d / 2 + 0.25], 'black')
  for (const x of [-w * 0.45, w * 0.45]) b.cyl(0.3, 0.6, [x, 1.7, d * 0.4], 'dark', 'y', 10)
  b.lattice(1.2, 1.2, 11, 4, 'steel', 3, w * 0.42, -d * 0.35)
}
function cooltower(b: Bld, w: number, d: number, h: number) {
  b.box(w + 2, 1.2, d + 2, [0, 0.6, 0], 'conc')
  b.box(w, h - 1.2, d, [0, h / 2 + 0.6, 0], 'roof')
  for (let x = -w / 2 + 2.5; x < w / 2; x += 5) b.box(4.6, (h - 1.2) * 0.4, 0.1, [x, 1.2 + (h - 1.2) * 0.2, d / 2 + 0.05], 'dark')
  for (let k = 0; k < 3; k++) { const x = -w / 3 + k * w / 3; b.cyl(3, 2.8, [x, h + 1.4, 0], 'galv', 'y', 28, 3.4) }
  b.rail([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]], h, true)
  b.stair(w / 2 + 1, d / 2 - 5 - h * 0.4, 0, w / 2 + 1, d / 2, h)
}
function gt(b: Bld, w: number, d: number, h: number, tw: number, reach: number) {
  b.box(w + 1, 0.4, d + 1, [0, 0.2, 0], 'conc')
  b.box(w * 0.55, h * 0.6, d * 0.8, [-w * 0.15, h * 0.3 + 0.4, 0], 'wall').box(w * 0.3, h * 0.55, d * 0.75, [w * 0.3, h * 0.28 + 0.4, 0], 'blue')
  b.box(w * 0.28, h * 0.35, d * 0.95, [-w * 0.25, h * 0.6 + h * 0.18 + 0.4, 0], 'galv') // inlet filter house
  for (let k = 0; k < 4; k++) b.box(w * 0.28, 0.3, 0.6, [-w * 0.25, h * 0.65 + k * 0.6, d * 0.5], 'galv')
  b.box(3, h * 0.6, 3, [w * 0.05, h * 0.9 + 0.4, 0], 'motor').cyl(1.4, h * 0.7, [w * 0.05, h * 1.5, 0], 'dark', 'y', 18)
  b.toRack(-w * 0.35, 2, 0, 0.15, tw, reach)
}
function coldbox(b: Bld, w: number, d: number, h: number) {
  b.box(w * 0.75, h, d * 0.75, [0, h / 2, 0], 'blue')
  for (let y = 6; y < h; y += 6) b.box(w * 0.77, 0.3, d * 0.77, [0, y, 0], 'steel')
  b.lattice(2.2, 2.2, h, 4, 'steel', 4, w * 0.62, 0)
  for (let y = 4; y < h; y += 4) b.box(3.4, 0.08, 3.4, [w * 0.62, y, 0], 'grat')
  for (const z of [-d * 0.2, 0, d * 0.2]) b.pipe([w * 0.38, 2, z], [w * 0.38, h - 2, z], 0.3, 'clad')
}
function silo(b: Bld, w: number, h: number) {
  const R = w * 0.42
  b.cyl(R, h * 0.62, [0, h * 0.62, 0], 'white', 'y', 28)
  b.put(new THREE.ConeGeometry(R, h * 0.18, 28).rotateX(Math.PI), 'white', [0, h * 0.22, 0])
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; b.box(0.4, h * 0.33, 0.4, [Math.cos(a) * R, h * 0.16, Math.sin(a) * R], 'steel') }
  b.ring(R * 0.3, h * 0.93 + 0.1, R * 0.6).ladder(0, R, 0, h * 0.93, Math.PI / 2)
}
function packageSkid(b: Bld, w: number, d: number, id: string, tw: number, reach: number) {
  b.box(w, 0.3, d, [0, 0.15, 0], 'steel').box(w + 0.6, 0.15, d + 0.6, [0, 0.05, 0], 'conc')
  const v = id === 'chem' || id === 'util' ? 3 : 2
  for (let k = 0; k < v; k++) { const x = -w * 0.32 + k * (w * 0.32); b.cyl(0.7, 2.4, [x, 1.5, -d * 0.18], 'white', 'y', 18).head(0.7, [x, 2.7, -d * 0.18], 'white', 'y+'); b.ladder(x + 0.75, -d * 0.18, 0.3, 2.9, 0, false) }
  for (let k = 0; k < 2; k++) { const x = -w * 0.2 + k * w * 0.35; b.cyl(0.25, 0.6, [x, 0.7, d * 0.22], 'green', 'z', 12).cyl(0.22, 0.6, [x, 0.7, d * 0.22 + 0.6], 'motor', 'z', 12) }
  b.run([[-w * 0.4, 1, d * 0.1], [w * 0.4, 1, d * 0.1]], 0.08, 'galv').run([[-w * 0.4, 2.2, d * 0.05], [w * 0.4, 2.2, d * 0.05]], 0.06, 'galv')
  b.box(0.8, 1.2, 0.35, [w * 0.42, 1.2, d * 0.35], 'galv') // local panel
  if (id === 'chem' || id === 'whcp') { b.box(w + 0.4, 0.12, d + 0.4, [0, 3.6, 0], 'roof'); for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) b.box(0.12, 3.6, 0.12, [x, 1.8, z], 'galv') }
  b.toRack(w * 0.38, 1, d * 0.1, 0.08, tw, reach)
}
function mast(b: Bld, x: number, z: number, h: number) {
  b.box(1.2, 0.6, 1.2, [x, 0.3, z], 'conc').cyl(0.22, h, [x, h / 2, z], 'galv', 'y', 10, 0.14)
  b.box(2.2, 0.15, 0.15, [x, h, z], 'galv')
  for (const s of [-0.7, 0.7]) b.box(0.55, 0.35, 0.25, [x + s, h - 0.25, z + 0.15], 'dark')
  b.ladder(x, z - 0.2, 0.6, h - 0.5, -Math.PI / 2, true)
}
function crane(b: Bld) {
  b.cyl(1.2, 12, [0, 6, 0], 'yellow', 'y', 20).cyl(1.5, 0.6, [0, 12.3, 0], 'dark', 'y', 20)
  b.box(3.2, 2.4, 2.6, [0.6, 13.8, 0], 'orange').box(0.1, 1.2, 2, [2.2, 14, 0], 'glass')
  const L = 26, a = 0.55, x0 = 1, y0 = 13.2, x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L
  for (const s of [-0.6, 0.6]) for (const dy of [0, 0.9]) b.pipe([x0, y0 + dy, s], [x1, y1 + dy * 0.3, s * 0.3], 0.09, 'orange', 6)
  for (let k = 1; k < 10; k++) { const f = k / 10, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f; b.pipe([x, y, -0.6 * (1 - 0.7 * f)], [x, y + 0.9 * (1 - 0.7 * f), 0.6 * (1 - 0.7 * f)], 0.04, 'orange', 4) }
  b.pipe([x1, y1, 0], [x1, 4, 0], 0.03, 'dark', 4).box(0.6, 0.8, 0.4, [x1, 3.6, 0], 'yellow')
  b.pipe([-1, 15, 0], [x1, y1 + 0.3, 0], 0.03, 'black', 4)
}
function fireMonitor(b: Bld, w: number) {
  for (const x of [-w * 0.25, w * 0.25]) {
    for (const sx of [-0.9, 0.9]) for (const sz of [-0.9, 0.9]) b.pipe([x + sx * 1.4, 0, sz * 1.4], [x + sx, 8, sz], 0.12, 'red', 6)
    b.box(2.6, 0.1, 2.6, [x, 8, 0], 'grat').rail([[x - 1.3, -1.3], [x + 1.3, -1.3], [x + 1.3, 1.3], [x - 1.3, 1.3]], 8, true)
    b.cyl(0.15, 8.6, [x, 4.3, 0], 'red', 'y', 10).cyl(0.18, 1.6, [x + 0.6, 9, 0], 'red', 'x', 10).ladder(x - 1.3, 0, 0, 8, Math.PI, true)
  }
}
function hooks(b: Bld, w: number, d: number) {
  b.box(w, 0.8, d, [0, 0.4, 0], 'conc')
  for (const x of [-w * 0.3, 0, w * 0.3]) { b.box(1.4, 0.6, 1, [x, 1.1, d * 0.2], 'dark'); for (const s of [-0.35, 0.35]) b.box(0.3, 0.5, 0.9, [x + s, 1.65, d * 0.2 + 0.3], 'yellow') }
  b.cyl(0.5, 1, [-w * 0.42, 1.3, -d * 0.2], 'dark', 'y', 14)
}

export function buildEquip(shape: ShapeKey, w: number, d: number, h: number, id: string, tw: number, reach: number): Part[] {
  const b = new Bld()
  switch (shape) {
    case 'hsep': hsep(b, w, d, h, tw, reach); break
    case 'vsep': vvessel(b, w, h, tw, reach, false, 1); break
    case 'reactor': vvessel(b, w, h, tw, reach, true, 3); break
    case 'column': column(b, w, h, tw, reach); break
    case 'furnace': furnace(b, w, d, h, tw, reach); break
    case 'pumps': pumps(b, w, d, tw, reach); break
    case 'esp': pumps(b, w * 2, d * 2, tw, reach, 1); break
    case 'comp': compressor(b, w, d, h, tw, reach); break
    case 'aircool': aircool(b, w, d, h, tw, reach); break
    case 'exch': exch(b, w, d, tw, reach); break
    case 'tank': tank(b, w, h, id); break
    case 'sphere': sphere(b, w, h); break
    case 'lngtank': lng(b, w, h); break
    case 'flare': flare(b, h, tw, reach); break
    case 'bldg': building(b, w, d, h); break
    case 'shelter': shelter(b, w, d, h); break
    case 'meter': case 'pig': case 'valve': case 'manifold': manifold(b, w, d, tw, reach, shape); break
    case 'wellhead': wellhead(b, w); break
    case 'pumpjack': pumpjack(b, w, d); break
    case 'loading': loading(b, w, d, h); break
    case 'jetty': jetty(b, w, d); break
    case 'cooltower': cooltower(b, w, d, h); break
    case 'gt': gt(b, w, d, h, tw, reach); break
    case 'coldbox': coldbox(b, w, d, h); break
    case 'silo': silo(b, w, h); break
    case 'skid':
      if (id === 'masts' || id === 'padlight' || id === 'mfl' || id === 'jlight') { mast(b, -w * 0.3, 0, 18); mast(b, w * 0.3, 0, 18) }
      else if (id === 'crane') crane(b)
      else if (id === 'firemon') fireMonitor(b, w)
      else if (id === 'hooks') hooks(b, w, d)
      else packageSkid(b, w, d, id, tw, reach)
      break
  }
  return merge(b.parts)
}

/* ---------------- pipe rack with pipes on two tiers and cable ladder on top ---------------- */
export function buildRack(x0: number, x1: number): Part[] {
  const b = new Bld(), len = x1 - x0, cx = (x0 + x1) / 2
  for (let x = x0; x <= x1 + 0.01; x += 6) {
    for (const z of [-2.5, 2.5]) { b.box(0.35, 8.6, 0.35, [x, 4.3, z], 'steel'); b.box(0.9, 0.5, 0.9, [x, 0.25, z], 'conc') }
    for (const y of [4.7, 6.9, 8.5]) b.box(0.3, 0.35, 5.4, [x, y, 0], 'steel')
    for (const z of [-2.5, 2.5]) b.pipe([x - 1.2, 4.5, z], [x, 3.3, z], 0.06, 'steel', 4).pipe([x + 1.2, 4.5, z], [x, 3.3, z], 0.06, 'steel', 4)
  }
  for (const z of [-2.5, 2.5]) for (const y of [4.7, 6.9]) b.box(len, 0.22, 0.2, [cx, y, z], 'steel')
  // pipes: diameters and finishes vary like a real rack
  const P: [number, number, MatKey][] = [[-2.0, 0.32, 'clad'], [-1.2, 0.22, 'galv'], [-0.5, 0.16, 'galv'], [0.1, 0.28, 'clad'], [0.85, 0.2, 'green'], [1.6, 0.12, 'galv'], [2.1, 0.12, 'yellow']]
  for (const [z, r, k] of P) b.pipe([x0, 4.87 + r, z], [x1, 4.87 + r, z], r, k, 14)
  for (const [z, r, k] of [[-1.6, 0.18, 'galv'], [-0.6, 0.26, 'clad'], [0.6, 0.14, 'galv']] as [number, number, MatKey][]) b.pipe([x0, 7.07 + r, z], [x1, 7.07 + r, z], r, k, 14)
  // two cable ladders on the top tier
  for (const zc of [-1.1, 1.1]) {
    for (const s of [-0.45, 0.45]) b.box(len, 0.15, 0.03, [cx, 8.75, zc + s], 'galv')
    for (let x = x0; x <= x1; x += 0.3) b.box(0.03, 0.03, 0.9, [x, 8.7, zc], 'galv')
    b.box(len, 0.07, 0.5, [cx, 8.76, zc], 'dark')
  }
  return merge(b.parts)
}

/* ---------------- the site: roads, fence, pads (or an offshore jacket and decks) ---------------- */
export function buildSite(box: THREE.Box3, pads: THREE.Box3[], lift: number, marine = false): Part[] {
  const b = new Bld()
  const x0 = box.min.x - 14, x1 = box.max.x + 14, z0 = box.min.z - 14, z1 = box.max.z + 14
  if (lift > 0) {
    for (const p of pads) {
      const px0 = p.min.x - 6, px1 = p.max.x + 6, pz0 = p.min.z - 6, pz1 = p.max.z + 6
      b.box(px1 - px0, 1.2, pz1 - pz0, [(px0 + px1) / 2, -0.6, (pz0 + pz1) / 2], 'steel').box(px1 - px0, 0.06, pz1 - pz0, [(px0 + px1) / 2, 0.03, (pz0 + pz1) / 2], 'grat')
      b.rail([[px0, pz0], [px1, pz0], [px1, pz1], [px0, pz1]], 0, true)
      const legs: [number, number][] = []
      for (let x = px0 + 2; x <= px1 - 1; x += Math.max(12, (px1 - px0 - 4) / 3)) for (const z of [pz0 + 2, pz1 - 2]) legs.push([x, z])
      for (const [x, z] of legs) { b.cyl(0.9, lift + 8, [x, -lift / 2 - 4, z], 'yellow', 'y', 14) }
      for (let k = 0; k + 2 < legs.length; k += 2) for (const [a, c] of [[k, k + 2], [k + 1, k + 3]]) if (legs[c]) {
        const [ax, az] = legs[a], [cx, cz] = legs[c]
        b.pipe([ax, -lift + 2, az], [cx, -3, cz], 0.3, 'yellow', 8).pipe([cx, -lift + 2, cz], [ax, -3, az], 0.3, 'yellow', 8)
      }
      for (let k = 0; k + 1 < legs.length; k += 2) { const [ax, az] = legs[k], [cx, cz] = legs[k + 1]; b.pipe([ax, -lift * 0.5, az], [cx, -lift * 0.5, cz], 0.3, 'yellow', 8) }
    }
    // flare boom off the process deck: a square lattice angled up and away, burner tip at the end
    const pp = pads[0]
    if (pp) {
      const bx0 = pp.max.x + 6, bz = (pp.min.z + pp.max.z) / 2, L = 46, ang = 0.5, c = Math.cos(ang), sn = Math.sin(ang)
      const at = (f: number, dy: number, dz: number): V3 => [bx0 + f * L * c - dy * sn, 2 + f * L * sn + dy * c, bz + dz]
      const ch: [number, number][] = [[-1, -1], [-1, 1], [1, -1], [1, 1]]
      for (const [dy, dz] of ch) b.pipe(at(0, dy * 1.4, dz * 1.4), at(1, dy * 0.6, dz * 0.6), 0.14, 'steel', 6)
      for (let f = 0; f < 1; f += 0.1) { const w = 1.4 - 0.8 * f, w2 = 1.4 - 0.8 * (f + 0.1); for (let k = 0; k < 4; k++) { const [y0, z0] = ch[[0, 1, 3, 2][k]], [y1, z1] = ch[[0, 1, 3, 2][(k + 1) % 4]]; b.pipe(at(f, y0 * w, z0 * w), at(f, y1 * w, z1 * w), 0.06, 'steel', 4).pipe(at(f, y0 * w, z0 * w), at(f + 0.1, y1 * w2, z1 * w2), 0.05, 'steel', 4) } }
      const tip = at(1, 0, 0); b.cyl(0.5, 3, [tip[0], tip[1] + 1.5, tip[2]], 'dark', 'y', 12).cone(1.4, 5, [tip[0], tip[1] + 5.5, tip[2]], 'flame', 14)
    }
    // helideck above the accommodation end: octagonal deck on a support frame, aiming circle and H
    const sp = pads[pads.length - 1]
    if (sp && pads.length > 1) {
      const hx = sp.min.x + 11, hz = (sp.min.z + sp.max.z) / 2, hy = 12, R = 10
      b.cyl(R, 0.4, [hx, hy, hz], 'green', 'y', 8).torus(R * 0.55, 0.25, [hx, hy + 0.22, hz], 'yellow')
      b.box(0.9, 0.06, 5, [hx - 1.6, hy + 0.23, hz], 'white').box(0.9, 0.06, 5, [hx + 1.6, hy + 0.23, hz], 'white').box(2.4, 0.06, 0.9, [hx, hy + 0.23, hz], 'white')
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8; b.pipe([hx + Math.cos(a) * R * 0.9, hy - 0.2, hz + Math.sin(a) * R * 0.9], [hx + Math.cos(a) * 3, 7.2, hz + Math.sin(a) * 3], 0.22, 'steel', 6) }
      b.torus(R + 0.8, 0.06, [hx, hy - 0.1, hz], 'dark') // safety net edge
      b.stair(hx + R + 6, hz + R * 0.3, 7.3, hx + R * 0.8, hz + R * 0.3, hy, 1)
    }
    return merge(b.parts)
  }
  // perimeter road and fence
  const road = 7
  for (const [cx, cz, w, d] of [[(x0 + x1) / 2, z0 - road / 2, x1 - x0 + road * 2, road], [(x0 + x1) / 2, z1 + road / 2, x1 - x0 + road * 2, road], [x0 - road / 2, (z0 + z1) / 2, road, z1 - z0], [x1 + road / 2, (z0 + z1) / 2, road, z1 - z0]] as [number, number, number, number][]) b.box(w, 0.06, d, [cx, 0.03, cz], 'road')
  const fx0 = x0 - road - 4, fx1 = x1 + road + 4, fz0 = z0 - road - 4, fz1 = z1 + road + 4
  for (const [ax, az, cx, cz] of [[fx0, fz0, fx1, fz0], [fx1, fz0, fx1, fz1], [fx1, fz1, fx0, fz1], [fx0, fz1, fx0, fz0]] as [number, number, number, number][]) {
    const L = Math.hypot(cx - ax, cz - az), n = Math.round(L / 3)
    for (let k = 0; k <= n; k++) { const f = k / n; b.box(0.08, 2.4, 0.08, [ax + (cx - ax) * f, 1.2, az + (cz - az) * f], 'galv') }
    for (const y of [0.3, 1.2, 2.3]) b.pipe([ax, y, az], [cx, y, cz], 0.025, 'galv', 4)
    b.box(L, 2.1, 0.02, [(ax + cx) / 2, 1.2, (az + cz) / 2], 'grat', -Math.atan2(cz - az, cx - ax))
  }
  // gatehouse
  b.box(5, 3, 4, [fx0 + 8, 1.5, fz1 - 6], 'wall').box(5.6, 0.3, 4.6, [fx0 + 8, 3.1, fz1 - 6], 'roof')
  if (marine) {
    // trestle from the shore to the berth, with a pipeway, then a tanker moored alongside
    const xc = (x0 + x1) / 2, zs = fz1 + 2, ze = fz1 + 140
    b.box(9, 0.8, ze - zs, [xc, 3.2, (zs + ze) / 2], 'conc')
    for (let z = zs + 4; z < ze; z += 9) for (const s2 of [-3.5, 3.5]) b.cyl(0.45, 6, [xc + s2, 0.2, z], 'conc', 'y', 10)
    for (const [dx, r, k] of [[-2.5, 0.45, 'galv'], [-1.3, 0.45, 'galv'], [0, 0.3, 'green']] as [number, number, MatKey][]) b.pipe([xc + dx, 4 + r, zs], [xc + dx, 4 + r, ze], r, k, 12)
    b.rail([[xc - 4.5, zs], [xc - 4.5, ze]], 3.6).rail([[xc + 4.5, zs], [xc + 4.5, ze]], 3.6)
    const bx = xc, bz = ze + 8
    b.box(60, 1.6, 16, [bx, 3, bz], 'conc')
    for (let x = bx - 27; x <= bx + 27; x += 6) for (const z of [bz - 6, bz + 6]) b.cyl(0.6, 6, [x, -0.2, z], 'conc', 'y', 10)
    for (const x of [bx - 12, bx, bx + 12]) { b.cyl(0.35, 9, [x, 8.3, bz], 'white', 'y', 14).pipe([x, 12.8, bz], [x, 12.8, bz + 7], 0.25, 'white').pipe([x, 12.8, bz + 7], [x, 6, bz + 11], 0.22, 'white').box(1, 1.2, 1.2, [x, 12.8, bz - 1.3], 'dark') }
    for (let x = bx - 28; x <= bx + 28; x += 7) b.box(1.6, 2, 0.6, [x, 2.6, bz + 8.3], 'black')
    // tanker: hull, deck, manifold, accommodation
    const tz = bz + 8.6 + 17, L = 200, tx = bx + 30
    b.box(L, 9, 32, [tx, 0.5, tz], 'red').box(L, 7, 32.2, [tx, 8.5, tz], 'dark').box(L - 6, 0.3, 31, [tx, 12.1, tz], 'green')
    b.put(new THREE.CylinderGeometry(16, 16, 16, 24, 1, false, 0, Math.PI), 'dark', [tx + L / 2, 4, tz], [0, Math.PI / 2, 0])
    b.box(22, 16, 30, [tx - L / 2 + 14, 20, tz], 'white').box(24, 0.6, 32, [tx - L / 2 + 14, 28.3, tz], 'white').cyl(1.6, 10, [tx - L / 2 + 6, 31, tz], 'dark', 'y', 14)
    for (let x = tx - 60; x < tx + 90; x += 12) b.pipe([x, 12.6, tz - 10], [x, 12.6, tz + 10], 0.3, 'galv', 8)
    b.pipe([tx - 70, 13.1, tz - 3], [tx + 90, 13.1, tz - 3], 0.4, 'galv', 10).box(10, 4, 6, [bx, 14, tz - 13], 'galv')
  }
  return merge(b.parts)
}

/* ---------------- merge: one geometry per material, with world-scaled UVs ---------------- */
function worldUV(g: THREE.BufferGeometry) {
  const p = g.getAttribute('position'), n = g.getAttribute('normal'), uv = new Float32Array(p.count * 2)
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i))
    let u: number, v: number
    if (ay >= ax && ay >= az) { u = p.getX(i); v = p.getZ(i) } else if (ax >= az) { u = p.getZ(i); v = p.getY(i) } else { u = p.getX(i); v = p.getY(i) }
    uv[i * 2] = u; uv[i * 2 + 1] = v
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
}
function merge(parts: Part[]): Part[] {
  const by = new Map<MatKey, THREE.BufferGeometry[]>()
  for (const p of parts) {
    let g = p.geo.index ? p.geo.toNonIndexed() : p.geo
    if (g !== p.geo) p.geo.dispose()
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name)
    if (!g.getAttribute('uv')) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.getAttribute('position').count * 2), 2))
    g = g.clone()
    const list = by.get(p.key) ?? []; list.push(g); by.set(p.key, list)
  }
  const out: Part[] = []
  for (const [key, list] of by) {
    const g = mergeGeometries(list, false)
    list.forEach(x => x.dispose())
    if (!g) continue
    worldUV(g); g.computeBoundingSphere(); out.push({ key, geo: g })
  }
  return out
}

const CACHE = new Map<string, Part[]>()
export function equip(shape: ShapeKey, w: number, d: number, h: number, id: string, tw: number, reach: number) {
  const k = [shape, w, d, h, shape === 'skid' || shape === 'tank' ? id : '', tw, reach.toFixed(1)].join('|')
  let v = CACHE.get(k)
  if (!v) { v = buildEquip(shape, w, d, h, id, tw, reach); CACHE.set(k, v) }
  return v
}
const RCACHE = new Map<string, Part[]>()
export function rack(x0: number, x1: number) { const k = x0.toFixed(1) + ':' + x1.toFixed(1); let v = RCACHE.get(k); if (!v) { v = buildRack(x0, x1); RCACHE.set(k, v) } return v }
