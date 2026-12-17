// Idea cards: every subject is shown as short cards that read in a logical order (arrows join the ideas
// that follow on from each other). Press a card to open it: the full explanation, its data, the ideas it
// connects to, and "Ask about this", which sends the card's idea to the Ask box as a question.
// Inside an open card every idea is its own light box. A long press (or right-click) on any card or box
// shows "Ask about this" for exactly that part.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type React from 'react'
import { useLang } from '../i18n'
import { askAbout } from '../lib/askBus'
import { useBackLayer } from '../lib/back'
import { onViewBus, showView, viewKey } from '../lib/viewBus'

export type Tx = [string, string]
export type Idea = { id: string; t: Tx; g?: Tx; b?: Tx[]; extra?: ReactNode; q?: Tx; tag?: Tx; icon?: ReactNode; warn?: boolean; v?: string[] }

// press and hold (or right-click) for the ask menu; a hold does not also count as a tap
function useHold(onHold: (k: string) => void) {
  const t = useRef<number>(0), at = useRef<[number, number]>([0, 0]), fired = useRef(false)
  const stop = () => window.clearTimeout(t.current)
  return (k: string) => ({
    onPointerDown: (e: React.PointerEvent) => { fired.current = false; at.current = [e.clientX, e.clientY]; stop(); t.current = window.setTimeout(() => { fired.current = true; onHold(k); navigator.vibrate?.(15) }, 480) },
    onPointerMove: (e: React.PointerEvent) => { if (Math.abs(e.clientX - at.current[0]) + Math.abs(e.clientY - at.current[1]) > 10) stop() },
    onPointerUp: stop, onPointerLeave: stop, onPointerCancel: stop,
    onContextMenu: (e: React.MouseEvent) => { e.preventDefault(); stop(); fired.current = true; onHold(k) },
    onClickCapture: (e: React.MouseEvent) => { if (fired.current) { e.preventDefault(); e.stopPropagation(); fired.current = false } },
  })
}

export function IdeaFlow({ ideas, chain = false, ctx, first }: { ideas: Idea[]; chain?: boolean; ctx: Tx; first?: string }) {
  const { lang } = useLang()
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const [sel, setSel] = useState<string | null>(first ?? null)
  const [auto, setAuto] = useState(false) // opened by the 3D window, not by a press: back steps over it
  const autoRef = useRef(auto)
  autoRef.current = auto
  useBackLayer(!!sel && sel !== first && !auto, () => setSel(first ?? null))
  // the 3D window went inside something: open this flow's card for it (the exact detail, else its facility)
  useEffect(() => onViewBus((f, k, src) => {
    if (src !== '3d') return
    const hit = f.length ? ideas.find(x => x.v && viewKey(x.v) === k) ?? ideas.find(x => x.v && viewKey(x.v) === f[0]) : undefined
    if (hit) { setSel(hit.id); setAuto(true) }
    else if (autoRef.current) { setSel(first ?? null); setAuto(false) } // the 3D window left that detail: close what it opened
  }), [ideas, first])
  const openCard = (x: Idea | null) => { setSel(x ? x.id : null); setAuto(false); if (x?.v) showView(x.v, 'card') }
  const i = ideas.findIndex(x => x.id === sel)
  const c = i >= 0 ? ideas[i] : null
  const ask = (x: Idea) => askAbout(x.q ? T(x.q) : lang === 'ar'
    ? `اشرح «${T(x.t)}» في ${T(ctx)}: ما هو، وكيف يعمل، وكيف يرتبط بما حوله، وماذا يعني لمنتجات Ex؟`
    : `Explain "${T(x.t)}" in ${T(ctx)}: what it is, how it works, how it connects to the rest, and what it means for Ex products.`)
  const [pop, setPop] = useState<string | null>(null) // the card or box whose ask menu is showing
  const hold = useHold(setPop)
  useEffect(() => { if (!pop) return; const off = (e: Event) => { if (!(e.target as Element).closest?.('.idea-pop')) setPop(null) }; const tm = window.setTimeout(() => document.addEventListener('pointerdown', off), 0); return () => { window.clearTimeout(tm); document.removeEventListener('pointerdown', off) } }, [pop])
  const askPart = (c: Idea, p: string) => askAbout(lang === 'ar'
    ? `في «${T(c.t)}» (${T(ctx)}): اشرح هذا الجزء بالتفصيل وماذا يعني لمنتجات Ex: «${p}»`
    : `In "${T(c.t)}" (${T(ctx)}), explain this part in detail and what it means for Ex products: "${p}"`)
  // each idea of the text is one box: a paragraph is cut at its sentences, short ones kept with the next
  const pieces = (c: Idea) => (c.b ?? []).flatMap(p => T(p).split(/(?<=[.!?؟])\s+(?=\S)/).reduce<string[]>((a, x) => { if (a.length && a[a.length - 1].length < 70) a[a.length - 1] += ' ' + x; else a.push(x); return a }, []))
  const Pop = ({ go }: { go: () => void }) => <span className="idea-pop" role="menu"><button role="menuitem" className="primary" onClick={e => { e.stopPropagation(); setPop(null); go() }}>{lang === 'ar' ? 'اسأل عن هذا' : 'Ask about this'}</button></span>
  const fwd = lang === 'ar' ? '←' : '→', back = lang === 'ar' ? '→' : '←'
  return <div className={'ideaflow' + (chain ? ' chain' : '')}>
    <ol className="ideas">
      {ideas.map((x, k) => <li key={x.id} className={'idea' + (x.id === sel ? ' on' : '') + (x.warn ? ' iw' : '')}>
        <button className="idea-c" aria-expanded={x.id === sel} {...hold('c:' + x.id)} onClick={() => openCard(x.id === sel ? null : x)}>
          <span className="idea-n">{x.icon ?? k + 1}</span>
          <span className="idea-tx"><b>{T(x.t)}</b>{x.g && <small>{T(x.g)}</small>}</span>
          {x.tag && <em className="idea-tag">{T(x.tag)}</em>}
        </button>
        {pop === 'c:' + x.id && <Pop go={() => ask(x)} />}
        {chain && k < ideas.length - 1 && <span className="idea-arr" aria-hidden="true" />}
      </li>)}
    </ol>
    {c && <div className="idea-d" role="region" aria-label={T(c.t)}>
      <div className="idea-dh"><span className="idea-n">{c.icon ?? i + 1}</span><div><h4>{T(c.t)}</h4>{c.g && <p className="idea-g">{T(c.g)}</p>}</div>
        <button className="ib idea-x" aria-label={lang === 'ar' ? 'إغلاق' : 'Close'} onClick={() => setSel(null)}>×</button></div>
      {c.b && <div className="idea-ps">{pieces(c).map((p, k) => <div key={k} className={'idea-p' + (pop === `p:${c.id}:${k}` ? ' on' : '')} tabIndex={0} {...hold(`p:${c.id}:${k}`)}>
        <p>{p}</p>{pop === `p:${c.id}:${k}` && <Pop go={() => askPart(c, p)} />}</div>)}</div>}
      {c.b && <p className="note idea-hint">{lang === 'ar' ? 'اضغط مطولًا على أي فكرة لتسأل عنها.' : 'Press and hold any idea to ask about it.'}</p>}
      {c.extra}
      <div className="idea-act">
        <button className="primary" onClick={() => ask(c)}>{lang === 'ar' ? 'اسأل عن هذه الفكرة' : 'Ask about this'}</button>
        {c.v && document.querySelector('.ovis') && <button onClick={() => document.querySelector('.ovis')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{lang === 'ar' ? 'شاهده في نافذة الرسم ↑' : 'See it in the 3D window ↑'}</button>}
        {i > 0 && <button onClick={() => openCard(ideas[i - 1])}>{back} {T(ideas[i - 1].t)}</button>}
        {i < ideas.length - 1 && <button onClick={() => openCard(ideas[i + 1])}>{chain ? (lang === 'ar' ? 'يؤدي إلى: ' : 'Leads to: ') : ''}{T(ideas[i + 1].t)} {fwd}</button>}
      </div>
    </div>}
  </div>
}

// A numbered topic of the overview: a heading, one line on why it matters, then its idea cards
export function Topic({ n, t, lead, children, id }: { n: number; t: Tx; lead?: Tx; children: ReactNode; id?: string }) {
  const { lang } = useLang()
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  return <section className="otopic" id={id}>
    <h3 className="otopic-h"><span>{n}</span>{T(t)}</h3>
    {lead && <p className="note otopic-l">{T(lead)}</p>}
    {children}
  </section>
}
