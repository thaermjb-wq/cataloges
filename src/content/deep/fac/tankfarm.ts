import type { DeepChapter } from '../types'

// Tank farm and product terminal in depth, in the three parts of the subject template.
// Our own words from the reference shelf; typical teaching values; sizing numbers are stated assumptions.
const S: DeepChapter['src'] = ['dalvi', 'warren', 'devold']
const X: DeepChapter['src'] = [...S, 'singh', 'exbasic']
export const TANKFARM: DeepChapter[] = [
  // ── Part 1
  {
    id: 'tf-why', track: 'og', src: S, fig: 'tanks',
    t: ['Why tank farms and terminals exist', 'لماذا توجد مزارع الخزانات والمحطات'],
    lead: ['Production, pipelines, ships, refineries and customers never move at the same rate. Tanks absorb the difference; terminals hand product from one mode of transport to another.', 'الإنتاج والأنابيب والسفن والمصافي والعملاء لا تتحرك بالمعدل نفسه أبدًا. والخزانات تمتص الفرق، والمحطات تنقل المنتج من وسيلة نقل إلى أخرى.'],
    p: [
      ['Crude tank farms sit at the end of field pipelines and at export terminals, holding days of production so a late tanker does not shut in the field. Refinery tank farms hold crude feed, intermediates and finished products. Product terminals near cities receive products by pipeline or ship and load them into road tankers for petrol stations, airports and industry.',
        'تقع مزارع خزانات الخام في نهاية أنابيب الحقول وعند محطات التصدير، وتحفظ أيامًا من الإنتاج حتى لا يتسبب تأخر ناقلة في إغلاق الحقل. وتحفظ مزارع خزانات المصافي الخام المغذي والمنتجات الوسيطة والنهائية. وتستقبل محطات المنتجات قرب المدن المنتجات بالأنابيب أو السفن وتحمّلها في شاحنات لمحطات الوقود والمطارات والصناعة.'],
      ['Strategic storage holds national reserves; blending terminals mix components and additives to make finished fuels to specification. In all cases the main functions are receive, store, blend, measure and dispatch.',
        'ويحفظ التخزين الاستراتيجي الاحتياطيات الوطنية، وتخلط محطات الخلط المكونات والإضافات لصنع وقود نهائي وفق المواصفة. وفي كل الحالات الوظائف الرئيسية: الاستلام والتخزين والخلط والقياس والإرسال.'],
      ['History: early storage used wooden and riveted iron tanks and open pits, with frequent fires. Welded steel tanks, floating roofs (from the 1920s–30s) to cut vapour loss and fire risk, bunds, foam systems and later vapour recovery and automatic tank gauging shaped modern terminals.',
        'التاريخ: استخدم التخزين المبكر خزانات خشبية وحديدية مبرشمة وحفرًا مكشوفة مع حرائق متكررة. وشكّلت الخزانات الفولاذية الملحومة والأسقف العائمة (منذ العشرينيات والثلاثينيات) لتقليل فقد البخار وخطر الحريق، والحواجز وأنظمة الرغوة، ثم استرجاع الأبخرة والقياس الآلي للخزانات المحطات الحديثة.'],
    ],
    facts: { h: [['Tank type', 'نوع الخزان'], ['Used for', 'يُستخدم لـ']], rows: [
      [['External floating roof', 'سقف عائم خارجي'], ['Crude, gasoline: volatile products in large volumes', 'الخام والجازولين: منتجات متطايرة بكميات كبيرة']],
      [['Fixed cone roof', 'سقف مخروطي ثابت'], ['Diesel, fuel oil, water: low volatility', 'الديزل وزيت الوقود والماء: تطاير منخفض']],
      [['Internal floating roof', 'سقف عائم داخلي'], ['Gasoline, jet fuel where rain or contamination matter', 'الجازولين ووقود الطائرات حيث يهم المطر أو التلوث']],
      [['Spheres and bullets', 'الكرات والخزانات الأسطوانية'], ['LPG under pressure', 'الغاز المسال تحت ضغط']],
    ] },
    ex: ['Terminals are lighting-heavy and loading-heavy: large open areas to floodlight, gantries packed with controls and ESD, and many pumps and MOVs.', 'المحطات كثيفة الإنارة والتحميل: مساحات مفتوحة كبيرة تحتاج كشافات، ومنصات تحميل مزدحمة بالتحكمات والإيقاف، ومضخات وصمامات كهربائية كثيرة.'],
  },
  {
    id: 'tf-tank', track: 'og', src: S,
    t: ['Inside a storage tank: roof, seals, mixers and gauges', 'داخل خزان التخزين: السقف والإحكامات والخلاطات والمقاييس'],
    lead: ['A floating roof rides on the liquid to remove the vapour space; seals close the gap; mixers keep the product uniform; gauges tell how much is there.', 'يطفو السقف العائم على السائل ليلغي فراغ البخار، وتغلق الإحكامات الفجوة، وتحافظ الخلاطات على تجانس المنتج، وتخبر المقاييس بالكمية الموجودة.'],
    p: [
      ['A floating roof deck floats on pontoons; a rim seal (primary and secondary) closes the gap to the shell. Rainwater drains through an articulated drain in the tank. Roof legs support it when the tank is empty. Because there is little vapour under the roof, the fire and emission risk drops sharply compared with a fixed roof.',
        'يطفو سطح السقف العائم على عوامات، ويغلق إحكام الحافة (أولي وثانوي) الفجوة مع جدار الخزان. ويُصرف ماء المطر عبر مصرف مفصلي داخل الخزان، وتسنده أرجل السقف عند فراغ الخزان. ولقلة البخار تحت السقف ينخفض خطر الحريق والانبعاثات كثيرًا مقارنة بالسقف الثابت.'],
      ['Side-entry mixers (electric motors mounted on the shell near the bottom) keep crude from stratifying and sludge from settling. Automatic tank gauging (radar on top, temperature elements down the tank) reports level and volume; independent high-level alarms protect against overfill, which has caused major terminal fires.',
        'تمنع الخلاطات الجانبية (محركات كهربائية مثبتة على الجدار قرب القاع) تطبق الخام وترسب الرواسب. ويرسل القياس الآلي للخزان (رادار في الأعلى وعناصر حرارة على امتداد الخزان) المستوى والحجم، وتحمي إنذارات المستوى العالي المستقلة من الفيضان الذي تسبب في حرائق كبرى في المحطات.'],
      ['At the tank base: inlet and outlet nozzles with motor-operated valves, a water draw-off, and stairs to the roof platform. Fixed-roof tanks have pressure-vacuum vents and flame arresters on the roof.',
        'وعند قاعدة الخزان: فوهات دخول وخروج بصمامات كهربائية وسحب للماء وسلالم إلى منصة السقف. وللخزانات ذات السقف الثابت فتحات ضغط وتفريغ وموانع لهب على السقف.'],
    ],
    ex: ['Per tank: control stations for mixers and MOVs at grade, a JB at the base, instrument JB for gauging, stair and platform lighting, and floodlighting of the tank from the bund wall or masts.', 'لكل خزان: محطات تحكم للخلاطات والصمامات على الأرض، وصندوق عند القاعدة، وصندوق أجهزة للقياس، وإنارة السلالم والمنصات، وكشافات للخزان من جدار الحاجز أو الصواري.'],
  },
  {
    id: 'tf-pumps', track: 'og', src: S,
    t: ['Transfer, blending and the manifold', 'النقل والخلط والمجمع'],
    lead: ['A pump area and a valve manifold connect any tank to any receipt line, loading point or other tank; blending adds components and additives to make finished grades.', 'منطقة مضخات ومجمع صمامات يربطان أي خزان بأي خط استلام أو نقطة تحميل أو خزان آخر، ويضيف الخلط المكونات والإضافات لصنع درجات نهائية.'],
    p: [
      ['Transfer pumps move product between tanks and to loading; booster pumps feed ship loading or pipelines. The tank manifold, a field of MOVs, routes flows; it is often automated so the control room lines up routes and the system checks interlocks to avoid mixing grades.',
        'تنقل مضخات النقل المنتج بين الخزانات وإلى التحميل، وتغذي مضخات التعزيز تحميل السفن أو الأنابيب. ويوجه مجمع الخزانات، وهو حقل من الصمامات الكهربائية، التدفقات، وغالبًا يكون مؤتمتًا فتجهز غرفة التحكم المسارات ويتحقق النظام من الأقفال لتجنب خلط الدرجات.'],
      ['In-line blending meters base fuels and components in ratio; additive injection skids (small dosing pumps) add detergents, dyes or ethanol at loading. Each skid adds small motors, controls and instruments.',
        'ويقيس الخلط على الخط الوقود الأساسي والمكونات بنسب محددة، وتضيف وحدات حقن الإضافات (مضخات جرعات صغيرة) المنظفات والأصباغ أو الإيثانول عند التحميل، وكل وحدة تضيف محركات صغيرة وتحكمات وأجهزة.'],
    ],
    ex: ['Pump areas: control station per pump, MOV stations, power and instrument JBs, area lighting, ESD at the area boundary, sockets for maintenance.', 'مناطق المضخات: محطة تحكم لكل مضخة ومحطات للصمامات وصناديق قدرة وأجهزة وإنارة المنطقة وإيقاف عند حدودها ومقابس للصيانة.'],
  },
  {
    id: 'tf-load', track: 'og', src: S, confirm: true,
    t: ['Truck loading: the busiest Ex area in a terminal', 'تحميل الشاحنات: أكثر مناطق Ex ازدحامًا في المحطة'],
    lead: ['Every bay has a loading arm, a meter, a preset controller, an earthing system, overfill protection and ESD, all in Zone 1 around the coupling.', 'لكل خليج ذراع تحميل وعداد ومتحكم كمية مسبقة ونظام تأريض وحماية من الفيضان وإيقاف طارئ، وكلها في المنطقة 1 حول الوصلة.'],
    p: [
      ['Bottom loading is now standard: the driver connects dry-break couplings to the tanker\'s compartments; a vapour hose returns displaced vapour to the vapour recovery unit. Top loading through an open hatch, still used in places, creates a larger Zone 1 around the hatch.',
        'التحميل من الأسفل هو المعيار اليوم: يوصل السائق وصلات الانفصال الجاف بحجرات الصهريج، ويعيد خرطوم الأبخرة البخار المزاح إلى وحدة استرجاع الأبخرة. والتحميل من الأعلى عبر فتحة مكشوفة، الذي لا يزال مستخدمًا في أماكن، يخلق منطقة 1 أكبر حول الفتحة.'],
      ['Safety interlocks: the tanker must be earthed (an earth verification system checks the connection) and the overfill sensors connected before the preset controller allows flow. Emergency stop buttons are on every bay and at the gantry exits. Static electricity from flowing product is a key ignition source, managed by earthing, bonding and flow-rate limits.',
        'أقفال السلامة: يجب تأريض الصهريج (نظام تحقق من التأريض يفحص الوصلة) وتوصيل حساسات الفيضان قبل أن يسمح متحكم الكمية بالتدفق. وأزرار الإيقاف الطارئ على كل خليج وعند مخارج المنصة. والكهرباء الساكنة من تدفق المنتج مصدر اشتعال رئيسي، تُدار بالتأريض والربط وحدود معدل التدفق.'],
      ['Gantries are canopy structures with walkways, lighting under the canopy, the controllers and push buttons on each island, and loading pumps nearby. Truck movement also needs traffic lights and signage at each bay.',
        'والمنصات هياكل مسقوفة بممرات وإنارة تحت السقف، والمتحكمات والأزرار على كل جزيرة، ومضخات التحميل قريبة. وتحتاج حركة الشاحنات أيضًا إشارات مرور ولافتات عند كل خليج.'],
    ],
    ex: ['Per loading bay: ESD station, control stations for the bay pumps/valves, a JB or two, canopy lighting (Zone 1 under the canopy is common), sockets. Earth verification and overfill systems are often bought as packages; check your scope.', 'لكل خليج تحميل: محطة إيقاف ومحطات تحكم لمضخات وصمامات الخليج وصندوق أو اثنان وإنارة السقف (المنطقة 1 تحت السقف شائعة) ومقابس. وأنظمة التحقق من التأريض والفيضان تُشترى غالبًا كحزم، فتحقق من نطاقك.'],
  },
  {
    id: 'tf-vru', confirm: true, track: 'og', src: S,
    t: ['Vapour recovery and emissions control', 'استرجاع الأبخرة والتحكم بالانبعاثات'],
    lead: ['Vapour pushed out of tankers and tanks is collected and turned back into liquid instead of being released.', 'البخار المدفوع من الصهاريج والخزانات يُجمع ويُعاد إلى سائل بدل إطلاقه.'],
    p: [
      ['A vapour recovery unit uses activated carbon beds that adsorb hydrocarbons from the air-vapour mixture; a vacuum pump regenerates the beds and the recovered hydrocarbon is absorbed in a stream of gasoline returned to storage. Alternatives are refrigeration units and vapour combustors.',
        'تستخدم وحدة استرجاع الأبخرة أسرّة كربون منشط تمتز الهيدروكربونات من خليط الهواء والبخار، وتجدد مضخة تفريغ الأسرّة، ويُمتص الهيدروكربون المسترجع في تيار جازولين يعود إلى التخزين. والبدائل وحدات تبريد ومحارق أبخرة.'],
      ['The VRU sits near the gantry and is usually Zone 1 around its vents and pumps. It has its own vacuum pump motors, control panel and instruments.',
        'وتقع الوحدة قرب منصة التحميل وتكون غالبًا منطقة 1 حول فتحاتها ومضخاتها، ولها محركات مضخات تفريغ ولوحة تحكم وأجهزة خاصة.'],
    ],
    ex: ['VRUs are usually skid packages; the vendor supplies on-skid Ex items, while the terminal contractor supplies off-skid stations, lighting and cabling. Clarify the split.', 'وحدات استرجاع الأبخرة غالبًا حزم على هياكل؛ يورّد المورد بنود Ex على الهيكل، ويورّد مقاول المحطة المحطات والإنارة والكابلات خارج الهيكل. وضّح التقسيم.'],
  },
  {
    id: 'tf-safe', track: 'og', src: S, confirm: true,
    t: ['Fire protection and overfill prevention', 'الحماية من الحريق ومنع الفيضان'],
    lead: ['Bunds contain spills, foam and water protect tanks, and layered overfill protection stops the most common cause of major terminal accidents.', 'تحتوي الحواجز الانسكابات، وتحمي الرغوة والماء الخزانات، وتوقف الحماية المتعددة الطبقات من الفيضان أكثر أسباب حوادث المحطات الكبرى شيوعًا.'],
    p: [
      ['Bunds (dikes) hold at least the contents of the largest tank plus a margin. Rim seal fire protection (foam pourers, sometimes linear heat detection) protects floating roofs; fixed-roof tanks have foam chambers; cooling water rings protect neighbouring tanks.',
        'تحتوي الحواجز على الأقل محتوى أكبر خزان مع هامش. وتحمي أنظمة حماية حريق الحافة (صبّابات رغوة وأحيانًا كشف حرارة خطي) الأسقف العائمة، وللخزانات ذات السقف الثابت غرف رغوة، وتحمي حلقات ماء التبريد الخزانات المجاورة.'],
      ['Overfill: tank gauging alarms, independent high-high level switches that close inlet valves through a safety system, and procedures. Several major terminal explosions started with an overfilled gasoline tank forming a vapour cloud that drifted to an ignition source, which is why zones and ignition control extend over the whole tank farm.',
        'الفيضان: إنذارات قياس الخزان، ومفاتيح مستوى عالٍ جدًا مستقلة تغلق صمامات الدخول عبر نظام سلامة، والإجراءات. وبدأت عدة انفجارات كبرى في المحطات بخزان جازولين فاض فكوّن سحابة بخار انجرفت إلى مصدر اشتعال، ولهذا تمتد المناطق والتحكم بمصادر الاشتعال على مزرعة الخزانات كلها.'],
    ],
    ex: ['Lighting inside the bund, on tank stairs and at pump areas must be Ex; ESD stations are placed at bund exits and pump areas. Confirm the owner\'s fire philosophy for which equipment must stay powered.', 'يجب أن تكون الإنارة داخل الحاجز وعلى سلالم الخزانات وفي مناطق المضخات Ex، وتوضع محطات الإيقاف عند مخارج الحواجز ومناطق المضخات. أكّد فلسفة الحريق لدى المالك بشأن المعدات التي يجب أن تبقى مكهربة.'],
  },
  // ── Part 2
  {
    id: 'tf-areas', track: 'og', src: S,
    t: ['Layout: what sits where, indoors and outdoors, and why', 'التخطيط: ما الذي يقع أين، داخلًا وخارجًا، ولماذا'],
    lead: ['Tanks in bunds with fire-code spacing, pumps and manifolds between bunds, loading near the gate, buildings at the entrance and upwind.', 'الخزانات داخل حواجز بتباعد قواعد الحريق، والمضخات والمجمعات بين الحواجز، والتحميل قرب البوابة، والمباني عند المدخل وعكس الريح.'],
    p: [
      ['Outdoors: tanks, bund areas, pump slabs, manifolds, VRU and floodlight masts. Tank spacing (fractions of tank diameter) is set by fire codes. Pumps sit outside the bunds so a tank fire does not trap them.',
        'في الخارج: الخزانات ومناطق الحواجز وقواعد المضخات والمجمعات ووحدة استرجاع الأبخرة وصواري الكشافات. ويحدد تباعد الخزانات (كسور من قطر الخزان) قواعد الحريق. وتقع المضخات خارج الحواجز حتى لا يحاصرها حريق خزان.'],
      ['Under canopies: the truck loading gantry (weather protection for drivers and equipment). Indoors: the terminal substation and control room, the drivers\' building with card readers and paperwork, the laboratory, the fire pump house and foam stores; all outside the zones near the entrance so trucks and visitors do not cross the tank area.',
        'تحت المظلات: منصة تحميل الشاحنات (حماية من الطقس للسائقين والمعدات). وفي الداخل: المحطة الفرعية وغرفة التحكم، ومبنى السائقين بقارئات البطاقات والأوراق، والمختبر، وبيت مضخات الحريق ومخازن الرغوة، وكلها خارج المناطق قرب المدخل حتى لا تعبر الشاحنات والزوار منطقة الخزانات.'],
    ],
    ex: ['Lighting quantity in a terminal is driven by area: bunds, roads and loading need floodlighting at owner-specified lux, often from high masts with several floodlights each.', 'تحدد المساحة كمية الإنارة في المحطة: الحواجز والطرق والتحميل تحتاج كشافات بمستوى لوكس يحدده المالك، غالبًا من صوارٍ عالية بعدة كشافات لكل منها.'],
  },
  {
    id: 'tf-serve', track: 'og', src: S,
    t: ['How terminals connect to other facilities', 'كيف ترتبط المحطات بالمرافق الأخرى'],
    lead: ['Receipt by pipeline or ship, dispatch by pipeline, ship, truck or rail: the terminal is a node in the supply chain.', 'الاستلام بالأنابيب أو السفن، والإرسال بالأنابيب أو السفن أو الشاحنات أو القطارات: المحطة عقدة في سلسلة الإمداد.'],
    p: [
      ['Crude terminals connect GOSPs (by pipeline) to export jetties or refineries. Product terminals connect refineries (by pipeline or ship) to road distribution. Refinery tank farms connect process units to each other and to dispatch.',
        'تربط محطات الخام معامل الفصل (بالأنابيب) بأرصفة التصدير أو المصافي، وتربط محطات المنتجات المصافي (بالأنابيب أو السفن) بالتوزيع البري، وتربط مزارع خزانات المصافي وحدات العمليات ببعضها وبالإرسال.'],
    ],
    ex: ['New road and airport demand drives new product terminals; export growth drives crude storage expansions. Both are visible in public tenders.', 'يدفع الطلب الجديد على الطرق والمطارات إلى محطات منتجات جديدة، ويدفع نمو التصدير إلى توسعات تخزين الخام، وكلاهما ظاهر في المناقصات العامة.'],
  },
  // ── Part 3
  {
    id: 'tf-zones', track: 'ex', src: X, confirm: true, fig: 'zones',
    t: ['Hazardous areas in a tank farm and terminal', 'المناطق الخطرة في مزرعة الخزانات والمحطة'],
    lead: ['Zone 0 inside tanks, Zone 1 around vents, hatches and loading couplings, Zone 2 in the bund and around the gantry.', 'منطقة 0 داخل الخزانات، ومنطقة 1 حول فتحات التنفيس والفتحات ووصلات التحميل، ومنطقة 2 داخل الحاجز وحول منصة التحميل.'],
    p: [
      ['Inside a fixed-roof tank vapour space: Zone 0. Above a floating roof inside the shell and around vents and hatches: Zone 1. In the bund up to the height of the bund wall: Zone 2 (Zone 1 for very volatile products in some codes), because spilled liquid evaporates there.',
        'داخل فراغ البخار في خزان بسقف ثابت: منطقة 0. وفوق السقف العائم داخل الجدار وحول فتحات التنفيس والفتحات: منطقة 1. وداخل الحاجز حتى ارتفاع جداره: منطقة 2 (ومنطقة 1 للمنتجات شديدة التطاير في بعض الأكواد)، لأن السائل المنسكب يتبخر هناك.'],
      ['Loading: Zone 1 around the coupling or open hatch for a radius of about 1.5 m and Zone 2 beyond across the island. Gasoline and crude vapours are IIA, T3; ethanol and some additives are IIB; jet fuel and diesel have high flash points, but are often classified like gasoline when they share equipment.',
        'التحميل: منطقة 1 حول الوصلة أو الفتحة المكشوفة بنصف قطر نحو 1.5 م ومنطقة 2 بعدها على الجزيرة. وأبخرة الجازولين والخام IIA وT3، والإيثانول وبعض الإضافات IIB، ووقود الطائرات والديزل لهما نقطة وميض عالية، لكنهما يُصنفان غالبًا كالجازولين عند مشاركة المعدات.'],
      ['These are typical; the terminal\'s classification drawings, made to IEC 60079-10-1, API RP 505 or the energy institute code used locally, decide.',
        'هذه نتائج نموذجية، ومخططات تصنيف المحطة المعدة وفق IEC 60079-10-1 أو API RP 505 أو الكود المحلي المستخدم هي الحاكمة.'],
    ],
    ex: ['Terminal default without data: Zone 1, IIB T4 at gantries and pump areas, Zone 2 for bund and road lighting. Ask whether ethanol blending is planned: it can change the group.', 'الافتراض في المحطة بلا بيانات: منطقة 1 وIIB T4 عند منصات التحميل ومناطق المضخات، ومنطقة 2 لإنارة الحواجز والطرق. واسأل إن كان خلط الإيثانول مخططًا: فقد يغير المجموعة.'],
  },
  {
    id: 'tf-ex', track: 'ex', src: X,
    t: ['Ex products at the terminal: what, why and where', 'منتجات Ex في المحطة: ماذا ولماذا وأين'],
    lead: ['Floodlights on masts and bund walls, control stations at every pump, mixer and MOV, loading bay controls and ESD, junction boxes at tank bases and pump slabs.', 'كشافات على الصواري وجدران الحواجز، ومحطات تحكم عند كل مضخة وخلاط وصمام، وتحكمات وإيقاف عند خلجان التحميل، وصناديق توصيل عند قواعد الخزانات وقواعد المضخات.'],
    p: [
      ['Lighting: high masts or bund-wall floodlights to light tanks and roads; stair and roof platform fittings on each tank; canopy fittings on the gantry; emergency fittings at bund exits and gantry escape routes. Why: night operations and safe escape.',
        'الإنارة: صوارٍ عالية أو كشافات على جدران الحواجز لإضاءة الخزانات والطرق، ومصابيح السلالم ومنصات الأسقف على كل خزان، ومصابيح سقف منصة التحميل، ومصابيح طوارئ عند مخارج الحواجز وطرق هروب المنصة. والسبب: العمل الليلي والهروب الآمن.'],
      ['Control stations: each tank mixer and pump; MOV local stations; loading bay controls. ESD stations: at every bay, gantry exits, pump areas and bund exits. JBs: at tank bases (mixers, MOVs, gauging), pump slabs and the gantry. Lighting DBs per area; sockets at pump areas and gantry.',
        'محطات التحكم: لكل خلاط ومضخة خزان، ومحطات محلية للصمامات، وتحكمات خلجان التحميل. ومحطات الإيقاف: عند كل خليج ومخارج المنصة ومناطق المضخات ومخارج الحواجز. والصناديق: عند قواعد الخزانات (الخلاطات والصمامات والقياس) وقواعد المضخات والمنصة. ولوحات إنارة لكل منطقة ومقابس عند المضخات والمنصة.'],
    ],
    facts: { h: [['Item (representative 8-tank terminal on this page)', 'البند (محطة نموذجية بـ8 خزانات في هذه الصفحة)'], ['Approximate count', 'العدد التقريبي']], rows: [
      [['Local control stations', 'محطات التحكم المحلية'], ['about 65 plus 15 other controls', 'نحو 65 ونحو 15 تحكمًا آخر']],
      [['ESD stations', 'محطات الإيقاف'], ['about 12', 'نحو 12']],
      [['Junction boxes / instrument JBs', 'صناديق التوصيل / صناديق الأجهزة'], ['about 40 / 35', 'نحو 40 / 35']],
      [['Fittings and floodlights', 'المصابيح والكشافات'], ['about 160 fittings and 36 floodlights in the zones', 'نحو 160 مصباحًا و36 كشافًا في المناطق']],
      [['Cable glands', 'الجلندات'], ['about 650', 'نحو 650']],
    ] },
    ex: ['Counts from the representative model on this page. Real terminals are counted from the tank list, pump list, loading bay count and lighting layout.', 'الأعداد من النموذج في هذه الصفحة. وتُعد المحطات الحقيقية من قائمة الخزانات والمضخات وعدد خلجان التحميل ومخطط الإنارة.'],
  },
  {
    id: 'tf-spec', track: 'ex', src: X, confirm: true,
    t: ['Specifications that decide selection at terminals', 'المواصفات التي تحدد الاختيار في المحطات'],
    lead: ['Floodlight optics and mounting height, emergency duration, robustness against vehicles, and corrosion near the sea.', 'بصريات الكشافات وارتفاع التركيب، ومدة الطوارئ، والمتانة ضد المركبات، والتآكل قرب البحر.'],
    p: [
      ['Floodlights: lumen output and beam angle chosen for mast height and target lux; glare control for drivers; Zone 1 or 2 rating depending on mast location. Canopy fittings: impact resistance and IP66 against washdown.',
        'الكشافات: شدة الإضاءة وزاوية الحزمة تُختار لارتفاع الصاري ومستوى اللوكس المطلوب، مع التحكم بالوهج للسائقين، وتصنيف منطقة 1 أو 2 بحسب موقع الصاري. ومصابيح السقف: مقاومة الصدم وIP66 ضد الغسيل.'],
      ['Control stations and ESD on loading islands: robust housings, guarded buttons, clear labelling, often stainless or GRP. Coastal terminals need marine-grade materials. Group and T class as per classification, with IIB where ethanol is handled.',
        'ومحطات التحكم والإيقاف على جزر التحميل: أغلفة متينة وأزرار محمية وترقيم واضح، غالبًا من الفولاذ المقاوم أو البوليستر المقوى. والمحطات الساحلية تحتاج مواد بدرجة بحرية. والمجموعة وفئة الحرارة وفق التصنيف، مع IIB حيث يُتداول الإيثانول.'],
    ],
    ex: ['Ask for the lighting design basis (lux levels per area, mast heights): it decides floodlight type and quantity more than anything else.', 'اطلب أساس تصميم الإنارة (مستويات اللوكس لكل منطقة وارتفاعات الصواري): فهو يحدد نوع الكشافات وكميتها أكثر من أي شيء آخر.'],
  },
  {
    id: 'tf-new', confirm: true, track: 'og', src: [...S, 'newtech'],
    t: ['New technology at terminals and the needs it creates', 'التقنيات الجديدة في المحطات والاحتياجات التي تولدها'],
    lead: ['Automation of loading, biofuel blending, stricter vapour rules and LED retrofits.', 'أتمتة التحميل وخلط الوقود الحيوي وقواعد أبخرة أشد وتحديث الإنارة إلى LED.'],
    p: [
      ['Automated terminals with card access, automatic preset and MOV line-up add instruments and remote-operated valves (more control stations and JBs). Biofuel and ethanol blending adds tanks, injection skids and IIB requirements. Tighter emissions rules add VRUs and internal floating roofs.',
        'تضيف المحطات المؤتمتة بالدخول بالبطاقات والكمية المسبقة الآلية وتجهيز الصمامات آليًا أجهزة وصمامات تُشغل عن بعد (محطات تحكم وصناديق أكثر). ويضيف خلط الوقود الحيوي والإيثانول خزانات ووحدات حقن ومتطلبات IIB. وتضيف قواعد الانبعاثات الأشد وحدات استرجاع أبخرة وأسقفًا عائمة داخلية.'],
      ['LED floodlighting retrofit is one of the clearest replacement opportunities: a terminal with hundreds of old high-pressure sodium or metal halide floodlights saves energy and maintenance by changing all of them.',
        'وتحديث الكشافات إلى LED من أوضح فرص الاستبدال: محطة فيها مئات الكشافات القديمة بالصوديوم عالي الضغط أو الهاليد المعدني توفر الطاقة والصيانة بتغييرها كلها.'],
    ],
    ex: ['Energy savings make LED retrofits easy to justify: count old fittings, their wattage and running hours, and show the saving to the customer in their own numbers.', 'توفير الطاقة يجعل تحديث LED سهل التبرير: عُدّ المصابيح القديمة وقدرتها وساعات تشغيلها، واعرض التوفير على العميل بأرقامه.'],
  },
  {
    id: 'tf-size', track: 'ex', src: S,
    t: ['Sizing the terminal opportunity: method and worked example', 'تقدير فرصة المحطات: الطريقة ومثال محسوب'],
    lead: ['Count tanks, pumps, bays and area; apply per-item kits; add retrofit. Numbers are stated assumptions.', 'عُدّ الخزانات والمضخات والخلجان والمساحة، وطبّق أطقم البنود، وأضف التحديث. الأرقام افتراضات مذكورة.'],
    p: [
      ['Step 1, drivers: new terminals or expansions (tank count, bay count) from published projects; retrofit from the installed base.',
        'الخطوة 1، المحركات: محطات جديدة أو توسعات (عدد الخزانات والخلجان) من المشاريع المنشورة، والتحديث من القاعدة المركبة.'],
      ['Step 2, kits: per tank 1 to 3 mixers + 2 MOVs → 3 to 5 control stations, 2 JBs, 1 instrument JB, 8 fittings; per pump 1 station; per loading bay 1 ESD + 1 to 2 controls + 2 JBs + 3 canopy fittings; floodlights from area: plot area × target lux ÷ (lumens per floodlight × utilisation), or roughly one floodlight per 500 to 1,000 m² of bund and road.',
        'الخطوة 2، الأطقم: لكل خزان من 1 إلى 3 خلاطات وصمامان ← من 3 إلى 5 محطات تحكم وصندوقان وصندوق أجهزة و8 مصابيح، ولكل مضخة محطة، ولكل خليج تحميل إيقاف واحد ومن 1 إلى 2 تحكم وصندوقان و3 مصابيح سقف، والكشافات من المساحة: المساحة × اللوكس المطلوب ÷ (لومن الكشاف × معامل الاستفادة)، أو تقريبًا كشاف لكل 500 إلى 1000 م² من الحواجز والطرق.'],
      ['Worked example with stated assumptions: a new product terminal with 10 tanks, 12 pumps, 8 loading bays and 60,000 m² of bunds and roads → control stations ≈ 10 × 4 + 12 + 8 × 1.5 = 64; ESD ≈ 8 + 6 = 14; JBs ≈ 20 + 16 + 6 = 42; instrument JBs ≈ 10 + 6 = 16; fittings ≈ 80 + 24 = 104; floodlights ≈ 60,000 ÷ 750 = 80; glands ≈ 2.5 × 320 ≈ 800.',
        'مثال محسوب بافتراضات مذكورة: محطة منتجات جديدة بعشرة خزانات و12 مضخة و8 خلجان تحميل و60 ألف م² من الحواجز والطرق ← محطات التحكم ≈ 10 × 4 + 12 + 8 × 1.5 = 64، والإيقاف ≈ 8 + 6 = 14، والصناديق ≈ 20 + 16 + 6 = 42، وصناديق الأجهزة ≈ 10 + 6 = 16، والمصابيح ≈ 80 + 24 = 104، والكشافات ≈ 60000 ÷ 750 = 80، والجلندات ≈ 2.5 × 320 ≈ 800.'],
      ['Retrofit: a terminal with 300 old floodlights converted over 3 years → 100 a year. Check every ratio against one real terminal\'s bill of materials. No money values are given: apply your own price list to the counts.',
        'والتحديث: محطة فيها 300 كشاف قديم تُحوّل خلال 3 سنوات ← 100 سنويًا. تحقق من كل نسبة بقائمة مواد محطة حقيقية. ولا تُذكر قيم مالية: طبّق قائمة أسعارك على الأعداد.'],
    ],
    ex: ['Terminals are good showcases for complete packages: floodlighting design plus control stations plus ESD, quoted from one lighting calculation and one equipment list.', 'المحطات فرص جيدة لعرض حزم كاملة: تصميم الكشافات مع محطات التحكم والإيقاف، مسعّرة من حساب إنارة واحد وقائمة معدات واحدة.'],
  },
]
