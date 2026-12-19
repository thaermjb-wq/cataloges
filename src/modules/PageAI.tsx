// On every subject (chapter, product family, item, facility): the "Ask Claude about this" button, and the
// section the knowledge agent wrote from approved conversations — with what it checked, its sources, the
// safety statements waiting for approval, and every earlier version so a change can be undone.
import { lazy, Suspense, useEffect, useState } from 'react'
import { useLang } from '../i18n'
import { approveBlock, setLive, useMemory, versions, type Update, type UMap } from '../lib/memory'
import { ENGINEER, openChat, useReportFocus, type Focus } from '../lib/focus'
import { illusById, illusUrl } from '../lib/illus'
import type { MapNode } from '../lib/maps'

const MapBoard = lazy(() => import('./MyMaps').then(m => ({ default: m.MapBoard })))
const fmt = (t: number, ar: boolean) => new Date(t).toLocaleDateString(ar ? 'ar' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

const TX = {
  en: { ask: '✦ Ask Claude about this', by: (a: string, v: number, d: string) => `Updated by the ${a} · version ${v} · ${d} · from your approved conversation`, held: 'Safety or certification statement: waiting for your approval before it counts as academy knowledge.', approve: 'Approve', remove: 'Remove',
    pns: 'Part numbers (checked against the catalogue data)', pn: 'Part number', what: 'What it is', where: 'Found in', fam: 'family code: confirm the full number', confirm: 'Still to confirm', links: 'Related in the academy', map: 'Mind map (also saved in My Maps)', refs: 'Sources',
    how: 'What changed and how it was checked', res: { confirmed: '✓ confirmed', corrected: '✎ corrected', unverified: '? not verified' }, hist: 'Versions', live: 'live', make: 'Make this the live version', orig: 'Show the original page only', off: 'The agent updates of this page are switched off.', restore: 'Restore the latest version', original: 'Below: the page as it was written originally.' },
  ar: { ask: '✦ اسأل Claude عن هذا', by: (a: string, v: number, d: string) => `حدّثه ${a} · النسخة ${v} · ${d} · من محادثتك المعتمدة`, held: 'بيان سلامة أو شهادة: بانتظار موافقتك قبل أن يُعتمد معرفةً في الأكاديمية.', approve: 'اعتمد', remove: 'احذف',
    pns: 'أرقام القطع (مطابقة مع بيانات الكتالوج)', pn: 'رقم القطعة', what: 'ما هو', where: 'موجود في', fam: 'رمز العائلة: أكّد الرقم الكامل', confirm: 'ما زال للتأكيد', links: 'ذو صلة في الأكاديمية', map: 'خريطة ذهنية (محفوظة أيضًا في خرائطي)', refs: 'المصادر',
    how: 'ما الذي تغيّر وكيف جرى التحقق', res: { confirmed: '✓ مؤكَّد', corrected: '✎ مصحَّح', unverified: '? غير متحقق' }, hist: 'النسخ', live: 'المعروضة', make: 'اجعلها النسخة المعروضة', orig: 'اعرض الصفحة الأصلية فقط', off: 'تحديثات الوكيل لهذه الصفحة متوقفة.', restore: 'استعد آخر نسخة', original: 'أدناه: الصفحة كما كُتبت أصلًا.' },
}
const toNode = (m: UMap, id: string): MapNode => ({ id, t: m.t, kids: m.kids?.map((k, i) => toNode(k, `${id}.${i}`)) })

export default function PageAI({ focus, q, report = true }: { focus: Focus; q?: string; report?: boolean }) {
  const { lang } = useLang()
  const t = TX[lang]
  useReportFocus(report ? focus : null)
  useMemory()
  const vs = versions(focus.key)
  const live = vs.find(v => v.live)
  return <div className="pai">
    <button className="pai-ask" onClick={() => openChat(focus, q)}>{t.ask}</button>
    {live ? <UpdateView u={live} all={vs} /> : vs.length > 0 && <p className="note pai-off">{t.off} <button className="ghost agd-small" onClick={() => setLive(focus.key, vs[0].id)}>{t.restore}</button></p>}
  </div>
}

export function UpdateView({ u, all }: { u: Update; all: Update[] }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const t = TX[lang]
  const [hist, setHist] = useState(false)
  const s = u.sec
  const open = (id: string) => !u.held.includes(id) || u.okd.includes(id)
  return <section className="aup" aria-label={s.title}>
    <p className="aup-by">✦ {t.by(ENGINEER[u.agent][ar ? 1 : 0], u.v, fmt(u.at, ar))}</p>
    <h4>{s.title}</h4>
    {s.lead && <p className="aup-lead">{s.lead}</p>}
    {s.figs.length > 0 && <div className="cc-figs">{s.figs.map(id => <figure key={id}><img src={illusUrl(id, lang)} alt="" /><figcaption>{illusById(id)?.t[ar ? 1 : 0]}</figcaption></figure>)}</div>}
    {s.blocks.map(b => <div key={b.id} className={'aup-b k-' + b.kind + (open(b.id) ? '' : ' held')}>
      {b.h && <h5>{b.h}</h5>}
      {!open(b.id) && <p className="aup-held">⚠ {t.held}</p>}
      {b.text && <p>{b.text}</p>}
      {!!b.items?.length && (b.kind === 'steps' ? <ol>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ol> : <ul>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ul>)}
      {!!b.rows?.length && <div className="scroll-x"><table className="md-t">{b.head && <thead><tr><th>{b.head[0]}</th><th>{b.head[1]}</th></tr></thead>}<tbody>{b.rows.map((r, i) => <tr key={i}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody></table></div>}
      {!!b.refs?.length && <p className="note">{b.refs.join(' · ')}</p>}
      {!open(b.id) && <div className="agd-btns"><button className="primary" onClick={() => approveBlock(u.id, b.id, true)}>{t.approve}</button><button onClick={() => approveBlock(u.id, b.id, false)}>{t.remove}</button></div>}
    </div>)}
    {s.pns.length > 0 && <div className="aup-pns"><h5>{t.pns}</h5><div className="scroll-x"><table className="md-t"><thead><tr><th>{t.pn}</th><th>{t.what}</th><th>{t.where}</th></tr></thead>
      <tbody>{s.pns.map(p => <tr key={p.pn}><td><code>{p.pn}</code>{p.st === 'family' && <small className="note"> ≈ {t.fam}</small>}</td><td>{p.what}</td><td>{p.href ? <a href={p.href}>{p.where ?? '→'}</a> : p.where}</td></tr>)}</tbody></table></div></div>}
    {s.confirm.length > 0 && <div className="aup-cf"><b>{t.confirm}</b><ul>{s.confirm.map((c, i) => <li key={i}>{c}</li>)}</ul></div>}
    {s.map && <details className="aup-map"><summary>{t.map}</summary><Suspense fallback={<p className="note">…</p>}><MapBoard root={toNode(s.map, 'r')} title={s.title} initLevel={2} /></Suspense></details>}
    {s.links.length > 0 && <LinkList ids={s.links} label={t.links} />}
    {s.refs.length > 0 && <p className="note">{t.refs}: {s.refs.join(' · ')}</p>}
    <details className="aup-how"><summary>{t.how}</summary>
      {u.summary && <p>{u.summary}</p>}
      {!!u.changes.length && <ul>{u.changes.map((c, i) => <li key={i}>{c}</li>)}</ul>}
      {!!u.checks.length && <ul className="aup-checks">{u.checks.map((c, i) => <li key={i} className={'r-' + c.res}><b>{t.res[c.res]}</b> {c.claim}{c.src && <small> — {/^https:\/\//.test(c.src) ? <a href={c.src} target="_blank" rel="noopener noreferrer">{c.src}</a> : c.src}</small>}</li>)}</ul>}
    </details>
    <details className="aup-hist" open={hist} onToggle={e => setHist((e.target as HTMLDetailsElement).open)}><summary>{t.hist} ({all.length})</summary>
      <ul>{all.map(v => <li key={v.id}>v{v.v} · {fmt(v.at, ar)} {v.live ? <b>· {t.live}</b> : <button className="ghost agd-small" onClick={() => setLive(u.target, v.id)}>{t.make}</button>}<br /><small>{v.summary}</small></li>)}</ul>
      <button className="ghost agd-small" onClick={() => setLive(u.target, null)}>{t.orig}</button>
    </details>
    <p className="note aup-orig">{t.original}</p>
  </section>
}

function LinkList({ ids, label }: { ids: string[]; label: string }) {
  const { lang } = useLang()
  const [es, setEs] = useState<{ id: string; t: string; href: string }[] | null>(null)
  useEffect(() => { let on = true; import('../lib/search').then(m => m.index()).then(all => { if (on) setEs(ids.map(id => all.find(e => e.id === id)).filter((e): e is NonNullable<typeof e> => !!e).map(e => ({ id: e.id, t: e.t[lang === 'ar' ? 1 : 0], href: e.href }))) }).catch(() => setEs([])); return () => { on = false } }, [ids.join(','), lang]) // eslint-disable-line react-hooks/exhaustive-deps
  return es && es.length ? <p className="cc-links"><b>{label}:</b> {es.map(e => <a key={e.id} href={e.href}>{e.t}</a>)}</p> : null
}
