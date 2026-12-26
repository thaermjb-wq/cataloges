// The discussion history: every conversation held with Claude on an academy page (kept on this device), with what
// the section agent added from it to the page. A conversation with messages not yet added shows as "not added
// yet", so the user can go back, finish the discussion and add it.
import { useMemo, useState } from 'react'
import { useLang } from '../i18n'
import { useMemory, versions, type Experience, type Update } from '../lib/memory'
import { openChat, type Sec } from '../lib/focus'
import { hashQuery } from '../lib/nav'
import type { Msg, Thread } from './ClaudeChat'
import Md from './Md'

const PRE = 'exa-cc:'
const fmt = (t: number, ar: boolean) => t ? new Date(t).toLocaleString(ar ? 'ar' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''
// pages saved before the title was kept: name and link them from their key
const guess = (k: string): { title: string; href: string; sec: Sec } => {
  const [p, ...r] = k.split(':'), v = r.join(':'), e = encodeURIComponent
  switch (p) {
    case 'p': return { title: v, href: `#ex/learn?p=${e(v)}`, sec: 'ex' }
    case 'st': return { title: v, href: `#ex/learn?st=${e(v)}`, sec: 'ex' }
    case 'i': return { title: v, href: `#ex/learn?i=${e(v)}`, sec: 'ex' }
    case 'lib': return { title: v, href: `#ex/learn?lib=${e(v)}`, sec: 'ex' }
    case 'ts': return { title: v, href: `#tray/learn?sy=${e(v)}`, sec: 'tray' }
    case 'tf': return { title: v, href: `#tray/learn?f=${e(v)}`, sec: 'tray' }
    case 'f': return { title: v, href: `#og/learn?f=${e(v)}`, sec: 'og' }
    case 'sk': return { title: r.slice(1).join(':') + ' · ' + r[0], href: `#og/learn?f=${e(r[0])}`, sec: 'og' }
    case 'sec': return { title: v, href: `#${v}/learn`, sec: v as Sec }
    default: return { title: k, href: '#', sec: 'ex' }
  }
}
type Item = { key: string; title: string; href: string; sec: Sec; msgs: Msg[]; sent: number; last: number; xp?: Experience; up?: Update; ups: Update[] }
type Filter = 'all' | 'open' | 'added'

const TX = {
  en: { lead: 'Every discussion you had with Claude on a page, and what the agent added from it. Kept on this device.', all: 'All', open: 'Not added yet', added: 'Added to the page', none: 'No discussions yet. Open any page and press "Ask Claude about this".',
    q: (n: number) => `${n} question${n === 1 ? '' : 's'}`, st: { open: (n: number) => `Not added yet: ${n} new message${n === 1 ? '' : 's'}`, queued: 'Waiting for the agent', working: 'The agent is writing it in', failed: 'The agent could not add it: try again on the page', added: (v: number, d: string) => `Added to the page · v${v} · ${d}`, only: 'Discussion only' },
    openP: 'Open the page', cont: 'Continue the discussion', show: 'Show the discussion', what: 'What the agent added', held: (n: number) => `${n} safety statement${n === 1 ? '' : 's'} waiting for your approval on the page`, you: 'You', claude: 'Claude', other: 'This discussion was held on another device: only its summary is here.', sum: (a: number, b: number, c: number) => `${a} discussions · ${b} added to pages · ${c} not added yet` },
  ar: { lead: 'كل نقاش أجريته مع Claude على صفحة، وما أضافه الوكيل منه. محفوظ على هذا الجهاز.', all: 'الكل', open: 'لم يُضف بعد', added: 'أُضيف إلى الصفحة', none: 'لا نقاشات بعد. افتح أي صفحة واضغط «اسأل Claude عن هذا».',
    q: (n: number) => `${n} سؤال`, st: { open: (n: number) => `لم يُضف بعد: ${n} رسالة جديدة`, queued: 'بانتظار الوكيل', working: 'الوكيل يكتبه في الصفحة', failed: 'لم يتمكن الوكيل من الإضافة: أعد المحاولة من الصفحة', added: (v: number, d: string) => `أُضيف إلى الصفحة · النسخة ${v} · ${d}`, only: 'نقاش فقط' },
    openP: 'افتح الصفحة', cont: 'تابع النقاش', show: 'اعرض النقاش', what: 'ما أضافه الوكيل', held: (n: number) => `${n} بيان سلامة بانتظار موافقتك في الصفحة`, you: 'أنت', claude: 'Claude', other: 'جرى هذا النقاش على جهاز آخر: يظهر ملخصه فقط.', sum: (a: number, b: number, c: number) => `${a} نقاش · ${b} أُضيف إلى الصفحات · ${c} لم يُضف بعد` },
}

export default function History() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const t = TX[lang]
  const mem = useMemory()
  const focusKey = useMemo(() => hashQuery().get('t') ?? '', [])
  const [f, setF] = useState<Filter>('all')
  const items = useMemo<Item[]>(() => {
    const m = new Map<string, Item>()
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i); if (!k?.startsWith(PRE)) continue
      try {
        const th = JSON.parse(localStorage.getItem(k) ?? 'null') as Thread | null
        if (!th?.msgs?.length) continue
        const key = k.slice(PRE.length), g = guess(key)
        m.set(key, { key, title: th.title || g.title, href: th.href || g.href, sec: (th.sec as Sec) || g.sec, msgs: th.msgs, sent: th.sent ?? 0, last: Math.max(...th.msgs.map(x => x.at || 0)), ups: [] })
      } catch { /* unreadable */ }
    }
    // what the agents wrote, also from conversations held on another device
    for (const u of mem.up) if (!m.has(u.target)) m.set(u.target, { key: u.target, title: u.title, href: u.href, sec: u.agent as Sec, msgs: [], sent: 0, last: u.at, ups: [] })
    for (const it of m.values()) {
      it.ups = versions(it.key)
      it.up = it.ups.find(u => u.live) ?? it.ups[0]
      it.xp = mem.xp.filter(x => x.target === it.key).sort((a, b) => b.at - a.at)[0]
      if (it.up) it.last = Math.max(it.last, it.up.at)
    }
    return [...m.values()].sort((a, b) => (a.key === focusKey ? -1 : b.key === focusKey ? 1 : b.last - a.last))
  }, [mem, focusKey])
  const isOpen = (it: Item) => it.msgs.filter(x => !x.err).length > it.sent
  const shown = items.filter(it => f === 'all' || (f === 'open' ? isOpen(it) : !!it.up))
  const status = (it: Item) => {
    const n = it.msgs.filter(x => !x.err).length - it.sent
    if (it.xp?.status === 'queued') return ['wait', t.st.queued]
    if (it.xp?.status === 'working') return ['wait', t.st.working]
    if (n > 0 && it.xp?.status === 'failed') return ['bad', t.st.failed]
    if (n > 0) return ['open', t.st.open(n)]
    if (it.up) return ['ok', t.st.added(it.up.v, fmt(it.up.at, ar))]
    return ['', t.st.only]
  }
  return <div className="hist">
    <p className="lead">{t.lead}</p>
    <p className="note keep">{t.sum(items.length, items.filter(i => !!i.up).length, items.filter(isOpen).length)}</p>
    <div className="hist-f" role="tablist">{(['all', 'open', 'added'] as Filter[]).map(x => <button key={x} role="tab" aria-selected={f === x} className={f === x ? 'on' : ''} onClick={() => setF(x)}>{t[x]}</button>)}</div>
    {!shown.length && <p className="note keep">{t.none}</p>}
    {shown.map(it => {
      const [cls, st] = status(it)
      const qs = it.msgs.filter(x => x.r === 'u').length
      const held = it.up ? it.up.held.filter(h => !it.up!.okd.includes(h)).length : 0
      return <section key={it.key} className={'hist-c' + (it.key === focusKey ? ' hit' : '')}>
        <header><a href={it.href}><b>{it.title}</b></a><small>{it.sec.toUpperCase()} · {fmt(it.last, ar)}{qs ? ' · ' + t.q(qs) : ''}</small></header>
        <p className={'hist-st ' + cls}>{st}</p>
        {it.up && <details className="hist-add" open={it.key === focusKey}><summary>✦ {t.what} (v{it.up.v})</summary>
          {it.up.summary && <p>{it.up.summary}</p>}
          {!!it.up.changes.length && <ul>{it.up.changes.map((c, i) => <li key={i}>{c}</li>)}</ul>}
          {held > 0 && <p className="hist-st bad">⚠ {t.held(held)}</p>}
        </details>}
        {it.msgs.length > 0 ? <details className="hist-talk" open={it.key === focusKey && isOpen(it)}><summary>{t.show}</summary>
          {it.msgs.filter(x => !x.err).map((x, i) => <div key={i} className={'hist-m ' + x.r + (i >= it.sent ? ' new' : '')}>
            <b>{x.r === 'u' ? t.you : t.claude}</b><small> {fmt(x.at, ar)}</small>
            {x.r === 'u' ? <p>{x.t}</p> : <Md text={x.a?.answer ?? x.t} />}
          </div>)}
        </details> : <p className="note keep">{t.other}</p>}
        <div className="row"><a className="btn" href={it.href}>{t.openP}</a><button className="primary" onClick={() => { location.hash = it.href.slice(1); setTimeout(() => openChat({ key: it.key, title: it.title, sec: it.sec, href: it.href }), 600) }}>{t.cont}</button></div>
      </section>
    })}
  </div>
}
