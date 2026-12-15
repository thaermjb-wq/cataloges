// Exports a product's parts to a GLB with one named node per part.
// This stands in for the CAD pipeline: a real CAD export must keep the same node names.
// Writes <out> and <out>.json (base64-wrapped copy).
// Usage: node --experimental-strip-types scripts/export-glb.ts exd public/models/exd-station.glb
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { writeFileSync } from 'node:fs'
import { PRODUCTS } from '../src/content/products3d.ts'
import { buildPart } from '../src/lib/buildObject.ts'

// GLTFExporter reads Blobs through FileReader, which Node lacks.
class FR { result: unknown = null; onloadend: (() => void) | null = null
  readAsArrayBuffer(b: Blob) { b.arrayBuffer().then(r => { this.result = r; this.onloadend?.() }) }
  readAsDataURL(b: Blob) { b.arrayBuffer().then(r => { this.result = `data:${b.type};base64,` + Buffer.from(r).toString('base64'); this.onloadend?.() }) } }
;(globalThis as any).FileReader = FR

const [key, out] = process.argv.slice(2)
const product = PRODUCTS.find(p => p.key === key)
if (!product || !out) { console.error('usage: export-glb.ts <product key> <out.glb>'); process.exit(1) }
const scene = new THREE.Scene()
for (const part of product.build({ variant: 0, material: 'grp' })) scene.add(buildPart(part))
new GLTFExporter().parse(scene, glb => {
  writeFileSync(out, Buffer.from(glb as ArrayBuffer))
  // Same model wrapped as JSON, for hosts that only serve web file types.
  writeFileSync(out + '.json', JSON.stringify({ glb: Buffer.from(glb as ArrayBuffer).toString('base64') }))
  console.log(`wrote ${out} with nodes:`, scene.children.map(c => c.name).join(', '))
}, err => { console.error(err); process.exit(1) }, { binary: true })
