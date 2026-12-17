// "Ask about this" from any idea card: the Ask box on the same page answers it; when the page has no
// Ask box, the section's Ask step opens with the question filled in and answered.
type Fn = (q: string) => void
const subs = new Set<Fn>()
export function onAsk(f: Fn) { subs.add(f); return () => { subs.delete(f) } }
export function askAbout(q: string) {
  if (subs.size) { subs.forEach(f => f(q)); return }
  const sec = location.hash.slice(1).split(/[/?]/)[0] || 'og'
  const g = new URLSearchParams(location.hash.split('?')[1] ?? '').get('g') // stay in the same product group
  location.hash = `#${sec}/learn?${g ? `g=${g}&` : ''}q=${encodeURIComponent(q)}` // the Ask box sits on the Learn page
}
// a question waiting in the address (#sec/ask?q=…), read once
export function pendingAsk(): string {
  const q = new URLSearchParams(location.hash.split('?')[1] ?? '').get('q')
  return q ?? ''
}
