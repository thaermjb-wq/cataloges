// The MRO desk of the application engineer, on the Ex products RFQ page. Paste an inquiry (and photos of it, of
// the offer or of catalogue pages): the engineer checks the portal first, then discusses it with Claude, shows the
// replacement paths with their evidence, keeps the case in its memory, and passes the lessons to the section
// manager, who places them in the product's knowledge (with your approval, as for any page update).
import { useEffect, useRef, useState } from 'react'
import { getCapability, type SampleFn } from '../lib/teacher'
import { forgetCase, useMemory, type MCase, type XTurn } from '../lib/memory'
import { investigate, keepCase, portalCheck, scrubCase, sendToManager, XREF_TOOL, type Draft, type Portal } from '../lib/mro'

const PK: Record<string, [string, string]> = { like: ['Like-for-like', 'المثيل'], retrofit: ['Retrofit (keep the housing)', 'تحديث مع إبقاء الغلاف'], new: ['New current product', 'منتج حالي جديد'], other: ['Other', 'أخرى'] }
const ST: Record<MCase['status'], [string, string]> = { current: ['current', 'متاح حاليًا'], obsolete: ['discontinued', 'متوقف'], superseded: ['superseded', 'مستبدل'], 'third-party': ['not a supplier item', 'ليس من منتجات المورد'], unknown: ['to confirm', 'يُؤكد'] }

export default function MroDesk({ lang }: { lang: 'en' | 'ar' }) {
  const ar = lang === 'ar', T = (en: string, a: string) => (ar ? a : en)
  const mem = useMemory()
  const [sample, setSample] = useState<SampleFn | null | undefined>(undefined)
  const [inq, setInq] = useState('')
  const [imgs, setImgs] = useState<File[]>([])
  const [web, setWeb] = useState(false)
  const [portal, setPortal] = useState<Portal | null>(null)
  const [d, setD] = useState<Draft | null>(null)
  const [turns, setTurns] = useState<XTurn[]>([])
  const [q, setQ] = useState('')
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState('')
  const [kept, setKept] = useState<string>('')
  const ctl = useRef<AbortController | null>(null)
  useEffect(() => { getCapability<SampleFn>('sample').then(s => setSample(() => s)) }, [])

  async function run(follow?: string) {
    const text = scrubCase(inq.trim())
    if (!text) return
    ctl.current?.abort(); const c = new AbortController(); ctl.current = c
    setErr('')
    try {
      setBusy('portal')
      const p = follow && portal ? portal : await portalCheck(text, lang)
      setPortal(p)
      if (!sample) { setBusy(''); return }
      setBusy('claude')
      const t2 = follow ? [...turns, { r: 'u' as const, t: follow }] : []
      const r = await investigate(sample, { inquiry: text, lang, portal: p, turns: t2, q: follow, images: imgs, web, signal: c.signal, prev: follow ? d : null })
      setD(r); setTurns([...t2, { r: 'c', t: r.answer }]); setQ('')
      if (!follow) setKept('')
    } catch (e) { if (!c.signal.aborted) setErr(String((e as Error)?.message ?? e).slice(0, 240)) } finally { setBusy('') }
  }
  const keep = async () => { if (!d) return; const id = await keepCase({ ...d, turns }, kept || undefined); setKept(id) }
  const send = async (c: MCase) => { await sendToManager(sample, c, c.target === 'p:light:ellk' ? 'CEAG eLLK/M 92 LED' : c.title) }
  const keptCase = kept ? mem.mr.find(c => c.id === kept) : undefined
  const cases = mem.mr.filter(c => c.state !== 'draft')

  return <section className="card mro" id="mro-desk">
    <h3>{T('MRO and replacements: the application engineer', 'الصيانة والبدائل: مهندس التطبيقات')}</h3>
    <p className="note">{T('Most inquiries ask for an old model or a spare part. Paste the inquiry (customer details are removed before anything is kept). The engineer checks the portal first (the catalogue register of old and new models, the catalogue codes, the cases solved before), then discusses it with Claude, and gives the replacement paths with their evidence. Keep the case in its memory, then pass it to the section manager to update the product knowledge.', 'معظم الطلبات تخص موديلًا قديمًا أو قطعة غيار. الصق الطلب (تُحذف بيانات العميل قبل الحفظ). يتحقق المهندس من البوابة أولًا (سجل الكتالوج للموديلات القديمة والجديدة، ورموز الكتالوج، والحالات المحلولة سابقًا)، ثم يناقشه مع Claude، ويقدم مسارات الاستبدال مع أدلتها. احفظ الحالة في ذاكرته، ثم أرسلها إلى مدير القسم لتحديث معرفة المنتج.')}</p>
    <textarea value={inq} onChange={e => setInq(e.target.value)} placeholder={T('e.g. 10 Nos. LAMP, F32T8/TL841, 32 W, T8, medium bi-pin — model eLLK 92 LED 800', 'مثال: 10 قطع مصباح F32T8/TL841، 32 واط، T8 — الموديل eLLK 92 LED 800')} dir="auto" />
    <div className="row">
      <label className="linkish">📎 {T('Photos (inquiry, offer, catalogue)', 'صور (الطلب، العرض، الكتالوج)')}<input type="file" accept="image/*" multiple hidden onChange={e => setImgs([...(e.target.files ?? [])].slice(0, 8))} /></label>
      {imgs.length > 0 && <small>{imgs.length} {T('photo(s)', 'صورة')}</small>}
      <label><input type="checkbox" checked={web} onChange={e => setWeb(e.target.checked)} /> {T('Claude may also search the web', 'يمكن لـ Claude البحث في الويب أيضًا')}</label>
    </div>
    <div className="row">
      {busy ? <button onClick={() => ctl.current?.abort()}>{T('Stop', 'أوقف')}</button>
        : <button className="primary" disabled={!inq.trim()} onClick={() => run()}>{T('Investigate', 'ابحث في الطلب')}</button>}
      {busy && <span className="wait-t">{busy === 'portal' ? T('1 · Checking the portal…', '1 · التحقق من البوابة…') : T('2 · Discussing with Claude…', '2 · النقاش مع Claude…')}</span>}
    </div>
    {sample === null && <p className="note">{T('Outside Claude only the portal check runs; open the academy in Claude for the discussion.', 'خارج Claude يعمل التحقق من البوابة فقط؛ افتح الأكاديمية في Claude للنقاش.')}</p>}
    {err && <p className="err-t">{err}</p>}

    {portal && <>
      <h4>{T('1 · What the portal has', '1 · ما في البوابة')} <small>({portal.lines.length})</small></h4>
      {portal.lines.length ? <ul className="mro-portal">{portal.lines.map((l, i) => <li key={i} dir="auto">{l}</li>)}</ul> : <p className="note">{T('Nothing in the portal matches yet: the answer will rely on Claude and must be confirmed.', 'لا شيء في البوابة يطابق بعد: ستعتمد الإجابة على Claude ويجب تأكيدها.')}</p>}
      {portal.comp.length > 0 && <div className="mro-x">
        <b>{T('Competitor item: cross-reference first', 'بند منافس: المرجع المتقاطع أولًا')}</b>
        {portal.comp.map(c => <p key={c.brand}>{c.brand}: {c.pns.map(pn => { const x = portal.xrefs.find(r => r.from.replace(/\s/g, '').toUpperCase() === pn.replace(/\s/g, '').toUpperCase()); return <span key={pn} className="mro-xp" dir="ltr"><code dir="ltr">{pn}</code>{x ? <> → <code dir="ltr" className="pn-ok">{x.to}</code> <small>({T('remembered', 'محفوظ')}, {x.date})</small></> : <button className="linkish" onClick={() => navigator.clipboard?.writeText(pn)}>{T('copy', 'انسخ')}</button>}</span> })}</p>)}
        <p className="note">{T('1) Open the Eaton cross-reference tool and search the competitor number; paste the best match below in the discussion. 2) If it finds nothing, the engineer matches the competitor catalogue specifications to our catalogue.', '1) افتح أداة Eaton للمرجع المتقاطع وابحث عن رقم المنافس، ثم الصق أفضل تطابق في النقاش أدناه. 2) إن لم تجد شيئًا، يطابق المهندس مواصفات كتالوج المنافس مع كتالوجنا.')} <a href={XREF_TOOL} target="_blank" rel="noopener noreferrer">{T('Open the cross-reference tool ↗', 'افتح أداة المرجع المتقاطع ↗')}</a></p>
      </div>}
      {portal.reg[0] && <p><a href={`#ex/learn?p=${encodeURIComponent(portal.reg[0].fam)}`}>{T('Open', 'افتح')} {portal.reg[0].name} → {T('Models and replacements', 'الموديلات والبدائل')}</a></p>}
    </>}

    {d && <>
      <h4>{T('2 · The engineer\'s reading (portal + Claude)', '2 · قراءة المهندس (البوابة + Claude)')}</h4>
      <p><b>{d.title}</b></p>
      <div className="mro-ans">{d.answer.split(/\n+/).map((p, i) => <p key={i} dir="auto">{p}</p>)}</div>
      <p><b>{T('Asked', 'المطلوب')}:</b> {d.asked}</p>
      <p><b>{T('Installed on site', 'المركّب في الموقع')}:</b> {d.installed}</p>
      <p><b>{T('Status of the asked item', 'حالة البند المطلوب')}:</b> <span className={'mrp-st mrp-' + d.status}>{ST[d.status][ar ? 1 : 0]}</span> <small>{d.statusEvid}</small></p>
      {d.avail.length > 0 && <ul>{d.avail.map((a, i) => <li key={i}>{a.item}: <b>{a.st}</b>{a.lead ? ', ' + a.lead : ''} <small>({a.date} · {a.src})</small></li>)}</ul>}
      <h4>{T('Replacement paths', 'مسارات الاستبدال')}</h4>
      <ul className="mrp-paths">{d.paths.map((p, i) => <li key={i}><b>{PK[p.k][ar ? 1 : 0]}:</b> {p.pn && <code dir="ltr" className={'pn-' + p.st} title={p.st === 'ok' ? T('found in the portal', 'موجود في البوابة') : T('not found in the portal: confirm', 'غير موجود في البوابة: يُؤكد')}>{p.pn}</code>} {p.what} {p.evid && <small>[{p.evid}]</small>}{p.gaps.length > 0 && <small> — {T('confirm', 'يُؤكد')}: {p.gaps.join('; ')}</small>}</li>)}</ul>
      {(d.xref?.length ?? 0) > 0 && <><h4>{T('Cross-references', 'المراجع المتقاطعة')}</h4><ul>{d.xref!.map((x, i) => <li key={i} dir="ltr">{x.brand} <code dir="ltr">{x.from}</code> → <code dir="ltr">{x.to}</code> <small>({x.how === 'tool' ? T('cross-reference tool', 'أداة المرجع المتقاطع') : x.how === 'specs' ? T('specification match', 'مطابقة المواصفات') : T('catalogue', 'الكتالوج')}{x.date ? ', ' + x.date : ''})</small></li>)}</ul></>}
      {d.flags.length > 0 && <><h4>{T('Flags', 'ملاحظات')}</h4><ul>{d.flags.map((f, i) => <li key={i}>{f}</li>)}</ul></>}
      {d.questions.length > 0 && <><h4>{T('Ask the customer', 'اسأل العميل')}</h4><ul>{d.questions.map((f, i) => <li key={i}>{f}</li>)}</ul></>}
      {d.claude.length > 0 && <div className="mro-claude"><b>{T('From Claude\'s wider experience (not in the portal: verify)', 'من خبرة Claude الأوسع (ليست في البوابة: تحقق)')}</b><ul>{d.claude.map((f, i) => <li key={i}>{f}</li>)}</ul></div>}
      {d.lessons.length > 0 && <><h4>{T('Lessons for the section manager', 'دروس لمدير القسم')}</h4><ul>{d.lessons.map((f, i) => <li key={i}>{f}</li>)}</ul></>}
      <div className="row">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={T('Discuss: correct or add (e.g. "the 13 pcs were intentional")', 'ناقش: صحّح أو أضف')} dir="auto" style={{ flex: 1 }} />
        <button disabled={!q.trim() || !!busy || !sample} onClick={() => run(q.trim())}>{T('Send', 'أرسل')}</button>
      </div>
      <div className="row">
        <button className="primary" onClick={keep}>{kept ? T('Update the kept case', 'حدّث الحالة المحفوظة') : T('Keep in the engineer\'s memory', 'احفظ في ذاكرة المهندس')}</button>
        {keptCase && keptCase.state !== 'sent' && keptCase.target && <button onClick={() => send(keptCase)}>{T('Pass to the section manager', 'أرسل إلى مدير القسم')}</button>}
        {keptCase?.state === 'sent' && <span className="note">✓ {T('Passed to the section manager: the update appears on the product page for your approval.', 'أُرسلت إلى مدير القسم: يظهر التحديث في صفحة المنتج لموافقتك.')}</span>}
      </div>
    </>}

    <h4>{T('The engineer\'s memory: replacement cases', 'ذاكرة المهندس: حالات الاستبدال')} <small>({cases.length})</small></h4>
    {!cases.length && <p className="note">{T('No case kept yet.', 'لا توجد حالات محفوظة بعد.')}</p>}
    <ul className="mro-mem">{cases.map(c => <li key={c.id} dir={c.lang === "ar" ? "rtl" : "ltr"}>
      <b>{c.title}</b> <small>· {new Date(c.at).toISOString().slice(0, 10)} · <span className={'mrp-st mrp-' + c.status}>{ST[c.status][ar ? 1 : 0]}</span> · {c.paths.length} {T('paths', 'مسارات')} · {c.state === 'sent' ? T('passed to the section manager', 'أُرسلت إلى مدير القسم') : T('kept', 'محفوظة')}</small>
      {' '}{c.href && <a href={c.href + '#models-repl'}>{T('product page', 'صفحة المنتج')}</a>}
      {' '}{c.state !== 'sent' && c.target && <button className="linkish" onClick={() => send(c)}>{T('Pass to the section manager', 'أرسل إلى مدير القسم')}</button>}
      {' '}<button className="linkish" onClick={() => { if (confirm(T('Forget this case?', 'نسيان هذه الحالة؟'))) forgetCase(c.id) }}>{T('Forget', 'انسَ')}</button>
    </li>)}</ul>
  </section>
}
