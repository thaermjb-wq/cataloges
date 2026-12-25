// Lighting range organised like the owner's product list: every model image found in the supplied catalogues,
// with the model designations those pages list and the source page of each picture. Private data only
// (public/eaton/light.json and its packs); nothing here is invented: a product with no catalogue says so.
import { useEffect, useMemo, useState } from 'react'
import { useLang } from '../i18n'
import { useEnt, type Ent, type Lib, type Page } from '../lib/eaton'

export type LImg = { id: string; lab: string; doc: string; file: string; page: number; k: 'pho' | 'drw'; src: Ent; cut?: Ent }
export type LItem = { id: string; name: string; std: string; docs: string[]; models: string[]; imgs: LImg[] }
export type LSec = { id: string; en: string; ar: string; cat?: boolean; items: LItem[] }
export type Light = { sections: LSec[]; files: Record<string, string> }

export type LibKind = 'light' | 'jb' | 'db' | 'comp' | 'lcs' | 'plug'
const lp: Partial<Record<LibKind, Promise<Light | null>>> = {}
export const loadLight = (k: LibKind) => (lp[k] ??= fetch(`eaton/${k}.json`).then(r => (r.ok ? r.json() : null)).catch(() => null))
const HEAD = {
  light: { en: ['Lighting: every model in the catalogues', 'Grouped like your product list. Each product shows the pictures of all models found in the supplied catalogues (background erased where the cut-out keeps the whole product), the model designations its pages list, and the source page of every picture.'], ar: ['الإنارة: كل الموديلات في الكتالوجات', 'مرتبة حسب قائمة منتجاتك. لكل منتج صور جميع الموديلات الموجودة في الكتالوجات المزوّدة (مع إزالة الخلفية حيث يحتفظ القص بالمنتج كاملاً)، وتسميات الموديلات المذكورة في صفحاته، وصفحة المصدر لكل صورة.'] },
  jb: { en: ['Junction boxes: every model in the catalogues', 'Grouped like your junction-box list: GRP and stainless Ex e terminal boxes, flameproof metallic, aluminium, NEC/CEC, instrumentation, and the internal components and accessories. Each product shows the pictures of all models found in the supplied catalogues, with the order numbers its pages list and the source page of every picture.'], ar: ['صناديق التوصيل: كل الموديلات في الكتالوجات', 'مرتبة حسب قائمة صناديق التوصيل لديك: صناديق Ex e من البوليستر والفولاذ المقاوم للصدأ، والمعدنية المقاومة للهب، والألومنيوم، وNEC/CEC، والأجهزة، والمكونات الداخلية والملحقات. لكل منتج صور جميع الموديلات في الكتالوجات المزوّدة، وأرقام الطلب المذكورة في صفحاته، وصفحة المصدر لكل صورة.'] },
  db: { en: ['DBs and enclosures: every model in the catalogues', 'Grouped like your DB list: IECEx/ATEX CEAG enclosures (GHG 60, GHG 64, GHG 66, GHG 74, EJB/EJW, EJBA), complete distribution boards and switchgear assemblies (AGP17, GHG 619, GHG 62, GHG 66, GHG 64, EJB/EJW panelboards) and NEC/CEC panelboards. Each product shows the pictures of all models found in the supplied catalogues, with the order numbers its pages list and the source page of every picture.'], ar: ['لوحات التوزيع والحاويات: كل الموديلات في الكتالوجات', 'مرتبة حسب قائمة لوحات التوزيع لديك: حاويات CEAG وفق IECEx/ATEX (GHG 60 وGHG 64 وGHG 66 وGHG 74 وEJB/EJW وEJBA)، ولوحات التوزيع ومجموعات المفاتيح الكاملة (AGP17 وGHG 619 وGHG 62 وGHG 66 وGHG 64 ولوحات EJB/EJW)، ولوحات NEC/CEC. لكل منتج صور جميع الموديلات في الكتالوجات المزوّدة، وأرقام الطلب المذكورة في صفحاته، وصفحة المصدر لكل صورة.'] },
  comp: { en: ['Internal components and accessories: every model in the catalogues', 'Grouped like your components list: IECEx/ATEX internal components (GHG 62, GHG 624, GHG 625, GHG 6277, GHG 61, GHG 758, GHG 635), NEC/CEC internal components and replacement parts, enclosure operators and control accessories, mechanical enclosure accessories, NEC encapsulated components, cable entry and environmental protection accessories, and conventional Eaton components.'], ar: ['المكونات الداخلية والملحقات: كل الموديلات في الكتالوجات', 'مرتبة حسب قائمة المكونات لديك: مكونات IECEx/ATEX الداخلية (GHG 62 وGHG 624 وGHG 625 وGHG 6277 وGHG 61 وGHG 758 وGHG 635)، ومكونات NEC/CEC وقطع الاستبدال، ومشغلات الحاويات وملحقات التحكم، والملحقات الميكانيكية، ومكونات NEC المغلفة، وملحقات مداخل الكابلات، ومكونات Eaton التقليدية.'] },
  plug: { en: ['Plugs and receptacles: every model in the catalogues', 'Grouped like your plug list: IECEx/ATEX (CEAG GHG 51 16-125 A, stainless, RCD/MCB, status LED, multipole, low voltage and transformer plugs, light metal, Zone 2, repair and maintenance, portable distributions, cable reels, power supply units, Fl-Ex cords, eXLink), NEC/CEC (GHG 51 CSA, Arktite CPS/CPP and CES/CESD/CPH, Ark-Gard ENR/ENP/ENC and ENRX, FSQC, EBBR, EPC/EPCB, BHR, SRD, DBR), the GHG 52 industrial range (not Ex) and the accessories. Each product shows the pictures found in the supplied catalogues, the verified order numbers and the source page of every picture.'], ar: ['القوابس والمقابس: كل الموديلات في الكتالوجات', 'مرتبة حسب قائمة القوابس لديك: IECEx/ATEX (CEAG GHG 51 من 16 إلى 125 أمبير، ستانلس، RCD/MCB، مؤشر LED، متعددة الأقطاب، جهد منخفض وقوابس المحولات، معدن خفيف، المنطقة 2، الإصلاح والصيانة، لوحات توزيع محمولة، بكرات كابلات، وحدات تغذية، كابلات Fl-Ex، eXLink)، وNEC/CEC (GHG 51 CSA، Arktite CPS/CPP وCES/CESD/CPH، Ark-Gard ENR/ENP/ENC وENRX، FSQC، EBBR، EPC/EPCB، BHR، SRD، DBR)، ومجموعة GHG 52 الصناعية (ليست Ex) والملحقات. لكل منتج الصور الموجودة في الكتالوجات المزوّدة وأرقام الطلب المتحقق منها وصفحة المصدر لكل صورة.'] },
  lcs: { en: ['Control stations: every model in the catalogues', 'Grouped like your control-station list: IECEx/ATEX (GHG 41, GHG 414 stainless, GHG 43, GHG 44 custom-built, CEAG EFS Ex d) and NEC/CEC (EDS/EDSX, EFS Group B, N2S/N2SC, DSD/DSDX subassemblies, OAC, EMN). Each product shows the pictures of all models found in the supplied catalogues, with the order numbers its pages list and the source page of every picture.'], ar: ['محطات التحكم: كل الموديلات في الكتالوجات', 'مرتبة حسب قائمة محطات التحكم لديك: IECEx/ATEX (GHG 41 وGHG 414 من الفولاذ المقاوم للصدأ وGHG 43 وGHG 44 حسب الطلب وCEAG EFS Ex d) وNEC/CEC (EDS/EDSX وEFS للمجموعة B وN2S/N2SC وتجميعات DSD/DSDX وOAC وEMN). لكل منتج صور جميع الموديلات في الكتالوجات المزوّدة، وأرقام الطلب المذكورة في صفحاته، وصفحة المصدر لكل صورة.'] },
}

const TX = {
  en: { back: '← Library', models: 'Models listed in the catalogue', pics: 'pictures', none: 'No catalogue for this product is in the supplied set yet. Upload its catalogue or datasheet to eaton-catalogs and it will be extracted the same way.', nopic: 'Not pictured in the supplied catalogues.', src: 'Source', page: 'p.', open: 'Open the catalogue page', photo: 'Picture', drw: 'drawing', all: 'All', missing: 'Catalogues still needed', note: 'Pictures are the manufacturer\'s catalogue images (private study copy; not affiliated with Eaton). Labels repeat the catalogue caption; "view" marks a detail view, not an order item.' },
  ar: { back: '← المكتبة', models: 'الموديلات المذكورة في الكتالوج', pics: 'صور', none: 'لا يوجد كتالوج لهذا المنتج ضمن الملفات المزوّدة بعد. ارفع الكتالوج أو ورقة البيانات إلى eaton-catalogs وسيُستخرج بنفس الطريقة.', nopic: 'غير مصوّر في الكتالوجات المزوّدة.', src: 'المصدر', page: 'ص', open: 'افتح صفحة الكتالوج', photo: 'صورة', drw: 'رسم', all: 'الكل', missing: 'كتالوجات ما زالت مطلوبة', note: 'الصور من كتالوجات الشركة المصنعة (نسخة دراسية خاصة؛ غير تابعة لـ Eaton). التسميات تكرر تعليق الكتالوج؛ وكلمة view تعني منظراً تفصيلياً وليست بنداً للطلب.' },
}

function Img({ e, cut, alt }: { e: Ent; cut?: Ent; alt: string }) {
  const u = useEnt(cut ?? e)
  return u ? <img className={cut ? 'cutout' : ''} src={u} alt={alt} loading="lazy" /> : <span className="eat-ph" aria-hidden="true" />
}

export default function LightingLib({ lib, kind = 'light', onBack, onPage }: { lib: Lib; kind?: LibKind; onBack: () => void; onPage: (p: Page) => void }) {
  const { lang } = useLang()
  const t = TX[lang]
  const [L, setL] = useState<Light | null | undefined>(undefined)
  const [sec, setSec] = useState('all')
  const [big, setBig] = useState<LImg | null>(null)
  useEffect(() => { let live = true; setL(undefined); setSec('all'); loadLight(kind).then(x => { if (live) setL(x) }); return () => { live = false } }, [kind])
  const pageOf = useMemo(() => (im: LImg) => { const d = lib.docs.find(x => x.file === im.file); return d ? lib.pages.find(p => p.doc === d.id && p.page === im.page && p.src) : undefined }, [lib])
  if (L === undefined) return <p className="note">…</p>
  if (L === null) return <><button className="linkish" onClick={onBack}>{t.back}</button><p className="note">{t.none}</p></>
  const isCat = (s: LSec) => s.cat ?? (s.id === 'spares' || s.id === 'mounting')
  const missing = L.sections.flatMap(s => s.items.filter(i => !i.docs.length && (!isCat(s) || !i.models.length)).map(i => i.name))
  const [h1, h2] = HEAD[kind][lang]
  return <div className="lt">
    <button className="linkish" onClick={onBack}>{t.back}</button>
    <header className="eat-head"><h2>{h1}</h2><p>{h2}</p></header>
    <div className="eat-chips">{[{ id: 'all', en: t.all, ar: t.all }, ...L.sections].map(s => <button key={s.id} className={'chip' + (sec === s.id ? ' on' : '')} aria-pressed={sec === s.id} onClick={() => setSec(s.id)}>{lang === 'ar' ? s.ar : s.en}</button>)}</div>
    {L.sections.filter(s => sec === 'all' || s.id === sec).map(s => <section key={s.id} className="lt-sec">
      <h3>{lang === 'ar' ? s.ar : s.en}</h3>
      {s.items.map(i => <article key={i.id} className={'lt-item' + (i.imgs.length ? '' : ' empty')}>
        <h4>{i.std && <span className={'eat-std s-' + i.std.replace('+', '').replace('IECEx', 'IEC')}>{i.std}</span>} {i.name} {i.imgs.length > 0 && <small>{i.imgs.length} {t.pics}</small>}</h4>
        {!i.docs.length && (!isCat(s) || !i.models.length) ? <p className="note">{t.none}</p> : !i.imgs.length ? <p className="note">{t.nopic}</p> : null}
        {i.models.length > 0 && <details className="lt-models"><summary>{t.models} ({i.models.length})</summary><p>{i.models.map(m => <code key={m}>{m}</code>)}</p></details>}
        {i.imgs.length > 0 && <div className="lt-pics">{i.imgs.map(m => <button key={m.id} className={'lt-pic' + (m.k === 'drw' ? ' drw' : '')} onClick={() => setBig(m)} title={m.lab}>
          <Img e={m.src} cut={m.cut} alt={m.lab} /><small>{m.lab}{m.k === 'drw' ? ` (${t.drw})` : ''}<br /><i>{m.doc} · {t.page}{m.page}</i></small></button>)}</div>}
      </article>)}
    </section>)}
    {missing.length > 0 && <section className="lt-sec"><h3>{t.missing}</h3><p className="note">{missing.join(' · ')}</p></section>}
    <p className="note">{t.note}</p>
    {big && <div className="lt-big" role="dialog" aria-modal="true" aria-label={big.lab} onClick={() => setBig(null)}>
      <div onClick={e => e.stopPropagation()}>
        <button className="lt-x" onClick={() => setBig(null)} aria-label="close">×</button>
        <div className="lt-bigpics"><Img e={big.src} alt={big.lab} />{big.cut && <Img e={big.src} cut={big.cut} alt={big.lab} />}</div>
        <p><b>{big.lab}</b><br /><span className="note">{t.src}: {big.file.replace(/\.pdf$/, '')} · {t.page}{big.page}</span></p>
        {pageOf(big) && <button className="linkish" onClick={() => { const p = pageOf(big)!; setBig(null); onPage(p) }}>{t.open}</button>}
      </div>
    </div>}
  </div>
}
