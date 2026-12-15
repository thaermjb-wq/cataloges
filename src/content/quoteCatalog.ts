// Quote engine: turns RFQ requirements into catalog part numbers with the reason for each line.
// Cable tray part numbers are built from the Eaton B-Line ordering rules (catalog J and M sections);
// Ex products are quoted at series level, with their certified marking checked against the site.
// Every line says where it comes from; anything not fixed by the catalog is marked "confirm".
import { SERIES, FRP, T32, B22, B22A, ATR, capacity, frpFactor } from './trayDesign'
import { buildCT } from './cableSystems'

export type LineStatus = 'cat' | 'confirm'
export type Line = { pn: string; desc: string; qty: number; unit: string; why: string; src: string; status: LineStatus; node?: string; variant?: number }
export type Check = { label: string; value: string; ok: boolean | null; note: string }
export type Quote = { title: string; lines: Line[]; checks: Check[]; notes: string[]; product: string; variant: number }

/* ---------------- cable tray ---------------- */
export type TraySpec = {
  system: 'steel' | 'frp'
  finish: 'P' | 'G' // steel: pre-galvanized (indoor) or hot-dip galvanized after fabrication (outdoor)
  resin: 'F' | 'FV' // fibreglass: polyester or vinyl ester
  widthIn: number // 6 9 12 18 24 30 36
  rung: number // 6 9 12 in
  runM: number
  spanM: number
  loadKgM: number
  concKg: number
  levels: number
  tMax: number; tMin: number
  ambientC: number // continuous tray temperature for GRP derating
  cover: 'none' | 'solid' | 'ventilated'
  supports: boolean
  // fittings (counts), their inside radius in inches, the largest cable's outside diameter, and the reducer's smaller width
  hb90: number; hb45: number; vo90: number; vi90: number; vo45: number; vi45: number; ht: number; hx: number; sr: number
  radiusIn: number; cableOdMm: number; redToIn: number
  // 3D project only: tray material when it is not steel (fibreglass uses system 'frp'); wm = wire mesh basket (Flextray)
  mtl?: 'al' | 'ss' | 'wm'
}
export const TRAY_DEFAULT: TraySpec = { system: 'steel', finish: 'G', resin: 'F', widthIn: 24, rung: 9, runM: 60, spanM: 3, loadKgM: 60, concKg: 0, levels: 1, tMax: 85, tMin: 5, ambientC: 40, cover: 'none', supports: true,
  hb90: 0, hb45: 0, vo90: 0, vi90: 0, vo45: 0, vi45: 0, ht: 0, hx: 0, sr: 0, radiusIn: 24, cableOdMm: 0, redToIn: 12 }
export const FIT_KEYS = ['hb90', 'hb45', 'vo90', 'vi90', 'vo45', 'vi45', 'ht', 'hx', 'sr'] as const
export const WIDTHS = [6, 9, 12, 18, 24, 30, 36]

const pad2 = (n: number) => String(n).padStart(2, '0')
const IN = 0.0254
const SRC = {
  str: 'Eaton B-Line catalog J-2 to J-8: straight section part numbering',
  frp: 'Eaton B-Line catalog M-section: series 24/36/46 fibreglass part numbering',
  spl: 'Eaton B-Line catalog J-10: splice plates',
  frpspl: 'Eaton B-Line catalog M-25: fibreglass splice plates',
  bond: 'Eaton B-Line catalog J-10: bonding jumper 99-N1',
  clamp: 'Eaton B-Line catalog J-16: cable tray clamp / guide',
  cov: 'Eaton B-Line catalog J-section: steel cover part numbering and cover clamps',
  load: 'Eaton B-Line load tables (NEMA BI 50015, safety factor 1.5)',
  exp: 'Eaton Cable Tray Design Guide, Table 3-2',
  strut: 'Eaton B-Line strut systems SS-18 p. 56 (B22 / B22A beam loads), ATR rod loads',
  fit: 'Eaton B-Line catalog L-2 to L-17: Series 2, 3, 4 & 5 fittings part numbering',
  frpfit: 'Eaton B-Line catalog M-13: fibreglass fittings part numbering',
  fitcov: 'Eaton B-Line catalog K-section: steel cover part numbering, fitting covers',
  nema: 'Eaton B-Line catalog M-13: NEMA recommended support locations for fittings',
}

// Finds the model part that shows a catalog item, so the 3D lab can point at it.
const NODES: [RegExp, number, string][] = [
  [/^8[012]2(P|G|G18)-\d{2}-\d{0,2}(HB|VO|VI|HT|HX)/, 13, 'hb_cover'], [/^\d(P|G|FV?)-\d{2}-(\d{2})?(HB|VO|VI|HT|HX|SR|LR|RR)/, 13, 'hb_bend'],
  [/^8[012][234](P|G18)-/, 0, 'bl_cover'], [/^9F-\d+-90\d4/, 11, 'gf_cover'], [/^\d{3}[PG](\d{2}|SB)-/, 0, 'bl_a'], [/^9(G|ZN)-80(0\d)/, 0, 'bl_splice'], [/^9(G|ZN)-801\d/, 1, 'ex_plate'], [/^99-N1/, 1, 'ex_jumper'],
  [/^9(G|ZN)-1249HD/, 0, 'bl_hold'], [/^9(G|ZN)-1249$/, 1, 'ex_guide'], [/^9[PG]-\d+-90\d4/, 0, 'bl_cover'],
  [/^\d{2}FV?\d{2}-/, 11, 'gf_a'], [/^9FV?-\d{4}SS6/, 11, 'gf_splice'], [/^B22/, 0, 'bl_trapeze'], [/^BF/, 11, 'gf_trapeze'], [/^ATR/, 0, 'bl_trapeze'], [/^FC-/, 11, 'gf_cover'],
]
const nodeFor = (pn: string, sys: TraySpec['system']) => {
  const hit = NODES.find(([re]) => re.test(pn))
  if (!hit) return {}
  if (sys === 'frp' && hit[1] === 0 && /^B22|^ATR/.test(pn)) return { variant: 11, node: 'gf_trapeze' }
  return { variant: hit[1], node: hit[2] }
}

export function quoteTray(s: TraySpec): Quote {
  const lines: Line[] = [], checks: Check[] = [], notes: string[] = []
  const add = (l: Omit<Line, 'node' | 'variant'>) => { if (l.qty > 0) lines.push({ ...l, ...nodeFor(l.pn, s.system) }) }
  const w = WIDTHS.includes(s.widthIn) ? s.widthIn : WIDTHS.find(x => x >= s.widthIn) ?? 36
  const rung = [6, 9, 12].includes(s.rung) ? s.rung : 9
  const span = Math.max(0.5, s.spanM)
  const design = s.loadKgM + (s.concKg > 0 ? (2 * s.concKg) / span : 0)
  checks.push({ label: 'Design load', value: `${design.toFixed(0)} kg/m`, ok: null, note: s.concKg > 0 ? `cable ${s.loadKgM} kg/m + 2 × ${s.concKg} kg ÷ ${span} m concentrated load (catalog C-24 method)` : 'cable weight; add ice, wind or concentrated loads if the RFQ asks for them' })

  let series = '', rail = 4, lenIn = 144, cap = 0
  if (s.system === 'steel') {
    const ok = SERIES.map(x => ({ x, c: capacity(x.pts, span) })).filter(o => o.c != null && o.c >= design)
    const pick = ok[0] ?? null
    if (!pick) {
      const any = SERIES.map(x => capacity(x.pts, span)).filter(c => c != null)
      checks.push({ label: 'Load and span', value: `${design.toFixed(0)} kg/m at ${span} m`, ok: false, note: any.length ? 'no steel series in the tables carries this load at this span: shorten the span or split the load over two trays' : 'this span is outside the catalog tables (1.8 to 7.3 m)' })
      series = '464'; rail = 6; cap = 0
    } else {
      series = pick.x.id; rail = pick.x.rail; cap = pick.c!
      checks.push({ label: 'Series chosen', value: `${series} (${rail} in rail, ${pick.x.gauge} ga, NEMA ${pick.x.nema})`, ok: true, note: `lightest series in the tables that carries ${design.toFixed(0)} kg/m at ${span} m: capacity ${cap.toFixed(0)} kg/m, utilisation ${Math.round((design / cap) * 100)}%` })
    }
    lenIn = series.startsWith('2') ? 144 : 240
    const sec = Math.ceil(s.runM / (lenIn * IN))
    add({ pn: `${series}${s.finish}${pad2(rung)}-${pad2(w)}-${lenIn}`, desc: `Steel ladder straight section, ${w} in wide, ${rung} in rungs, ${lenIn / 12} ft (${(lenIn * IN).toFixed(2)} m), ${s.finish === 'G' ? 'hot-dip galvanized after fabrication' : 'pre-galvanized'}`, qty: sec, unit: 'pc',
      why: `${series}: lightest series for the load and span. ${s.finish === 'G' ? 'HDGAF (G) for outdoor, coastal and process areas.' : 'Pre-galvanized (P) suits indoor, dry areas only.'} ${lenIn / 12} ft is the primary length of this series. Each section comes with one pair of splice plates.`, src: SRC.str, status: 'cat' })
  } else {
    const f = frpFactor(s.ambientC)
    const ok = FRP.map(x => ({ x, c: capacity(x.pts, span) })).filter(o => o.c != null && o.c * f >= design)
    const pick = ok[0]
    if (!pick) {
      checks.push({ label: 'Load and span', value: `${design.toFixed(0)} kg/m at ${span} m, ${s.ambientC} °C`, ok: false, note: 'no fibreglass series carries this load at this span and temperature: shorten the span' })
      series = '46'; rail = 6
    } else {
      series = pick.x.id.slice(0, 2); rail = series === '24' ? 4 : 6; cap = pick.c! * f
      checks.push({ label: 'Series chosen', value: `${series}${s.resin} (${pick.x.rail}, NEMA ${pick.x.nema})`, ok: true, note: `catalog ${pick.c!.toFixed(0)} kg/m at ${span} m × ${Math.round(f * 100)}% strength kept at ${s.ambientC} °C = ${cap.toFixed(0)} kg/m; utilisation ${Math.round((design / cap) * 100)}%` })
    }
    lenIn = 120
    const sec = Math.ceil(s.runM / (lenIn * IN))
    add({ pn: `${series}${s.resin}${pad2(rung)}-${pad2(w)}-${lenIn}`, desc: `Fibreglass ladder straight section, ${s.resin === 'FV' ? 'vinyl ester' : 'fire-retardant polyester'}, ${w} in wide, ${rung} in rungs, 10 ft (3.05 m)`, qty: sec, unit: 'pc',
      why: `${s.resin === 'FV' ? 'Vinyl ester for severe chemical or splash zones and higher heat.' : 'Polyester is the standard resin for offshore and coastal sites.'} Non-corroding, so no galvanizing to repair. Strength falls with heat, which the series choice already includes.`, src: SRC.frp, status: 'cat' })
    notes.push('Fibreglass does not conduct: run a separate earth conductor along the tray and bond each metal fitting. Seal every field cut with resin (RSK-010).')
  }

  // Fittings (catalog L-2: rail height + material, width, angle, type, inside radius)
  const RADII = s.system === 'frp' ? [12, 24, 36] : [12, 24, 36, 48]
  let rad = RADII.includes(s.radiusIn) ? s.radiusIn : 24
  const fitN = FIT_KEYS.reduce((a, k) => a + Math.max(0, s[k] || 0), 0)
  if (fitN > 0) {
    const needIn = s.cableOdMm > 0 ? (s.cableOdMm * 12) / 25.4 : 0
    if (needIn > rad) { const up = RADII.find(r => r >= needIn); if (up) rad = up }
    checks.push({ label: 'Fitting radius', value: `${rad} in (${Math.round(rad * 25.4)} mm)`, ok: needIn ? rad >= needIn : null,
      note: needIn ? `largest cable ${s.cableOdMm} mm × 12 = ${Math.round(needIn * 25.4)} mm minimum bending radius (a common rule for armoured power cable; check the cable maker's figure)${rad >= needIn ? '' : ': no standard radius is large enough, use a custom fitting'}` : 'enter the largest cable diameter to check the radius against its minimum bending radius (often 8 to 12 × diameter)' })
    const pre = s.system === 'steel' ? `${rail}${s.finish}` : `${rail}${s.resin}`
    const src = s.system === 'steel' ? SRC.fit : SRC.frpfit, st: LineStatus = 'cat'
    const incl = (n: number) => (s.system === 'steel' ? `${n} pair${n > 1 ? 's' : ''} of splice plates included.` : 'Confirm splice plates with the fibreglass fittings.')
    const pfx = `${rail} in rail fittings fit every ${rail} in series; ${s.system === 'steel' ? (s.finish === 'G' ? 'G = hot-dip galvanized after fabrication.' : 'P = pre-galvanized.') : s.resin === 'FV' ? 'FV = vinyl ester.' : 'F = polyester.'} Radius ${rad} in.`
    const F: [keyof TraySpec, string, string, string][] = [
      ['hb90', `90HB${rad}`, '90° horizontal bend', 'Turns the run 90° on the flat. Support it within 0.6 m of each end and at the 45° point (NEMA VE 2).'],
      ['hb45', `45HB${rad}`, '45° horizontal bend', 'Turns the run 45° on the flat. Support within 0.6 m of each end.'],
      ['vo90', `90VO${rad}`, '90° vertical outside bend', 'Takes the run from horizontal to going down, cables bending over the top (outside).'],
      ['vi90', `90VI${rad}`, '90° vertical inside bend', 'Takes the run from horizontal to going up, cables on the inside of the bend.'],
      ['vo45', `45VO${rad}`, '45° vertical outside bend', 'Drops the run by 45°, for example over a pipe rack edge.'],
      ['vi45', `45VI${rad}`, '45° vertical inside bend', 'Raises the run by 45°.'],
      ['ht', `HT${rad}`, 'Horizontal tee', `A branch off the run. ${incl(2)} Support within 0.6 m of each of its three ends.`],
      ['hx', `HX${rad}`, 'Horizontal cross', `Two branches crossing. ${incl(3)} Support within 0.6 m of each of its four ends.`],
    ]
    for (const [k, suf, name, why] of F) add({ pn: `${pre}-${pad2(w)}-${suf}`, desc: `${name}, ${w} in wide, ${rad} in (${Math.round(rad * 25.4)} mm) inside radius, 3 in tangents`, qty: s[k] as number, unit: 'pc', why: `${why} ${k === 'ht' || k === 'hx' ? '' : incl(1)} ${pfx}`.replace(/\s+/g, ' ').trim(), src, status: st })
    const red = WIDTHS.filter(x => x < w).includes(s.redToIn) ? s.redToIn : WIDTHS.filter(x => x < w).pop()
    if (s.sr > 0 && red) add({ pn: `${pre}-${pad2(w)}-SR${pad2(red)}`, desc: `Straight reducer, ${w} to ${red} in`, qty: s.sr, unit: 'pc', why: `Narrows the run where fewer cables continue, centred on both sides (LR and RR offset it to the left or right). ${incl(1)} ${pfx}`, src, status: st })
    notes.push('Run length here is the straight tray only: fittings are counted on their own lines. Fitting supports follow NEMA VE 2 (within 0.6 m of each fitting end, plus the 45° point of horizontal bends); check them on the layout.')
  }

  // Thermal expansion
  const dT = Math.max(0, s.tMax - s.tMin)
  const row = T32.reduce((a, r) => (Math.abs(r[0] - dT) < Math.abs(a[0] - dT) ? r : a))
  const spacing = s.system === 'frp' ? row[3] : row[1]
  const joints = dT > 0 && s.runM > spacing ? Math.floor(s.runM / spacing) : 0
  checks.push({ label: 'Thermal expansion', value: `ΔT ${dT} °C → joints every ${spacing} m`, ok: null, note: `${joints} expansion joint(s) on a ${s.runM} m run (25 mm movement each). Use metal temperature: steel in Gulf sun reaches 70 to 85 °C.` })
  const fin = s.finish === 'G' ? 'G' : 'ZN'
  if (s.system === 'steel') {
    add({ pn: `9${fin}-801${rail}`, desc: `Expansion splice plates, pair, ${rail} in rail`, qty: joints, unit: 'pair', why: `Lets the run move 25 mm at each joint. Needs a support within 600 mm (24 in) on both sides.`, src: SRC.spl, status: 'cat' })
    add({ pn: '99-N1', desc: 'Bonding jumper, #1 Cu, 368 mm', qty: joints * 2, unit: 'pc', why: 'An expansion splice breaks the electrical path: bond across it on each side rail (2 per joint) to keep the tray an earth conductor.', src: SRC.bond, status: 'cat' })
    notes.push(`Standard splice plates 9${fin}-800${rail} come with every straight section, so they are not listed separately.`)
  } else {
    const code = rail === 4 ? '4014' : '8016'
    add({ pn: `9${s.resin}-${code}SS6`, desc: `Fibreglass expansion splice plates, pair, 316 hardware`, qty: joints, unit: 'pair', why: 'Lets the run move at each joint. Needs a support within 600 mm on both sides.', src: SRC.frpspl, status: 'cat' })
    notes.push(`Standard splice plates 9${s.resin}-${rail === 4 ? '4004' : '8006'}SS6 come with every straight section.`)
  }

  // Supports, hold-downs and guides
  const pos = (v: number) => Math.max(0, Math.round(v || 0))
  const fitSup = pos(s.hb90) + pos(s.hb45) + pos(s.ht) + 2 * pos(s.hx) // NEMA VE 2: mid-bend and branch-end supports
  const nSup = Math.ceil(s.runM / span) + 1 + fitSup
  const anchors = joints + 1
  const guides = Math.max(0, Math.ceil((nSup - anchors) / 2))
  if (s.system === 'steel') {
    add({ pn: `9${fin}-1249HD`, desc: 'Cable tray hold-down clamp (no drilling, flange ≤ 28 mm)', qty: anchors * 2 * s.levels, unit: 'pc', why: 'Fixes the tray at one support per expansion segment, the one nearest its midpoint, so it expands both ways. Two per tray.', src: SRC.clamp, status: 'cat' })
    add({ pn: `9${fin}-1249`, desc: 'Cable tray expansion guide', qty: guides * 2 * s.levels, unit: 'pc', why: 'Holds the tray sideways but lets it slide, at every other support. Two per tray.', src: SRC.clamp, status: 'cat' })
  } else {
    add({ pn: 'FRP hold-down clamps and expansion guides', desc: 'Fibreglass or 316 clamps and guides from the catalog M-section accessories', qty: (anchors + guides) * 2 * s.levels, unit: 'pc', why: 'Same rule as steel: fix at one support per expansion segment, guide at every other support. Confirm the code for the beam flange.', src: 'Eaton B-Line catalog M-section accessories', status: 'confirm' })
  }

  // Covers
  if (s.cover !== 'none') {
    if (s.system === 'steel') {
      const type = s.cover === 'solid' ? '80' : '81', det = series.startsWith('2') ? '2' : '3'
      const mat = s.finish === 'G' ? 'G18' : 'P', clen = s.finish === 'G' ? 72 : 144
      const n = Math.ceil(s.runM / (clen * IN))
      add({ pn: `${type}${det}${mat}-${pad2(w)}-${clen}`, desc: `${s.cover === 'solid' ? 'Solid' : 'Ventilated'} flanged steel cover, ${w} in, ${clen / 12} ft`, qty: n, unit: 'pc',
        why: `${s.cover === 'ventilated' ? 'Ventilated lets power cables shed heat.' : 'Solid gives full enclosure where heat is not a concern.'} ${s.finish === 'G' ? 'HDGAF covers are made only in 6 ft (72) and 5 ft (60) lengths.' : ''}`, src: SRC.cov, status: 'cat' })
      const FC: [keyof TraySpec, string, number][] = [['hb90', `90HB${rad}`, 4], ['hb45', `45HB${rad}`, 4], ['vo90', `90VO${rad}-${rail}`, 4], ['vi90', `90VI${rad}`, 4], ['vo45', `45VO${rad}-${rail}`, 4], ['vi45', `45VI${rad}`, 4], ['ht', `HT${rad}`, 6], ['hx', `HX${rad}`, 8]]
      let fcClamps = 0
      for (const [k, suf, cl] of FC) {
        const q = s[k] as number
        if (!q) continue
        fcClamps += q * cl / 2
        add({ pn: `${type}2${s.finish === 'G' ? 'G' : 'P'}-${pad2(w)}-${suf}`, desc: `${s.cover === 'solid' ? 'Solid' : 'Ventilated'} flanged cover for ${suf.replace(/-\d$/, '')} fitting`, qty: q, unit: 'pc', why: 'Fitting covers take the cover prefix (detail 2 = flanged, used for all fittings) and the fitting suffix; vertical outside bends add the rail height. The catalog example writes the HDGAF material as G (802G-24-90VO24-4) while straight covers use G18: confirm the material code with Eaton.', src: SRC.fitcov, status: 'confirm' })
      }
      add({ pn: `9${s.finish}-${pad2(w)}-90${rail}4`, desc: 'Heavy-duty cover clamp', qty: n * (clen >= 120 ? 3 : 2) + Math.ceil(fcClamps), unit: 'pc', why: `Recommended outdoors: wind lifts covers. Half the number of standard clamps (6 per 10–12 ft, 4 per 5–6 ft section)${fcClamps ? `, plus ${Math.ceil(fcClamps)} for the fitting covers (half of 4 per bend, 6 per tee, 8 per cross; confirm for fittings)` : ''}.`, src: SRC.cov, status: 'cat' })
    } else {
      if (fitN) notes.push('Order fibreglass fitting covers to match each fitting (catalog M-section): confirm the codes with Eaton.')
      const n = Math.ceil(s.runM / (120 * IN))
      add({ pn: `FC-${pad2(w)}-120`, desc: 'Fibreglass cover, 10 ft', qty: n, unit: 'pc', why: 'Shields cables from UV and falling objects; check wind loads with Eaton for exposed decks.', src: 'Eaton B-Line catalog M-section covers', status: 'confirm' })
      add({ pn: `9F-${pad2(w)}-90${rail}4`, desc: 'Cover clamp', qty: n * 3, unit: 'pc', why: 'Holds covers against wind.', src: 'Eaton B-Line catalog M-section covers', status: 'confirm' })
    }
  }

  // Trapeze supports
  if (s.supports && s.system === 'frp') {
    const chanMm = Math.round(w * 25.4 + 300)
    const perLevel = design * span * 9.81 / 1000
    checks.push({ label: 'Trapeze', value: `${perLevel.toFixed(1)} kN per level on ${chanMm} mm`, ok: null, note: 'check the BF22A fibreglass strut and BFVATR rod load tables (Eaton fibreglass strut catalog) for this span' })
    add({ pn: `BF22A fibreglass strut, cut to ${chanMm} mm`, desc: 'Fibreglass trapeze beam (back-to-back channel)', qty: nSup * s.levels, unit: 'pc', why: 'All-fibreglass support: no corrosion offshore and no galvanic couple with the tray.', src: 'Eaton B-Line fibreglass strut (BF22A, BFVATR)', status: 'confirm' })
    add({ pn: 'BFVATR 1/2 fibreglass threaded rod + BFVATRHN 1/2 nuts', desc: 'Fibreglass hanger rods (length to suit)', qty: nSup * 2, unit: 'pc', why: 'Matches the fibreglass trapeze; check its rated load against the trapeze load.', src: 'Eaton B-Line fibreglass strut (BF22A, BFVATR)', status: 'confirm' })
  } else if (s.supports) {
    const chanMm = Math.round(w * 25.4 + 300)
    const perLevel = design * span * 9.81 / 1000 // kN on one trapeze level
    const row22 = B22.find(r => r[0] >= chanMm) ?? B22[B22.length - 1]
    const use22A = row22[2] < perLevel
    const tbl = use22A ? (B22A.find(r => r[0] >= chanMm) ?? B22A[B22A.length - 1]) : row22
    checks.push({ label: 'Trapeze channel', value: `${use22A ? 'B22A' : 'B22'} at ${chanMm} mm: ${perLevel.toFixed(1)} kN per level`, ok: tbl[2] >= perLevel, note: `L/240 deflection limit ${tbl[2]} kN at the next longer tabulated span (${tbl[0]} mm)` })
    const rodLoad = (perLevel * s.levels) / 2
    const rod = ATR.find(r => r[1] >= rodLoad) ?? ATR[ATR.length - 1]
    checks.push({ label: 'Hanger rods', value: `ATR ${rod[0]}: ${rodLoad.toFixed(1)} kN each`, ok: rod[1] >= rodLoad, note: `recommended load ${rod[1]} kN (safety factor 5)` })
    add({ pn: `${use22A ? 'B22A' : 'B22'} channel, ${s.finish === 'G' ? 'HDG' : 'pre-galv'}, cut to ${chanMm} mm`, desc: 'Strut trapeze beam', qty: nSup * s.levels, unit: 'pc', why: `Tray width + 150 mm each side for the rods. ${use22A ? 'Back-to-back B22A because single B22 deflects too much.' : 'Single B22 carries the level within L/240.'}`, src: SRC.strut, status: 'cat' })
    add({ pn: `ATR ${rod[0]} all-thread rod`, desc: 'Hanger rod with nuts and washers (length to suit)', qty: nSup * 2, unit: 'pc', why: `Smallest rod whose recommended load covers ${rodLoad.toFixed(1)} kN.`, src: SRC.strut, status: 'confirm' })
  }

  if (s.system === 'steel') notes.push('B-Line steel tray is UL classified as an equipment grounding conductor. Under IEC practice, still run a separate earth conductor where the project specification asks for one (ground wire clamp 9ZN-2351 for #1 to 2/0).')
  return { title: s.system === 'steel' ? `B-Line ${series} steel ladder` : `B-Line ${series}${s.resin} fibreglass ladder`, lines, checks, notes, product: 'ct', variant: s.system === 'frp' ? 11 : 0 }
}

/* ---------------- Ex products (series level) ---------------- */
export type Site = { zone?: number; gas?: 'IIA' | 'IIB' | 'IIC'; tclass?: number; taMax?: number; ip?: number; offshore?: boolean; dust?: boolean }
type Series = { key: string; product: string; variant: number; name: string; pn: string; zones: number[]; gas: 'IIA' | 'IIB' | 'IIC'; t: number; taMax: number; ip: number; marking: string; src: string; desc: string; why: (s: Site) => string; alt?: string }

const EX: Series[] = [
  { key: 'st', product: 'st', variant: 0, name: 'Eaton Crouse-Hinds CEAG GHG 41 control station', pn: 'GHG 411 (polyamide) / GHG 414 (316L)', zones: [1, 2, 21, 22], gas: 'IIC', t: 6, taMax: 55, ip: 66,
    marking: 'Ex II 2 G Ex ed ib m IIC T6 (IECEx BKI 04.0003)', src: 'Eaton CEAG GHG 41 catalog page; course reference', desc: 'Ex e enclosure with Ex d operator modules; 1 to 6 operators',
    why: s => `${s.offshore ? 'GHG 414 in 316L for offshore and coastal air.' : 'GHG 411 polyamide is light and does not corrode onshore.'} Operators snap in, so the configuration follows the datasheet.` },
  { key: 'exd', product: 'exd', variant: 0, name: 'Eaton Crouse-Hinds CEAG EFS Ex d control station', pn: 'EFS series', zones: [1, 2, 21, 22], gas: 'IIC', t: 6, taMax: 55, ip: 67,
    marking: 'Ex d IIC T6, Ta −20 °C to +55 °C', src: 'Eaton CEAG EFS catalog page; course reference', desc: 'Light-alloy flameproof station, up to 3 operators, ≤ 660 V AC, 20 A, ¾ in ISO 7/1 entries',
    why: () => 'Choose Ex d where the client prefers flameproof or for harsh mechanical duty. Entries are part of the flamepath: use certified Ex d glands or stoppers.' },
  { key: 'db', product: 'db', variant: 0, name: 'Eaton Crouse-Hinds AGP17 Ex de panelboard', pn: 'AGP17 (GRP or stainless)', zones: [1, 2, 21, 22], gas: 'IIC', t: 4, taMax: 40, ip: 66,
    marking: 'II 2 G Ex de IIC / IIB Gb', src: 'Eaton AGP17 datasheet; course reference', desc: 'MCB distribution for lighting, heat tracing and small power; incomer up to 250 A with GHG 6277 Ex d MCCB',
    why: s => `${s.offshore ? 'Stainless or GRP version for salt air.' : 'GRP version for onshore plants.'} The Ex e body has no flamepath to maintain. T-class and Ta depend on the load and heat calculation: confirm with Eaton.`, alt: 'GHG 6277 Ex d MCCB 63–250 A as incomer' },
  { key: 'sg', product: 'sg', variant: 0, name: 'Eaton xEnergy Main switchgear / MCC', pn: 'xEnergy Main', zones: [], gas: 'IIA', t: 1, taMax: 40, ip: 55,
    marking: 'Not Ex: IEC 61439-2 assembly, IEC TR 61641 internal-arc tested', src: 'Eaton xEnergy Main brochure; course reference', desc: 'Busbar up to 7100 A, short circuit up to 105 kA 1 s, IP55',
    why: () => 'LV switchgear is not Ex equipment: it must stand in a safe-area substation, often pressurised and positively ventilated. Check rated current and fault level against the single-line diagram.' },
]

const GAS = { IIA: 1, IIB: 2, IIC: 3 }
export function quoteEx(key: string, site: Site, qty: number): Quote | null {
  const p = EX.find(e => e.key === key)
  if (!p) return null
  const checks: Check[] = []
  if (key === 'sg') {
    checks.push({ label: 'Location', value: site.zone != null ? `Zone ${site.zone}` : 'not stated', ok: site.zone == null ? null : false, note: site.zone != null ? 'Switchgear cannot sit in a classified zone: place it in a safe-area substation, or use Ex p / Ex d distribution instead' : 'confirm it is installed in a safe-area substation' })
  } else {
    if (site.zone != null) checks.push({ label: 'Zone', value: `Zone ${site.zone}`, ok: p.zones.includes(site.zone), note: site.zone === 0 ? 'Zone 0 needs Ga equipment: these products are Gb (Zone 1 and 2)' : `certified for zones ${p.zones.join(', ')} (EPL Gb covers Zone 1 and 2)` })
    if (site.gas) checks.push({ label: 'Gas group', value: site.gas, ok: GAS[p.gas] >= GAS[site.gas], note: `product is ${p.gas}; ${p.gas} covers ${p.gas === 'IIC' ? 'IIB and IIA' : p.gas === 'IIB' ? 'IIA' : 'IIA only'}` })
    if (site.tclass) checks.push({ label: 'Temperature class', value: `T${site.tclass}`, ok: p.t >= site.tclass, note: `product T${p.t}; a higher T number is cooler, so T${p.t} satisfies T${site.tclass}${p.t >= site.tclass ? '' : ' only after a heat calculation'}` })
    if (site.taMax != null) checks.push({ label: 'Ambient', value: `up to +${site.taMax} °C`, ok: site.taMax <= p.taMax ? true : null, note: site.taMax <= p.taMax ? `within the standard Ta +${p.taMax} °C` : `above the standard Ta +${p.taMax} °C: ask Eaton for a high-ambient certificate, add a sunshade, or derate` })
  }
  if (site.ip) checks.push({ label: 'Ingress', value: `IP${site.ip}`, ok: p.ip >= site.ip, note: `product IP${p.ip}` })
  checks.push({ label: 'Marking', value: p.marking, ok: null, note: 'check the current certificate covers every component listed on the datasheet' })
  const pn = key === 'st' ? (site.offshore ? 'GHG 414 (316L)' : 'GHG 411 (polyamide)') : key === 'db' ? (site.offshore ? 'AGP17 (stainless)' : 'AGP17 (GRP)') : p.pn
  const line: Line = { pn, desc: `${p.name}: ${p.desc}`, qty, unit: 'pc', why: p.why(site), src: p.src, status: 'confirm', variant: p.variant }
  const lines = [line]
  if (p.alt) lines.push({ pn: p.alt, desc: 'Incomer option', qty: 0, unit: 'pc', why: 'Where the incoming feeder needs a moulded-case breaker.', src: p.src, status: 'confirm' })
  return { title: p.name, lines: lines.filter(l => l.qty > 0 || l === line), checks, notes: ['Ex products are quoted at series level: the full ordering code follows the operator list, entries, ratings and accessories in the datasheet. Confirm with the manufacturer\'s configurator before you send the price.'], product: p.product, variant: p.variant }
}

// The model in the 3D lab that shows a line, if any
export function linesToFocus(q: Quote): string[] {
  return [...new Set(q.lines.filter(l => l.node && (l.variant ?? q.variant) === q.variant).map(l => l.node!))]
}
export const ctVariantNodes = (v: number) => buildCT(v).map(p => p.node)
