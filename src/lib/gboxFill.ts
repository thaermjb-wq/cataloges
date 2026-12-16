// Terminal-box sizing from the cables of an inquiry, using only the manufacturer's per-size tables
// (private size register): terminal fit per cross-section, maximum wires by current (with the
// engineer-to-order zone), maximum cable glands per face, permissible power loss by T-class.
// Nothing here is interpolated: every limit is a table cell, and a request outside the tables fails.
import type { SizeFam, SizeRow } from './sizes'

export type Face = 'W' | 'Y' | 'X' | 'Z'
export type Cell = number | 'fit' | 'eto' | null
export type FillData = {
  term: Record<string, { n: number; rails: number; per: number; rot: boolean }>
  rail: string
  wires: Record<string, Record<string, Cell>>
  glands: Record<'metal' | 'plastic', Record<string, [number, number]>>
  pw: number[]
  tpage: number
}
export type GlandSrc = {
  metal: { name: string; page: string; types: Record<string, Record<string, [number, number]>>; note?: string }
  plastic: { name: string; page: string; ranges: Record<string, [number, number]> }
}
export type CableLine = { qty: number; cores: number; cs: string; amps: number; od?: number; thread?: string }
export type FillReq = { lines: CableLine[]; faces: Face[]; gland: 'metal' | 'plastic'; ade?: string; wpt: 1 | 2; tc: 'T6' | 'T5' | 'T4'; amb: number; pw?: number }
export type Placed = { face: Face; thread: string }
export type Check = { k: 'glands' | 'terminals' | 'wires' | 'heat'; ok: boolean; eto?: boolean; msg: string }
export type SizeVerdict = { row: SizeRow; status: 'ok' | 'eto' | 'fail'; checks: Check[]; layout: Placed[] }

export const THREADS = ['M12', 'M16', 'M20', 'M25', 'M32', 'M40', 'M50', 'M63']
export const FACES: Face[] = ['W', 'Y', 'X', 'Z']
export const defaultReq = (): FillReq => ({ lines: [{ qty: 2, cores: 3, cs: '2.5', amps: 16, od: 12 }], faces: ['Y'], gland: 'metal', wpt: 1, tc: 'T6', amb: 40 })

// gland thread for a cable OD: the smallest thread whose listed clamping range holds the OD
export function threadFor(src: GlandSrc | undefined, req: FillReq, line: CableLine): { thread?: string; why: string } {
  if (line.thread) return { thread: line.thread, why: 'set by hand' }
  if (!src || !line.od) return { why: 'no cable OD' }
  const ranges = req.gland === 'plastic' ? src.plastic.ranges : src.metal.types[req.ade ?? Object.keys(src.metal.types)[0]]
  const t = THREADS.find(th => ranges?.[th] && line.od! >= ranges[th][0] && line.od! <= ranges[th][1])
  return t ? { thread: t, why: `${line.od} mm in ${ranges[t][0]}–${ranges[t][1]} mm` } : { why: `${line.od} mm outside the listed clamping ranges` }
}

const capOf = (fd: FillData, mat: 'metal' | 'plastic', face: Face, th: string) => fd.glands[mat]?.[th]?.[face === 'W' || face === 'Y' ? 0 : 1] ?? 0

// place every gland on the chosen faces, larger threads first, onto the face with the most room left;
// a face is full when the sum of (glands / table maximum) for its threads reaches 1
function place(fd: FillData, req: FillReq, glands: string[]): { layout: Placed[]; left: string[] } {
  const share: Record<string, number> = {}
  const layout: Placed[] = [], left: string[] = []
  for (const th of [...glands].sort((a, b) => THREADS.indexOf(b) - THREADS.indexOf(a))) {
    let best: Face | null = null, bestShare = 2
    for (const f of req.faces) {
      const c = capOf(fd, req.gland, f, th)
      if (!c) continue
      const s = (share[f] ?? 0) + 1 / c
      if (s <= 1 + 1e-9 && s < bestShare) { best = f; bestShare = s }
    }
    if (best) { share[best] = bestShare; layout.push({ face: best, thread: th }) } else left.push(th)
  }
  return { layout, left }
}

const currentRow = (w: FillData['wires'], amps: number) => Object.keys(w).map(Number).sort((a, b) => a - b).find(i => i >= amps)

export function judge(_f: SizeFam, r: SizeRow, req: FillReq, src?: GlandSrc): SizeVerdict {
  const fd = (r as SizeRow & { fill?: FillData }).fill
  const checks: Check[] = []
  if (!fd) return { row: r, status: 'fail', checks: [{ k: 'terminals', ok: false, msg: 'no technical data for this size' }], layout: [] }
  // glands
  const glands: string[] = []
  const missing: string[] = []
  req.lines.forEach((l, i) => { const t = threadFor(src, req, l); for (let q = 0; q < l.qty; q++) { if (t.thread) glands.push(t.thread); else missing.push(`line ${i + 1}: ${t.why}`) } })
  const { layout, left } = place(fd, req, glands)
  const byFace = req.faces.map(fc => { const c: Record<string, number> = {}; layout.filter(p => p.face === fc).forEach(p => (c[p.thread] = (c[p.thread] ?? 0) + 1)); return `${fc}: ${Object.entries(c).map(([t, n]) => `${n}×${t}`).join(' + ') || '—'}` }).join('; ')
  checks.push(missing.length ? { k: 'glands', ok: false, msg: `no gland size: ${missing[0]}` }
    : left.length ? { k: 'glands', ok: false, msg: `${left.length} gland(s) do not fit on ${req.faces.join('+')} (${left[0]} max ${FACES.filter(x => req.faces.includes(x)).map(x => capOf(fd, req.gland, x, left[0])).join('/')} per face)` }
      : { k: 'glands', ok: true, msg: `${glands.length} entries: ${byFace}` })
  // wires per cross-section (earth excluded), terminals, wires-by-current
  const per: Record<string, { wires: number; amps: number }> = {}
  for (const l of req.lines) { const p = (per[l.cs] ??= { wires: 0, amps: 0 }); p.wires += l.qty * l.cores; p.amps = Math.max(p.amps, l.amps) }
  let share = 0
  const noTerm: string[] = []
  for (const [cs, p] of Object.entries(per)) { const t = fd.term[cs]; if (!t) noTerm.push(cs); else share += Math.ceil(p.wires / req.wpt) / t.n }
  checks.push(noTerm.length ? { k: 'terminals', ok: false, msg: `no ${noTerm.join(', ')} mm² terminals in this size` }
    : { k: 'terminals', ok: share <= 1 + 1e-9, msg: `${Object.entries(per).map(([cs, p]) => `${Math.ceil(p.wires / req.wpt)}×${cs} mm² of ${fd.term[cs].n}`).join(', ')} → ${Math.round(share * 100)} % of the rail` })
  const wmsg: string[] = []
  let wok = true, weto = false
  for (const [cs, p] of Object.entries(per)) {
    const ir = currentRow(fd.wires, p.amps)
    const cell: Cell | undefined = ir === undefined ? undefined : fd.wires[String(ir)]?.[cs]
    if (ir === undefined || cell === undefined || cell === null) { wok = false; wmsg.push(`${cs} mm² at ${p.amps} A: not in the table`) }
    else if (cell === 'eto') { weto = true; wmsg.push(`${cs} mm² at ${p.amps} A (${ir} A row): engineer-to-order, Eaton heat-rise calculation`) }
    else if (cell === 'fit') wmsg.push(`${cs} mm² at ${p.amps} A: up to the terminal fit`)
    else if (p.wires > cell) { wok = false; wmsg.push(`${cs} mm² at ${p.amps} A: ${p.wires} wires > ${cell} allowed`) }
    else wmsg.push(`${cs} mm² at ${p.amps} A: ${p.wires} of ${cell} wires`)
  }
  if (Object.keys(per).length > 1) { weto = weto || wok; wmsg.push('mixed cross-sections: the table is per cross-section, so Eaton confirms the heat rise') }
  checks.push({ k: 'wires', ok: wok, eto: weto, msg: wmsg.join('; ') })
  // permissible power loss
  const ai = [40, 55, 70].findIndex(a => req.amb <= a)
  const lim = ai < 0 ? undefined : fd.pw[['T6', 'T5', 'T4'].indexOf(req.tc) * 3 + ai]
  if (lim === undefined) checks.push({ k: 'heat', ok: false, msg: `ambient ${req.amb} °C above the 70 °C table` })
  else checks.push({ k: 'heat', ok: !req.pw || req.pw <= lim, msg: req.pw ? `${req.pw} W of ${lim} W allowed (${req.tc}, ${[40, 55, 70][ai]} °C)` : `limit ${lim} W (${req.tc}, ${[40, 55, 70][ai]} °C); enter the loss to check` })
  const status = checks.some(c => !c.ok) ? 'fail' : checks.some(c => c.eto) ? 'eto' : 'ok'
  return { row: r, status, checks, layout }
}

export function judgeAll(f: SizeFam, req: FillReq, src?: GlandSrc): { all: SizeVerdict[]; best: SizeVerdict | null } {
  const all = f.sizes.map(r => judge(f, r, req, src))
  const best = all.find(v => v.status === 'ok') ?? all.find(v => v.status === 'eto') ?? null
  return { all, best }
}
