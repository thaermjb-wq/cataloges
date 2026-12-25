// Where each product lives: ETO products under the ETO hub, cable tray under the cable tray hub.
export const labHash = (product?: string) => (product === 'ct' ? '#tray/parts' : product === 'ctsys' ? '#tray/route' : product === 'ctproj' ? '#tray/project' : '#eto/3d')
export const goLab = (product?: string) => { location.hash = labHash(product) }
// From a facility item to the product page that teaches it
export function productHash(prod: string | undefined, item: string): string | null {
  if (prod === 'ct') return '#tray/project'
  if (prod) return '#eto/3d'
  return ['light', 'flood', 'emlt', 'gland', 'mac', 'pa', 'sock'].includes(item) ? '#ex/products?i=' + item : null
}
// Query part of a hash route, e.g. #og/facilities?f=gosp&i=lcs
export const hashQuery = (): URLSearchParams => new URLSearchParams(location.hash.split('?')[1] ?? '')
// Record a move between layers in the address, so the phone's back gesture (or the browser's Back) returns to
// the layer before. Only the given keys change; going back fires hashchange and the page reopens there.
export function syncQuery(keys: Record<string, string | null | undefined>, replace = false) {
  const [route, qs] = location.hash.replace(/^#/, '').split('?')
  const q = new URLSearchParams(qs ?? '')
  for (const [k, v] of Object.entries(keys)) { if (v) q.set(k, v); else q.delete(k) }
  const next = '#' + route + (q.toString() ? '?' + q.toString() : '')
  if (next === location.hash) return
  const from = location.hash
  try { history[replace ? 'replaceState' : 'pushState'](history.state, '', next) } catch {
    // sandboxed (the Claude app): the history API can be refused, but the address can still change; hashchange records it
    if (replace) { goingBack = true; location.replace(next) } else location.hash = next
    return
  }
  if (!replace) record(from, location.hash); else cur = location.hash
}

// The app's own Back: inside the Claude app there is no browser Back button, so every move between pages
// and between layers is kept here, and the Back button in the top bar walks it back.
const STACK_MAX = 80
const trail: string[] = []
let cur = typeof location !== 'undefined' ? location.hash : ''
let goingBack = false
const subs = new Set<() => void>()
const tell = () => subs.forEach(f => f())
function record(from: string, to: string) {
  if (to === from) return
  if (trail.length && trail[trail.length - 1] === to) trail.pop()      // the browser's own Back
  else { trail.push(from); if (trail.length > STACK_MAX) trail.shift() }
  cur = to; tell()
}
if (typeof window !== 'undefined') window.addEventListener('hashchange', () => {
  if (goingBack) { goingBack = false; cur = location.hash; tell(); return }
  record(cur, location.hash)
})
// one level up when there is no trail: drop the last part of the address (?a=1&b=2 → ?a=1 → the section's first page)
function upOf(h: string): string | null {
  const [route, qs] = h.replace(/^#/, '').split('?')
  const q = new URLSearchParams(qs ?? ''), keys = [...q.keys()]
  if (keys.length) { q.delete(keys[keys.length - 1]); return '#' + route + (q.toString() ? '?' + q.toString() : '') }
  const sec = (route || '').split('/')[0]
  const home = sec && sec !== 'og' ? '#' + sec + '/learn' : '#og/learn'
  if (route && '#' + route !== home) return home
  return home !== '#og/learn' ? '#og/learn' : null
}
export const canGoBack = () => trail.length > 0 || upOf(location.hash) !== null
export function goBack() {
  const to = trail.pop() ?? upOf(location.hash)
  if (to == null || to === location.hash) { tell(); return }
  goingBack = true
  location.replace(to.startsWith('#') ? to : '#' + to)
  if (location.hash === cur) goingBack = false
}
export function onTrail(f: () => void) { subs.add(f); return () => { subs.delete(f) } }
