import { useSyncExternalStore } from 'react'

// My Maps: one map format for the master map, lecture maps, AI-generated maps and personal cheat sheets.
// A node may carry a short explanation, a part number, a visual anchor (icon key shared with the 3D views)
// and a link to the lecture, product or facility it summarises.
export type MapNode = { id: string; t: string; d?: string; icon?: string; pn?: string; link?: string; src?: string; c?: string; kids?: MapNode[] }
export type SavedMap = { id: string; title: string; at: number; root: MapNode; notes: Record<string, string>; hidden: string[]; star: string[]; from: string; base?: string; rev: number; history: { at: number; what: string }[] }

const KEY = 'exa.maps.v1'
let st: SavedMap[] = load()
const subs = new Set<() => void>()
function load(): SavedMap[] { try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') } catch { return [] } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch { /* storage full or blocked */ } subs.forEach(f => f()) }
export const useMaps = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => st)

let n = 0
export const nid = () => `n${Date.now().toString(36)}${(n++).toString(36)}`
// Give every node an id (AI maps may come without)
export function ids(m: MapNode, pre = 'r'): MapNode { return { ...m, id: m.id || pre, kids: m.kids?.map((k, i) => ids(k, `${m.id || pre}.${i}`)) } }
export const countNodes = (m: MapNode): number => 1 + (m.kids ?? []).reduce((a, k) => a + countNodes(k), 0)
// A fingerprint of a generated map, so saved copies can tell when the academy's version changed
export const fingerprint = (m: MapNode): string => { let h = 0; const s = JSON.stringify(m); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36) }

export function saveMap(title: string, root: MapNode, from: string): string {
  const id = nid()
  st = [{ id, title, at: Date.now(), root: ids(root), notes: {}, hidden: [], star: [], from, base: fingerprint(root), rev: 1, history: [{ at: Date.now(), what: 'saved from ' + from }] }, ...st]
  save()
  return id
}
export function updateMap(id: string, p: Partial<Pick<SavedMap, 'title' | 'root' | 'notes' | 'hidden' | 'star' | 'base'>>, what: string) {
  st = st.map(m => (m.id === id ? { ...m, ...p, rev: m.rev + 1, history: [...m.history, { at: Date.now(), what }].slice(-40) } : m))
  save()
}
export function deleteMap(id: string) { st = st.filter(m => m.id !== id); save() }
// Combine several saved maps under one root (for a customer-visit cheat sheet)
export function combine(title: string, mapsIn: SavedMap[]): string {
  return saveMap(title, { id: 'r', t: title, kids: mapsIn.map(m => ({ ...m.root, id: '' })) }, 'combined: ' + mapsIn.map(m => m.title).join(', '))
}
