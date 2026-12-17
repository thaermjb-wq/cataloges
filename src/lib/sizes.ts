// Exact enclosure sizes from the private manufacturer library (public/eaton/sizes.json, never committed).
// w = front-view width, h = front-view height, d = depth, in mm, as on each catalogue dimension drawing.
// Stepping and size selection only ever land on a catalogue row: no size is interpolated or invented.
import { useEffect, useState } from 'react'
import { distX, exdX, gboxX, jboxX, stationX, type GbTerm, type Op, type Sz } from '../content/eaton3d'
import { judgeLcs, stationPlan, type LcsCat, type LcsReq } from './lcsFill'
import type { Part } from '../content/products3d'
import { loadDesign, type Design, type Designs } from './design'
import type { FillData, FillReq, GlandCat, GlandSrc, Placed } from './gboxFill'
import { areasOf, judgeDb, type DbCat, type DbReq } from './dbFill'

export type SizeRow = Sz & { id: string; cap?: string; page: number | number[]; pns: string[]; vol: number; inside?: number[] | null; inch?: number[]; key?: [string, string][]; g?: number; fill?: FillData }
export type SizeFam = { design?: Design; name: string; std: string; type: 'jb' | 'db' | 'lcs'; model: 'jb' | 'db' | 'exd' | 'station' | 'gbox'; mat: string; dsrc: string; note?: string; gas?: 'IIB' | 'IIB+H2' | 'IIC'; marking?: string; glandsrc?: GlandSrc; glandcat?: GlandCat; dbcat?: DbCat; lcscat?: LcsCat; photos?: string[]; sizes: SizeRow[] }
export type Sizes = Record<string, SizeFam>
export type SizeSel = { fam: string; id: string; pn: string; fill?: FillReq; layout?: Placed[]; db?: DbReq; lcs?: LcsReq }

let p: Promise<Sizes | null> | null = null
export function loadSizes(): Promise<Sizes | null> {
  // the design read off the catalogue drawings rides on each family, so every builder can follow it
  p ??= Promise.all([fetch('eaton/sizes.json').then(r => (r.ok ? r.json() : null)).catch(() => null), loadDesign()])
    .then(([S, D]: [Sizes | null, Designs]) => { if (S) for (const k of Object.keys(S)) if (D[k]) S[k].design = D[k]; return S })
  return p
}
export function useSizes() {
  const [s, setS] = useState<Sizes | null | undefined>(undefined)
  useEffect(() => { let live = true; loadSizes().then(x => { if (live) setS(x) }); return () => { live = false } }, [])
  return s
}

// Library family ids that each size family illustrates
export const LIBFAM: Record<string, string> = { ghg7: 'ghg7', ghg793: 'ghg793', excell: 'excell', ntb: 'ntb', stb: 'stb', ghg600: 'ghg60', ghg600m: 'ghg60', ghg64: 'ghg64', ghg66: 'ghg66', ejb: 'ejb', gbox: 'gbox', ghg41: 'ghg41', ghg413: 'ghg413', ghg414: 'ghg414' }
export const famsFor = (S: Sizes, lib: string) => Object.keys(S).filter(k => LIBFAM[k] === lib || (lib === 'ghg44' && k === 'ghg41'))

export type Fit = { row: SizeRow; exact: boolean; over: [number, number, number] } | null
// Smallest catalogue size (by volume) whose outside size is at least the request in every direction.
// A request is the inside room needed or the outside size asked for: either way the box must not be smaller.
export function fitSize(f: SizeFam, req: { w?: number; h?: number; d?: number }): Fit {
  const ok = f.sizes.filter(s => (!req.w || s.w >= req.w) && (!req.h || s.h >= req.h) && (!req.d || s.d >= req.d))
  if (!ok.length) return null
  const row = ok.reduce((a, b) => (b.vol < a.vol ? b : a))
  const over: [number, number, number] = [req.w ? row.w - req.w : 0, req.h ? row.h - req.h : 0, req.d ? row.d - req.d : 0]
  return { row, exact: over.every(x => Math.abs(x) < 0.05), over }
}
// The same request turned 90° on the wall (width and height swapped), when that gives a smaller box
export function fitTurned(f: SizeFam, req: { w?: number; h?: number; d?: number }): Fit {
  return fitSize(f, { w: req.h, h: req.w, d: req.d })
}

export const pageOf = (r: SizeRow) => (Array.isArray(r.page) ? r.page[0] : r.page)

// rails and usable length from the catalogue text ("2 × 208 mm", "553 (185) mm", "50 mm")
export function railOf(r: SizeRow): { rails: number; len?: number } {
  const t = r.fill?.rail ?? ''
  const m = t.match(/^(\d+) × (\d+)/)
  if (m) return { rails: +m[1], len: +m[2] }
  const n = t.match(/^(\d+)/)
  return { rails: 1, len: n ? +n[1] : undefined }
}
// terminals to draw: per cross-section the count the cables need, at the catalogue pitch (rail length / fit per rail)
export function termsOf(r: SizeRow, req?: FillReq): GbTerm[] {
  const fd = r.fill, rl = railOf(r)
  if (!fd || !rl.len) return []
  const pitch = (cs: string) => (fd.term[cs] ? rl.len! / fd.term[cs].per : rl.len! / (fd.term['2.5']?.per ?? 10))
  if (!req) { const cs = fd.term['2.5'] ? '2.5' : Object.keys(fd.term)[0]; return cs ? [{ cs, n: Math.ceil(fd.term[cs].per * 0.6), pitch: pitch(cs) }] : [] }
  const per: Record<string, { n: number; exi: boolean }> = {}
  for (const l of req.lines) { const k = l.cs + (l.exi ? 'i' : ''); (per[k] ??= { n: 0, exi: !!l.exi }).n += l.qty * l.cores }
  const out: GbTerm[] = Object.entries(per).map(([k, v]) => ({ cs: k.replace('i', ''), n: Math.ceil(v.n / req.wpt), pitch: pitch(k.replace('i', '')), exi: v.exi }))
  if (req.pe !== false && req.lines.length) out.push({ cs: req.lines[0].cs, n: Math.ceil(req.lines.reduce((a, l) => a + l.qty, 0) / req.wpt), pitch: pitch(req.lines[0].cs), pe: true })
  return out
}

export function buildSized(f: SizeFam, r: SizeRow, ops?: Op[], layout?: Placed[], req?: FillReq, db?: DbReq, lcs?: LcsReq): Part[] {
  const name = `${r.id}${r.pns[0] ? ' (' + r.pns[0] + ')' : ''}`
  if (f.model === 'gbox') { const rl = railOf(r); return gboxX(r, name, layout ?? [], termsOf(r, req), rl.rails, rl.len, (req?.gland ?? 'metal') === 'metal') }
  switch (f.model) {
    case 'station': {
      if (lcs && f.lcscat) { const p = stationPlan(f.lcscat, lcs, judgeLcs(f, r, lcs), r.areas ?? 1); return stationX(r, p.ops, f.mat, name, p.plan, f.design?.st) }
      return stationX(r, ops ?? Array.from({ length: r.areas ?? 1 }, (_, i) => (['SIL', 'DRT', 'SGTE', 'SCT'] as Op[])[i % 4]), f.mat, name, undefined, f.design?.st)
    }
    case 'exd': return exdX(r, f.mat, name, f.design?.exd)
    case 'db': {
      const a = areasOf(r)
      if (!db || !f.dbcat) return distX({ ...r, areas: r.areas ?? a.n }, f.mat, name)
      const v = judgeDb(f, r, db)
      return distX({ ...r, areas: a.n }, f.mat, name, { areaW: a.w, rows: v.rows.map(x => ({ inc: x.inc ? db.inc : undefined, mods: x.mods.map(m => ({ w: m.w, poles: m.c.poles, label: `${m.c.curve}${m.c.amps}`, aux: m.c.aux !== 'none' })) })), glands: v.glands.map(g => ({ thread: g.thread ?? 'M25', od: g.od })), metal: db.gland === 'metal' })
    }
    default: { const j = f.design?.jb; return jboxX(r, f.mat, name, layout, j && (!j.rows || new RegExp(j.rows).test(r.id)) ? j : undefined) }
  }
}
export const mm = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1))
export const sizeText = (r: SizeRow) => `${mm(r.w)} W × ${mm(r.h)} H × ${mm(r.d)} D mm`
