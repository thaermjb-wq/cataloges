import { useMemo, useState } from 'react'
import { deepFor, deepIds, SOURCES, type Track } from '../content/deep'
import { saveMap } from '../lib/maps'
import { useLang } from '../i18n'
import DeepFig from './DeepFigs'
import { IdeaFlow, type Idea, type Tx } from './Ideas'

const NAME: Record<Track, [string, string]> = {
  og: ['Oil and gas in depth', 'النفط والغاز بعمق'],
  ex: ['Explosion protection in depth', 'الحماية من الانفجار بعمق'],
  tray: ['Cable tray practice in depth', 'ممارسة صواني الكابلات بعمق'],
  prod: ['Ex products in depth', 'منتجات Ex بعمق'],
}
const HUB: Record<Track, string> = { og: 'Oil & Gas Academy', ex: 'Product Engineering Academy', tray: 'Product Engineering Academy', prod: 'Product Engineering Academy' }

// The in-depth library as idea cards: the chapters read as a chain of cards; the open chapter's ideas
// (each paragraph, our own diagram, the fact table, what it means for an Ex supplier) are cards too, and each can be asked about.
// ids: exactly these chapters, in this order (a product group's own chapters, or a track plus shared ones)
export default function DeepLib({ track, ids, plus, name }: { track: Track; ids?: string[]; plus?: string[]; name?: [string, string] }) {
  const { lang } = useLang()
  const T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const all = useMemo(() => (ids ? deepIds(ids) : [...deepFor(track), ...deepIds(plus ?? [])]), [track, ids?.join(), plus?.join()]) // eslint-disable-line react-hooks/exhaustive-deps
  const NM = name ?? NAME[track]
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
    saveMap(T(NM), { id: 'r', t: T(NM), src: track, kids: all.map(x => ({ id: x.id, t: T(x.t), d: T(x.lead), src: track, kids: x.p.map((p, k) => ({ id: `${x.id}${k}`, t: T(p).split(/[.:،]/)[0].slice(0, 80), d: T(p), src: track })) })) }, HUB[track])
    setSaved(true)
  }
  // a paragraph becomes a card: its first clause is the title, its first sentence the gist
  const cardOf = (p: [string, string], k: number): Idea => {
    const head = (x: string) => { const h = x.split(/[.:;،؛]|\s[—–-]\s/)[0].trim(); return h.length > 70 ? h.slice(0, 68).replace(/\s\S*$/, '') + '…' : h }
    const sent = (x: string) => (x.match(/^.*?[.!?؟](\s|$)/)?.[0] ?? x).trim()
    return { id: `${c.id}-${k}`, t: [head(p[0]), head(p[1])], g: [sent(p[0]), sent(p[1])], b: [p] }
  }
  const ideas: Idea[] = [
    ...(c.fig ? [{ id: c.id + '-fig', t: ['The picture', 'الصورة'] as Tx, g: ['Our own diagram of the idea.', 'رسمنا الخاص للفكرة.'] as Tx, extra: <DeepFig f={c.fig} /> }] : []),
    ...c.p.map(cardOf),
    ...(c.facts ? [{ id: c.id + '-facts', t: ['The numbers', 'الأرقام'] as Tx, g: [T(c.facts.h[0]) + ' · ' + T(c.facts.h[1]), T(c.facts.h[0]) + ' · ' + T(c.facts.h[1])] as Tx,
      extra: <div className="scroll-x"><table className="deep-facts"><thead><tr><th>{T(c.facts.h[0])}</th><th>{T(c.facts.h[1])}</th></tr></thead>
        <tbody>{c.facts.rows.map((r, k) => <tr key={k}><td>{T(r[0])}</td><td>{T(r[1])}</td></tr>)}</tbody></table>
        <p className="note">{lang === 'ar' ? 'قيم نموذجية مقربة للتعليم.' : 'Typical values, rounded, for teaching.'}</p></div> }] : []),
    { id: c.id + '-ex', t: ['What it means for an Ex supplier', 'ماذا يعني لمورد معدات Ex'], g: [(c.ex[0].match(/^.*?[.!?](\s|$)/)?.[0] ?? c.ex[0]).trim(), (c.ex[1].match(/^.*?[.!?؟](\s|$)/)?.[0] ?? c.ex[1]).trim()], b: [c.ex], tag: ['Sales', 'البيع'] },
  ]
  return <div className="deep">
    <p className="note">{lang === 'ar'
      ? `${all.length} فصول، نحو ${words} كلمة، مكتوبة بأسلوبنا من مراجع الفريق. اختر فصلًا، ثم اضغط أي فكرة لتقرأها كاملة أو تسأل عنها. معلومات تعليمية: وثائق المشروع والمعايير الحالية وبيانات الصانع هي المرجع.`
      : `${all.length} chapters, about ${words} words, written in our own words from the team's reference books. Pick a chapter, then press any idea to read it in full or ask about it. Teaching-level facts: project documents, current standards and the manufacturer's data decide.`}</p>
    <div className="deep-bar">
      <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={lang === 'ar' ? 'ابحث في الفصول…' : 'Search the chapters…'} aria-label={lang === 'ar' ? 'بحث' : 'Search'} />
      <button onClick={save}>{saved ? '✓ ' : ''}{lang === 'ar' ? 'احفظ كل الفصول في خرائطي' : 'Save all chapters to My Maps'}</button>
    </div>
    <ol className="ideas chain chapters" aria-label={T(NM)}>
      {list.map((x, k) => <li key={x.id} className={'idea' + (x.id === c.id ? ' on' : '') + (x.confirm ? ' iw' : '')}>
        <button className="idea-c" aria-current={x.id === c.id} onClick={() => go(x.id)}>
          <span className="idea-n">{all.indexOf(x) + 1}</span>
          <span className="idea-tx"><b>{T(x.t)}</b><small>{T(x.lead)}</small></span>
          {x.confirm && <em className="idea-tag">{lang === 'ar' ? 'للتأكيد' : 'to confirm'}</em>}
        </button>
        {k < list.length - 1 && <span className="idea-arr" aria-hidden="true" />}
      </li>)}
      {!list.length && <li className="note">{lang === 'ar' ? 'لا نتائج.' : 'No match.'}</li>}
    </ol>
    <article className="deep-ch" id="deep-read">
      <p className="kick">{lang === 'ar' ? `الفصل ${i + 1} من ${all.length}` : `Chapter ${i + 1} of ${all.length}`}</p>
      <h3>{T(c.t)}</h3>
      <p className="deep-lead">{T(c.lead)}</p>
      {c.confirm && <p className="deep-cf">{lang === 'ar'
        ? 'يحتاج تأكيدًا: قواعد السلامة هنا ملخصات تعليمية. يجب أن يتحقق مهندس مؤهل منها مقابل الإصدار الحالي من سلسلة IEC 60079 (أو NEC/CEC ومعايير الصواني ذات الصلة) قبل الاعتماد عليها.'
        : 'To confirm: the safety rules here are teaching summaries. A competent engineer must check them against the current edition of IEC 60079 (or NEC/CEC and the relevant tray standards) before anyone relies on them.'}</p>}
      <IdeaFlow key={c.id} ideas={ideas} chain ctx={c.t} first={ideas[0]?.id} />
      <p className="deep-src">{lang === 'ar' ? 'مكتوب بأسلوبنا استنادًا إلى: ' : 'Written in our own words, drawing on: '}{c.src.map(s => SOURCES[s]).join(' · ')}</p>
      <div className="row">
        {i > 0 && <button onClick={() => go(all[i - 1].id)}>{lang === 'ar' ? '→ الفصل السابق' : '← Previous chapter'}</button>}
        {i < all.length - 1 && <button className="primary" onClick={() => go(all[i + 1].id)}>{lang === 'ar' ? 'الفصل التالي ←' : 'Next chapter →'}</button>}
      </div>
    </article>
  </div>
}
