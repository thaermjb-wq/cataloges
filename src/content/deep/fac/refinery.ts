import type { DeepChapter } from '../types'

// Refinery in depth, in the three parts of the subject template.
// Our own words from the reference shelf; typical teaching values; sizing numbers are stated assumptions.
const S: DeepChapter['src'] = ['dalvi', 'warren', 'hp']
const X: DeepChapter['src'] = [...S, 'singh', 'exbasic']
export const REFINERY: DeepChapter[] = [
  // ── Part 1
  {
    id: 'rf-why', confirm: true, track: 'og', src: S, fig: 'refinery',
    t: ['Why refineries exist and how they evolved', 'لماذا توجد المصافي وكيف تطورت'],
    lead: ['Crude oil is a mixture of thousands of hydrocarbons that nobody can use as it is. A refinery separates it, converts heavy parts into light ones, and cleans the products to fuel and petrochemical specifications.', 'النفط الخام خليط من آلاف الهيدروكربونات لا يمكن لأحد استخدامه كما هو. والمصفاة تفصله وتحوّل الأجزاء الثقيلة إلى خفيفة وتنظف المنتجات وفق مواصفات الوقود والبتروكيماويات.'],
    p: [
      ['Three families of process: separation (distillation splits crude by boiling range), conversion (cracking breaks large molecules, reforming rearranges them, alkylation and isomerisation build better gasoline molecules), and treating (hydrotreating removes sulfur and nitrogen). Blending then mixes components into finished gasoline, jet fuel, diesel and fuel oil.',
        'ثلاث عائلات من العمليات: الفصل (يقسم التقطير الخام بحسب مدى الغليان)، والتحويل (يكسر التكسير الجزيئات الكبيرة، ويعيد التهذيب ترتيبها، ويبني الألكلة والأيزمرة جزيئات جازولين أفضل)، والمعالجة (تزيل المعالجة الهيدروجينية الكبريت والنيتروجين). ثم يمزج الخلط المكونات في جازولين ووقود طائرات وديزل وزيت وقود نهائية.'],
      ['Where found: near markets (cities, ports) or near crude sources and export terminals, often in large industrial zones integrated with petrochemical plants. Capacity ranges from small 20,000 bbl/d plants to complexes above 600,000 bbl/d.',
        'أين توجد: قرب الأسواق (المدن والموانئ) أو قرب مصادر الخام ومحطات التصدير، غالبًا في مناطق صناعية كبيرة متكاملة مع مصانع البتروكيماويات. وتتراوح السعة من مصافٍ صغيرة بـ20 ألف برميل يوميًا إلى مجمعات تتجاوز 600 ألف برميل يوميًا.'],
      ['History: 19th-century refineries distilled kerosene for lamps in batch stills. Thermal cracking (1910s), catalytic cracking (1930s–40s), catalytic reforming (1950s), hydrocracking (1960s) and ever stricter sulfur limits since the 1990s turned refineries into complex conversion plants with many hydrogen-consuming units, which is why hydrogen service and IIC equipment are now common.',
        'التاريخ: قطّرت مصافي القرن التاسع عشر الكيروسين للمصابيح في أوعية تقطير على دفعات. وحوّلت التكسير الحراري (العقد الثاني من القرن العشرين) والتكسير الحفزي (الثلاثينيات والأربعينيات) والتهذيب الحفزي (الخمسينيات) والتكسير الهيدروجيني (الستينيات) وحدود الكبريت المتشددة منذ التسعينيات المصافي إلى معامل تحويل معقدة بوحدات كثيرة تستهلك الهيدروجين، ولهذا أصبحت خدمة الهيدروجين ومعدات IIC شائعة.'],
    ],
    facts: { h: [['Unit', 'الوحدة'], ['Job', 'المهمة']], rows: [
      [['CDU / VDU', 'التقطير الجوي / الفراغي'], ['Split crude by boiling range', 'فصل الخام بحسب مدى الغليان']],
      [['Hydrotreaters', 'المعالجات الهيدروجينية'], ['Remove sulfur with hydrogen', 'إزالة الكبريت بالهيدروجين']],
      [['FCC / hydrocracker', 'التكسير الحفزي / الهيدروجيني'], ['Crack heavy oil to gasoline, diesel, jet', 'تكسير الزيت الثقيل إلى جازولين وديزل ووقود طائرات']],
      [['Reformer', 'المهذب'], ['Raise gasoline octane, make hydrogen', 'رفع أوكتان الجازولين وإنتاج الهيدروجين']],
      [['Hydrogen plant, sulfur complex', 'وحدة الهيدروجين ومجمع الكبريت'], ['Supply hydrogen, recover sulfur', 'توريد الهيدروجين واستخلاص الكبريت']],
    ] },
    ex: ['A refinery is the largest Ex buyer in the industry: thousands of motors, tens of thousands of light points, and IIC zones wherever hydrogen flows. Turnarounds every four to six years renew large parts of it.', 'المصفاة أكبر مشترٍ لمعدات Ex في الصناعة: آلاف المحركات وعشرات آلاف نقاط الإنارة ومناطق IIC حيثما يتدفق الهيدروجين. وتجدد الصيانات الشاملة كل 4 إلى 6 سنوات أجزاء كبيرة منها.'],
  },
  {
    id: 'rf-cdu', confirm: true, track: 'og', src: S,
    t: ['Crude and vacuum distillation: the front of the refinery', 'التقطير الجوي والفراغي: مقدمة المصفاة'],
    lead: ['Desalted crude is heated in a furnace and split in a tall column; the heavy bottom is split again under vacuum.', 'يُسخن الخام منزوع الملح في فرن ويُقسم في عمود طويل، ثم يُقسم القاع الثقيل مرة أخرى تحت التفريغ.'],
    p: [
      ['Crude is preheated in exchanger trains against hot products, desalted, then heated to about 350 to 370 °C in a fired heater. In the atmospheric column, vapour rises through trays; products are drawn off by boiling range: gas and naphtha at the top, kerosene, diesel and gas oil from the sides, atmospheric residue at the bottom. Side strippers, pumparounds and an overhead condenser control the cuts.',
        'يُسخن الخام مسبقًا في قطارات مبادلات مع المنتجات الساخنة، ويُنزع ملحه، ثم يُسخن إلى نحو 350 إلى 370 درجة في فرن. وفي العمود الجوي يرتفع البخار عبر الصواني، وتُسحب المنتجات بحسب مدى الغليان: الغاز والنافثا في الأعلى، والكيروسين والديزل وزيت الغاز من الجوانب، والمتبقي الجوي في القاع. وتتحكم مجردات جانبية ودورات ضخ ومكثف علوي بالقطع.'],
      ['The residue goes to a vacuum heater and vacuum column, where low pressure lets heavy fractions boil without cracking: vacuum gas oil feeds the FCC or hydrocracker, vacuum residue goes to a coker, asphalt or fuel oil.',
        'ويذهب المتبقي إلى فرن فراغي وعمود فراغي، حيث يسمح الضغط المنخفض للأجزاء الثقيلة بالغليان دون تكسير: يغذي زيت الغاز الفراغي وحدة التكسير الحفزي أو الهيدروجيني، ويذهب المتبقي الفراغي إلى وحدة الفحم أو الأسفلت أو زيت الوقود.'],
      ['The CDU is the most pump-dense unit: crude charge pumps, product pumps, pumparound pumps, reflux pumps, each with a spare. Air coolers and exchangers fill the structures around the columns.',
        'ووحدة التقطير الجوي أكثر الوحدات كثافة في المضخات: مضخات شحن الخام والمنتجات ودورات الضخ والارتجاع، ولكل منها مضخة احتياطية. وتملأ المبردات الهوائية والمبادلات الهياكل حول الأعمدة.'],
    ],
    ex: ['CDU/VDU in the representative model carry about 70 motors and local stations, 250 fittings and 30 instrument JBs; a real large CDU can be larger. IIA T3 is typical here, but owners often standardise on IIC.', 'تحمل وحدتا التقطير في النموذج نحو 70 محركًا ومحطة محلية و250 مصباحًا و30 صندوق أجهزة، وقد تكون وحدة تقطير كبيرة حقيقية أكبر. وIIA T3 نموذجية هنا، لكن المالكين كثيرًا ما يوحّدون على IIC.'],
  },
  {
    id: 'rf-conv', confirm: true, track: 'og', src: S,
    t: ['Conversion: FCC, hydrocracker, reformer, coker', 'التحويل: التكسير الحفزي والهيدروجيني والتهذيب والفحم'],
    lead: ['These units turn low-value heavy oil into gasoline, diesel and jet fuel, and they define a refinery\'s complexity and profitability.', 'تحوّل هذه الوحدات الزيت الثقيل منخفض القيمة إلى جازولين وديزل ووقود طائرات، وتحدد تعقيد المصفاة وربحيتها.'],
    p: [
      ['FCC: hot powdered catalyst meets gas oil in a riser and cracks it in seconds; the catalyst is separated in cyclones and regenerated by burning off coke in a large regenerator. A main air blower (often several MW), a wet gas compressor and a gas plant to separate LPG and gasoline make it one of the most equipment-dense units. Light olefins (propylene) make parts of the unit IIB.',
        'التكسير الحفزي المميع: يلتقي محفز مسحوق ساخن بزيت الغاز في أنبوب صاعد فيكسره في ثوانٍ، ويُفصل المحفز في أعاصير ويُجدد بحرق الفحم عنه في مجدد كبير. ويجعله نافخ الهواء الرئيسي (غالبًا عدة ميغاواط) وضاغط الغاز الرطب ووحدة غاز لفصل الغاز المسال والجازولين من أكثر الوحدات كثافة في المعدات. وتجعل الأوليفينات الخفيفة (البروبيلين) أجزاء من الوحدة IIB.'],
      ['Hydrocracker: heavy oil and hydrogen react over catalyst at high pressure (often 100 to 180 bar) and about 400 °C, producing diesel and jet with very low sulfur. Recycle gas compressors and high-pressure pumps are large and critical; hydrogen leaks make the whole unit IIC.',
        'التكسير الهيدروجيني: يتفاعل الزيت الثقيل والهيدروجين فوق محفز عند ضغط عالٍ (غالبًا 100 إلى 180 بار) ونحو 400 درجة، فينتج ديزلًا ووقود طائرات بكبريت منخفض جدًا. وضواغط غاز إعادة التدوير والمضخات عالية الضغط كبيرة وحاسمة، وتسربات الهيدروجين تجعل الوحدة كلها IIC.'],
      ['Catalytic reformer (CCR): naphtha over platinum catalyst becomes high-octane reformate and releases hydrogen used by the hydrotreaters. Delayed coker: vacuum residue is cracked in large drums, leaving solid coke cut out with water jets; the coke handling area adds dust and heavy equipment.',
        'المهذب الحفزي: تتحول النافثا فوق محفز البلاتين إلى مُهذَّب عالي الأوكتان وتطلق هيدروجينًا تستخدمه المعالجات الهيدروجينية. ووحدة الفحم المؤجل: يُكسر المتبقي الفراغي في أسطوانات كبيرة، فيبقى فحم صلب يُقطع بنفاثات ماء، وتضيف منطقة مناولة الفحم غبارًا ومعدات ثقيلة.'],
    ],
    ex: ['Hydrogen units (hydrocracker, hydrotreaters, reformer, hydrogen plant) are IIC: every control station, junction box, fitting and gland there must be IIC-rated. This is the biggest specification driver in a refinery.', 'وحدات الهيدروجين (التكسير الهيدروجيني والمعالجات والمهذب ووحدة الهيدروجين) من فئة IIC: يجب أن تكون كل محطة تحكم وصندوق توصيل ومصباح وجلند فيها مصنفة IIC. وهذا أكبر محرك للمواصفات في المصفاة.'],
  },
  {
    id: 'rf-treat', confirm: true, track: 'og', src: S,
    t: ['Treating, hydrogen and sulfur: the clean-fuel chain', 'المعالجة والهيدروجين والكبريت: سلسلة الوقود النظيف'],
    lead: ['Hydrotreaters take sulfur out of fuels as H₂S using hydrogen; amine units capture the H₂S; sulfur recovery turns it into sulfur; the hydrogen plant supplies the hydrogen.', 'تزيل المعالجات الهيدروجينية الكبريت من الوقود على شكل كبريتيد الهيدروجين باستخدام الهيدروجين، وتلتقطه وحدات الأمين، ويحوله استخلاص الكبريت إلى كبريت، وتورد وحدة الهيدروجين الهيدروجين.'],
    p: [
      ['Each hydrotreater (naphtha, kerosene, diesel) has a feed heater, a reactor, separators, a recycle compressor and a stripper. Steam methane reforming makes hydrogen from natural gas in a large furnace with hundreds of catalyst tubes, followed by shift reactors and pressure swing adsorption.',
        'لكل معالج هيدروجيني (نافثا وكيروسين وديزل) فرن تغذية ومفاعل وفواصل وضاغط إعادة تدوير ومجرد. وينتج التهذيب البخاري للميثان الهيدروجين من الغاز الطبيعي في فرن كبير بمئات أنابيب المحفز، تليه مفاعلات تحويل وامتزاز بتأرجح الضغط.'],
      ['The sulfur complex (amine regeneration, sour water stripping, sulfur recovery and tail gas treating) handles toxic H₂S and molten sulfur, as described for gas plants: Zone 1 around pits and seals, IIB, toxic gas detection and corrosion-resistant materials.',
        'ويتعامل مجمع الكبريت (تجديد الأمين ونزع الماء الحامض واستخلاص الكبريت ومعالجة الغاز المتبقي) مع كبريتيد الهيدروجين السام والكبريت المنصهر كما في معامل الغاز: منطقة 1 حول الحفر والإحكامات وIIB وكشف غاز سام ومواد مقاومة للتآكل.'],
    ],
    ex: ['The hydrogen plant and hydrotreaters are IIC; the sulfur complex is IIB with corrosion and toxic constraints. Quote them as separate areas with separate specifications.', 'وحدة الهيدروجين والمعالجات IIC، ومجمع الكبريت IIB مع قيود التآكل والسمية. سعّرها كمناطق منفصلة بمواصفات منفصلة.'],
  },
  {
    id: 'rf-off', track: 'og', src: S,
    t: ['Offsites and utilities: tanks, blending, steam, power, flare', 'المرافق الخارجية والخدمات: الخزانات والخلط والبخار والكهرباء والشعلة'],
    lead: ['Half of a refinery\'s plot is offsites: tank farms, blending, loading, cooling towers, boilers, power, water treatment and the flare network.', 'نصف مساحة المصفاة مرافق خارجية: مزارع الخزانات والخلط والتحميل وأبراج التبريد والغلايات والكهرباء ومعالجة المياه وشبكة الشعلة.'],
    p: [
      ['Tank farms hold crude, intermediates and products; blending systems prepare finished grades; loading by truck, rail, pipeline and ship dispatches them. These look like a terminal (see the tank farm page) at larger scale.',
        'تحفظ مزارع الخزانات الخام والمنتجات الوسيطة والنهائية، وتجهز أنظمة الخلط الدرجات النهائية، ويرسلها التحميل بالشاحنات والقطارات والأنابيب والسفن. وتشبه هذه محطة (انظر صفحة مزرعة الخزانات) بحجم أكبر.'],
      ['Utilities: boilers and steam network, cooling towers with large fan and pump motors, water treatment, nitrogen and air, a power plant or grid intake with substations across the site. Flare network: headers collect relief from every unit to knock-out drums and several flares (often hydrocarbon, sour and acid gas flares).',
        'الخدمات: الغلايات وشبكة البخار، وأبراج التبريد بمحركات مراوح ومضخات كبيرة، ومعالجة المياه، والنيتروجين والهواء، ومحطة كهرباء أو مدخل شبكة مع محطات فرعية في أنحاء الموقع. وشبكة الشعلة: تجمع الرؤوس تخفيف كل وحدة إلى أوعية الفصل وعدة شعلات (غالبًا هيدروكربونية وحامضة ولغاز حمضي).'],
    ],
    ex: ['Cooling towers are often safe areas (water service), but check: towers serving hydrocarbon exchangers can receive leaks and may be classified.', 'أبراج التبريد غالبًا مناطق آمنة (خدمة ماء)، لكن تحقق: الأبراج التي تخدم مبادلات هيدروكربونية قد تستقبل تسربات وقد تُصنف.'],
  },
  {
    id: 'rf-safe', track: 'og', src: S, confirm: true,
    t: ['Safety in a refinery: fire, toxic gas and turnarounds', 'السلامة في المصفاة: الحريق والغاز السام والصيانات الشاملة'],
    lead: ['Large inventories, hot oil above autoignition, hydrogen at high pressure and H₂S make refinery safety layered and strict.', 'المخزونات الكبيرة والزيت الساخن فوق حرارة الاشتعال الذاتي والهيدروجين عالي الضغط وكبريتيد الهيدروجين تجعل سلامة المصفاة متعددة الطبقات وصارمة.'],
    p: [
      ['Hot oil leaks above autoignition temperature can ignite without a spark, which is why fire protection (fireproofing, deluge, monitors) matters as much as ignition source control. Hydrogen leaks ignite very easily and burn with an almost invisible flame; flame detectors are tuned for it.',
        'قد تشتعل تسربات الزيت الساخن فوق حرارة الاشتعال الذاتي دون شرارة، لذلك تهم الحماية من الحريق (العزل المقاوم للحريق والإغراق والمدافع) بقدر أهمية التحكم بمصادر الاشتعال. وتشتعل تسربات الهيدروجين بسهولة شديدة وتحترق بلهب شبه مرئي، وتُضبط كواشف اللهب لذلك.'],
      ['Turnarounds: every few years a unit is shut down for weeks for inspection and catalyst change; thousands of contractors work inside the zones with temporary lighting, power distribution and welding sets, all of which must be Ex or controlled by permits and gas testing.',
        'الصيانات الشاملة: كل بضع سنوات تُوقف الوحدة لأسابيع للفحص وتغيير المحفز، ويعمل آلاف المقاولين داخل المناطق بإنارة مؤقتة وتوزيع كهرباء وماكينات لحام، ويجب أن تكون كلها Ex أو تُدار بتصاريح واختبار غاز.'],
    ],
    ex: ['Turnarounds create demand for portable Ex lighting, Ex temporary distribution boards and sockets, plus replacement of damaged or non-compliant fixed equipment found in inspection. Confirm the site\'s temporary equipment rules.', 'تولد الصيانات الشاملة طلبًا على إنارة Ex محمولة ولوحات توزيع مؤقتة ومقابس Ex، إضافة إلى استبدال المعدات الثابتة التالفة أو غير المطابقة المكتشفة في الفحص. أكّد قواعد الموقع للمعدات المؤقتة.'],
  },
  // ── Part 2
  {
    id: 'rf-areas', confirm: true, track: 'og', src: S,
    t: ['Plot plan: process blocks, offsites, buildings', 'مخطط الموقع: كتل العمليات والمرافق الخارجية والمباني'],
    lead: ['Process units in blocks along main racks, tank farms and loading at the edges, buildings upwind and outside the zones, flares far away.', 'وحدات العمليات في كتل على طول الحوامل الرئيسية، ومزارع الخزانات والتحميل على الأطراف، والمباني عكس الريح وخارج المناطق، والشعلات بعيدة.'],
    p: [
      ['Outdoors: every process unit (open steel structures around columns, reactors, heaters and exchangers), pipe racks with air coolers on top, tank farms, loading, flares, cooling towers. Open structures keep most process areas Zone 2.',
        'في الخارج: كل وحدة عمليات (هياكل فولاذية مفتوحة حول الأعمدة والمفاعلات والأفران والمبادلات)، وحوامل الأنابيب مع المبردات الهوائية فوقها، ومزارع الخزانات والتحميل والشعلات وأبراج التبريد. والهياكل المفتوحة تُبقي معظم مناطق العمليات منطقة 2.'],
      ['Shelters and buildings in the zones: compressor houses (some IIC), analyser houses (pressurised, with gas detection and Ex equipment for purge failure). Safe-area buildings: unit substations next to each block, satellite rack rooms, the central control building (blast-resistant), workshops, laboratories, warehouses, fire station.',
        'المآوي والمباني داخل المناطق: بيوت الضواغط (بعضها IIC) وبيوت المحللات (مضغوطة مع كشف غاز ومعدات Ex لحالة فشل الضغط). ومباني المنطقة الآمنة: المحطات الفرعية للوحدات بجوار كل كتلة، وغرف الأجهزة الفرعية، ومبنى التحكم المركزي (مقاوم للانفجار)، والورش والمختبرات والمستودعات ومحطة الإطفاء.'],
      ['Why: blocks separated by roads limit fire spread and allow access; substations close to units shorten cables; control buildings far from units and blast-resistant protect people.',
        'لماذا: تحد الكتل المفصولة بطرق من انتشار الحريق وتسمح بالوصول، وتقصّر المحطات الفرعية القريبة من الوحدات الكابلات، ويحمي ابتعاد مباني التحكم عن الوحدات ومقاومتها للانفجار الأشخاص.'],
    ],
    ex: ['Read the refinery unit by unit: each unit has its own gas group, its own lighting layout and its own substation feeding it.', 'اقرأ المصفاة وحدة بوحدة: لكل وحدة مجموعة غازها ومخطط إنارتها ومحطتها الفرعية التي تغذيها.'],
  },
  {
    id: 'rf-serve', track: 'og', src: S,
    t: ['How the refinery connects to other facilities', 'كيف ترتبط المصفاة بالمرافق الأخرى'],
    lead: ['Crude in by pipeline or ship; fuels out to terminals and airports; feedstocks out to petrochemicals; hydrogen, steam and power shared within industrial complexes.', 'الخام يدخل بالأنابيب أو السفن، والوقود يخرج إلى المحطات والمطارات، والمواد الأولية تخرج إلى البتروكيماويات، والهيدروجين والبخار والكهرباء مشتركة داخل المجمعات الصناعية.'],
    p: [
      ['Integrated refinery-petrochemical complexes send naphtha, LPG and propylene to crackers and polymer plants and receive back by-products and hydrogen. Product pipelines feed distribution terminals; marine terminals load exports.',
        'ترسل مجمعات المصافي والبتروكيماويات المتكاملة النافثا والغاز المسال والبروبيلين إلى أفران التكسير ومصانع البوليمرات وتستقبل المنتجات الثانوية والهيدروجين. وتغذي أنابيب المنتجات محطات التوزيع، وتحمّل المحطات البحرية الصادرات.'],
    ],
    ex: ['Refinery upgrades (clean fuels, residue conversion, integration with petrochemicals) are announced as large capital projects; each adds new units with full Ex scope.', 'تُعلن تحديثات المصافي (الوقود النظيف وتحويل المتبقي والتكامل مع البتروكيماويات) كمشاريع رأسمالية كبيرة، وكل منها يضيف وحدات جديدة بنطاق Ex كامل.'],
  },
  // ── Part 3
  {
    id: 'rf-zones', track: 'ex', src: X, confirm: true, fig: 'groups',
    t: ['Hazardous areas and gas groups by unit', 'المناطق الخطرة ومجموعات الغاز بحسب الوحدة'],
    lead: ['Zone 2 overall, Zone 1 at seals, drains, sample points and compressor houses; IIA for crude and fuels, IIB around olefins and H₂S, IIC wherever hydrogen flows.', 'منطقة 2 عمومًا، ومنطقة 1 عند الإحكامات والمصارف ونقاط العينات وبيوت الضواغط، وIIA للخام والوقود، وIIB حول الأوليفينات وكبريتيد الهيدروجين، وIIC حيثما يتدفق الهيدروجين.'],
    p: [
      ['Gas group by unit: CDU/VDU and blending IIA; FCC gas plant and alkylation IIB (propylene, butylenes); sulfur complex IIB (H₂S); hydrotreaters, hydrocracker, reformer, hydrogen plant and the hydrogen network IIC. Owners often specify IIC across the whole refinery to avoid mistakes when equipment is moved or reused.',
        'مجموعة الغاز بحسب الوحدة: التقطير والخلط IIA، ووحدة غاز التكسير الحفزي والألكلة IIB (البروبيلين والبيوتيلينات)، ومجمع الكبريت IIB (كبريتيد الهيدروجين)، والمعالجات الهيدروجينية والتكسير الهيدروجيني والمهذب ووحدة الهيدروجين وشبكته IIC. وكثيرًا ما يطلب المالكون IIC في المصفاة كلها لتجنب الأخطاء عند نقل المعدات أو إعادة استخدامها.'],
      ['Temperature class: T3 is typical; some products (for example certain heavy fuels with low autoignition temperature) or hot surfaces need checking. Heater areas: the burner front is an ignition source by nature, so the zone stops at a set distance and equipment near heaters is chosen carefully.',
        'فئة الحرارة: T3 نموذجية، وبعض المنتجات (مثل بعض الوقود الثقيل بحرارة اشتعال ذاتي منخفضة) أو الأسطح الساخنة تحتاج تحققًا. ومناطق الأفران: واجهة الحراقات مصدر اشتعال بطبيعتها، لذا تتوقف المنطقة عند مسافة محددة وتُختار المعدات قرب الأفران بعناية.'],
      ['The refinery\'s area classification drawings per unit decide; this explanation gives the logic.',
        'ومخططات تصنيف المناطق لكل وحدة في المصفاة هي الحاكمة، وهذا الشرح يعطي المنطق.'],
    ],
    ex: ['IIC changes products: some Ex d enclosure sizes are not available in IIC, glands and stopping plugs must be IIC-rated, and certificates must show IIC. Check every line of a refinery bill of materials for the group.', 'تغيّر IIC المنتجات: بعض أحجام أغلفة Ex d غير متاحة في IIC، ويجب أن تكون الجلندات والسدادات مصنفة IIC، ويجب أن تظهر IIC في الشهادات. تحقق من المجموعة في كل سطر من قائمة مواد المصفاة.'],
  },
  {
    id: 'rf-ex', track: 'ex', src: X,
    t: ['Ex products in a refinery: what, why and where', 'منتجات Ex في المصفاة: ماذا ولماذا وأين'],
    lead: ['The same families as a GOSP, multiplied: control stations at thousands of motors, junction boxes on every structure, lighting on every platform, ESD at every unit, distribution boards per unit, and huge gland quantities.', 'العائلات نفسها كما في معمل الفصل مضاعفة: محطات تحكم عند آلاف المحركات، وصناديق توصيل على كل هيكل، وإنارة على كل منصة، وإيقاف عند كل وحدة، ولوحات توزيع لكل وحدة، وكميات جلندات ضخمة.'],
    p: [
      ['Control stations: one per motor; air cooler fans may need two; MOVs often have local stations too. Junction boxes: instrument JBs on each structure level and at grade; power JBs for heaters, lighting and small power. Lighting: structure platforms, ladders, pipe racks, heater platforms, pump rows, compressor houses; floodlights on tank farms and roads; emergency lighting on escape routes.',
        'محطات التحكم: واحدة لكل محرك، وقد تحتاج مراوح المبردات اثنتين، وكثيرًا ما يكون للصمامات الكهربائية محطات محلية أيضًا. وصناديق التوصيل: صناديق أجهزة على كل مستوى هيكل وعلى الأرض، وصناديق قدرة للسخانات والإنارة والقدرة الصغيرة. والإنارة: منصات الهياكل والسلالم وحوامل الأنابيب ومنصات الأفران وصفوف المضخات وبيوت الضواغط، وكشافات على مزارع الخزانات والطرق، وإنارة طوارئ على طرق الهروب.'],
      ['ESD stations at unit boundaries and compressor house doors; lighting and small power DBs in each unit; sockets at pump rows, platforms and compressor houses; glands at both ends of every field cable inside the zones.',
        'ومحطات الإيقاف عند حدود الوحدات وأبواب بيوت الضواغط، ولوحات الإنارة والقدرة الصغيرة في كل وحدة، ومقابس عند صفوف المضخات والمنصات وبيوت الضواغط، وجلندات على طرفي كل كابل حقلي داخل المناطق.'],
    ],
    facts: { h: [['Item (representative refinery on this page)', 'البند (نموذج المصفاة في هذه الصفحة)'], ['Approximate count', 'العدد التقريبي']], rows: [
      [['Local control stations', 'محطات التحكم المحلية'], ['about 650 plus about 40 other controls', 'نحو 650 ونحو 40 تحكمًا آخر']],
      [['Junction boxes / instrument JBs', 'الصناديق / صناديق الأجهزة'], ['about 220 / 290', 'نحو 220 / 290']],
      [['Fittings / floodlights', 'المصابيح / الكشافات'], ['about 2,000 / 70', 'نحو 2000 / 70']],
      [['Emergency fittings', 'مصابيح الطوارئ'], ['about 330', 'نحو 330']],
      [['ESD stations, sockets, Ex DBs', 'محطات الإيقاف والمقابس ولوحات Ex'], ['about 70, 190, 65', 'نحو 70 و190 و65']],
      [['Cable glands', 'الجلندات'], ['about 4,900', 'نحو 4900']],
    ] },
    ex: ['Counts from the representative model on this page; a real large refinery has several times more. Count from each unit\'s motor list, instrument index and lighting layout.', 'الأعداد من النموذج في هذه الصفحة، والمصفاة الكبيرة الحقيقية فيها أضعاف ذلك. احسب من قائمة محركات كل وحدة وفهرس أجهزتها ومخطط إنارتها.'],
  },
  {
    id: 'rf-spec', track: 'ex', src: X, confirm: true,
    t: ['Specifications that decide selection in a refinery', 'المواصفات التي تحدد الاختيار في المصفاة'],
    lead: ['IIC in hydrogen units, corrosion near sulfur and sour water, heat near heaters, and owner standards built over decades.', 'IIC في وحدات الهيدروجين، والتآكل قرب الكبريت والماء الحامض، والحرارة قرب الأفران، ومعايير مالكين بُنيت عبر عقود.'],
    p: [
      ['Group: IIC (or IIB+H₂) for hydrogen units; T class T3/T4. Materials: GRP or 316L near sour water, sulfur and coastal air; aluminium allowed in many inland refineries for lighting. Heat: equipment on heater platforms or near hot lines needs higher ambient ratings or shields.',
        'المجموعة: IIC (أو IIB+H₂) لوحدات الهيدروجين، وفئة الحرارة T3/T4. والمواد: بوليستر مقوى أو 316L قرب الماء الحامض والكبريت والهواء الساحلي، ويُسمح بالألومنيوم في كثير من المصافي الداخلية للإنارة. والحرارة: المعدات على منصات الأفران أو قرب الخطوط الساخنة تحتاج تصنيفات حرارة محيطة أعلى أو دروعًا.'],
      ['Owner standards: long-established refineries have their own standard equipment lists, labelling, colour codes and approved brands, and replacements must match for spares and maintenance. Ask for the site standard before proposing alternatives.',
        'معايير المالك: للمصافي القديمة قوائم معدات قياسية خاصة وترقيم وأكواد ألوان وعلامات تجارية معتمدة، ويجب أن تطابقها الاستبدالات لقطع الغيار والصيانة. اطلب معيار الموقع قبل اقتراح بدائل.'],
    ],
    ex: ['In brownfield refinery work, "like-for-like" replacement is common; know the installed brands and series to propose equivalents with the same mounting and entries.', 'في أعمال المصافي القائمة يشيع الاستبدال "المثيل بالمثيل"، فاعرف العلامات والسلاسل المركبة لتقترح بدائل بالتثبيت والمداخل نفسها.'],
  },
  {
    id: 'rf-new', confirm: true, track: 'og', src: [...S, 'newtech'],
    t: ['New technology in refining and the needs it creates', 'التقنيات الجديدة في التكرير والاحتياجات التي تولدها'],
    lead: ['Renewable fuels, more hydrogen, carbon capture, crude-to-chemicals and digital maintenance.', 'الوقود المتجدد ومزيد من الهيدروجين واحتجاز الكربون وتحويل الخام إلى كيماويات والصيانة الرقمية.'],
    p: [
      ['Renewable diesel and sustainable aviation fuel units (co-processing or dedicated hydrotreaters) are hydrogen-intensive: new IIC areas. Green or blue hydrogen supply (electrolysers or reformers with capture) adds hydrogen plants and pipelines.',
        'وحدات الديزل المتجدد ووقود الطيران المستدام (المعالجة المشتركة أو المعالجات المخصصة) كثيفة الهيدروجين: مناطق IIC جديدة. وتوريد الهيدروجين الأخضر أو الأزرق (المحللات الكهربائية أو المهذبات مع الاحتجاز) يضيف وحدات هيدروجين وأنابيب.'],
      ['Crude-to-chemicals complexes push refineries towards petrochemical products; carbon capture on heaters, FCC and hydrogen plants adds capture and compression units; digital maintenance adds wireless sensors and cameras in Ex housings. LED retrofit of tens of thousands of fittings is under way in many refineries.',
        'وتدفع مجمعات تحويل الخام إلى كيماويات المصافي نحو المنتجات البتروكيماوية، ويضيف احتجاز الكربون من الأفران والتكسير الحفزي ووحدات الهيدروجين وحدات احتجاز وضغط، وتضيف الصيانة الرقمية حساسات لاسلكية وكاميرات في أغلفة Ex. ويجري تحديث عشرات آلاف المصابيح إلى LED في كثير من المصافي.'],
    ],
    ex: ['Hydrogen growth in refineries means more IIC demand every year; IIC-certified ranges are a strategic product line.', 'نمو الهيدروجين في المصافي يعني طلبًا أكبر على IIC كل عام، والمجموعات المعتمدة IIC خط منتجات استراتيجي.'],
  },
  {
    id: 'rf-size', confirm: true, track: 'ex', src: S,
    t: ['Sizing the refinery opportunity: method and worked example', 'تقدير فرصة المصفاة: الطريقة ومثال محسوب'],
    lead: ['Three streams: new units, turnaround replacement and LED retrofit. Each has its own logic; numbers below are stated assumptions.', 'ثلاثة مسارات: الوحدات الجديدة واستبدال الصيانات الشاملة وتحديث LED. لكل منها منطقه، والأرقام أدناه افتراضات مذكورة.'],
    p: [
      ['New unit: use the same ratios as a gas plant (stations ≈ motors, JBs ≈ motors ÷ 2, instrument JBs ≈ instruments ÷ 10, fittings ≈ platform area ÷ 20 m², emergency ≈ 15 %, glands ≈ 2.5 per item). Example with stated assumptions: a new diesel hydrotreater with 45 LV motors, 600 instruments and 5,000 m² of platforms → about 45 stations, 23 JBs, 60 instrument JBs, 250 fittings, 38 emergency, 8 ESD, 12 sockets, 4 DBs, and about 1,100 glands, all IIC.',
        'الوحدة الجديدة: استخدم نسب معمل الغاز نفسها (المحطات ≈ المحركات، والصناديق ≈ المحركات ÷ 2، وصناديق الأجهزة ≈ الأجهزة ÷ 10، والمصابيح ≈ مساحة المنصات ÷ 20 م²، والطوارئ ≈ 15٪، والجلندات ≈ 2.5 لكل بند). ومثال بافتراضات مذكورة: معالج ديزل هيدروجيني جديد فيه 45 محرك جهد منخفض و600 جهاز و5000 م² من المنصات ← نحو 45 محطة و23 صندوقًا و60 صندوق أجهزة و250 مصباحًا و38 طوارئ و8 إيقاف و12 مقبسًا و4 لوحات ونحو 1100 جلند، كلها IIC.'],
      ['Turnaround replacement: if a refinery holds about 20,000 Ex items and inspections replace about 3 % per turnaround cycle of units (a few units each year), that is about 600 items a year, mostly glands, fittings and JB parts.',
        'استبدال الصيانات الشاملة: إذا كانت المصفاة تضم نحو 20 ألف بند Ex وتستبدل الفحوص نحو 3٪ في كل دورة صيانة للوحدات (بضع وحدات سنويًا)، فذلك نحو 600 بند سنويًا، معظمها جلندات ومصابيح وقطع صناديق.'],
      ['LED retrofit: 12,000 conventional fittings converted over six years → about 2,000 fittings a year. What changes the answer: owner programmes, budget cycles, and package vendors\' scope in new units. Validate against one unit\'s actual bill of materials. No money values are given: apply your own price list to the counts.',
        'وتحديث LED: 12 ألف مصباح تقليدي تُحوّل خلال ست سنوات ← نحو 2000 مصباح سنويًا. وما يغيّر النتيجة: برامج المالك ودورات الميزانية ونطاق موردي الحزم في الوحدات الجديدة. تحقق بقائمة مواد وحدة فعلية. ولا تُذكر قيم مالية: طبّق قائمة أسعارك على الأعداد.'],
    ],
    ex: ['For refineries, the steady business is replacement and retrofit; the big spikes are new units. Track both: inspection campaigns and capital project announcements.', 'في المصافي العمل الثابت هو الاستبدال والتحديث، والقفزات الكبيرة هي الوحدات الجديدة. تابع الاثنين: حملات الفحص وإعلانات المشاريع الرأسمالية.'],
  },
]
