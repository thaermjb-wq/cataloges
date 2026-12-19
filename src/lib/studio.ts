// Output & Presentation Studio: the projects, their Brainstorm boards, decks, versions and export log.
// Kept in this browser (IndexedDB), never sent anywhere: a board can hold RFQ lines and other
// confidential material. A project can be saved as a file and opened on another device.
import { useSyncExternalStore } from 'react'
import type { MapNode } from './maps'

export type Kind = 'map' | 'lecture' | 'deep' | 'ai' | 'product' | 'pn' | 'calc' | 'rfq' | 'drawing' | 'model' | 'ref' | 'text' | 'heading' | 'note'
export type Status = 'verified' | 'assumption' | 'ai'
export type Item = {
  id: string; kind: Kind; title: string; text: string
  src?: string; srcLabel?: string // the academy page it came from (a #hash link)
  status: Status; conf: boolean; inc: boolean; note?: string; lvl?: 0 | 1
  pn?: string; map?: MapNode; img?: string // img: key of a picture in this browser's picture store
  at: number
}
export type Layout = 'title' | 'section' | 'bullets' | 'two' | 'table' | 'flow' | 'map' | 'image' | 'compare' | 'cards' | 'stats' | 'chart' | 'closing'
export type Chart = { type: 'bar' | 'hbar' | 'doughnut' | 'line'; title?: string; unit?: string; labels: string[]; series: { name: string; values: number[] }[] }
export type Slide = {
  id: string; layout: Layout; title: string; sub?: string; bullets: string[]; right?: string[]
  table?: string[][]; flow?: string[]; flowD?: string[]; cards?: { h: string; t: string }[]; stats?: { v: string; l: string }[]; chart?: Chart; fig?: string; map?: MapNode; img?: string; callout?: string
  notes: string; sources: string[]; status: Status; warn?: string[]; from?: string[]; conf?: boolean
}
export type Deck = { title: string; sub: string; slides: Slide[]; at: number; by: 'ai' | 'local'; lang: 'en' | 'ar'; summary?: string; gaps?: string[] }
export const AUDIENCES = ['customers', 'operators', 'epc', 'consultants', 'distributors', 'sales', 'tech', 'mgmt'] as const
export type Audience = (typeof AUDIENCES)[number]
export const OUTPUTS = ['deck', 'solution', 'proposal', 'training', 'customer'] as const
export type Output = (typeof OUTPUTS)[number]
export type Settings = {
  title: string; objective: string; audience: Audience; depth: 1 | 2 | 3; slides: number; minutes: number
  brand: string; color: string; lang: 'en' | 'ar'; output: Output; style: 'clean' | 'bold' | 'technical'; theme: string; hideConf: boolean
  /** The user's own style, designed in the style chat: theme fields over a base theme. */
  custom?: { base: string; name?: string } & Record<string, string | number | boolean>
}
// a version is the deck; a saved presentation also keeps the board and the settings, so it can be reopened as it was
export type Version = { id: string; at: number; label: string; deck: Deck; items?: Item[]; set?: Settings; saved?: boolean }
export type ExportRec = { at: number; fmt: string; file: string }
export type Chat = { q: string; a: string; cites: string[]; agent: string; at: number }
export type DChat = { role: 'user' | 'agent'; text: string; at: number; changed?: number }
export type Comment = { id: string; text: string; item?: string; at: number; done?: boolean }
export type Project = { id: string; name: string; at: number; upd: number; from?: string; items: Item[]; comments?: Comment[]; set: Settings; deck?: Deck; versions: Version[]; exports: ExportRec[]; chat: Chat[]; dchat?: DChat[]; tchat?: DChat[] }

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
export const defaults = (lang: 'en' | 'ar', name = ''): Settings => ({ title: name, objective: '', audience: 'customers', depth: 2, slides: 10, minutes: 20, brand: 'Ex Academy', color: '#e8762c', lang, output: 'deck', style: 'clean', theme: 'academy', hideConf: true })

/* ---------- IndexedDB ---------- */
const DBN = 'exa-studio'
let dbp: Promise<IDBDatabase> | null = null
function idb(): Promise<IDBDatabase> {
  if (!dbp) dbp = new Promise((res, rej) => {
    const r = indexedDB.open(DBN, 1)
    r.onupgradeneeded = () => { r.result.createObjectStore('projects', { keyPath: 'id' }); r.result.createObjectStore('images') }
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error)
  })
  return dbp
}
async function tx<T>(store: string, mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  const d = await idb()
  return new Promise((res, rej) => {
    const t = d.transaction(store, mode); const r = f(t.objectStore(store))
    t.oncomplete = () => res(r ? r.result : undefined); t.onerror = () => rej(t.error)
  })
}

/* ---------- the state ---------- */
type St = { ready: boolean; projects: Project[]; active: string; err?: string; saved: number }
const ACT = 'exa.studio.active'
let st: St = { ready: false, projects: [], active: '', saved: 0 }
const subs = new Set<() => void>()
const emit = (p: Partial<St>) => { st = { ...st, ...p }; subs.forEach(f => f()) }
export const useStudio = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => st)
export const studio = () => st
export const activeProject = () => st.projects.find(p => p.id === st.active)

let loading: Promise<void> | null = null
export function startStudio(): Promise<void> {
  if (!loading) loading = (async () => {
    try {
      const all = ((await tx<Project[]>('projects', 'readonly', s => s.getAll())) ?? []).map(fix).sort((a, b) => b.upd - a.upd)
      let a = ''; try { a = localStorage.getItem(ACT) ?? '' } catch { /* blocked */ }
      emit({ ready: true, projects: all, active: all.some(p => p.id === a) ? a : all[0]?.id ?? '' })
    } catch (e) { emit({ ready: true, err: String((e as Error)?.message ?? e) }) }
  })()
  return loading
}
const fix = (p: Project): Project => ({ ...p, items: p.items ?? [], versions: p.versions ?? [], exports: p.exports ?? [], chat: p.chat ?? [], set: { ...defaults('en', p.name), ...p.set } })

// auto-save: every change is written within a moment
const dirty = new Set<string>()
let timer: ReturnType<typeof setTimeout> | null = null
function persist(id: string) {
  dirty.add(id)
  if (timer) clearTimeout(timer)
  timer = setTimeout(async () => {
    const ids = [...dirty]; dirty.clear()
    try {
      for (const i of ids) { const p = st.projects.find(x => x.id === i); await tx('projects', 'readwrite', s => { if (p) s.put(JSON.parse(JSON.stringify(p))); else s.delete(i) }) }
      emit({ saved: Date.now(), err: undefined })
    } catch (e) { emit({ err: String((e as Error)?.message ?? e) }) }
  }, 400)
}
export function setActive(id: string) { try { localStorage.setItem(ACT, id) } catch { /* blocked */ } emit({ active: id }) }
export function update(id: string, f: (p: Project) => Project) {
  emit({ projects: st.projects.map(p => (p.id === id ? { ...f(p), upd: Date.now() } : p)).sort((a, b) => b.upd - a.upd) })
  persist(id)
}
export function newProject(name: string, lang: 'en' | 'ar'): Project {
  const p: Project = { id: 'p' + uid(), name, at: Date.now(), upd: Date.now(), items: [], set: defaults(lang, name), versions: [], exports: [], chat: [] }
  emit({ projects: [p, ...st.projects] }); setActive(p.id); persist(p.id)
  return p
}
export function duplicate(id: string, suffix: string) {
  const o = st.projects.find(p => p.id === id); if (!o) return
  const p: Project = { ...JSON.parse(JSON.stringify(o)), id: 'p' + uid(), name: o.name + suffix, at: Date.now(), upd: Date.now() }
  emit({ projects: [p, ...st.projects] }); setActive(p.id); persist(p.id)
}
/** a saved presentation (or the project as it is now) opened as a new project: the original is never changed */
export function fork(id: string, v: Version | null, name: string): string {
  const o = st.projects.find(p => p.id === id); if (!o) return ''
  const src = JSON.parse(JSON.stringify(v ? { items: v.items ?? o.items, set: v.set ?? o.set, deck: v.deck } : { items: o.items, set: o.set, deck: o.deck })) as Pick<Project, 'items' | 'set' | 'deck'>
  const p: Project = { id: 'p' + uid(), name, at: Date.now(), upd: Date.now(), items: src.items, set: { ...src.set, title: src.set.title }, deck: src.deck, versions: [], exports: [], chat: [], from: o.name }
  emit({ projects: [p, ...st.projects] }); setActive(p.id); persist(p.id)
  return p.id
}
export function remove(id: string) {
  emit({ projects: st.projects.filter(p => p.id !== id), active: st.active === id ? st.projects.find(p => p.id !== id)?.id ?? '' : st.active })
  persist(id)
}

/* ---------- Add to Brainstorm (from anywhere in the academy) ---------- */
export type NewItem = Omit<Item, 'id' | 'at' | 'status' | 'conf' | 'inc'> & Partial<Pick<Item, 'status' | 'conf' | 'inc'>>
const BS = 'exa-bs-added'
export async function addToBrainstorm(x: NewItem, lang: 'en' | 'ar'): Promise<string> {
  await startStudio()
  let p = activeProject()
  if (!p) p = newProject(lang === 'ar' ? 'مشروع جديد' : 'New project', lang)
  // RFQ pages and anything priced are confidential until the user says otherwise. Academy teaching
  // content (maps, lectures, the library, products) talks about offers and quotations in general: it
  // is only confidential when it carries an actual amount or a discount.
  const money = /\b(USD|AED|SAR|QAR|KWD|OMR|BHD|EUR|GBP)\s?\d|\d[\d,.]*\s?(USD|AED|SAR|QAR|KWD|OMR|BHD|EUR|GBP)\b|[$€£]\s?\d|\bdiscount(ed)?\s+(of\s+)?\d/i
  const conf = x.conf ?? (x.kind === 'rfq' || /\/practice\b/.test(x.src ?? '') || money.test(x.text) || (['text', 'ai', 'calc'].includes(x.kind) && /\b(price list|our price|unit price|quoted price|margin)\b/i.test(x.text)))
  const it: Item = { ...x, id: 'i' + uid(), at: Date.now(), status: x.status ?? (x.kind === 'ai' ? 'ai' : 'verified'), conf, inc: x.inc ?? true }
  update(p.id, q => ({ ...q, items: [...q.items, it] }))
  dispatchEvent(new CustomEvent(BS, { detail: { title: it.title, project: p.name } }))
  return it.id
}
export const ADDED_EVENT = BS

/* ---------- pictures (3D captures, map renders) ---------- */
export async function putImage(dataUrl: string): Promise<string> { const k = 'img' + uid(); await tx('images', 'readwrite', s => s.put(dataUrl, k)); return k }
const cache = new Map<string, string>()
export async function getImage(k: string): Promise<string | undefined> {
  if (cache.has(k)) return cache.get(k)
  const v = await tx<string>('images', 'readonly', s => s.get(k)); if (v) cache.set(k, v); return v
}

/* ---------- moving a project between devices ---------- */
export async function projectFile(p: Project): Promise<Blob> {
  const keys = new Set<string>()
  p.items.forEach(i => i.img && keys.add(i.img)); p.deck?.slides.forEach(s => s.img && keys.add(s.img))
  const images: Record<string, string> = {}
  for (const k of keys) { const v = await getImage(k); if (v) images[k] = v }
  return new Blob([JSON.stringify({ kind: 'ex-academy-studio', v: 1, project: p, images })], { type: 'application/json' })
}
export async function importFile(f: File): Promise<string> {
  const o = JSON.parse(await f.text()) as { kind?: string; project?: Project; images?: Record<string, string> }
  if (o.kind !== 'ex-academy-studio' || !o.project || !Array.isArray(o.project.items)) throw new Error('not a studio project file')
  for (const [k, v] of Object.entries(o.images ?? {})) if (typeof v === 'string' && v.startsWith('data:image/')) await tx('images', 'readwrite', s => s.put(v, k))
  const p = fix({ ...o.project, id: 'p' + uid(), upd: Date.now() })
  emit({ projects: [p, ...st.projects] }); setActive(p.id); persist(p.id)
  return p.name
}
export { saveFile as download } from './save'
export const fileName = (s: string) => (s.replace(/[^\w\u0600-\u06ff -]+/g, '').trim().replace(/\s+/g, '-').slice(0, 60) || 'presentation')
