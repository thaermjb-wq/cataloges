// Other hazardous-area electrical products: lighting, emergency lighting, sockets, junction boxes, glands,
// alarm and detection devices. Lecture and teacher built from the facility knowledge; the 3D is the facility
// model with the product highlighted where it is installed.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { FACILITIES, ITEMS, ZONE_TX, facTotals, type It } from '../content/facilities'
import { useLang } from '../i18n'
import { cleanFac, facTurns, fromFocus, toFocus } from '../lib/facPrompt'
import { hashQuery } from '../lib/nav'
import type { AnyView, Seg } from '../lib/teacher'
import Icon from './Icon'
import Teacher from './Teacher'
import { PHOTOS, PhotoFig, itemPhoto } from './Photo'
import { onViewBus, showView } from '../lib/viewBus'

export const OTHER: It[] = ['light', 'flood', 'emlt', 'sock', 'jb', 'ijb', 'gland', 'mac', 'pa']
const TX = {
  en: {
    intro: 'Besides stations, boards and switchgear, every hazardous area is full of smaller certified products: luminaires and floodlights, emergency and escape lights, plugs and sockets, junction boxes, cable glands and manual call points. They are bought in large numbers, often as one package per project, and each one must carry a marking that suits the zone, gas group and temperature class where it is installed.',
    where: 'Where you find it', total: 'Across the academy\'s example facilities', perFac: 'per facility', marking: 'Typical marking', see: 'See every one in the facility 3D', lecture: 'Start the lecture', ph: 'Ask about lighting, sockets, JBs, glands…',
    zoneRule: 'The rule for all of them: the equipment protection level must suit the zone (Ga for Zone 0, Gb for Zone 1, Gc for Zone 2), the gas group must cover the gas (IIC covers IIB and IIA), and the T-class must stay below the gas\'s auto-ignition temperature.',
    status: 'Product data on this page is generic and typical. Real manufacturer products, photos and part numbers are in the Eaton product library (in the Learn step of this section).',
    sugg: ['How do I choose an Ex luminaire for a Zone 1 IIB T3 area?', 'Why do Ex sockets have a switch interlock?', 'Barrier gland or compound gland: when do I need which?', 'How many floodlights does a tank farm need?'],
  },
  ar: {
    intro: 'إلى جانب المحطات واللوحات والمفاتيح، تمتلئ كل منطقة خطرة بمنتجات معتمدة أصغر: كشافات الإنارة والكشافات العالية، وإنارة الطوارئ والهروب، والقوابس والمقابس، وصناديق التوصيل، وجلندات الكابلات، ونقاط الإنذار اليدوية. تُشترى بأعداد كبيرة، وغالبًا كحزمة واحدة لكل مشروع، ويجب أن تحمل كل واحدة علامة تناسب المنطقة ومجموعة الغاز وفئة الحرارة في مكان تركيبها.',
    where: 'أين تجدها', total: 'في منشآت الأكاديمية النموذجية', perFac: 'لكل منشأة', marking: 'العلامة النموذجية', see: 'شاهدها كلها في المنشأة ثلاثيًا', lecture: 'ابدأ المحاضرة', ph: 'اسأل عن الإنارة والمقابس وصناديق التوصيل والجلندات…',
    zoneRule: 'القاعدة لها جميعًا: مستوى حماية المعدات يناسب المنطقة (Ga للمنطقة 0، وGb للمنطقة 1، وGc للمنطقة 2)، ومجموعة الغاز تغطي الغاز (IIC تغطي IIB وIIA)، وفئة الحرارة تبقى دون درجة الاشتعال الذاتي للغاز.',
    status: 'بيانات المنتجات في هذه الصفحة عامة ونموذجية. المنتجات الحقيقية وصورها وأرقام قطعها في مكتبة منتجات Eaton (التبويب الأول في هذا القسم).',
    sugg: ['كيف أختار كشاف Ex لمنطقة 1 IIB T3؟', 'لماذا تحتوي مقابس Ex على قفل مع المفتاح؟', 'جلند الحاجز أم جلند الحشوة: متى أحتاج كلًا منهما؟', 'كم كشافًا تحتاج مزرعة الخزانات؟'],
  },
}

// only: a product group shows just its own items (junction boxes, or lights)
export default function OtherEx({ only }: { only?: It[] } = {}) {
  const LIST = only ?? OTHER
  const { lang } = useLang()
  const t = TX[lang], T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const q0 = useMemo(hashQuery, [])
  const [sel, setSel] = useState<It>(() => { const i = q0.get('i') as It; return LIST.includes(i) ? i : LIST[0] })
  const [sub, setSub] = useState('')
  const [bar, setBar] = useState<HTMLDivElement | null>(null)
  const where = useMemo(() => FACILITIES.map(f => ({ f, n: facTotals(f)[sel] ?? 0 })).filter(x => x.n > 0).sort((a, b) => b.n - a.n), [sel])
  const lecture = (): Seg[] => {
    const out: Seg[] = [{ text: t.intro, view: { focus: [] } }, { text: t.zoneRule, view: { focus: toFocus({ zones: true }) } }]
    for (const k of LIST) {
      const w = FACILITIES.map(f => ({ f, n: facTotals(f)[k] ?? 0 })).filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 4)
      out.push({ text: `${T(ITEMS[k].n)}. ${T(ITEMS[k].d)} ${t.marking}: ${ITEMS[k].ex}.${w.length ? ' ' + t.where + ': ' + w.map(x => `${T(x.f.n)} (${x.n})`).join(', ') + '.' : ''}`, view: { focus: toFocus({ items: [k] }) } })
    }
    return out
  }
  useEffect(() => onViewBus((fo, _k, src) => { const k = fo.find(x => x.startsWith('item:'))?.slice(5) as It | undefined; if (src === 'card' && k && LIST.includes(k)) setSel(k) }), [LIST])
  useEffect(() => { showView(['item:' + sel], '3d') }, [sel])
  const onView = useCallback((v: AnyView) => { const fv = fromFocus(v.focus ?? []); const k = fv.items?.find(x => LIST.includes(x)); if (k) setSel(k) }, [LIST])
  return <div className="tx">
    <div className="tx-main">
      <div className="stagewrap">
        <div className="exgrid" role="listbox" aria-label="products">
          {LIST.map(k => <button key={k} role="option" aria-selected={k === sel} className={'excard' + (k === sel ? ' on' : '')} onClick={() => setSel(k)}>{itemPhoto(k) ? <img className="ex-thumb" src={`photos/${PHOTOS[itemPhoto(k)!].f}`} alt="" loading="lazy" /> : <Icon k={k} size={40} />}<b>{T(ITEMS[k].n)}</b><small>{ITEMS[k].ex}</small></button>)}
        </div>
        {sub && <div className="subtitle static">{sub}</div>}
        <div className="tbar" ref={setBar} />
      </div>
    </div>
    <aside className="tx-side">
      <div className="dcard">
        <h3><Icon k={sel} size={30} /> {T(ITEMS[sel].n)}</h3>
        <PhotoFig k={itemPhoto(sel)} lang={lang} />
        <p>{T(ITEMS[sel].d)}</p>
        <p><b>{t.marking}:</b> {ITEMS[sel].ex}</p>
        <h4>{t.where}</h4>
        <ul className="fx-items">{where.map(({ f, n }) => <li key={f.id}><a className="fx-row" href={`#og/facilities?f=${f.id}&i=${sel}`}><Icon k={f.skids[0]?.shape} size={22} /><b>{n}</b><span>{T(f.n)}<small>{f.gas !== '—' ? `${f.gas} ${f.t}` : T(ZONE_TX.safe)}</small></span></a></li>)}</ul>
        <p className="note">{t.total}: {where.reduce((a, x) => a + x.n, 0)} · {t.perFac}</p>
        <a className="btn primary" href={`#og/facilities?i=${sel}`}>{t.see} →</a>
        <p className="note">{t.status}</p>
      </div>
      <Teacher ctxKey="otherex" resetKey="otherex" handoffProduct="fac" barHost={bar} lecture={lecture} clean={cleanFac} onView={onView} onSubtitle={setSub} lectureLabel={t.lecture} askPh={t.ph}
        turns={(q, step, web, history, extra) => facTurns({ lang, q, step, web, history, extra, view: { items: [sel] } })} suggest={t.sugg} />
    </aside>
  </div>
}
