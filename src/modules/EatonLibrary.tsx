// Private manufacturer library: the catalogues the owner supplied, split IEC / NEC, by product type and
// family. Photos, drawings and catalogue pages with captions and order codes; part-number decoders read
// off ordering pages and certificates; 3D assemblies sized from catalogue dimensions.
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import PageAI, { AgentOv } from './PageAI'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useLang } from '../i18n'
import { hashQuery } from '../lib/nav'
import { useTheme } from '../lib/theme'
import { cutFor, parseSrc, useEnt, useLib, type Ent, type Fam, type FamText, type Img, type Lib, type Page } from '../lib/eaton'
import { CamDirector, CutPlane, ProceduralModel, Studio, type Ctl, type ViewProps } from './Lab3D'
import { OPS, exdBox, flood, jbox, linear, mcb, station, type Op } from '../content/eaton3d'
import type { Part } from '../content/products3d'
import { famsFor, useSizes, type Sizes, type SizeSel } from '../lib/sizes'
import { Sized3D, SizeStepper } from './SizePicker'
import LightingLib, { type LibKind } from './LightingLib'

const TYPES: [string, string, string][] = [['lcs', 'Control stations', 'محطات التحكم'], ['sw', 'Switches and isolators', 'المفاتيح والعوازل'], ['db', 'DBs and enclosures', 'لوحات التوزيع والصناديق'], ['comp', 'Internal components', 'المكونات الداخلية'], ['jb', 'Junction boxes', 'صناديق التوصيل'], ['light', 'Lighting', 'الإنارة'], ['plug', 'Plugs and sockets', 'القوابس والمقابس'], ['acc', 'Accessories', 'الملحقات']]
const TX = {
  en: { title: 'Eaton product library', lead: 'Built from the Eaton Crouse-Hinds catalogues and certificates you supplied: real product photos, drawings and catalogue pages, organised by standard, product type and family, with part-number logic and 3D assemblies. Private study copy: the academy is not affiliated with Eaton.', all: 'All', search: 'Search a family, a type or an order code (e.g. GHG 411, EDS, FMVA)', fams: 'families', imgs: 'images', none: 'The private library files are not part of this build.', loading: 'Loading the library…', back: '← All families', ov: 'Overview', pho: 'Photos', drw: 'Drawings', pages: 'Catalogue pages', key: 'Part number', m3d: '3D assembly', std: 'Standard and philosophy', where: 'Where it is used', data: 'Key data', src: 'source', comps: 'Built-in component codes', cert: 'What the certificate says', lect: 'Lecture', prev: 'Previous', next: 'Next', read: 'Read aloud', stop: 'Stop', ex: 'Example', tap: 'Tap a part of the code', opts: 'Options in the catalogue', confirm: 'confirm', noKey: 'The catalogue lists a complete order number for each variant here (no positional code). Use the photos and catalogue pages, or search the code.', find: 'Find this code in the catalogues', found: 'found on', open: 'Open page', size: 'Catalogue size', area: 'Area', assemble: 'Assemble', disassemble: 'Disassemble', exploded: 'Exploded', cut: 'Cutaway', labels: 'Labels', cat: 'Size from the catalogue', approx: 'Inner part: typical construction, size approximate', noModel: 'No 3D model for this family yet: its catalogue gives no outside dimensions in text form, or the parts are not yet modelled.', page: 'p.', doc: 'Document', close: 'Close', results: 'Search results', generic: 'About this product type' },
  ar: { title: 'مكتبة منتجات Eaton', lead: 'مبنية من كتالوجات وشهادات Eaton Crouse-Hinds التي زوّدتنا بها: صور المنتجات الحقيقية والرسومات وصفحات الكتالوج، مرتبة حسب المعيار ونوع المنتج والعائلة، مع منطق أرقام القطع والتجميع ثلاثي الأبعاد. نسخة دراسة خاصة: الأكاديمية غير تابعة لـ Eaton.', all: 'الكل', search: 'ابحث عن عائلة أو نوع أو رقم طلب (مثل GHG 411 أو EDS أو FMVA)', fams: 'عائلات', imgs: 'صور', none: 'ملفات المكتبة الخاصة ليست ضمن هذا الإصدار.', loading: 'جارٍ تحميل المكتبة…', back: '→ كل العائلات', ov: 'نظرة عامة', pho: 'الصور', drw: 'الرسومات', pages: 'صفحات الكتالوج', key: 'رقم القطعة', m3d: 'التجميع ثلاثي الأبعاد', std: 'المعيار والفلسفة', where: 'أين يُستخدم', data: 'البيانات الرئيسية', src: 'المصدر', comps: 'رموز المكونات المدمجة', cert: 'ما تقوله الشهادة', lect: 'المحاضرة', prev: 'السابق', next: 'التالي', read: 'اقرأ بصوت', stop: 'إيقاف', ex: 'مثال', tap: 'انقر جزءًا من الرمز', opts: 'الخيارات في الكتالوج', confirm: 'يُؤكَّد', noKey: 'يذكر الكتالوج رقم طلب كاملًا لكل نوع هنا (دون رمز موضعي). استخدم الصور وصفحات الكتالوج أو ابحث عن الرمز.', find: 'ابحث عن هذا الرمز في الكتالوجات', found: 'وُجد في', open: 'افتح الصفحة', size: 'المقاس من الكتالوج', area: 'الموضع', assemble: 'تجميع', disassemble: 'تفكيك', exploded: 'مفكك', cut: 'مقطع', labels: 'التسميات', cat: 'المقاس من الكتالوج', approx: 'جزء داخلي: بناء نموذجي، المقاس تقريبي', noModel: 'لا يوجد نموذج ثلاثي الأبعاد لهذه العائلة بعد: لا يذكر كتالوجها الأبعاد الخارجية نصًا، أو لم تُنمذج أجزاؤها بعد.', page: 'ص', doc: 'المستند', close: 'إغلاق', results: 'نتائج البحث', generic: 'عن هذا النوع من المنتجات' },
}
type T = typeof TX.en
const stdTag = (s: string) => <span className={'eat-std s-' + s.replace('+', '')}>{s === 'NEC+IEC' ? 'NEC + IEC' : s === 'IND' ? 'Industrial' : s}</span>

// shows the cleaned product cut-out on a studio backdrop when there is one; drawings and pages stay as they are
function Pic({ e, alt, cls, raw }: { e: Ent | null; alt: string; cls?: string; raw?: boolean }) {
  const c = raw ? null : cutFor(e)
  const u = useEnt(c ?? e)
  return u ? <img className={(cls ?? '') + (c ? ' cutout' : '')} src={u} alt={alt} loading="lazy" /> : <span className={'eat-ph ' + (cls ?? '')} aria-hidden="true" />
}

export default function EatonLibrary() {
  const { lang } = useLang()
  const t = TX[lang]
  const lib = useLib()
  const q0 = useMemo(hashQuery, [])
  const [std, setStd] = useState<string>(q0.get('std') ?? 'all')
  const [type, setType] = useState<string>(q0.get('type') ?? 'all')
  const [fam, setFam] = useState<string>(q0.get('lib') ?? q0.get('f') ?? '')
  const [q, setQ] = useState(q0.get('lq') ?? '')
  const [view, setView] = useState<{ img?: Img; page?: Page } | null>(null)
  const [lt, setLt] = useState<'' | LibKind>(q0.get('lt') === '1' ? 'light' : q0.get('lt') === 'jb' ? 'jb' : (['db', 'comp', 'lcs', 'plug'] as const).find(k => k === q0.get('lt')) ?? '')
  useEffect(() => { scrollTo(0, 0) }, [fam, lt])
  if (lib === undefined) return <div className="eat"><p className="note">{t.loading}</p></div>
  if (lib === null) return <div className="eat"><h2>{t.title}</h2><p className="note">{t.none}</p></div>
  const F = lib.fams.find(f => f.id === fam)
  return <div className="eat">
    {lt ? <LightingLib lib={lib} kind={lt} onBack={() => setLt('')} onPage={p => setView({ page: p })} />
      : F ? <Family lib={lib} f={F} t={t} lang={lang} onBack={() => setFam('')} onOpen={setView} />
      : <Browse lib={lib} t={t} lang={lang} std={std} setStd={setStd} type={type} setType={setType} q={q} setQ={setQ} onFam={setFam} onOpen={setView} onLight={setLt} />}
    {view && <Viewer lib={lib} t={t} at={view} onClose={() => setView(null)} />}
  </div>
}

function Browse({ lib, t, lang, std, setStd, type, setType, q, setQ, onFam, onOpen, onLight }: { lib: Lib; t: T; lang: 'en' | 'ar'; std: string; setStd: (s: string) => void; type: string; setType: (s: string) => void; q: string; setQ: (s: string) => void; onFam: (f: string) => void; onOpen: (v: { img?: Img }) => void; onLight: (k: LibKind) => void }) {
  const counts = useMemo(() => { const c: Record<string, number> = {}; for (const i of lib.imgs) c[i.fam] = (c[i.fam] ?? 0) + 1; return c }, [lib])
  const cover = useMemo(() => { const c: Record<string, Img> = {}; for (const i of lib.imgs) if (i.k === 'pho' && i.w > 60 && (!c[i.fam] || (!c[i.fam].codes.length && i.codes.length))) c[i.fam] = i; return c }, [lib])
  const okStd = (f: Fam) => std === 'all' || f.std === std || (std !== 'IND' && f.std === 'NEC+IEC')
  const list = lib.fams.filter(f => okStd(f) && (type === 'all' || f.type === type) && counts[f.id])
  const nq = q.trim().toLowerCase().replace(/\s+/g, '')
  const famHits = nq ? lib.fams.filter(f => (f.name + f.id).toLowerCase().replace(/\s+/g, '').includes(nq)) : []
  const imgHits = nq.length >= 3 ? lib.imgs.filter(i => i.codes.some(c => c.toLowerCase().replace(/\s+/g, '').includes(nq)) || i.cap.toLowerCase().replace(/\s+/g, '').includes(nq)).slice(0, 48) : []
  return <>
    <header className="eat-head"><h2>{t.title}</h2><p>{t.lead}</p></header>
    <div className="eat-filters">
      <div className="eat-seg" role="radiogroup" aria-label="standard">{['all', 'IEC', 'NEC', 'IND'].map(s => <button key={s} role="radio" aria-checked={std === s} className={std === s ? 'on' : ''} onClick={() => setStd(s)}>{s === 'all' ? t.all : s === 'IEC' ? 'IEC / ATEX' : s === 'NEC' ? 'NEC / CEC' : 'Industrial'}</button>)}</div>
      <div className="eat-chips">{[['all', t.all, t.all] as [string, string, string], ...TYPES].map(([k, en, ar]) => <button key={k} className={'chip' + (type === k ? ' on' : '')} aria-pressed={type === k} onClick={() => setType(k)}>{lang === 'ar' ? ar : en}</button>)}</div>
      <input className="eat-q" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t.search} aria-label={t.search} />
    </div>
    {std !== 'all' && lib.std[std] && <p className="eat-stdnote">{lib.std[std]}</p>}
    {nq && <section className="eat-res"><h3>{t.results}</h3>
      {famHits.length > 0 && <div className="eat-grid">{famHits.map(f => <FamCard key={f.id} f={f} n={counts[f.id] ?? 0} img={cover[f.id]} t={t} onClick={() => onFam(f.id)} />)}</div>}
      {imgHits.length > 0 && <div className="eat-pics">{imgHits.map(i => <button key={i.id} className="eat-pic" onClick={() => onOpen({ img: i })}><Pic e={i.pk} alt={i.cap} /><small>{i.codes[0] ?? i.cap}</small></button>)}</div>}
    </section>}
    {TYPES.filter(([k]) => type === 'all' || type === k).map(([k, en, ar]) => {
      const fs = list.filter(f => f.type === k)
      if (!fs.length) return null
      return <section key={k} className="eat-type"><h3>{lang === 'ar' ? ar : en} <small>{fs.length} {t.fams}</small></h3>
        {k === 'lcs' && <button className="eat-ltbtn" onClick={() => onLight('lcs')}>{lang === 'ar' ? 'محطات التحكم حسب القائمة: كل الموديلات وصورها ←' : 'Control stations by product list: every model and its pictures →'}</button>}
        {k === 'comp' && <button className="eat-ltbtn" onClick={() => onLight('comp')}>{lang === 'ar' ? 'المكونات الداخلية حسب القائمة: كل الموديلات وصورها والملحقات ←' : 'Internal components by product list: every model, its pictures and the accessories →'}</button>}
        {k === 'db' && <button className="eat-ltbtn" onClick={() => onLight('db')}>{lang === 'ar' ? 'لوحات التوزيع والحاويات حسب القائمة: كل الموديلات وصورها ←' : 'DBs and enclosures by product list: every model and its pictures →'}</button>}
        {k === 'jb' && <button className="eat-ltbtn" onClick={() => onLight('jb')}>{lang === 'ar' ? 'صناديق التوصيل حسب القائمة: كل الموديلات وصورها والمكونات ←' : 'Junction boxes by product list: every model, its pictures and the components →'}</button>}
        {k === 'plug' && <button className="eat-ltbtn" onClick={() => onLight('plug')}>{lang === 'ar' ? 'القوابس والمقابس حسب القائمة (IEC وNEC): كل الموديلات وصورها والملحقات ←' : 'Plugs and receptacles by product list (IEC and NEC): every model, its pictures and the accessories →'}</button>}
        {k === 'light' && <button className="eat-ltbtn" onClick={() => onLight('light')}>{lang === 'ar' ? 'الإنارة حسب قائمة المنتجات: كل الموديلات وصورها ←' : 'Lighting by product list: every model and its pictures →'}</button>}
        <div className="eat-grid">{fs.map(f => <FamCard key={f.id} f={f} n={counts[f.id] ?? 0} img={cover[f.id]} t={t} onClick={() => onFam(f.id)} />)}</div></section>
    })}
  </>
}

function FamCard({ f, n, img, t, onClick }: { f: Fam; n: number; img?: Img; t: T; onClick: () => void }) {
  return <button className="eat-card" onClick={onClick}>
    <Pic e={img?.pk ?? null} alt="" cls="eat-cov" />
    <span className="eat-cn">{stdTag(f.std)}<b>{f.name}</b><small>{n} {t.imgs}</small></span>
  </button>
}

function Family({ lib, f, t, lang, onBack, onOpen }: { lib: Lib; f: Fam; t: T; lang: 'en' | 'ar'; onBack: () => void; onOpen: (v: { img?: Img; page?: Page }) => void }) {
  const tx: FamText = lib.text[f.id] ?? {}
  const imgs = useMemo(() => lib.imgs.filter(i => i.fam === f.id), [lib, f])
  const photos = imgs.filter(i => i.k === 'pho'), drawings = imgs.filter(i => i.k === 'drw')
  const pages = useMemo(() => lib.pages.filter(p => p.fam === f.id && p.src), [lib, f])
  const docs = useMemo(() => [...new Set(lib.pages.filter(p => p.fam === f.id).map(p => p.doc))].map(d => lib.docs.find(x => x.id === d)!).filter(Boolean), [lib, f])
  const S = useSizes()
  const sf = S ? famsFor(S, f.id) : []
  const has3d = !!(tx.model && tx.dims?.length) || sf.length > 0
  const tabs: [string, string][] = [['ov', t.ov], ['key', t.key], ['pho', `${t.pho} (${photos.length})`], ...(drawings.length ? [['drw', `${t.drw} (${drawings.length})`] as [string, string]] : []), ['pages', `${t.pages} (${pages.length})`], ...(has3d ? [['m3d', t.m3d] as [string, string]] : [])]
  const [tab, setTab] = useState('ov')
  const openSrc = (s: string) => { const r = parseSrc(s)[0]; if (!r) return; const p = lib.pages.find(x => x.doc === r.doc && x.page === r.page); if (p) onOpen({ page: p }) }
  return <article className="eat-fam">
    <button className="eat-back" onClick={onBack}>{t.back}</button>
    <header className="eat-fh">
      <Pic e={(photos.find(i => i.codes.length) ?? photos[0])?.pk ?? null} alt={f.name} cls="eat-hero" />
      <div><p className="eat-kind">{stdTag(f.std)} {TYPES.find(x => x[0] === f.type)?.[lang === 'ar' ? 2 : 1]}</p><h2>{f.name}</h2>
        <AgentOv k={'lib:' + f.id}>{tx.sum && <p>{tx.sum}</p>}</AgentOv>
        <p className="eat-docs">{docs.map(d => <span key={d.id} className={'eat-doc k-' + d.kind}>{d.file.replace(/\.pdf$/, '')}</span>)}</p></div>
    </header>
    <PageAI focus={{ key: 'lib:' + f.id, title: f.name, sec: 'ex', href: `#ex/learn?lib=${encodeURIComponent(f.id)}`, kind: 'product family', text: [tx.sum, tx.where, tx.cert, tx.note, tx.key ? `Order code ${tx.key.ex}: ` + tx.key.segs.map(g => `${g.c} = ${g.t} (${g.o.map(o => o.join(' ')).join('; ')})`).join(' | ') : '', ...(tx.data ?? []).map(d => d.join(' · ')), ...(tx.comps ?? []).map(c => c.join(': '))].filter(Boolean).join('\n') }} />
    <div className="tabs eat-tabs" role="tablist">{tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === 'ov' && <Overview lib={lib} f={f} tx={tx} t={t} openSrc={openSrc} onTab={setTab} />}
    {tab === 'key' && <KeyView lib={lib} tx={tx} t={t} openSrc={openSrc} onOpen={onOpen} />}
    {tab === 'pho' && <Pics list={photos} onOpen={onOpen} />}
    {tab === 'drw' && <Pics list={drawings} onOpen={onOpen} />}
    {tab === 'pages' && <div className="eat-pages">{pages.map(p => <button key={p.doc + p.page} className="eat-pg" onClick={() => onOpen({ page: p })}><Pic e={p.src} alt={p.title} /><small>{p.doc} · {t.page}{p.page}{p.dim ? ' · ⌀' : ''}{p.order ? ' · #' : ''}<br />{p.title}</small></button>)}</div>}
    {tab === 'm3d' && has3d && (S && sf.length ? <SizedLib S={S} fams={sf} lang={lang} /> : <Model3D tx={tx} name={f.name} t={t} />)}
  </article>
}

function Overview({ lib, f, tx, t, openSrc, onTab }: { lib: Lib; f: Fam; tx: FamText; t: T; openSrc: (s: string) => void; onTab: (k: string) => void }) {
  const steps = useMemo(() => {
    const s: { h: string; p: string; tab?: string }[] = []
    s.push({ h: f.name, p: tx.sum ?? lib.generic[f.type] ?? '' })
    s.push({ h: t.std, p: lib.std[f.std] ?? '' })
    if (tx.where) s.push({ h: t.where, p: tx.where })
    if (tx.key) {
      s.push({ h: `${t.key}: ${tx.key.ex}`, p: tx.key.segs.map(g => `${g.c}: ${g.t}${g.cf ? ' (' + t.confirm + ')' : ''}`).join('. ') + '.', tab: 'key' })
      if (tx.key.note) s.push({ h: t.key, p: tx.key.note, tab: 'key' })
    }
    if (tx.cert) s.push({ h: t.cert, p: tx.cert })
    if (tx.data?.length) s.push({ h: t.data, p: tx.data.map(d => `${d[0]}: ${d[1]}`).join('. ') + '.' })
    if (tx.model) s.push({ h: t.m3d, p: tx.dims!.map(d => `${d[0]}: ${Math.round(d[1])} x ${Math.round(d[2])} x ${Math.round(d[3])} mm`).join('; ') + '.', tab: 'm3d' })
    return s
  }, [lib, f, tx, t])
  const [i, setI] = useState(0)
  const [talk, setTalk] = useState(false)
  useEffect(() => () => { try { speechSynthesis.cancel() } catch { /* no speech */ } }, [])
  const say = (k: number) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(steps[k].h + '. ' + steps[k].p); u.onend = () => { if (k + 1 < steps.length) { setI(k + 1); say(k + 1) } else setTalk(false) }; speechSynthesis.speak(u); setTalk(true) } catch { setTalk(false) } }
  const cur = steps[Math.min(i, steps.length - 1)]
  return <div className="eat-ov">
    <section className="eat-lect"><h3>{t.lect} <small>{i + 1} / {steps.length}</small></h3>
      <div className="eat-step"><b>{cur.h}</b><p>{cur.p}</p>{cur.tab && <button className="linkish" onClick={() => onTab(cur.tab!)}>→ {cur.tab === 'key' ? t.key : t.m3d}</button>}</div>
      <div className="eat-nav"><button disabled={i === 0} onClick={() => setI(i - 1)}>{t.prev}</button><button disabled={i >= steps.length - 1} onClick={() => setI(i + 1)}>{t.next}</button>
        <button onClick={() => { if (talk) { try { speechSynthesis.cancel() } catch { /* */ } setTalk(false) } else say(i) }}>{talk ? t.stop : t.read}</button></div>
    </section>
    {tx.data && <section><h3>{t.data}</h3><table className="eat-tbl"><tbody>{tx.data.map(d => <tr key={d[0]}><th>{d[0]}</th><td>{d[1]}</td><td><button className="linkish" onClick={() => openSrc(d[2])}>{d[2]}</button></td></tr>)}</tbody></table></section>}
    {tx.comps && <section><h3>{t.comps}</h3><ul className="eat-comps">{tx.comps.map(c => <li key={c[0]}><code>{c[0]}</code> {c[1]}</li>)}</ul></section>}
    {tx.cert && <section><h3>{t.cert}</h3><p>{tx.cert}</p></section>}
    <section><h3>{t.std}</h3><p className="eat-stdnote">{lib.std[f.std]}</p>{!tx.sum && <p>{lib.generic[f.type]}</p>}</section>
  </div>
}

function KeyView({ lib, tx, t, openSrc, onOpen }: { lib: Lib; tx: FamText; t: T; openSrc: (s: string) => void; onOpen: (v: { img?: Img; page?: Page }) => void }) {
  const [s, setS] = useState(0)
  const [code, setCode] = useState(tx.key?.ex.split(/\s+\(/)[0] ?? '')
  const k = tx.key
  const nq = code.toLowerCase().replace(/[\s-]+/g, '')
  const hits = nq.length >= 4 ? lib.pages.filter(p => p.codes.some(c => c.toLowerCase().replace(/[\s-]+/g, '').startsWith(nq.slice(0, Math.max(4, nq.length - 4))))).slice(0, 24) : []
  return <div className="eat-key">
    {k ? <>
      <p className="eat-ex">{t.ex}: <button className="linkish" onClick={() => openSrc(k.src)}>{t.src} {k.src}</button></p>
      <div className="eat-code" role="tablist" aria-label={t.tap}>{k.segs.map((g, j) => <button key={j} role="tab" aria-selected={s === j} className={'c' + (j % 6) + (s === j ? ' on' : '') + (g.cf ? ' cf' : '')} onClick={() => setS(j)}>{g.c}</button>)}</div>
      <p className="note">{t.tap}</p>
      {k.segs[s] && <div className="eat-segd"><b>{k.segs[s].c}</b> {k.segs[s].t}{k.segs[s].cf && <em className="cfm"> · {t.confirm}</em>}
        {k.segs[s].o.length > 0 && <><h4>{t.opts}</h4><table className="eat-tbl"><tbody>{k.segs[s].o.map(o => <tr key={o[0]}><th><code>{o[0]}</code></th><td>{o[1]}</td></tr>)}</tbody></table></>}</div>}
      {k.note && <p className="eat-knote">{k.note}</p>}
    </> : <p>{t.noKey}</p>}
    <h4>{t.find}</h4>
    <input className="eat-q" value={code} onChange={e => setCode(e.target.value)} aria-label={t.find} />
    {hits.length > 0 && <ul className="eat-hits">{hits.map(p => <li key={p.doc + p.page}><button className="linkish" onClick={() => onOpen({ page: p })}>{p.doc} {t.page}{p.page}</button> <span>{p.title}</span> <small>{p.codes.filter(c => c.toLowerCase().replace(/[\s-]+/g, '').startsWith(nq.slice(0, 4))).slice(0, 4).join(' · ')}</small></li>)}</ul>}
  </div>
}

function Pics({ list, onOpen }: { list: Img[]; onOpen: (v: { img: Img }) => void }) {
  const [n, setN] = useState(60)
  return <><div className="eat-pics">{list.slice(0, n).map(i => <button key={i.id} className="eat-pic" onClick={() => onOpen({ img: i })}><Pic e={i.pk} alt={i.cap} /><small>{i.codes.slice(0, 2).join(' · ') || i.cap || i.title}</small></button>)}</div>
    {list.length > n && <button className="eat-more" onClick={() => setN(n + 60)}>+ {list.length - n}</button>}</>
}

function Viewer({ lib, t, at, onClose }: { lib: Lib; t: T; at: { img?: Img; page?: Page }; onClose: () => void }) {
  const [showPage, setShowPage] = useState(!at.img)
  const page = at.page ?? lib.pages.find(p => p.doc === at.img!.doc && p.page === at.img!.page)
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const d = ref.current; d?.showModal?.(); const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [onClose])
  const doc = lib.docs.find(d => d.id === (at.img?.doc ?? page?.doc))
  return <dialog className="eat-view" ref={ref} onClose={onClose}>
    <div className="eat-vh"><span>{doc?.file.replace(/\.pdf$/, '')} · {t.page}{at.img?.page ?? page?.page}</span>
      {at.img && page?.src && <button onClick={() => setShowPage(!showPage)}>{showPage ? t.pho : t.open}</button>}
      <button onClick={onClose} aria-label={t.close}>×</button></div>
    {showPage && page?.src ? <Pic e={page.src} alt={page.title} cls="eat-big" /> : at.img ? <Pic e={at.img.pk} alt={at.img.cap} cls="eat-big" /> : <p className="note">{page?.title}</p>}
    {at.img && <div className="eat-vcap"><b>{at.img.cap}</b>{at.img.codes.length > 0 && <p>{at.img.codes.map(c => <code key={c}>{c}</code>)}</p>}{at.img.row && <p className="note">{at.img.row}</p>}</div>}
  </dialog>
}

// Families with an exact size register: step through the catalogue sizes; drawing and 3D follow
function SizedLib({ S, fams, lang }: { S: Sizes; fams: string[]; lang: 'en' | 'ar' }) {
  const [v, setV] = useState<SizeSel | null>(() => { const r = S[fams[0]].sizes[0]; return { fam: fams[0], id: r.id, pn: r.pns[0]?.replace('XX', r.key?.[0][0] ?? 'XX') ?? '' } })
  const f = v ? S[v.fam] : null, r = f?.sizes.find(x => x.id === v!.id)
  return <div className="eat-sized"><SizeStepper S={S} fams={fams} value={v} onChange={setV} lang={lang} show3d={false} />{f && r && <Sized3D key={f.name} f={f} r={r} lang={lang} />}</div>
}

const DEF_OPS: Op[] = ['SIL', 'DRT', 'SGTE', 'SCT']
function Model3D({ tx, name, t }: { tx: FamText; name: string; t: T }) {
  const theme = useTheme()
  const [v, setV] = useState(0)
  const d = tx.dims![Math.min(v, tx.dims!.length - 1)]
  const nA = tx.model === 'station' ? Math.max(1, d[4]) : 0
  const [ops, setOps] = useState<Op[]>(DEF_OPS)
  const areaOps = Array.from({ length: nA }, (_, i) => ops[i] ?? 'DRT')
  const src: 'cat' | 'approx' = tx.dsrc === 'confirm' ? 'approx' : 'cat'
  const parts: Part[] = useMemo(() => {
    switch (tx.model) {
      case 'station': return station(d[1], d[2], d[3], areaOps, tx.mat ?? 'pa', src, d[0])
      case 'jb': return jbox(d[1], d[2], d[3], d[4], tx.mat ?? 'grp', src, d[0])
      case 'exd': return exdBox(d[1], d[2], d[3], tx.mat ?? 'al', !!tx.round, src, d[0])
      case 'mcb': return mcb(Math.max(1, d[4]), d[0])
      case 'linear': return linear(d[1], d[2], d[3], d[0], src === 'cat' ? 'catalogue ' + tx.dsrc : undefined)
      default: return flood(d[1], d[2], d[3], d[0], src === 'cat' ? 'catalogue ' + tx.dsrc : undefined)
    }
  }, [tx, d, areaOps.join(','), src]) // eslint-disable-line react-hooks/exhaustive-deps
  const ctl = useRef<Ctl>({ explode: 0.5, anim: null, goal: null })
  const [explode, setExplode] = useState(0.5)
  const [cut, setCut] = useState(0)
  const [labels, setLabels] = useState(() => innerWidth >= 700)
  const [sel, setSel] = useState(-1)
  const [cap, setCap] = useState('')
  const focus = useMemo(() => new Set<number>(), [])
  const nSteps = Math.max(...parts.map(p => p.step)) + 1
  const play = (dir: 1 | -1) => { ctl.current.goal = null; ctl.current.anim = { dir, t0: performance.now(), dur: 900 * nSteps } }
  const view: ViewProps = { parts, ctl, sel, labels, focus, notes: {}, onPick: setSel, onStep: setCap,
    stepText: (dir, k, n, names) => `${dir > 0 ? t.assemble : t.disassemble} ${k}/${n}: ${names.join(', ')}`, onAnimEnd: e => { setExplode(e); setTimeout(() => setCap(''), 1500) } }
  const s = sel >= 0 ? parts[sel] : null
  return <div className="eat-3d">
    <div className="eat-3dbar">
      <label><span>{t.size}</span><select value={v} onChange={e => { setSel(-1); setV(+e.target.value) }}>{tx.dims!.map((x, i) => <option key={x[0]} value={i}>{x[0]} · {Math.round(x[1])} x {Math.round(x[2])} x {Math.round(x[3])} mm</option>)}</select></label>
      {nA > 0 && areaOps.map((o, i) => <label key={i}><span>{t.area} {i + 1}</span><select value={o} onChange={e => { const n = [...areaOps]; n[i] = e.target.value as Op; setOps(n); setSel(-1) }}>{OPS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>)}
    </div>
    <div className="stagewrap"><div className="v3d">
      <Canvas camera={{ fov: 38 }} dpr={[1, 2]} gl={{ preserveDrawingBuffer: true, localClippingEnabled: true, antialias: true }} onPointerMissed={() => setSel(-1)}>
        <hemisphereLight args={['#ffffff', theme === 'light' ? '#8b949c' : '#3a4046', theme === 'light' ? 0.7 : 0.55]} />
        <directionalLight position={[6, 9, 7]} intensity={1.35} />
        <directionalLight position={[-7, 3, -5]} intensity={0.5} color="#ffe2c4" />
        <Suspense fallback={null}><ProceduralModel key={parts.map(p => p.node).join() + v} {...view} /></Suspense>
        <OrbitControls makeDefault enableDamping />
        <CamDirector parts={parts} focus={focus} explode={explode} fitKey={v} />
        <CutPlane parts={parts} cut={cut} />
        <Studio parts={parts} />
      </Canvas>
      <span className="modeltag">{src === 'cat' ? t.cat : t.approx}</span>
      {s && <div className="selcap"><b>{s.name}</b><span>{s.desc}</span><em className={'src ' + s.src}>{s.src === 'cat' ? t.cat : t.approx}</em></div>}
      <div className="stepcap" aria-live="polite">{cap}</div>
    </div>
    <div className="vtools">
      <button onClick={() => play(1)}>▶ {t.assemble}</button><button onClick={() => play(-1)}>◀ {t.disassemble}</button>
      <label className="vt-r"><span>{t.exploded}</span><input type="range" min={0} max={100} value={Math.round(explode * 100)} onChange={e => { const x = +e.target.value / 100; ctl.current.anim = null; ctl.current.goal = null; ctl.current.explode = x; setExplode(x) }} /></label>
      <label className="vt-r"><span>{t.cut}</span><input type="range" min={0} max={100} value={Math.round(cut * 100)} onChange={e => setCut(+e.target.value / 100)} /></label>
      <button className={labels ? 'on' : ''} aria-pressed={labels} onClick={() => setLabels(!labels)}>{t.labels}</button>
    </div></div>
    <ol className="eat-parts">{parts.map((p, i) => <li key={p.node}><button className={i === sel ? 'on' : ''} onClick={() => setSel(i)}><b>{p.name}</b> <small className={'src ' + p.src}>{p.src === 'cat' ? t.cat : t.approx}</small></button></li>)}</ol>
    <p className="note">{name}</p>
  </div>
}
