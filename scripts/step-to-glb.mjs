// Converts a manufacturer STEP file (.stp / .step) into a GLB the 3D lab can load.
// Every STEP part keeps its name as a node, so the parts can be mapped to the academy's part list
// (body, lid, glands...) and the lab can explode, assemble and cut them like the built-in models.
//
// Usage:
//   npm run step:glb -- <in.step> <out.glb> [--size 3] [--map map.json] [--deflection 0.001]
//     --size        largest dimension in lab units after conversion (default 3, like the built-in models)
//     --map         JSON object { "<regex on STEP part name>": "<academy node>" }; matching parts are grouped
//                   under that node name, the rest keep their STEP names
//     --deflection  mesh accuracy as a fraction of the model size (smaller = finer, larger file)
//
// Manufacturer CAD stays private: write it under public/models/cad/, which git ignores, so it never reaches the
// public repository. It is still published inside the (private) artifact; do not share the artifact publicly
// unless the CAD licence allows it.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import occtimportjs from 'occt-import-js'

const args = process.argv.slice(2)
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d }
const [inp, out] = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')))
if (!inp || !out) { console.error('usage: step-to-glb <in.step> <out.glb> [--size 3] [--map map.json] [--deflection 0.001]'); process.exit(1) }
const size = Number(opt('size', '3'))
const map = opt('map') ? Object.entries(JSON.parse(readFileSync(opt('map'), 'utf8'))).map(([re, node]) => [new RegExp(re, 'i'), node]) : []

class FR { result = null; onloadend = null
  readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend?.() }) }
  readAsDataURL(b) { b.arrayBuffer().then(r => { this.result = `data:${b.type};base64,` + Buffer.from(r).toString('base64'); this.onloadend?.() }) } }
globalThis.FileReader = FR

const occt = await occtimportjs()
const res = occt.ReadStepFile(new Uint8Array(readFileSync(inp)), { linearUnit: 'millimeter', linearDeflectionType: 'bounding_box_ratio', linearDeflection: Number(opt('deflection', '0.001')), angularDeflection: 0.5 })
if (!res.success) { console.error('could not read', inp); process.exit(1) }

const mats = new Map()
const matFor = c => { const k = c ? c.map(x => x.toFixed(3)).join(',') : 'none'; if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c ? new THREE.Color(c[0], c[1], c[2]) : '#9aa1a7', metalness: 0.3, roughness: 0.55 })); return mats.get(k) }
const meshOf = (i) => {
  const m = res.meshes[i], g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(m.attributes.position.array, 3))
  if (m.attributes.normal) g.setAttribute('normal', new THREE.Float32BufferAttribute(m.attributes.normal.array, 3)); else g.computeVertexNormals()
  g.setIndex(m.index.array)
  const mesh = new THREE.Mesh(g, matFor(m.color)); mesh.name = m.name || `mesh_${i}`
  return mesh
}
// rebuild the STEP assembly tree
const scene = new THREE.Group()
const walk = (n, parent) => {
  const g = new THREE.Group(); g.name = n.name || 'part'
  for (const i of n.meshes ?? []) g.add(meshOf(i))
  for (const c of n.children ?? []) walk(c, g)
  parent.add(g)
}
walk(res.root, scene)

// fit: centre the model and scale its largest dimension to `size` lab units, baked into the geometry so every
// node sits at the origin (the lab places and explodes parts itself)
scene.updateMatrixWorld(true)
const box = new THREE.Box3().setFromObject(scene), dim = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3())
const s = size / Math.max(dim.x, dim.y, dim.z)
const fit = new THREE.Matrix4().makeScale(s, s, s).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z))
const root = new THREE.Scene()
const groups = new Map()
const groupFor = name => { let g = groups.get(name); if (!g) { g = new THREE.Group(); g.name = name; groups.set(name, g); root.add(g) } return g }
const mapped = new Set()
scene.traverse(o => {
  if (!o.isMesh) return
  o.geometry.applyMatrix4(fit.clone().multiply(o.matrixWorld))
  const label = [o.name, o.parent?.name].join(' ')
  const hit = map.find(([re]) => re.test(label))
  if (hit) mapped.add(hit[1])
  const g = groupFor(hit ? hit[1] : (o.parent?.name || o.name))
  const m = new THREE.Mesh(o.geometry, o.material); m.name = o.name; g.add(m)
})
const named = mapped

const list = []
root.traverse(o => { if (o.isMesh) list.push((o.parent?.name ?? '') + ' / ' + o.name) })
new GLTFExporter().parse(root, glb => {
  mkdirSync(dirname(out), { recursive: true })
  const buf = Buffer.from(glb)
  writeFileSync(out, buf)
  writeFileSync(out + '.json', JSON.stringify({ glb: buf.toString('base64') }))
  console.log(`wrote ${out} (${(buf.length / 1024).toFixed(0)} KB), size ${dim.x.toFixed(1)} x ${dim.y.toFixed(1)} x ${dim.z.toFixed(1)} mm, scale ${s.toExponential(2)}`)
  console.log(`academy nodes: ${[...named].join(', ') || '(none mapped)'}`)
  console.log(`${list.length} meshes:\n  ` + list.slice(0, 60).join('\n  ') + (list.length > 60 ? `\n  … ${list.length - 60} more` : ''))
}, e => { console.error(e); process.exit(1) }, { binary: true })
