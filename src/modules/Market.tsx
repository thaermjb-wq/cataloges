// Section 4, Market Intelligence: three steps like the other sections — Map (three layers: the region, a country,
// a sector with its projects), Ask (discuss with Claude, then "Update the Manager" with your evidence) and RADAR
// (activate the hunt, follow it, read each hunt's 17-point evaluation, the register, HAZEL's lessons and the
// source directory). Every pin comes from the register: nothing is drawn that RADAR or the user did not supply.
import { lazy, Suspense, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { useLang } from '../i18n'
import { useMemory, type Experience } from '../lib/memory'
import { openChat, useReportFocus, type Focus } from '../lib/focus'
import { hashQuery, syncQuery } from '../lib/nav'
import { getCapability, type SampleFn } from '../lib/teacher'
import { runQueue } from '../lib/claude'
import { COUNTRIES } from '../content/geo'
import { DIRECTORY, CROSS_FEED, SEQUENCE, type DirEntry } from '../content/radarSources'
import type { MProject, Stream, Hunt } from '../lib/marketTypes'
import {
  AFRICA, DUE_DAYS, EVAL_Q, ME_REST, PRIORITY, RISK_N, SANCTIONED, STATUS_N, STREAM_N, TIMING_N, TYPE_N, activateRadar, retrySkipped, addInternal, archiveProject, briefOf, cancelQueued, cname, deleteProject,
  forgetHunt, forgetLesson, huntDue, huntable, lastHunt, onRadar, projectText, radarRunning, runRadar, marketMap, stopRadar, STAGES, wakeLock,
} from '../lib/market'
import GeoMap, { DropIcon, STREAM_C, glyph, type BBox } from './GeoMap'
import AddBS from './AddBS'
import { saveMsg } from '../lib/save'

const Chat = lazy(() => import('./ClaudeChat').then(m => ({ default: m.Chat })))
type L = [string, string]
const STREAMS = Object.keys(STREAM_N) as Stream[]
const ME_VIEW: BBox = [24, 11, 63.5, 40.5]
const AF_VIEW: BBox = [-20, -36, 56, 38]
const fmt = (t: number, ar: boolean) => (t ? new Date(t).toLocaleDateString(ar ? 'ar' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—')
const RISK_FILL: Record<string, string> = { low: 'var(--mi-low)', medium: 'var(--mi-med)', high: 'var(--mi-high)', severe: 'var(--mi-sev)' }
const tierCls = (t: number) => 'mi-tier t' + t
const tierN = (t: number, ar: boolean) => (t === 0 ? (ar ? 'دليلك' : 'your evidence') : `T${t}`)

function useQ() {
  const read = () => { const q = hashQuery(); return { c: q.get('c') ?? '', s: (q.get('s') ?? '') as Stream | '', p: q.get('p') ?? '', r: q.get('r') === 'af' ? 'af' : 'me' } }
  const [q, setQ] = useState(read)
  useEffect(() => { const f = () => setQ(read()); addEventListener('hashchange', f); addEventListener('popstate', f); return () => { removeEventListener('hashchange', f); removeEventListener('popstate', f) } }, [])
  const go = (n: Partial<typeof q>) => { const m = { ...q, ...n }; setQ(m); syncQuery({ c: m.c || null, s: m.s || null, p: m.p || null, r: m.r === 'af' ? 'af' : null }) }
  return [q, go] as const
}
const useRadar = () => useSyncExternalStore(onRadar, radarRunning)
const useSample = () => {
  const [s, setS] = useState<SampleFn | null | undefined>(undefined)
  const [web, setWeb] = useState(false)
  useEffect(() => { getCapability<SampleFn>('sample').then(x => { setS(() => x); x?.limits().then(l => setWeb(!!l?.webSearch)).catch(() => {}) }) }, [])
  return [s, web] as const
}

/* ======================= Step 1: the map in three layers ======================= */
export function MarketMap() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const T = (x: L | readonly [string, string]) => x[ar ? 1 : 0]
  const mem = useMemory()
  const [q, go] = useQ()
  const all = mem.mp.filter(p => !p.archived)
  const cc = q.c && COUNTRIES[q.c] ? q.c : ''
  const sel = q.p ? mem.mp.find(p => p.id === q.p) : undefined
  const [types, setTypes] = useState<string[]>([])
  const [hotOnly, setHotOnly] = useState(false)
  const keep = (p: MProject) => (!hotOnly || p.lead === 'hot') && (!types.length || types.some(t => t === 'green' ? p.field === 'green' : t === 'brown' ? p.field === 'brown' : t === 'mro' ? glyph(p) === 'M' : t === 'tender' ? glyph(p) === 'T' : t === 'awarded' ? p.types.includes('awarded') : false))
  const shown = all.filter(p => (!cc || p.country === cc) && (!q.s || p.stream === q.s) && keep(p))
  const region = q.r === 'af' ? 'af' : 'me'
  const view: BBox = useMemo(() => {
    if (!cc) return region === 'af' ? AF_VIEW : ME_VIEW
    const b = COUNTRIES[cc].bb, w = b[2] - b[0], h = b[3] - b[1], m = Math.max(w, h) * 0.12 + 0.6
    return [b[0] - m, b[1] - m, b[2] + m, b[3] + m]
  }, [cc, region])
  const badges = useMemo(() => { const o: Record<string, { n: number; hot: number }> = {}; for (const p of all) { const b = (o[p.country] ??= { n: 0, hot: 0 }); b.n++; if (p.lead === 'hot') b.hot++ } return o }, [all])
  const scope = region === 'af' ? AFRICA : [...PRIORITY, ...ME_REST, ...SANCTIONED]
  const fill = (c: string) => { if (SANCTIONED.includes(c)) return 'var(--mi-sanc)'; const b = briefOf(c); return b ? RISK_FILL[b.risk] : undefined }
  const focus: Focus = sel ? { key: 'mk:p:' + sel.id, title: sel.name, sec: 'mi', href: `#mi/learn?c=${sel.country}&p=${sel.id}`, kind: 'project', text: projectText(sel, false) }
    : cc ? { key: 'mk:' + cc, title: `${cname(cc, ar)}${q.s ? ' · ' + T(STREAM_N[q.s]) : ''}`, sec: 'mi', href: `#mi/learn?c=${cc}${q.s ? '&s=' + q.s : ''}`, kind: 'country', text: shown.slice(0, 30).map(p => projectText(p, false)).join('\n\n').slice(0, 12000) }
      : { key: 'mk:all', title: ar ? 'خريطة السوق الإقليمية' : 'Regional market map', sec: 'mi', href: '#mi/learn', kind: 'region', text: all.slice(0, 40).map(p => `${p.name} (${p.country}, ${p.stream}, ${p.status}, ${p.lead})`).join('\n') }
  useReportFocus(focus)
  const layer = sel ? 3 : cc && q.s ? 3 : cc ? 2 : 1
  const crumbs = <nav className="crumbs mi-crumbs" aria-label="breadcrumb">
    <button className={layer === 1 ? 'on' : ''} onClick={() => go({ c: '', s: '', p: '' })}>{region === 'af' ? (ar ? 'أفريقيا' : 'Africa') : ar ? 'الشرق الأوسط' : 'Middle East'}</button>
    {cc && <><span>›</span><button className={layer === 2 ? 'on' : ''} onClick={() => go({ s: '', p: '' })}>{cname(cc, ar)}</button></>}
    {cc && q.s && <><span>›</span><button className={layer === 3 && !sel ? 'on' : ''} onClick={() => go({ p: '' })}>{T(STREAM_N[q.s])}</button></>}
    {sel && <><span>›</span><button className="on">{sel.name.slice(0, 40)}</button></>}
  </nav>
  const pinList = (cc ? shown : all.filter(keep).filter(p => scope.includes(p.country))).map(p => ({ p, on: p.id === sel?.id }))
  return <div className="mi">
    <div className="mi-win">
      {crumbs}
      <GeoMap key={cc + region} view={view} ar={ar} caption={ar ? 'خريطة السوق' : 'Market map'} focus={cc || undefined}
        countries={cc ? [cc] : scope} fill={fill} cities={cc || undefined} labels={cc ? undefined : scope.filter(c => !badges[c] && (PRIORITY.includes(c) || region === 'me'))}
        onCountry={c => { if (c !== cc) go({ c, s: '', p: '' }) }} badges={cc ? undefined : badges}
        pins={pinList} onPin={p => go({ c: p.country, s: p.stream, p: p.id })} />
      <div className="vtools mi-tools">
        {!cc && <><button className={region === 'me' ? 'on' : ''} onClick={() => go({ r: 'me' })}>{ar ? 'الشرق الأوسط' : 'Middle East'}</button><button className={region === 'af' ? 'on' : ''} onClick={() => go({ r: 'af' })}>{ar ? 'أفريقيا' : 'Africa'}</button><i className="mi-sep" /></>}
        {cc && <><button className={!q.s ? 'on' : ''} onClick={() => go({ s: '', p: '' })}>{ar ? 'كل القطاعات' : 'All streams'}</button>
          {STREAMS.map(s => <button key={s} className={q.s === s ? 'on' : ''} onClick={() => go({ s, p: '' })}><i className="mi-sw" style={{ background: STREAM_C[s] }} />{T(STREAM_N[s])}</button>)}<i className="mi-sep" /></>}
        {(['green', 'brown', 'mro', 'tender', 'awarded'] as const).map(t => <button key={t} className={types.includes(t) ? 'on' : ''} onClick={() => setTypes(types.includes(t) ? types.filter(x => x !== t) : [...types, t])}>{T(FILT[t])}</button>)}
        <button className={hotOnly ? 'on' : ''} onClick={() => setHotOnly(!hotOnly)}><DropIcon hot px={12} /> {ar ? 'الساخنة فقط' : 'Hot only'}</button>
      </div>
      <Legend ar={ar} />
    </div>
    {!all.length && <Empty ar={ar} />}
    {layer === 1 && <Region ar={ar} region={region} go={go} />}
    {layer === 2 && <Country ar={ar} cc={cc} ps={shown} go={go} />}
    {layer === 3 && !sel && <Sector ar={ar} cc={cc} s={q.s as Stream} ps={shown} go={go} />}
    {sel && <ProjectCard p={sel} ar={ar} go={go} />}
  </div>
}
const FILT: Record<string, L> = { green: ['Greenfield', 'جديد'], brown: ['Brownfield', 'قائم'], mro: ['MRO', 'صيانة'], tender: ['Tender / inquiry', 'مناقصة / استفسار'], awarded: ['Awarded', 'مُرسى'] }

function Legend({ ar }: { ar: boolean }) {
  return <details className="mi-legend"><summary>{ar ? 'مفتاح الخريطة' : 'Map key'}</summary>
    <div className="mi-leg">
      <span><DropIcon hot px={16} /> {ar ? 'فرصة ساخنة: دليل قوي (مصدر رسمي، أو مصدران متخصصان مستقلان)' : 'Hot lead: strong evidence (an official source, or two independent specialist sources)'}</span>
      <span><DropIcon hot={false} px={16} /> {ar ? 'فرصة عادية: الدليل غير كافٍ بعد' : 'Normal lead: not enough evidence yet'}</span>
      <span><b>G</b> {ar ? 'مشروع جديد' : 'greenfield'} · <b>B</b> {ar ? 'توسعة قائمة' : 'brownfield'} · <b>M</b> {ar ? 'صيانة / توقف / أصل عامل' : 'MRO, turnaround, operating asset'} · <b>T</b> {ar ? 'مناقصة أو تأهيل أو استفسار' : 'tender, prequalification, inquiry'}</span>
      <span>{STREAMS.map(s => <i key={s} className="mi-key"><i className="mi-sw" style={{ background: STREAM_C[s] }} />{STREAM_N[s][ar ? 1 : 0]}</i>)} {ar ? '(لون إطار القطرة)' : '(the drop\'s rim)'}</span>
      <span><i className="mi-line" /> {ar ? 'خط أنابيب أو خط نقل' : 'pipeline or line'} · <i className="mi-line dash" /> {ar ? 'مشاريع مترابطة' : 'connected projects'}</span>
      <span><i className="mi-sw" style={{ background: 'var(--mi-low)' }} /><i className="mi-sw" style={{ background: 'var(--mi-med)' }} /><i className="mi-sw" style={{ background: 'var(--mi-high)' }} /><i className="mi-sw" style={{ background: 'var(--mi-sev)' }} /> {ar ? 'المخاطر الجيوسياسية من آخر موجز للدولة' : 'geopolitical risk from the latest country brief'} · <i className="mi-sw" style={{ background: 'var(--mi-sanc)' }} /> {ar ? 'عقوبات شاملة: لا يُبحث فيها' : 'comprehensive sanctions: not hunted'}</span>
    </div>
  </details>
}
function Empty({ ar }: { ar: boolean }) {
  const mem = useMemory()
  if (mem.mode === 'loading') return <p className="note mi-empty">{ar ? 'يجري تحميل سجلك المحفوظ…' : 'Loading your saved register…'}</p>
  if (mem.err) return <p className="note mi-empty">{ar ? 'تعذّرت قراءة السجل المحفوظ الآن، وهو ليس فارغًا بالضرورة' : 'The saved register could not be read just now; it is not necessarily empty'} ({mem.err}). <button className="ghost agd-small" onClick={() => location.reload()}>{ar ? 'أعد التحميل' : 'Reload'}</button></p>
  if (mem.mode === 'local' && (globalThis as { claude?: unknown }).claude === undefined && window.self !== window.top) return <p className="note mi-empty">{ar ? 'يجري الاتصال بسجلك المحفوظ في Claude…' : 'Connecting to your saved register in Claude…'}</p>
  return <p className="note mi-empty">{ar ? 'السجل فارغ: لا توجد مشاريع على الخريطة بعد. لا تُدرج أي بيانات مفترضة؛ تظهر الدبابيس فقط بعد أن يبحث RADAR في الويب أو تضيف أدلتك من «اسأل».' : 'The register is empty: no projects on the map yet. Nothing is pre-filled; pins appear only after RADAR hunts the web or you add your evidence from Ask.'} <a href="#mi/practice">{ar ? 'فعّل RADAR' : 'Activate RADAR'} →</a></p>
}
const H = ({ n, children }: { n: number; children: React.ReactNode }) => <h3 className="fx-step"><span>{n}</span>{children}</h3>
const count = (ps: MProject[], f: (p: MProject) => boolean) => ps.filter(f).length
function Stats({ ps, ar }: { ps: MProject[]; ar: boolean }) {
  return <div className="mi-stats">
    <div><b>{ps.length}</b><small>{ar ? 'مشاريع وفرص' : 'projects & leads'}</small></div>
    <div><b className="hot">{count(ps, p => p.lead === 'hot')}</b><small>{ar ? 'ساخنة' : 'hot'}</small></div>
    <div><b>{count(ps, p => p.field === 'green')}</b><small>{ar ? 'جديدة' : 'greenfield'}</small></div>
    <div><b>{count(ps, p => p.field === 'brown')}</b><small>{ar ? 'قائمة' : 'brownfield'}</small></div>
    <div><b>{count(ps, p => p.types.includes('awarded'))}</b><small>{ar ? 'مُرساة' : 'awarded'}</small></div>
    <div><b>{count(ps, p => p.timing === 'immediate')}</b><small>{ar ? 'إجراء فوري' : 'act now'}</small></div>
  </div>
}
function AskBtn({ f, ar, label }: { f: Focus; ar: boolean; label: string }) {
  return <div className="mi-ask"><button className="primary" onClick={() => openChat(f)}>✦ {label}</button>
    <p className="note">{ar ? 'ناقش Claude وقدّم أدلتك (اجتماع، مقابلة عميل، من ينفّذ المشروع، معلومة خاطئة)، ثم اضغط «حدّث المدير» ليعدّل السجل.' : 'Discuss with Claude and give your evidence (a meeting, a customer interview, who handles a project, something wrong), then press "Update the Manager" to amend the register.'}</p></div>
}
function Actions({ ps, ar, go }: { ps: MProject[]; ar: boolean; go: (n: { c?: string; s?: Stream | ''; p?: string }) => void }) {
  const order = { immediate: 0, medium: 1, watch: 2 }
  const xs = [...ps].filter(p => p.action).sort((a, b) => order[a.timing] - order[b.timing] || Number(b.lead === 'hot') - Number(a.lead === 'hot')).slice(0, 12)
  if (!xs.length) return <p className="note">{ar ? 'لا إجراءات بعد.' : 'No actions yet.'}</p>
  return <ol className="mi-acts">{xs.map(p => <li key={p.id}><button className="linkbtn" onClick={() => go({ c: p.country, s: p.stream, p: p.id })}><DropIcon hot={p.lead === 'hot'} letter={glyph(p)} px={14} /> <b>{p.name}</b></button> <span className={'mi-tim ' + p.timing}>{TIMING_N[p.timing][ar ? 1 : 0]}</span><p>{p.action}</p>{p.contacts.length > 0 && <small>{ar ? 'اتصل أولًا بـ' : 'Contact first'}: {p.contacts.join(' · ')}</small>}{p.route && <small> · {ar ? 'المسار' : 'Route'}: {p.route}</small>}</li>)}</ol>
}

/* ----- layer 1: the region ----- */
function Region({ ar, region, go }: { ar: boolean; region: 'me' | 'af'; go: (n: { c?: string }) => void }) {
  const mem = useMemory()
  const list = region === 'af' ? AFRICA : [...PRIORITY, ...ME_REST]
  const ps = mem.mp.filter(p => !p.archived && list.includes(p.country))
  const recent = mem.mp.flatMap(p => p.history.filter(h => h.at > Date.now() - 7 * 86400000).map(h => ({ p, h }))).sort((a, b) => b.h.at - a.h.at).slice(0, 8)
  return <>
    <H n={1}>{ar ? 'نظرة عامة على المنطقة' : 'Regional overview'}</H>
    <Stats ps={ps} ar={ar} />
    <div className="mi-ctab scroll-x"><table className="md-t"><thead><tr><th>{ar ? 'الدولة' : 'Country'}</th>{(['up', 'mid', 'down', 'marine', 'power'] as Stream[]).map(s => <th key={s}>{STREAM_N[s][ar ? 1 : 0]}</th>)}<th>{ar ? 'ساخنة' : 'Hot'}</th><th>{ar ? 'آخر بحث' : 'Last hunt'}</th></tr></thead>
      <tbody>{list.filter(c => region === 'me' || mem.mp.some(p => p.country === c) || AFRICA.indexOf(c) < 16).map(c => { const cp = ps.filter(p => p.country === c); const h = lastHunt(c); return <tr key={c} className={PRIORITY.includes(c) ? 'pri' : ''}>
        <td><button className="linkbtn" onClick={() => go({ c })}>{cname(c, ar)}</button>{PRIORITY.includes(c) && <small> · {ar ? 'أولوية' : 'priority'} {PRIORITY.indexOf(c) + 1}</small>}</td>
        {(['up', 'mid', 'down', 'marine', 'power'] as Stream[]).map(s => <td key={s}>{count(cp, p => p.stream === s) || ''}</td>)}
        <td>{count(cp, p => p.lead === 'hot') || ''}</td><td>{h ? fmt(h.doneAt ?? 0, ar) : <small>{ar ? 'لم يُبحث' : 'not hunted'}</small>}{huntable(c) && huntDue(c) && h && <small className="mi-due"> · {ar ? 'مستحق' : 'due'}</small>}</td></tr> })}</tbody></table></div>
    {recent.length > 0 && <><h4>{ar ? 'تغييرات آخر 7 أيام' : 'Changes in the last 7 days'}</h4><ul className="mi-hist">{recent.map(({ p, h }, i) => <li key={i}><small>{fmt(h.at, ar)} · {h.by === 'radar' ? 'RADAR' : h.by === 'user' ? (ar ? 'أنت' : 'you') : 'HAZEL'}</small> <b>{p.name}</b> — {h.what}</li>)}</ul></>}
    <H n={2}>{ar ? 'اسأل عن المنطقة' : 'Ask about the region'}</H>
    <AskBtn ar={ar} label={ar ? 'اسأل Claude عن السوق الإقليمي' : 'Ask Claude about the regional market'} f={{ key: 'mk:all', title: ar ? 'خريطة السوق الإقليمية' : 'Regional market map', sec: 'mi', href: '#mi/learn', kind: 'region' }} />
    <H n={3}>{ar ? 'السوق: ماذا نفعل أولًا' : 'Market: what to do first'}</H>
    <Actions ps={ps} ar={ar} go={go} />
    <MapButtons ar={ar} />
  </>
}
function MapButtons({ ar, cc }: { ar: boolean; cc?: string }) {
  const mem = useMemory()
  const n = mem.mp.filter(p => !p.archived && (!cc || p.country === cc)).length
  const title = `${cc ? cname(cc, ar) : ar ? 'المنطقة' : 'Region'} · ${ar ? 'استخبارات السوق' : 'Market Intelligence'}`
  return <div className="agd-btns mi-btns">
    {n > 0 && <AddBS label={ar ? '＋ الخريطة إلى العصف الذهني' : '＋ Map to Brainstorm'} item={() => { const m = marketMap(ar, cc); return { kind: 'map', title, text: `${m.d ?? ''}`, map: m, src: cc ? `#mi/learn?c=${cc}` : '#mi/learn', srcLabel: ar ? 'استخبارات السوق' : 'Market Intelligence' } }} />}
    {n > 0 && <AddBS label={ar ? '＋ الملخص إلى العصف الذهني' : '＋ Summary to Brainstorm'} item={() => ({ kind: 'text', title, text: mem.mp.filter(p => !p.archived && (!cc || p.country === cc)).slice(0, 25).map(p => `• ${p.name} — ${STATUS_N[p.status][ar ? 1 : 0]}; EPC: ${p.epc}; ${p.value.text}${p.action ? '. APEX: ' + p.action : ''}`).join('\n') })} />}
    <ExcelBtn ar={ar} cc={cc} />
    <small className="note">{ar ? <>هذه الخريطة محفوظة تلقائيًا في <a href="#studio/maps?m=mi">خرائطي ← استخبارات السوق</a> وتتحدث بعد كل مرحلة بحث؛ ومن هناك تضيف أي نقطة أو فرع إلى العصف الذهني. الملاحظات الداخلية من اجتماعاتك لا تُصدَّر أبدًا.</> : <>This map is kept automatically in <a href="#studio/maps?m=mi">My Maps → Market Intelligence</a> and updates after every hunt stage; from there you can add any point or branch to Brainstorm. Your internal meeting notes are never exported.</>}</small>
  </div>
}
// the register and everything RADAR and the Manager updated, as an Excel workbook
function ExcelBtn({ ar, cc, hunt, label }: { ar: boolean; cc?: string; hunt?: string; label?: string }) {
  const mem = useMemory()
  const [st, setSt] = useState('')
  const [notes, setNotes] = useState(false)
  if (!mem.mp.length && !mem.mh.some(h => h.status === 'done')) return null
  return <span className="mi-xl">
    <button disabled={st === '…'} onClick={async () => { setSt('…'); const { saveMarketXlsx } = await import('../lib/marketXlsx'); const r = await saveMarketXlsx(ar, { cc, hunt, internal: notes }); setSt(r.ok ? (ar ? '✓ جاهز' : '✓ Ready') : saveMsg(r.code, ar)); setTimeout(() => setSt(''), 5000) }}>⬇ {label ?? (ar ? 'صدّر إلى Excel' : 'Export to Excel')}</button>
    {!hunt && <label className="mi-xl-n"><input type="checkbox" checked={notes} onChange={e => setNotes(e.target.checked)} /> {ar ? 'مع ملاحظاتي الداخلية (سرية)' : 'with my internal notes (confidential)'}</label>}
    {st && st !== '…' && <small> {st}</small>}
  </span>
}

/* ----- layer 2: a country ----- */
function Country({ ar, cc, ps, go }: { ar: boolean; cc: string; ps: MProject[]; go: (n: { c?: string; s?: Stream | ''; p?: string }) => void }) {
  const b = briefOf(cc)
  const h = lastHunt(cc)
  const run = useRadar()
  const [sample] = useSample()
  const mem = useMemory()
  const queued = mem.mh.some(x => x.country === cc && (x.status === 'queued' || x.status === 'working'))
  return <>
    <H n={1}>{ar ? `نظرة عامة: ${cname(cc, ar)}` : `Overview: ${cname(cc, ar)}`}</H>
    <Stats ps={ps} ar={ar} />
    <div className="mi-streams">{STREAMS.map(s => { const sp = ps.filter(p => p.stream === s); return <button key={s} className="dcard mi-scard" onClick={() => go({ s, p: '' })} style={{ borderTopColor: STREAM_C[s] }}>
      <b>{STREAM_N[s][ar ? 1 : 0]}</b><span>{sp.length} · {count(sp, p => p.lead === 'hot')} {ar ? 'ساخنة' : 'hot'}</span><small>{sp.slice(0, 3).map(p => p.name).join(' · ') || (ar ? 'لا شيء بعد' : 'nothing yet')}</small></button> })}</div>
    {b ? <div className="mi-brief">
      <p><b>{ar ? 'الوضع الجيوسياسي' : 'Geopolitics'}</b> <span className={'mi-risk ' + b.risk}>{RISK_N[b.risk][ar ? 1 : 0]}</span> {b.geo}{b.riskWhy && <small> — {b.riskWhy}</small>}</p>
      {b.econ && <p><b>{ar ? 'الاقتصاد' : 'Economy'}</b> {b.econ}</p>}
      {b.sectors && <p><b>{ar ? 'ترابط القطاعات جغرافيًا' : 'How the streams connect'}</b> {b.sectors}</p>}
      {b.news.length > 0 && <><b>{ar ? 'أخبار قد تؤثر في المشاريع' : 'News that may affect projects'}</b><ul>{b.news.map((n, i) => <li key={i}>{n.date && <small>{n.date} · </small>}{n.url ? <a href={n.url} target="_blank" rel="noreferrer">{n.t}</a> : n.t}{n.effect && <> — <i>{n.effect}</i></>}</li>)}</ul></>}
      <small className="note">{ar ? 'موجز RADAR بتاريخ' : 'RADAR brief of'} {fmt(b.at, ar)} · {b.sources.filter(s => s.url).map((s, i) => <a key={i} href={s.url} target="_blank" rel="noreferrer">{s.title.slice(0, 40)}</a>)}</small>
    </div> : <p className="note">{ar ? 'لا يوجد موجز لهذه الدولة بعد: يكتبه RADAR في أول بحث.' : 'No brief for this country yet: RADAR writes it on its first hunt.'}</p>}
    <p className="note">{h ? `${ar ? 'آخر بحث' : 'Last hunt'}: ${fmt(h.doneAt ?? 0, ar)}${huntDue(cc) ? (ar ? ` · مضى أكثر من ${DUE_DAYS} أيام: البحث مستحق` : ` · more than ${DUE_DAYS} days ago: a re-hunt is due`) : ''}` : ar ? 'لم يُبحث في هذه الدولة بعد.' : 'This country has not been hunted yet.'}
      {huntable(cc) ? <> <button className="ghost agd-small" disabled={queued || sample === null} onClick={() => activateRadar(sample ?? null, cc)}>{queued ? (run ? (ar ? 'RADAR يعمل…' : 'RADAR working…') : (ar ? 'في الانتظار' : 'queued')) : ar ? 'فعّل RADAR لهذه الدولة' : 'Activate RADAR for this country'}</button></> : <small> · {ar ? 'عقوبات شاملة: لا يُبحث فيها' : 'comprehensive sanctions: not hunted'}</small>}</p>
    <H n={2}>{ar ? `اسأل عن ${cname(cc, ar)}` : `Ask about ${cname(cc, ar)}`}</H>
    <AskBtn ar={ar} label={ar ? `اسأل Claude عن سوق ${cname(cc, ar)}` : `Ask Claude about the ${cname(cc, ar)} market`} f={{ key: 'mk:' + cc, title: cname(cc, ar), sec: 'mi', href: `#mi/learn?c=${cc}`, kind: 'country', text: ps.slice(0, 30).map(p => projectText(p, false)).join('\n\n').slice(0, 12000) }} />
    <H n={3}>{ar ? 'السوق: الإجراءات وجهات الاتصال' : 'Market: actions and contacts'}</H>
    <Actions ps={ps} ar={ar} go={go} />
    <NotLocated ps={ps} ar={ar} go={go} />
    <MapButtons ar={ar} cc={cc} />
  </>
}
function NotLocated({ ps, ar, go }: { ps: MProject[]; ar: boolean; go: (n: { c?: string; s?: Stream | ''; p?: string }) => void }) {
  const xs = ps.filter(p => p.lat == null)
  if (!xs.length) return null
  return <p className="note">{ar ? 'في السجل ولكن بلا موقع مؤكد على الخريطة' : 'In the register but without a confirmed map location'}: {xs.map(p => <button key={p.id} className="linkbtn" onClick={() => go({ c: p.country, s: p.stream, p: p.id })}>{p.name}</button>)}</p>
}

/* ----- layer 3: a sector in a country ----- */
function Sector({ ar, cc, s, ps, go }: { ar: boolean; cc: string; s: Stream; ps: MProject[]; go: (n: { c?: string; s?: Stream | ''; p?: string }) => void }) {
  const [open, setOpen] = useState('')
  return <>
    <H n={1}>{ar ? `نظرة عامة: ${STREAM_N[s][1]} في ${cname(cc, true)}` : `Overview: ${STREAM_N[s][0]} in ${cname(cc, false)}`}</H>
    <Stats ps={ps} ar={ar} />
    {!ps.length && <p className="note">{ar ? 'لا مشاريع في هذا القطاع بعد.' : 'No projects in this stream yet.'}</p>}
    <div className="mi-plist">{ps.map(p => <article key={p.id} className="mi-pc">
      <header><DropIcon hot={p.lead === 'hot'} letter={glyph(p)} rim={STREAM_C[p.stream]} px={20} /><div><b>{p.name}</b><small>{p.loc} · {STATUS_N[p.status][ar ? 1 : 0]} · EPC: {p.epc} · {p.value.text}</small></div></header>
      <p>{p.latest || p.work}</p>
      <div className="agd-btns"><button className="ghost agd-small" onClick={() => setOpen(open === p.id ? '' : p.id)}>{open === p.id ? (ar ? 'إخفاء' : 'Hide') : ar ? 'نظرة سريعة' : 'Overview'}</button><button className="agd-small" onClick={() => go({ p: p.id })}>{ar ? 'بعمق' : 'In depth'} →</button></div>
      {open === p.id && <pre className="mi-pre">{projectText(p, ar)}</pre>}
    </article>)}</div>
    <H n={2}>{ar ? 'اسأل عن هذا القطاع' : 'Ask about this stream'}</H>
    <AskBtn ar={ar} label={ar ? `اسأل Claude عن ${STREAM_N[s][1]} في ${cname(cc, true)}` : `Ask Claude about ${STREAM_N[s][0].toLowerCase()} in ${cname(cc, false)}`} f={{ key: 'mk:' + cc, title: `${cname(cc, ar)} · ${STREAM_N[s][ar ? 1 : 0]}`, sec: 'mi', href: `#mi/learn?c=${cc}&s=${s}`, kind: 'sector', text: ps.map(p => projectText(p, false)).join('\n\n').slice(0, 12000) }} />
    <H n={3}>{ar ? 'السوق' : 'Market'}</H>
    <Actions ps={ps} ar={ar} go={go} />
  </>
}

/* ----- a project, in depth ----- */
function ProjectCard({ p, ar, go }: { p: MProject; ar: boolean; go: (n: { c?: string; s?: Stream | ''; p?: string }) => void }) {
  const mem = useMemory()
  const T = (x: L | readonly [string, string]) => x[ar ? 1 : 0]
  const [note, setNote] = useState('')
  const [del, setDel] = useState(false)
  const linked = p.links.map(id => mem.mp.find(x => x.id === id)).filter((x): x is MProject => !!x)
  const Row = ({ k, v, u }: { k: string; v: React.ReactNode; u?: string }) => (v ? <tr><th>{k}{u && p.user.includes(u) && <small className="mi-you"> · {ar ? 'منك' : 'from you'}</small>}</th><td>{v}</td></tr> : null)
  return <section className="mi-proj">
    <H n={1}>{ar ? 'نظرة عامة' : 'Overview'}</H>
    <header className="mi-ph"><DropIcon hot={p.lead === 'hot'} letter={glyph(p)} rim={STREAM_C[p.stream]} px={30} /><div><h3>{p.name}</h3>
      <p><span className={'mi-lead ' + p.lead}>{p.lead === 'hot' ? (ar ? 'فرصة ساخنة' : 'Hot lead') : ar ? 'فرصة عادية' : 'Normal lead'}</span> <span className="chip">{T(STREAM_N[p.stream])}</span> <span className="chip">{p.field === 'green' ? (ar ? 'جديد' : 'Greenfield') : ar ? 'قائم' : 'Brownfield'}</span> <span className="chip">{T(STATUS_N[p.status])}</span> <span className={'chip conf ' + p.conf}>{ar ? 'الثقة' : 'confidence'}: {p.conf}</span>{p.archived && <span className="chip">{ar ? 'مؤرشف' : 'archived'}: {p.archivedWhy}</span>}</p>
      <small>{cname(p.country, ar)}{p.region ? ' · ' + p.region : ''} · {p.loc}{p.prec !== 'site' && ` (${p.prec === 'none' ? (ar ? 'غير محدد على الخريطة' : 'not placed on the map') : p.prec === 'city' ? (ar ? 'موقع تقريبي: المدينة' : 'approximate: city') : ar ? 'تقريبي: المنطقة' : 'approximate: region'})`} · {ar ? 'تحقق' : 'verified'} {fmt(p.verifiedAt, ar)}</small></div></header>
    {p.action && <div className="mi-apex"><b>APEX</b> <span className={'mi-tim ' + p.timing}>{T(TIMING_N[p.timing])}</span> <span className="chip">{ar ? 'قابلية التأثير' : 'influence'}: {p.influence === 'open' ? (ar ? 'مفتوحة' : 'open') : p.influence === 'limited' ? (ar ? 'محدودة' : 'limited') : ar ? 'مغلقة' : 'closed'}</span><p>{p.action}</p>{p.contacts.length > 0 && <p><b>{ar ? 'اتصل أولًا بـ' : 'Contact first'}</b>: {p.contacts.join(' · ')}</p>}</div>}
    <div className="scroll-x"><table className="md-t mi-kv"><tbody>
      <Row k={ar ? 'نوع العمل' : 'Nature of work'} v={p.work} u="work" />
      <Row k={ar ? 'الأنواع' : 'Types'} v={p.types.map(t => T(TYPE_N[t])).join(' · ')} />
      <Row k={ar ? 'المستخدم النهائي' : 'End user'} v={p.endUser} u="endUser" />
      <Row k={ar ? 'المالك' : 'Project owner'} v={p.owner && p.owner !== p.endUser ? p.owner : ''} u="owner" />
      <Row k="EPC" v={p.epc} u="epc" />
      <Row k={ar ? 'مقاولو الباطن' : 'Main subcontractors'} v={p.subs.join(' · ')} u="subs" />
      <Row k={ar ? 'المصنّع / مورّد الوحدات' : 'OEM / packager'} v={p.oem} u="oem" />
      <Row k={ar ? 'القيمة' : 'Value'} v={`${p.value.text}${p.value.basis !== 'undisclosed' ? ` (${p.value.basis === 'total' ? (ar ? 'إجمالي' : 'total') : ar ? 'حزمة' : 'package'})` : ''}`} u="value" />
      <Row k={ar ? 'حالة الترسية' : 'Award status'} v={T(STATUS_N[p.status])} u="status" />
      <Row k={ar ? 'آخر تطور موثق' : 'Latest verified development'} v={<>{p.latest}{p.latestDate && <small> ({p.latestDate})</small>}</>} u="latest" />
      <Row k={ar ? 'الجدول' : 'Schedule'} v={p.schedule} u="schedule" />
      <Row k={ar ? 'مسار الشراء' : 'Procurement route'} v={p.route} u="route" />
      <Row k={ar ? 'فرص المناطق الخطرة' : 'Hazardous-area opportunity'} v={p.haz.join(' · ')} u="haz" />
      <Row k={ar ? 'منتجات Eaton المحتملة' : 'Eaton products that may fit'} v={p.products.join(' · ')} u="products" />
      <Row k={ar ? 'المنافس المحتمل في المواصفة' : 'Competitor possibly specified'} v={p.competitor} u="competitor" />
      <Row k={ar ? 'الحوض الجاف / البحري' : 'Drydock / marine'} v={p.drydock ? `${p.drydock.vessel} · ${p.drydock.yard} · ${p.drydock.campaign}` : ''} />
      <Row k={ar ? 'خط / الطرف الآخر' : 'Line to'} v={p.to?.loc} />
    </tbody></table></div>
    <H n={2}>{ar ? 'اسأل عن هذا المشروع' : 'Ask about this project'}</H>
    <AskBtn ar={ar} label={ar ? 'اسأل Claude عن هذا المشروع' : 'Ask Claude about this project'} f={{ key: 'mk:p:' + p.id, title: p.name, sec: 'mi', href: `#mi/learn?c=${p.country}&p=${p.id}`, kind: 'project', text: projectText(p, false) }} />
    <H n={3}>{ar ? 'بعمق: الأدلة والسجل' : 'In depth: evidence and history'}</H>
    <h4>{ar ? 'الحقيقة والتأكيد والتخمين' : 'Fact, corroboration, speculation'}</h4>
    <ul className="mi-basis">{p.basis.fact.map((x, i) => <li key={'f' + i} className="f">✓ {x}</li>)}{p.basis.corrob.map((x, i) => <li key={'c' + i} className="c">≈ {x}</li>)}{p.basis.spec.map((x, i) => <li key={'s' + i} className="s">? {x}</li>)}</ul>
    <h4>{ar ? 'تدقيق المصادر' : 'Source audit'}</h4>
    <div className="scroll-x"><table className="md-t"><thead><tr><th>{ar ? 'أولي' : 'Primary'}</th><th>{ar ? 'ثانوي' : 'Secondary'}</th><th>{ar ? 'إشارات المقاولين / LinkedIn' : 'LinkedIn / contractor signal'}</th><th>{ar ? 'التحقق' : 'Verification'}</th><th>{ar ? 'الثقة' : 'Confidence'}</th></tr></thead>
      <tbody><tr><td>{p.audit.primary}</td><td>{p.audit.secondary}</td><td>{p.audit.signal}</td><td>{p.audit.verif}</td><td>{p.conf}</td></tr></tbody></table></div>
    <ul className="mi-src">{p.sources.map((s, i) => <li key={i}><span className={tierCls(s.tier)}>{tierN(s.tier, ar)}</span> {s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> : s.title}{s.date && <small> · {s.date}</small>}</li>)}</ul>
    {p.li.length > 0 && <><h4>LinkedIn</h4><div className="scroll-x"><table className="md-t"><thead><tr><th>{ar ? 'الصفحة' : 'Page'}</th><th>{ar ? 'التاريخ' : 'Date'}</th><th>{ar ? 'الإشارة' : 'Signal'}</th><th>{ar ? 'الشركة' : 'Company'}</th><th>{ar ? 'مؤكدة؟' : 'Corroborated'}</th><th>{ar ? 'المعنى التجاري' : 'Commercial meaning'}</th></tr></thead>
      <tbody>{p.li.map((l, i) => <tr key={i}><td>{l.page}</td><td>{l.date}</td><td>{l.signal}</td><td>{l.company}</td><td>{l.corroborated ? '✓' : '—'}</td><td>{l.meaning}</td></tr>)}</tbody></table></div></>}
    {linked.length > 0 && <p><b>{ar ? 'مشاريع مترابطة' : 'Connected'}</b>: {linked.map(x => <button key={x.id} className="linkbtn" onClick={() => go({ c: x.country, s: x.stream, p: x.id })}>{x.name}</button>)}</p>}
    <div className="mi-internal"><h4>🔒 {ar ? 'ملاحظاتك الداخلية (لا تُصدَّر)' : 'Your internal notes (never exported)'}</h4>
      {p.internal.length ? <ul>{p.internal.map((x, i) => <li key={i}>{x}</li>)}</ul> : <p className="note">{ar ? 'لا ملاحظات.' : 'No notes.'}</p>}
      <div className="mi-note"><input value={note} onChange={e => setNote(e.target.value)} placeholder={ar ? 'ملاحظة من اجتماع أو زيارة (بلا أسماء أشخاص)' : 'A note from a meeting or visit (no people\'s names)'} /><button disabled={!note.trim()} onClick={() => { addInternal(p.id, note); setNote('') }}>{ar ? 'أضف' : 'Add'}</button></div></div>
    <details><summary>{ar ? 'سجل التغييرات' : 'Change history'} ({p.history.length})</summary><ul className="mi-hist">{p.history.map((h, i) => <li key={i}><small>{fmt(h.at, ar)} · {h.by === 'radar' ? 'RADAR' : h.by === 'user' ? (ar ? 'أنت' : 'you') : 'HAZEL'}</small> {h.what}</li>)}</ul></details>
    <div className="agd-btns">
      <AddBS item={() => ({ kind: 'text', title: p.name, text: projectText(p, ar) })} />
      {p.archived ? <button onClick={() => archiveProject(p.id, false, '')}>{ar ? 'أعده إلى الخريطة' : 'Restore to the map'}</button> : <button onClick={() => archiveProject(p.id, true, ar ? 'أرشفه المستخدم' : 'archived by the user')}>{ar ? 'أرشف (أُنجز أو لم يعد قائمًا)' : 'Archive (done or no longer real)'}</button>}
      <button className="ghost" onClick={() => { if (del) { deleteProject(p.id); go({ p: '' }) } else { setDel(true); setTimeout(() => setDel(false), 3000) } }}>{del ? (ar ? 'اضغط مجددًا للحذف' : 'Press again to delete') : ar ? 'احذف من السجل' : 'Delete from the register'}</button>
    </div>
  </section>
}

/* ======================= Step 2: Ask and Update the Manager ======================= */
export function MarketAsk() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const mem = useMemory()
  const f: Focus = { key: 'mk:all', title: ar ? 'السوق الإقليمي' : 'The regional market', sec: 'mi', href: '#mi/ask', kind: 'region', text: mem.mp.filter(p => !p.archived).slice(0, 40).map(p => `${p.name} (${p.country}, ${p.stream}, ${p.status}, EPC ${p.epc}, ${p.lead})`).join('\n') }
  const xs = mem.xp.filter(x => x.agent === 'mi').sort((a, b) => b.at - a.at).slice(0, 12)
  const mine = mem.mp.flatMap(p => p.history.filter(h => h.by === 'user').map(h => ({ p, h }))).sort((a, b) => b.h.at - a.h.at).slice(0, 12)
  const [sample, web] = useSample()
  return <>
    <h2 className="stepH"><span className="stepN">1</span>{ar ? 'ناقش Claude وقدّم أدلتك' : 'Discuss with Claude and give your evidence'}</h2>
    <p className="note stepHint">{ar ? 'قل ما تعرفه من الميدان: معلومة في السجل خاطئة أو ضعيفة، تفاصيل اجتماع أو مقابلة عميل، أي شركة تنفّذ مشروعًا. ثم اضغط «حدّث المدير»: يعدّل HAZEL السجل والخرائط في كل الطبقات. تبقى تفاصيل الاجتماعات ملاحظات داخلية لا تُصدَّر، ولا تُحفظ أسماء الأشخاص.' : 'Say what you know from the field: something in the register that is wrong or weak, details of a meeting or customer interview, which company handles a project. Then press "Update the Manager": HAZEL amends the register and the maps on every layer. Meeting details stay internal notes that are never exported, and people\'s names are not kept.'}</p>
    <Suspense fallback={<p className="note">…</p>}><Chat inline focus={f} /></Suspense>
    <h2 className="stepH"><span className="stepN">2</span>{ar ? 'ما فعله المدير بأدلتك' : 'What the Manager did with your evidence'}</h2>
    {!xs.length && !mine.length && <p className="note">{ar ? 'لم تُرسل أدلة بعد.' : 'No evidence sent yet.'}</p>}
    {xs.length > 0 && <ul className="mi-xps">{xs.map((x: Experience) => <li key={x.id} className={'st-' + x.status}><small>{fmt(x.at, ar)}</small> <b>{x.title}</b> — {x.status === 'done' ? x.note : x.status === 'failed' ? <>✕ {x.note} <button className="ghost agd-small" onClick={async () => { const { setExperience } = await import('../lib/memory'); await setExperience(x.id, { status: 'queued', note: undefined, doneAt: undefined, tries: 0 }); if (sample) runQueue(sample, web).catch(() => {}) }}>{ar ? 'أعد المحاولة' : 'Try again'}</button></> : x.status === 'working' ? (ar ? 'المدير يراجع…' : 'the Manager is reviewing…') : ar ? 'في الانتظار' : 'waiting'}</li>)}</ul>}
    {mine.length > 0 && <><h4>{ar ? 'التغييرات في السجل من أدلتك' : 'Register changes from your evidence'}</h4><ul className="mi-hist">{mine.map(({ p, h }, i) => <li key={i}><small>{fmt(h.at, ar)}</small> <a href={`#mi/learn?c=${p.country}&p=${p.id}`}>{p.name}</a> — {h.what}</li>)}</ul></>}
  </>
}

/* ======================= Step 3: RADAR ======================= */
export function MarketRadar() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const mem = useMemory()
  const run = useRadar()
  const [sample, web] = useSample()
  const [scope, setScope] = useState('priority')
  const [msg, setMsg] = useState('')
  // a hunt left waiting (the app was closed) carries on when the page opens
  useEffect(() => { if (sample && !run && mem.mode !== 'loading' && mem.mh.some(h => h.status === 'queued' || h.status === 'working')) runRadar(sample).catch(() => {}) }, [sample, mem.mode]) // eslint-disable-line react-hooks/exhaustive-deps
  const queue = mem.mh.filter(h => h.status === 'queued' || h.status === 'working').sort((a, b) => a.at - b.at)
  const hunts = mem.mh.filter(h => h.status === 'done' || h.status === 'failed').sort((a, b) => (b.doneAt ?? b.at) - (a.doneAt ?? a.at))
  const due = [...PRIORITY, ...ME_REST].filter(c => huntable(c) && huntDue(c))
  const can = !!sample && web
  return <>
    <h2 className="stepH"><span className="stepN">1</span>{ar ? 'فعّل RADAR' : 'Activate RADAR'}</h2>
    <div className="mi-radar">
      <p><b>RADAR</b> — Live Regional Activity and Deal Alert Reporter. {ar ? 'هو أقوى نموذج Claude متاح، يبحث دولةً بعد دولة في الويب: يبدأ بدليل المصادر الذي قدّمته، ثم يضيف مصادره الموثوقة المؤكدة (مواقع المشغّلين والوزارات والجهات التنظيمية والمقاولين الرسمية، والإفصاحات والتقارير السنوية، والصحافة المتخصصة المعروفة) بعد أن يفتحها ويتحقق منها. ثم يسلّم النتائج إلى مدير القسم (HAZEL)، وهو وكيل ذكاء اصطناعي يفتح المصدر الأولي لكل فرصة ساخنة ليؤكدها، ويطبّق قواعد السجل ويحدّث الخرائط في كل الطبقات.' : 'RADAR is the most capable Claude model available, hunting country by country on the web. It starts from the source directory you supplied, then adds its own confirmed, reliable sources (official operator, ministry, regulator and EPC sites, filings and annual reports, recognised trade press) once it has opened and checked them. It hands its findings to the Section Manager (HAZEL), an AI agent that opens the primary source of every Hot lead to confirm it, applies the register\'s rules and updates the maps on every layer.'}</p>
      <ol className="mi-flow"><li>{ar ? 'تضغط «فعّل RADAR»' : 'You press Activate RADAR'}</li><li>{ar ? 'RADAR يبحث كل دولة على 5 مراحل: المنبع، النقل والمعالجة، المصب، البحري والطاقة، ثم ملخص الدولة (1–3 دقائق للمرحلة)' : 'RADAR hunts each country in 5 stages: upstream, midstream, downstream, marine and power, then the country brief (1–3 minutes a stage)'}</li><li>{ar ? 'بعد كل مرحلة يراجع المدير النتائج ويطبّق القواعد' : 'After each stage the Manager reviews and applies the rules'}</li><li>{ar ? 'تُحفظ المرحلة فورًا وتظهر على الخريطة' : 'The stage is saved at once and appears on the map'}</li><li>{ar ? 'في النهاية: تقييم 17 نقطة وملف Excel' : 'At the end: the 17-point evaluation and an Excel file'}</li></ol>
      <p className="note mi-bg">{ar ? 'يعمل RADAR في الخلفية داخل التطبيق: تنقّل بين الأقسام كما تشاء. لكن iPhone يوقف أي صفحة عند قفل الشاشة أو الانتقال إلى تطبيق آخر، ولا يمكن لأي صفحة ويب تجاوز ذلك. لذلك تُحفظ كل مرحلة فور انتهائها، وعند عودتك يستأنف RADAR من المرحلة نفسها ولا يبدأ من جديد، وما وجده يبقى على الخريطة.' : 'RADAR runs in the background inside the app: move between sections as you like. But an iPhone pauses any page when the screen locks or you switch to another app, and no web page can get around that. So every stage is saved as soon as it finishes; when you come back RADAR resumes at the same stage, never from the start, and what it found stays on the map.'}{run && wakeLock() !== null && <> {wakeLock() ? (ar ? '· الشاشة تبقى مضاءة أثناء عمل RADAR.' : '· The screen is kept on while RADAR works.') : (ar ? '· لا يسمح هذا التطبيق بإبقاء الشاشة مضاءة: اضبط القفل التلقائي على «أبدًا» أثناء البحث إن أردت.' : '· This app cannot keep the screen on: set Auto-Lock to Never during a hunt if you want it uninterrupted.')}</>}</p>
      <div className="mi-act">
        <select value={scope} onChange={e => setScope(e.target.value)} aria-label={ar ? 'النطاق' : 'Scope'}>
          <option value="priority">{ar ? 'الأولوية: الإمارات، عُمان، العراق (مع إقليم كردستان)' : 'Priority: UAE, Oman, Iraq (with the Kurdistan Region)'}</option>
          <option value="me">{ar ? 'الشرق الأوسط كاملًا (الأولوية أولًا)' : 'The whole Middle East (priority first)'}</option>
          <option value="africa">{ar ? 'أفريقيا دولةً دولة' : 'Africa, country by country'}</option>
          <optgroup label={ar ? 'دولة واحدة' : 'One country'}>{[...PRIORITY, ...ME_REST, ...AFRICA].filter(huntable).map(c => <option key={c} value={c}>{cname(c, ar)}</option>)}</optgroup>
        </select>
        <button className="primary mi-go" disabled={!can} onClick={async () => { const n = await activateRadar(sample ?? null, scope); setMsg(n ? (ar ? `أُضيفت ${n} دولة إلى قائمة البحث.` : `${n} countr${n === 1 ? 'y' : 'ies'} added to the hunt.`) : ar ? 'هذه الدول في القائمة بالفعل.' : 'Those countries are already queued.') }}><DropIcon hot px={18} /> {ar ? 'فعّل RADAR' : 'Activate RADAR'}</button>
        {(run || queue.length > 0) && <button className="ghost" onClick={() => { cancelQueued(); stopRadar() }}>{ar ? 'أوقف' : 'Stop'}</button>}
      </div>
      {!can && <p className="note">{sample === undefined ? '…' : !sample ? (ar ? 'يحتاج RADAR إلى Claude: افتح التطبيق داخل Claude ووافق على استخدام النموذج.' : 'RADAR needs Claude: open the app inside Claude and allow it to use the model.') : ar ? 'البحث في الويب غير متاح هنا، وRADAR لا يعمل بدونه (لا يبحث من الذاكرة).' : 'Web search is not available here, and RADAR does not run without it (it never hunts from memory).'}</p>}
      {msg && <p className="note">{msg}</p>}
      {queue.length > 0 && <ul className="mi-queue">{queue.map(h => <li key={h.id} className={h.status}>{h.status === 'working' ? '⚙' : '⏳'} <b>{cname(h.country, ar)}</b>
        <span className="mi-stages">{STAGES.map(st => { const x = h.steps?.[st.k]; return <span key={st.k} className={'mi-stg ' + (x ? x.s : h.cur === st.k && h.status === 'working' ? 'now' : '')} title={x?.note}>{x?.s === 'done' ? '✓' : x?.s === 'skipped' ? '–' : h.cur === st.k && h.status === 'working' ? '⚙' : '○'} {st.n[ar ? 1 : 0]}{x?.s === 'done' && x.n ? ` (${x.n})` : ''}</span> })}</span>
        {h.note && <small> · {h.note}</small>}{h.status === 'queued' && Object.keys(h.steps ?? {}).length > 0 && !run && sample && <> <button className="ghost agd-small" onClick={() => runRadar(sample).catch(() => {})}>{ar ? 'تابع' : 'Resume'}</button></>}</li>)}</ul>}
      {due.length > 0 && <p className="note mi-due">{ar ? `مستحق لإعادة البحث (أقدم من ${DUE_DAYS} أيام أو لم يُبحث): ` : `Due for a hunt (older than ${DUE_DAYS} days or never hunted): `}{due.map(c => cname(c, ar)).join(ar ? '، ' : ', ')}. {ar ? 'لا يعمل RADAR تلقائيًا؛ هذا تذكير فقط.' : 'RADAR never runs by itself; this is a reminder only.'}</p>}
    </div>
    <h2 className="stepH"><span className="stepN">2</span>{ar ? 'تقارير البحث وتقييم المدير (17 نقطة)' : 'Hunt reports and the Manager\'s 17-point evaluation'}</h2>
    {!hunts.length ? <p className="note">{ar ? 'لا عمليات بحث بعد.' : 'No hunts yet.'}</p> : <><div className="agd-btns"><ExcelBtn ar={ar} label={ar ? 'صدّر كل التحديثات إلى Excel' : 'Export every update to Excel'} /></div>{hunts.slice(0, 20).map(h => <HuntCard key={h.id} h={h} ar={ar} />)}</>}
    <h2 className="stepH"><span className="stepN">3</span>{ar ? 'السجل' : 'The register'}</h2>
    <Register ar={ar} />
    <h2 className="stepH"><span className="stepN">4</span>{ar ? 'دروس HAZEL' : 'HAZEL\'s lessons'}</h2>
    <Lessons ar={ar} />
    <h2 className="stepH"><span className="stepN">5</span>{ar ? 'دليل مصادر RADAR' : 'The RADAR source directory'}</h2>
    <Directory ar={ar} />
  </>
}
function HuntCard({ h, ar }: { h: Hunt; ar: boolean }) {
  const yes = h.eval.filter(e => e.ok === 'yes').length
  return <details className="mi-hunt">
    <summary><b>{cname(h.country, ar)}</b> · {fmt(h.doneAt ?? h.at, ar)} · {h.status === 'failed' ? `✕ ${h.note ?? ''}` : `${h.found} ${ar ? 'وُجدت' : 'found'} · ${h.added} ${ar ? 'جديدة' : 'new'} · ${h.updated} ${ar ? 'محدّثة' : 'updated'} · ${h.archived} ${ar ? 'مؤرشفة' : 'archived'} · ${ar ? 'التقييم' : 'evaluation'} ${yes}/17`}</summary>
    {h.report && <p className="mi-rep">{h.report}</p>}
    {h.downgraded > 0 && <p className="note">{ar ? `خُفّضت ${h.downgraded} فرصة من ساخنة إلى عادية لضعف الدليل.` : `${h.downgraded} lead(s) set from Hot to Normal: not enough evidence.`}</p>}
    {h.rejected.length > 0 && <><b>{ar ? 'رفضها المدير' : 'Rejected by the Manager'}</b><ul>{h.rejected.map((r, i) => <li key={i}>{r}</li>)}</ul></>}
    {h.eval.length > 0 && <div className="scroll-x"><table className="md-t mi-eval"><thead><tr><th>#</th><th>{ar ? 'السؤال' : 'Test'}</th><th>{ar ? 'النتيجة' : 'Result'}</th><th>{ar ? 'ملاحظة' : 'Note'}</th></tr></thead>
      <tbody>{h.eval.map(e => <tr key={e.k} className={e.ok}><td>{e.k}</td><td>{EVAL_Q[e.k - 1][ar ? 1 : 0]}</td><td>{e.ok === 'yes' ? '✓' : e.ok === 'partial' ? '◐' : '✕'}</td><td>{e.note}</td></tr>)}</tbody></table></div>}
    {Object.keys(h.sweep).length > 0 && <><b>{ar ? 'ما فُحص' : 'What was swept'}</b><ul>{Object.entries(h.sweep).filter(([, v]) => v).map(([k, v]) => <li key={k}><i>{k}</i>: {v}</li>)}</ul></>}
    {h.checked.length > 0 && <><b>{ar ? 'المصادر المفحوصة' : 'Sources checked'}</b><ul className="mi-src">{h.checked.map((c, i) => <li key={i}><span className={tierCls(c.tier)}>T{c.tier}</span> <a href={c.url} target="_blank" rel="noreferrer">{c.title || c.url}</a>{c.useful ? ' ✓' : ''}</li>)}</ul></>}
    {h.li.length > 0 && <><b>LinkedIn</b><ul>{h.li.map((l, i) => <li key={i}>{l.date} · {l.page} · {l.signal} → {l.meaning} {l.corroborated ? '(✓)' : `(${ar ? 'غير مؤكدة' : 'not corroborated'})`}</li>)}</ul></>}
    {h.drydock.length > 0 && <><b>{ar ? 'الأحواض الجافة والبحري' : 'Drydock and marine'}</b><ul>{h.drydock.map((d, i) => <li key={i}>{d}</li>)}</ul></>}
    {h.steps && Object.keys(h.steps).length > 0 && <p className="note">{STAGES.map(st => `${st.n[ar ? 1 : 0]}: ${h.steps?.[st.k]?.s === 'done' ? '✓' : h.steps?.[st.k]?.s === 'skipped' ? (ar ? 'تُخطّيت' : 'skipped') : '—'}`).join(' · ')}</p>}
    <div className="agd-btns">{Object.values(h.steps ?? {}).some(x => x.s === 'skipped') && <button className="primary agd-small" onClick={async () => { const s = await getCapability<SampleFn>('sample'); retrySkipped(h.id, s) }}>{ar ? 'أعد البحث في المراحل المتخطاة' : 'Hunt the skipped stages again'}</button>}<ExcelBtn ar={ar} hunt={h.id} label={ar ? 'Excel لهذا البحث' : 'Excel for this hunt'} /><button className="ghost agd-small" onClick={() => forgetHunt(h.id)}>{ar ? 'احذف التقرير' : 'Delete report'}</button></div>
  </details>
}
function Register({ ar }: { ar: boolean }) {
  const mem = useMemory()
  const [cc, setCc] = useState('')
  const [arch, setArch] = useState(false)
  const ps = mem.mp.filter(p => (!cc || p.country === cc) && !!p.archived === arch).sort((a, b) => Number(b.lead === 'hot') - Number(a.lead === 'hot') || b.verifiedAt - a.verifiedAt)
  const ccs = [...new Set(mem.mp.map(p => p.country))]
  return <>
    <div className="vtools"><select value={cc} onChange={e => setCc(e.target.value)} aria-label={ar ? 'الدولة' : 'Country'}><option value="">{ar ? 'كل الدول' : 'All countries'}</option>{ccs.map(c => <option key={c} value={c}>{cname(c, ar)}</option>)}</select>
      <button className={!arch ? 'on' : ''} onClick={() => setArch(false)}>{ar ? 'على الخريطة' : 'On the map'} ({mem.mp.filter(p => !p.archived).length})</button><button className={arch ? 'on' : ''} onClick={() => setArch(true)}>{ar ? 'الأرشيف' : 'Archive'} ({mem.mp.filter(p => p.archived).length})</button></div>
    {!ps.length ? <p className="note">{ar ? 'لا شيء هنا.' : 'Nothing here.'}</p> : <div className="scroll-x"><table className="md-t mi-reg"><thead><tr><th></th><th>{ar ? 'المشروع' : 'Project'}</th><th>{ar ? 'الدولة' : 'Country'}</th><th>{ar ? 'القطاع' : 'Stream'}</th><th>{ar ? 'الحالة' : 'Status'}</th><th>EPC</th><th>{ar ? 'القيمة' : 'Value'}</th><th>{ar ? 'الثقة' : 'Conf.'}</th><th>{ar ? 'أعلى مصدر' : 'Best source'}</th><th>{ar ? 'تحقق' : 'Verified'}</th></tr></thead>
      <tbody>{ps.map(p => { const best = Math.min(...p.sources.map(s => s.tier || 9), 9); return <tr key={p.id}>
        <td><DropIcon hot={p.lead === 'hot'} letter={glyph(p)} rim={STREAM_C[p.stream]} px={14} /></td>
        <td><a href={`#mi/learn?c=${p.country}&s=${p.stream}&p=${p.id}`}>{p.name}</a>{p.archived && <small> · {p.archivedWhy}</small>}</td><td>{cname(p.country, ar)}</td><td>{STREAM_N[p.stream][ar ? 1 : 0]}</td><td>{STATUS_N[p.status][ar ? 1 : 0]}</td><td>{p.epc}</td><td>{p.value.text}</td><td>{p.conf}</td>
        <td>{best < 9 ? <span className={tierCls(best)}>T{best}</span> : p.sources.some(s => s.kind === 'user') ? <span className={tierCls(0)}>{tierN(0, ar)}</span> : '—'}</td><td>{fmt(p.verifiedAt, ar)}</td></tr> })}</tbody></table></div>}
  </>
}
const LK: Record<string, L> = { epc: ['Active EPCs', 'المقاولون النشطون'], contractor: ['Contractors winning work', 'المقاولون الفائزون'], route: ['Procurement routes', 'مسارات الشراء'], delay: ['Repeatedly delayed', 'مشاريع متأخرة مرارًا'], package: ['Outsourced hazardous-area packages', 'حزم المناطق الخطرة المسندة'], competitor: ['Competitors in specifications', 'المنافسون في المواصفات'], partner: ['Local partners who influence purchasing', 'الشركاء المحليون المؤثرون'], 'source-good': ['Reliable sources', 'مصادر موثوقة'], 'source-bad': ['False or outdated sources', 'مصادر خاطئة أو قديمة'] }
function Lessons({ ar }: { ar: boolean }) {
  const mem = useMemory()
  if (!mem.ml.length) return <p className="note">{ar ? 'لا دروس بعد: يتعلّمها HAZEL من كل بحث ومن أدلتك.' : 'No lessons yet: HAZEL learns them from every hunt and from your evidence.'}</p>
  return <div className="mi-lessons">{Object.keys(LK).filter(k => mem.ml.some(l => l.kind === k)).map(k => <div key={k}><h4>{LK[k][ar ? 1 : 0]}</h4><ul>{mem.ml.filter(l => l.kind === k).slice(0, 15).map(l => <li key={l.id}><small>{l.country && l.country !== '*' ? cname(l.country, ar) + ' · ' : ''}{fmt(l.at, ar)}</small> {l.text}{l.src && <> <a href={l.src} target="_blank" rel="noreferrer">↗</a></>} <button className="agd-x" aria-label={ar ? 'احذف' : 'Delete'} onClick={() => forgetLesson(l.id)}>×</button></li>)}</ul></div>)}</div>
}
// sources RADAR found and confirmed beyond the directory, kept by the Manager
function Added({ ar }: { ar: boolean }) {
  const mem = useMemory()
  const xs = mem.ml.filter(l => l.kind === 'source-good' && l.src && l.text.startsWith('New source:'))
  return <details className="mi-dir" open={xs.length > 0}><summary>{ar ? 'مصادر أضافها RADAR وتحقق منها' : 'Sources RADAR added and confirmed'} ({xs.length})</summary>
    {!xs.length ? <p className="note">{ar ? 'لا شيء بعد: يضيف RADAR هنا كل مصدر موثوق يجده خارج الدليل بعد أن يتحقق منه.' : 'None yet: RADAR adds here every reliable source it finds beyond the directory, once confirmed.'}</p>
      : <ul className="mi-src">{xs.map(l => <li key={l.id}><small>{l.country && l.country !== '*' ? cname(l.country, ar) + ' · ' : ''}{fmt(l.at, ar)}</small> {l.text.replace(/^New source: /, '')} <a href={l.src} target="_blank" rel="noreferrer">↗</a> <button className="agd-x" aria-label={ar ? 'احذف' : 'Delete'} onClick={() => forgetLesson(l.id)}>×</button></li>)}</ul>}
  </details>
}
const G_N: Record<DirEntry['g'], L> = { official: ['Official primary (Tier 1)', 'رسمية أولية (المستوى 1)'], specialist: ['Authoritative specialist (Tier 2)', 'متخصصة موثوقة (المستوى 2)'], media: ['Local and regional media', 'إعلام محلي وإقليمي'], epc: ['EPC, OEM and contractor newsrooms (corroboration)', 'أخبار المقاولين والمصنعين (تأكيد)'], linkedin: ['LinkedIn pages (corroboration, never proof)', 'صفحات LinkedIn (تأكيد، ليست دليلًا)'], drydock: ['Drydock, shipyard and offshore', 'الأحواض الجافة والأحواض البحرية'], aggregator: ['Discovery only: aggregators and their rules', 'للاكتشاف فقط: المجمّعات وقواعدها'] }
function Directory({ ar }: { ar: boolean }) {
  const [cc, setCc] = useState('AE')
  const rows = DIRECTORY.filter(e => cc === '*' ? true : cc === 'AF' ? (e.cc === 'AF' || AFRICA.some(a => e.cc.split(',').includes(a))) : e.cc.split(',').some(c => c === cc || c.startsWith(cc + '-')) || (cc !== 'ALL' && e.cc === '*'))
  return <>
    <p className="note">{ar ? 'تسلسل العمل في كل بحث' : 'Operating sequence for every hunt'}: {SEQUENCE.map((s, i) => `${i + 1}. ${s}`).join(' · ')}</p>
    <div className="vtools">{[['AE', 'UAE', 'الإمارات'], ['OM', 'Oman', 'عُمان'], ['IQ', 'Iraq + KRI', 'العراق + الإقليم'], ['AF', 'Africa', 'أفريقيا'], ['*', 'All', 'الكل']].map(([k, e, a]) => <button key={k} className={cc === k ? 'on' : ''} onClick={() => setCc(k)}>{ar ? a : e}</button>)}</div>
    {(Object.keys(G_N) as DirEntry['g'][]).map(g => { const xs = rows.filter(e => e.g === g); return xs.length ? <details key={g} className="mi-dir" open={g === 'official'}><summary>{G_N[g][ar ? 1 : 0]} ({xs.length})</summary>
      <div className="scroll-x"><table className="md-t"><thead><tr><th>{ar ? 'المصدر' : 'Source'}</th><th>{ar ? 'الرابط' : 'Link'}</th><th>{ar ? 'الاستخدام' : 'Use'}</th><th>{ar ? 'المستوى' : 'Tier'}</th><th>{ar ? 'آخر فحص في الدليل' : 'Directory check'}</th></tr></thead>
        <tbody>{xs.map((e, i) => <tr key={i}><td>{e.n}</td><td>{e.url ? <a href={'https://' + e.url} target="_blank" rel="noreferrer">{e.url}</a> : '—'}</td><td>{e.use}</td><td><span className={tierCls(e.tier)}>T{e.tier}</span></td><td>{e.mark || '—'}</td></tr>)}</tbody></table></div></details> : null })}
    <Added ar={ar} />
    <p className="note">{CROSS_FEED}</p>
    <p className="note">{ar ? 'RADAR ليس: ملخص أخبار، ولا قائمة مواقع، ولا قاعدة بيانات غير متحقق منها، ولا مشاريع مستقبلية فقط، ولا منشورات LinkedIn غير مؤكدة، ولا تقرير مجمّعات، ولا خريطة بلا جهات اتصال تجارية، ولا تقرير يتوقف عند ترسية المقاول الرئيسي.' : 'RADAR is not: a news summary, a website list, an unverified database, future projects only, unconfirmed LinkedIn posts, an aggregator report, a map without commercial contacts, or a report that stops at the EPC award.'}</p>
  </>
}
