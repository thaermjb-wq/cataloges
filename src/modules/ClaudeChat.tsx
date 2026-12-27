// The Claude chat: one continuous conversation per subject, available on every page (the ✦ button in the top
// bar, and "Ask Claude about this" on chapters, product families and items) and inline on each Ask page.
// Claude knows what is being studied. "Add to Agent Experience" is the explicit approval that hands the
// conversation to the section's knowledge agent, which writes it into the academy page (see lib/claude.ts).
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '../i18n'
import { getCapability, type SampleFn } from '../lib/teacher'
import { learnQA, setExperience, useMemory, type Experience } from '../lib/memory'
import { askClaude, ENGINEER, runDaily, runQueue, scrub, submitExperience, type CAnswer, type CTurn } from '../lib/claude'
import AgentProgress from './AgentProgress'
import { CHAT_EVENT, currentFocus, deepList, ovList, secName, takeOpen, useFocus, type Focus } from '../lib/focus'
import AnsVisuals, { visualsNote } from './AnsVisuals'
import AnsLesson from './AnsLesson'
import { readRfqFile } from '../lib/rfqRead'
import { retrieve } from '../content/knowledge'
import AddBS from './AddBS'
import Md from './Md'

export type Msg = CTurn & { a?: CAnswer; err?: boolean; at: number }
// sent: how many messages were already added to Agent Experience; title/href/sec name the page for the History tab
export type Thread = { msgs: Msg[]; sent: number; title?: string; href?: string; sec?: string }
export const KEY = (k: string) => 'exa-cc:' + k
const load = (k: string): Thread => { try { const v = JSON.parse(localStorage.getItem(KEY(k)) ?? 'null'); return v && Array.isArray(v.msgs) ? v : { msgs: [], sent: 0 } } catch { return { msgs: [], sent: 0 } } }
const save = (k: string, t: Thread) => { try { localStorage.setItem(KEY(k), JSON.stringify({ ...t, msgs: t.msgs.slice(-60) })) } catch { /* storage full */ } }
const fmt = (t: number, ar: boolean) => new Date(t).toLocaleString(ar ? 'ar' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

const TX = {
  en: {
    claude: 'Claude', studying: 'Studying', ph: 'Ask anything about this subject: principles, selection, standards, part numbers, comparisons…', send: 'Send', stop: 'Stop', attach: 'Attach', web: 'Use the web for the latest information',
    thinking: 'Claude is thinking with the whole academy…', newc: 'New conversation', empty: 'Ask a first question. Claude answers with the most capable model, using the whole academy (library, approved conversations, agent-updated pages), the web and your files, and knows the page you are studying. Keep asking follow-ups, challenge the answer, ask for examples or comparisons.',
    offline: 'Claude answers when this page is open in Claude. Until then, here are the academy passages that match:', figs: 'Illustrations', links: 'Study it further', pns: 'Part numbers, checked against the catalogue data',
    ok: 'found', fam: 'family code only — confirm the full number', unk: 'not found in the catalogue data — confirm', webp: 'Web pages used', cites: 'Relied on', next: 'Go deeper',
    add: '✓ Add to Agent Experience', addWhat: (n: number, a: string) => `Hands these ${n} messages to the ${a}. It verifies them and writes the knowledge into this page as a new version you can review and undo.`,
    added: (a: string) => `Sent to the ${a}.`, nothingNew: 'Already added. Ask more, then add again.', status: { queued: 'waiting for the agent', working: 'the agent is verifying and writing it into the page…', done: 'written into the page', failed: 'the agent could not finish' } as Record<Experience['status'], string>,
    open: 'Open the updated page', retry: 'Try again', sentList: 'Added to Agent Experience', close: 'Close', err: 'Claude could not answer now: ',
  },
  ar: {
    claude: 'Claude', studying: 'تدرس الآن', ph: 'اسأل أي شيء عن هذا الموضوع: المبادئ والاختيار والمعايير وأرقام القطع والمقارنات…', send: 'إرسال', stop: 'إيقاف', attach: 'إرفاق', web: 'استخدم الويب لأحدث المعلومات',
    thinking: 'يفكر Claude بكل ما في الأكاديمية…', newc: 'محادثة جديدة', empty: 'اطرح سؤالك الأول. يجيب Claude بأقوى نموذج، مستخدمًا الأكاديمية كلها (المكتبة والمحادثات المعتمدة والصفحات المحدّثة) والويب وملفاتك، ويعرف الصفحة التي تدرسها. تابع بالأسئلة، وناقش الجواب، واطلب أمثلة أو مقارنات.',
    offline: 'يجيب Claude عندما تُفتح هذه الصفحة داخل Claude. إلى ذلك الحين، هذه مقاطع الأكاديمية المطابقة:', figs: 'رسوم توضيحية', links: 'تعمّق في دراسته', pns: 'أرقام القطع، مطابقة مع بيانات الكتالوج',
    ok: 'موجود', fam: 'رمز العائلة فقط — أكّد الرقم الكامل', unk: 'غير موجود في بيانات الكتالوج — للتأكيد', webp: 'صفحات الويب المستخدمة', cites: 'اعتمد على', next: 'تعمّق أكثر',
    add: '✓ أضف إلى خبرة الوكيل', addWhat: (n: number, a: string) => `يسلّم هذه الرسائل (${n}) إلى ${a}. يتحقق منها ويكتب المعرفة في هذه الصفحة كنسخة جديدة يمكنك مراجعتها والتراجع عنها.`,
    added: (a: string) => `أُرسلت إلى ${a}.`, nothingNew: 'أُضيفت بالفعل. اسأل المزيد ثم أضف مجددًا.', status: { queued: 'بانتظار الوكيل', working: 'الوكيل يتحقق ويكتبها في الصفحة…', done: 'كُتبت في الصفحة', failed: 'لم يتمكن الوكيل من الإكمال' } as Record<Experience['status'], string>,
    open: 'افتح الصفحة المحدّثة', retry: 'أعد المحاولة', sentList: 'أُضيف إلى خبرة الوكيل', close: 'إغلاق', err: 'تعذر على Claude الإجابة الآن: ',
  },
}

let sampleP: Promise<SampleFn | null> | null = null
const getSample = () => (sampleP ??= getCapability<SampleFn>('sample'))

export function Chat({ focus, inline, first, onFirst }: { focus: Focus; inline?: boolean; first?: string; onFirst?: () => void }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const t = TX[lang]
  const mem = useMemory()
  const [sample, setSample] = useState<SampleFn | null | undefined>(undefined)
  const [webOK, setWebOK] = useState(false)
  const [useWeb, setUseWeb] = useState(true)
  const [th, setTh] = useState<Thread>(() => load(focus.key))
  const [q, setQ] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const ctl = useRef<AbortController | null>(null)
  const fileIn = useRef<HTMLInputElement>(null)
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { getSample().then(s => { setSample(() => s); s?.limits().then(l => setWebOK(!!l?.webSearch)).catch(() => {}) }) }, [])
  useEffect(() => { setTh(load(focus.key)); setNote('') }, [focus.key])
  const put = (x: Thread) => { setTh(x); save(focus.key, { ...x, title: focus.title, href: focus.href, sec: focus.sec }) }
  const agentN = ENGINEER[focus.sec][ar ? 1 : 0]
  const mk = focus.sec === 'mi' // Section 4: the button updates the Section Manager's register

  async function send(text = q) {
    if (busy || (!text.trim() && !files.length)) return
    const fs = files
    const turn: Msg = { r: 'u', t: text.trim(), files: fs.map(f => f.name), at: Date.now() }
    const before = th.msgs
    const next = { ...th, msgs: [...before, turn] }
    put(next); setQ(''); setFiles([]); setNote('')
    if (!sample) { put({ ...next, msgs: [...next.msgs, offline(turn.t)] }); return }
    setBusy(true)
    const c = new AbortController(); ctl.current = c
    setTimeout(() => end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 50)
    try {
      const read = await Promise.all(fs.map(f => readRfqFile(f, 4).catch(() => null)))
      const docs = read.filter((r): r is NonNullable<typeof r> => !!r && r.kind !== 'image').map(r => ({ name: r.name, text: r.text }))
      const imgs = [...fs.filter(f => f.type.startsWith('image/')), ...read.flatMap(r => (r && r.kind !== 'image' ? r.images : []))].slice(0, 6)
      const a = await askClaude(sample, { lang, focus, turns: before, q: turn.t, files: docs, images: imgs, web: webOK && useWeb, signal: c.signal })
      put({ ...next, msgs: [...next.msgs, { r: 'c', t: a.answer, a, at: Date.now() }] })
      // the portal remembers: this answer joins the academy's earlier answers that the next questions build on
      if (a.answer.trim()) learnQA({ q: turn.t.slice(0, 400), a: a.answer, product: focus?.key ?? 'general', lang, tiers: ['resources', ...(a.web.length ? ['web'] : [])], sources: a.web }).catch(() => {})
    } catch (e) {
      const code = (e as { code?: string; name?: string })?.code ?? (e as { name?: string })?.name
      if (code === 'cancelled' || code === 'AbortError') put(next)
      else put({ ...next, msgs: [...next.msgs, { r: 'c', t: t.err + String((e as Error)?.message ?? code ?? e).slice(0, 200), err: true, at: Date.now() }] })
    } finally { setBusy(false); ctl.current = null; setTimeout(() => end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 80) }
  }
  function offline(question: string): Msg {
    const cs = retrieve(question + ' ' + focus.title, { product: '', variant: -1, lang, budget: 6000 }).filter(c => c.lang === lang).slice(0, 3)
    return { r: 'c', t: t.offline + '\n\n' + cs.map(c => `**${c.title}**\n${c.text.slice(0, 600)}`).join('\n\n'), err: true, at: Date.now() }
  }
  // the first question passed in (from "Ask Claude about this") is asked once the capability is known
  useEffect(() => { if (first && sample !== undefined && !busy) { onFirst?.(); send(first) } }, [first, sample]) // eslint-disable-line react-hooks/exhaustive-deps

  const answered = th.msgs.filter(m => m.r === 'c' && !m.err)
  const fresh = th.msgs.slice(th.sent).filter(m => !m.err)
  const canAdd = fresh.some(m => m.r === 'c') && sample
  const [saving, setSaving] = useState(false)
  async function addXp() {
    if (saving) return
    if (!canAdd) { setNote(t.nothingNew); return }
    setSaving(true)
    const turns = th.msgs.filter(m => !m.err).map(m => ({ r: m.r, t: scrub(m.t) + (m.files?.length ? `\n[attached: ${m.files.join(', ')}]` : '') + (m.a ? visualsNote(m.a) : '') }))
    try {
      put({ ...th, sent: th.msgs.length })
      await submitExperience(sample, webOK, { agent: focus.sec, target: focus.key, title: focus.title, href: focus.href, lang, turns, page: focus.text?.slice(0, 12000), deep: deepList(focus.key), ov: ovList(focus.key) })
      setNote(t.added(agentN))
    } catch (e) { put({ ...th, sent: 0 }); setNote(String((e as Error)?.message ?? e).slice(0, 160)) } finally { setSaving(false) }
  }
  const mine = useMemo(() => mem.xp.filter(x => x.target === focus.key).sort((a, b) => b.at - a.at).slice(0, 5), [mem.xp, focus.key])

  return <div className={'cc' + (inline ? ' cc-inline' : '')}>
    <p className="cc-ctx"><span>{t.studying}:</span> <b>{focus.title}</b> {focus.kind !== 'section' && <small>· {secName(focus.sec, ar)}</small>}</p>
    <div className="cc-thread" aria-live="polite">
      {!th.msgs.length && <p className="note">{t.empty}</p>}
      {th.msgs.map((m, i) => <div key={i} className={'cc-msg ' + (m.r === 'u' ? 'u' : 'c') + (m.err ? ' err' : '')}>
        {m.r === 'u' ? <p>{m.t}{m.files?.length ? <small className="note"> 📎 {m.files.join(', ')}</small> : null}</p> : <>
          {m.a?.sections?.length ? <AnsLesson short={m.a.short} sections={m.a.sections} lang={lang} title={th.msgs[i - 1]?.t.slice(0, 90) || m.a.sections[0].h} uid={'c' + m.at} /> : <Md text={m.t} />}
          {m.a && <Extras a={m.a} lang={lang} t={t} onAsk={send} busy={busy} last={i === th.msgs.length - 1} />}
          {m.a && <div className="bsx"><AddBS item={() => ({ kind: 'ai', title: (th.msgs[i - 1]?.t ?? '').slice(0, 100) || focus.title, text: m.t, status: 'ai', srcLabel: 'Claude · ' + focus.title })} /></div>}
        </>}
        {i >= th.sent - 1 && i < th.sent && th.sent > 0 && <p className="cc-sent">✓ {t.sentList}</p>}
      </div>)}
      {busy && <div className="cc-msg c"><p className="note cc-wait">{t.thinking}</p></div>}
      <div ref={end} />
    </div>
    <form className="cc-ask" onSubmit={e => { e.preventDefault(); send() }}>
      <textarea value={q} rows={2} onChange={e => setQ(e.target.value)} placeholder={t.ph} aria-label={t.ph}
        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && innerWidth >= 700) { e.preventDefault(); send() } }} />
      <div className="cc-btns">
        {webOK && <label className="cc-web" title={t.web}><input type="checkbox" checked={useWeb} onChange={e => setUseWeb(e.target.checked)} /> 🌐 Web</label>}
        <button type="button" onClick={() => fileIn.current?.click()} disabled={!sample} aria-label={t.attach}>📎 {t.attach}</button>
        {busy ? <button type="button" onClick={() => ctl.current?.abort()}>{t.stop}</button> : <button className="primary" disabled={!q.trim() && !files.length}>{t.send}</button>}
      </div>
      <input ref={fileIn} type="file" multiple hidden accept=".pdf,.docx,.xlsx,.xls,.csv,.txt,image/*" onChange={e => { const add = Array.from(e.target.files ?? []); setFiles(f => [...f, ...add].slice(0, 6)); e.target.value = '' }} />
      {!!files.length && <div className="chips">{files.map((f, i) => <span className="chip" key={i}>{f.name} <button type="button" className="agd-x" aria-label="×" onClick={() => setFiles(files.filter((_, j) => j !== i))}>×</button></span>)}</div>}
    </form>
    <div className="cc-xp">
      <button className="primary cc-add" disabled={!answered.length || !sample || saving} onClick={addXp}>{saving ? '…' : mk ? (ar ? '✓ حدّث المدير' : '✓ Update the Manager') : t.add}</button>
      <button className="ghost" disabled={!th.msgs.length || busy} onClick={() => { put({ msgs: [], sent: 0 }); setNote('') }}>{t.newc}</button>
      <p className="note">{note || (mk ? (ar ? `يسلّم هذه الرسائل (${fresh.length}) إلى ${agentN}: يصحّح السجل أو يوضحه أو يضيف إليه من أدلتك. تفاصيل الاجتماعات تبقى ملاحظات داخلية لا تُصدَّر.` : `Hands these ${fresh.length} messages to the ${agentN}: it amends, corrects, clarifies or adds to the register from your evidence. Meeting details stay internal notes and are never exported.`) : t.addWhat(fresh.length, agentN))}</p>
      {mine.length > 0 && <ul className="cc-xps">{mine.map(x => <li key={x.id} className={'st-' + x.status}>
        <span>{fmt(x.at, ar)} · {ENGINEER[x.agent][ar ? 1 : 0]}: <b>{mk && x.status === 'done' ? (ar ? 'حُدّث السجل' : 'register updated') : mk && x.status === 'working' ? (ar ? 'المدير يراجع أدلتك…' : 'the Manager is reviewing your evidence…') : t.status[x.status]}</b></span>
        {x.status === 'done' && x.note && <small>{x.note}</small>}
        {x.status === 'failed' && <><small>{x.note}</small> <button className="ghost agd-small" onClick={() => { setExperience(x.id, { status: 'queued', note: undefined, doneAt: undefined, tries: 0 }).then(() => sample && runQueue(sample, webOK)) }}>{t.retry}</button></>}
        {x.status === 'done' && <a className="agd-small" href={x.href} onClick={() => window.dispatchEvent(new Event('exa-claude-close'))}>{t.open}</a>}
      </li>)}</ul>}
    </div>
  </div>
}

function Extras({ a, lang, t, onAsk, busy, last }: { a: CAnswer; lang: 'en' | 'ar'; t: (typeof TX)['en']; onAsk: (q: string) => void; busy: boolean; last: boolean }) {
  return <>
    {!a.sections?.length && <AnsVisuals figs={a.figs} anim={a.anim} map={a.map} lang={lang} title={a.map?.t ?? ''} />}
    {a.pns.length > 0 && <div className="cc-pns"><b>{t.pns}</b><ul>{a.pns.map(p => <li key={p.pn} className={'pn-' + p.st}>
      <code>{p.pn}</code> {p.st === 'ok' ? '✓' : p.st === 'family' ? '≈' : '✕'} <small>{p.st === 'ok' ? t.ok : p.st === 'family' ? t.fam : t.unk}{p.where ? ' · ' + p.where : ''}</small>
      {p.href && <> <a href={p.href} onClick={() => window.dispatchEvent(new Event('exa-claude-close'))}>→</a></>}</li>)}</ul></div>}
    {a.links.length > 0 && <p className="cc-links"><b>{t.links}:</b> {a.links.map(l => <a key={l.id} href={l.href} onClick={() => window.dispatchEvent(new Event('exa-claude-close'))}>{l.t}</a>)}</p>}
    {a.web.length > 0 && <p className="note">{t.webp}: {a.web.map(w => <a key={w.url} href={w.url} target="_blank" rel="noopener noreferrer">{w.title}</a>)}</p>}
    {a.cites.length > 0 && <p className="note">{t.cites}: {a.cites.join(' · ')}</p>}
    {last && a.next.length > 0 && <div className="kids cc-next"><span className="note">{t.next}:</span>{a.next.map(s => <button key={s} disabled={busy} onClick={() => onAsk(s)}>{s}</button>)}</div>}
  </>
}

// The chat as a panel over any page, plus the runner that lets the agents finish queued work while the app is open.
export default function ClaudeHub() {
  const { lang } = useLang()
  const t = TX[lang]
  const [open, setOpen] = useState(false)
  const [first, setFirst] = useState<string | undefined>()
  const focus = useFocus(lang)
  const mem = useMemory()
  useEffect(() => {
    const on = () => { const p = takeOpen(); setFirst(p?.q); setOpen(true) }
    const off = () => setOpen(false)
    if (takeOpen()) setOpen(true)
    addEventListener(CHAT_EVENT, on); addEventListener('exa-claude-close', off)
    return () => { removeEventListener(CHAT_EVENT, on); removeEventListener('exa-claude-close', off) }
  }, [])
  // queued conversations: the agent writes them in while the app is open
  const [tick, setTick] = useState(0)
  useEffect(() => { const i = setInterval(() => setTick(x => x + 1), 60000); return () => clearInterval(i) }, [])
  // jobs waiting, and jobs left "working" by an app that was closed mid-way (taken up again after 3 minutes)
  const waiting = mem.mode !== 'loading' && mem.xp.some(x => x.status === 'queued' || (x.status === 'working' && (x.startAt ?? x.at) < Date.now() - 3 * 60000)) ? 1 + (tick % 1000) : 0
  useEffect(() => {
    if (!waiting) return
    getSample().then(s => { if (s) s.limits().then(l => runQueue(s, !!l?.webSearch), () => runQueue(s, false)).catch(() => {}) })
  }, [waiting])
  // the section managers' daily round: research for Oil & Gas, Ex products and Cable tray, and HAZEL's market hunt,
  // once a day on the first open in Claude (the academy cannot work while it is closed)
  useEffect(() => {
    if (mem.mode === 'loading') return
    let on = true
    getSample().then(async s => { if (!s || !on) return
      const web = await s.limits().then(l => !!l?.webSearch, () => false)
      runDaily(s, web, lang).catch(() => {})
      import('../lib/market').then(m => m.dailyHunt(s)).catch(() => {})
    })
    return () => { on = false }
  }, [mem.mode === 'loading']) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [open])
  if (!open) return <AgentProgress />
  const f = focus ?? currentFocus(lang) ?? { key: 'sec:ex', title: lang === 'ar' ? 'الأكاديمية' : 'The academy', sec: 'ex' as const, href: location.hash || '#ex/learn', kind: 'section' }
  return <div className="cc-back" onClick={e => { if (e.target === e.currentTarget) setOpen(false) }}>
    <div className="cc-panel" role="dialog" aria-modal="true" aria-label={t.claude}>
      <header className="cc-head"><b>✦ {t.claude}</b><button className="ib" aria-label={t.close} onClick={() => setOpen(false)}>✕</button></header>
      <Chat key={f.key} focus={f} first={first} onFirst={() => setFirst(undefined)} />
    </div>
  </div>
}
