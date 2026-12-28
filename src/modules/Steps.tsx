// Each section is one path in three steps: Learn (the lecture with its 3D illustration and the chapters),
// Ask (questions about that lecture, answered as an illustrated map, then a self-check quiz on the same
// knowledge) and Practice (the real work: the inquiry for that section's parts, with the part numbers,
// the technical offer and the live design that changes as sizes and items change).
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { hashQuery } from '../lib/nav'
import { useLang } from '../i18n'
import type { Topic } from '../content/quizBank'
import type { AgentId } from '../lib/memory'
import { secName, type Sec } from '../lib/focus'
import { PRODUCTS } from '../content/products3d'
import { EQUIP_KEYS } from '../content/equipment3d'
import TrayDesign from './TrayDesign'
import Practice from './Practice'
import FacDrill from './FacDrill'
import { EtoProducts, Process } from './Sections'

const Lab3D = lazy(() => import('./Lab3D'))
const RfqReview = lazy(() => import('./RfqReview'))
const TrayExplorer = lazy(() => import('./TrayExplorer'))
const TrayProject = lazy(() => import('./TrayProject'))
const TrayCatalog = lazy(() => import('./TrayCatalog'))
const FacilityExplorer = lazy(() => import('./FacilityExplorer'))
const OtherEx = lazy(() => import('./OtherEx'))
const ProductExplorer = lazy(() => import('./ProductExplorer'))
const TrayProdExplorer = lazy(() => import('./TrayProdExplorer'))
const EatonLibrary = lazy(() => import('./EatonLibrary'))
const DeepLib = lazy(() => import('./DeepLib'))
const AgentDesk = lazy(() => import('./AgentDesk'))
const MroDesk = lazy(() => import('./MroDesk'))
function ExMro() { const { lang } = useLang(); return <Suspense fallback={null}><MroDesk lang={lang} /></Suspense> }
const Chat = lazy(() => import('./ClaudeChat').then(m => ({ default: m.Chat })))
const PageAI = lazy(() => import('./PageAI'))
const Market = { Map: lazy(() => import('./Market').then(m => ({ default: m.MarketMap }))), Ask: lazy(() => import('./Market').then(m => ({ default: m.MarketAsk }))), Radar: lazy(() => import('./Market').then(m => ({ default: m.MarketRadar }))) }
const AskMaps = lazy(() => import('./MyMaps').then(m => ({ default: m.AskMaps })))
const ETO_KEYS = PRODUCTS.filter(x => x.key !== 'ct').map(x => x.key)

type L = [string, string]
// A folded block mounts its content only once it is opened, so the page stays short and fast.
// when: link parameters that open this fold and bring it into view (from the portal search)
function Fold({ title, sub, open: o = false, when, children }: { title: L; sub?: L; open?: boolean; when?: string[]; children: ReactNode }) {
  const { lang } = useLang()
  const hit = useMemo(() => { const q = hashQuery(); return !!when?.some(k => q.has(k)) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const [open, setOpen] = useState(o || hit)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => { if (hit) setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400) }, [hit])
  const T = (x: L) => (lang === 'ar' ? x[1] : x[0])
  return <section ref={ref} className={'fold' + (open ? ' on' : '')}>
    <button className="foldh" aria-expanded={open} onClick={() => setOpen(!open)}><span className="foldi">{open ? '−' : '+'}</span><b>{T(title)}</b>{sub && <small>{T(sub)}</small>}</button>
    {open && <div className="foldb"><Suspense fallback={<p className="note">…</p>}>{children}</Suspense></div>}
  </section>
}
function Step({ n, title, children }: { n: number | string; title: L; children: ReactNode }) {
  const { lang } = useLang()
  return <><h2 className="stepH"><span className="stepN">{n}</span>{lang === 'ar' ? title[1] : title[0]}</h2><Suspense fallback={<p className="note">…</p>}>{children}</Suspense></>
}
const secFocus = (s: Sec, ar: boolean) => ({ key: 'sec:' + s, title: secName(s, ar), sec: s, href: '#' + s + '/learn', kind: 'section' })
// the section's own page: "Ask Claude" and what its agent wrote from approved conversations about the section as a whole
const SecAI = ({ s }: { s: Sec }) => { const { lang } = useLang(); return <Suspense fallback={null}><PageAI ov focus={secFocus(s, lang === 'ar')} report={false} /></Suspense> }
function Ask({ topics, suggest, agents, sec }: { topics: Topic[]; suggest: { en: string[]; ar: string[] }; agents: AgentId[]; sec: Sec }) {
  const { lang } = useLang()
  return <>
    <Step n={1} title={['Ask Claude: discuss, challenge, go deeper, attach files and pictures', 'اسأل Claude: ناقش وتحقق وتعمّق وأرفق ملفات وصورًا']}><Chat inline focus={secFocus(sec, lang === 'ar')} /></Step>
    <Step n={2} title={['The agents: what they do with the conversations you approve', 'الوكلاء: ماذا يفعلون بالمحادثات التي تعتمدها']}><AgentDesk agents={agents} /></Step>
    <Step n={3} title={['Ask about the lecture: the answer comes back as an illustrated map', 'اسأل عن المحاضرة: يعود الجواب خريطة مصوّرة']}><AskMaps suggest={suggest[lang]} /></Step>
    <Step n={4} title={['Check your understanding', 'اختبر فهمك']}><Practice topics={topics} /></Step>
    <p className="note">{lang === 'ar' ? 'أثناء المحاضرة في خطوة «تعلّم» يمكنك أيضًا أن تسأل المعلم مباشرة عن أي جزء في النموذج ثلاثي الأبعاد.' : 'During the lecture in the Learn step you can also ask the teacher directly about any part of the 3D model.'}</p>
  </>
}
const PracticeHint = ({ en, ar }: { en: string; ar: string }) => { const { lang } = useLang(); return <p className="note stepHint">{lang === 'ar' ? ar : en}</p> }

// ---- Oil & Gas
export function OgLearn() {
  return <>
    <SecAI s="og" />
    <FacilityExplorer />
  </>
}
export const OgAsk = () => <Ask sec="og" agents={['og']} topics={['fac', 'haz']} suggest={{
  en: ['What does a GOSP do, skid by skid?', 'Which zones are around a wellhead and why?', 'What does a tank farm need electrically, area by area?', 'Compare a gas plant and a refinery for Ex products'],
  ar: ['ماذا يفعل معمل فصل الغاز وحدةً بوحدة؟', 'ما النطاقات حول رأس البئر ولماذا؟', 'ما الاحتياجات الكهربائية لمزرعة الخزانات منطقة بمنطقة؟', 'قارن بين معمل الغاز والمصفاة من حيث منتجات Ex'] }} />
export function OgPractice() {
  const { lang } = useLang()
  return <>
    <PracticeHint en="Equip an area: pick a facility and an area, tick the electrical items you think it needs, and check. Then send the area to the RFQs: the ETO, Ex and cable tray items open in their sections with part numbers, the technical offer and the live design." ar="جهّز منطقة: اختر منشأة ومنطقة، وعلّم المعدات الكهربائية التي تظن أنها تحتاجها ثم تحقق. ثم أرسل المنطقة إلى طلبات العروض: تُفتح بنود ETO وEx والحوامل في أقسامها بأرقام القطع والعرض الفني والتصميم الحي." />
    <FacDrill lang={lang} />
    <Fold title={['Build the equipment: assemble and take apart the real items', 'ابنِ المعدات: ركّب وفكّك المعدات الحقيقية']}><Lab3D only={EQUIP_KEYS} /></Fold>
  </>
}

// ---- ETO products (LCS, control stations, DBs, JBs, switchgear)
export function EtoLearn() {
  return <>
    <Lab3D only={ETO_KEYS} />
    <Fold title={['Design rules for each ETO product', 'قواعد تصميم كل منتج ETO']}><EtoProducts /></Fold>
    <Fold title={['From enquiry to site: the ETO workflow', 'من الاستفسار إلى الموقع: سير عمل ETO']}><Process /></Fold>
  </>
}
export const EtoAsk = () => <Ask sec="ex" agents={['ex', 'ae']} topics={['prod', 'std']} suggest={{
  en: ['How do I size a local control station from the inquiry?', 'Ex d vs Ex e enclosure for a distribution board', 'How many glands fit on a junction box face?', 'What is on the nameplate of an Ex control station?'],
  ar: ['كيف أحدد مقاس محطة التحكم المحلية من الطلب؟', 'غلاف Ex d مقابل Ex e للوحة التوزيع', 'كم جلندًا يتسع على وجه صندوق التوصيل؟', 'ماذا يوجد على لوحة بيانات محطة تحكم Ex؟'] }} />
export function EtoPractice() {
  return <>
    <PracticeHint en="Enter the inquiry item by item (or upload the RFQ files). Each item gets its catalogue part number and a technical offer. Change the size, or add an operator, circuit or cable line, and the 3D model, the drawing and the order code change in front of you." ar="أدخل الطلب بندًا بندًا (أو ارفع ملفات الطلب). يحصل كل بند على رقم الطلب من الكتالوج وعرض فني. غيّر المقاس أو أضف مشغّلًا أو دائرة أو سطر كابل فيتغير النموذج ثلاثي الأبعاد والمخطط ورمز الطلب أمامك." />
    <RfqReview family="eto" />
  </>
}

// ---- Cable tray
export function TrayLearn() {
  return <>
    <SecAI s="tray" />
    <Suspense fallback={<p className="note">…</p>}><TrayProdExplorer win1={<TrayExplorer />} /></Suspense>
    <Fold when={['ch']} title={['In depth: ten chapters on tray types, loads, fill, fittings, earthing', 'بعمق: عشرة فصول عن الأنواع والأحمال والامتلاء والملحقات والتأريض']}><DeepLib track="tray" /></Fold>
    <Fold title={['Every component in 3D: assemble and take apart', 'كل مكوّن ثلاثي الأبعاد: ركّب وفكّك']}><Lab3D only={['ct']} /></Fold>
    <Fold title={['Sizing the system: width, load class, span', 'تصميم المنظومة: العرض وفئة الحمل والبحر']}><TrayDesign /></Fold>
  </>
}
export const TrayAsk = () => <Ask sec="tray" agents={['tray', 'ae']} topics={['tray']} suggest={{
  en: ['Ladder vs perforated tray: when to use each', 'How do I check cable fill and load class?', 'Which fittings does a tray route need?', 'Hot-dip galvanised vs stainless offshore'],
  ar: ['السلّمي مقابل المثقّب: متى نستخدم كلًا منهما', 'كيف أتحقق من نسبة الامتلاء وفئة الحمل؟', 'ما الملحقات التي يحتاجها مسار الحامل؟', 'المجلفن بالغمس الساخن مقابل الستانلس في البحر'] }} />
// the tray RFQ in one place: the window at its top builds the system in 3D with its B-Line numbers as you edit
export function TrayPractice() {
  return <>
    <RfqReview family="tray" hint={<PracticeHint en="One RFQ for the tray: a whole project or a single item. The window at the top builds the system in 3D with its B-Line part numbers; change a width, a run, the material, a cover or a fitting and the structure, components and numbers change at once. Or upload the RFQ files." ar="طلب واحد للحوامل: مشروع كامل أو بند واحد. تبني النافذة في الأعلى المنظومة ثلاثيًا بأرقام B-Line؛ غيّر العرض أو المسار أو المادة أو الغطاء أو أحد الملحقات فتتغير البنية والمكونات والأرقام فورًا. أو ارفع ملفات الطلب." />} />
    <Fold title={['The detailed route on a pipe rack (the RFQ opens it here)', 'المسار التفصيلي على حامل الأنابيب (يفتحه الطلب هنا)']} open><TrayProject /></Fold>
    <Fold title={['Look up a part in the catalogue register', 'ابحث عن قطعة في سجل الكتالوج']}><TrayCatalog /></Fold>
  </>
}

// ---- Ex products: ETO (engineered to order) and standard products together in one section
const STD_H: L = ['Standard Ex products: lighting, emergency lighting, sockets, junction boxes, glands, call points', 'منتجات Ex القياسية: الإنارة وإنارة الطوارئ والمقابس وصناديق التوصيل والجلندات ونقاط النداء']
export function ExLearn() {
  return <>
    <SecAI s="ex" />
    <Suspense fallback={<p className="note">…</p>}><ProductExplorer /></Suspense>
    <Fold title={['ETO engineering lab: local control stations, control stations, DBs, JBs, switchgear in 3D', 'مختبر هندسة ETO: محطات التحكم المحلية ومحطات التحكم ولوحات التوزيع وصناديق التوصيل والمفاتيح ثلاثيًا']}><EtoLearn /></Fold>
    <Fold when={['i']} title={STD_H}><OtherEx /></Fold>
    <Fold when={['ch']} title={['In depth: twelve chapters on protection types, marking, installation, inspection', 'بعمق: اثنا عشر فصلًا عن أنواع الحماية والعلامات والتركيب والفحص']}><DeepLib track="ex" /></Fold>
    <Fold when={['lib', 'lq']} title={['Product library: families, sizes and order codes', 'مكتبة المنتجات: العائلات والمقاسات ورموز الطلب']}><EatonLibrary /></Fold>
  </>
}
export const ExAsk = () => <Ask sec="ex" agents={['ex', 'ae']} topics={['prod', 'std', 'haz']} suggest={{
  en: ['How do I size a local control station from the inquiry?', 'Ex d vs Ex e enclosure for a distribution board', 'Ex d vs Ex e vs Ex i in one map', 'How do I read an ATEX / IECEx marking?', 'Which gland for an armoured cable into Ex e?', 'What does T4 mean for a light fitting?'],
  ar: ['كيف أحدد مقاس محطة التحكم المحلية من الطلب؟', 'غلاف Ex d مقابل Ex e للوحة التوزيع', 'Ex d مقابل Ex e مقابل Ex i في خريطة واحدة', 'كيف أقرأ علامة ATEX / IECEx؟', 'أي جلند لكابل مدرّع داخل Ex e؟', 'ماذا تعني T4 لوحدة إنارة؟'] }} />
// one RFQ for the whole Ex products page: ETO and standard products, a project or a single MRO item,
// with the live 3D window at its top
export function ExPractice() {
  return <>
    <RfqReview family="eto" hint={<PracticeHint en="One RFQ for everything: a whole project or a single MRO item, ETO and standard Ex products together. The window at the top shows the item you are editing in 3D with its part numbers; change a size, an operator, a circuit or an option and both update at once. Or upload the RFQ files." ar="طلب واحد لكل شيء: مشروع كامل أو بند صيانة واحد، منتجات ETO والقياسية معًا. تعرض النافذة في الأعلى البند الذي تعدّله ثلاثيًا مع أرقام قطعه؛ غيّر مقاسًا أو مشغّلًا أو دائرة أو خيارًا فيتحدثان معًا. أو ارفع ملفات الطلب." />} />
    <ExMro />
  </>
}

// ---- Market Intelligence (Section 4): a live register, not a lesson
const Lz = ({ C }: { C: React.ComponentType }) => <Suspense fallback={<div className="skel"><i /><i /></div>}><C /></Suspense>
export const MiMap = () => <Lz C={Market.Map} />
export const MiAsk = () => <Lz C={Market.Ask} />
export const MiRadar = () => <Lz C={Market.Radar} />
