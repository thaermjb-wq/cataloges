// Keeps the illustration window and the idea cards on the same detail. A card that is opened sends its
// focus (fac:wellpad, skid:tree, prod:db, item:light, part:s1) and the 3D window goes there; going inside
// the 3D window sends the same kind of focus and the matching cards open.
type Fn = (focus: string[], key: string, src: 'card' | '3d') => void
const subs = new Set<Fn>()
let cur = ''
export const viewKey = (f: string[]) => f.join('|')
export function showView(focus: string[], src: 'card' | '3d') {
  const k = viewKey(focus)
  if (k === cur) return
  cur = k
  subs.forEach(f => f(focus, k, src))
}
export function onViewBus(f: Fn) { subs.add(f); return () => { subs.delete(f) } }
