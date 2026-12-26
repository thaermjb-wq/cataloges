// Ordering keys: how a manufacturer's part number is built, segment by segment, read from the owner's
// private catalogue register at run time (public/eaton/okeys.json for keys extracted per product, and the
// family keys in fams.json). This file holds no catalogue data: only the logic to decode and to build.
import { useEffect, useState } from 'react'

// opt: the segment may be left out (a suffix the catalogue adds only for some versions); its value is then ''
export type OSeg = { c: string; t: string; o: [string, string, string?][]; sep?: string; ch?: string; cf?: boolean; opt?: boolean }
export type OKey = { ex: string; src: string; segs: OSeg[]; note?: string; stock?: [string, string][]; acc?: [string, string][]; data?: [string, string, string?][] }

let okP: Promise<Record<string, OKey>> | null = null
export function useOKeys() {
  const [k, setK] = useState<Record<string, OKey> | null>(null)
  useEffect(() => {
    let on = true
    okP ??= fetch('eaton/okeys.json').then(r => (r.ok ? r.json() as Promise<Record<string, OKey>> : {})).catch(() => ({}))
    okP.then(v => { if (on) setK(v) })
    return () => { on = false }
  }, [])
  return k
}

const norm = (s: string) => s.toUpperCase().replace(/\s+/g, '')
// The value a segment takes from an option code. Some catalogues print the option with the digits of the
// segment before it (series 41 + option "411" where the segment is the last digit): keep only the tail.
function optVal(o: string, seg: OSeg, built: string): string {
  const c = seg.c.replace(/\s+/g, '')
  const oo = o.replace(/\s+/g, '')
  if (!(oo.length > c.length && c.length)) return oo
  // only when every option of the segment repeats the same leading digits (e.g. 411, 412, 414 after series 41);
  // options that are simply longer (size codes of different lengths) are kept whole
  const pre = oo.slice(0, oo.length - c.length)
  const all = seg.o.every(x => { const y = x[0].replace(/\s+/g, ''); return !y || (y.length === oo.length && y.startsWith(pre)) })
  if (all && norm(built).endsWith(norm(pre))) return oo.slice(oo.length - c.length)
  return oo
}

export type Decoded = { seg: OSeg; val: string; opt?: [string, string, string?]; ok: 'opt' | 'fixed' | 'free' | 'miss' }
// Read a typed part number against the key: each segment takes the longest option that matches where the
// previous one ended; a segment without options takes its fixed text, else the characters up to the next
// separator. What does not match is reported, never guessed.
export function decode(key: OKey, pnIn: string): { parts: Decoded[]; rest: string; stock?: string } {
  let pn = norm(pnIn)
  const st = key.stock?.find(([p]) => norm(p) === pn)
  if (st) pn = norm(st[1])
  let pos = 0
  const parts: Decoded[] = []
  let built = ''
  for (const seg of key.segs) {
    while (pos < pn.length && /[-/.]/.test(pn[pos]) && !(seg.c.startsWith(pn[pos]))) pos++
    const tail = pn.slice(pos)
    const cands = seg.o.map(o => ({ o, v: norm(optVal(o[0], seg, built)) })).filter(x => x.v && tail.startsWith(x.v)).sort((a, b) => b.v.length - a.v.length)
    if (cands.length) { parts.push({ seg, val: cands[0].v, opt: cands[0].o, ok: 'opt' }); pos += cands[0].v.length; built += cands[0].v; continue }
    if (seg.opt) { parts.push({ seg, val: '', ok: 'fixed' }); continue }
    const fixed = norm(seg.c)
    if (!seg.o.length && fixed && tail.startsWith(fixed)) { parts.push({ seg, val: fixed, ok: 'fixed' }); pos += fixed.length; built += fixed; continue }
    const m = /^[^-/.]+/.exec(tail)
    const free = seg.o.length ? (m ? m[0].slice(0, Math.max(fixed.length, 1)) : '') : (m ? m[0] : '')
    if (free) { parts.push({ seg, val: free, ok: seg.o.length ? 'miss' : 'free' }); pos += free.length; built += free } else parts.push({ seg, val: '', ok: 'miss' })
  }
  return { parts, rest: pn.slice(pos), stock: st?.[0] }
}

// Build the part number from one value per segment, keeping the example's separators and spacing.
export function build(key: OKey, vals: string[]): string {
  if (key.segs.some(s => s.sep !== undefined)) return key.segs.map((s, i) => { const v = vals[i] ?? s.c; return s.opt && !v ? '' : (i ? s.sep ?? '' : '') + v }).join('')
  // place each segment where it sits in the printed example, then swap the values in
  const ex = key.ex.split('(')[0].trim()
  let at = 0, out = ''
  key.segs.forEach((s, i) => {
    const c = s.c.trim(), j = c ? ex.indexOf(c, at) : -1
    if (j < 0) { out += vals[i] ?? c; return }
    out += ex.slice(at, j) + (vals[i] ?? c); at = j + c.length
  })
  return out + ex.slice(at)
}
export const exampleVals = (key: OKey) => key.segs.map(s => s.c.trim())
export const optCode = (o: string, seg: OSeg, before: string) => optVal(o, seg, before)
export const stockOf = (key: OKey, pn: string) => key.stock?.find(([, c]) => norm(c) === norm(pn))?.[0]
