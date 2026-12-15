import type { SceneDef, Topic } from './types'
import { Ar, Defs, P, T } from './kit'

const VB: [number, number, number, number] = [0, 0, 960, 540]

const STEPS: [string, string, string][] = [
  ['s1', 'Enquiry review', 'مراجعة الاستفسار'], ['s2', 'Clarifications', 'التوضيحات'], ['s3', 'Engineering', 'الهندسة'],
  ['s4', 'Client approval', 'اعتماد العميل'], ['s5', 'Procurement', 'المشتريات'], ['s6', 'Manufacture', 'التصنيع'],
  ['s7', 'Routine tests', 'الاختبارات الروتينية'], ['s8', 'FAT', 'اختبار القبول'], ['s9', 'Data book', 'ملف البيانات'], ['s10', 'Delivery and site', 'التسليم والموقع'],
]
// a winding road: two rows of five
const pos = (i: number): [number, number] => i < 5 ? [110 + i * 185, 150] : [110 + (9 - i) * 185, 390]

export const PROC_SCENES: SceneDef[] = [
  {
    id: 'flow', en: 'From enquiry to site: the ETO road', ar: 'من الاستفسار إلى الموقع: مسار التصميم حسب الطلب', vb: VB,
    parts: { ...Object.fromEntries(STEPS.map(([id, en, ar], i) => [id, [`${i + 1}. ${en}`, `${i + 1}. ${ar}`] as [string, string]])), loop: ['Approval loop: comments → revise', 'حلقة الاعتماد: ملاحظات ← مراجعة'], gate: ['Hold point: no build before approval', 'نقطة توقف: لا تصنيع قبل الاعتماد'] },
    draw: s => <>
      <Defs />
      <path d="M110 150 L850 150 C940 150 940 390 850 390 L110 390" fill="none" stroke="#d3d8dc" strokeWidth="34" strokeLinecap="round" />
      <path d="M110 150 L850 150 C940 150 940 390 850 390 L110 390" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="14 12" />
      {STEPS.map(([id, en, ar], i) => { const [x, y] = pos(i); return <P key={id} id={id}>
        <circle cx={x} cy={y} r={32} fill={i === 3 ? '#1e8e4a' : i === 7 ? '#2b7bd8' : '#e8590c'} stroke="#fff" strokeWidth="4" />
        <T x={x} y={y + 7} s={20} w={800} c="w">{String(i + 1)}</T>
        <T x={x} y={y + (i < 5 ? -48 : 62)} s={15} w={700}>{s(en, ar)}</T></P> })}
      <P id="loop"><path d="M640 190 C640 260 470 260 470 190" fill="none" className="ar-r" strokeWidth="3" strokeDasharray="7 5" markerEnd="url(#ah-r)" /><T x={555} y={278} s={13} w={700} c="r">{s('code B / C: revise and resubmit', 'رمز B / C: راجع وأعد التقديم')}</T></P>
      <P id="gate"><rect x={735} y={120} width={10} height={60} fill="#1d2125" /><rect x={745} y={120} width={40} height={24} fill="#d23b2f" /><T x={790} y={92} s={12} c="m">{s('hold point', 'نقطة توقف')}</T></P>
      <T x={480} y={500} s={14} c="m">{s('Typical duration for a project batch: 12 to 20 weeks from PO to delivery', 'المدة النموذجية لدفعة مشروع: 12 إلى 20 أسبوعاً من أمر الشراء إلى التسليم')}</T>
    </>,
  },
  {
    id: 'docs', en: 'The documents that travel with the product', ar: 'الوثائق التي ترافق المنتج', vb: VB,
    parts: { ga: ['GA drawing', 'رسم الترتيب العام'], wd: ['Wiring diagram', 'مخطط الأسلاك'], bom: ['Bill of materials', 'قائمة المواد'], heat: ['Heat calculation', 'حساب الحرارة'], cert: ['Ex certificates (IECEx, ATEX, ECAS-Ex)', 'شهادات Ex'], itp: ['ITP and FAT procedure', 'خطة الفحص وإجراء الاختبار'], reports: ['Test reports', 'تقارير الاختبار'], manual: ['Installation and maintenance manual', 'دليل التركيب والصيانة'], databook: ['Manufacturing data book', 'ملف بيانات التصنيع'] },
    draw: s => {
      const docs = [['ga', s('GA drawing', 'رسم عام'), 'A'], ['wd', s('Wiring', 'أسلاك'), 'B'], ['bom', 'BOM', 'C'], ['heat', s('Heat calc', 'حساب حرارة'), 'D'], ['cert', 'IECEx · ATEX', 'E'], ['itp', 'ITP · FAT', 'F'], ['reports', s('Test reports', 'تقارير'), 'G'], ['manual', s('Manual', 'دليل'), 'H']] as const
      return <>
        <Defs />
        {docs.map(([id, t], i) => { const x = 60 + (i % 4) * 160, y = 70 + Math.floor(i / 4) * 200; return <P key={id} id={id}>
          <path d={`M${x} ${y} L${x + 100} ${y} L${x + 124} ${y + 24} L${x + 124} ${y + 150} L${x} ${y + 150}Z`} className="c" /><path d={`M${x + 100} ${y} L${x + 100} ${y + 24} L${x + 124} ${y + 24}`} className="o2" />
          {[50, 66, 82, 98, 114].map(dy => <line key={dy} x1={x + 14} y1={y + dy} x2={x + 104} y2={y + dy} stroke="#c9cfd4" strokeWidth="3" />)}
          {id === 'cert' && <circle cx={x + 90} cy={y + 124} r={14} fill="#e8590c" />}
          {id === 'ga' && <rect x={x + 30} y={y + 40} width={60} height={70} rx={4} fill="none" stroke="#2b7bd8" strokeWidth="2" />}
          <T x={x + 62} y={y + 180} s={15} w={700}>{t}</T></P> })}
        <P id="databook"><rect x={720} y={130} width={190} height={270} rx={12} fill="#1d2125" /><rect x={736} y={146} width={14} height={238} fill="#e8590c" /><T x={825} y={250} s={18} w={800} c="w">{s('DATA', 'ملف')}</T><T x={825} y={276} s={18} w={800} c="w">{s('BOOK', 'البيانات')}</T><Ar d="M690 265 L715 265" w={3} /></P>
      </>
    },
  },
  {
    id: 'fat', en: 'Factory acceptance test', ar: 'اختبار القبول في المصنع', vb: VB,
    parts: { unit: ['Unit under test', 'الوحدة قيد الاختبار'], hipot: ['Dielectric (power-frequency) test', 'اختبار العزل بالجهد'], ir: ['Insulation resistance', 'مقاومة العزل'], cont: ['Continuity and earth bonding', 'الاستمرارية والتأريض'], func: ['Functional test: every operator, every lamp', 'اختبار وظيفي: كل مشغّل وكل مصباح'], insp: ['Client or third-party inspector', 'مفتش العميل أو طرف ثالث'], punch: ['Punch list and release note', 'قائمة الملاحظات وإذن الشحن'] },
    draw: s => <>
      <Defs />
      <rect x={0} y={440} width={960} height={100} className="soil" />
      <P id="unit"><rect x={380} y={170} width={200} height={260} rx={12} fill="#9fb0a0" stroke="#5b6b5c" strokeWidth="3" /><circle cx={440} cy={260} r={18} fill="#1e8e4a" /><circle cx={520} cy={260} r={18} fill="#d23b2f" /><rect x={420} y={300} width={120} height={40} rx={4} fill="#fff" /></P>
      <P id="hipot"><rect x={60} y={200} width={170} height={110} rx={10} fill="#3a3f44" /><T x={145} y={240} s={14} w={800} c="w">{s('HV test', 'اختبار جهد')}</T><T x={145} y={266} s={13} c="w">2.5 kV · 60 s</T><path d="M230 255 L380 255" stroke="#d23b2f" strokeWidth="3" /></P>
      <P id="ir"><rect x={60} y={330} width={170} height={90} rx={10} fill="#5b646d" /><T x={145} y={366} s={14} w={800} c="w">{s('Megger', 'جهاز العزل')}</T><T x={145} y={392} s={13} c="w">{'> 100 MΩ'}</T><path d="M230 375 L380 375" stroke="#f2c230" strokeWidth="3" /></P>
      <P id="cont"><path d="M580 400 L700 400 L700 440" stroke="#1e8e4a" strokeWidth="4" fill="none" /><T x={700} y={470} s={13} c="m">{s('earth continuity < 0.1 Ω', 'استمرارية التأريض < 0.1 أوم')}</T></P>
      <P id="func"><rect x={620} y={180} width={150} height={80} rx={10} className="c" /><T x={695} y={214} s={14} w={800}>{s('Functional', 'وظيفي')}</T><T x={695} y={238} s={12} c="m">{s('start · stop · lamps', 'تشغيل · إيقاف · مصابيح')}</T><Ar d="M620 220 L585 240" w={2} /></P>
      <P id="insp"><circle cx={850} cy={250} r={26} fill="#2b7bd8" /><rect x={820} y={280} width={60} height={110} rx={20} fill="#2b7bd8" /><rect x={870} y={300} width={50} height={64} rx={4} fill="#fff" stroke="#5b646d" /><path d="M880 318 l6 6 12 -14 M880 340 l6 6 12 -14" stroke="#1e8e4a" strokeWidth="3" fill="none" /></P>
      <P id="punch"><rect x={300} y={40} width={360} height={90} rx={12} className="c" /><T x={480} y={74} s={15} w={800}>{s('Punch list closed → release note', 'إغلاق الملاحظات ← إذن الشحن')}</T><T x={480} y={102} s={13} c="m">{s('signed FAT report goes into the data book', 'تقرير الاختبار الموقّع يدخل ملف البيانات')}</T></P>
    </>,
  },
]

export const PROC: Topic = {
  id: 'process', en: 'ETO workflow', ar: 'سير عمل التصميم حسب الطلب', scenes: ['flow', 'docs', 'fat'],
  suggest: {
    en: ['What happens if a drawing comes back code C?', 'Which documents does the EPC need before FAT?', 'Can I buy a component that is not on the certificate?'],
    ar: ['ماذا يحدث إذا عاد الرسم برمز C؟', 'ما الوثائق التي يحتاجها المقاول قبل اختبار القبول؟', 'هل يمكنني شراء مكوّن غير مدرج في الشهادة؟'],
  },
  slides: [
    { s: 'flow', f: [], en: 'An engineered-to-order product follows a fixed road from enquiry to site. Ten stops, two loops, and documents at every step. Knowing the road lets you promise realistic dates and avoid the mistakes that cost the most.',
      ar: 'يتبع منتج التصميم حسب الطلب مساراً ثابتاً من الاستفسار إلى الموقع. عشر محطات وحلقتان ووثائق في كل خطوة. معرفة المسار تتيح لك وعوداً واقعية بالمواعيد وتجنب أكثر الأخطاء كلفة.' },
    { s: 'flow', f: ['s1', 's2'], en: 'It starts with the enquiry: read the requisition, every datasheet, the area classification and the client specifications, and list every requirement. Then ask questions early and write a clear deviation list instead of hiding exceptions.',
      ar: 'يبدأ بالاستفسار: اقرأ طلب الشراء وكل صحيفة بيانات وتصنيف المناطق ومواصفات العميل، واكتب كل متطلب. ثم اسأل مبكراً واكتب قائمة انحرافات واضحة بدل إخفاء الاستثناءات.' },
    { s: 'flow', f: ['s3', 's4', 'loop'], en: 'Engineering produces the GA drawing, wiring diagram, bill of materials and heat calculation. The client returns them coded: approved, approved with comments, or rejected. Codes B and C send you round the loop until the drawings are approved.',
      ar: 'تُنتج الهندسة رسم الترتيب العام ومخطط الأسلاك وقائمة المواد وحساب الحرارة. يعيدها العميل برموز: معتمد، أو معتمد بملاحظات، أو مرفوض. الرمزان B وC يعيدانك في الحلقة حتى تُعتمد الرسومات.' },
    { s: 'flow', f: ['gate', 's5', 's6'], en: 'Approval is a hold point: build nothing before it. Procurement buys only certified Ex components that appear on the system certificate, and manufacture runs under an ISO/IEC 80079-34 quality system that the certification body audits.',
      ar: 'الاعتماد نقطة توقف: لا تصنّع شيئاً قبله. تشتري المشتريات فقط مكونات Ex معتمدة مدرجة في شهادة النظام، ويجري التصنيع تحت نظام جودة ISO/IEC 80079-34 تدققه جهة الاعتماد.' },
    { s: 'flow', f: ['s7', 's8'], en: 'Every unit gets routine tests, then a factory acceptance test witnessed by the client or a third-party inspector.',
      ar: 'تخضع كل وحدة لاختبارات روتينية، ثم لاختبار قبول في المصنع يشهده العميل أو مفتش طرف ثالث.' },
    { s: 'fat', f: ['unit', 'hipot', 'ir'], en: 'At FAT the inspector watches the dielectric test, a high voltage held for a minute, and the insulation resistance measurement. Results go on signed test sheets.',
      ar: 'في اختبار القبول يشهد المفتش اختبار العزل، جهد عالٍ لمدة دقيقة، وقياس مقاومة العزل. وتُدوّن النتائج في أوراق اختبار موقعة.' },
    { s: 'fat', f: ['cont', 'func', 'insp'], en: 'Then earth continuity, and a functional test of every operator, lamp and meter against the wiring diagram. The inspector also checks labels, the nameplate marking and the entries against the approved drawing.',
      ar: 'ثم استمرارية التأريض، واختبار وظيفي لكل مشغّل ومصباح ومقياس مقابل مخطط الأسلاك. ويتحقق المفتش أيضاً من اللوحات وعلامة لوحة الاسم والمداخل مقابل الرسم المعتمد.' },
    { s: 'fat', f: ['punch'], en: 'Findings go on a punch list. When it is closed, the inspector signs a release note and the goods can ship.',
      ar: 'تُدوّن الملاحظات في قائمة. وعند إغلاقها يوقّع المفتش إذن الشحن ويمكن شحن البضاعة.' },
    { s: 'docs', f: ['ga', 'wd', 'bom', 'heat'], en: 'The paper trail matters as much as the hardware. The engineering set, GA, wiring diagram, BOM and heat calculation, defines exactly what was built.',
      ar: 'المسار الورقي مهم بقدر الأجهزة. مجموعة الهندسة، الرسم العام ومخطط الأسلاك وقائمة المواد وحساب الحرارة، تحدد بالضبط ما صُنع.' },
    { s: 'docs', f: ['cert', 'itp', 'reports', 'manual', 'databook'], en: 'Certificates, the inspection and test plan, test reports and the manual join them in the manufacturing data book. On site, the commissioning team uses it to prove every Ex item is installed as certified.',
      ar: 'تنضم إليها الشهادات وخطة الفحص والاختبار وتقارير الاختبار والدليل في ملف بيانات التصنيع. وفي الموقع يستخدمه فريق التشغيل لإثبات أن كل بند Ex مركّب كما اعتُمد.' },
    { s: 'flow', f: ['s9', 's10'], en: 'Last, seaworthy packing and preservation, delivery, and support at site acceptance and commissioning. A clean data book and a quick answer on site are what get you invited to the next project.',
      ar: 'وأخيراً تغليف صالح للشحن البحري وحفظ، ثم التسليم، والدعم في قبول الموقع والتشغيل. ملف بيانات نظيف وإجابة سريعة في الموقع هما ما يجلب لك الدعوة إلى المشروع التالي.' },
  ],
}
