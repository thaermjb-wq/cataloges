import { useSyncExternalStore } from 'react'

// Light is the default learning theme; dark stays one click away.
export type Theme = 'light' | 'dark'
const KEY = 'ex-academy-theme'
const subs = new Set<() => void>()
let cur: Theme = (() => { try { return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light' } catch { return 'light' } })()
document.documentElement.dataset.theme = cur

export const getTheme = () => cur
export function setTheme(t: Theme) {
  cur = t
  document.documentElement.dataset.theme = t
  try { localStorage.setItem(KEY, t) } catch { /* storage blocked */ }
  subs.forEach(f => f())
}
export const useTheme = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, getTheme)
