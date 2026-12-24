/*
 * Tray material for the 3D project: the route is built with the steel catalog shapes, then every catalog item is
 * renamed for the material asked. Only codes read from the B-Line register are given as catalog numbers; where the
 * register does not give the full number the item is described in brackets and marked "confirm".
 * Register sources: 9A-1205 / 9A-1206 clamp-guides (I-18), 9A-9012 cover clamp (I-25), 9A-2130 grounding clamp (I-17),
 * 9A-6016 / 9SS6-6016 heavy duty expansion splice (APP-3), 9SS6-1249HD / 9SS6-1249 clamp and guide (K-11),
 * 9SS6-9014/15/16 cover clamps (K-17), 9SS6-1247-x hold-down and 9SS6-1248-x expansion guide for fibreglass (M-31),
 * FT2X6 … FT2X32 Flextray (D-5), FTB06CT … FTB16CT centre trapeze (D-21), 4A-ww aluminium fitting prefix (KR-18).
 */
import type * as K from './trayKit'

export type Mtl = 'st' | 'al' | 'ss' | 'frp' | 'wm'
export const MTL_NAME: Record<Mtl, K.Tx> = {
  st: ['Steel', 'حديد'],
  al: ['Aluminium', 'ألومنيوم'],
  ss: ['Stainless steel 316', 'ستانلس ستيل 316'],
  frp: ['GRP (glass-reinforced plastic)', 'GRP (بلاستيك مقوّى بالألياف الزجاجية)'],
  wm: ['Wire mesh basket (Flextray)', 'حامل شبكي سلكي (Flextray)'],
}
const TAG: Record<Exclude<Mtl, 'st'>, string> = { al: 'AL', ss: 'SS316', frp: 'GRP', wm: 'FX' }

type Out = { pn: string; src: K.ItemDef['src']; page?: string; note?: string }
// rail height in inches: second digit of a straight's series (248G09-…), first digit of a fitting (4G-…) or splice (9G-8004)
const railIn = (pn: string) => { const a = /^9[A-Z]+-80[01](\d)/.exec(pn) ?? /^\d(\d)\d[PG]\d/.exec(pn) ?? /^(\d)[GP]-/.exec(pn); return a ? +a[1] : 0 }

function code(d: K.ItemDef, m: Exclude<Mtl, 'st'>, ks: K.Spec): Out {
  const tag = TAG[m], pn = d.pn
  const conf = (desc: string, page?: string, note?: string): Out => ({ pn: `[${tag}] ${desc}`, src: 'confirm', page, note })
  const w = (/-(\d{2})-/.exec(pn)?.[1]) ?? String(ks.w).padStart(2, '0')
  switch (d.kind) {
    case 'str': {
      const lenFt = Math.round(+(/-(\d{3})$/.exec(pn)?.[1] ?? 240) / 12)
      if (m === 'wm') {
        const dep = railIn(pn) >= 6 ? 6 : 4
        return { pn: `FT${dep}X${+w}`, src: 'confirm', page: 'D-6', note: `Flextray ${dep} in deep × ${+w} in wide; the D-5 register confirms FT2X6 … FT2X32, confirm the ${dep} in depth and the section length.` }
      }
      const r = railIn(pn)
      const page = m === 'al' ? ({ 4: 'I-3', 5: 'I-5', 6: 'I-7', 7: 'I-9' } as Record<number, string>)[r] : m === 'ss' ? ({ 4: 'K-3', 5: 'K-4', 6: 'K-5' } as Record<number, string>)[r] : 'M'
      return conf(`${r} in rail ladder, ${+w} in wide, ${ks.rung} in rungs, ${lenFt} ft`, page, 'Number it with the straight section part numbering on the catalog page shown.')
    }
    case 'fit': {
      const suf = pn.replace(/^\d[GP]-\d{2}-/, '')
      if (m === 'al') return { pn: `${railIn(pn)}A-${w}-${suf}`, src: 'confirm', page: d.page, note: 'Aluminium prefix nA as on KwikRail fittings (KR-18); confirm with the L pages for Series 2-5.' }
      if (m === 'wm') return conf(`field-formed ${d.n[0].toLowerCase()}, ${+w} in`, 'D', 'Wire basket bends, tees and reducers are cut and formed on site from straight sections (Flextray installation pages).')
      return conf(`${d.n[0].toLowerCase()}, ${+w} in, ${suf}`, m === 'ss' ? 'L' : 'M')
    }
    case 'spl': return m === 'wm' ? conf('splice kit to join two sections', 'D-15') : conf(`splice plate pair for ${railIn(pn) || ''} in rail`.replace('  ', ' '), m === 'al' ? 'I' : m === 'ss' ? 'K' : 'M')
    case 'exp': return m === 'al' ? { pn: '9A-6016', src: 'cat', page: 'APP-3', note: 'Heavy duty expansion splice plates, aluminium.' } : m === 'ss' ? { pn: '9SS6-6016', src: 'cat', page: 'APP-3', note: 'Heavy duty expansion splice plates, 316 stainless.' } : conf('expansion splice', m === 'frp' ? 'M-26' : 'D')
    case 'hd': return m === 'al' ? { pn: '9A-1205', src: 'cat', page: 'I-18', note: 'Cable tray clamp/guide, aluminium, 1/2 in hardware.' } : m === 'ss' ? { pn: '9SS6-1249HD', src: 'cat', page: 'K-11', note: 'Cable tray clamp, 316 stainless.' } : m === 'frp' ? { pn: `9SS6-1247-${frpSize(ks)}`, src: 'confirm', page: 'M-31', note: 'Hold-down clamp for fibreglass tray: confirm the size digit for the rail.' } : conf('hold-down clip', 'D')
    case 'gd': return m === 'al' ? { pn: '9A-1206', src: 'cat', page: 'I-18', note: 'Cable tray clamp/guide, aluminium, 3/8 in hardware.' } : m === 'ss' ? { pn: '9SS6-1249', src: 'cat', page: 'K-11', note: 'Cable tray guide, 316 stainless.' } : m === 'frp' ? { pn: `9SS6-1248-${frpSize(ks)}`, src: 'confirm', page: 'M-31', note: 'Expansion guide clamp for fibreglass tray: confirm the size digit for the rail.' } : conf('guide clip', 'D')
    case 'cclamp': return m === 'al' ? { pn: '9A-9012', src: 'cat', page: 'I-25', note: 'Standard cover clamp, aluminium.' } : m === 'ss' ? { pn: `9SS6-901${Math.min(6, Math.max(4, +String(ks.series)[1] || 4))}`, src: 'cat', page: 'K-17', note: 'Standard cover clamp, 316 stainless (4, 5 or 6 in rail).' } : conf('cover clamp', m === 'frp' ? 'M' : 'D')
    case 'gclamp': return m === 'frp' ? conf('earth conductor clip (the tray itself does not conduct)', 'M') : m === 'al' ? { pn: '9A-2130', src: 'cat', page: 'I-17', note: 'Grounding clamp, tin plated aluminium.' } : conf('ground wire clamp', m === 'ss' ? 'K' : 'D')
    case 'jmp': return m === 'frp' ? conf('no bonding jumper: fibreglass is not an earth path', 'M') : { pn, src: d.src, page: d.page }
    case 'trap': {
      if (m === 'wm' && [6, 8, 12, 16].includes(ks.w)) return { pn: `FTB${String(ks.w).padStart(2, '0')}CT`, src: 'cat', page: 'D-21', note: 'Flextray centre trapeze hanger.' }
      return conf(`trapeze support kit for ${ks.w} in tray`, m === 'al' ? 'I-20' : m === 'ss' ? 'K-13' : m === 'wm' ? 'D-20' : 'M')
    }
    case 'cov': case 'fcov': return conf(d.n[0].toLowerCase(), m === 'al' ? 'I-24' : m === 'ss' ? 'K' : m === 'frp' ? 'M' : 'D', m === 'al' ? 'Aluminium covers: standard cover number with S in front (I-12, I-24).' : undefined)
    case 'drop': return conf(`drop-out, ${+w} in`, m === 'al' ? 'I' : m === 'ss' ? 'K' : m === 'frp' ? 'M-28' : 'D')
    case 'post': return conf('hold-down bracket for vertical runs', m === 'al' ? 'KR-10' : 'K')
    default: return { pn, src: d.src, page: d.page }
  }
}
// fibreglass clamp sizes in the register: 3, 4, 6, 8 (in)
function frpSize(ks: K.Spec) { const a = +String(ks.series)[1] || 4; return [3, 4, 6, 8].reduce((b, x) => (Math.abs(x - a) < Math.abs(b - a) ? x : b), 4) }

const RECOLOR: K.Mat[] = ['gal', 'pre', 'cover']
// A copy of the item for the material: same shape and frames, new code, name, finish and source note
export function forMaterial(d: K.ItemDef, m: Mtl, ks: K.Spec): K.ItemDef {
  if (m === 'st' || ['rod', 'rack', 'equip', 'cond'].includes(d.kind)) return d
  const o = code(d, m, ks)
  const col: K.Mat = m === 'al' ? 'alu' : m === 'ss' ? 'ss' : m === 'frp' ? 'frp' : 'gal'
  const hwCol: K.Mat = m === 'ss' ? 'ss' : m === 'al' ? 'alu' : 'hw'
  // B-Line stainless codes: SS4 = type 304, SS6 = type 316
  const mn: K.Tx = m === 'ss' && ks.ss === 'SS4' ? ['Stainless steel 304', 'ستانلس ستيل 304'] : MTL_NAME[m]
  return {
    ...d, pn: o.pn, src: o.src, page: o.page ?? d.page,
    n: [`${d.n[0]} (${mn[0].toLowerCase()})`, `${d.n[1]} (${mn[1]})`],
    pieces: d.pieces.map(pc => ({ ...pc, mat: RECOLOR.includes(pc.mat) ? col : pc.mat === 'hw' && d.kind !== 'trap' ? hwCol : pc.mat })),
    facts: [['Material', 'المادة', mn[0]], ...(o.note ? [['Catalog', 'الكتالوج', o.note] as [string, string, string]] : []), ['Steel equivalent', 'المكافئ الحديدي', d.pn], ...d.facts.filter(f => !/^(Finish|Material)$/.test(f[0]))],
  }
}
