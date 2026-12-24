// Which tray-kit model shows a catalogue family in 3D, built with the inputs of the product RFQ. Only families whose
// shape the kit holds (from the catalogue tables) get a model; the rest return null and keep their catalogue picture.
import * as K from './trayKit'
import { forMaterial, type Mtl } from './trayMaterial'
import type { RFam } from './blineLookup'

export type KIn = { series: string; mat: string; type: string; width: string; len: string }
const RAIL_SERIES: Record<string, string> = { 4: '444', 5: '454', 6: '464', 7: '574', 8: '574' }
const STEEL = new Set(['248', '346', '444', '258', '356', '454', '268', '366', '464', '378', '476', '574'])
export const mtlOfLine = (s: string): Mtl => (s === 'AL' || s === 'KR' ? 'al' : s === 'SS' ? 'ss' : s === 'FG' ? 'frp' : s === 'FX' ? 'wm' : 'st')
// The register kinds as the 3D project names them
export const KIND3D: Record<string, K.Kind[]> = { STR: ['str'], FIT: ['fit'], SPL: ['spl', 'exp'], COV: ['cov', 'fcov', 'cclamp'], DRP: ['drop'], GND: ['gclamp', 'jmp', 'cond'], HDG: ['hd', 'gd'], SUP: ['trap', 'rod', 'post'] }

function seriesOf(code: string | undefined): string {
  if (!code) return '464'
  if (STEEL.has(code)) return code
  const rail = /^\d{3}$/.test(code) ? code[1] : code.replace(/\D/g, '').slice(-1)
  return RAIL_SERIES[rail] ?? '464'
}
export type Built3D = { def: K.ItemDef; approx: boolean }
export function itemFor(f: RFam, pn: string, kin: KIn | null): Built3D | null {
  // the library builds ladder-type tray and its parts; wire basket, channel, cleats and firestop have no model here
  if (!/^(ST|AL|SS|FT|FG|KR|S1)$/.test(f.s)) return null
  const m = mtlOfLine(f.s)
  const raw = pn.replace(/\s+/g, '')
  const wSeg = /^[^-]*-(\d{2})-/.exec(raw)
  const w = kin ? +kin.width : wSeg ? +wSeg[1] : 24
  const radM = /(?:HB|HT|HX|VO|VI|\))(\d{2})$/.exec(raw)
  const series = seriesOf(kin?.series)
  const s: K.Spec = { series, fin: kin?.mat === 'P' ? 'P' : 'G', rung: kin && /^\d+$/.test(kin.type) ? +kin.type : 9, w: w || 24, rad: radM ? +radM[1] : 24, sb: kin?.type === 'SB', ...(kin?.mat === 'SS4' || kin?.mat === 'SS6' ? { ss: kin.mat } : {}), ...(m !== 'st' ? { m: m === 'frp' ? 'frp' : m } : {}) } as K.Spec
  const n = f.n
  let d: K.ItemDef | null = null
  if (f.k === 'STR' && kin) d = K.straight(s, +kin.len)
  else if (f.k === 'FIT') {
    const ang = +((/(\d{2})(?:HB|\(\*\)|VO|VI)/.exec(raw) ?? /(\d{2})°|(\d{2})˚/.exec(n) ?? [])[1] ?? 90)
    if (/^Horizontal Bend/.test(n)) d = K.fitting('hb', s, ang)
    else if (/^Vertical Bend \d/.test(n)) d = K.fitting(/VI/.test(raw) ? 'vi' : 'vo', s, ang)
    else if (/^Horizontal Tees?( \(HT\))?$/.test(n)) d = K.fitting('ht', s)
    else if (/^Horizontal Cross(es)?( \(HX\))?$/.test(n)) d = K.fitting('hx', s)
    else if (/^Reducers/.test(n)) { const to = /(\d{2})$/.exec(raw); d = K.fitting('sr', s, 90, 1, to ? +to[1] : 12) }
  } else if (f.k === 'SPL') {
    if (/^Expansion/.test(n)) d = K.splice(s, true)
    else if (/^(Standard )?Splice Plates$|^Standard (\(L-Shaped\) |Lay-In )?Splice Plates/.test(n)) d = K.splice(s, false)
  } else if (f.k === 'COV') {
    if (/Cover Clamp/.test(n)) d = K.coverClamp(s)
    else if (/Cover Part Numbering|^Covers$/.test(n)) d = K.cover(s, 'solid', 144)
  } else if (f.k === 'DRP') { if (/Drop.?[Oo]ut/.test(n)) d = K.dropOut(s) }
  else if (f.k === 'GND') { if (/^Bonding Jumper/.test(n)) d = K.jumper(s); else if (/^Grounding Clamp/.test(n)) d = K.groundClamp(s) }
  else if (f.k === 'HDG') { if (/Guide$/.test(n) && !/Clamp\/Guide/.test(n)) d = K.beamClamp(s, true); else if (/Clamp/.test(n)) d = K.beamClamp(s, false) }
  else if (f.k === 'SUP') { if (/Trapeze Support( Kit)?$/.test(n)) d = K.trapezeKit(s); else if (/^Thread(ed)? Rod/.test(n)) d = K.rod() }
  if (!d) return null
  const col = m !== 'st' ? forMaterial(d, m, s) : d
  return { def: { ...col, pn: pn || col.pn }, approx: m !== 'st' || !STEEL.has(kin?.series ?? '') || col.src !== 'cat' }
}
