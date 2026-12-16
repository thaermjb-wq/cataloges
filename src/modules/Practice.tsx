// Practice with spaced repetition (Leitner boxes): questions you get right come back after longer and longer
// gaps (1, 3, 7, 14, 30 days); questions you miss come back in the same session. Saved in this browser only.
import { useMemo, useState } from 'react'
import { BANK, TOPICS, type Q, type Topic } from '../content/quizBank'
import { useLang } from '../i18n'

type Card = { box: number; due: number; n: number; ok: number }
const KEY = 'exa.srs.v1', DAY = 86400000, GAP = [0, 1, 3, 7, 14, 30]
const load = (): Record<string, Card> => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} } }
const store = (s: Record<string, Card>) => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* private mode */ } }

export default function Practice({ topics }: { topics?: Topic[] } = {}) {
  const { lang } = useLang()
  const ar = lang === 'ar', T = (x: [string, string]) => (ar ? x[1] : x[0])
  const [srs, setSrs] = useState(load)
  const [topic, setTopic] = useState<Topic | 'all'>('all')
  const [session, setSession] = useState<Q[] | null>(null)
  const [at, setAt] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState({ ok: 0, n: 0 })
  const base = useMemo(() => (topics ? BANK.filter(q => topics.includes(q.topic)) : BANK), [topics])
  const pool = useMemo(() => base.filter(q => topic === 'all' || q.topic === topic), [base, topic])
  const now = Date.now()
  const stats = useMemo(() => {
    const seen = pool.filter(q => srs[q.id]), due = pool.filter(q => !srs[q.id] || srs[q.id].due <= now)
    const mastered = pool.filter(q => (srs[q.id]?.box ?? 0) >= 4)
    return { seen: seen.length, due: due.length, mastered: mastered.length }
  }, [pool, srs, now])
  const start = () => {
    const due = pool.filter(q => srs[q.id] && srs[q.id].due <= now).sort((a, b) => srs[a.id].box - srs[b.id].box)
    const fresh = pool.filter(q => !srs[q.id]).sort(() => Math.random() - 0.5)
    setSession([...due, ...fresh].slice(0, 10)); setAt(0); setPick(null); setScore({ ok: 0, n: 0 })
  }
  const answer = (j: number) => {
    if (!session || pick != null) return
    const q = session[at], right = j === q.ok, c = srs[q.id] ?? { box: 0, due: 0, n: 0, ok: 0 }
    const box = right ? Math.min(5, c.box + 1) : 1
    const next = { ...srs, [q.id]: { box, due: Date.now() + (right ? GAP[box] * DAY : 0), n: c.n + 1, ok: c.ok + (right ? 1 : 0) } }
    setSrs(next); store(next); setPick(j); setScore(s => ({ ok: s.ok + (right ? 1 : 0), n: s.n + 1 }))
    if (!right) setSession(ss => (ss ? [...ss, q] : ss)) // missed ones come back at the end of the session
  }
  const q = session?.[at]
  return <section className="card practice">
    <h3>{ar ? 'تدرّب: بنك الأسئلة مع التكرار المتباعد' : 'Practice: the question bank with spaced repetition'}</h3>
    <p className="note">{ar ? `${base.length} سؤالًا مبنية من محتوى الأكاديمية (المنشآت والوحدات والمناطق والمنتجات والمعايير). الأسئلة التي تجيبها صحيحًا تعود بعد 1 ثم 3 ثم 7 ثم 14 ثم 30 يومًا؛ والتي تخطئها تعود في الجلسة نفسها. محفوظة في هذا المتصفح فقط.`
      : `${base.length} questions built from the academy's content (facilities, skids, zones, products, standards). Questions you get right come back after 1, 3, 7, 14 and 30 days; ones you miss come back in the same session. Saved in this browser only.`}</p>
    <div className="chips">{(['all', ...(topics ?? Object.keys(TOPICS))] as (Topic | 'all')[]).map(k => <button key={k} className={'chip' + (topic === k ? ' on' : '')} onClick={() => { setTopic(k); setSession(null) }}>
      {k === 'all' ? (ar ? 'الكل' : 'All') : T(TOPICS[k])} <small>{k === 'all' ? base.length : base.filter(x => x.topic === k).length}</small></button>)}</div>
    <p className="pr-stats"><b>{stats.due}</b> {ar ? 'مستحقة' : 'due'} · <b>{stats.seen}</b> {ar ? 'شوهدت' : 'seen'} · <b>{stats.mastered}</b> {ar ? 'متقنة' : 'mastered'} / {pool.length}</p>
    {!q && <div className="row"><button className="primary" onClick={start} disabled={!stats.due}>{session ? (ar ? 'جلسة جديدة' : 'New session') : (ar ? 'ابدأ جلسة من 10 أسئلة' : 'Start a 10-question session')}</button>
      {session && <span className="note">{ar ? `النتيجة: ${score.ok} من ${score.n}` : `Score: ${score.ok} of ${score.n}`}</span>}</div>}
    {q && <div className="q">
      <small className="note">{at + 1} / {session!.length} · {T(TOPICS[q.topic])}</small>
      <b>{T(q.q)}</b>
      <div className="opts">{q.opts.map((o, j) => <button key={j} disabled={pick != null} className={pick == null ? '' : j === q.ok ? 'ok' : j === pick ? 'no' : ''} onClick={() => answer(j)}>{T(o)}</button>)}</div>
      {pick != null && <><p className="ex">{pick === q.ok ? (ar ? 'صحيح. ' : 'Correct. ') : (ar ? 'ليس تمامًا. ' : 'Not quite. ')}{T(q.ex)}</p>
        <button className="primary" onClick={() => { setPick(null); setAt(a => a + 1) }}>{at + 1 < session!.length ? (ar ? 'التالي' : 'Next') : (ar ? 'إنهاء' : 'Finish')} →</button></>}
    </div>}
  </section>
}
