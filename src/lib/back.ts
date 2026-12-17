// One "back" for the whole academy. Every drill-down (a facility, a skid, an open idea card, a product
// family, a picture viewer) registers a layer while it is open; every page visit is a route. Back closes
// the newest layer first, then returns to the previous page. It works three ways: the Back button in the
// header, the browser's back button, and the phone's back gesture (each layer adds a history entry).
import { useEffect, useRef, useSyncExternalStore } from 'react'

type Layer = { id: number; close: () => void }
const layers: Layer[] = []
const routes: string[] = []
let seq = Date.now() // ids keep growing across reloads, so old history entries never look newer
const subs = new Set<() => void>()
const emit = () => subs.forEach(f => f())
let snap = 0
const bump = () => { snap++; emit() }

const route = () => location.hash.slice(1).split('?')[0]
const hasHistory = () => { try { return typeof history.pushState === 'function' } catch { return false } }

// pages: called by the app on every route change
export function noteRoute(r: string) {
  if (routes[routes.length - 1] === r) return
  if (routes.length > 1 && routes[routes.length - 2] === r) routes.pop() // went back
  else routes.push(r)
  bump()
}

// Each layer's history entry carries its id; landing on an entry closes every layer opened after it.
// An entry whose layer already closed (with its own button) does nothing, so it is skipped.
function onPop(e: PopStateEvent) {
  const st = ((e.state ?? {}) as { exl?: number }).exl ?? 0
  let closed = false
  while (layers.length && layers[layers.length - 1].id > st) { layers.pop()!.close(); closed = true }
  if (closed) { bump(); return }
  if (route() !== routes[routes.length - 1]) return // a page change: the app follows the hash
  if (st) { try { history.back() } catch { /* ignore */ } }
}
if (typeof window !== 'undefined') addEventListener('popstate', onPop)

function open(close: () => void): number {
  const id = ++seq
  layers.push({ id, close })
  if (hasHistory()) { try { history.pushState({ ...(history.state ?? {}), exl: id }, '', location.href) } catch { /* sandboxed: the header button still works */ } }
  bump()
  return id
}
function shut(id: number) {
  const i = layers.findIndex(l => l.id === id)
  if (i < 0) return
  layers.splice(i, 1)
  bump()
}

// Register a layer while `active` is true; `close` must undo it (for example setSkid(null)).
export function useBackLayer(active: boolean, close: () => void) {
  const cl = useRef(close)
  cl.current = close
  useEffect(() => {
    if (!active) return
    let gone = false
    const id = open(() => { gone = true; cl.current() })
    return () => { if (!gone) shut(id) }
  }, [active])
}

export function canGoBack() { return layers.length > 0 || routes.length > 1 }

// The header button
export function goBack() {
  if (!canGoBack()) return
  const before = snap, r0 = route()
  if (hasHistory() && history.length > 1) {
    try { history.back() } catch { /* ignore */ }
    // if the browser could not go back (sandboxed frame), do it ourselves
    setTimeout(() => { if (snap === before && route() === r0) manual() }, 350)
  } else manual()
}
function manual() {
  const top = layers.pop()
  if (top) { top.close(); bump(); return }
  if (routes.length > 1) { routes.pop(); const prev = routes[routes.length - 1]; routes.pop(); location.hash = '#' + prev }
}

export function useCanGoBack() {
  return useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => canGoBack(), () => false)
}
