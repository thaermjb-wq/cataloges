// Loader for the private manufacturer library (public/eaton/, never committed). The images live in
// per-family pack files (concatenated WebP, base64 in JSON so any static host serves them); an entry [pack, offset, length] is cut out as a Blob.
import { useEffect, useState } from 'react'

export type Ent = [string, number, number]
export type Img = { id: string; pk: Ent; k: 'pho' | 'drw'; doc: string; page: number; fam: string; w: number; h: number; cap: string; row: string; codes: string[]; title: string; also?: number; cut?: Ent }
export type Page = { doc: string; page: number; fam: string; title: string; src: Ent | null; codes: string[]; dim: boolean; order: boolean }
export type Doc = { id: string; file: string; kind: 'cat' | 'bro' | 'coc' | 'oi' | 'sku'; fam: string | null; pages: number; title: string }
export type Fam = { id: string; std: 'IEC' | 'NEC' | 'NEC+IEC' | 'IND'; type: string; name: string }
export type Seg = { c: string; t: string; o: [string, string][]; cf: boolean }
export type FamText = {
  sum?: string; where?: string; cert?: string; note?: string
  key?: { ex: string; src: string; segs: Seg[]; note?: string }
  comps?: [string, string][]; data?: [string, string, string][]
  dims?: [string, number, number, number, number][]; model?: 'station' | 'jb' | 'exd' | 'mcb' | 'linear' | 'flood'; mat?: string; round?: boolean; dsrc?: string
}
export type Lib = { fams: Fam[]; docs: Doc[]; imgs: Img[]; pages: Page[]; std: Record<string, string>; text: Record<string, FamText>; generic: Record<string, string> }

let libP: Promise<Lib | null> | null = null
// photo entry -> its cut-out, so every place that shows a photo can show the cleaned product instead
export const CUT = new Map<string, Ent>()
export const cutFor = (e: Ent | null | undefined): Ent | null => (e ? CUT.get(e.join(':')) ?? null : null)
export function loadLib(): Promise<Lib | null> {
  libP ??= Promise.all([fetch('eaton/index.json'), fetch('eaton/fams.json'), fetch('eaton/cut.json').catch(() => null)]).then(async ([a, b, c]) => {
    if (!a.ok) return null
    const ix = await a.json(), f = b.ok ? await b.json() : { std: {}, fams: {}, generic: {} }
    // product cut-outs derived from the photos (background, callouts and leader lines erased)
    const cut: Record<string, Ent> = c?.ok ? await c.json().catch(() => ({})) : {}
    for (const i of ix.imgs as Img[]) { const k = cut[i.id]; if (k) { i.cut = k; CUT.set(i.pk.join(':'), k) } }
    return { ...ix, std: f.std, text: f.fams, generic: f.generic } as Lib
  }).catch(() => null)
  return libP
}
export function useLib() {
  const [lib, setLib] = useState<Lib | null | undefined>(undefined)
  useEffect(() => { let live = true; loadLib().then(l => { if (live) setLib(l) }); return () => { live = false } }, [])
  return lib
}

const packs = new Map<string, Promise<ArrayBuffer>>()
const urls = new Map<string, string>()
export async function entUrl(e: Ent): Promise<string> {
  const id = e.join(':')
  const hit = urls.get(id)
  if (hit) return hit
  let p = packs.get(e[0])
  if (!p) { p = fetch(`eaton/pk/${e[0]}.json`).then(r => { if (!r.ok) throw new Error('pack ' + e[0]); return r.json() }).then((j: { b: string }) => Uint8Array.from(atob(j.b), c => c.charCodeAt(0)).buffer); packs.set(e[0], p) }
  const buf = await p
  const u = URL.createObjectURL(new Blob([buf.slice(e[1], e[1] + e[2])], { type: 'image/webp' }))
  urls.set(id, u)
  return u
}
export function useEnt(e: Ent | null | undefined) {
  const [u, setU] = useState<string | null>(e ? urls.get(e.join(':')) ?? null : null)
  useEffect(() => { let live = true; if (e) entUrl(e).then(x => { if (live) setU(x) }).catch(() => {}); else setU(null); return () => { live = false } }, [e])
  return u
}
// "doc page" source references used in the authored data
export function parseSrc(s: string): { doc: string; page: number }[] {
  return s.split(',').map(x => x.trim().match(/^(\S+)\s+(\d+)$/)).filter((m): m is RegExpMatchArray => !!m).map(m => ({ doc: m[1], page: +m[2] }))
}
