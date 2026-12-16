// Exact enclosure sizes from the private manufacturer library (public/eaton/sizes.json, never committed).
// w = front-view width, h = front-view height, d = depth, in mm, as on each catalogue dimension drawing.
// Stepping and size selection only ever land on a catalogue row: no size is interpolated or invented.
import { useEffect, useState } from 'react'
import { distX, exdX, jboxX, stationX, type Op, type Sz } from '../content/eaton3d'
import type { Part } from '../content/products3d'
import type { FillData, FillReq, GlandSrc, Placed } from './gboxFill'

export type SizeRow = Sz & { id: string; cap?: string; page: number | number[]; pns: string[]; vol: number; inside?: number[] | null; inch?: number[]; key?: [string, string][]; g?: number; fill?: FillData }
export type SizeFam = { name: string; std: string; type: 'jb' | 'db' | 'lcs'; model: 'jb' | 'db' | 'exd' | 'station'; mat: string; dsrc: string; note?: string; gas?: 'IIB' | 'IIB+H2' | 'IIC'; marking?: string; glandsrc?: GlandSrc; sizes: SizeRow[] }
export type Sizes = Record<string, SizeFam>
export type SizeSel = { fam: string; id: string; pn: string; fill?: FillReq; layout?: Placed[] }

let p: Promise<Sizes | null> | null = null
export function loadSizes(): Promise<Sizes | null> {
  p ??= fetch('eaton/sizes.json').then(r => (r.ok ? r.json() : null)).catch(() => null)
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

export function buildSized(f: SizeFam, r: SizeRow, ops?: Op[], layout?: Placed[]): Part[] {
  const name = `${r.id}${r.pns[0] ? ' (' + r.pns[0] + ')' : ''}`
  switch (f.model) {
    case 'station': return stationX(r, ops ?? Array.from({ length: r.areas ?? 1 }, (_, i) => (['SIL', 'DRT', 'SGTE', 'SCT'] as Op[])[i % 4]), f.mat, name)
    case 'exd': return exdX(r, f.mat, name)
    case 'db': return distX(r, f.mat, name)
    default: return jboxX(r, f.mat, name, layout)
  }
}
export const mm = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1))
export const sizeText = (r: SizeRow) => `${mm(r.w)} W × ${mm(r.h)} H × ${mm(r.d)} D mm`
