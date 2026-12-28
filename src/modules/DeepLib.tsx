import { SecFig } from './AnsLesson'
import { illusById } from '../lib/illus'
import { useEffect, useMemo, useRef, useState } from 'react'
import type React from 'react'
import { DEEP, deepFor, SOURCES, type DeepChapter, type Track } from '../content/deep'

const deepIds = (ids: string[]) => ids.map(id => DEEP.find(c => c.id === id)).filter((c): c is (typeof DEEP)[number] => !!c)
import { focusChapters } from '../lib/focusCh'
import { saveMap } from '../lib/maps'
import { useLang } from '../i18n'
import DeepFig from './DeepFigs'
import { hashQuery } from '../lib/nav'
import AddBS from './AddBS'
import PageAI, { AgentInline, AgentOv, AgentRef, AgentTrail, mergeAgent, useAgentPage } from './PageAI'
import { approveBlock } from '../lib/memory'
import { setDeepList } from '../lib/focus'
import { TopicMap, branchColor, type TBranch } from './AnsLesson'

// each chapter's reading outline (content/deep/outline): a heading and key words per paragraph, and the picture that
// shows a paragraph (the chapter's own diagram, or a drawing pointing at the parts the paragraph explains)
type OP = { h: [string, string]; k: [string, string][]; fig?: string; parts?: string[]; look?: [string, string] }
type Outline = { p: OP[]; fig?: { at: number; look: [string, string] } }
const OUTLINE: Record<string, Outline> = Object.assign({}, ...Object.values(import.meta.glob('../content/deep/outline/*.json', { eager: true, import: 'default' })) as Record<string, Outline>[])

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
  const [open, setOpen] = useState(() => { const c = hashQuery().get('ch'); return c && all.some(x => x.id === c) ? c : all[0].id })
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
        <PageAI inline={false} focus={{ key: 'ch:' + c.id, title: T(c.t), sec: track, href: `#${track}/learn?ch=${encodeURIComponent(c.id)}`, kind: 'chapter', text: [T(c.lead), ...c.p.map(x => T(x)), ...(c.facts ? c.facts.rows.map(r => T(r[0]) + ': ' + T(r[1])) : []), T(c.ex)].join('\n') }} />
        <div className="bsx"><AddBS label={lang === 'ar' ? '＋ الفصل إلى العصف الذهني' : '＋ Chapter to Brainstorm'} item={() => ({ kind: 'deep', title: T(c.t), text: [T(c.lead), ...c.p.map(x => T(x)), ...(c.facts ? ['', T(c.facts.h[0]) + ' | ' + T(c.facts.h[1]), ...c.facts.rows.map(r => T(r[0]) + ' | ' + T(r[1]))] : [])].join('\n'), status: c.confirm ? 'assumption' : 'verified' })} /></div>
        <AgentOv k={'ch:' + c.id}><p className="deep-lead">{T(c.lead)}</p></AgentOv>
        {c.confirm && <p className="deep-cf">{lang === 'ar'
          ? 'يحتاج تأكيدًا: قواعد السلامة هنا ملخصات تعليمية. يجب أن يتحقق مهندس مؤهل منها مقابل الإصدار الحالي من سلسلة IEC 60079 (أو NEC/CEC ومعايير الصواني ذات الصلة) قبل الاعتماد عليها.'
          : 'To confirm: the safety rules here are teaching summaries. A competent engineer must check them against the current edition of IEC 60079 (or NEC/CEC and the relevant tray standards) before anyone relies on them.'}</p>}
        {(() => { const ol = OUTLINE[c.id] && OUTLINE[c.id].p.length === c.p.length ? OUTLINE[c.id] : undefined, figAt = c.fig && ol?.fig ? ol.fig.at : -1, aid = 'dc-' + c.id
          return <>
            {c.fig && figAt < 0 && <DeepFig f={c.fig} />}
            {ol && <TopicMap title={T(c.t)} lang={lang} branches={ol.p.map((q, k) => ({ h: T(q.h), points: q.k.map(T), at: `${aid}-${k}`, pic: k === figAt || !!q.fig }))} />}
            {c.p.map((p, k) => <div key={k} id={`${aid}-${k}`} className="deep-par">
              {ol && <h4 className="deep-ph" style={{ color: branchColor(k) }}><span className="dl-num" style={{ background: branchColor(k) }}>{k + 1}</span>{T(ol.p[k].h)}</h4>}
              <p>{T(p)}</p>
              {k === figAt && <figure className="ls-fig"><DeepFig f={c.fig!} /><figcaption>👁 {T(ol!.fig!.look)}</figcaption></figure>}
              {ol?.p[k].fig && illusById(ol.p[k].fig!) && <SecFig s={{ fig: ol.p[k].fig, parts: ol.p[k].parts, look: ol.p[k].look && T(ol.p[k].look!) }} lang={lang} />}
            </div>)}</> })()}
        {c.facts && <div className="scroll-x"><table className="deep-facts"><thead><tr><th>{T(c.facts.h[0])}</th><th>{T(c.facts.h[1])}</th></tr></thead>
          <tbody>{c.facts.rows.map((r, k) => <tr key={k}><td>{T(r[0])}</td><td>{T(r[1])}</td></tr>)}</tbody></table>
          <p className="note">{lang === 'ar' ? 'قيم نموذجية مقربة للتعليم.' : 'Typical values, rounded, for teaching.'}</p></div>}
        <AgentInline k={'ch:' + c.id} />
        <div className="deep-ex"><b>{lang === 'ar' ? 'ماذا يعني لمورد معدات Ex' : 'What it means for an Ex supplier'}</b><p>{T(c.ex)}</p></div>
        <p className="deep-src">{c.cite ? <>{lang === 'ar' ? 'من صفحات الكتالوج: ' : 'From the catalogue pages: '}{c.cite}</> : <>{lang === 'ar' ? 'مكتوب بأسلوبنا استنادًا إلى: ' : 'Written in our own words, drawing on: '}{c.src.map(s => SOURCES[s]).join(' · ')}</>}</p>
        <div className="row">
          {i > 0 && <button onClick={() => go(all[i - 1].id)}>{lang === 'ar' ? '→ السابق' : '← Previous'}</button>}
          {i < all.length - 1 && <button className="primary" onClick={() => go(all[i + 1].id)}>{lang === 'ar' ? 'التالي ←' : 'Next →'}</button>}
        </div>
      </article>
    </div>
  </div>
}

// press and hold (or right-click) a box for "Ask about this"; a hold is not also a tap
function useHold(onHold: (k: string) => void) {
  const t = useRef(0), at = useRef<[number, number]>([0, 0]), t0 = useRef(0)
  const stop = () => { window.clearTimeout(t.current); t.current = 0 }
  return (k: string) => ({
    onPointerDown: (e: React.PointerEvent) => { at.current = [e.clientX, e.clientY]; stop(); t0.current = performance.now(); t.current = window.setTimeout(() => { t.current = 0; onHold(k); navigator.vibrate?.(15) }, 480) },
    onPointerMove: (e: React.PointerEvent) => { if (Math.abs(e.clientX - at.current[0]) + Math.abs(e.clientY - at.current[1]) > 10) stop() },
    // a busy page (a large 3D scene) can delay the timer past the release: a press that lasted long enough still counts
    onPointerUp: () => { const held = t.current && performance.now() - t0.current >= 480; stop(); if (held) onHold(k) },
    onPointerLeave: stop, onPointerCancel: stop,
    onContextMenu: (e: React.MouseEvent) => { e.preventDefault(); stop(); onHold(k) },
  })
}

// In depth for one place only: its chapters as layers (1, 2, 3 …); inside a chapter every idea is a light box,
// and a long press on a box offers "Ask about this" for exactly that idea.
// agentKey: the page whose section agent may have extended these chapters (the same key as its "Ask Claude")
export function DeepLayers({ ids, parts: parts0, place, onAsk, chapters, jump, agentKey, focus, empty }: { focus?: string; empty?: React.ReactNode; ids: string[]; parts?: { n: [string, string]; ids: string[] }[]; place: [string, string]; onAsk: (q: string) => void; chapters?: DeepChapter[]; jump?: { id: string; n: number }; agentKey?: string }) {
  const { lang } = useLang()
  const T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const base = useMemo(() => { const b = chapters ?? deepIds(ids); return focus ? focusChapters(b, focus) : b }, [ids.join(), chapters, focus]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (agentKey && !focus) setDeepList(agentKey, base.map(c => ({ id: c.id, t: T(c.t), s: OUTLINE[c.id]?.p.map(x => T(x.h)) }))) }, [agentKey, base, lang]) // eslint-disable-line react-hooks/exhaustive-deps
  const u = useAgentPage(agentKey)
  const { all, parts } = useMemo(() => mergeAgent(base, focus ? undefined : parts0, u, lang), [base, parts0, u, lang, focus])
  const [open, setOpen] = useState(0)
  const [part, setPart] = useState(0)
  const [pop, setPop] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const hold = useHold(setPop)
  const partOf = (id: string) => parts ? parts.findIndex(p => p.ids.includes(id)) : 0
  const inPart = (id: string) => !parts || q.trim() !== '' || partOf(id) === part
  const goCh = (i: number) => { setOpen(i); setPart(Math.max(0, partOf(all[i].id))); setPop(null) }
  const match = (x: (typeof all)[number]) => { const t = q.trim().toLowerCase(); return !t || [x.t, x.lead, ...x.p].some(y => T(y).toLowerCase().includes(t)) }
  useEffect(() => { setOpen(0); setPart(0); setPop(null) }, [ids.join(), focus]) // eslint-disable-line react-hooks/exhaustive-deps
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!jump) return
    const i = all.findIndex(x => x.id === jump.id)
    if (i >= 0) { goCh(i); top.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }) }
  }, [jump?.n]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!pop) return
    const off = (e: Event) => { if (!(e.target as Element).closest?.('.dl-pop')) setPop(null) }
    const tm = window.setTimeout(() => document.addEventListener('pointerdown', off), 0)
    return () => { window.clearTimeout(tm); document.removeEventListener('pointerdown', off) }
  }, [pop])
  if (!all.length) return <>{empty ?? null}</>
  const c = all[Math.min(open, all.length - 1)]
  // a paragraph is cut at its sentences; a short sentence stays with the next one
  const cut = (s: string) => s.split(/(?<=[.!?؟])\s+(?=\S)/).reduce<string[]>((a, x) => { if (a.length && a[a.length - 1].length < 70) a[a.length - 1] += ' ' + x; else a.push(x); return a }, [])
  type Box = { k: string; text: string; cls?: string; head?: string; items?: string[]; ol?: boolean; held?: { uid: string; id: string }; ref?: { at: number; v: number; target: string; why?: string }; fig?: { fig?: string; parts?: string[]; look?: string }; figNode?: React.ReactNode; anchor?: string; num?: number; after?: number }
  const ol = OUTLINE[c.id] && OUTLINE[c.id].p.length === c.p.length ? OUTLINE[c.id] : undefined
  const aid = 'dl-' + c.id.replace(/[^\w-]/g, '_')
  // the chapter's own diagram sits with the paragraph it explains (from the outline), otherwise above the ideas as before
  const figAt = c.fig && ol?.fig ? ol.fig.at : -1
  const picOf = (i: number): React.ReactNode => {
    if (i === figAt) return <figure className="ls-fig"><DeepFig f={c.fig!} /><figcaption>👁 {T(ol!.fig!.look)}</figcaption></figure>
    const q = ol?.p[i]
    return q?.fig && illusById(q.fig) ? <SecFig s={{ fig: q.fig, parts: q.parts, look: q.look && T(q.look) }} lang={lang} /> : null
  }
  const agentBoxes = (c.add ?? []).flatMap((b): Box[] => {
    const held = b.held ? { uid: b.uid, id: b.id } : undefined, cls = 'dl-ag ag-hl' + (b.kind === 'callout' ? ' dl-ex' : ''), ref = { at: b.at, v: b.v, target: b.target, why: b.why }, after = b.after
    if (b.rows?.length) return b.rows.map((r, i) => ({ k: `a${b.id}-${i}`, text: `${r[0]}: ${r[1]}`, cls: 'dl-fact dl-ag ag-hl', head: i === 0 ? b.h : undefined, held: i === 0 ? held : undefined, ref: i === b.rows!.length - 1 ? ref : undefined }))
    const fig = b.fig && illusById(b.fig) ? { fig: b.fig, parts: b.parts, look: b.look } : undefined
    if (b.items?.length) return [{ k: `a${b.id}`, text: b.text ?? '', head: b.h, items: b.items, ol: b.kind === 'steps', cls, held, ref, fig, after }]
    return [{ k: `a${b.id}`, text: b.text ?? '', head: b.h, cls, held, ref, fig, after }]
  })
  const boxes: Box[] = [
    { k: 'lead', text: T(c.lead), cls: 'dl-lead' },
    // each paragraph: its ideas (the first one under the paragraph's heading from the outline), then the picture that
    // shows it, then what the section manager added to continue it
    ...c.p.flatMap((p, i): Box[] => [
      ...cut(T(p)).map((x, j) => ({ k: `p${i}-${j}`, text: x, ...(j === 0 && ol ? { head: T(ol.p[i].h), anchor: `${aid}-p${i}`, num: i } : {}) })),
      ...(picOf(i) ? [{ k: `fig${i}`, text: '', cls: 'dl-figbox', figNode: picOf(i) }] : []),
      ...agentBoxes.filter(b => ol && b.after === i + 1)]),
    ...(c.facts ? c.facts.rows.map((r, i) => ({ k: `f${i}`, text: `${T(r[0])}: ${T(r[1])}`, cls: 'dl-fact', ...(i === 0 ? { anchor: `${aid}-facts` } : {}) })) : []),
    ...agentBoxes.filter(b => !(ol && b.after && b.after <= c.p.length)),
    ...(T(c.ex) ? [{ k: 'ex', anchor: `${aid}-ex`, text: T(c.ex), cls: 'dl-ex', head: c.exHead ? T(c.exHead) : lang === 'ar' ? 'ماذا يعني لمورد معدات Ex' : 'What it means for an Ex supplier' }] : []),
  ].filter((b: Box) => b.text || b.items?.length || b.figNode)
  const ask = (text: string) => onAsk(lang === 'ar'
    ? `في ${T(place)} («${T(c.t)}»): اشرح هذه الفكرة بالتفصيل وماذا تعني لمنتجات Ex: «${text}»`
    : `In the ${T(place)} ("${T(c.t)}"): explain this idea in detail and what it means for Ex products: "${text}"`)
  return <div className="dl" ref={top}>
    {parts && <div className="dl-parts" role="tablist" aria-label={lang === 'ar' ? 'الأجزاء' : 'Parts'}>
      {parts.map((p, k) => <button key={k} role="tab" aria-selected={k === part} className={k === part ? 'on' : ''} onClick={() => { setPart(k); const i = all.findIndex(x => p.ids[0] === x.id); if (i >= 0) setOpen(i); setPop(null) }}>
        <span>{lang === 'ar' ? `الجزء ${k + 1}` : `Part ${k + 1}`}</span><b>{T(p.n)}</b><small>{p.ids.length} {lang === 'ar' ? 'فصلًا' : 'chapters'}</small></button>)}
    </div>}
    <input className="dl-q" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={lang === 'ar' ? 'ابحث في الفصول…' : 'Search the chapters…'} aria-label={lang === 'ar' ? 'بحث' : 'Search'} />
    <div className="dl-tabs" role="tablist" aria-label={lang === 'ar' ? 'الفصول' : 'Chapters'}>
      {all.map((x, i) => match(x) && inPart(x.id) && <button key={x.id} role="tab" aria-selected={i === open} className={i === open ? 'on' : ''} title={T(x.t)} onClick={() => goCh(i)}><span>{i + 1}</span><em>{T(x.t)}</em></button>)}
    </div>
    <h4 className="dl-h">{T(c.t)}</h4>
    <div className="bsx"><AddBS label={lang === 'ar' ? '＋ الفصل إلى العصف الذهني' : '＋ Chapter to Brainstorm'} item={() => ({ kind: 'deep', title: T(c.t), text: [T(c.lead), ...c.p.map(x => T(x)), ...(c.facts ? ['', T(c.facts.h[0]) + ' | ' + T(c.facts.h[1]), ...c.facts.rows.map(r => T(r[0]) + ' | ' + T(r[1]))] : [])].join('\n'), status: c.confirm ? 'assumption' : 'verified' })} /></div>
    {c.confirm && <p className="deep-cf">{lang === 'ar' ? 'يحتاج تأكيدًا: ملخص تعليمي لقواعد السلامة، يتحقق منه مهندس مؤهل مقابل الإصدار الحالي من IEC 60079 أو NEC/CEC.' : 'To confirm: a teaching summary of safety rules; a competent engineer checks it against the current IEC 60079 or NEC/CEC.'}</p>}
    {c.fig && figAt < 0 && <DeepFig f={c.fig} />}
    {ol && !c.node && <TopicMap title={T(c.t)} lang={lang} branches={[
      ...ol.p.map((q, i): TBranch => ({ h: T(q.h), points: q.k.map(T), at: `${aid}-p${i}`, pic: i === figAt || !!q.fig })),
      ...(c.facts ? [{ h: lang === 'ar' ? 'أهم الحقائق' : 'Key facts', points: c.facts.rows.slice(0, 3).map(r => T(r[0])), at: `${aid}-facts` }] : []),
      ...(T(c.ex) ? [{ h: c.exHead ? T(c.exHead) : lang === 'ar' ? 'ماذا يعني لمورد معدات Ex' : 'What it means for an Ex supplier', points: [], at: `${aid}-ex` }] : []),
    ]} />}
    {c.node && c.nodeFirst && <div className="dl-node">{c.node}</div>}
    <div className="dl-boxes">{boxes.map(b => b.figNode ? <div key={b.k} className="dl-box dl-figbox">{b.figNode}</div> : <div key={b.k} id={b.anchor} className={'dl-box ' + (b.cls ?? '') + (pop === b.k ? ' on' : '')} tabIndex={0} {...hold(b.k)}>
      {b.head && <b className="dl-bh" style={b.num !== undefined ? { color: branchColor(b.num) } : undefined}>{b.num !== undefined && <span className="dl-num" style={{ background: branchColor(b.num) }}>{b.num + 1}</span>}{b.head}</b>}{b.held && <p className="aup-held">⚠ {lang === 'ar' ? 'بيان سلامة أو شهادة: بانتظار موافقتك قبل أن يُعتمد.' : 'Safety or certification statement: waiting for your approval before it counts.'}</p>}
      {b.text && <p>{b.text}</p>}{b.items && (b.ol ? <ol>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ol> : <ul>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ul>)}
      {b.fig && <SecFig s={b.fig} lang={lang} />}
      {b.ref && <AgentRef u={b.ref} />}
      {b.held && <span className="agd-btns"><button className="primary" onClick={() => approveBlock(b.held!.uid, b.held!.id, true)}>{lang === 'ar' ? 'اعتمد' : 'Approve'}</button><button onClick={() => approveBlock(b.held!.uid, b.held!.id, false)}>{lang === 'ar' ? 'احذف' : 'Remove'}</button></span>}
      {pop === b.k && <span className="dl-pop" role="menu"><button role="menuitem" className="primary" onClick={() => { setPop(null); ask(b.text) }}>{lang === 'ar' ? 'اسأل عن هذا' : 'Ask about this'}</button><AddBS item={() => ({ kind: 'deep', title: b.head || T(c.t), text: b.text, status: c.confirm ? 'assumption' : 'verified', srcLabel: T(c.t) })} /></span>}
    </div>)}</div>
    {c.node && !c.nodeFirst && <div className="dl-node">{c.node}</div>}
    {c.more && <div className="dl-node">{c.more}</div>}
    <p className="note dl-hint">{lang === 'ar' ? 'اضغط مطولًا على أي فكرة لتسأل عنها.' : 'Press and hold any idea to ask about it.'}</p>
    <p className="deep-src">{c.srcText ? c.srcText : c.cite ? <>{lang === 'ar' ? 'من صفحات الكتالوج: ' : 'From the catalogue pages: '}{c.cite}</> : <>{lang === 'ar' ? 'مكتوب بأسلوبنا استنادًا إلى: ' : 'Written in our own words, drawing on: '}{c.src.map(s => SOURCES[s]).join(' · ')}</>}</p>
    <div className="row">
      {open > 0 && <button onClick={() => goCh(open - 1)}>{lang === 'ar' ? '→ السابق' : '← Previous'}</button>}
      {open < all.length - 1 && <button className="primary" onClick={() => goCh(open + 1)}>{lang === 'ar' ? 'التالي ←' : 'Next →'}: {T(all[open + 1].t)}</button>}
    </div>
    {u && <AgentTrail u={u} />}
  </div>
}
