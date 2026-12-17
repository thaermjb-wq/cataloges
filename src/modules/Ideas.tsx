// Idea cards: every subject is shown as short cards that read in a logical order (arrows join the ideas
// that follow on from each other). Press a card to open it: the full explanation, its data, the ideas it
// connects to, and "Ask about this", which sends the card's idea to the Ask box as a question.
import { useState, type ReactNode } from 'react'
import { useLang } from '../i18n'
import { askAbout } from '../lib/askBus'
import { useBackLayer } from '../lib/back'

export type Tx = [string, string]
export type Idea = { id: string; t: Tx; g?: Tx; b?: Tx[]; extra?: ReactNode; q?: Tx; tag?: Tx; icon?: ReactNode; warn?: boolean }

export function IdeaFlow({ ideas, chain = false, ctx, first }: { ideas: Idea[]; chain?: boolean; ctx: Tx; first?: string }) {
  const { lang } = useLang()
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const [sel, setSel] = useState<string | null>(first ?? null)
  useBackLayer(!!sel && sel !== first, () => setSel(first ?? null))
  const i = ideas.findIndex(x => x.id === sel)
  const c = i >= 0 ? ideas[i] : null
  const ask = (x: Idea) => askAbout(x.q ? T(x.q) : lang === 'ar'
    ? `اشرح «${T(x.t)}» في ${T(ctx)}: ما هو، وكيف يعمل، وكيف يرتبط بما حوله، وماذا يعني لمنتجات Ex؟`
    : `Explain "${T(x.t)}" in ${T(ctx)}: what it is, how it works, how it connects to the rest, and what it means for Ex products.`)
  const fwd = lang === 'ar' ? '←' : '→', back = lang === 'ar' ? '→' : '←'
  return <div className={'ideaflow' + (chain ? ' chain' : '')}>
    <ol className="ideas">
      {ideas.map((x, k) => <li key={x.id} className={'idea' + (x.id === sel ? ' on' : '') + (x.warn ? ' iw' : '')}>
        <button className="idea-c" aria-expanded={x.id === sel} onClick={() => setSel(x.id === sel ? null : x.id)}>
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
        {i > 0 && <button onClick={() => setSel(ideas[i - 1].id)}>{back} {T(ideas[i - 1].t)}</button>}
        {i < ideas.length - 1 && <button onClick={() => setSel(ideas[i + 1].id)}>{chain ? (lang === 'ar' ? 'يؤدي إلى: ' : 'Leads to: ') : ''}{T(ideas[i + 1].t)} {fwd}</button>}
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
