// Each section is one path in three steps: Learn (the lecture with its 3D illustration and the chapters),
// Ask (questions about that lecture, answered as an illustrated map, then a self-check quiz on the same
// knowledge) and Practice (the real work: the inquiry for that section's parts, with the part numbers,
// the technical offer and the live design that changes as sizes and items change).
import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { useLang } from '../i18n'
import type { Topic } from '../content/quizBank'
import { EQUIP_KEYS } from '../content/equipment3d'
import { groupById, groupsOf, type Sec } from '../content/groups'
import { IdeaFlow, type Idea } from './Ideas'
import { useHashParam } from '../lib/nav'
import TrayDesign from './TrayDesign'
import Practice from './Practice'
import FacDrill from './FacDrill'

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
function Ask({ topics }: { topics: Topic[]; suggest?: unknown }) {
  const { lang } = useLang()
  return <>
    <p className="note">{lang === 'ar' ? 'الأسئلة تُطرح في خطوة «تعلّم» بجانب النظرة العامة. هنا تختبر فهمك لما تعلّمته.' : 'Questions are asked in the Learn step, next to the overview. Here you check what you understood.'}</p>
    <Practice topics={topics} />
  </>
}
// Every Learn page: 1 the overview (the same eleven topics for every subject, as idea cards),
// 2 ask about it right there (any card's "Ask about this" lands here), 3 the in-depth chapters as idea cards.
function LearnPath({ overview, suggest, deep, rfq }: { overview: ReactNode; suggest: { en: string[]; ar: string[] }; deep: ReactNode; rfq?: ReactNode }) {
  const { lang } = useLang()
  return <div className="learnpath">
    <Step n={1} title={['Overview: the need first, then why, then the opportunity', 'نظرة عامة: الحاجة أولًا ثم السبب ثم الفرصة']}>{overview}</Step>
    <Step n={2} title={['Ask about it', 'اسأل عنه']}>
      <p className="note">{lang === 'ar' ? 'اكتب سؤالك أو اضغط «اسأل عن هذه الفكرة» في أي بطاقة: يعود الجواب هنا خريطة مصوّرة.' : 'Type a question, or press "Ask about this" on any card: the answer comes back here as an illustrated map.'}</p>
      <AskMaps suggest={suggest[lang]} listen />
    </Step>
    <Step n={3} title={['In depth: the chapters as connected idea cards', 'بعمق: الفصول بطاقات أفكار مترابطة']}>{deep}</Step>
    {rfq && <Step n={4} title={['The RFQ for this group', 'طلب العرض لهذه المجموعة']}>{rfq}</Step>}
  </div>
}
const PracticeHint = ({ en, ar }: { en: string; ar: string }) => { const { lang } = useLang(); return <p className="note stepHint">{lang === 'ar' ? ar : en}</p> }

// ---- Oil & Gas
export function OgLearn() {
  return <LearnPath overview={<Overview subject={['up', 'mid', 'down']} visual={<FacilityExplorer />} visualAt="fac" />}
    suggest={OG_SUG} deep={<DeepLib track="og" plus={OG_EX} />} />
}
// the hazardous-area basics belong to the facilities: zones, gas groups and the NEC view are read from the plant
const OG_EX = ['ex-basics', 'ex-class', 'ex-groups', 'ex-nec']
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

// ---- Cable tray
export function TrayLearn() {
  return <LearnPath overview={<Overview subject="tray" visual={<TrayExplorer />} visualAt="parts" />}
    suggest={TRAY_SUG} deep={<DeepLib track="tray" />} />
}
const TRAY_SUG = {
  en: ['Ladder vs perforated tray: when to use each', 'How do I check cable fill and load class?', 'Which fittings does a tray route need?', 'Hot-dip galvanised vs stainless offshore'],
  ar: ['السلّمي مقابل المثقّب: متى نستخدم كلًا منهما', 'كيف أتحقق من نسبة الامتلاء وفئة الحمل؟', 'ما الملحقات التي يحتاجها مسار الحامل؟', 'المجلفن بالغمس الساخن مقابل الستانلس في البحر'] }
export const TrayAsk = () => <Ask topics={['tray']} suggest={TRAY_SUG} />
export function TrayPractice() {
  return <>
    <PracticeHint en="Paste or type the tray inquiry. The project is built in 3D with its part list; change a width, a run length or add a bend or a tee and the model and the bill of materials change in front of you." ar="الصق أو اكتب طلب الحوامل. يُبنى المشروع ثلاثيًا مع قائمة القطع؛ غيّر عرضًا أو طول مسار أو أضف كوعًا أو تفرعًا فيتغير النموذج وجدول الكميات أمامك." />
    <TrayProject />
    <Fold title={['Size the system: width, load class, span', 'صمّم المنظومة: العرض وفئة الحمل والبحر']}><TrayDesign /></Fold>
    <Fold title={['Quote from the RFQ files: part numbers and technical offer', 'سعّر من ملفات الطلب: أرقام القطع والعرض الفني']}><RfqReview family="tray" /></Fold>
    <Fold title={['Look up a part in the catalogue register', 'ابحث عن قطعة في سجل الكتالوج']}><TrayCatalog /></Fold>
  </>
}


// ---- Product sections, by catalogue group in the order of the team's research. ETO: control stations,
// enclosures and DBs, DB components and spares, junction boxes. Ex products: lighting. Each group: overview,
// ask, in depth, then its own RFQ. The section's Practice step is the whole-project (bulk electrical) RFQ.
function GroupsLearn({ sec }: { sec: Sec }) {
  const { lang } = useLang()
  const T = (x: L) => (lang === 'ar' ? x[1] : x[0])
  const list = groupsOf(sec)
  const lt = useHashParam('lt') // old library links (#ex/eaton?lt=jb) open the matching group
  const want = groupById(useHashParam('g') ?? (lt === '1' ? 'light' : lt))
  // a group that lives in the other product section opens there
  useEffect(() => { if (want && want.sec !== sec) location.replace(`#${want.sec}/learn?g=${want.id}`) }, [want, sec])
  const g = want && want.sec === sec ? want : list[0]
  const pick = (id: string) => { location.hash = `#${sec}/learn?g=${id}` }
  const check: Idea[] = g.check.map(([t, d], i) => ({ id: `${g.id}-c${i}`, t, g: d }))
  const visual = g.lab ? <Lab3D only={g.lab} /> : <OtherEx only={g.items} />
  return <>
    {list.length > 1 && <nav className="grp" aria-label={lang === 'ar' ? 'مجموعات المنتجات' : 'Product groups'}>
      {list.map((x, i) => <button key={x.id} className={x.id === g.id ? 'on' : ''} aria-current={x.id === g.id} onClick={() => pick(x.id)}><span>{i + 1}</span>{T(x.short)}</button>)}
    </nav>}
    <p className="note grp-bulk">{lang === 'ar' ? 'لمشروع فيه كميات كهربائية كبيرة، استخدم طلب المشروع الكامل في ' : 'For a project with bulk electrical items, use the whole-project RFQ in '}<a href={`#${sec}/practice`}>{lang === 'ar' ? '«طبّق»' : 'Practice'}</a>.</p>
    {list.length > 1 && <h2 className="grp-h">{T(g.n)}</h2>}
    <LearnPath key={g.id}
      overview={<Overview subject={g.id} visual={visual} visualAt="parts" />}
      suggest={g.sug}
      deep={<>
        <DeepLib track="prod" ids={g.deep} name={[g.n[0] + ' in depth', g.n[1] + ' بعمق']} />
        {g.eto && <><h4 className="deep-sub">{lang === 'ar' ? 'قواعد التصميم والأخطاء الشائعة' : 'Design rules and common mistakes'}</h4><EtoDeep families={g.eto} flow={!!g.flow} /></>}
      </>}
      rfq={<>
        <p className="note">{lang === 'ar' ? 'اقرأ هذه البنود من الطلب أولًا، ثم أدخل بنود هذه المجموعة: يحصل كل بند على رقم الطلب والعرض الفني والتصميم الحي. البنود تُحفظ أيضًا في طلب المشروع الكامل.' : 'Read these points from the inquiry first, then enter this group\'s items: each gets its order code, the technical offer and the live design. The items are also kept in the whole-project RFQ.'}</p>
        <IdeaFlow ideas={check} ctx={g.n} />
        <RfqReview family="prod" kinds={g.kinds} title={T(g.n)} />
        <Fold title={['Product library for this group: families, sizes and order codes', 'مكتبة منتجات هذه المجموعة: العائلات والمقاسات ورموز الطلب']}><EatonLibrary kind={g.lib} /></Fold>
      </>} />
  </>
}
function GroupsPractice({ sec }: { sec: Sec }) {
  const { lang } = useLang()
  const gs = groupsOf(sec)
  const kinds = gs.flatMap(g => g.kinds)
  const names = gs.map(g => (lang === 'ar' ? g.short[1] : g.short[0])).join(lang === 'ar' ? '، ' : ', ')
  return <>
    <PracticeHint en={`The whole-project RFQ, for a project with bulk electrical items (${names}) in one inquiry. Enter it item by item or upload the RFQ files; each item gets its catalogue order code, the technical offer and the live design: change a size or add an item and the design changes in front of you. Items entered in a group's own RFQ appear here too.`} ar={`طلب المشروع الكامل لمشروع فيه كميات كهربائية (${names}) في طلب واحد. أدخله بندًا بندًا أو ارفع ملفات الطلب؛ يحصل كل بند على رمز الطلب من الكتالوج والعرض الفني والتصميم الحي: غيّر مقاسًا أو أضف بندًا فيتغير التصميم أمامك. والبنود المدخلة في طلب أي مجموعة تظهر هنا أيضًا.`} />
    <RfqReview family="prod" kinds={kinds} />
    <Fold title={['Product library', 'مكتبة المنتجات']}><EatonLibrary /></Fold>
  </>
}
export const EtoLearn = () => <GroupsLearn sec="eto" />
export const EtoAsk = () => <Ask topics={['prod', 'std']} />
export const EtoPractice = () => <GroupsPractice sec="eto" />
export const ExLearn = () => <GroupsLearn sec="ex" />
export const ExAsk = () => <Ask topics={['haz', 'std']} />
export const ExPractice = () => <GroupsPractice sec="ex" />
