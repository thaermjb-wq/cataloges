// On every subject (chapter, product family, item, facility): the "Ask Claude about this" button, and what the
// knowledge agent wrote from approved conversations, integrated into the page itself: its overview replaces the
// page's overview paragraph, its in-depth blocks join the chapters they extend. What it checked, its sources and
// every earlier version fold into one line; safety statements wait for approval where they stand.
import AnsVisuals from './AnsVisuals'
import { SecFig } from './AnsLesson'
import { illusById } from '../lib/illus'
import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { useLang } from '../i18n'
import { approveBlock, setLive, useMemory, versions, type UBlock, type Update, type UMap } from '../lib/memory'
import type { DeepChapter } from '../content/deep'
import { ENGINEER, openChat, useReportFocus, type Focus } from '../lib/focus'
import type { MapNode } from '../lib/maps'

const MapBoard = lazy(() => import('./MyMaps').then(m => ({ default: m.MapBoard })))
const fmt = (t: number, ar: boolean) => new Date(t).toLocaleDateString(ar ? 'ar' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

const TX = {
  en: { ask: '✦ Ask Claude about this', by: (a: string, v: number, d: string) => `Updated by the ${a} · version ${v} · ${d} · from your approved conversation`, held: 'Safety or certification statement: waiting for your approval before it counts as academy knowledge.', approve: 'Approve', remove: 'Remove',
    vis: 'Pictures and mind map', pns: 'Part numbers (checked against the catalogue data)', pn: 'Part number', what: 'What it is', where: 'Found in', fam: 'family code: confirm the full number', confirm: 'Still to confirm', links: 'Related in the academy', map: 'Mind map (also saved in My Maps)', refs: 'Sources',
    how: 'What changed and how it was checked', res: { confirmed: '✓ confirmed', corrected: '✎ corrected', unverified: '? not verified' }, hist: 'Versions', live: 'live', make: 'Make this the live version', orig: 'Show the original page only', off: 'The agent updates of this page are switched off.', restore: 'Restore the latest version', upd: 'updated by the agent', showOrig: 'show the original', showNew: 'show the updated overview', heldOv: 'The agent rewrote this overview with a safety or certification statement: approve it to replace the overview above.' },
  ar: { ask: '✦ اسأل Claude عن هذا', by: (a: string, v: number, d: string) => `حدّثه ${a} · النسخة ${v} · ${d} · من محادثتك المعتمدة`, held: 'بيان سلامة أو شهادة: بانتظار موافقتك قبل أن يُعتمد معرفةً في الأكاديمية.', approve: 'اعتمد', remove: 'احذف',
    vis: 'صور وخريطة ذهنية', pns: 'أرقام القطع (مطابقة مع بيانات الكتالوج)', pn: 'رقم القطعة', what: 'ما هو', where: 'موجود في', fam: 'رمز العائلة: أكّد الرقم الكامل', confirm: 'ما زال للتأكيد', links: 'ذو صلة في الأكاديمية', map: 'خريطة ذهنية (محفوظة أيضًا في خرائطي)', refs: 'المصادر',
    how: 'ما الذي تغيّر وكيف جرى التحقق', res: { confirmed: '✓ مؤكَّد', corrected: '✎ مصحَّح', unverified: '? غير متحقق' }, hist: 'النسخ', live: 'المعروضة', make: 'اجعلها النسخة المعروضة', orig: 'اعرض الصفحة الأصلية فقط', off: 'تحديثات الوكيل لهذه الصفحة متوقفة.', restore: 'استعد آخر نسخة', upd: 'حدّثه الوكيل', showOrig: 'اعرض الأصل', showNew: 'اعرض النظرة المحدَّثة', heldOv: 'أعاد الوكيل كتابة هذه النظرة العامة وفيها بيان سلامة أو شهادة: اعتمدها لتحل محل النظرة أعلاه.' },
}
const toNode = (m: UMap, id: string): MapNode => ({ id, t: m.t, kids: m.kids?.map((k, i) => toNode(k, `${id}.${i}`)) })

// the reference every piece the agent added carries: where it came from, when, and the way to the discussion
export const histHref = (k: string) => '#history?t=' + encodeURIComponent(k)
export function AgentRef({ u }: { u: Pick<Update, 'at' | 'v' | 'target'> & { why?: string } }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const r = u.why === 'research'
  return <a className="ag-ref" href={histHref(u.target)}>✦ {r ? (ar ? 'من البحث اليومي لمدير القسم' : 'From the section manager\'s daily research') : (ar ? 'من نقاشك' : 'From your discussion')} · {fmt(u.at, ar)} · v{u.v}</a>
}
const shown = (u: Update, id: string) => !u.held.includes(id) || u.okd.includes(id)
// the live agent version of a page, if there is one
export function useAgentPage(key?: string): Update | undefined { useMemory(); return key ? versions(key).find(v => v.live) : undefined }

// ov: the page has no overview paragraph of its own, so the agent's overview is shown here
// inline: the page has no in-depth chapters, so the agent's in-depth blocks are shown here (otherwise DeepLayers places them)
export default function PageAI({ focus, q, report = true, ov = false, inline = true }: { focus: Focus; q?: string; report?: boolean; ov?: boolean; inline?: boolean }) {
  const { lang } = useLang()
  const t = TX[lang]
  useReportFocus(report ? focus : null)
  useMemory()
  const vs = versions(focus.key)
  const live = vs.find(v => v.live)
  return <div className="pai">
    {ov && live && <AgentOv k={focus.key}>{null}</AgentOv>}
    <button className="pai-ask" onClick={() => openChat(focus, q)}>{t.ask}</button>
    {live ? inline && <AgentInline k={focus.key} /> : vs.length > 0 && <p className="note pai-off">{t.off} <button className="ghost agd-small" onClick={() => setLive(focus.key, vs[0].id)}>{t.restore}</button></p>}
  </div>
}

// The overview: the agent's rewritten paragraph takes the place of the original one (which stays one tap away).
// A rewritten overview that states a safety or certification rule waits for approval; until then the original shows.
export function AgentOv({ k, children }: { k: string; children: ReactNode }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const t = TX[lang]
  const u = useAgentPage(k)
  const [orig, setOrig] = useState(false)
  if (!u?.sec.ov) return <>{children}</>
  if (!shown(u, 'ov')) return <>{children}<div className="aup-b held aov-held"><p className="aup-held">⚠ {t.heldOv}</p><p>{u.sec.ov}</p>
    <div className="agd-btns"><button className="primary" onClick={() => approveBlock(u.id, 'ov', true)}>{t.approve}</button><button onClick={() => approveBlock(u.id, 'ov', false)}>{t.remove}</button></div></div></>
  return <>{orig && children ? children : <div className="ag-hl aov"><p>{u.sec.ov}</p>
    <p className="aov-src" title={t.by(ENGINEER[u.agent][ar ? 1 : 0], u.v, fmt(u.at, ar))}><AgentRef u={u} />{children && <> · <button className="linkish" onClick={() => setOrig(!orig)}>{t.showOrig}</button></>}</p></div>}
    {orig && children && <p className="aov-src"><button className="linkish" onClick={() => setOrig(false)}>{t.showNew}</button></p>}</>
}

// one block the agent wrote, with its approval when it states a safety or certification rule
export function AgentBlock({ u, b, head = true }: { u: Update; b: UBlock; head?: boolean }) {
  const { lang } = useLang()
  const t = TX[lang]
  const open = shown(u, b.id)
  return <div className={'aup-b ag-hl k-' + b.kind + (open ? '' : ' held')}>
    {head && b.h && <h5>{b.h}</h5>}
    {!open && <p className="aup-held">⚠ {t.held}</p>}
    {b.text && <p>{b.text}</p>}
    {b.fig && illusById(b.fig) && <SecFig s={b} lang={lang} />}
    {!!b.items?.length && (b.kind === 'steps' ? <ol>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ol> : <ul>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ul>)}
    {!!b.rows?.length && <div className="scroll-x"><table className="md-t">{b.head && <thead><tr><th>{b.head[0]}</th><th>{b.head[1]}</th></tr></thead>}<tbody>{b.rows.map((r, i) => <tr key={i}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody></table></div>}
    {!open && <div className="agd-btns"><button className="primary" onClick={() => approveBlock(u.id, b.id, true)}>{t.approve}</button><button onClick={() => approveBlock(u.id, b.id, false)}>{t.remove}</button></div>}
    <AgentRef u={u} />
  </div>
}

export function AgentPns({ u }: { u: Update }) {
  const t = TX[useLang().lang]
  const s = u.sec
  return <>
    {s.pns.length > 0 && <div className="aup-pns"><div className="scroll-x"><table className="md-t"><thead><tr><th>{t.pn}</th><th>{t.what}</th><th>{t.where}</th></tr></thead>
      <tbody>{s.pns.map(p => <tr key={p.pn}><td><code>{p.pn}</code>{p.st === 'family' && <small className="note"> ≈ {t.fam}</small>}</td><td>{p.what}</td><td>{p.href ? <a href={p.href}>{p.where ?? '→'}</a> : p.where}</td></tr>)}</tbody></table></div></div>}
    {s.confirm.length > 0 && <div className="aup-cf"><b>{t.confirm}</b><ul>{s.confirm.map((c, i) => <li key={i}>{c}</li>)}</ul></div>}
  </>
}

// In depth on a page without chapters: the agent's knowledge as the page's own sections, then the one-line trail
export function AgentInline({ k }: { k: string }) {
  const { lang } = useLang()
  const t = TX[lang]
  const u = useAgentPage(k)
  if (!u) return null
  const s = u.sec
  const groups = groupBlocks(u)
  return <section className="aup" aria-label={s.title}>
    {(() => { const loose = s.figs.filter(f => !s.blocks.some(b => b.fig === f)); return <AnsVisuals figs={loose} anim={loose.find(f => f.startsWith('s.'))} map={s.map} lang={lang} title={s.title} /> })()}
    {groups.map(g => <div key={g.t} className="aup-g">{groups.length > 1 || g.t !== s.title ? <h4>{g.t}</h4> : null}{g.bs.map(b => <AgentBlock key={b.id} u={u} b={b} />)}</div>)}
    {(s.pns.length > 0 || s.confirm.length > 0) && <><h4>{t.pns}</h4><AgentPns u={u} /></>}
    <AgentTrail u={u} />
  </section>
}
const groupBlocks = (u: Update) => {
  const m = new Map<string, UBlock[]>()
  for (const b of u.sec.blocks) { if (b.ch?.startsWith('ov:')) continue; const k = b.chT || u.sec.title; m.set(k, [...(m.get(k) ?? []), b]) }
  return [...m].map(([t, bs]) => ({ t, bs }))
}

// In depth on a page with chapters: each block joins the chapter it extends; topics with no chapter become new
// chapters at the end of the part they follow; the part numbers from the discussion close the chapter list.
export function mergeAgent(all: DeepChapter[], parts: { n: [string, string]; ids: string[] }[] | undefined, u: Update | undefined, lang: 'en' | 'ar') {
  if (!u) return { all, parts }
  const tx = TX[lang]
  const have = new Set(all.map(c => c.id))
  const into = new Map<string, UBlock[]>(), fresh = new Map<string, UBlock[]>()
  let last = all[all.length - 1]?.id
  const after = new Map<string, string>() // new chapter title -> the chapter it follows
  for (const b of u.sec.blocks) {
    if (b.ch?.startsWith('ov:')) continue
    if (b.ch && have.has(b.ch)) { into.set(b.ch, [...(into.get(b.ch) ?? []), b]); last = b.ch }
    else { const k = b.chT || b.h || u.sec.title; if (!fresh.has(k)) after.set(k, last); fresh.set(k, [...(fresh.get(k) ?? []), b]) }
  }
  const adds = (bs: UBlock[]) => bs.map(b => ({ ...b, uid: u.id, held: !shown(u, b.id), at: u.at, v: u.v, target: u.target, why: u.why }))
  const track = all[0]?.track ?? 'ex'
  const blank: [string, string] = ['', '']
  const src = u.sec.refs.length ? `${tx.refs}: ${u.sec.refs.slice(0, 6).join(' · ')}` : `✦ ${tx.upd} v${u.v}`
  const newCh: DeepChapter[] = [...fresh].map(([t, bs], i) => ({ id: `ag-${u.v}-${i}`, track, t: [t, t], lead: blank, p: [], ex: blank, src: [], srcText: src, add: adds(bs) }))
  const loose = u.sec.figs.filter(f => !u.sec.blocks.some(b => b.fig === f))
  if (loose.length || u.sec.map) newCh.push({ id: `ag-${u.v}-vis`, track, t: [tx.vis, tx.vis], lead: blank, p: [], ex: blank, src: [], srcText: src, more: <div className="ag-hl"><AnsVisuals figs={loose} anim={loose.find(f => f.startsWith('s.'))} map={u.sec.map} lang={lang} title={u.sec.title} /><AgentRef u={u} /></div> })
  if (u.sec.pns.length || u.sec.confirm.length) newCh.push({ id: `ag-${u.v}-pn`, track, t: [tx.pns, tx.pns], lead: blank, p: [], ex: blank, src: [], srcText: src, more: <div className="ag-hl"><AgentPns u={u} /><AgentRef u={u} /></div> })
  const out = all.map(c => into.has(c.id) ? { ...c, add: [...(c.add ?? []), ...adds(into.get(c.id)!)] } : c)
  // the new chapters go right after the chapter they follow, in the same part
  const ids = out.map(c => c.id)
  for (const c of newCh) {
    const t = c.t[0], at = after.get(t)
    const i = at ? ids.lastIndexOf(at) : -1
    const j = i >= 0 ? i + 1 : ids.length
    out.splice(j, 0, c); ids.splice(j, 0, c.id)
  }
  const nparts = parts?.map(p => ({ ...p, ids: [...p.ids] }))
  if (nparts?.length) for (const c of newCh) {
    const at = after.get(c.t[0])
    const p = nparts.find(x => at && x.ids.includes(at)) ?? nparts[nparts.length - 1]
    const k = at ? p.ids.indexOf(at) + 1 : p.ids.length
    p.ids.splice(k || p.ids.length, 0, c.id)
  }
  return { all: out, parts: nparts }
}

// what the agent changed, how it checked it, its sources, mind map and versions: folded into one line
export function AgentTrail({ u }: { u: Update }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const t = TX[lang]
  const s = u.sec
  const all = versions(u.target)
  return <details className="aup-trail"><summary>✦ {t.by(ENGINEER[u.agent][ar ? 1 : 0], u.v, fmt(u.at, ar))}</summary>
    <p><a href={histHref(u.target)}>{ar ? '← النقاش في سجل النقاشات' : 'The discussion in the Discussion history →'}</a></p>
    {u.summary && <p>{u.summary}</p>}
    {!!u.changes.length && <ul>{u.changes.map((c, i) => <li key={i}>{c}</li>)}</ul>}
    {!!u.checks.length && <><b>{t.how}</b><ul className="aup-checks">{u.checks.map((c, i) => <li key={i} className={'r-' + c.res}><b>{t.res[c.res]}</b> {c.claim}{c.src && <small> — {/^https:\/\//.test(c.src) ? <a href={c.src} target="_blank" rel="noopener noreferrer">{c.src}</a> : c.src}</small>}</li>)}</ul></>}
    {s.map && <details className="aup-map"><summary>{t.map}</summary><Suspense fallback={<p className="note">…</p>}><MapBoard root={toNode(s.map, 'r')} title={s.title} initLevel={2} /></Suspense></details>}
    {s.links.length > 0 && <LinkList ids={s.links} label={t.links} />}
    {s.refs.length > 0 && <p>{t.refs}: {s.refs.join(' · ')}</p>}
    <b>{t.hist} ({all.length})</b>
    <ul>{all.map(v => <li key={v.id}>v{v.v} · {fmt(v.at, ar)} {v.live ? <b>· {t.live}</b> : <button className="ghost agd-small" onClick={() => setLive(u.target, v.id)}>{t.make}</button>}<br /><small>{v.summary}</small></li>)}</ul>
    <button className="ghost agd-small" onClick={() => setLive(u.target, null)}>{t.orig}</button>
  </details>
}

function LinkList({ ids, label }: { ids: string[]; label: string }) {
  const { lang } = useLang()
  const [es, setEs] = useState<{ id: string; t: string; href: string }[] | null>(null)
  useEffect(() => { let on = true; import('../lib/search').then(m => m.index()).then(all => { if (on) setEs(ids.map(id => all.find(e => e.id === id)).filter((e): e is NonNullable<typeof e> => !!e).map(e => ({ id: e.id, t: e.t[lang === 'ar' ? 1 : 0], href: e.href }))) }).catch(() => setEs([])); return () => { on = false } }, [ids.join(','), lang]) // eslint-disable-line react-hooks/exhaustive-deps
  return es && es.length ? <p className="cc-links"><b>{label}:</b> {es.map(e => <a key={e.id} href={e.href}>{e.t}</a>)}</p> : null
}
