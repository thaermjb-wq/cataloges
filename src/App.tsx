import Logo from './modules/Logo'
import { setTheme, useTheme } from './lib/theme'
import { Suspense, useEffect, useMemo, useState, type ComponentType } from 'react'
import { useLang } from './i18n'
import { useProgress, type Progress } from './lib/progress'
import { unseenSections, type Section } from './content/updates'
import { EtoAsk, EtoLearn, EtoPractice, ExAsk, ExLearn, ExPractice, OgAsk, OgLearn, OgPractice, TrayAsk, TrayLearn, TrayPractice } from './modules/Steps'
import { goBack, noteRoute, useCanGoBack } from './lib/back'

type L = [string, string]
type Sub = { id: 'learn' | 'ask' | 'practice'; C: ComponentType; done: (p: Progress) => number }
type Mod = { id: string; t: Key; subs: Sub[]; done: (p: Progress) => number; lead: Record<Sub['id'], L> }
type Key = keyof ReturnType<typeof useLang>['t']['mods']
const visited = (id: string) => (p: Progress) => (p.visited[id] ? 1 : 0)
const steps = (m: string, C: [ComponentType, ComponentType, ComponentType]): Sub[] =>
  (['learn', 'ask', 'practice'] as const).map((id, i) => ({ id, C: C[i], done: visited(`${m}/${id}`) }))
const avg = (subs: Sub[]) => (p: Progress) => subs.reduce((n, s) => n + Math.min(1, s.done(p)), 0) / subs.length
// The same three steps in every section: learn the lecture, ask about it, then do the real work
const STEP: Record<Sub['id'], L> = { learn: ['1 · Learn', '١ · تعلّم'], ask: ['2 · Check', '٢ · اختبر'], practice: ['3 · Practice', '٣ · طبّق'] }
const STEPN: Record<Sub['id'], L> = { learn: ['Learn', 'تعلّم'], ask: ['Check', 'اختبر'], practice: ['Practice', 'طبّق'] }
const STEPD: Record<Sub['id'], L> = { learn: ['Lecture and 3D', 'المحاضرة والمجسمات'], ask: ['Self-check quiz', 'اختبار ذاتي'], practice: ['Real RFQ work', 'عمل حقيقي على الطلبات'] }
// small line icons for the header controls
const Ico = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const MOON = 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z'
const SUN = 'M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z'
const Ring = ({ v }: { v: number }) => <svg className="ring" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><circle cx="18" cy="18" r="15" /><circle className="rv" cx="18" cy="18" r="15" style={{ strokeDasharray: `${(v / 100) * 94.25} 94.25` }} /></svg>
const mk = (id: string, t: Key, C: [ComponentType, ComponentType, ComponentType], lead: Mod['lead']): Mod => { const subs = steps(id, C); return { id, t, subs, done: avg(subs), lead } }
const MODS: Mod[] = [
  mk('og', 'oghub', [OgLearn, OgAsk, OgPractice], {
    learn: ['Overview, then ask, then in depth. Upstream, midstream and downstream each in the same eleven topics: what it produces, where, history, its parts and how they connect, the facilities, indoor and outdoor opportunities, what each area needs, why and its zone, new technology, and the opportunity size with its logic.', 'نظرة عامة ثم اسأل ثم بعمق. المنبع والنقل والمصب كلٌّ في الموضوعات الأحد عشر نفسها: ماذا ينتج، وأين، وتاريخه، وأجزاؤه وكيف ترتبط، والمنشآت، والفرص في الداخل والخارج، وما تحتاجه كل منطقة ولماذا ونطاقها، والتقنيات الجديدة، وحجم الفرصة بمنطقه.'],
    ask: ['Check yourself on facilities and hazardous areas. Questions are asked in Learn, next to the overview.', 'اختبر نفسك في المنشآت والمناطق الخطرة. الأسئلة تُطرح في «تعلّم» بجانب النظرة العامة.'],
    practice: ['Equip an area of a facility, check your answer, then send it to the product RFQs.', 'جهّز منطقة في منشأة وتحقق من إجابتك، ثم أرسلها إلى طلبات عروض المنتجات.'] }),
  mk('eto', 'etohub', [EtoLearn, EtoAsk, EtoPractice], {
    learn: ['Four catalogue groups in order: control stations and LCS; enclosures, DBs and switchgear; DB components and spares; junction boxes. Pick a group: its overview from the catalogues and resources, then ask, then in depth, then the RFQ for that group.', 'أربع مجموعات كتالوج بالترتيب: محطات التحكم؛ الأغلفة واللوحات والمفاتيح؛ مكونات اللوحات وقطع الغيار؛ صناديق التوصيل. اختر مجموعة: نظرتها العامة من الكتالوجات والمراجع، ثم اسأل، ثم بعمق، ثم طلب العرض لتلك المجموعة.'],
    ask: ['Check yourself on ETO products and standards. Questions are asked in Learn, inside each group.', 'اختبر نفسك في منتجات ETO والمعايير. الأسئلة تُطرح في «تعلّم» داخل كل مجموعة.'],
    practice: ['The whole-project RFQ for bulk electrical: every ETO group in one inquiry, with part numbers, the technical offer and the live design that changes as sizes and items change.', 'طلب المشروع الكامل للكميات الكهربائية: كل مجموعات ETO في طلب واحد، بأرقام القطع والعرض الفني والتصميم الحي الذي يتغير مع المقاسات والبنود.'] }),
  mk('tray', 'trayhub', [TrayLearn, TrayAsk, TrayPractice], {
    learn: ['Overview, then ask, then in depth: the tray route in 3D, what it consists of and how it connects, where the metres are and why, then the chapters as idea cards.', 'نظرة عامة ثم اسأل ثم بعمق: مسار الحوامل ثلاثي الأبعاد، ومما يتكون وكيف يرتبط، وأين الأمتار ولماذا، ثم الفصول كبطاقات أفكار.'],
    ask: ['Check yourself on cable tray. Questions are asked in Learn, next to the overview.', 'اختبر نفسك في حوامل الكابلات. الأسئلة تُطرح في «تعلّم» بجانب النظرة العامة.'],
    practice: ['The real work: the tray inquiry built in 3D with its part numbers, changing live as you edit.', 'العمل الحقيقي: طلب الحوامل مبنيًا ثلاثيًا بأرقام قطعه، ويتغير مباشرة أثناء التعديل.'] }),
  mk('ex', 'exhub', [ExLearn, ExAsk, ExPractice], {
    learn: ['Lighting, the fifth catalogue group: its overview from the catalogues and resources (linear, flood, high-bay, emergency, legacy and spares), then ask, then in depth, then the lighting RFQ.', 'الإنارة، مجموعة الكتالوج الخامسة: نظرتها العامة من الكتالوجات والمراجع (خطية وكشافات وعالية التعليق وطوارئ والقديمة وقطع الغيار)، ثم اسأل، ثم بعمق، ثم طلب عرض الإنارة.'],
    ask: ['Check yourself on Ex protection and products. Questions are asked in Learn.', 'اختبر نفسك في حماية Ex والمنتجات. الأسئلة تُطرح في «تعلّم».'],
    practice: ['The whole-project lighting RFQ: every fitting in one inquiry, with order codes and the technical offer.', 'طلب المشروع الكامل للإنارة: كل الوحدات في طلب واحد، برموز الطلب والعرض الفني.'] }),
]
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
  if (h.startsWith('maps') || h.startsWith('ai') || h === 'learn' || h === 'build') h = 'og/ask'
  h = OLD[h] ?? h
  const [m, s] = h.split('/')
  const mod = MODS.find(x => x.id === m)
  if (!mod) return ['og', 'learn']
  return [mod.id, mod.subs.some(x => x.id === s) ? s : 'learn']
}

export default function App() {
  const { p, visit, reset } = useProgress()
  const { lang, setLang, t } = useLang()
  const [[id, sub], setRoute] = useState(fromHash)
  const [confirm, setConfirm] = useState(false)
  const [query, setQuery] = useState(() => location.hash.split('?')[1] ?? '')
  useEffect(() => { const on = () => { setRoute(fromHash()); setQuery(location.hash.split('?')[1] ?? '') }; addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, [])
  const here = sub ? `${id}/${sub}` : id
  const fresh = useMemo(unseenSections, [here]) // recomputed after visiting What's new
  useEffect(() => { visit(here); noteRoute(here); scrollTo(0, 0) }, [here]) // eslint-disable-line react-hooks/exhaustive-deps

  const theme = useTheme()
  const canBack = useCanGoBack()
  const m = MODS.find(x => x.id === id)!
  const idx = MODS.indexOf(m)
  const total = Math.round((MODS.reduce((n, x) => n + Math.min(1, x.done(p)), 0) / MODS.length) * 100)
  const title = (x: Mod) => t.mods[x.t][0]
  const S = m.subs.find(x => x.id === sub)!
  const si = m.subs.indexOf(S)
  const Body = S.C
  const T = (x: L) => (lang === 'ar' ? x[1] : x[0])
  const back = lang === 'ar' ? '→' : '←', fwd = lang === 'ar' ? '←' : '→'
  // next in the path: the next step of this section, then the next section's first step
  const nextHref = si < 2 ? `#${m.id}/${m.subs[si + 1].id}` : idx < MODS.length - 1 ? `#${MODS[idx + 1].id}/learn` : ''
  const nextLabel = si < 2 ? T(STEP[m.subs[si + 1].id]) : idx < MODS.length - 1 ? title(MODS[idx + 1]) : ''
  const prevHref = si > 0 ? `#${m.id}/${m.subs[si - 1].id}` : idx > 0 ? `#${MODS[idx - 1].id}/practice` : ''
  const prevLabel = si > 0 ? T(STEP[m.subs[si - 1].id]) : idx > 0 ? title(MODS[idx - 1]) : ''

  const sec = (lang === 'ar' ? ['القسم', 'من'] : ['Section', 'of'])
  return (
    <div className="app">
      <a className="skip" href="#main">{lang === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
      <header className="top">
        <a className="brand" href="#og/learn" aria-label={t.brand}><Logo tag={t.logoTag} /></a>
        <div className="topr">
          <button className={'ib backb' + (canBack ? '' : ' off')} disabled={!canBack} onClick={goBack} aria-label={lang === 'ar' ? 'رجوع' : 'Back'} title={lang === 'ar' ? 'رجوع خطوة' : 'Back one step'}><Ico d={lang === 'ar' ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} /><span>{lang === 'ar' ? 'رجوع' : 'Back'}</span></button>
          <div className="prog" title={t.progressTitle}><Ring v={total} /><span><b>{total}%</b><small>{lang === 'ar' ? 'من الدورة' : 'of the course'}</small></span></div>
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
            <span className={'dot' + (d >= 1 ? ' full' : d > 0 ? ' part' : '')}>{d >= 1 ? '✓' : i + 1}</span><span className="navt">{title(x)}<small>{Math.round(d * 3)}/3 {lang === 'ar' ? 'خطوات' : 'steps'}</small></span>{fresh.has(x.id as Section) && <span className="newdot" title={lang === 'ar' ? 'جديد في آخر تحديث' : 'New in the latest update'}>{lang === 'ar' ? 'جديد' : 'New'}</span>}</a>
            {x.id === id && <div className="navsub">{x.subs.map(y => <a key={y.id} href={`#${x.id}/${y.id}`} className={(y.id === sub ? 'on' : '') + (Math.min(1, y.done(p)) >= 1 ? ' done' : '')} aria-current={y.id === sub ? 'page' : undefined}><i />{T(STEPN[y.id])}<small>{T(STEPD[y.id])}</small></a>)}</div>}
          </div>
        })}</div>
        <div className="navfoot">
          <div className="meter" title={t.progressTitle}><i style={{ width: `${total}%` }} /></div>
          <span className="pct">{t.complete(total)}</span>
          <button className="linkbtn" onClick={() => { if (confirm) { reset(); setConfirm(false) } else { setConfirm(true); setTimeout(() => setConfirm(false), 3000) } }}>{confirm ? t.resetConfirm : t.reset}</button>
        </div>
      </div></nav>
      <main id="main">
        <div className="in">
          <header className="phead">
            <p className="eyebrow">{sec[0]} {idx + 1} {sec[1]} {MODS.length}</p>
            <h1>{title(m)}</h1>
            <ol className="stepper" role="tablist" aria-label={title(m)}>{m.subs.map((y, k) => {
              const dn = Math.min(1, y.done(p)) >= 1
              return <li key={y.id} className={(y.id === sub ? 'on' : '') + (dn ? ' done' : '')}><a role="tab" aria-selected={y.id === sub} href={`#${m.id}/${y.id}`}>
                <span className="sn">{dn && y.id !== sub ? '✓' : k + 1}</span><span className="st"><b>{T(STEPN[y.id])}</b><small>{T(STEPD[y.id])}</small></span></a></li>
            })}</ol>
            <p className="lead">{T(m.lead[S.id])}</p>
            {lang === 'ar' && <p className="note review">{t.review}</p>}
          </header>
          <Suspense fallback={<div className="skel"><i /><i /><i /><p className="note">{t.loading3d}</p></div>}><Body key={here + '?' + query} /></Suspense>
          <nav className="next" aria-label={t.next}>
            {prevHref && <a className="pv" href={prevHref}><small>{lang === 'ar' ? 'السابق' : 'Previous'}</small><b>{back} {prevLabel}</b></a>}
            {nextHref && <a className="fwd" href={nextHref}><small>{t.next}</small><b>{nextLabel} {fwd}</b></a>}
          </nav>
          <p className="note foot">{t.foot}</p>
        </div>
      </main>
    </div>
  )
}
