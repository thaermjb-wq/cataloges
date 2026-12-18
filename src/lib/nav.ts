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
  if (next !== location.hash) { try { history[replace ? 'replaceState' : 'pushState'](history.state, '', next) } catch { /* sandboxed */ } }
}
