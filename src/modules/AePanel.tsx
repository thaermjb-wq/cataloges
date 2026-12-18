// The application engineer on the RFQ page: checks the estimator's draft against how similar items were
// quoted before, proposes corrections (applied only when you press Apply) and lessons (used only once you
// approve them), and keeps the RFQ in the quoting history when you mark it quoted, won or lost.
import { useEffect, useRef, useState } from 'react'
import { getCapability, type SampleFn } from '../lib/teacher'
import { decide, saveRfq, useMemory, type HistLine, type RfqRec } from '../lib/memory'
import { aeReview, accuracy, keep, type AeReview, type DraftItem } from '../lib/agents'

export default function AePanel({ items, site, lang, family, auto, onFix, record }: {
  items: DraftItem[]; site: string; lang: 'en' | 'ar'; family: string; auto?: boolean
  onFix?: (id: string, field: string, value: string) => boolean
  record: () => { lines: HistLine[]; acc?: RfqRec['acc'] }
}) {
  const ar = lang === 'ar', T = (en: string, a: string) => (ar ? a : en)
  const mem = useMemory()
  const [sample, setSample] = useState<SampleFn | null | undefined>(undefined)
  const [rv, setRv] = useState<AeReview | null>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [applied, setApplied] = useState<Record<string, boolean>>({})
  const [marked, setMarked] = useState('')
  const ctl = useRef<AbortController | null>(null)
  const sig = items.map(i => i.id + i.engine).join('|')
  const autoDone = useRef('')
  useEffect(() => { getCapability<SampleFn>('sample').then(s => setSample(() => s)) }, [])
  useEffect(() => { setMarked('') }, [sig])
  async function run() {
    if (!sample || !items.length) return
    ctl.current?.abort(); const c = new AbortController(); ctl.current = c
    setBusy(true); setErr(''); setApplied({})
    try {
      const r = await aeReview(sample, items, site, lang, c.signal)
      await keep('ae', r.proposals)
      setRv(r)
    } catch (e) { if (!c.signal.aborted) setErr(String((e as Error)?.message ?? e).slice(0, 200)) } finally { setBusy(false) }
  }
  useEffect(() => { if (auto && sample && items.length && autoDone.current !== sig) { autoDone.current = sig; run() } }, [auto, sample, sig]) // eslint-disable-line react-hooks/exhaustive-deps
  // lessons the engineer proposed in this review that still wait for approval
  const fresh = rv ? mem.ag.filter(n => n.agent === 'ae' && n.status === 'pending' && rv.proposals.some(p => p.text === n.text)) : []
  const acc = accuracy()
  const mark = async (outcome: 'quoted' | 'won' | 'lost') => {
    const r = record()
    if (!r.lines.length) return
    await saveRfq({ src: 'rfq', title: `${family} RFQ · ${items.length} ${items.length === 1 ? 'item' : 'items'}`, outcome, lines: r.lines, acc: r.acc, date: new Date().toISOString().slice(0, 10) })
    setMarked(outcome)
  }
  if (sample === null) return null
  const V = { ok: ['✓ fits', '✓ مناسب'], check: ['? check', '? للتحقق'], wrong: ['✗ looks wrong', '✗ يبدو خاطئًا'] }
  return <section className="card aep">
    <h3>{T('Application engineer: check before you send', 'مهندس التطبيقات: تحقق قبل الإرسال')}</h3>
    <p className="note">{T(`Compares this draft with your quoting history (${mem.rh.length} RFQs and offers) and the approved lessons. Corrections apply only when you press Apply; lessons wait for your approval.`, `يقارن هذه المسودة بسجل تسعيرك (${mem.rh.length} طلبًا وعرضًا) والدروس المعتمدة. لا تُطبق التصحيحات إلا عند الضغط على «طبّق»، والدروس تنتظر موافقتك.`)}</p>
    <div className="row">
      {busy ? <button onClick={() => ctl.current?.abort()}>{T('Stop', 'أوقف')}</button>
        : <button className="primary" disabled={!sample || !items.length} onClick={run}>{rv ? T('Check again', 'تحقق مجددًا') : T('Check this RFQ', 'تحقق من هذا الطلب')}</button>}
      {busy && <span className="wait-t">{T('The engineer is checking…', 'المهندس يتحقق…')}</span>}
    </div>
    {err && <p className="err-t">{err}</p>}
    {rv && <>
      {rv.summary && <p>{rv.summary}</p>}
      <ul className="aep-items">{rv.items.map(v => { const it = items.find(i => i.id === v.id); return <li key={v.id} className={'aep-' + v.verdict}>
        <b>{it?.title ?? v.id}</b> <span className={'stc st-' + (v.verdict === 'ok' ? 'ok' : v.verdict === 'wrong' ? 'gap' : 'check')}>{V[v.verdict][ar ? 1 : 0]}</span>
        {v.note && <p>{v.note}</p>}
        {v.fixes.map((f, j) => { const k = v.id + j; return <p key={j} className="aep-fix">→ <b>{f.field}</b> = <code>{f.value}</code> <small>{f.why}</small>
          {onFix && <button className="agd-small" disabled={applied[k]} onClick={() => { if (onFix(v.id, f.field, f.value)) setApplied(a => ({ ...a, [k]: true })) }}>{applied[k] ? '✓ ' + T('Applied', 'طُبّق') : T('Apply', 'طبّق')}</button>}</p> })}
        {!!v.hist.length && <p className="note">{T('From your history', 'من سجلك')}: {v.hist.join(', ')}</p>}
      </li> })}</ul>
      {fresh.length > 0 && <div className="aep-lessons"><b>{T('Lessons for the estimator (waiting for your approval)', 'دروس للمقدّر (بانتظار موافقتك)')}</b>
        {fresh.map(n => <div key={n.id} className="agd-note"><p>{n.text}</p>{n.why && <p className="note">{n.why}</p>}
          <div className="agd-btns"><button className="primary agd-small" onClick={() => decide(n.id, 'ok')}>{T('Approve', 'اعتمد')}</button><button className="agd-small" onClick={() => decide(n.id, 'no')}>{T('Reject', 'ارفض')}</button></div></div>)}
      </div>}
    </>}
    <h4>{T('When the offer is sent', 'عند إرسال العرض')}</h4>
    <p className="note">{T('Keep this RFQ in the history so the engineer learns how you quoted it (item lines and part numbers only, no customer names). Upload your final offer with its prices on the Ask page.', 'احفظ هذا الطلب في السجل ليتعلم المهندس كيف سعّرته (البنود وأرقام القطع فقط، بلا أسماء عملاء). ارفع عرضك النهائي بأسعاره في صفحة «اسأل».')}</p>
    <div className="row">
      {(['quoted', 'won', 'lost'] as const).map(o => <button key={o} disabled={!items.length || !!marked} className={marked === o ? 'on' : ''} onClick={() => mark(o)}>{marked === o ? '✓ ' : ''}{T({ quoted: 'Mark as quoted', won: 'Mark as won', lost: 'Mark as lost' }[o], { quoted: 'سُعّر', won: 'رُبح', lost: 'خُسر' }[o])}</button>)}
      <a className="btn" href={family === 'tray' ? '#tray/ask' : '#ex/ask'}>{T('Discuss with the engineer', 'ناقش المهندس')} →</a>
    </div>
    {acc.length > 0 && <p className="note">{T('Estimator accuracy, last RFQs (inputs nobody changed):', 'دقة المقدّر في آخر الطلبات (المدخلات التي لم تتغير):')} {acc.slice(-6).map(a => `${Math.round(a.est * 100)}%`).join(' → ')}</p>}
  </section>
}
