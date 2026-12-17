// The five product groups, in the order of the team's catalogue research. The first four are the
// engineered-to-order products (ETO section: LCS, control stations, DBs, JBs); lighting is the Ex products
// section. Each group has its own overview, ask box, in-depth chapters and RFQ; each section's Practice
// page holds the whole-project RFQ for its groups.
// The checklists are general engineering practice in our own words (what to read from an inquiry).
import type { GroupId } from './overview'
import type { It } from './facilities'

type Tx = [string, string]
export type Kind = 'st' | 'exd' | 'db' | 'sg' | It
export type Sec = 'eto' | 'ex'
export type Group = {
  id: GroupId; sec: Sec; n: Tx; short: Tx
  kinds: Kind[]                 // RFQ item kinds of this group
  lab?: string[]                // 3D lab products shown in the overview window
  items?: It[]                  // or the Ex item models shown there
  deep: string[]                // in-depth chapters (ids), each used by one group only
  eto?: number[]                // design families of the ETO workflow cards (by position)
  flow?: boolean                // the enquiry-to-site workflow
  lib: 'lcs' | 'db' | 'comp' | 'jb' | 'light'
  check: [Tx, Tx][]             // what to read from the inquiry: [item, what it means]
  sug: { en: string[]; ar: string[] }
}

export const GROUPS: Group[] = [
  { id: 'lcs', sec: 'eto', n: ['Control stations and LCS', 'محطات التحكم ومحطات التحكم المحلية'], short: ['Control stations', 'محطات التحكم'],
    kinds: ['st', 'exd', 'mac'], lab: ['st', 'exd'], deep: ['g-lcs-build', 'ex-d', 'ex-mark'], eto: [0], lib: 'lcs',
    check: [
      [['Hazardous area', 'المنطقة الخطرة'], ['Zone or Class/Division, gas group, temperature class and EPL.', 'النطاق أو الفئة/القسم، ومجموعة الغاز، وفئة الحرارة، ومستوى الحماية.']],
      [['Philosophy and protection', 'الفلسفة والحماية'], ['IECEx/ATEX or NEC/CEC; Ex e with Ex d components, or a flameproof Ex d station.', 'IECEx/ATEX أو NEC/CEC؛ Ex e بمكونات Ex d، أو محطة Ex d مقاومة للهب.']],
      [['Functions', 'الوظائف'], ['Each operator: start, stop, emergency stop, selector positions, key switch, lamps, ammeter.', 'كل مشغّل: تشغيل، إيقاف، إيقاف طارئ، مواضع مفتاح الاختيار، مفتاح بمفتاح، لمبات، عداد تيار.']],
      [['Contacts', 'التلامسات'], ['Normally open and normally closed contacts per operator, plus spares, from the control schematic.', 'التلامسات المفتوحة والمغلقة لكل مشغّل مع الاحتياط، من مخطط التحكم.']],
      [['Lock-off', 'القفل'], ['Padlockable stop or selector for maintenance isolation.', 'إيقاف أو مفتاح اختيار قابل للقفل لعزل الصيانة.']],
      [['Material and finish', 'المادة والتشطيب'], ['GRP, 316L stainless or aluminium; UV and salt exposure.', 'GRP أو ستانلس 316L أو ألمنيوم؛ التعرض للأشعة والملح.']],
      [['Cable entries', 'مداخل الكابلات'], ['Number, thread, position (usually bottom) and cable diameters; glands and stoppers.', 'العدد والسن والموضع (غالبًا من الأسفل) وأقطار الكابلات؛ الجلندات والسدادات.']],
      [['Labels', 'اللوحات'], ['Legend text, language, tag numbers.', 'نص اللوحات واللغة وأرقام الوسوم.']],
      [['Ambient and ingress', 'الحرارة والحماية'], ['Maximum ambient temperature and IP/NEMA rating.', 'أعلى حرارة محيطة وتصنيف IP/NEMA.']],
      [['Documents', 'الوثائق'], ['Certificates, drawings, wiring diagram and test report.', 'الشهادات والرسومات ومخطط التوصيل وتقرير الاختبار.']],
    ],
    sug: { en: ['Ex e station with Ex d contacts, or an Ex d station: when each?', 'How do I read the contacts from the control schematic?', 'What changes for a hydrogen (IIC / Group B) station?', 'IEC vs NEC control stations in one map'],
      ar: ['محطة Ex e بتلامسات Ex d أم محطة Ex d: متى كلٌّ منهما؟', 'كيف أقرأ التلامسات من مخطط التحكم؟', 'ما الذي يتغير لمحطة هيدروجين (IIC / المجموعة B)؟', 'محطات التحكم وفق IEC مقابل NEC في خريطة واحدة'] } },
  { id: 'db', sec: 'eto', n: ['Enclosures, distribution boards and switchgear', 'الأغلفة ولوحات التوزيع والمفاتيح الكهربائية'], short: ['Enclosures and DBs', 'الأغلفة واللوحات'],
    kinds: ['db', 'sg', 'sock'], lab: ['db', 'sg'], deep: ['g-db-cert', 'ex-other', 'ex-select'], eto: [1, 2], flow: true, lib: 'db',
    check: [
      [['Hazardous area', 'المنطقة الخطرة'], ['Zone or Class/Division, gas group, temperature class and EPL.', 'النطاق أو الفئة/القسم، ومجموعة الغاز، وفئة الحرارة، ومستوى الحماية.']],
      [['Board type', 'نوع اللوحة'], ['Lighting, power, socket, motor-starter board or switchrack.', 'لوحة إنارة أو قدرة أو مقابس أو مشغّلات محركات أو رف مفاتيح.']],
      [['Supply and fault level', 'التغذية ومستوى العطل'], ['Voltage, phases, frequency, incomer current and short-circuit rating.', 'الجهد والأطوار والتردد وتيار الدخول وتصنيف القصر.']],
      [['Circuit schedule', 'جدول الدوائر'], ['Each outgoing: rating, curve, poles, RCD/RCBO, spare ways.', 'كل خروج: التصنيف والمنحنى والأقطاب وRCD/RCBO والأماكن الاحتياطية.']],
      [['Construction', 'البناء'], ['Ex e with encapsulated devices, or Ex d with an Ex e terminal box.', 'Ex e بأجهزة مغلفة، أو Ex d مع صندوق أطراف Ex e.']],
      [['Material and mounting', 'المادة والتركيب'], ['GRP, stainless, aluminium or steel; wall, frame or floor.', 'GRP أو ستانلس أو ألمنيوم أو حديد؛ جداري أو على هيكل أو أرضي.']],
      [['Cable entries', 'مداخل الكابلات'], ['Incoming and outgoing cables, sizes and glands; top or bottom.', 'الكابلات الداخلة والخارجة ومقاساتها وجلنداتها؛ من الأعلى أو الأسفل.']],
      [['Heat and ambient', 'الحرارة والمحيط'], ['Maximum ambient, sun load, and the heat calculation for the assembly.', 'أعلى حرارة محيطة وحمل الشمس وحساب الحرارة للتجميعة.']],
      [['Extras', 'إضافات'], ['Lighting contactor and photocell, meters, surge protection, canopy.', 'كونتاكتور إنارة وخلية ضوئية وعدادات وحماية من التموجات ومظلة.']],
      [['Certification and documents', 'الاعتماد والوثائق'], ['Assembly certificate, GA drawing, single-line, BOM, test reports.', 'شهادة التجميعة والرسم العام والمخطط الأحادي وقائمة المواد وتقارير الاختبار.']],
    ],
    sug: { en: ['Why is an empty certified enclosure not a certified DB?', 'How do I size a lighting DB from the circuit schedule?', 'Ex e modular board vs Ex d panelboard', 'What is a switchrack and what is on it?'],
      ar: ['لماذا لا يكون الغلاف المعتمد الفارغ لوحة معتمدة؟', 'كيف أحدد مقاس لوحة الإنارة من جدول الدوائر؟', 'لوحة Ex e معيارية مقابل لوحة Ex d', 'ما رف المفاتيح وماذا يحمل؟'] } },
  { id: 'comp', sec: 'eto', n: ['DB internal components, accessories and spare parts', 'مكونات اللوحات الداخلية والملحقات وقطع الغيار'], short: ['Components and spares', 'المكونات وقطع الغيار'],
    kinds: ['gland'], lab: ['db'], deep: ['g-comp-arch', 'g-comp-spares', 'ex-install', 'ex-inspect'], lib: 'comp',
    check: [
      [['Original assembly', 'التجميعة الأصلية'], ['Nameplate photo, certificate number, board type and age.', 'صورة لوحة الاسم ورقم الشهادة ونوع اللوحة وعمرها.']],
      [['Construction method', 'طريقة البناء'], ['Ex e with protected devices, or Ex d with approved internal parts.', 'Ex e بأجهزة محمية، أو Ex d بقطع داخلية معتمدة.']],
      [['Part identity', 'هوية القطعة'], ['Old part number, rating, poles, curve, coil voltage, contact arrangement.', 'رقم القطعة القديم والتصنيف والأقطاب والمنحنى وجهد الملف وترتيب التلامس.']],
      [['Approved successor', 'البديل المعتمد'], ['For discontinued parts, the manufacturer-approved replacement.', 'للقطع المتوقفة، البديل المعتمد من الصانع.']],
      [['Mechanical parts', 'القطع الميكانيكية'], ['Plates, rails, gaskets, hinges, locks, canopies with sizes.', 'الألواح والقضبان والحشوات والمفصلات والأقفال والمظلات بمقاساتها.']],
      [['Cable entry parts', 'قطع المداخل'], ['Glands, plugs, adaptors, reducers, breathers, drains: thread, type, cable.', 'الجلندات والسدادات والمحولات والمخفضات والمنافس والمصارف: السن والنوع والكابل.']],
      [['Quantities and stock', 'الكميات والمخزون'], ['Immediate need plus spares for shutdowns.', 'الحاجة الفورية مع قطع للتوقفات.']],
      [['Repair rules', 'قواعد الإصلاح'], ['IEC 60079-19 repair; encapsulated modules replaced, never opened.', 'الإصلاح وفق IEC 60079-19؛ الوحدات المغلفة تُستبدل ولا تُفتح.']],
    ],
    sug: { en: ['Which spare parts fail most in Ex boards?', 'Can a standard contactor go inside an Ex e board?', 'How do I run an installed-base survey?', 'Repair or replace: encapsulated breakers'],
      ar: ['أي قطع الغيار تتعطل أكثر في لوحات Ex؟', 'هل يوضع كونتاكتور عادي داخل لوحة Ex e؟', 'كيف أجري مسحًا للمعدات القائمة؟', 'إصلاح أم استبدال: القواطع المغلفة'] } },
  { id: 'jb', sec: 'eto', n: ['Junction boxes', 'صناديق التوصيل'], short: ['Junction boxes', 'صناديق التوصيل'],
    kinds: ['jb', 'ijb'], items: ['jb', 'ijb'], deep: ['g-jb-build', 'ex-e', 'ex-i'], lib: 'jb',
    check: [
      [['Hazardous area', 'المنطقة الخطرة'], ['Zone or Class/Division, gas group, temperature class and EPL.', 'النطاق أو الفئة/القسم، ومجموعة الغاز، وفئة الحرارة، ومستوى الحماية.']],
      [['Protection concept', 'مفهوم الحماية'], ['Ex e, Ex d, Ex i circuits or the NEC method.', 'دوائر Ex e أو Ex d أو Ex i أو طريقة NEC.']],
      [['Material', 'المادة'], ['GRP, 316L stainless, aluminium or cast iron.', 'GRP أو ستانلس 316L أو ألمنيوم أو حديد مصبوب.']],
      [['Terminals', 'الأطراف'], ['Quantity, cross-section, current, voltage and terminal type.', 'العدد والمقطع والتيار والجهد ونوع الطرف.']],
      [['Cable entry schedule', 'جدول المداخل'], ['Quantity, thread size, position on each face and cable diameter.', 'العدد ومقاس السن والموضع على كل وجه وقطر الكابل.']],
      [['Earthing', 'التأريض'], ['PE, bonding, screen earth and IS earth where needed.', 'التأريض الوقائي والربط وتأريض الحجب وتأريض الأمان الذاتي عند الحاجة.']],
      [['Environment', 'البيئة'], ['Ambient temperature, IP/NEMA, corrosion and UV.', 'الحرارة المحيطة وIP/NEMA والتآكل والأشعة.']],
      [['Mechanical accessories', 'الملحقات الميكانيكية'], ['Gland plates, hinges, mounting lugs, DIN rails, canopies.', 'ألواح الجلندات والمفصلات وعروات التثبيت وقضبان DIN والمظلات.']],
      [['Certification and documents', 'الاعتماد والوثائق'], ['IECEx, ATEX, UL/CSA; drawings, terminal schedule, BOM.', 'IECEx وATEX وUL/CSA؛ الرسومات وجدول الأطراف وقائمة المواد.']],
      [['Maintenance and spares', 'الصيانة وقطع الغيار'], ['Approved replacement parts and the original assembly identity.', 'قطع البدائل المعتمدة وهوية التجميعة الأصلية.']],
    ],
    sug: { en: ['How many terminals fit a junction box, and why does heat limit it?', 'How are IS and non-IS terminals kept apart?', 'GRP, stainless or aluminium box: which and when?', 'Which box for marshalling instruments offshore?'],
      ar: ['كم طرفًا يتسع له صندوق التوصيل، ولماذا تحدّه الحرارة؟', 'كيف تُفصل أطراف الأمان الذاتي عن غيرها؟', 'صندوق GRP أم ستانلس أم ألمنيوم: أيها ومتى؟', 'أي صندوق لتجميع الأجهزة في البحر؟'] } },
  { id: 'light', sec: 'ex', n: ['Lighting', 'الإنارة'], short: ['Lighting', 'الإنارة'],
    kinds: ['light', 'flood', 'emlt'], items: ['light', 'flood', 'emlt'], deep: ['g-lt-design', 'g-lt-emerg', 'g-lt-retrofit'], lib: 'light',
    check: [
      [['Hazardous area', 'المنطقة الخطرة'], ['Zone or Class/Division, gas group, temperature class and EPL.', 'النطاق أو الفئة/القسم، ومجموعة الغاز، وفئة الحرارة، ومستوى الحماية.']],
      [['Fitting type', 'نوع الوحدة'], ['Linear, floodlight, high-bay, low-bay or emergency.', 'خطية أو كشاف أو عالية أو منخفضة التعليق أو طوارئ.']],
      [['Illumination', 'الإضاءة'], ['Required lux, uniformity and glare limits.', 'شدة الإضاءة المطلوبة والتجانس وحدود الوهج.']],
      [['Electrical supply', 'التغذية'], ['AC/DC voltage, frequency, power factor and inrush current.', 'الجهد المتردد/المستمر والتردد ومعامل القدرة وتيار البدء.']],
      [['Optics', 'البصريات'], ['Lumens, beam angle, colour temperature, CRI and lens material.', 'التدفق الضوئي وزاوية الحزمة وحرارة اللون ومؤشر التجسيد ومادة العدسة.']],
      [['Mounting', 'التركيب'], ['Height, orientation, brackets, poles and safety retention.', 'الارتفاع والاتجاه والكوابيل والأعمدة والتثبيت الآمن.']],
      [['Environment', 'البيئة'], ['Ambient temperature, IP rating, corrosion, UV and vibration.', 'الحرارة المحيطة وتصنيف IP والتآكل والأشعة والاهتزاز.']],
      [['Emergency', 'الطوارئ'], ['Duration, battery type, emergency lumens and monitoring.', 'المدة ونوع البطارية وإنارة الطوارئ والمراقبة.']],
      [['Cable entries', 'مداخل الكابلات'], ['Thread, gland quantity and through-wiring.', 'السن وعدد الجلندات والتوصيل المار.']],
      [['Documents', 'الوثائق'], ['Certificates, drawings, IES files and compliance statement.', 'الشهادات والرسومات وملفات IES وبيان المطابقة.']],
      [['Aftermarket', 'ما بعد البيع'], ['Drivers, batteries, approved retrofit kits and accessories.', 'المشغّلات والبطاريات وأطقم التحويل المعتمدة والملحقات.']],
    ],
    sug: { en: ['How many floodlights for a tank area, and how is it calculated?', 'Self-contained or central battery emergency lighting?', 'How do I retrofit old fluorescent Ex fittings safely?', 'What does T4 mean for a light fitting?'],
      ar: ['كم كشافًا لمنطقة خزانات، وكيف يُحسب؟', 'إنارة طوارئ ذاتية أم بطارية مركزية؟', 'كيف أحوّل وحدات الفلورسنت Ex القديمة بأمان؟', 'ماذا تعني T4 لوحدة إنارة؟'] } },
]
export const groupsOf = (sec: Sec) => GROUPS.filter(g => g.sec === sec)
export const groupById = (id: string | null) => GROUPS.find(g => g.id === id)
