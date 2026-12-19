import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import * as LessonsEn from './content/lessons'
import * as LessonsAr from './content/lessons.ar'
import { REFS as RefsEn } from './content/references'
import { REFS as RefsAr } from './content/references.ar'

export type Lang = 'en' | 'ar'

const en = {
  brand: 'Ex Academy: oil, gas and hazardous areas', logoName: ['EX', 'ACADEMY'] as [string, string], logoTag: 'Oil · Gas · Hazardous areas',
  langSwitch: 'العربية', langSwitchLabel: 'اعرض التطبيق بالعربية',
  complete: (n: number) => `${n}% complete`, progressTitle: 'Course progress',
  reset: 'Reset progress', resetConfirm: 'Click again to reset',
  modules: 'Modules', loading3d: 'Loading the 3D lab…', next: 'Next', review: 'Arabic text: machine-assisted, pending technical review.',
  foot: "For learning only. Always design to the project's area classification, the client's specifications and the current editions of IEC 60079, IEC 61439 and IEC 61537. Market figures are approximate.",
  mods: {
    oghub: ['Oil & Gas Academy', 'The industry first: every facility from the well to the refinery, what is inside it, where the hazardous areas are, which electrical products each area needs, and where the business is.'],
    equip3d: ['Assemble the equipment', 'Real oil and gas equipment rebuilt from reference photos as parts you can assemble and take apart, in the order it is built. Each model lists what was read off its photo; sizes are estimated from the photo.'],
    facx: ['Facilities in 3D', 'Go inside twelve representative facilities across upstream, midstream and downstream. Tap a facility, then any skid or building, to see what it does, its zone and the electrical items it needs. Start the lecture for the full guided tour; questions are for clarifying.'],
    opp: ['Opportunities', 'Where the electrical products are, facility by facility: typical quantities of every item type in the example facilities, and what to look for when you meet one.'],
    exhub: ['Ex products', 'ETO products (local control stations, control stations, DBs, JBs, switchgear) and standard Ex products (lighting, emergency lighting, sockets, junction boxes, glands, call points): what they are, their design and marking, where they are installed, and the RFQ workspace.'],
    eaton: ['Eaton product library', 'Real Eaton Crouse-Hinds products from your catalogues: IEC and NEC, by type and family, with photos, drawings, part-number logic and 3D assembly.'],
    deepog: ['In depth: oil and gas', 'Eight long chapters from wellhead to refinery and offshore, each with our own diagram, a fact table and what it means for an Ex supplier.'],
    deepex: ['In depth: explosion protection', 'Twelve chapters from the fire triangle to zones, gas groups, marking, every protection type, installation, inspection and the North American system.'],
    deeptray: ['In depth: cable tray practice', 'Ten chapters: tray families, NEMA/CSA/IEC load classes, cable fill, fittings and supports, loads and test methods, fittings and supports, earthing and segregation, expansion and short-circuit cleats, finishes and corrosion.'],
    exprod: ['Products and lecture', 'Pick a product to see its marking and where it is installed, then start the lecture or ask the teacher.'],
    rfqfam: ['Practical RFQ', 'Upload an RFQ for this product family. The shared RFQ engine reads it, places it on a facility, recommends part numbers with reasons, builds the BOM and the 3D, and keeps the lessons in My Maps.'],
    mapshub: ['My Maps', 'Summaries as illustrated mind maps: the academy\'s master maps, maps generated from your question, and your own cheat sheets with notes, export and presentation.'],
    mmaster: ['Master maps', 'Generated from everything the academy teaches; they grow when the academy grows. Pick a map, choose the summary level, open branches, save a copy to make it yours.'],
    mask: ['Ask & generate', 'Ask a question and get the answer as a mind map built from the academy\'s resources first.'],
    msheets: ['Cheat sheets', 'Your saved maps: add notes, star and hide branches, combine maps for a customer visit, export as SVG, PNG or PDF (A4/A3), present them, and update them when the academy changes without losing your notes.'],
    aihub: ['AI Intelligence Centre', 'What the academy knows, how it learns, what is missing, and which agents run. Every figure here is computed from the app itself.'],
    whatsnew: ['Updates and what\'s new', 'The three-day update cycle for every section, lectures and mind maps included, and the log of what changed in each update.'],
    intel: ['Dashboard', 'Agents and their real status, knowledge library, catalog coverage, gaps, execution and release history, and what needs your approval.'],
    etohub: ['ETO: LCS, control stations, DBs, JBs', 'Everything engineered-to-order in one place: the products in 3D, their design rules, and the workflow from enquiry to site.'],
    trayhub: ['Cable tray', 'Everything cable tray in one place: build a whole project from an inquiry in 3D, walk a guided route, open each component, browse the catalog register, and size the system.'],
    mihub: ['Market Intelligence', 'Continuously updated market intelligence, not a lesson: where the oil and gas projects and leads are, who owns them, who builds them and what to do first.'],
    trayproj: ['Project in 3D', 'Enter an inquiry, or send a quote from the RFQ review, and the whole tray system is built in 3D: every section, fitting, splice plate, bolt, support, cover and earthing part, each with its catalog number and our number. Tap a part to light up every one like it, tap again to open it, and change the inquiry to see the route rebuild.'],
    ctparts: ['Components in 3D', 'One cable tray component at a time: explode it, cut it open and play its assembly.'],
    trcat: ['Catalog register', 'Every product and catalog number read from the Eaton B-Line catalog, with its page and our own number. The 3D models take their numbers from here.'],
    lab: ['Products in 3D', 'Pick a product. Drag to rotate, pinch or scroll to zoom. Explode it, cut it open, or play the assembly. Tap any part to learn what it does. Explore at least one part of every product to complete this module.'],
    tray3d: ['Guided route', 'A complete Eaton B-Line ladder route on a pipe rack, every part with its catalog number. Tap any part to open it and see its pieces, then tap a piece to go deeper. Switch on the rule check to see the NEMA and NEC rules on the layout, build the route from your own width, series and finish, or send a quote here from the RFQ review to see it built.'],
    og101: ['Oil and gas 101: the value chain', 'An animated explainer in six chapters, from rock to export. The last chapter shows where each hazardous-area product sits on a facility.'],
    me: ['Middle East business', 'For suppliers of Ex products, the region means a steady pipeline of greenfield and expansion projects. Buying runs through national oil companies and their EPC contractors, and every project wants local content.'],
    map: ['Mind map', 'Click a branch to fold or unfold it. Click any topic to read about it.'],
    haz: ['Hazardous areas', 'Wherever gas, vapour or dust can mix with air, a spark or hot surface could start an explosion. Engineers classify each area by how often that mix is present, then choose equipment whose protection matches the zone, the gas group and the temperature class.'],
    eto: ['Design rules', 'Engineer-to-order means every unit is built to a project datasheet: tag numbers, operators, ratings, entries, materials and certificates. Choose a family to see its types, design rules, datasheet fields and common mistakes.'],
    tray: ['Design and sizing', 'Size a real cable tray or ladder system the way the catalogs do: load and span, width and fill, thermal expansion, short-circuit cleats and bonding. Every number comes from the Eaton B-Line catalog and Design Guide or the Legrand Swifts guide.'],
    rfq: ['RFQ review', 'Upload a client RFQ: requisition, datasheets, specifications. The AI finds every requirement and checks it against the catalogs and standards in this course first, then the web if you allow it, then general knowledge. You get the compliance item by item, the technical queries to send, deviations, documents and risks, and you can open any item on the 3D model to have it explained.'],
    learn: ['Academy memory', 'The academy learns from every question, rating, correction, RFQ and quote edit, and from every document you add. Teach it a new resource, see what it has learned, and close its knowledge gaps. Everything here becomes the teacher\'s and the RFQ review\'s first source.'],
    process: ['Workflow', 'From enquiry to site, and the checks and documents along the way.'],
    quiz: ['Quiz', 'Recalling answers fixes knowledge better than re-reading. Answers are saved in this browser.'],
    build: ['How this app is built', 'The learning methods, the stack, the CAD-to-web pipeline and the delivery plan. The source code and README explain how to add your own CAD models.'],
  } as Record<string, [string, string]>,
  // lab
  catNo: 'Catalog no.', srcCat: 'Sizes from the catalog', srcApprox: 'Shape or size estimated from a catalog drawing or photo',
  loadingModel: 'Loading model…', config: 'Configuration', material: 'Enclosure material',
  grp: 'GRP (glass-reinforced polyester)', ss: 'Stainless steel 316L',
  exploded: 'Exploded view', cutaway: 'Cutaway', assemble: 'Assemble', disassemble: 'Disassemble',
  labels: 'Labels', resetView: 'Reset view', explored: 'explored',
  partsExplored: (a: number, b: number) => `Parts explored: ${a} of ${b}`,
  stepFit: (k: number, n: number, names: string[]) => `Step ${k} of ${n}: fit ${names.map(s => s.toLowerCase()).join(', ')}`,
  stepRemove: (k: number, n: number, names: string[]) => `Step ${k} of ${n}: remove ${names.map(s => s.toLowerCase()).join(', ')}`,
  photoAlt: 'Your reference photo of this product', hidePhoto: 'Hide photo',
  // real product
  realProduct: 'Real product', realNote: "The links open Eaton's pages, where the product photos are. Check the current datasheet and certificate before you specify. This app is not affiliated with Eaton.",
  showBeside: 'Show beside 3D', remove: 'Remove', addPhoto: 'Add a product photo to compare with the 3D model',
  photoNote: "Saved in this browser only. Use photos you have the right to use, for example from a manufacturer's sales kit.",
  photoType: 'Choose an image file (JPEG, PNG or WebP).', photoSaveFail: 'Shown now, but this browser could not save it for next time.',
  // explainer
  play: 'Play', pause: 'Pause', sceneLabel: 'Animated oil and gas value chain',
  chapterOf: (i: number, n: number, seen: number) => `Chapter ${i} of ${n} · seen ${seen}`,
  // middle east
  fig1: 'of world proven oil reserves are in the Middle East', fig2: 'of world proven gas reserves (Qatar and Iran lead)',
  fig3: 'in Saudi Arabia; most other GCC grids run at 50 Hz. Check per project.',
  reservesNote: 'Reserve shares are approximate, from the Energy Institute Statistical Review of World Energy.',
  prodTitle: 'Crude production, about, million barrels a day (2024)',
  prodNote: "Rounded figures from OPEC and Energy Institute data; OPEC+ quotas move them year to year. Qatar's weight is in gas: about 77 Mtpa of LNG, expanding toward about 142 Mtpa with North Field.",
  onProject: 'How an Ex product gets onto a project',
  onProjectSteps: [
    ['Get on the approved vendor list', 'Register with each NOC (vendor prequalification, factory audit, product approval).'],
    ['Track FEED and EPC awards', "NOCs award EPC packages. The EPC's electrical team sends the requisition and datasheets."],
    ['Technical bid', "A compliance matrix, deviation list, GA drawings and Ex certificates against the client's specs."],
    ['Commercial bid and local content', 'The local content score (IKTVA, ICV) often decides close bids.'],
    ['PO, documents, FAT and delivery', 'Approval of drawings, witnessed factory tests, the data book, then site support.'],
  ] as [string, string][],
  // mind map
  mmCentre: 'Oil & gas → Ex products', mmLabel: 'Mind map',
  mmStart: 'Start at the centre: hydrocarbons create explosive atmospheres, so every electrical item in those areas must be designed so it cannot ignite them.',
  // hazards
  zonesTitle: 'Zones: how often an explosive atmosphere is present',
  zonesNote: 'Hours a year are a common rule of thumb, not a definition. Classification follows IEC 60079-10-1 (gas) and IEC 60079-10-2 (dust). Dust zones are 20, 21 and 22.',
  tTitle: 'Temperature class: the hottest surface allowed',
  tNote: "The equipment's T-class must be below the gas's auto-ignition temperature. Hydrogen sulphide (about 260 °C) needs T3 or better.",
  gasTitle: 'Gas groups', gasHead: ['Group', 'Typical gas', 'What it means'],
  gasRows: [['IIA', 'Propane, methane (surface)', 'Easiest to protect against'], ['IIB', 'Ethylene', 'Tighter flamepaths'], ['IIC', 'Hydrogen, acetylene', 'Most demanding. IIC equipment also suits IIB and IIA. Hydrogen projects need it.']],
  markTitle: 'Read an Ex marking', protTitle: 'Protection concepts',
  protHead: ['Code', 'Concept', 'How it prevents ignition', 'Zones', 'Standard', 'Typical products'],
  // eto
  types: 'Types', standards: 'Standards', dsFields: 'Datasheet fields', designReq: 'Design requirements', mistakes: 'Common mistakes',
  realExamples: 'Real product examples',
  realExamplesNote: "Eaton examples, with links to Eaton's own pages and photos. Check the current datasheet and certificate. This app is not affiliated with Eaton.",
  checksTitle: 'Design checks before you release a drawing', docsTitle: 'Documents the client expects',
  // quiz
  courseQuiz: 'Course check (16 core questions)',
  score: (r: number, a: number, n: number) => `${r} correct of ${a} answered · ${n} questions`,
  correct: 'Correct. ', notQuite: 'Not quite. ',
  // build
  whyTitle: 'Why each method works', whyHead: ['Method', 'Learning effect', 'How it is built'],
  stackTitle: 'Recommended stack', stackHead: ['Layer', 'Choice'],
  planTitle: 'Delivery plan', cadTitle: 'CAD to web pipeline', codeTitle: 'Core idea in code', copy: 'Copy', copied: 'Copied',
}

const ar: typeof en = {
  brand: 'أكاديمية Ex: النفط والغاز والمناطق الخطرة', logoName: ['أكاديمية', 'Ex'] as [string, string], logoTag: 'النفط · الغاز · المناطق الخطرة',
  langSwitch: 'English', langSwitchLabel: 'Show the app in English',
  complete: n => `اكتمل ${n}%`, progressTitle: 'تقدم الدورة',
  reset: 'إعادة ضبط التقدم', resetConfirm: 'انقر مرة أخرى للتأكيد',
  modules: 'الوحدات', loading3d: 'جارٍ تحميل المختبر ثلاثي الأبعاد…', next: 'التالي', review: 'النص العربي: ترجمة بمساعدة الآلة بانتظار المراجعة الفنية.',
  foot: 'للتعلم فقط. صمّم دائماً وفق تصنيف المناطق في المشروع ومواصفات العميل وأحدث إصدارات IEC 60079 وIEC 61439 وIEC 61537. أرقام السوق تقريبية.',
  mods: {
    oghub: ['أكاديمية النفط والغاز', 'الصناعة أولًا: كل منشأة من البئر إلى المصفاة، وما بداخلها، وأين المناطق الخطرة، وما المنتجات الكهربائية التي تحتاجها كل منطقة، وأين الأعمال.'],
    equip3d: ['ركّب المعدات', 'معدات نفط وغاز حقيقية أعيد بناؤها من صور مرجعية أجزاءً تركّبها وتفككها بترتيب بنائها. كل نموذج يذكر ما قُرئ من صورته؛ والمقاسات مقدّرة من الصورة.'],
    facx: ['المنشآت ثلاثية الأبعاد', 'ادخل اثنتي عشرة منشأة تمثيلية في القطاعات الثلاثة. انقر منشأة ثم أي وحدة أو مبنى لترى وظيفتها ومنطقتها والمعدات الكهربائية التي تحتاجها. ابدأ المحاضرة للجولة الكاملة؛ والأسئلة للتوضيح.'],
    opp: ['الفرص', 'أين توجد المنتجات الكهربائية منشأة بمنشأة: الكميات النموذجية لكل نوع في المنشآت النموذجية، وما الذي تبحث عنه عندما تواجه واحدة منها.'],
    exhub: ['منتجات Ex', 'منتجات ETO (محطات التحكم المحلية ومحطات التحكم ولوحات التوزيع والصناديق والمفاتيح) ومنتجات Ex القياسية (الإنارة وإنارة الطوارئ والمقابس وصناديق التوصيل والجلندات ونقاط النداء): ما هي، وتصميمها وعلامتها، وأين تُركّب، ومساحة عمل طلبات العروض.'],
    eaton: ['مكتبة منتجات Eaton', 'منتجات Eaton Crouse-Hinds الحقيقية من كتالوجاتك: IEC وNEC حسب النوع والعائلة، مع الصور والرسومات ومنطق أرقام القطع والتجميع ثلاثي الأبعاد.'],
    deepog: ['بعمق: النفط والغاز', 'ثمانية فصول طويلة من رأس البئر إلى المصفاة والمنصات البحرية، لكل منها مخطط من إعدادنا وجدول حقائق وما يعنيه لمورد معدات Ex.'],
    deepex: ['بعمق: الحماية من الانفجار', 'اثنا عشر فصلًا من مثلث النار إلى المناطق ومجموعات الغاز والتعليم وكل أنواع الحماية والتركيب والفحص والنظام الأمريكي الشمالي.'],
    deeptray: ['بعمق: ممارسة صواني الكابلات', 'عشرة فصول: عائلات الصواني، وفئات الحمل NEMA/CSA/IEC، وملء الكابلات، والتجهيزات والدعامات، والأحمال وطرق الاختبار، والتجهيزات والدعامات، والتأريض والفصل، والتمدد ومشابك القصر، والتشطيبات والتآكل.'],
    exprod: ['المنتجات والمحاضرة', 'اختر منتجًا لترى علامته وأين يُركّب، ثم ابدأ المحاضرة أو اسأل المعلم.'],
    rfqfam: ['طلب عرض عملي', 'ارفع طلب عرض لهذه العائلة. يقرؤه محرك الطلبات المشترك، ويضعه على منشأة، ويوصي بأرقام القطع مع الأسباب، ويبني قائمة المواد والعرض ثلاثي الأبعاد، ويحفظ الدروس في خرائطي.'],
    mapshub: ['خرائطي', 'ملخصات في خرائط ذهنية مصوّرة: الخرائط الرئيسية للأكاديمية، وخرائط من سؤالك، وملخصاتك الخاصة مع الملاحظات والتصدير والعرض.'],
    mmaster: ['الخرائط الرئيسية', 'مولّدة من كل ما تدرّسه الأكاديمية؛ وتنمو بنموها. اختر خريطة ومستوى التلخيص وافتح الفروع واحفظ نسخة لتصبح لك.'],
    mask: ['اسأل وولّد', 'اطرح سؤالًا واحصل على الإجابة خريطة ذهنية مبنية من مصادر الأكاديمية أولًا.'],
    msheets: ['ملخصاتي', 'خرائطك المحفوظة: أضف ملاحظات، وعلّم الفروع وأخفها، واجمع الخرائط لزيارة عميل، وصدّرها SVG أو PNG أو PDF ‏(A4/A3)، واعرضها، وحدّثها عند تغيّر الأكاديمية دون فقدان ملاحظاتك.'],
    aihub: ['مركز الذكاء الاصطناعي', 'ما تعرفه الأكاديمية، وكيف تتعلم، وما ينقصها، وأي الوكلاء يعمل. كل رقم هنا محسوب من التطبيق نفسه.'],
    whatsnew: ['التحديثات والجديد', 'دورة التحديث كل ثلاثة أيام لكل الأقسام بما فيها المحاضرات والخرائط الذهنية، وسجل ما تغيّر في كل تحديث.'],
    intel: ['لوحة المتابعة', 'الوكلاء وحالتهم الفعلية، ومكتبة المعرفة، وتغطية الكتالوجات، والفجوات، وسجل التنفيذ والإصدارات، وما يحتاج موافقتك.'],
    etohub: ['ETO: محطات التحكم ولوحات التوزيع والصناديق', 'كل ما يُصمَّم حسب الطلب في مكان واحد: المنتجات ثلاثية الأبعاد، وقواعد تصميمها، وسير العمل من الاستفسار إلى الموقع.'],
    trayhub: ['حوامل الكابلات', 'كل ما يخص حوامل الكابلات في مكان واحد: ابنِ مشروعًا كاملًا من الاستفسار ثلاثيًا، وتجوّل في مسار موجّه، وافتح كل مكوّن، وتصفح سجل الكتالوج، وصمّم المنظومة.'],
    mihub: ['استخبارات السوق', 'معلومات سوق محدّثة باستمرار، لا درس: أين مشاريع النفط والغاز وفرصها، ومن يملكها، ومن ينفّذها، وماذا نفعل أولًا.'],
    trayproj: ['المشروع ثلاثي الأبعاد', 'أدخل الاستفسار، أو أرسل عرض سعر من مراجعة طلبات العروض، فتُبنى منظومة الحوامل كاملة ثلاثيًا: كل مقطع وقطعة خاصة ولوح وصل ومسمار ودعامة وغطاء وجزء تأريض، ولكل منها رقم الكتالوج ورقمنا. انقر جزءًا ليضيء كل مثيل له، وانقره مجددًا لفتحه، وغيّر الاستفسار لترى المسار يُعاد بناؤه.'],
    ctparts: ['المكونات ثلاثية الأبعاد', 'مكوّن واحد في كل مرة: فكّكه واقطعه وشغّل حركة تجميعه.'],
    trcat: ['سجل الكتالوج', 'كل منتج ورقم كتالوج قُرئ من كتالوج Eaton B-Line، مع صفحته ورقمنا الخاص. النماذج ثلاثية الأبعاد تأخذ أرقامها من هنا.'],
    lab: ['المنتجات ثلاثية الأبعاد', 'اختر منتجاً. اسحب للتدوير، وقرّب بإصبعين أو بعجلة الفأرة. فكّك المنتج، أو اقطعه لترى داخله، أو شغّل حركة التجميع. المس أي جزء لتعرف وظيفته. استكشف جزءاً واحداً على الأقل من كل منتج لإكمال هذه الوحدة.'],
    tray3d: ['المسار الموجّه', 'مسار سلّم Eaton B-Line كامل على حامل أنابيب، لكل جزء رقم كتالوجه. انقر أي جزء لفتحه ورؤية مكوناته، ثم انقر مكوناً للتعمق. شغّل فحص القواعد لترى قواعد NEMA وNEC على التخطيط، أو ابنِ المسار بعرضك وسلسلتك وتشطيبك، أو أرسل عرض سعر من مراجعة طلبات العروض لتراه مبنياً.'],
    og101: ['أساسيات النفط والغاز', 'شرح متحرك في ستة فصول، من الصخر إلى التصدير. يُظهر الفصل الأخير موقع كل منتج من منتجات المناطق الخطرة في المنشأة.'],
    me: ['أعمال الشرق الأوسط', 'بالنسبة لموردي منتجات Ex، تعني المنطقة تدفقاً ثابتاً من المشاريع الجديدة ومشاريع التوسعة. يمر الشراء عبر شركات النفط الوطنية ومقاولي EPC التابعين لها، وكل مشروع يطلب محتوى محلياً.'],
    map: ['الخريطة الذهنية', 'انقر على فرع لطيّه أو فتحه. انقر على أي موضوع لتقرأ عنه.'],
    haz: ['المناطق الخطرة', 'حيثما يمكن أن يختلط الغاز أو البخار أو الغبار بالهواء، قد تُشعل شرارة أو سطح ساخن انفجاراً. يصنّف المهندسون كل منطقة حسب تكرار وجود هذا الخليط، ثم يختارون معدات تطابق حمايتها المنطقة ومجموعة الغاز وفئة الحرارة.'],
    eto: ['قواعد التصميم', 'التصميم حسب الطلب يعني أن كل وحدة تُبنى وفق صحيفة بيانات المشروع: أرقام الوسم والمشغّلات والتقنينات والمداخل والمواد والشهادات. اختر عائلة لترى أنواعها وقواعد تصميمها وحقول صحيفة بياناتها والأخطاء الشائعة.'],
    tray: ['التصميم والتحجيم', 'صمّم منظومة حوامل أو سلالم كابلات حقيقية كما تفعل الكتالوجات: الحمل والبحر، العرض والامتلاء، التمدد الحراري، مشابك القصر والربط. كل رقم من كتالوج Eaton B-Line ودليل التصميم أو دليل Legrand Swifts.'],
    rfq: ['مراجعة طلب عرض السعر', 'ارفع طلب عرض السعر من العميل: طلب الشراء وصحائف البيانات والمواصفات. يستخرج الذكاء الاصطناعي كل متطلب ويطابقه أولاً مع الكتالوجات والمواصفات في هذه الدورة، ثم الويب إذا سمحت، ثم المعرفة العامة. تحصل على المطابقة بنداً بنداً، والاستفسارات الفنية، والانحرافات، والوثائق، والمخاطر، ويمكنك فتح أي بند على النموذج ثلاثي الأبعاد ليُشرح لك.'],
    learn: ['ذاكرة الأكاديمية', 'تتعلم الأكاديمية من كل سؤال وتقييم وتصحيح وطلب عرض سعر وتعديل على عرض السعر، ومن كل مستند تضيفه. علّمها مصدراً جديداً، واطّلع على ما تعلمته، وسدّ فجوات معرفتها. كل ما هنا يصبح المصدر الأول للمعلّم ولمراجعة طلبات العروض.'],
    process: ['سير العمل', 'من الاستفسار إلى الموقع، مع الفحوصات والوثائق على طول الطريق.'],
    quiz: ['الاختبار', 'استرجاع الإجابات يرسّخ المعرفة أفضل من إعادة القراءة. تُحفظ الإجابات في هذا المتصفح.'],
    build: ['كيف بُني هذا التطبيق', 'أساليب التعلم والتقنيات ومسار CAD إلى الويب وخطة التنفيذ. الشيفرة المصدرية وملف README يشرحان كيفية إضافة نماذج CAD الخاصة بك.'],
  },
  catNo: 'رقم الكتالوج', srcCat: 'المقاسات من الكتالوج', srcApprox: 'الشكل أو المقاس تقديري من رسم أو صورة في الكتالوج',
  loadingModel: 'جارٍ تحميل النموذج…', config: 'التهيئة', material: 'مادة الغلاف',
  grp: 'GRP (بوليستر مقوّى بالألياف الزجاجية)', ss: 'فولاذ مقاوم للصدأ 316L',
  exploded: 'المنظر المُفكَّك', cutaway: 'المقطع', assemble: 'تجميع', disassemble: 'تفكيك',
  labels: 'التسميات', resetView: 'إعادة ضبط العرض', explored: 'تم الاستكشاف',
  partsExplored: (a, b) => `الأجزاء المستكشفة: ${a} من ${b}`,
  stepFit: (k, n, names) => `الخطوة ${k} من ${n}: ركّب ${names.join('، ')}`,
  stepRemove: (k, n, names) => `الخطوة ${k} من ${n}: انزع ${names.join('، ')}`,
  photoAlt: 'صورتك المرجعية لهذا المنتج', hidePhoto: 'إخفاء الصورة',
  realProduct: 'منتج حقيقي', realNote: 'الروابط تفتح صفحات إيتون حيث توجد صور المنتجات. تحقق من صحيفة البيانات والشهادة الحالية قبل التحديد. هذا التطبيق غير تابع لإيتون.',
  showBeside: 'اعرضها بجانب النموذج', remove: 'إزالة', addPhoto: 'أضف صورة للمنتج لمقارنتها بالنموذج ثلاثي الأبعاد',
  photoNote: 'تُحفظ في هذا المتصفح فقط. استخدم صوراً يحق لك استخدامها، مثل صور حقيبة المبيعات من الشركة المصنعة.',
  photoType: 'اختر ملف صورة (JPEG أو PNG أو WebP).', photoSaveFail: 'تظهر الآن، لكن المتصفح لم يستطع حفظها للمرة القادمة.',
  play: 'تشغيل', pause: 'إيقاف مؤقت', sceneLabel: 'سلسلة قيمة النفط والغاز المتحركة',
  chapterOf: (i, n, seen) => `الفصل ${i} من ${n} · شوهد ${seen}`,
  fig1: 'من احتياطيات النفط المؤكدة في العالم موجودة في الشرق الأوسط', fig2: 'من احتياطيات الغاز المؤكدة في العالم (قطر وإيران في المقدمة)',
  fig3: 'في السعودية؛ ومعظم شبكات الخليج الأخرى تعمل بتردد 50 هرتز. تحقق في كل مشروع.',
  reservesNote: 'حصص الاحتياطيات تقريبية، من المراجعة الإحصائية للطاقة العالمية الصادرة عن معهد الطاقة.',
  prodTitle: 'إنتاج الخام، تقريباً، مليون برميل يومياً (2024)',
  prodNote: 'أرقام مقرّبة من بيانات أوبك ومعهد الطاقة؛ حصص أوبك+ تغيّرها من سنة لأخرى. ثقل قطر في الغاز: نحو 77 مليون طن سنوياً من الغاز المسال، تتجه نحو 142 مليون طن مع حقل الشمال.',
  onProject: 'كيف يصل منتج Ex إلى مشروع',
  onProjectSteps: [
    ['التسجيل في قائمة الموردين المعتمدين', 'سجّل لدى كل شركة وطنية (تأهيل مسبق، تدقيق المصنع، اعتماد المنتج).'],
    ['متابعة ترسية FEED وEPC', 'تُرسي الشركات الوطنية حزم EPC، ويرسل الفريق الكهربائي لدى المقاول طلب الشراء وصحائف البيانات.'],
    ['العرض الفني', 'مصفوفة مطابقة وقائمة انحرافات ومخططات GA وشهادات Ex مقابل مواصفات العميل.'],
    ['العرض التجاري والمحتوى المحلي', 'درجة المحتوى المحلي (اكتفاء، القيمة المحلية المضافة) تحسم غالباً العروض المتقاربة.'],
    ['أمر الشراء والوثائق وFAT والتسليم', 'اعتماد المخططات، واختبارات المصنع بحضور العميل، وملف البيانات، ثم دعم الموقع.'],
  ],
  mmCentre: 'النفط والغاز ← منتجات Ex', mmLabel: 'الخريطة الذهنية',
  mmStart: 'ابدأ من المركز: الهيدروكربونات تخلق أجواء قابلة للانفجار، لذا يجب تصميم كل معدة كهربائية في تلك المناطق بحيث لا تستطيع إشعالها.',
  zonesTitle: 'المناطق: مدى تكرار وجود الجو القابل للانفجار',
  zonesNote: 'عدد الساعات في السنة قاعدة تقريبية شائعة وليس تعريفاً. التصنيف وفق IEC 60079-10-1 (الغاز) وIEC 60079-10-2 (الغبار). مناطق الغبار هي 20 و21 و22.',
  tTitle: 'فئة الحرارة: أعلى حرارة سطح مسموحة',
  tNote: 'يجب أن تكون فئة حرارة المعدة أقل من درجة الاشتعال الذاتي للغاز. كبريتيد الهيدروجين (نحو 260 °م) يحتاج T3 أو أفضل.',
  gasTitle: 'مجموعات الغاز', gasHead: ['المجموعة', 'غاز نموذجي', 'ماذا تعني'],
  gasRows: [['IIA', 'البروبان، الميثان (على السطح)', 'الأسهل في الحماية'], ['IIB', 'الإيثيلين', 'مسارات لهب أضيق'], ['IIC', 'الهيدروجين، الأسيتيلين', 'الأشد. معدات IIC تناسب أيضاً IIB وIIA. مشاريع الهيدروجين تحتاجها.']],
  markTitle: 'اقرأ علامة Ex', protTitle: 'مفاهيم الحماية',
  protHead: ['الرمز', 'المفهوم', 'كيف يمنع الاشتعال', 'المناطق', 'المواصفة', 'منتجات نموذجية'],
  types: 'الأنواع', standards: 'المواصفات القياسية', dsFields: 'حقول صحيفة البيانات', designReq: 'متطلبات التصميم', mistakes: 'الأخطاء الشائعة',
  realExamples: 'أمثلة من منتجات حقيقية',
  realExamplesNote: 'أمثلة من إيتون مع روابط لصفحاتها وصورها. تحقق من صحيفة البيانات والشهادة الحالية. هذا التطبيق غير تابع لإيتون.',
  checksTitle: 'فحوصات التصميم قبل إصدار المخطط', docsTitle: 'الوثائق التي يتوقعها العميل',
  courseQuiz: 'اختبار الدورة (16 سؤالًا أساسيًا)',
  score: (r, a, n) => `${r} صحيحة من ${a} مُجابة · ${n} أسئلة`,
  correct: 'صحيح. ', notQuite: 'ليس تماماً. ',
  whyTitle: 'لماذا ينجح كل أسلوب', whyHead: ['الأسلوب', 'الأثر التعليمي', 'كيف يُبنى'],
  stackTitle: 'التقنيات الموصى بها', stackHead: ['الطبقة', 'الاختيار'],
  planTitle: 'خطة التنفيذ', cadTitle: 'مسار CAD إلى الويب', codeTitle: 'الفكرة الأساسية في الشيفرة', copy: 'نسخ', copied: 'تم النسخ',
}

// Text inside the explainer's SVG scene, English -> Arabic.
export const SCENE_AR: [string, string][] = [
  ['Gas cap', 'غطاء الغاز'], ['Oil in porous rock', 'نفط في صخر مسامي'], ['Water', 'ماء'], ['Cap rock seals the trap', 'صخرة الغطاء تُحكم المصيدة'],
  ['Seismic survey truck', 'شاحنة المسح الزلزالي'], ['Sound waves reflect off rock layers', 'الموجات الصوتية تنعكس عن طبقات الصخر'],
  ['Drilling rig', 'جهاز الحفر'], ['Pumpjack (artificial lift)', 'مضخة العتلة (رفع صناعي)'], ['Wellhead', 'رأس البئر'],
  ['3-phase separator (oil, gas, water)', 'فاصل ثلاثي الأطوار (زيت، غاز، ماء)'], ['Scrubber', 'المنقّي'],
  ['Pipe rack, cable tray on top tier', 'حامل الأنابيب، وحامل الكابلات في الطبقة العليا'], ['Flare', 'الشعلة'], ['Substation', 'محطة فرعية'],
  ['Crude storage tanks', 'خزانات تخزين الخام'], ['Pipeline', 'خط الأنابيب'], ['Refinery columns', 'أبراج المصفاة'], ['LPG sphere', 'كرة غاز البترول المسال'],
  ['Export tanker', 'ناقلة التصدير'], ['LCS, Ex d boxes · Zone 1', 'LCS وصناديق Ex d · المنطقة 1'], ['Control stations, Ex de DBs', 'محطات التحكم ولوحات Ex de'],
  ['Cable tray', 'حوامل الكابلات'], ['LV switchgear · safe area', 'لوحات الجهد المنخفض · منطقة آمنة'], ['Zone 0 in tanks', 'المنطقة 0 داخل الخزانات'], ['Ex DBs, LCS at pumps', 'لوحات Ex وLCS عند المضخات'],
]

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: typeof en; L: typeof LessonsEn; refs: typeof RefsEn }
const C = createContext<Ctx | null>(null)
const KEY = 'exacademy.lang'

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => { try { return localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en' } catch { return 'en' } })
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = lang === 'ar' ? ar.brand : en.brand
    try { localStorage.setItem(KEY, lang) } catch { /* storage unavailable */ }
  }, [lang])
  const value: Ctx = lang === 'ar'
    ? { lang, setLang, t: ar, L: LessonsAr as unknown as typeof LessonsEn, refs: RefsAr }
    : { lang, setLang, t: en, L: LessonsEn, refs: RefsEn }
  return <C.Provider value={value}>{children}</C.Provider>
}

export function useLang() {
  const c = useContext(C)
  if (!c) throw new Error('useLang outside LangProvider')
  return c
}
