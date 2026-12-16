import Logo from './modules/Logo'
import { setTheme, useTheme } from './lib/theme'
import { lazy, Suspense, useEffect, useMemo, useState, type ComponentType } from 'react'
import { CHAPTERS, QUIZ } from './content/lessons'
import { PRODUCTS } from './content/products3d'
import { EQUIP_KEYS } from './content/equipment3d'
import { useLang } from './i18n'
import { useProgress, type Progress } from './lib/progress'
import { unseenSections, type Section } from './content/updates'
import Explainer from './modules/Explainer'
import TrayDesign from './modules/TrayDesign'
import { BuildGuide, EtoProducts, Hazards, MiddleEast, MindMap, Process, Quiz } from './modules/Sections'

// The 3D pages pull in three.js, so they load as their own chunks.
const Lab3D = lazy(() => import('./modules/Lab3D'))
const RfqReview = lazy(() => import('./modules/RfqReview'))
const TrayExplorer = lazy(() => import('./modules/TrayExplorer'))
const TrayProject = lazy(() => import('./modules/TrayProject'))
const TrayCatalog = lazy(() => import('./modules/TrayCatalog'))
const Library = lazy(() => import('./modules/Library'))
const FacilityExplorer = lazy(() => import('./modules/FacilityExplorer'))
const OtherEx = lazy(() => import('./modules/OtherEx'))
const EatonLibrary = lazy(() => import('./modules/EatonLibrary'))
const Opportunities = lazy(() => import('./modules/Opportunities'))
const IntelCentre = lazy(() => import('./modules/IntelCentre'))
const Updates = lazy(() => import('./modules/Updates'))
const DeepLib = lazy(() => import('./modules/DeepLib'))
const DeepOg = () => <DeepLib track="og" />
const DeepEx = () => <DeepLib track="ex" />
const DeepTray = () => <DeepLib track="tray" />
const MasterMaps = lazy(() => import('./modules/MyMaps').then(m => ({ default: m.MasterMaps })))
const AskMaps = lazy(() => import('./modules/MyMaps').then(m => ({ default: m.AskMaps })))
const CheatSheets = lazy(() => import('./modules/MyMaps').then(m => ({ default: m.CheatSheets })))
const ETO_KEYS = PRODUCTS.filter(x => x.key !== 'ct').map(x => x.key)
const EtoLab = () => <Lab3D only={ETO_KEYS} />
const TrayParts = () => <Lab3D only={['ct']} />
const EquipLab = () => <Lab3D only={EQUIP_KEYS} />
// One shared RFQ engine, opened from each product family
const RfqEto = () => <RfqReview family="eto" />
const RfqTray = () => <RfqReview family="tray" />
const RfqEx = () => <RfqReview family="ex" />

type Key = keyof ReturnType<typeof useLang>['t']['mods']
type Sub = { id: string; t: Key; C: ComponentType; done: (p: Progress) => number }
type Mod = { id: string; t: Key; C?: ComponentType; subs?: Sub[]; done: (p: Progress) => number; group: number }
const visited = (id: string) => (p: Progress) => (p.visited[id] ? 1 : 0)
const avg = (subs: Sub[]) => (p: Progress) => subs.reduce((n, s) => n + Math.min(1, s.done(p)), 0) / subs.length
const OG: Sub[] = [
  { id: 'facilities', t: 'facx', C: FacilityExplorer, done: visited('og/facilities') },
  { id: 'equip', t: 'equip3d', C: EquipLab, done: p => EQUIP_KEYS.filter(k => (p.parts[k]?.length ?? 0) > 0).length / EQUIP_KEYS.length },
  { id: 'value', t: 'og101', C: Explainer, done: p => p.chapters.length / CHAPTERS.length },
  { id: 'deep', t: 'deepog', C: DeepOg, done: visited('og/deep') },
  { id: 'haz', t: 'haz', C: Hazards, done: visited('og/haz') },
  { id: 'opp', t: 'opp', C: Opportunities, done: visited('og/opp') },
  { id: 'me', t: 'me', C: MiddleEast, done: visited('og/me') },
]
const ETO: Sub[] = [
  { id: '3d', t: 'lab', C: EtoLab, done: p => ETO_KEYS.filter(k => (p.parts[k]?.length ?? 0) > 0).length / ETO_KEYS.length },
  { id: 'rules', t: 'eto', C: EtoProducts, done: visited('eto/rules') },
  { id: 'flow', t: 'process', C: Process, done: visited('eto/flow') },
  { id: 'rfq', t: 'rfqfam', C: RfqEto, done: visited('eto/rfq') },
]
const TRAY: Sub[] = [
  { id: 'project', t: 'trayproj', C: TrayProject, done: visited('tray/project') },
  { id: 'route', t: 'tray3d', C: TrayExplorer, done: visited('tray/route') },
  { id: 'parts', t: 'ctparts', C: TrayParts, done: p => ((p.parts.ct?.length ?? 0) > 0 ? 1 : 0) },
  { id: 'catalog', t: 'trcat', C: TrayCatalog, done: visited('tray/catalog') },
  { id: 'design', t: 'tray', C: TrayDesign, done: visited('tray/design') },
  { id: 'deep', t: 'deeptray', C: DeepTray, done: visited('tray/deep') },
  { id: 'rfq', t: 'rfqfam', C: RfqTray, done: visited('tray/rfq') },
]
const EX: Sub[] = [
  { id: 'eaton', t: 'eaton', C: EatonLibrary, done: visited('ex/eaton') },
  { id: 'products', t: 'exprod', C: OtherEx, done: visited('ex/products') },
  { id: 'deep', t: 'deepex', C: DeepEx, done: visited('ex/deep') },
  { id: 'rfq', t: 'rfqfam', C: RfqEx, done: visited('ex/rfq') },
]
const MAPS: Sub[] = [
  { id: 'master', t: 'mmaster', C: MasterMaps, done: visited('maps/master') },
  { id: 'ask', t: 'mask', C: AskMaps, done: visited('maps/ask') },
  { id: 'sheets', t: 'msheets', C: CheatSheets, done: visited('maps/sheets') },
  { id: 'mind', t: 'map', C: MindMap, done: visited('maps/mind') },
  { id: 'quiz', t: 'quiz', C: Quiz, done: p => Object.keys(p.quiz).length / QUIZ.length },
]
const AI: Sub[] = [
  { id: 'centre', t: 'intel', C: IntelCentre, done: visited('ai/centre') },
  { id: 'updates', t: 'whatsnew', C: Updates, done: visited('ai/updates') },
  { id: 'memory', t: 'learn', C: Library, done: visited('ai/memory') },
  { id: 'build', t: 'build', C: BuildGuide, done: visited('ai/build') },
]
// Exactly four primary sections: Oil & Gas Academy, Product Engineering Academy (three families), My Maps, AI Intelligence Centre
const MODS: Mod[] = [
  { id: 'og', t: 'oghub', subs: OG, done: avg(OG), group: 0 },
  { id: 'eto', t: 'etohub', subs: ETO, done: avg(ETO), group: 1 },
  { id: 'tray', t: 'trayhub', subs: TRAY, done: avg(TRAY), group: 1 },
  { id: 'ex', t: 'exhub', subs: EX, done: avg(EX), group: 1 },
  { id: 'maps', t: 'mapshub', subs: MAPS, done: avg(MAPS), group: 2 },
  { id: 'ai', t: 'aihub', subs: AI, done: avg(AI), group: 3 },
]
const GROUPS: [string, string][] = [['01 · Oil & Gas Academy', '01 · أكاديمية النفط والغاز'], ['02 · Product Engineering Academy', '02 · أكاديمية هندسة المنتجات'], ['03 · My Maps', '03 · خرائطي'], ['04 · AI Intelligence Centre', '04 · مركز الذكاء الاصطناعي']]
// Old links still land in the right place
const LEGACY: Record<string, string> = { lab: 'eto/3d', process: 'eto/flow', tray3d: 'tray/route', og101: 'og/value', me: 'og/me', haz: 'og/haz', map: 'maps/mind', rfq: 'eto/rfq', learn: 'ai/memory', quiz: 'maps/quiz', build: 'ai/build' }
const fromHash = (): [string, string] => {
  let h = location.hash.slice(1).split('?')[0]
  h = LEGACY[h] ?? h
  const [m, s] = h.split('/')
  const mod = MODS.find(x => x.id === m)
  if (!mod) return ['og', 'facilities']
  if (!mod.subs) return [mod.id, '']
  return [mod.id, mod.subs.some(x => x.id === s) ? s : mod.subs[0].id]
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
  useEffect(() => { visit(here); scrollTo(0, 0) }, [here]) // eslint-disable-line react-hooks/exhaustive-deps

  const theme = useTheme()
  const m = MODS.find(x => x.id === id)!
  const idx = MODS.indexOf(m)
  const total = Math.round((MODS.reduce((n, x) => n + Math.min(1, x.done(p)), 0) / MODS.length) * 100)
  const title = (x: Mod) => t.mods[x.t][0]
  const S = m.subs?.find(x => x.id === sub)
  const Body = S ? S.C : m.C!
  const back = lang === 'ar' ? '→' : '←', fwd = lang === 'ar' ? '←' : '→'

  return (
    <div className="app">
      <header className="top">
        <a className="brand" href="#og" aria-label={t.brand}><Logo name={t.logoName} tag={t.logoTag} /></a>
        <button className="ghost lang" lang={lang === 'ar' ? 'en' : 'ar'} aria-label={t.langSwitchLabel} onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{t.langSwitch}</button>
        <button className="ghost" aria-label={lang === 'ar' ? (theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح') : (theme === 'light' ? 'Dark mode' : 'Light mode')} title={lang === 'ar' ? 'المظهر' : 'Theme'} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme === 'light' ? '☾' : '☀'}</button>
        <div className="meter" title={t.progressTitle}><i style={{ width: `${total}%` }} /></div>
        <span className="pct">{t.complete(total)}</span>
        <button className="ghost" onClick={() => { if (confirm) { reset(); setConfirm(false) } else { setConfirm(true); setTimeout(() => setConfirm(false), 3000) } }}>
          {confirm ? t.resetConfirm : t.reset}</button>
      </header>
      <nav className="side-nav" aria-label={t.modules}><div className="navin scroll">{GROUPS.map((g, gi) => <div key={g[0]} className="navgrp">
        <h2>{lang === 'ar' ? g[1] : g[0]}</h2>
        {MODS.filter(x => x.group === gi).map(x => {
          const d = Math.min(1, x.done(p)), i = MODS.indexOf(x)
          return <div key={x.id}><a href={'#' + x.id} className={x.id === id ? 'on' : ''} aria-current={x.id === id && !x.subs ? 'page' : undefined}>
            <span className={'dot' + (d >= 1 ? ' full' : d > 0 ? ' part' : '')}>{d >= 1 ? '✓' : i + 1}</span>{title(x)}{fresh.has(x.id as Section) && <span className="newdot" title={lang === 'ar' ? 'جديد في آخر تحديث' : 'New in the latest update'}>{lang === 'ar' ? 'جديد' : 'New'}</span>}</a>
            {x.subs && x.id === id && <div className="navsub">{x.subs.map(y => <a key={y.id} href={`#${x.id}/${y.id}`} className={y.id === sub ? 'on' : ''} aria-current={y.id === sub ? 'page' : undefined}>{t.mods[y.t][0]}</a>)}</div>}
          </div>
        })}</div>)}</div></nav>
      <main>
        <div className="in">
          <h1>{title(m)}{S && <span className="h1sub"> · {t.mods[S.t][0]}</span>}</h1>
          {m.subs && <div className="hubtabs" role="tablist" aria-label={title(m)}>{m.subs.map(y => <a key={y.id} role="tab" aria-selected={y.id === sub} href={`#${m.id}/${y.id}`} className={y.id === sub ? 'on' : ''}>
            {Math.min(1, y.done(p)) >= 1 && <span className="tick">✓ </span>}{t.mods[y.t][0]}</a>)}</div>}
          <p className="lead">{t.mods[S ? S.t : m.t][1]}</p>
          {lang === 'ar' && <p className="note review">{t.review}</p>}
          <Suspense fallback={<p className="lead">{t.loading3d}</p>}><Body key={here + '?' + query} /></Suspense>
          <div className="next">
            {idx > 0 && <a href={'#' + MODS[idx - 1].id}>{back} {title(MODS[idx - 1])}</a>}
            {idx < MODS.length - 1 && <a className="fwd" href={'#' + MODS[idx + 1].id}>{t.next}: {title(MODS[idx + 1])} {fwd}</a>}
          </div>
          <p className="note foot">{t.foot}</p>
        </div>
      </main>
    </div>
  )
}
