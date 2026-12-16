// Lighting range organised like the owner's product list: every model image found in the supplied catalogues,
// with the model designations those pages list and the source page of each picture. Private data only
// (public/eaton/light.json and its packs); nothing here is invented: a product with no catalogue says so.
import { useEffect, useMemo, useState } from 'react'
import { useLang } from '../i18n'
import { useEnt, type Ent, type Lib, type Page } from '../lib/eaton'

type LImg = { id: string; lab: string; doc: string; file: string; page: number; k: 'pho' | 'drw'; src: Ent; cut?: Ent }
type LItem = { id: string; name: string; std: string; docs: string[]; models: string[]; imgs: LImg[] }
type LSec = { id: string; en: string; ar: string; cat?: boolean; items: LItem[] }
type Light = { sections: LSec[]; files: Record<string, string> }

export type LibKind = 'light' | 'jb' | 'db'
const lp: Partial<Record<LibKind, Promise<Light | null>>> = {}
const loadLight = (k: LibKind) => (lp[k] ??= fetch(`eaton/${k}.json`).then(r => (r.ok ? r.json() : null)).catch(() => null))
const HEAD = {
  light: { en: ['Lighting: every model in the catalogues', 'Grouped like your product list. Each product shows the pictures of all models found in the supplied catalogues (background erased where the cut-out keeps the whole product), the model designations its pages list, and the source page of every picture.'], ar: ['الإنارة: كل الموديلات في الكتالوجات', 'مرتبة حسب قائمة منتجاتك. لكل منتج صور جميع الموديلات الموجودة في الكتالوجات المزوّدة (مع إزالة الخلفية حيث يحتفظ القص بالمنتج كاملاً)، وتسميات الموديلات المذكورة في صفحاته، وصفحة المصدر لكل صورة.'] },
  jb: { en: ['Junction boxes: every model in the catalogues', 'Grouped like your junction-box list: GRP and stainless Ex e terminal boxes, flameproof metallic, aluminium, NEC/CEC, instrumentation, and the internal components and accessories. Each product shows the pictures of all models found in the supplied catalogues, with the order numbers its pages list and the source page of every picture.'], ar: ['صناديق التوصيل: كل الموديلات في الكتالوجات', 'مرتبة حسب قائمة صناديق التوصيل لديك: صناديق Ex e من البوليستر والفولاذ المقاوم للصدأ، والمعدنية المقاومة للهب، والألومنيوم، وNEC/CEC، والأجهزة، والمكونات الداخلية والملحقات. لكل منتج صور جميع الموديلات في الكتالوجات المزوّدة، وأرقام الطلب المذكورة في صفحاته، وصفحة المصدر لكل صورة.'] },
  db: { en: ['DBs, panelboards and their components: every model in the catalogues', 'Grouped like your DB list: IECEx/ATEX distribution boards, NEC/CEC panelboards, IEC encapsulated and Ex d built-in components, mechanical enclosure accessories, NEC encapsulated components, cable entry and environmental protection accessories, and conventional Eaton internal components. Each product shows the pictures of all models found in the supplied catalogues, with the order numbers its pages list and the source page of every picture.'], ar: ['لوحات التوزيع ومكوناتها: كل الموديلات في الكتالوجات', 'مرتبة حسب قائمة لوحات التوزيع لديك: لوحات IECEx/ATEX، ولوحات NEC/CEC، والمكونات المغلفة ومكونات Ex d المدمجة، والملحقات الميكانيكية للحاويات، ومكونات NEC المغلفة، وملحقات مداخل الكابلات والحماية البيئية، والمكونات الداخلية التقليدية من Eaton. لكل منتج صور جميع الموديلات في الكتالوجات المزوّدة، وأرقام الطلب المذكورة في صفحاته، وصفحة المصدر لكل صورة.'] },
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
