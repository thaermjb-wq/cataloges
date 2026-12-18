// "Add to Brainstorm": one button used everywhere in the academy, a floating button for any text
// the user selects, and a small toast that links to the board.
import { useEffect, useState } from 'react'
import { useLang } from '../i18n'
import { ADDED_EVENT, addToBrainstorm, putImage, type NewItem } from '../lib/studio'

const TX = {
  en: { add: '＋ Brainstorm', added: '✓ Added', title: 'Add to Brainstorm', sel: '＋ Add selection to Brainstorm', toast: (t: string, p: string) => `Added “${t}” to ${p}`, open: 'Open Brainstorm' },
  ar: { add: '＋ العصف الذهني', added: '✓ أضيف', title: 'أضف إلى العصف الذهني', sel: '＋ أضف التحديد إلى العصف الذهني', toast: (t: string, p: string) => `أضيف «${t}» إلى ${p}`, open: 'افتح العصف الذهني' },
}
const here = () => location.hash.split('?')[0] || '#og/learn'
const pageName = () => { const h = document.querySelector('main h1')?.textContent?.trim() ?? ''; return h || document.title }

/** grab the 3D view (canvas) or the drawing (svg) inside an element as a picture, kept in this browser */
export async function capture(el: Element | null): Promise<string | undefined> {
  const c = el?.querySelector('canvas') as HTMLCanvasElement | null
  const sv = !c ? (el instanceof SVGSVGElement ? el : el?.querySelector('svg')) : null
  try {
    let src: CanvasImageSource, w: number, h: number
    if (c && c.width) { src = c; w = c.width; h = c.height }
    else if (sv) {
      const r = sv.getBoundingClientRect(), vb = sv.viewBox?.baseVal
      w = vb?.width || r.width; h = vb?.height || r.height
      const x = sv.cloneNode(true) as SVGSVGElement; x.setAttribute('width', String(w)); x.setAttribute('height', String(h)); x.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
      const u = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(x)], { type: 'image/svg+xml' }))
      src = await new Promise<HTMLImageElement>((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = u })
      setTimeout(() => URL.revokeObjectURL(u), 1000)
    } else return undefined
    const W = Math.min(1400, Math.max(w, 900)), H = Math.round((h / w) * W)
    const o = document.createElement('canvas'); o.width = W; o.height = H
    const g = o.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.drawImage(src, 0, 0, W, H)
    // a blank picture (a 3D view that could not be read) is not kept
    const px = g.getImageData(0, 0, W, H).data; let diff = 0
    for (let i = 0; i < px.length; i += 4 * 997) if (Math.abs(px[i] - px[0]) + Math.abs(px[i + 1] - px[1]) + Math.abs(px[i + 2] - px[2]) > 24) diff++
    if (diff < 3) return undefined
    return await putImage(o.toDataURL('image/jpeg', 0.86))
  } catch { return undefined }
}

export default function AddBS({ item, className = '', label, shot }: { item: () => NewItem | Promise<NewItem>; className?: string; label?: string; shot?: () => Element | null }) {
  const { lang } = useLang(); const t = TX[lang]
  const [done, setDone] = useState(false)
  return <button type="button" className={'addbs ' + className + (done ? ' on' : '')} title={t.title} aria-label={t.title}
    onClick={async e => {
      e.stopPropagation()
      const x = await item()
      const img = shot ? await capture(shot()) : undefined
      await addToBrainstorm({ src: here(), srcLabel: pageName(), ...x, ...(img ? { img } : {}) }, lang)
      setDone(true); setTimeout(() => setDone(false), 2200)
    }}>{done ? t.added : label ?? t.add}</button>
}

/** the floating button for selected text, and the toast; mounted once in the app */
export function BrainstormLayer() {
  const { lang } = useLang(); const t = TX[lang]
  const [sel, setSel] = useState<{ text: string; x: number; y: number } | null>(null)
  const [toast, setToast] = useState<{ title: string; project: string } | null>(null)
  useEffect(() => {
    let tm: ReturnType<typeof setTimeout> | null = null
    const on = () => {
      if (tm) clearTimeout(tm)
      tm = setTimeout(() => {
        const s = getSelection(); const text = s?.toString().trim() ?? ''
        if (!s || s.rangeCount === 0 || text.length < 12) return setSel(null)
        const n = s.anchorNode instanceof Element ? s.anchorNode : s.anchorNode?.parentElement
        if (!n?.closest('main') || n.closest('input,textarea,.bsx,[contenteditable]')) return setSel(null)
        const r = s.getRangeAt(0).getBoundingClientRect()
        setSel({ text: text.slice(0, 4000), x: Math.min(innerWidth - 150, Math.max(150, r.left + r.width / 2)), y: r.bottom + 10 })
      }, 250)
    }
    document.addEventListener('selectionchange', on)
    const added = (e: Event) => { const d = (e as CustomEvent).detail; setToast(d); setTimeout(() => setToast(x => (x === d ? null : x)), 3500) }
    addEventListener(ADDED_EVENT, added)
    return () => { document.removeEventListener('selectionchange', on); removeEventListener(ADDED_EVENT, added) }
  }, [])
  return <>
    {sel && <button type="button" className="bs-float" style={{ left: sel.x, top: Math.min(innerHeight - 60, sel.y) }} onMouseDown={e => e.preventDefault()}
      onClick={async () => {
        const first = sel.text.split(/(?<=[.!?؟])\s|\n/)[0].slice(0, 90)
        const page = pageName(), src = here()
        await addToBrainstorm({ kind: /\/practice/.test(src) ? 'rfq' : /\/ask/.test(src) ? 'ai' : 'lecture', title: first, text: sel.text, src, srcLabel: page }, lang)
        getSelection()?.removeAllRanges(); setSel(null)
      }}>{t.sel}</button>}
    {toast && <div className="bs-toast" role="status">{t.toast(toast.title.slice(0, 50), toast.project)} · <a href="#studio/brainstorm">{t.open}</a></div>}
  </>
}
