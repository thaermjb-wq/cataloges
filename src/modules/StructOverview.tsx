// The Overview in the owner's structure: a map of the three parts, then one card per question, always in the same
// order. Each card gives the short answer, the page's live parts for that question (unit buttons, item
// highlights, figures, what the section manager added) and the In depth chapters that answer it in full.
// A long press on an answer offers "Ask about this".
import { useEffect, useState, type ReactNode } from 'react'
import { PART_N, QS, type QK } from '../content/structure'
import type { QAns } from '../content/facStruct'
import type { DeepChapter, Tx } from '../content/deep'
import { TopicMap } from './AnsLesson'
import { useHold } from '../lib/hold'

export default function StructOverview({ title, ans, chapters, lang, onRead, onAsk, extra, idp = 'so' }: {
  title: string; ans: QAns[]; chapters: DeepChapter[]; lang: 'en' | 'ar'; onRead: (id: string) => void; onAsk: (q: string) => void
  extra?: Partial<Record<QK, ReactNode>>; idp?: string
}) {
  const ar = lang === 'ar', T = (x: Tx) => (ar ? x[1] : x[0])
  const [pop, setPop] = useState<string | null>(null)
  const hold = useHold(setPop)
  useEffect(() => {
    if (!pop) return
    const off = (e: Event) => { if (!(e.target as Element).closest?.('.dl-pop')) setPop(null) }
    const tm = window.setTimeout(() => document.addEventListener('pointerdown', off), 0)
    return () => { window.clearTimeout(tm); document.removeEventListener('pointerdown', off) }
  }, [pop])
  const byK = Object.fromEntries(ans.map(a => [a.k, a])) as Record<QK, QAns>
  const chT = (id: string) => chapters.find(c => c.id === id)?.t
  return <div className="so">
    <TopicMap title={title} lang={lang} branches={PART_N.map((n, i) => ({ h: T(n), points: QS.filter(q => q.part === i).map(q => T(q.s)), at: `${idp}-p${i}` }))} />
    {PART_N.map((n, i) => <section key={i} className="so-part">
      <h4 id={`${idp}-p${i}`} className="so-ph"><span>{i + 1}</span>{T(n)}</h4>
      {QS.filter(q => q.part === i).map((q, j) => { const a = byK[q.k], text = a?.text.map(T).filter(Boolean) ?? [], x = extra?.[q.k], key = q.k
        return <div key={q.k} className="so-q">
          <b className="so-qh"><i>{i + 1}.{j + 1}</i>{T(q.q)}</b>
          {text.length > 0 ? <div className={'so-a' + (pop === key ? ' on' : '')} tabIndex={0} {...hold(key)}>{text.map((t, k) => <p key={k}>{t}</p>)}
            {pop === key && <span className="dl-pop" role="menu"><button role="menuitem" className="primary" onClick={() => { setPop(null); onAsk(ar ? `في ${title}: ${T(q.q)} اشرح بالتفصيل: «${text.join(' ')}»` : `In the ${title}: ${T(q.q)} Explain in detail: "${text.join(' ')}"`) }}>{ar ? 'اسأل عن هذا' : 'Ask about this'}</button></span>}
          </div> : !x && <p className="note">{ar ? 'لم يُكتب بعد في مكتبة الأكاديمية.' : 'Not written yet in the academy library.'}</p>}
          {x}
          {(a?.chs.length ?? 0) > 0 && <div className="so-read">{a.chs.map(id => chT(id) && <button key={id} className="linkish" onClick={() => onRead(id)}>{ar ? 'بعمق: ' : 'In depth: '}{T(chT(id)!)} ›</button>)}</div>}
        </div> })}
    </section>)}
  </div>
}
