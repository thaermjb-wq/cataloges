import type { DeepChapter, Tx } from '../types'
import { WELLPAD } from './wellpad'
import { WELLPAD_PARTS } from './wellpad2'
import { WELLPAD_MORE } from './wellpad3'
import { MANIFOLD } from './manifold'
import { POWER } from './power'
import { PETCHEM } from './petchem'
import { REFINERY } from './refinery'
import { LNG } from './lng'
import { JETTY } from './jetty'
import { TANKFARM } from './tankfarm'
import { PIPELINE } from './pipeline'
import { GASPLANT } from './gasplant'
import { OFFSHORE } from './offshore'
import { WHP } from './whp'
import { OFFPROD } from './offprod'
import { OFFLQ } from './offlq'
import { GOSP } from './gosp'
import { FAC_HIST } from './hist'
import { COMP } from './comp'

// In depth for each facility, read on that facility's page in the 3D explorer
export const DEEP_FAC: DeepChapter[] = [...FAC_HIST, ...COMP, ...WELLPAD, ...WELLPAD_PARTS, ...WELLPAD_MORE, ...MANIFOLD, ...GOSP, ...WHP, ...OFFSHORE, ...OFFPROD, ...OFFLQ, ...GASPLANT, ...PIPELINE, ...TANKFARM, ...JETTY, ...LNG, ...REFINERY, ...PETCHEM, ...POWER]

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
  manifold: parts(['mf-why', 'mf-parts', 'mf-mov', 'mf-test', 'mf-safe'], ['mf-areas', 'mf-link', 'mf-power'], ['mf-zones', 'mf-ex', 'mf-spec', 'mf-new', 'mf-size']),
  gosp: parts(['go-why', 'go-flow', 'go-sep', 'go-desalt', 'go-comp', 'go-water', 'go-store', 'go-safe'], ['go-areas', 'go-serve', 'go-power'], ['go-zones', 'go-ex', 'go-spec', 'go-new', 'go-size']),
  offshore: parts(['wh-why', 'os-wellbay', 'wh-header', 'wh-power', 'wh-safe'], ['wh-areas', 'wh-serve'], ['wh-zones', 'wh-ex', 'wh-spec', 'wh-new', 'wh-size']),
  offprod: parts(['os-why', 'os-decks', 'op-risers', 'os-proc', 'os-power', 'os-safe', 'op-fpso'], ['os-areas', 'os-serve'], ['os-zones', 'os-ex', 'os-spec', 'os-new', 'os-size']),
  offlq: parts(['oq-why', 'oq-lq', 'oq-util', 'oq-emerg', 'oq-heli'], ['oq-areas', 'oq-serve'], ['oq-zones', 'oq-ex', 'oq-spec', 'oq-new', 'oq-size']),
  gasplant: parts(['gs-why', 'gs-route', 'gs-sru', 'gs-rot', 'gs-store', 'gs-safe'], ['gs-areas', 'gs-serve'], ['gs-zones', 'gs-ex', 'gs-spec', 'gs-new', 'gs-size']),
  pipeline: parts(['pl-why', 'pl-pump', 'pl-comp', 'pl-bvs', 'pl-safe'], ['pl-areas', 'pl-serve'], ['pl-zones', 'pl-ex', 'pl-spec', 'pl-new', 'pl-size']),
  tankfarm: parts(['tf-why', 'tf-tank', 'tf-pumps', 'tf-load', 'tf-vru', 'tf-safe'], ['tf-areas', 'tf-serve'], ['tf-zones', 'tf-ex', 'tf-spec', 'tf-new', 'tf-size']),
  jetty: parts(['jt-why', 'jt-arms', 'jt-moor', 'jt-safe'], ['jt-areas', 'jt-serve'], ['jt-zones', 'jt-ex', 'jt-spec', 'jt-new', 'jt-size']),
  lng: parts(['ln-why', 'ln-treat', 'ln-liq', 'ln-tank', 'ln-safe'], ['ln-areas', 'ln-serve'], ['ln-zones', 'ln-ex', 'ln-spec', 'ln-new', 'ln-size']),
  refinery: parts(['rf-why', 'rf-cdu', 'rf-conv', 'rf-treat', 'rf-off', 'rf-safe'], ['rf-areas', 'rf-serve'], ['rf-zones', 'rf-ex', 'rf-spec', 'rf-new', 'rf-size']),
  petchem: parts(['pc-why', 'pc-crack', 'pc-poly', 'pc-safe'], ['pc-areas', 'pc-serve'], ['pc-zones', 'pc-ex', 'pc-spec', 'pc-new', 'pc-size']),
  power: parts(['pw-why', 'pw-gen', 'pw-sub', 'pw-batt'], ['pw-areas', 'pw-serve'], ['pw-zones', 'pw-ex', 'pw-spec', 'pw-new', 'pw-size']),
}
export const FAC_CH: Record<string, string[]> = Object.fromEntries(Object.entries(FAC_PARTS).map(([k, v]) => {
  const ids = v.flatMap(p => p.ids), h = ids[0].split('-')[0] + '-hist'
  return [k, FAC_HIST.some(c => c.id === h) && !ids.includes(h) ? [ids[0], h, ...ids.slice(1)] : ids]
}))
