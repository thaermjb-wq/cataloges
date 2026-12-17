// Each section is one path in three steps: Learn (the lecture with its 3D illustration and the chapters),
// Ask (questions about that lecture, answered as an illustrated map, then a self-check quiz on the same
// knowledge) and Practice (the real work: the inquiry for that section's parts, with the part numbers,
// the technical offer and the live design that changes as sizes and items change).
import { lazy, Suspense, useState, type ReactNode } from 'react'
import { useLang } from '../i18n'
import type { Topic } from '../content/quizBank'
import { PRODUCTS } from '../content/products3d'
import { EQUIP_KEYS } from '../content/equipment3d'
import Explainer from './Explainer'
import TrayDesign from './TrayDesign'
import Practice from './Practice'
import FacDrill from './FacDrill'
import { EtoProducts, Hazards } from './Sections'

const Lab3D = lazy(() => import('./Lab3D'))
const RfqReview = lazy(() => import('./RfqReview'))
const TrayExplorer = lazy(() => import('./TrayExplorer'))
const TrayProject = lazy(() => import('./TrayProject'))
const TrayCatalog = lazy(() => import('./TrayCatalog'))
const FacilityExplorer = lazy(() => import('./FacilityExplorer'))
const OtherEx = lazy(() => import('./OtherEx'))
const EatonLibrary = lazy(() => import('./EatonLibrary'))
const DeepLib = lazy(() => import('./DeepLib'))
const Overview = lazy(() => import('./Overview'))
const EtoDeep = lazy(() => import('./EtoDeep'))
const AskMaps = lazy(() => import('./MyMaps').then(m => ({ default: m.AskMaps })))
const ETO_KEYS = PRODUCTS.filter(x => x.key !== 'ct').map(x => x.key)

type L = [string, string]
// A folded block mounts its content only once it is opened, so the page stays short and fast.
function Fold({ title, sub, open: o = false, children }: { title: L; sub?: L; open?: boolean; children: ReactNode }) {
  const { lang } = useLang()
  const [open, setOpen] = useState(o)
  const T = (x: L) => (lang === 'ar' ? x[1] : x[0])
  return <section className={'fold' + (open ? ' on' : '')}>
    <button className="foldh" aria-expanded={open} onClick={() => setOpen(!open)}><span className="foldi">{open ? '−' : '+'}</span><b>{T(title)}</b>{sub && <small>{T(sub)}</small>}</button>
    {open && <div className="foldb"><Suspense fallback={<p className="note">…</p>}>{children}</Suspense></div>}
  </section>
}
function Step({ n, title, children }: { n: number; title: L; children: ReactNode }) {
  const { lang } = useLang()
  return <><h2 className="stepH"><span className="stepN">{n}</span>{lang === 'ar' ? title[1] : title[0]}</h2><Suspense fallback={<p className="note">…</p>}>{children}</Suspense></>
}
function Ask({ topics, suggest }: { topics: Topic[]; suggest: { en: string[]; ar: string[] } }) {
  const { lang } = useLang()
  return <>
    <Step n={1} title={['Ask about the lecture: the answer comes back as an illustrated map', 'اسأل عن المحاضرة: يعود الجواب خريطة مصوّرة']}><AskMaps suggest={suggest[lang]} /></Step>
    <Step n={2} title={['Check your understanding', 'اختبر فهمك']}><Practice topics={topics} /></Step>
    <p className="note">{lang === 'ar' ? 'أثناء المحاضرة في خطوة «تعلّم» يمكنك أيضًا أن تسأل المعلم مباشرة عن أي جزء في النموذج ثلاثي الأبعاد.' : 'During the lecture in the Learn step you can also ask the teacher directly about any part of the 3D model.'}</p>
  </>
}
// Every Learn page: 1 the overview (the same eleven topics for every subject, as idea cards),
// 2 ask about it right there (any card's "Ask about this" lands here), 3 the in-depth chapters as idea cards.
function LearnPath({ overview, suggest, deep, extra }: { overview: ReactNode; suggest: { en: string[]; ar: string[] }; deep: ReactNode; extra?: ReactNode }) {
  const { lang } = useLang()
  return <div className="learnpath">
    <Step n={1} title={['Overview: the need first, then why, then the opportunity', 'نظرة عامة: الحاجة أولًا ثم السبب ثم الفرصة']}>{overview}</Step>
    <Step n={2} title={['Ask about it', 'اسأل عنه']}>
      <p className="note">{lang === 'ar' ? 'اكتب سؤالك أو اضغط «اسأل عن هذه الفكرة» في أي بطاقة: يعود الجواب هنا خريطة مصوّرة.' : 'Type a question, or press "Ask about this" on any card: the answer comes back here as an illustrated map.'}</p>
      <AskMaps suggest={suggest[lang]} listen />
    </Step>
    <Step n={3} title={['In depth: the chapters as connected idea cards', 'بعمق: الفصول بطاقات أفكار مترابطة']}>{deep}</Step>
    {extra}
  </div>
}
const PracticeHint = ({ en, ar }: { en: string; ar: string }) => { const { lang } = useLang(); return <p className="note stepHint">{lang === 'ar' ? ar : en}</p> }

// ---- Oil & Gas
export function OgLearn() {
  return <LearnPath overview={<Overview subject={['up', 'mid', 'down']} visual={<FacilityExplorer />} visualAt="fac" />}
    suggest={OG_SUG} deep={<DeepLib track="og" />}
    extra={<><Fold title={['Oil & gas 101: the value chain step by step', 'أساسيات النفط والغاز: سلسلة القيمة خطوة بخطوة']}><Explainer /></Fold>
      <Fold title={['Hazardous areas: zones, gas groups, temperature classes', 'المناطق الخطرة: النطاقات ومجموعات الغاز وفئات الحرارة']}><Hazards /></Fold></>} />
}
const OG_SUG = {
  en: ['What does a GOSP do, skid by skid?', 'Which zones are around a wellhead and why?', 'What does a tank farm need electrically, area by area?', 'Compare a gas plant and a refinery for Ex products'],
  ar: ['ماذا يفعل معمل فصل الغاز وحدةً بوحدة؟', 'ما النطاقات حول رأس البئر ولماذا؟', 'ما الاحتياجات الكهربائية لمزرعة الخزانات منطقة بمنطقة؟', 'قارن بين معمل الغاز والمصفاة من حيث منتجات Ex'] }
export const OgAsk = () => <Ask topics={['fac', 'haz']} suggest={OG_SUG} />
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
  return <LearnPath overview={<Overview subject="eto" visual={<Lab3D only={ETO_KEYS} />} visualAt="parts" />}
    suggest={ETO_SUG} deep={<EtoDeep />}
    extra={<Fold title={['Real product examples for each family', 'أمثلة منتجات حقيقية لكل عائلة']}><EtoProducts /></Fold>} />
}
const ETO_SUG = {
  en: ['How do I size a local control station from the inquiry?', 'Ex d vs Ex e enclosure for a distribution board', 'How many glands fit on a junction box face?', 'What is on the nameplate of an Ex control station?'],
  ar: ['كيف أحدد مقاس محطة التحكم المحلية من الطلب؟', 'غلاف Ex d مقابل Ex e للوحة التوزيع', 'كم جلندًا يتسع على وجه صندوق التوصيل؟', 'ماذا يوجد على لوحة بيانات محطة تحكم Ex؟'] }
export const EtoAsk = () => <Ask topics={['prod', 'std']} suggest={ETO_SUG} />
export function EtoPractice() {
  return <>
    <PracticeHint en="Enter the inquiry item by item (or upload the RFQ files). Each item gets its catalogue part number and a technical offer. Change the size, or add an operator, circuit or cable line, and the 3D model, the drawing and the order code change in front of you." ar="أدخل الطلب بندًا بندًا (أو ارفع ملفات الطلب). يحصل كل بند على رقم الطلب من الكتالوج وعرض فني. غيّر المقاس أو أضف مشغّلًا أو دائرة أو سطر كابل فيتغير النموذج ثلاثي الأبعاد والمخطط ورمز الطلب أمامك." />
    <RfqReview family="eto" />
  </>
}

// ---- Cable tray
export function TrayLearn() {
  return <LearnPath overview={<Overview subject="tray" visual={<TrayExplorer />} visualAt="parts" />}
    suggest={TRAY_SUG} deep={<DeepLib track="tray" />}
    extra={<><Fold title={['Every component in 3D: assemble and take apart', 'كل مكوّن ثلاثي الأبعاد: ركّب وفكّك']}><Lab3D only={['ct']} /></Fold>
      <Fold title={['Sizing the system: width, load class, span', 'تصميم المنظومة: العرض وفئة الحمل والبحر']}><TrayDesign /></Fold></>} />
}
const TRAY_SUG = {
  en: ['Ladder vs perforated tray: when to use each', 'How do I check cable fill and load class?', 'Which fittings does a tray route need?', 'Hot-dip galvanised vs stainless offshore'],
  ar: ['السلّمي مقابل المثقّب: متى نستخدم كلًا منهما', 'كيف أتحقق من نسبة الامتلاء وفئة الحمل؟', 'ما الملحقات التي يحتاجها مسار الحامل؟', 'المجلفن بالغمس الساخن مقابل الستانلس في البحر'] }
export const TrayAsk = () => <Ask topics={['tray']} suggest={TRAY_SUG} />
export function TrayPractice() {
  return <>
    <PracticeHint en="Paste or type the tray inquiry. The project is built in 3D with its part list; change a width, a run length or add a bend or a tee and the model and the bill of materials change in front of you." ar="الصق أو اكتب طلب الحوامل. يُبنى المشروع ثلاثيًا مع قائمة القطع؛ غيّر عرضًا أو طول مسار أو أضف كوعًا أو تفرعًا فيتغير النموذج وجدول الكميات أمامك." />
    <TrayProject />
    <Fold title={['Quote from the RFQ files: part numbers and technical offer', 'سعّر من ملفات الطلب: أرقام القطع والعرض الفني']}><RfqReview family="tray" /></Fold>
    <Fold title={['Look up a part in the catalogue register', 'ابحث عن قطعة في سجل الكتالوج']}><TrayCatalog /></Fold>
  </>
}

// ---- Ex products (lighting, sockets, JBs, glands, detection)
export function ExLearn() {
  return <LearnPath overview={<Overview subject="ex" visual={<OtherEx />} visualAt="parts" />}
    suggest={EX_SUG} deep={<DeepLib track="ex" />}
    extra={<Fold title={['Product library: families, sizes and order codes', 'مكتبة المنتجات: العائلات والمقاسات ورموز الطلب']}><EatonLibrary /></Fold>} />
}
const EX_SUG = {
  en: ['Ex d vs Ex e vs Ex i in one map', 'How do I read an ATEX / IECEx marking?', 'Which gland for an armoured cable into Ex e?', 'What does T4 mean for a light fitting?'],
  ar: ['Ex d مقابل Ex e مقابل Ex i في خريطة واحدة', 'كيف أقرأ علامة ATEX / IECEx؟', 'أي جلند لكابل مدرّع داخل Ex e؟', 'ماذا تعني T4 لوحدة إنارة؟'] }
export const ExAsk = () => <Ask topics={['haz', 'std']} suggest={EX_SUG} />
export function ExPractice() {
  return <>
    <PracticeHint en="Enter the inquiry item by item (or upload the RFQ files). Lights, floodlights, emergency lights, glands and accessories, and instrument junction boxes: walk the catalogue's ordering key and the order code, the catalogue picture and the 3D model change with every choice. Junction boxes: change the size or add a cable line and the box, the drawing and the order code follow. Every item goes into the BOM and the technical offer." ar="أدخل الطلب بندًا بندًا (أو ارفع ملفات الطلب). الإنارة والكشافات وإنارة الطوارئ والجلندات والملحقات وصناديق الأجهزة: امشِ في مفتاح الطلب من الكتالوج فيتغير رمز الطلب وصورة الكتالوج والنموذج ثلاثي الأبعاد مع كل اختيار. صناديق التوصيل: غيّر المقاس أو أضف سطر كابل فيتبعه الصندوق والمخطط ورمز الطلب. وكل بند يدخل جدول الكميات والعرض الفني." />
    <RfqReview family="ex" />
  </>
}
