// Idea cards: every subject is shown as short cards that read in a logical order (arrows join the ideas
// that follow on from each other). Press a card to open it: the full explanation, its data, the ideas it
// connects to, and "Ask about this", which sends the card's idea to the Ask box as a question.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLang } from '../i18n'
import { askAbout } from '../lib/askBus'
import { useBackLayer } from '../lib/back'
import { onViewBus, showView, viewKey } from '../lib/viewBus'

export type Tx = [string, string]
export type Idea = { id: string; t: Tx; g?: Tx; b?: Tx[]; extra?: ReactNode; q?: Tx; tag?: Tx; icon?: ReactNode; warn?: boolean; v?: string[] }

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
  const fwd = lang === 'ar' ? '←' : '→', back = lang === 'ar' ? '→' : '←'
  return <div className={'ideaflow' + (chain ? ' chain' : '')}>
    <ol className="ideas">
      {ideas.map((x, k) => <li key={x.id} className={'idea' + (x.id === sel ? ' on' : '') + (x.warn ? ' iw' : '')}>
        <button className="idea-c" aria-expanded={x.id === sel} onClick={() => openCard(x.id === sel ? null : x)}>
          <span className="idea-n">{x.icon ?? k + 1}</span>
          <span className="idea-tx"><b>{T(x.t)}</b>{x.g && <small>{T(x.g)}</small>}</span>
          {x.tag && <em className="idea-tag">{T(x.tag)}</em>}
        </button>
        {chain && k < ideas.length - 1 && <span className="idea-arr" aria-hidden="true" />}
      </li>)}
    </ol>
    {c && <div className="idea-d" role="region" aria-label={T(c.t)}>
      <div className="idea-dh"><span className="idea-n">{c.icon ?? i + 1}</span><div><h4>{T(c.t)}</h4>{c.g && <p className="idea-g">{T(c.g)}</p>}</div>
        <button className="ib idea-x" aria-label={lang === 'ar' ? 'إغلاق' : 'Close'} onClick={() => setSel(null)}>×</button></div>
      {c.b?.map((p, k) => <p key={k}>{T(p)}</p>)}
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
