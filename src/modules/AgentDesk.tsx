// The agents' desk on each Ask page: a discussion with the section's agent (and, for Ex products and cable
// tray, the application engineer) where files and pictures can be attached, plus what the agent proposes
// to learn, waiting for approval, and what it has learned. Nothing it proposes is used until approved.
import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n'
import AddBS from './AddBS'
import { getCapability, type SampleFn } from '../lib/teacher'
import { researchRuns, approveBlock, decide, forgetExperience, forgetNote, saveRfq, setExperience, useMemory, type AgentId, type AgentNote, type HistLine } from '../lib/memory'
import { peerName, DAILY_PAGES, ENGINEER, isResearching, isRunning, research, researchDue, runQueue } from '../lib/claude'
import { AGENT_NAME, accuracy, discuss, draftText, due, keep, review, DRAFT_EVENT, type Reply, type SecId, type Turn } from '../lib/agents'
import { readRfqFile } from '../lib/rfqRead'

type Msg = Turn & { reply?: Reply; saved?: boolean; err?: boolean }
const TKEY = (a: AgentId) => 'ex-agent-thread-' + a
const loadT = (a: AgentId): Msg[] => { try { return JSON.parse(localStorage.getItem(TKEY(a)) ?? '[]') } catch { return [] } }
const saveT = (a: AgentId, m: Msg[]) => { try { localStorage.setItem(TKEY(a), JSON.stringify(m.slice(-30))) } catch { /* full */ } }
const KIND: Record<string, [string, string]> = { fact: ['fact', 'معلومة'], fix: ['correction', 'تصحيح'], image: ['picture', 'صورة'], lesson: ['quoting lesson', 'درس تسعير'], faq: ['frequent question', 'سؤال متكرر'] }
const fmt = (t: number, ar: boolean) => new Date(t).toLocaleDateString(ar ? 'ar' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export default function AgentDesk({ agents }: { agents: AgentId[] }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const T = (en: string, a: string) => (ar ? a : en)
  const mem = useMemory()
  const [agent, setAgent] = useState<AgentId>(agents[0])
  const [sample, setSample] = useState<SampleFn | null | undefined>(undefined)
  const [thread, setThread] = useState<Msg[]>(() => loadT(agents[0]))
  const [q, setQ] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [busy, setBusy] = useState('')
  const [edit, setEdit] = useState<Record<string, string>>({})
  const [, setTick] = useState(0)
  const fileIn = useRef<HTMLInputElement>(null)
  const tried = useRef<Record<string, boolean>>({})
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { getCapability<SampleFn>('sample').then(s => setSample(() => s)) }, [])
  useEffect(() => { setThread(loadT(agent)) }, [agent])
  useEffect(() => { const f = () => setTick(t => t + 1); window.addEventListener(DRAFT_EVENT, f); return () => window.removeEventListener(DRAFT_EVENT, f) }, [])

  const sec = agent === 'ae' ? null : agent as SecId
  const d = sec && mem.mode !== 'loading' ? due(sec) : null
  // a section agent looks over what was asked and corrected since its last look, when there is enough new
  useEffect(() => {
    if (!sample || !sec || !d?.due || tried.current[sec] || busy) return
    tried.current[sec] = true
    setBusy('review'); review(sample, sec).catch(() => {}).finally(() => setBusy(''))
  }, [sample, sec, d?.due, busy])

  const notes = mem.ag.filter(n => n.agent === agent)
  const pending = notes.filter(n => n.status === 'pending').sort((a, b) => b.at - a.at)
  const ok = notes.filter(n => n.status === 'ok')
  const runs = mem.ar.filter(r => r.agent === agent).sort((a, b) => b.at - a.at)
  const acc = agent === 'ae' ? accuracy() : []

  const put = (m: Msg[]) => { setThread(m); saveT(agent, m) }
  async function send(question = q) {
    if (!sample || busy || (!question.trim() && !files.length)) return
    const fs = files
    const turn: Msg = { role: 'user', text: question.trim(), files: fs.map(f => f.name) }
    const before = thread
    put([...before, turn]); setQ(''); setFiles([]); setBusy('chat')
    try {
      const read = await Promise.all(fs.map(f => readRfqFile(f, 4).catch(() => null)))
      const docs = read.filter((r): r is NonNullable<typeof r> => !!r && r.kind !== 'image').map(r => ({ name: r.name, text: r.text }))
      const imgs = [...fs.filter(f => f.type.startsWith('image/')), ...read.flatMap(r => (r && r.kind !== 'image' ? r.images : []))].slice(0, 6)
      const reply = await discuss(sample, { agent, lang, turns: before, q: turn.text, files: docs, images: imgs, rfq: agent === 'ae' ? draftText() : undefined })
      await keep(agent, reply.proposals)
      put([...before, turn, { role: 'agent', text: reply.answer, reply }])
    } catch (e) {
      put([...before, turn, { role: 'agent', text: T('The agent could not answer now: ', 'تعذر على الوكيل الإجابة الآن: ') + String((e as Error)?.message ?? e).slice(0, 160), err: true }])
    } finally { setBusy(''); setTimeout(() => end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 50) }
  }
  async function saveOffer(i: number) {
    const m = thread[i], o = m.reply?.offer; if (!o) return
    await saveRfq({ src: 'offer', title: o.title, outcome: 'offer', date: o.date, lines: o.lines as HistLine[] })
    put(thread.map((x, j) => (j === i ? { ...x, saved: true } : x)))
  }
  const sugg = agent === 'ae'
    ? [T('Review the RFQ open now against my past quotations', 'راجع طلب العرض المفتوح الآن مقارنةً بعروضي السابقة'), T('Here is an offer I made: learn how I quoted it', 'هذا عرض قدمته: تعلّم كيف سعّرته'), T('What should the estimator check before it quotes a control station?', 'ما الذي يجب أن يتحقق منه المقدّر قبل تسعير محطة تحكم؟')]
    : agent === 'tray' ? [T('Is this tray picture labelled right?', 'هل صورة الحامل هذه موسومة بشكل صحيح؟'), T('What did people ask most about cable tray, and were the answers right?', 'ما أكثر ما سُئل عن الحوامل وهل كانت الإجابات صحيحة؟')]
      : agent === 'ex' ? [T('Check this nameplate: what does the marking mean?', 'افحص لوحة البيانات هذه: ماذا يعني الترميز؟'), T('Which answers about Ex products were rated down, and what is the right answer?', 'ما الإجابات عن منتجات Ex التي قُيّمت سلبًا وما الصحيح؟')]
        : [T('What did people ask most about facilities, and were the answers right?', 'ما أكثر ما سُئل عن المنشآت وهل كانت الإجابات صحيحة؟'), T('Here is a document about a facility: what should the academy learn from it?', 'هذه وثيقة عن منشأة: ماذا يجب أن تتعلم الأكاديمية منها؟')]

  const who = agents.length > 1 && <div className="agd-who" role="group" aria-label={T('Agent', 'الوكيل')}>
    {agents.map(a => <button key={a} className={a === agent ? 'on' : ''} aria-pressed={a === agent} onClick={() => setAgent(a)}>{a === 'ae' ? AGENT_NAME[a][ar ? 1 : 0] : ENGINEER[a][ar ? 1 : 0]}</button>)}
  </div>
  if (sec) return <div className="agd">{who}<AgentWork agent={sec} sample={sample} pending={pending} ok={ok} edit={edit} setEdit={setEdit} busy={busy} onReview={() => { setBusy('review'); review(sample!, sec).catch(() => {}).finally(() => setBusy('')) }} /><Daily agent={sec} sample={sample} /><Peers agent={sec} /></div>
  return <div className="agd">
    {who}
    <Peers agent={agent} />
    <p className="note agd-exp">
      {T('Experience', 'الخبرة')}: <b>{ok.length}</b> {T('approved lessons', 'دروس معتمدة')} · <b>{pending.length}</b> {T('waiting for you', 'بانتظارك')}
      {agent === 'ae' ? <> · <b>{mem.rh.length}</b> {T('RFQs and offers in history', 'طلبات وعروض في السجل')}</> : <> · {T('last review', 'آخر مراجعة')}: {runs[0] ? fmt(runs[0].at, ar) : T('not yet', 'لم تتم بعد')}{d ? ` · ${d.fresh} ${T('new questions or documents since', 'أسئلة أو وثائق جديدة منذ ذلك')}` : ''}</>}
      {busy === 'review' && <> · <i>{T('reviewing what was asked…', 'يراجع ما سُئل…')}</i></>}
    </p>
    {acc.length > 0 && <p className="note">{T('Estimator accuracy on your last RFQs (inputs nobody had to change):', 'دقة المقدّر في آخر طلباتك (المدخلات التي لم تحتج تعديلًا):')} {acc.slice(-6).map(a => `${Math.round(a.est * 100)}%`).join(' → ')}</p>}

    <div className="agd-thread" aria-live="polite">
      {!thread.length && <p className="note">{agent === 'ae'
        ? T('Ask about an RFQ or a quotation, or attach your past offers and RFQs (PDF, Word, Excel, pictures). I compare the estimator\'s draft with how you quoted before and propose lessons; you approve them.', 'اسأل عن طلب عرض أو تسعيرة، أو أرفق عروضك وطلباتك السابقة (PDF وWord وExcel وصور). أقارن مسودة المقدّر بطريقة تسعيرك السابقة وأقترح دروسًا تعتمدها أنت.')
        : T('Ask, discuss, or attach documents and pictures. I answer from the academy and from what you approved, and propose corrections and new knowledge for your approval.', 'اسأل أو ناقش أو أرفق وثائق وصورًا. أجيب من الأكاديمية ومما اعتمدته، وأقترح تصحيحات ومعرفة جديدة لتعتمدها.')}</p>}
      {thread.map((m, i) => <div key={i} className={'agd-msg ' + m.role + (m.err ? ' err' : '')}>
        {m.text && <p>{m.text}</p>}
        {!!m.files?.length && <p className="note">📎 {m.files.join(', ')}</p>}
        {m.reply && !!m.reply.cites.length && <p className="note">{T('Sources', 'المصادر')}: {m.reply.cites.join(' · ')}</p>}
        {m.reply && <div className="bsx"><AddBS item={() => ({ kind: agent === 'ae' ? 'rfq' : 'ai', title: (thread[i - 1]?.text ?? '').slice(0, 100) || T('Agent answer', 'جواب الوكيل'), text: m.text, status: 'ai', srcLabel: m.reply!.cites.slice(0, 3).join(' · ') || undefined, ...(agent === 'ae' ? { conf: true } : {}) })} /></div>}
        {m.reply && m.reply.proposals.length > 0 && <p className="note">{m.reply.proposals.length} {T('proposal(s) added to "Waiting for your approval" below.', 'اقتراح أُضيف إلى «بانتظار موافقتك» أدناه.')}</p>}
        {m.reply?.offer && <div className="agd-offer">
          <b>{m.reply.offer.title}</b> {m.reply.offer.date && <small>({m.reply.offer.date})</small>}
          <div className="scroll"><table><thead><tr><th>{T('Item', 'البند')}</th><th>{T('Part number', 'رقم القطعة')}</th><th>{T('Qty', 'الكمية')}</th><th>{T('Unit price as printed', 'سعر الوحدة كما طُبع')}</th></tr></thead>
            <tbody>{m.reply.offer.lines.slice(0, 40).map((l, j) => <tr key={j}><td>{l.t}</td><td>{l.pn || '—'}</td><td>{l.qty}</td><td>{l.price ? `${l.price} ${l.cur ?? ''}` : '—'}</td></tr>)}</tbody></table></div>
          {m.reply.offer.lines.length > 40 && <p className="note">+{m.reply.offer.lines.length - 40}</p>}
          <p className="note">{T('Check the lines against your document. Saving puts them in the application engineer\'s quoting history (in this app only, without customer names).', 'طابق البنود مع وثيقتك. الحفظ يضعها في سجل التسعير لدى مهندس التطبيقات (داخل التطبيق فقط ومن دون أسماء العملاء).')}</p>
          <button className="primary" disabled={m.saved} onClick={() => saveOffer(i)}>{m.saved ? '✓ ' + T('Saved to quoting history', 'حُفظ في سجل التسعير') : T(`Save ${m.reply.offer.lines.length} lines to quoting history`, `احفظ ${m.reply.offer.lines.length} بندًا في سجل التسعير`)}</button>
        </div>}
      </div>)}
      {busy === 'chat' && <div className="agd-msg agent"><p className="note">{T('Thinking…', 'يفكر…')}</p></div>}
      <div ref={end} />
    </div>

    {sample === null ? <p className="note">{T('The agents answer when this page is open in Claude.', 'يجيب الوكلاء عندما تُفتح هذه الصفحة داخل Claude.')}</p> : <>
      <form className="agd-ask" onSubmit={e => { e.preventDefault(); send() }}>
        <textarea value={q} rows={2} onChange={e => setQ(e.target.value)} placeholder={T('Write to the agent…', 'اكتب للوكيل…')} aria-label={T('Write to the agent', 'اكتب للوكيل')}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && innerWidth >= 700) { e.preventDefault(); send() } }} />
        <div className="agd-btns">
          <button type="button" onClick={() => fileIn.current?.click()} aria-label={T('Attach files or pictures', 'أرفق ملفات أو صورًا')}>📎 {T('Attach', 'إرفاق')}</button>
          <button className="primary" disabled={!!busy || !sample || (!q.trim() && !files.length)}>{T('Send', 'إرسال')}</button>
        </div>
        <input ref={fileIn} type="file" multiple hidden accept=".pdf,.docx,.xlsx,.xls,.csv,.txt,image/*" onChange={e => { const add = Array.from(e.target.files ?? []); setFiles(f => [...f, ...add].slice(0, 6)); e.target.value = '' }} />
      </form>
      {!!files.length && <div className="chips">{files.map((f, i) => <span className="chip" key={i}>{f.name} <button className="agd-x" aria-label={T('Remove', 'إزالة')} onClick={() => setFiles(files.filter((_, j) => j !== i))}>×</button></span>)}</div>}
      <div className="kids">{sugg.map(s => <button key={s} disabled={!!busy || !sample} onClick={() => send(s)}>{s}</button>)}</div>
      <p className="note">{T('Files stay in your browser; only the agent\'s answer, approved lessons and the item lines you save are kept.', 'تبقى الملفات في متصفحك؛ يُحفظ فقط جواب الوكيل والدروس المعتمدة وبنود العروض التي تحفظها.')}
        {sec && <> <button className="ghost agd-small" disabled={!!busy || !sample} onClick={() => { setBusy('review'); review(sample!, sec).catch(() => {}).finally(() => setBusy('')) }}>{T('Review questions now', 'راجع الأسئلة الآن')}</button></>}
        {thread.length > 0 && <> <button className="ghost agd-small" onClick={() => put([])}>{T('Clear discussion', 'امسح النقاش')}</button></>}</p>
    </>}

    <h3 className="agd-h">{T('Waiting for your approval', 'بانتظار موافقتك')} ({pending.length})</h3>
    {!pending.length && <p className="note">{T('Nothing waiting. Proposals from discussions and reviews appear here.', 'لا شيء بالانتظار. تظهر هنا الاقتراحات من النقاشات والمراجعات.')}</p>}
    {pending.slice(0, 20).map(n => <Note key={n.id} n={n} ar={ar} edit={edit[n.id]} setEdit={v => setEdit(e => ({ ...e, [n.id]: v }))}
      onOk={() => decide(n.id, 'ok', edit[n.id])} onNo={() => decide(n.id, 'no')} />)}
    {ok.length > 0 && <details className="agd-learned"><summary>{T('What this agent has learned', 'ما تعلّمه هذا الوكيل')} ({ok.length})</summary>
      <ul>{ok.map(n => <li key={n.id}><small className="pill">{KIND[n.kind]?.[ar ? 1 : 0]}</small> <b>{n.target}</b>: {n.text} <button className="ghost agd-small" onClick={() => forgetNote(n.id)}>{T('Forget', 'انسَ')}</button></li>)}</ul>
    </details>}
  </div>
}

const STATUS: Record<string, [string, string]> = { queued: ['waiting', 'بالانتظار'], working: ['working on it now', 'يعمل عليها الآن'], done: ['written into the page', 'كُتبت في الصفحة'], failed: ['could not finish', 'لم يكتمل'] }
// A section agent is a knowledge engineer, not a chatbot: this shows what it received, what it is doing,
// which pages it improved, and what waits for the user's approval.
function AgentWork({ agent, sample, pending, ok, edit, setEdit, busy, onReview }: { agent: SecId; sample: SampleFn | null | undefined; pending: AgentNote[]; ok: AgentNote[]; edit: Record<string, string>; setEdit: (f: (e: Record<string, string>) => Record<string, string>) => void; busy: string; onReview: () => void }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const T = (en: string, a: string) => (ar ? a : en)
  const mem = useMemory()
  const xs = mem.xp.filter(x => x.agent === agent).sort((a, b) => b.at - a.at)
  const ups = mem.up.filter(u => u.agent === agent && u.live).sort((a, b) => b.at - a.at)
  const held = ups.flatMap(u => u.sec.blocks.filter(b => u.held.includes(b.id) && !u.okd.includes(b.id)).map(b => ({ u, b })))
  const now = xs.find(x => x.status === 'working')
  const queued = xs.filter(x => x.status === 'queued').length
  const name = ENGINEER[agent][ar ? 1 : 0]
  return <>
    <p className="agd-role">{T(`The ${name} does not chat. Ask Claude anywhere in the academy; when a discussion is worth keeping, press "✓ Add to Agent Experience". The agent then analyses the conversation, verifies it against the academy's references and the web, and writes it into that page as a new version: restructured, with checked part numbers, illustrations, links and a mind map. Safety and certification statements wait for your approval, and every version can be restored.`,
      `${name} لا يدردش. اسأل Claude في أي مكان في الأكاديمية؛ وعندما يستحق النقاش الحفظ اضغط «✓ أضف إلى خبرة الوكيل». عندها يحلل الوكيل المحادثة ويتحقق منها مقابل مراجع الأكاديمية والويب، ويكتبها في تلك الصفحة كنسخة جديدة: مُعاد هيكلتها مع أرقام قطع متحقق منها ورسوم وروابط وخريطة ذهنية. تنتظر بيانات السلامة والشهادات موافقتك، ويمكن استعادة أي نسخة.`)}</p>
    <p className="agd-now" role="status">{now ? <>⚙ {T('Working now', 'يعمل الآن')}: <b>{now.title}</b> — {T('verifying and writing it into the page…', 'يتحقق ويكتبها في الصفحة…')}</> : queued ? <>⏳ {queued} {T('conversation(s) waiting', 'محادثة بالانتظار')} {sample && !isRunning() && <button className="ghost agd-small" onClick={() => runQueue(sample, true).catch(() => {})}>{T('Start now', 'ابدأ الآن')}</button>}</> : <>✓ {T('Idle: nothing waiting.', 'متفرغ: لا شيء بالانتظار.')}</>}
      {' · '}<b>{xs.length}</b> {T('conversations received', 'محادثات مستلمة')} · <b>{ups.length}</b> {T('pages improved', 'صفحات حُسّنت')}</p>

    <h3 className="agd-h">{T('Waiting for your approval', 'بانتظار موافقتك')} ({held.length + pending.length})</h3>
    {!held.length && !pending.length && <p className="note">{T('Nothing waiting.', 'لا شيء بالانتظار.')}</p>}
    {held.map(({ u, b }) => <div className="agd-note" key={u.id + b.id}>
      <p><small className="pill">{T('safety / certification', 'سلامة / شهادة')}</small> <a href={u.href}><b>{u.title}</b></a> · {b.h}</p>
      <p>{b.text ?? [...(b.items ?? []), ...(b.rows ?? []).map(r => r.join(': '))].join(' · ')}</p>
      {!!b.refs?.length && <p className="note">{T('Sources', 'المصادر')}: {b.refs.join(' · ')}</p>}
      <div className="agd-btns"><button className="primary" onClick={() => approveBlock(u.id, b.id, true)}>{T('Approve', 'اعتمد')}</button><button onClick={() => approveBlock(u.id, b.id, false)}>{T('Remove', 'احذف')}</button></div>
    </div>)}
    {pending.slice(0, 20).map(n => <Note key={n.id} n={n} ar={ar} edit={edit[n.id]} setEdit={v => setEdit(e => ({ ...e, [n.id]: v }))} onOk={() => decide(n.id, 'ok', edit[n.id])} onNo={() => decide(n.id, 'no')} />)}

    <h3 className="agd-h">{T('Pages this agent improved', 'صفحات حسّنها هذا الوكيل')} ({ups.length})</h3>
    {!ups.length && <p className="note">{T('None yet. They appear here after the first approved conversation.', 'لا شيء بعد. تظهر هنا بعد أول محادثة معتمدة.')}</p>}
    <ul className="agd-list">{ups.map(u => <li key={u.id}><a href={u.href}><b>{u.title}</b></a> <small>· v{u.v} · {fmt(u.at, ar)}</small><br /><small>{u.summary}</small></li>)}</ul>

    <h3 className="agd-h">{T('Conversations received', 'المحادثات المستلمة')} ({xs.length})</h3>
    {!xs.length && <p className="note">{T('No approved conversation yet.', 'لا محادثة معتمدة بعد.')}</p>}
    <ul className="agd-list">{xs.slice(0, 30).map(x => <li key={x.id} className={'st-' + x.status}>
      <b>{x.title}</b> <small>· {fmt(x.at, ar)} · {x.turns.length} {T('messages', 'رسائل')} · {STATUS[x.status][ar ? 1 : 0]}</small>
      {x.note && <><br /><small>{x.note}</small></>}
      <div className="agd-btns">
        {x.status === 'done' && <a className="btn ghost agd-small" href={x.href}>{T('Open the page', 'افتح الصفحة')}</a>}
        {x.status === 'failed' && sample && <button className="ghost agd-small" onClick={() => setExperience(x.id, { status: 'queued', note: undefined, doneAt: undefined, tries: 0 }).then(() => runQueue(sample, true))}>{T('Try again', 'أعد المحاولة')}</button>}
        {x.status !== 'working' && <button className="ghost agd-small" onClick={() => forgetExperience(x.id)}>{T('Delete the conversation', 'احذف المحادثة')}</button>}
      </div>
    </li>)}</ul>

    <p className="note">{T('Also: the agent can look over questions that were rated down or corrected, and propose fixes.', 'وأيضًا: يمكن للوكيل مراجعة الأسئلة التي قُيّمت سلبًا أو صُحّحت واقتراح تصويبات.')} <button className="ghost agd-small" disabled={!!busy || !sample} onClick={onReview}>{busy === 'review' ? T('Reviewing…', 'يراجع…') : T('Review questions now', 'راجع الأسئلة الآن')}</button></p>
    {ok.length > 0 && <details className="agd-learned"><summary>{T('Approved notes', 'ملاحظات معتمدة')} ({ok.length})</summary>
      <ul>{ok.map(n => <li key={n.id}><small className="pill">{KIND[n.kind]?.[ar ? 1 : 0]}</small> <b>{n.target}</b>: {n.text} <button className="ghost agd-small" onClick={() => forgetNote(n.id)}>{T('Forget', 'انسَ')}</button></li>)}</ul>
    </details>}
  </>
}

function Note({ n, ar, edit, setEdit, onOk, onNo }: { n: AgentNote; ar: boolean; edit?: string; setEdit: (v: string) => void; onOk: () => void; onNo: () => void }) {
  const T = (en: string, a: string) => (ar ? a : en)
  return <div className="agd-note">
    <p><small className="pill">{KIND[n.kind]?.[ar ? 1 : 0]}</small> <b>{n.target}</b> <small>· {T('confidence', 'الثقة')} {Math.round(n.conf * 100)}%</small></p>
    {edit === undefined ? <p>{n.text}</p> : <textarea rows={3} value={edit} onChange={e => setEdit(e.target.value)} aria-label={T('Edit before approving', 'عدّل قبل الاعتماد')} />}
    {n.why && <p className="note">{T('Why', 'السبب')}: {n.why}</p>}
    {!!n.evid.length && <p className="note">{T('Evidence', 'الدليل')}: {n.evid.join(' · ')}</p>}
    {n.kind === 'lesson' && n.field && <p className="note">{T('Applies to', 'ينطبق على')}: {n.engine} · {n.field} = {n.value}</p>}
    <div className="agd-btns">
      <button className="primary" onClick={onOk}>{T('Approve', 'اعتمد')}</button>
      <button onClick={() => setEdit(edit ?? n.text)} disabled={edit !== undefined}>{T('Edit', 'عدّل')}</button>
      <button onClick={onNo}>{T('Reject', 'ارفض')}</button>
    </div>
  </div>
}

// the section manager's daily research: what it looked at, what it found, and a button to run it now
function Daily({ agent, sample }: { agent: SecId; sample: SampleFn | null | undefined }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const T = (en: string, a: string) => (ar ? a : en)
  useMemory()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const runs = researchRuns().filter(r => r.agent === agent).slice(0, 8)
  const go = async () => {
    if (!sample || busy || isResearching()) return
    setBusy(true); setErr('')
    try { const web = await sample.limits().then(l => !!l?.webSearch, () => false); const n = await research(sample, agent, { lang, web }); if (n) runQueue(sample, web).catch(() => {}) }
    catch { setErr(T('The research could not finish: try again later.', 'تعذر إكمال البحث: حاول لاحقًا.')) }
    finally { setBusy(false) }
  }
  return <section className="agd-daily">
    <h3 className="agd-h">{T('Daily research', 'البحث اليومي')}</h3>
    <p className="note">{T(`Once a day, on the first open of the academy in Claude, the ${ENGINEER[agent][0]} takes the ${DAILY_PAGES} pages of its section researched longest ago and searches the web for new information, updates and corrections, and for ways to make each page clearer. What it finds is written into the page with the teal highlight and "From the section manager's daily research"; safety, certification and technical values from the web wait for your approval. It cannot run while the academy is closed.`,
      `مرة في اليوم، عند أول فتح للأكاديمية داخل Claude، يأخذ ${ENGINEER[agent][1]} أقدم ${DAILY_PAGES} صفحات بحثًا في قسمه ويبحث على الشبكة عن معلومات جديدة وتحديثات وتصحيحات، وعن طرق تجعل كل صفحة أوضح. ما يجده يُكتب في الصفحة بالتظليل الفيروزي و«من البحث اليومي لمدير القسم»؛ أما السلامة والاعتماد والقيم الفنية من الشبكة فتنتظر موافقتك. لا يمكنه العمل والأكاديمية مغلقة.`)}</p>
    <p className="note">{researchDue(agent) ? T('Due now.', 'مستحق الآن.') : T('Done for today.', 'تم لليوم.')} <button className="ghost agd-small" disabled={!sample || busy || isResearching()} onClick={go}>{busy ? T('Researching…', 'يبحث…') : T('Research now', 'ابحث الآن')}</button></p>
    {err && <p className="err">{err}</p>}
    {runs.length > 0 && <ul className="agd-runs">{runs.map(r => <li key={r.id}><small>{fmt(r.at, ar)}</small> {r.note.replace(/^research\s+\S+\s*/, '')} {r.made > 0 && <b>· {r.made} {T('findings', 'نتائج')}</b>}</li>)}</ul>}
  </section>
}

// what this agent learned from the others, and what it taught them (each lesson keeps where it came from)
function Peers({ agent }: { agent: AgentId }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const T = (en: string, a: string) => (ar ? a : en)
  const mem = useMemory()
  const got = mem.ag.filter(n => n.agent === agent && n.why.startsWith('taught by') && n.status !== 'no').sort((a, b) => b.at - a.at)
  const gave = mem.ar.filter(r => r.agent === agent && r.note.startsWith('taught xp:')).reduce((m, r) => m + r.made, 0)
  return <section className="agd-peers">
    <h3 className="agd-h">{T('Learned from the other agents', 'تعلّمه من الوكلاء الآخرين')} ({got.length})</h3>
    <p className="note">{T(`The agents teach each other. After every conversation you approve, and after each day's research, the agent that wrote it tells the others what they should learn: the Oil & Gas manager learns the actual equipment of a real facility, the product managers learn the applications, the RFQ application engineer learns quantity logic to judge whether an inquiry is complete, and HAZEL learns what makes a facility an opportunity and how large. Lessons from a conversation you approved are learned at once; safety, certification and technical values, web research, and every lesson for the RFQ side wait for your approval above. ${peerName(agent, false)} has taught the others ${gave} lessons so far.`,
      `يعلّم الوكلاء بعضهم بعضًا. بعد كل محادثة تعتمدها وبعد بحث كل يوم، يخبر الوكيل الذي كتبها الآخرين بما ينبغي أن يتعلّموه: يتعلّم مدير النفط والغاز المعدات الفعلية لمنشأة حقيقية، ويتعلّم مديرا المنتجات التطبيقات، ويتعلّم مهندس التطبيقات منطق الكميات ليحكم إن كان الطلب مكتملًا، وتتعلّم HAZEL ما يجعل المنشأة فرصة وما حجمها. الدروس من محادثة اعتمدتها تُتعلَّم فورًا؛ أما السلامة والاعتماد والقيم الفنية وبحث الشبكة وكل درس لجانب طلبات العروض فتنتظر موافقتك أعلاه. علّم ${peerName(agent, true)} الآخرين ${gave} درسًا حتى الآن.`)}</p>
    {got.length > 0 && <ul className="agd-runs">{got.slice(0, 12).map(n => <li key={n.id}>{n.status === 'pending' && <b>⏳ </b>}{n.text} <small>· {n.why.replace(/^taught by the /, ar ? 'من ' : 'from the ').slice(0, 160)}</small></li>)}</ul>}
  </section>
}
