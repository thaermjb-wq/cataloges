// RFQ steps 3 and 8: see where the inquiry sits on a facility, and keep its lessons in My Maps.
// Matching runs in the browser on the RFQ text; client and project names never go into the saved map.
import { useMemo, useState } from 'react'
import { ITEMS, LOC_TX, SEG } from '../content/facilities'
import type { Extract, ItemReview } from '../lib/rfqReview'
import { locateRfq, siteHash } from '../lib/rfqSite'
import { saveMap, type MapNode } from '../lib/maps'
import Icon from './Icon'

export type Family = 'eto' | 'tray' | 'ex' | 'prod'
const TX = {
  en: {
    where: 'Where this inquiry sits', none: 'The RFQ does not name a facility type clearly. Open the facility explorer and pick the closest one, or add the requisition\'s scope pages.',
    matched: 'Matched from the RFQ words', areas: 'Likely areas', items: 'Equipment types in the RFQ', open: 'See it on the facility in 3D', indoor: 'indoor / sheltered', outdoor: 'outdoor',
    note: 'A keyword match, for orientation only. The project plot plan and area classification drawings decide where each item goes.',
    save: 'Save the lessons of this RFQ to My Maps (private)', saved: 'Saved to My Maps as a private sheet. It stays out of customer-facing exports.',
    steps: ['Understand', 'Application', 'Site', 'Part numbers', '3D', 'BOM', 'Offer', 'Lessons'],
    fam: { eto: 'ETO products RFQ: control stations, LCS, DBs, LV switchgear', tray: 'Cable management RFQ: tray, ladder, fittings, supports, hardware', ex: 'Other Ex products RFQ: lighting, sockets, JBs, glands', prod: 'Ex products RFQ' } as Record<Family, string>,
    shared: 'One RFQ engine for every product: a group\'s RFQ shows only that group\'s items, and the whole-project RFQ shows them all.',
  },
  ar: {
    where: 'أين يقع هذا الطلب', none: 'الطلب لا يذكر نوع المنشأة بوضوح. افتح مستكشف المنشآت واختر الأقرب، أو أضف صفحات نطاق العمل.',
    matched: 'كلمات مطابقة من الطلب', areas: 'المناطق المرجحة', items: 'أنواع المعدات في الطلب', open: 'شاهده على المنشأة ثلاثيًا', indoor: 'داخلي / مظلل', outdoor: 'خارجي',
    note: 'مطابقة كلمات للتوجيه فقط. مخطط الموقع ورسومات تصنيف المناطق هي التي تحدد مكان كل بند.',
    save: 'احفظ دروس هذا الطلب في خرائطي (خاص)', saved: 'حُفظ في خرائطي كملخص خاص، ولا يدخل في تصدير العملاء.',
    steps: ['الفهم', 'التطبيق', 'الموقع', 'أرقام القطع', 'ثلاثي الأبعاد', 'قائمة المواد', 'العرض', 'الدروس'],
    fam: { eto: 'طلبات منتجات التصنيع حسب الطلب: المحطات ولوحات التوزيع والمفاتيح', tray: 'طلبات إدارة الكابلات: الحوامل والوصلات والدعامات والبراغي', ex: 'طلبات منتجات Ex الأخرى: الإنارة والمقابس وصناديق التوصيل والجلندات' , prod: 'طلب منتجات Ex' } as Record<Family, string>,
    shared: 'محرك واحد لطلبات العروض لكل المنتجات: طلب المجموعة يعرض بنودها فقط، وطلب المشروع الكامل يعرضها كلها.',
  },
}

export function RfqHead({ family, lang, step, title }: { family: Family; lang: 'en' | 'ar'; step: number; title?: string }) {
  const t = TX[lang]
  return <div className="rfqhead">
    <b>{title ?? t.fam[family]}</b>
    <ol className="rfqsteps">{t.steps.map((s, i) => <li key={s} className={i < step ? 'done' : i === step ? 'on' : ''}>{s}</li>)}</ol>
    <p className="note">{t.shared}</p>
  </div>
}

export default function RfqSite({ text, ex, items, lang }: { text: string; ex: Extract; items: ItemReview[]; lang: 'en' | 'ar' }) {
  const t = TX[lang], T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const all = useMemo(() => [text, ex.project.summary ?? '', ex.project.location ?? '', ...ex.site.map(r => r.name + ' ' + r.value), ...ex.items.map(i => i.title + ' ' + i.family)].join('\n'), [text, ex])
  const loc = useMemo(() => locateRfq(all), [all])
  const [saved, setSaved] = useState(false)
  const save = () => {
    // no client, project name or RFQ number: only the engineering content
    const root: MapNode = { id: 'r', t: (lang === 'ar' ? 'طلب ' : 'RFQ ') + new Date().toLocaleDateString(lang), src: 'rfq', kids: [
      ...(loc.fac ? [{ id: 'site', t: T(loc.fac.n), icon: loc.fac.skids[0]?.shape, link: siteHash(loc), src: 'rfq', kids: loc.skids.map(s => ({ id: 'site.' + s.id, t: T(s.n), icon: s.shape, src: 'rfq' })) }] : []),
      { id: 'cond', t: lang === 'ar' ? 'ظروف الموقع' : 'Site conditions', icon: 'zone', src: 'rfq', kids: ex.site.slice(0, 10).map((r, i) => ({ id: 'c' + i, t: r.name, d: r.value, src: 'rfq' })) },
      { id: 'items', t: lang === 'ar' ? 'البنود وما عرضناه' : 'Items and what we offered', icon: 'rfq', src: 'rfq', kids: ex.items.slice(0, 20).map(i => { const r = items.find(x => x.id === i.id); return { id: 'i' + i.id, t: i.title.slice(0, 70), d: r ? r.offer.replace(/\[(R|W|G)\]/g, '').slice(0, 300) : undefined, src: 'rfq' } }) },
    ] }
    saveMap(root.t, root, 'rfq'); setSaved(true)
  }
  return <section className="card rfqsite">
    <h2>{t.where}</h2>
    {loc.fac ? <>
      <p><Icon k={loc.fac.skids[0]?.shape} size={26} /> <b>{T(loc.fac.n)}</b> · <span style={{ color: SEG[loc.fac.seg].c }}>{T(SEG[loc.fac.seg].n)}</span></p>
      <p className="note">{t.matched}: {loc.why.join(', ')}</p>
      {loc.skids.length > 0 && <><h4>{t.areas}</h4><ul className="fx-items">{loc.skids.map(s => <li key={s.id}><span className="fx-row"><Icon k={s.shape} size={22} /><span>{T(s.n)}<small>{T(LOC_TX[s.loc])} · {s.zone === 'safe' ? 'safe area' : 'Zone ' + s.zone}</small></span></span></li>)}</ul>
        <p className="note">{loc.indoor} {t.indoor} · {loc.outdoor} {t.outdoor}</p></>}
    </> : <p>{t.none}</p>}
    {loc.items.length > 0 && <><h4>{t.items}</h4><div className="kids">{loc.items.map(k => <span key={k} className="pill"><Icon k={k} size={18} /> {T(ITEMS[k].n)}</span>)}</div></>}
    <div className="row">
      <a className="btn primary" href={loc.fac ? siteHash(loc) : '#og/facilities' + (loc.items.length ? '?i=' + loc.items.join(',') + '&z=1' : '')}>{t.open} →</a>
      <button onClick={save} disabled={saved}>{saved ? '✓ ' + t.saved : t.save}</button>
    </div>
    <p className="note">{t.note}</p>
  </section>
}
