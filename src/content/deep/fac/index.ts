import type { DeepChapter, Tx } from '../types'
import { WELLPAD } from './wellpad'
import { WELLPAD_PARTS } from './wellpad2'
import { WELLPAD_MORE } from './wellpad3'

// In depth for each facility, read on that facility's page in the 3D explorer
export const DEEP_FAC: DeepChapter[] = [...WELLPAD, ...WELLPAD_PARTS, ...WELLPAD_MORE]

// Every facility's in depth follows the same three parts of the subject template:
// 1 overview and fundamental understanding, 2 facilities and infrastructure,
// 3 electrical requirements and business opportunities.
export type FacPart = { n: Tx; ids: string[] }
export const PART_N: [Tx, Tx, Tx] = [
  ['Overview and fundamental understanding', 'نظرة عامة وفهم أساسي'],
  ['Facilities and infrastructure', 'المرافق والبنية التحتية'],
  ['Electrical requirements and business opportunities', 'المتطلبات الكهربائية وفرص الأعمال'],
]
const parts = (a: string[], b: string[], c: string[]): FacPart[] => [{ n: PART_N[0], ids: a }, { n: PART_N[1], ids: b }, { n: PART_N[2], ids: c }]
export const FAC_PARTS: Record<string, FacPart[]> = {
  wellpad: parts(
    ['wp-1', 'wp-hist', 'wp-map', 'wp-dh', 'wp-wh', 'wp-tree', 'wp-flow', 'wp-3', 'wp-beam', 'wp-esp', 'wp-gl', 'wp-whcp', 'wp-chem', 'wp-rtu', 'wp-4'],
    ['wp-areas', 'wp-serve', 'wp-5', 'wp-shelter', 'wp-light', 'wp-earth', 'wp-civil'],
    ['wp-6', 'wp-7', 'wp-spec', 'wp-new', 'wp-size', 'wp-8']),
}
export const FAC_CH: Record<string, string[]> = Object.fromEntries(Object.entries(FAC_PARTS).map(([k, v]) => [k, v.flatMap(p => p.ids)]))
