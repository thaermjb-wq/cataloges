import { DOWNSTREAM } from './downstream'
import { IT_ORDER, ITEMS, LOC_TX, SKIP, ZONE_TX } from './items'
import { MIDSTREAM } from './midstream'
import type { Facility, It, Seg, Skid, Tx } from './types'
import { UPSTREAM } from './upstream'

export * from './types'
export { ITEMS, IT_ORDER, SKIP, ZONE_TX, LOC_TX }

export const FACILITIES: Facility[] = [...UPSTREAM, ...MIDSTREAM, ...DOWNSTREAM]
export const FAC = Object.fromEntries(FACILITIES.map(f => [f.id, f])) as Record<string, Facility>

// Upstream has two groups: onshore (land) and offshore (on jackets at sea)
export const UPGRP: { k: 'on' | 'off'; n: Tx; d: Tx }[] = [
  { k: 'on', n: ['Onshore', 'برّي'], d: ['On land: wells on pads, flowlines to manifolds, then a GOSP that separates oil, gas and water.', 'على اليابسة: آبار على منصات، وخطوط تدفق إلى المجمعات، ثم معمل فصل يفصل النفط والغاز والماء.'] },
  { k: 'off', n: ['Offshore', 'بحري'], d: ['At sea: wellhead platforms send production to a central production platform; a bridge-linked living quarters and utilities platform houses the crew and the safety systems.', 'في البحر: منصات رؤوس الآبار ترسل الإنتاج إلى منصة إنتاج مركزية، ومنصة سكن ومرافق موصولة بجسر تؤوي الطاقم وأنظمة السلامة.'] },
]
export const upGrp = (f: Facility) => (f.sea ? 'off' : 'on')
export const SEG: Record<Seg, { n: Tx; c: string; d: Tx }> = {
  up: { n: ['Upstream', 'المنبع'], c: '#b07d10', d: ['Finding and producing oil and gas: wells, gathering, separation and treatment in the field, onshore and offshore.', 'إيجاد النفط والغاز وإنتاجهما: الآبار والتجميع والفصل والمعالجة في الحقل، برًا وبحرًا.'] },
  mid: { n: ['Midstream', 'القطاع الأوسط'], c: '#2b7bd8', d: ['Processing gas, moving and storing oil and gas: gas plants, pipelines and stations, tank farms, export terminals and LNG.', 'معالجة الغاز ونقل النفط والغاز وتخزينهما: معامل الغاز والأنابيب والمحطات ومزارع الخزانات ومحطات التصدير والغاز المسال.'] },
  down: { n: ['Downstream', 'المصب'], c: '#d23b2f', d: ['Converting oil and gas into fuels and chemicals: refineries and petrochemical complexes.', 'تحويل النفط والغاز إلى وقود وكيماويات: المصافي والمجمعات البتروكيماوية.'] },
  util: { n: ['Power and buildings', 'الكهرباء والمباني'], c: '#495057', d: ['The electrical backbone every site shares.', 'العمود الفقري الكهربائي المشترك بين كل المواقع.'] },
}

const L = (x: Tx, lang: 'en' | 'ar') => (lang === 'ar' ? x[1] : x[0])
export const skidCount = (s: Skid) => s.n2 ?? 1
// Electrical items in a whole facility (typical), skid quantities times the number of such skids
export function facTotals(f: Facility): Partial<Record<It, number>> {
  const t: Partial<Record<It, number>> = {}
  for (const s of f.skids) for (const [k, v] of Object.entries(s.items) as [It, number][]) t[k] = (t[k] ?? 0) + v * skidCount(s)
  return t
}
// In a safe-area building the lights and sockets are ordinary industrial ones
const SAFE_N: Partial<Record<It, Tx>> = { sock: ['industrial socket outlet', 'مقبس صناعي'], light: ['light fitting', 'وحدة إنارة'], emlt: ['emergency light', 'إنارة طوارئ'] }
export const itemName = (k: It, lang: 'en' | 'ar', safe = false) => L((safe && SAFE_N[k]) || ITEMS[k].n, lang)
export const itemsLine = (items: Partial<Record<It, number>>, lang: 'en' | 'ar', max = 12, safe = false) =>
  IT_ORDER.filter(k => items[k]).slice(0, max).map(k => `${items[k]} × ${itemName(k, lang, safe)}`).join(lang === 'ar' ? '، ' : ', ')

// The lecture: segment by segment, facility by facility, skid by skid. Each step says what the 3D shows.
export type FView = { fac?: string; skid?: string; items?: It[]; zones?: boolean }
export type FStep = { text: string; view: FView }
export function facilityLecture(lang: 'en' | 'ar', only?: string): FStep[] {
  const ar = lang === 'ar'
  const out: FStep[] = []
  if (!only) {
    out.push({ view: {}, text: ar
      ? 'هذه المحاضرة تأخذك في رحلة على سلسلة النفط والغاز كاملة، من البئر إلى المصفاة والمجمع البتروكيماوي، بعين مهندس كهرباء يبيع معدات المناطق الخطرة. في كل منشأة سندخل ونرى ما بداخلها: الوحدات والمباني، أيها في الخارج وأيها في الداخل، أين المناطق الخطرة، وما المعدات الكهربائية التي تحتاجها كل وحدة: محطات التحكم المحلية والإيقاف الطارئ وصناديق التوصيل ولوحات التوزيع والمقابس والإنارة والتتبع الحراري ومجاري الكابلات. وفي النهاية نجمع الفرص.'
      : 'This lecture takes you along the whole oil and gas chain, from the well to the refinery and the petrochemical complex, through the eyes of an electrical engineer who sells hazardous-area equipment. At each facility we go inside and look at what is there: the skids and the buildings, which are outdoor and which indoor, where the hazardous zones are, and what electrical equipment each skid needs: local control stations, emergency stops, junction boxes, distribution boards, sockets, lighting, heat tracing and cable tray. At the end of each facility we add up the opportunities.' })
    out.push({ view: {}, text: ar
      ? 'قاعدة واحدة تفسر معظم ما سنراه: كل محرك في الموقع يحتاج محطة تحكم محلية بجانبه ومغذيًا في مركز التحكم بالمحركات وكابلًا على مجرى. وكل منصة أو سلم أو ممر يحتاج إنارة، وكل منطقة صيانة تحتاج مقابس، وكل مجموعة إنارة ومقابس تحتاج لوحة توزيع. فإذا عرفت عدد المحركات والمنصات في منشأة عرفت حجم الفرصة.'
      : 'One rule explains most of what we will see: every motor in the field needs a local control station beside it, a feeder in a motor control centre and a cable on a tray. Every platform, stair and walkway needs lighting, every maintenance area needs sockets, and every group of lights and sockets needs a distribution board. So if you know how many motors and platforms a facility has, you know the size of the opportunity.' })
  }
  let seg: Seg | null = null
  for (const f of FACILITIES) {
    if (only && f.id !== only) continue
    if (!only && f.seg !== seg) { seg = f.seg; out.push({ view: {}, text: `${L(SEG[seg].n, lang)}: ${L(SEG[seg].d, lang)}` }) }
    f.d.forEach((p, i) => out.push({ view: { fac: f.id, zones: i === f.d.length - 1 ? false : undefined }, text: (i === 0 ? `${L(f.n, lang)}. ` : '') + L(p, lang) }))
    const next = f.feeds.map(id => FAC[id]).filter(Boolean)
    if (next.length) out.push({ view: { fac: f.id }, text: ar ? `من هنا يذهب الإنتاج إلى: ${next.map(n => L(n.n, lang)).join('، ')}.` : `From here the product goes on to: ${next.map(n => L(n.n, lang)).join(', ')}.` })
    out.push({ view: { fac: f.id, zones: true }, text: (ar ? 'المناطق الخطرة: ' : 'Hazardous areas: ') + L(f.area, lang) + ' ' + (ar ? 'البيئة: ' : 'Environment: ') + L(f.env, lang) })
    for (const s of f.skids) {
      const many = skidCount(s) > 1 ? (ar ? ` (عادة ${skidCount(s)} في المنشأة)` : ` (typically ${skidCount(s)} in the facility)`) : ''
      const where = `${L(LOC_TX[s.loc], lang)}, ${L(ZONE_TX[s.zone], lang)}${s.gas && s.gas !== f.gas ? `, ${s.gas}` : ''}`
      out.push({ view: { fac: f.id, skid: s.id }, text: `${L(s.n, lang)}${many}. ${L(s.d, lang)} ${ar ? 'الموقع' : 'Where'}: ${where}.` })
      out.push({ view: { fac: f.id, skid: s.id, items: (Object.keys(s.items) as It[]).filter(k => ITEMS[k].ours && !SKIP.includes(k)) }, text: (ar ? 'كهربائيًا تحتاج كل واحدة عادة: ' : 'Electrically each one typically needs: ') + itemsLine(s.items, lang, 12, s.zone === 'safe') + '.' + (s.x ? ' ' + L(s.x, lang) : '') })
    }
    const tot = facTotals(f)
    out.push({ view: { fac: f.id, items: ['lcs', 'esd', 'db', 'sock', 'jb'] }, text: (ar ? `الإجمالي النموذجي لمثال ${L(f.n, lang)} المعروض: ` : `Typical totals for the example ${L(f.n, lang).toLowerCase()} shown here: `) + itemsLine(tot, lang, 10) + (ar ? '. هذه أرقام تعليمية؛ مخططات المشروع وصحائف بياناته هي المرجع.' : '. These are teaching figures; the project\'s own drawings and datasheets decide.') })
    out.push({ view: { fac: f.id, items: ['lcs', 'esd', 'cs', 'db', 'sock', 'tray', 'mcc', 'swg'] }, text: (ar ? 'الفرص: ' : 'The opportunities: ') + f.opp.map(o => L(o, lang)).join(' ') })
  }
  if (!only) out.push({ view: {}, text: ar
    ? 'هذه السلسلة كاملة. تذكر الترتيب: المنبع ينتج (منصات الآبار والتجميع ومعامل الفصل والمنصات البحرية)، والقطاع الأوسط يعالج الغاز وينقل ويخزن ويصدّر (معامل الغاز والأنابيب ومزارع الخزانات والأرصفة والغاز المسال)، والمصب يحوّل (المصافي والبتروكيماويات). وفي كل مكان تتكرر المعادلة: المحركات تعني محطات تحكم ومراكز تحكم، والمنصات تعني إنارة، والصيانة تعني مقابس ولوحات، وكل ذلك يحمله مجرى الكابلات. اسألني عن أي منشأة أو وحدة لأريك إياها.'
    : 'That is the whole chain. Remember the order: upstream produces (well pads, gathering, GOSPs, offshore platforms), midstream processes gas, moves, stores and exports (gas plants, pipelines, tank farms, jetties, LNG), downstream converts (refineries and petrochemicals). Everywhere the same equation repeats: motors mean LCS and MCCs, platforms mean lighting, maintenance means sockets and DBs, and cable tray carries it all. Ask me about any facility or skid and I will show it to you.' })
  return out
}

// Text for the teacher's knowledge base (retrieval chunks), one per facility and one per skid
export function facilityChunks(lang: 'en' | 'ar'): { title: string; text: string }[] {
  const out: { title: string; text: string }[] = []
  for (const f of FACILITIES) {
    out.push({ title: `Facility: ${f.n[0]} (${L(SEG[f.seg].n, lang)}) [id ${f.id}]`, text: [...f.d.map(p => L(p, lang)), (lang === 'ar' ? 'المناطق: ' : 'Areas: ') + L(f.area, lang), L(f.env, lang), (lang === 'ar' ? 'يغذي: ' : 'Feeds: ') + f.feeds.join(', '), (lang === 'ar' ? 'الفرص: ' : 'Opportunities: ') + f.opp.map(o => L(o, lang)).join(' '), (lang === 'ar' ? 'الإجمالي النموذجي: ' : 'Typical totals: ') + itemsLine(facTotals(f), lang, 20)].join('\n') })
    for (const s of f.skids) out.push({ title: `Skid: ${s.n[0]} in ${f.n[0]} [id ${f.id}/${s.id}]`, text: `${L(s.d, lang)}\n${L(LOC_TX[s.loc], lang)}; ${L(ZONE_TX[s.zone], lang)}; ${s.gas ?? f.gas} ${s.t ?? f.t}; ${lang === 'ar' ? 'العدد النموذجي' : 'typical number'} ${skidCount(s)}\n${itemsLine(s.items, lang, 30, s.zone === 'safe')}${s.x ? '\n' + L(s.x, lang) : ''}` })
  }
  for (const k of IT_ORDER) out.push({ title: `Electrical item: ${ITEMS[k].n[0]} [id ${k}]`, text: `${L(ITEMS[k].d, lang)}\nHazardous-area construction: ${ITEMS[k].ex}${ITEMS[k].prod ? `\nAcademy product: ${ITEMS[k].prod}` : ''}` })
  return out
}
