// The Overview as one explanation for a beginner, told in the owner's logical sequence: what it is and why it
// exists, where it is found, how it evolved, what it consists of and how it works; then its facilities and
// where everything sits; then the electrical products it needs and the opportunity. The sequence follows the
// owner's questions, but the page reads as an explanation with headings and pictures, never as questions.
// Each section shows the page's own live parts and drawings, or the drawing of the In depth chapter it
// summarises; a long press on a paragraph offers "Ask about this".
import { useEffect, useState, type ReactNode } from 'react'
import { PART_N, QS, type QK } from '../content/structure'
import type { QAns } from '../content/facStruct'
import type { DeepChapter, Tx } from '../content/deep'
import { SecFig, TopicMap } from './AnsLesson'
import { useHold } from '../lib/hold'
import { OUTLINE } from '../lib/outline'
import { illusById } from '../lib/illus'
import DeepFig from './DeepFigs'

// section titles: plain topic headings, in the sequence of the structure
export const TOPIC: Record<QK, Tx> = {
  why: ['Purpose', 'الغرض'], found: ['Locations', 'أماكن الوجود'], hist: ['History', 'التاريخ'], parts: ['Components', 'المكونات'], works: ['Operation', 'التشغيل'],
  interact: ['Interfaces', 'الواجهات'], links: ['Connections', 'الترابط'], units: ['Units by area', 'الوحدات حسب المنطقة'], inout: ['Indoor and outdoor', 'داخلي وخارجي'],
  where: ['Layout', 'التخطيط'], serves: ['Services to others', 'الخدمات للغير'], prods: ['Products', 'المنتجات'], whyprod: ['Functions', 'الوظائف'],
  install: ['Installation', 'التركيب'], zones: ['Hazardous areas', 'المناطق الخطرة'], specs: ['Selection', 'الاختيار'], newtech: ['New technology', 'التقنيات الجديدة'],
  size: ['Opportunity', 'الفرصة'],
}
const PART_C = ['#e8590c', '#2f7fd8', '#2e9e5b']

export default function StructOverview({ title, ans, chapters, lang, onRead, onAsk, extra, adds, topics, idp = 'so' }: {
  title: string; ans: QAns[]; chapters: DeepChapter[]; lang: 'en' | 'ar'; onRead: (id: string) => void; onAsk: (q: string) => void
  extra?: Partial<Record<QK, ReactNode>>; adds?: (k: QK) => ReactNode; topics?: Partial<Record<QK, Tx>>; idp?: string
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
  const TT = (k: QK) => T(topics?.[k] ?? TOPIC[k])
  const byK = Object.fromEntries(ans.map(a => [a.k, a])) as Record<QK, QAns>
  const has = (k: QK) => (byK[k]?.text.some(x => T(x)) ?? false) || !!extra?.[k] || !!byK[k]?.figs?.length
  // the picture of the chapter a section summarises: its first illustrated paragraph
  const picOf = (k: QK): ReactNode => {
    for (const id of byK[k]?.chs ?? []) {
      const q = OUTLINE[id]?.p.find(x => x.fig && illusById(x.fig))
      if (q) return <SecFig s={{ fig: q.fig, parts: q.parts, look: q.look && T(q.look) }} lang={lang} />
    }
    return null
  }
  const parts = PART_N.map((n, i) => ({ n, ks: QS.filter(q => q.part === i && has(q.k)).map(q => q.k) })).filter(p => p.ks.length)
  return <div className="so">
    <TopicMap title={title} lang={lang} branches={parts.map((p, i) => ({ h: T(p.n), points: p.ks.map(k => TT(k)), at: `${idp}-p${i}` }))} />
    {parts.map((p, i) => <section key={i} className="ls-sec so-part" style={{ ['--c' as string]: PART_C[PART_N.indexOf(p.n)] }}>
      <h3 id={`${idp}-p${i}`} className="so-ph">{T(p.n)}</h3>
      {p.ks.map(k => { const a = byK[k], text = a?.text.map(T).filter(Boolean) ?? [], own = extra?.[k], pic = own ? null : picOf(k)
        return <div key={k} className="so-t">
          {text.length > 0 && <div className={'so-a' + (pop === k ? ' on' : '')} tabIndex={0} {...hold(k)}><p>{text.join(' ')}</p>
            {pop === k && <span className="dl-pop" role="menu"><button role="menuitem" className="primary" onClick={() => { setPop(null); onAsk(ar ? `في ${title} (${TT(k)}): اشرح بالتفصيل «${text.join(' ')}»` : `In the ${title} (${TT(k).toLowerCase()}): explain in detail "${text.join(' ')}"`) }}>{ar ? 'اسأل عن هذا' : 'Ask about this'}</button></span>}
          </div>}
          {own}{pic}{a?.figs?.map(g => <figure key={g.f} className="ls-fig"><DeepFig f={g.f} /><figcaption>👁 {T(g.look)}</figcaption></figure>)}{adds?.(k)}
        </div> })}
      {(() => { const first = p.ks.flatMap(k => byK[k]?.chs ?? []).find(id => chapters.some(c => c.id === id))
        return first && <button className="linkish so-more" onClick={() => onRead(first)}>{ar ? `اقرأ «${T(p.n)}» في «بعمق» ›` : `Read ${T(p.n).toLowerCase()} in In depth ›`}</button> })()}
    </section>)}
  </div>
}
