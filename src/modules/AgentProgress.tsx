// What the knowledge agent is doing right now, visible on every page: a small bar at the bottom while it
// writes an approved conversation into a page, then "Page updated" with a link (or why it stopped).
import { useEffect, useState, useSyncExternalStore } from 'react'
import { useLang } from '../i18n'
import { onProgress, progress, runQueue } from '../lib/claude'
import { ENGINEER } from '../lib/focus'
import { memReady, memory, setExperience, useMemory } from '../lib/memory'
import { getCapability, type SampleFn } from '../lib/teacher'

const PH = { read: ['reading the conversation and the page', 'يقرأ المحادثة والصفحة'], write: ['verifying it and writing the page section', 'يتحقق منها ويكتب قسم الصفحة'], check: ['checking part numbers, figures and links', 'يتحقق من أرقام القطع والرسوم والروابط'], save: ['saving the new version', 'يحفظ النسخة الجديدة'], hunt: ['hunting on the web', 'يبحث في الويب عن'], review: ['reviewing the leads of', 'يراجع فرص'] } as const
const mmss = (ms: number) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }

export default function AgentProgress() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const p = useSyncExternalStore(onProgress, progress)
  const [, tick] = useState(0)
  const [hidden, setHidden] = useState('')
  const [open, setOpen] = useState(false)
  // RADAR hunts left unfinished (the app was closed or reloaded) carry on from the stage they reached, on any page
  useEffect(() => { memReady().then(() => { if (memory().mh.some(h => h.status === 'queued' || h.status === 'working')) getCapability<SampleFn>('sample').then(s => { if (s) import('../lib/market').then(m => m.runRadar(s)).catch(() => {}) }) }) }, [])
  useEffect(() => { if (!p || p.done) return; const i = setInterval(() => tick(x => x + 1), 1000); return () => clearInterval(i) }, [p])
  // the result stays 15 seconds, then the bar closes by itself
  useEffect(() => { if (!p?.done) return; const i = setTimeout(() => setHidden(p.id + 'd'), 15000); return () => clearTimeout(i) }, [p])
  if (!p || hidden === p.id + (p.done ? 'd' : '')) return null
  const who = (p.who ?? ENGINEER[p.agent])[ar ? 1 : 0]
  // while it works, a small one-line pill at the bottom that never covers what you read (tap it for the detail)
  return <div className={'agp' + (p.done ? (p.done.ok ? ' ok' : ' no') : ' run' + (open ? ' open' : ''))} role="status" onClick={() => { if (!p.done) setOpen(o => !o) }}>
    {!p.done ? <span>⚙ <b>{who}</b> · {PH[p.phase][ar ? 1 : 0]} «{p.title}» · {mmss(Date.now() - p.start)}{p.step && <> · {p.step}</>}<small>{p.agent === 'mi' && p.who ? (ar ? 'كل مرحلة تُحفظ فور انتهائها وتظهر على الخريطة. إذا قُفلت الشاشة يستأنف RADAR من المرحلة نفسها عند العودة، ولا يبدأ من جديد.' : 'Each stage is saved and shown on the map as soon as it finishes. If the screen locks, RADAR resumes at the same stage when you come back; it never starts over.') : ar ? 'أبقِ التطبيق مفتوحًا حتى ينتهي (عادةً 1–3 دقائق).' : 'Keep the app open until it finishes (usually 1–3 minutes).'}</small></span>
      : p.done.ok ? <span>✓ {p.agent === 'mi' ? (ar ? 'حُدّث السجل' : 'Register updated') : ar ? 'حُدّثت الصفحة' : 'Page updated'}: <b>{p.title}</b>{p.agent === 'mi' && p.done.note ? ` · ${p.done.note}` : ''} <a href={p.href} onClick={() => setHidden(p.id + 'd')}>{ar ? 'افتحها' : 'Open it'}</a></span>
        : <span>✕ {ar ? 'لم يكتمل' : 'Could not finish'} «{p.title}»: {p.done.note}</span>}
    <button className="agp-x" aria-label={ar ? 'إغلاق' : 'Close'} onClick={e => { e.stopPropagation(); setHidden(p.id + (p.done ? 'd' : '')) }}>✕</button>
  </div>
}

// The status of this page's latest approved conversation, next to the button that sent it.
export function XpStatus({ target }: { target: string }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const mem = useMemory()
  useSyncExternalStore(onProgress, progress)
  const x = mem.xp.filter(e => e.target === target).sort((a, b) => (b.startAt ?? b.at) - (a.startAt ?? a.at))[0]
  if (!x) return null
  const T = (en: string, a: string) => (ar ? a : en)
  const p = progress()
  const live = p && p.id === x.id && !p.done
  return <p className={'xps st-' + x.status} role="status">
    {x.status === 'queued' && <>⏳ {T('Waiting for the agent…', 'بانتظار الوكيل…')}</>}
    {x.status === 'working' && (live ? <>⚙ {T('The agent is', 'الوكيل')} {PH[p.phase][ar ? 1 : 0]} · {mmss(Date.now() - p.start)}</> : <>⚙ {T('Started earlier and was interrupted (the app was closed). It starts again by itself within 3 minutes while the app is open.', 'بدأ سابقًا وتوقف (أُغلق التطبيق). يبدأ من جديد تلقائيًا خلال 3 دقائق والتطبيق مفتوح.')}</>)}
    {x.status === 'done' && <>✓ {T('Written into the page.', 'كُتبت في الصفحة.')} <a href={x.href}>{T('Open the updated page', 'افتح الصفحة المحدّثة')}</a></>}
    {x.status === 'failed' && <>✕ {x.note} <button className="ghost agd-small" onClick={async () => { await setExperience(x.id, { status: 'queued', note: undefined, doneAt: undefined, tries: 0 }); const s = await getCapability<SampleFn>('sample'); if (s) runQueue(s, true).catch(() => {}) }}>{T('Try again', 'أعد المحاولة')}</button></>}
  </p>
}
