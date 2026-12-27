import Logo from './modules/Logo'
import { setTheme, useTheme } from './lib/theme'
import { Suspense, lazy, useEffect, useMemo, useState, type ComponentType } from 'react'
import { canGoBack, goBack, onTrail } from './lib/nav'
import { BrainstormLayer } from './modules/AddBS'
import type { Card } from './modules/Studio'
const Studio = lazy(() => import('./modules/Studio'))
const History = lazy(() => import('./modules/History'))
const CARDS: Card[] = ['maps', 'brainstorm', 'studio', 'library']
import { openChat } from './lib/focus'
import { useLang } from './i18n'
import { useProgress, type Progress } from './lib/progress'
import { unseenSections, type Section } from './content/updates'
import { ExAsk, ExLearn, ExPractice, MiAsk, MiMap, MiRadar, OgAsk, OgLearn, OgPractice, TrayAsk, TrayLearn, TrayPractice } from './modules/Steps'

type L = [string, string]
type Sub = { id: 'learn' | 'ask' | 'practice'; C: ComponentType; done: (p: Progress) => number }
type Mod = { id: string; t: Key; subs: Sub[]; done: (p: Progress) => number; lead: Record<Sub['id'], L>; names?: Record<Sub['id'], [L, L, L]> }
type Key = keyof ReturnType<typeof useLang>['t']['mods']
const visited = (id: string) => (p: Progress) => (p.visited[id] ? 1 : 0)
const steps = (m: string, C: [ComponentType, ComponentType, ComponentType]): Sub[] =>
  (['learn', 'ask', 'practice'] as const).map((id, i) => ({ id, C: C[i], done: visited(`${m}/${id}`) }))
const avg = (subs: Sub[]) => (p: Progress) => subs.reduce((n, s) => n + Math.min(1, s.done(p)), 0) / subs.length
// The same three steps in every section: learn the lecture, ask about it, then do the real work
const STEP: Record<Sub['id'], L> = { learn: ['1 · Learn', '١ · تعلّم'], ask: ['2 · Ask', '٢ · اسأل'], practice: ['3 · RFQ', '٣ · طلب العرض'] }
const STEPN: Record<Sub['id'], L> = { learn: ['Learn', 'تعلّم'], ask: ['Ask', 'اسأل'], practice: ['RFQ', 'طلب العرض'] }
const STUDIO_N: Record<Card, L> = { maps: ['My Maps', 'خرائطي'], brainstorm: ['Brainstorm', 'العصف الذهني'], studio: ['AI Presentation Studio', 'استوديو العروض'], library: ['Presentation Library', 'مكتبة العروض'] }
const STEPD: Record<Sub['id'], L> = { learn: ['Lecture and 3D', 'المحاضرة والمجسمات'], ask: ['Questions and maps', 'أسئلة وخرائط'], practice: ['Project or single item, live 3D', 'مشروع أو بند واحد، ثلاثي الأبعاد مباشر'] }
// small line icons for the header controls
const Ico = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const MOON = 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z'
const SUN = 'M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z'
const Ring = ({ v }: { v: number }) => <svg className="ring" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><circle cx="18" cy="18" r="15" /><circle className="rv" cx="18" cy="18" r="15" style={{ strokeDasharray: `${(v / 100) * 94.25} 94.25` }} /></svg>
const mk = (id: string, t: Key, C: [ComponentType, ComponentType, ComponentType], lead: Mod['lead'], names?: Mod['names']): Mod => { const subs = steps(id, C); return { id, t, subs, done: avg(subs), lead, names } }
const MODS: Mod[] = [
  mk('og', 'oghub', [OgLearn, OgAsk, OgPractice], {
    learn: ['The value chain in 3D, from the well to the refinery.', 'سلسلة القيمة ثلاثية الأبعاد، من البئر إلى المصفاة.'],
    ask: ['Ask, and see each answer as a map.', 'اسأل، وشاهد كل جواب خريطة.'],
    practice: ['Equip a facility area, then send it to the RFQ.', 'جهّز منطقة في منشأة، ثم أرسلها إلى طلب العرض.'] }),
  mk('ex', 'exhub', [ExLearn, ExAsk, ExPractice], {
    learn: ['Ex products in the order of the electrical system.', 'منتجات Ex بترتيب المنظومة الكهربائية.'],
    ask: ['Ask about Ex products and protection; each answer is a map.', 'اسأل عن منتجات Ex والحماية؛ كل جواب خريطة.'],
    practice: ['One RFQ for a project or a single item.', 'طلب عرض واحد لمشروع أو لبند واحد.'] }),
  mk('tray', 'trayhub', [TrayLearn, TrayAsk, TrayPractice], {
    learn: ['The cable tray route in 3D, part by part.', 'مسار حوامل الكابلات ثلاثي الأبعاد، قطعة قطعة.'],
    ask: ['Ask about cable tray; each answer is a map.', 'اسأل عن حوامل الكابلات؛ كل جواب خريطة.'],
    practice: ['One RFQ for a project or a single item.', 'طلب عرض واحد لمشروع أو لبند واحد.'] }),
  // Section 4 is not a lesson: a live market register, mapped in three layers, hunted by RADAR and kept by the Section Manager
  mk('mi', 'mihub', [MiMap, MiAsk, MiRadar], {
    learn: ['The market: region, country, sector, projects.', 'السوق: المنطقة والدولة والقطاع والمشاريع.'],
    ask: ['Discuss the market and update the register.', 'ناقش السوق وحدّث السجل.'],
    practice: ['RADAR hunts new leads country by country.', 'يبحث RADAR عن فرص جديدة دولةً بعد دولة.'] },
    { learn: [['1 · Map', '١ · الخريطة'], ['Map', 'الخريطة'], ['Region, country, sector', 'المنطقة والدولة والقطاع']], ask: [['2 · Ask', '٢ · اسأل'], ['Ask', 'اسأل'], ['Evidence and Update the Manager', 'الأدلة وتحديث المدير']], practice: [['3 · RADAR', '٣ · RADAR'], ['RADAR', 'RADAR'], ['Hunt, evaluation, register, sources', 'البحث والتقييم والسجل والمصادر']] }),
]
// a section may name its steps differently (Section 4: Map, Ask, RADAR)
const stepL = (m: Mod, id: Sub['id'], k: 0 | 1 | 2): L => m.names?.[id][k] ?? [STEP, STEPN, STEPD][k][id]
// Old links still land in the right place
const OLD: Record<string, string> = {
  'og/facilities': 'og/learn', 'og/value': 'og/learn', 'og/deep': 'og/learn', 'og/haz': 'og/learn', 'og/equip': 'og/practice', 'og/opp': 'og/learn', 'og/me': 'og/learn',
  'eto/3d': 'eto/learn', 'eto/rules': 'eto/learn', 'eto/flow': 'eto/learn', 'eto/rfq': 'eto/practice',
  'tray/route': 'tray/learn', 'tray/parts': 'tray/learn', 'tray/design': 'tray/learn', 'tray/deep': 'tray/learn', 'tray/project': 'tray/practice', 'tray/catalog': 'tray/practice', 'tray/rfq': 'tray/practice',
  'ex/eaton': 'ex/learn', 'ex/products': 'ex/learn', 'ex/deep': 'ex/learn', 'ex/rfq': 'ex/practice',
  lab: 'eto/learn', process: 'eto/learn', tray3d: 'tray/learn', og101: 'og/learn', me: 'og/learn', haz: 'og/learn', rfq: 'eto/practice', quiz: 'og/ask', map: 'og/ask',
}
const fromHash = (): [string, string] => {
  let h = location.hash.slice(1).split('?')[0]
  if (h.startsWith('history')) return ['history', '']
  if (h.startsWith('studio')) { const c = h.split('/')[1] as Card; return ['studio', CARDS.includes(c) ? c : 'brainstorm'] }
  if (h.startsWith('maps') || h.startsWith('ai') || h === 'learn' || h === 'build') h = 'og/ask'
  h = OLD[h] ?? h
  const [m0, s] = h.split('/')
  const m = m0 === 'eto' ? 'ex' : m0 // ETO now lives inside Ex products
  const mod = MODS.find(x => x.id === m)
  if (!mod) return ['og', 'learn']
  return [mod.id, mod.subs.some(x => x.id === s) ? s : 'learn']
}

const Search = lazy(() => import('./modules/Search'))
const ClaudeHub = lazy(() => import('./modules/ClaudeChat'))
// Back, on every page: walks back through the pages and layers visited, or up one level
function BackBtn({ lang }: { lang: string }) {
  const [, bump] = useState(0)
  useEffect(() => onTrail(() => bump(x => x + 1)), [])
  const ok = canGoBack(), lb = lang === 'ar' ? 'رجوع' : 'Back'
  return <button className="ib back-btn" aria-label={lb} title={lb} disabled={!ok} onClick={goBack}>
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={lang === 'ar' ? { transform: 'scaleX(-1)' } : undefined}><path d="M15 5l-7 7 7 7" /></svg></button>
}

export default function App() {
  const { p, visit, reset } = useProgress()
  const { lang, setLang, t } = useLang()
  const [[id, sub], setRoute] = useState(fromHash)
  const [confirm, setConfirm] = useState(false)
  const [find, setFind] = useState(false)
  const [query, setQuery] = useState(() => location.hash.split('?')[1] ?? '')
  useEffect(() => { const on = () => { setRoute(fromHash()); setQuery(location.hash.split('?')[1] ?? '') }; addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, [])
  const here = sub ? `${id}/${sub}` : id
  const fresh = useMemo(unseenSections, [here]) // recomputed after visiting What's new
  // long paragraphs: 4 lines with "Show more"; tapping opens the full text, "Show less" folds it back and returns to it
  useEffect(() => {
    const LINES = 4
    const label = (open: boolean) => document.documentElement.lang === 'ar' ? (open ? 'عرض أقل ▴' : 'عرض المزيد ▾') : (open ? 'Show less ▴' : 'Show more ▾')
    const scan = () => {
      document.querySelectorAll<HTMLElement>('main p:not(.note):not(.lead), main dd, main blockquote').forEach(el => {
        if (el.closest('[contenteditable], form, .chat, .cc-msgs, .cadw, td, th, figcaption, .pov, .lesson') || el.querySelector('a,button,input,select,textarea,img,canvas')) return
        if (el.dataset.clamp === '0') { el.dataset.moreL = label(true); return }
        const lh = parseFloat(getComputedStyle(el).lineHeight) || 22
        if (!el.dataset.clamp) { if (el.scrollHeight > lh * (LINES + 1.5)) el.dataset.clamp = '1'; else return }
        el.dataset.moreL = label(false)
        if (!el.style.getPropertyValue('--mbg')) { // the label band takes the colour of whatever the paragraph sits on
          let n: HTMLElement | null = el, c = ''
          while (n && (!c || c === 'transparent' || c.startsWith('rgba(0, 0, 0, 0)'))) { c = getComputedStyle(n).backgroundColor; n = n.parentElement }
          if (c) el.style.setProperty('--mbg', c)
        }
        if (el.dataset.clamp === '1' && el.scrollHeight <= el.clientHeight + 2) delete el.dataset.clamp // text got shorter
      })
    }
    let t = 0
    const later = () => { clearTimeout(t); t = window.setTimeout(scan, 250) }
    const mo = new MutationObserver(later); mo.observe(document.body, { childList: true, subtree: true, characterData: true })
    const on = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-clamp]')
      if (!el || (e.target as HTMLElement).closest('a,button,input,select,textarea') || String(getSelection() ?? '').length) return
      const open = el.dataset.clamp === '1'
      el.dataset.clamp = open ? '0' : '1'; el.dataset.moreL = label(open)
      if (!open && el.getBoundingClientRect().top < 70) el.scrollIntoView({ block: 'start', behavior: 'smooth' })
    }
    addEventListener('click', on); later()
    return () => { mo.disconnect(); removeEventListener('click', on); clearTimeout(t) }
  }, [])
  // one-line notes and intros open (and close) on tap
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('a,button,input,select,textarea,summary')) return
      const n = t.closest('.note:not(.keep), .lead')
      if (n && (n.classList.contains('open') || n.scrollHeight > n.clientHeight + 2)) n.classList.toggle('open')
    }
    addEventListener('click', on); return () => removeEventListener('click', on)
  }, [])
  useEffect(() => { visit(here); scrollTo(0, 0) }, [here]) // eslint-disable-line react-hooks/exhaustive-deps

  const theme = useTheme()
  const isStudio = id === 'studio', isHist = id === 'history'
  const m = MODS.find(x => x.id === id) ?? MODS[0]
  const idx = MODS.indexOf(m)
  const total = Math.round((MODS.reduce((n, x) => n + Math.min(1, x.done(p)), 0) / MODS.length) * 100)
  const title = (x: Mod) => t.mods[x.t][0]
  const S = m.subs.find(x => x.id === sub) ?? m.subs[0]
  const si = m.subs.indexOf(S)
  const Body = S.C
  const T = (x: L) => (lang === 'ar' ? x[1] : x[0])
  const back = lang === 'ar' ? '→' : '←', fwd = lang === 'ar' ? '←' : '→'
  // next in the path: the next step of this section, then the next section's first step
  const nextHref = si < 2 ? `#${m.id}/${m.subs[si + 1].id}` : idx < MODS.length - 1 ? `#${MODS[idx + 1].id}/learn` : ''
  const nextLabel = si < 2 ? T(stepL(m, m.subs[si + 1].id, 0)) : idx < MODS.length - 1 ? title(MODS[idx + 1]) : ''
  const prevHref = si > 0 ? `#${m.id}/${m.subs[si - 1].id}` : idx > 0 ? `#${MODS[idx - 1].id}/practice` : ''
  const prevLabel = si > 0 ? T(stepL(m, m.subs[si - 1].id, 0)) : idx > 0 ? title(MODS[idx - 1]) : ''

  const sec = (lang === 'ar' ? ['القسم', 'من'] : ['Section', 'of'])
  return (
    <div className="app">
      <a className="skip" href="#main">{lang === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
      {find && <Suspense fallback={null}><Search onClose={() => setFind(false)} /></Suspense>}
      <header className="top">
        <BackBtn lang={lang} />
        <a className="brand" href="#og/learn" aria-label={t.brand}><Logo tag={t.logoTag} /></a>
        <div className="topr">
          <div className="prog" title={t.progressTitle}><Ring v={total} /><span><b>{total}%</b><small>{lang === 'ar' ? 'من الدورة' : 'of the course'}</small></span></div>
          <button className="ib cc-btn" aria-label={lang === 'ar' ? 'اسأل Claude' : 'Ask Claude'} title={lang === 'ar' ? 'اسأل Claude عن هذه الصفحة' : 'Ask Claude about this page'} onClick={() => openChat()}>✦<span>{lang === 'ar' ? 'اسأل' : 'Ask'}</span></button>
          <button className="ib srch-btn" aria-label={lang === 'ar' ? 'البحث في الأكاديمية' : 'Search the academy'} onClick={() => setFind(true)}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg></button>
          <button className="ib lang" lang={lang === 'ar' ? 'en' : 'ar'} aria-label={t.langSwitchLabel} onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{lang === 'ar' ? 'EN' : 'ع'}</button>
          <button className="ib" aria-label={lang === 'ar' ? (theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح') : (theme === 'light' ? 'Dark mode' : 'Light mode')} title={lang === 'ar' ? 'المظهر' : 'Theme'} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}><Ico d={theme === 'light' ? MOON : SUN} /></button>
        </div>
      </header>
      <nav className="side-nav" aria-label={t.modules}><div className="navin scroll">
        <p className="navh">{lang === 'ar' ? 'مسار التعلم' : 'Learning path'}</p>
        <div className="navgrp">
        {MODS.map((x, i) => {
          const d = Math.min(1, x.done(p))
          return <div key={x.id} className={'navs' + (x.id === id ? ' cur' : '')}><a href={`#${x.id}/learn`} className={x.id === id ? 'on' : ''}>
            <span className={'dot' + (d >= 1 ? ' full' : d > 0 ? ' part' : '')}>{d >= 1 ? '✓' : i + 1}</span><span className="navt">{title(x)}<small>{Math.round(d * 3)}/3 {lang === 'ar' ? 'خطوات' : 'steps'}</small></span>{(fresh.has(x.id as Section) || (x.id === 'ex' && fresh.has('eto'))) && <span className="newdot" title={lang === 'ar' ? 'جديد في آخر تحديث' : 'New in the latest update'}>{lang === 'ar' ? 'جديد' : 'New'}</span>}</a>
            {x.id === id && <div className="navsub">{x.subs.map(y => <a key={y.id} href={`#${x.id}/${y.id}`} className={(y.id === sub ? 'on' : '') + (Math.min(1, y.done(p)) >= 1 ? ' done' : '')} aria-current={y.id === sub ? 'page' : undefined}><i />{T(stepL(x, y.id, 1))}<small>{T(stepL(x, y.id, 2))}</small></a>)}</div>}
          </div>
        })}</div>
        <p className="navh">{lang === 'ar' ? 'المخرجات' : 'Output'}</p>
        <div className="navgrp"><div className={'navs' + (isStudio ? ' cur' : '')}><a href="#studio/brainstorm" className={isStudio ? 'on' : ''}>
          <span className="dot sticon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M8 4.5h8l4.2 4.4c.5.6.1 1.4-.6 1.4H4.4c-.7 0-1.1-.8-.6-1.4z" /><path d="M4.6 14h14.8" /><path d="M5.6 18.2h12.8" /></svg></span><span className="navt">{lang === 'ar' ? 'استوديو المخرجات والعروض' : 'Output & Presentation Studio'}<small>{lang === 'ar' ? 'خرائط · عصف ذهني · عروض · مكتبة' : 'Maps · Brainstorm · Presentations · Library'}</small></span></a>
          {isStudio && <div className="navsub">{CARDS.map(c => <a key={c} href={`#studio/${c}`} className={c === sub ? 'on' : ''} aria-current={c === sub ? 'page' : undefined}><i />{T(STUDIO_N[c])}</a>)}</div>}
        </div></div>
        <div className="navgrp"><div className={'navs' + (isHist ? ' cur' : '')}><a href="#history" className={isHist ? 'on' : ''}>
          <span className="dot sticon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6" /><path d="M3.5 4.5V9H8" /><path d="M12 7.5V12l3 2" /></svg></span><span className="navt">{lang === 'ar' ? 'سجل النقاشات' : 'Discussion history'}<small>{lang === 'ar' ? 'ما ناقشته وما أُضيف' : 'What you discussed and what was added'}</small></span></a>
        </div></div>
        <div className="navfoot">
          <div className="meter" title={t.progressTitle}><i style={{ width: `${total}%` }} /></div>
          <span className="pct">{t.complete(total)}</span>
          <button className="linkbtn" onClick={() => { if (confirm) { reset(); setConfirm(false) } else { setConfirm(true); setTimeout(() => setConfirm(false), 3000) } }}>{confirm ? t.resetConfirm : t.reset}</button>
        </div>
      </div></nav>
      <main id="main">
        <div className="in">
          {isHist ? <>
          <header className="phead">
            <p className="eyebrow">{lang === 'ar' ? 'المخرجات' : 'Output'}</p>
            <h1>{lang === 'ar' ? 'سجل النقاشات' : 'Discussion history'}</h1>
          </header>
          <Suspense fallback={<div className="skel"><i /><i /><i /></div>}><History /></Suspense>
          </> : isStudio ? <>
          <header className="phead">
            <p className="eyebrow">{lang === 'ar' ? 'المخرجات' : 'Output'}</p>
            <h1>{lang === 'ar' ? 'استوديو المخرجات والعروض' : 'Output & Presentation Studio'}</h1>
            <p className="lead">{lang === 'ar' ? 'الجانب الآخر من الأكاديمية: حوّل ما تعلّمته إلى عروض ومستندات. لخّص بالخرائط، واجمع في العصف الذهني ونظّم، ثم دع وكيل العروض يبني العرض، وراجعه وصدّره واحفظه لإعادة الاستخدام.' : 'The other side of the academy: turn what you learned into presentations and documents. Summarise with maps, collect and organise in Brainstorm, let the presentation agent build the deck, then review, export and keep it for reuse.'}</p>
          </header>
          <Suspense fallback={<div className="skel"><i /><i /><i /></div>}><Studio card={sub as Card} /></Suspense>
          </> : <>
          <header className="phead">
            <p className="eyebrow">{sec[0]} {idx + 1} {sec[1]} {MODS.length}</p>
            <h1>{title(m)}</h1>
            <ol className="stepper" role="tablist" aria-label={title(m)}>{m.subs.map((y, k) => {
              const dn = Math.min(1, y.done(p)) >= 1
              return <li key={y.id} className={(y.id === sub ? 'on' : '') + (dn ? ' done' : '')}><a role="tab" aria-selected={y.id === sub} href={`#${m.id}/${y.id}`}>
                <span className="sn">{dn && y.id !== sub ? '✓' : k + 1}</span><span className="st"><b>{T(stepL(m, y.id, 1))}</b><small>{T(stepL(m, y.id, 2))}</small></span></a></li>
            })}</ol>
            <p className="lead">{T(m.lead[S.id])}</p>
            {lang === 'ar' && <p className="note review">{t.review}</p>}
          </header>
          <Suspense fallback={<div className="skel"><i /><i /><i /><p className="note">{t.loading3d}</p></div>}><Body key={here + '?' + query} /></Suspense>
          <nav className="next" aria-label={t.next}>
            {prevHref && <a className="pv" href={prevHref}><small>{lang === 'ar' ? 'السابق' : 'Previous'}</small><b>{back} {prevLabel}</b></a>}
            {nextHref && <a className="fwd" href={nextHref}><small>{t.next}</small><b>{nextLabel} {fwd}</b></a>}
          </nav>
          </>}
          <p className="note foot">{t.foot}</p>
        </div>
      </main>
      <BrainstormLayer />
      <Suspense fallback={null}><ClaudeHub /></Suspense>
    </div>
  )
}
