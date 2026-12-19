// The portal search: a part number or a topic, live results as you type, and "Ask AI" for Claude to
// explain what was found and rank the links. Every result opens the page that teaches it.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '../i18n'
import { aiSearch, index, search, type Entry, type Kind, type Result } from '../lib/search'
import { getCapability, type SampleFn } from '../lib/teacher'

const KIND: Record<Kind, [string, string]> = { tray: ['B-Line cable tray', 'حوامل B-Line'], ex: ['Ex product library', 'مكتبة منتجات Ex'], chapter: ['In-depth chapter', 'فصل معمّق'], facility: ['Facility', 'منشأة'], product: ['Standard Ex product', 'منتج Ex قياسي'] }

export default function Search({ onClose }: { onClose: () => void }) {
  const { lang } = useLang(), ar = lang === 'ar'
  const [all, setAll] = useState<Entry[] | null>(null)
  const [q, setQ] = useState('')
  const [ai, setAi] = useState<{ q: string; answer: string; results: Result[] } | null>(null)
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('')
  const [sample, setSample] = useState<SampleFn | null>(null)
  const ctl = useRef<AbortController | null>(null)
  const box = useRef<HTMLInputElement>(null)
  useEffect(() => { index().then(setAll); getCapability<SampleFn>('sample').then(x => setSample(() => x)); box.current?.focus() }, [])
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [onClose])
  const local = useMemo(() => (all && q.trim() ? search(all, q) : []), [all, q])
  const shown = ai && ai.q === q ? ai.results : local
  const askAI = async () => {
    if (!sample || !all || !q.trim()) return
    setBusy(true); setErr(''); ctl.current = new AbortController()
    try { const r = await aiSearch(sample, all, q.trim(), lang, ctl.current.signal); setAi({ q, ...r }) } catch (e) { setErr((ar ? 'لم يُجب Claude' : 'Claude did not answer') + ((e as { code?: string })?.code === 'rate_limited' ? (ar ? ': تجاوزت حد الاستخدام مؤقتًا' : ': usage limit reached for now') : '')) }
    setBusy(false)
  }
  const open = (r: Result) => { onClose(); location.hash = r.e.href }
  return <div className="srch-back" role="dialog" aria-modal="true" aria-label={ar ? 'البحث في الأكاديمية' : 'Search the academy'} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    <div className="srch">
      <form className="srch-bar" onSubmit={e => { e.preventDefault(); if (sample) askAI() }}>
        <span aria-hidden="true">🔍</span>
        <input ref={box} type="search" value={q} onChange={e => { setQ(e.target.value); setErr('') }} placeholder={ar ? 'رقم قطعة أو موضوع: مثلًا 24A09-12-144، GHG 41، الغاز IIC، صندوق توصيل…' : 'A part number or a topic: e.g. 24A09-12-144, GHG 41, gas group IIC, junction box…'} aria-label={ar ? 'بحث' : 'Search'} />
        <button type="button" className="ib" onClick={onClose} aria-label={ar ? 'إغلاق' : 'Close'}>✕</button>
      </form>
      <div className="srch-tools">
        {sample && <button className="on" disabled={busy || !q.trim() || !all} onClick={askAI}>{busy ? (ar ? 'Claude يبحث…' : 'Claude is searching…') : (ar ? '✦ اسأل الذكاء الاصطناعي' : '✦ Ask AI')}</button>}
        {busy && <button onClick={() => ctl.current?.abort()}>✕</button>}
        <span className="note">{!all ? (ar ? 'يجهّز الفهرس…' : 'Preparing the index…') : q.trim() ? `${shown.length} ${ar ? 'نتيجة' : 'results'}` : `${all.length} ${ar ? 'صفحة وعائلة مفهرسة، مع كل أرقام القطع فيها' : 'pages and families indexed, with every part number in them'}`}</span>
      </div>
      {err && <p className="err">{err}</p>}
      {ai && ai.q === q && ai.answer && <p className="srch-ai">✦ {ai.answer}</p>}
      <ol className="srch-res">{shown.map(r => <li key={r.e.id}><a href={r.e.href} onClick={e => { e.preventDefault(); open(r) }}>
        <span className={'srch-k k-' + r.e.kind}>{KIND[r.e.kind][ar ? 1 : 0]}{r.why ? ' · ✦' : ''}</span>
        <b>{r.e.t[ar ? 1 : 0]}</b>
        {r.code && <code>{r.code}</code>}
        <small>{r.e.s[ar ? 1 : 0].slice(0, 180)}</small>
      </a></li>)}</ol>
      {q.trim() && all && !shown.length && <p className="note">{ar ? 'لا نتيجة مباشرة.' : 'No direct match.'} {sample ? (ar ? 'اضغط «اسأل الذكاء الاصطناعي» ليبحث Claude بكلمات أخرى.' : 'Press “Ask AI” and Claude will try other words.') : ''}</p>}
    </div>
  </div>
}
