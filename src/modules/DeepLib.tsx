import { useMemo, useState } from 'react'
import { deepFor, SOURCES, type Track } from '../content/deep'
import { saveMap } from '../lib/maps'
import { useLang } from '../i18n'
import DeepFig from './DeepFigs'

const NAME: Record<Track, [string, string]> = {
  og: ['Oil and gas in depth', 'النفط والغاز بعمق'],
  ex: ['Explosion protection in depth', 'الحماية من الانفجار بعمق'],
  tray: ['Cable tray practice in depth', 'ممارسة صواني الكابلات بعمق'],
}
const HUB: Record<Track, string> = { og: 'Oil & Gas Academy', ex: 'Product Engineering Academy', tray: 'Product Engineering Academy' }

// The in-depth library: long chapters, our own diagrams, fact tables and what each topic means for an Ex supplier.
export default function DeepLib({ track }: { track: Track }) {
  const { lang } = useLang()
  const T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const all = useMemo(() => deepFor(track), [track])
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? all.filter(c => [c.t, c.lead, ...c.p].some(x => T(x).toLowerCase().includes(s))) : all
  }, [all, q, lang]) // eslint-disable-line react-hooks/exhaustive-deps
  const [open, setOpen] = useState(all[0].id)
  const [saved, setSaved] = useState(false)
  const c = all.find(x => x.id === open) ?? all[0]
  const i = all.indexOf(c)
  const words = all.reduce((a, x) => a + x.p.reduce((b, p) => b + T(p).split(/\s+/).length, 0), 0)
  const go = (id: string) => { setOpen(id); document.getElementById('deep-read')?.scrollIntoView({ block: 'start', behavior: 'smooth' }) }
  const save = () => {
    saveMap(T(NAME[track]), { id: 'r', t: T(NAME[track]), src: track, kids: all.map(x => ({ id: x.id, t: T(x.t), d: T(x.lead), src: track, kids: x.p.map((p, k) => ({ id: `${x.id}${k}`, t: T(p).split(/[.:،]/)[0].slice(0, 80), d: T(p), src: track })) })) }, HUB[track])
    setSaved(true)
  }
  return <div className="deep">
    <p className="note">{lang === 'ar'
      ? `${all.length} فصول، نحو ${words} كلمة، مكتوبة بأسلوبنا من مراجع الفريق. معلومات تعليمية نموذجية: وثائق المشروع والمعايير الحالية وبيانات الصانع هي المرجع.`
      : `${all.length} chapters, about ${words} words, written in our own words from the team's reference books. Teaching-level facts: project documents, current standards and the manufacturer's data decide.`}</p>
    <div className="deep-grid">
      <nav className="deep-toc" aria-label={T(NAME[track])}>
        <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={lang === 'ar' ? 'ابحث في الفصول…' : 'Search the chapters…'} aria-label={lang === 'ar' ? 'بحث' : 'Search'} />
        <ol>{list.map(x => <li key={x.id}><button className={x.id === c.id ? 'on' : ''} aria-current={x.id === c.id} onClick={() => go(x.id)}>
          <span className="n">{all.indexOf(x) + 1}</span>{T(x.t)}{x.confirm && <span className="cf" title={lang === 'ar' ? 'يحتاج تأكيدًا هندسيًا' : 'To confirm by an engineer'}>!</span>}</button></li>)}
          {!list.length && <li className="note">{lang === 'ar' ? 'لا نتائج.' : 'No match.'}</li>}</ol>
        <button onClick={save}>{saved ? '✓ ' : ''}{lang === 'ar' ? 'احفظ كل الفصول في خرائطي' : 'Save all chapters to My Maps'}</button>
      </nav>
      <article className="deep-ch" id="deep-read">
        <p className="kick">{lang === 'ar' ? `الفصل ${i + 1} من ${all.length}` : `Chapter ${i + 1} of ${all.length}`}</p>
        <h3>{T(c.t)}</h3>
        <p className="deep-lead">{T(c.lead)}</p>
        {c.confirm && <p className="deep-cf">{lang === 'ar'
          ? 'يحتاج تأكيدًا: قواعد السلامة هنا ملخصات تعليمية. يجب أن يتحقق مهندس مؤهل منها مقابل الإصدار الحالي من سلسلة IEC 60079 (أو NEC/CEC ومعايير الصواني ذات الصلة) قبل الاعتماد عليها.'
          : 'To confirm: the safety rules here are teaching summaries. A competent engineer must check them against the current edition of IEC 60079 (or NEC/CEC and the relevant tray standards) before anyone relies on them.'}</p>}
        {c.fig && <DeepFig f={c.fig} />}
        {c.p.map((p, k) => <p key={k}>{T(p)}</p>)}
        {c.facts && <div className="scroll-x"><table className="deep-facts"><thead><tr><th>{T(c.facts.h[0])}</th><th>{T(c.facts.h[1])}</th></tr></thead>
          <tbody>{c.facts.rows.map((r, k) => <tr key={k}><td>{T(r[0])}</td><td>{T(r[1])}</td></tr>)}</tbody></table>
          <p className="note">{lang === 'ar' ? 'قيم نموذجية مقربة للتعليم.' : 'Typical values, rounded, for teaching.'}</p></div>}
        <div className="deep-ex"><b>{lang === 'ar' ? 'ماذا يعني لمورد معدات Ex' : 'What it means for an Ex supplier'}</b><p>{T(c.ex)}</p></div>
        <p className="deep-src">{lang === 'ar' ? 'مكتوب بأسلوبنا استنادًا إلى: ' : 'Written in our own words, drawing on: '}{c.src.map(s => SOURCES[s]).join(' · ')}</p>
        <div className="row">
          {i > 0 && <button onClick={() => go(all[i - 1].id)}>{lang === 'ar' ? '→ السابق' : '← Previous'}</button>}
          {i < all.length - 1 && <button className="primary" onClick={() => go(all[i + 1].id)}>{lang === 'ar' ? 'التالي ←' : 'Next →'}</button>}
        </div>
      </article>
    </div>
  </div>
}
