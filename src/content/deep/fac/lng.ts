import type { DeepChapter } from '../types'

// LNG plant and export terminal in depth, in the three parts of the subject template.
// Our own words from the reference shelf; typical teaching values; sizing numbers are stated assumptions.
const S: DeepChapter['src'] = ['dalvi', 'warren', 'devold']
const X: DeepChapter['src'] = [...S, 'singh', 'exbasic']
export const LNG: DeepChapter[] = [
  // ── Part 1
  {
    id: 'ln-why', track: 'og', src: S,
    t: ['Why LNG exists and where plants are built', 'لماذا يوجد الغاز المسال وأين تُبنى معامله'],
    lead: ['Cooling natural gas to about -162 °C shrinks it about 600 times, so it can cross oceans by ship to markets no pipeline reaches.', 'تبريد الغاز الطبيعي إلى نحو -162 درجة يقلص حجمه نحو 600 مرة، فيمكنه عبور المحيطات بالسفن إلى أسواق لا تصلها الأنابيب.'],
    p: [
      ['A liquefaction plant takes pipeline gas, cleans it more thoroughly than a gas plant (no CO₂, water or mercury may reach the cryogenic exchangers), removes heavier components, liquefies it in trains of refrigeration, stores it in insulated tanks and loads it into LNG carriers. A regasification terminal at the other end warms it back to gas.',
        'يأخذ معمل التسييل غاز الأنابيب وينظفه أكثر من معمل الغاز (يجب ألا يصل ثاني أكسيد الكربون أو الماء أو الزئبق إلى المبادلات المبردة)، ويزيل المكونات الأثقل، ويسيّله في قطارات تبريد، ويخزنه في خزانات معزولة ويحمّله في ناقلات الغاز المسال. وتعيد محطة إعادة التغويز في الطرف الآخر تسخينه إلى غاز.'],
      ['Where built: on the coast near large gas reserves (Gulf, Australia, Africa, the US Gulf Coast), often in industrial cities with several trains side by side. Floating LNG (FLNG) units do it offshore; floating storage and regasification units (FSRUs) serve importing countries.',
        'أين تُبنى: على الساحل قرب احتياطيات الغاز الكبيرة (الخليج وأستراليا وأفريقيا وساحل خليج الولايات المتحدة)، غالبًا في مدن صناعية بعدة قطارات متجاورة. وتقوم وحدات الغاز المسال العائمة بذلك في البحر، وتخدم وحدات التخزين وإعادة التغويز العائمة الدول المستوردة.'],
      ['History: the first commercial LNG trade started in the 1960s (Algeria to the UK and France). Train sizes grew from about 1 to over 7 million tonnes per year; propane-precooled mixed refrigerant processes became dominant, with cascade and other processes used too. Electric-driven trains and carbon capture are recent steps.',
        'التاريخ: بدأت أول تجارة غاز مسال تجارية في الستينيات (من الجزائر إلى بريطانيا وفرنسا). ونمت أحجام القطارات من نحو مليون إلى أكثر من 7 ملايين طن سنويًا، وهيمنت عمليات المبرد المختلط المبرد مسبقًا بالبروبان، مع استخدام عمليات التعاقب وغيرها. والقطارات المدارة كهربائيًا واحتجاز الكربون خطوات حديثة.'],
    ],
    facts: { h: [['Item', 'البند'], ['Typical', 'القيمة النموذجية']], rows: [
      [['Train capacity', 'سعة القطار'], ['3 to 8 million tonnes per year', '3 إلى 8 ملايين طن سنويًا']],
      [['LNG temperature', 'حرارة الغاز المسال'], ['about -162 °C at atmospheric pressure', 'نحو -162 درجة عند الضغط الجوي']],
      [['Storage tank', 'خزان التخزين'], ['140,000 to 200,000 m³, full containment', '140 ألف إلى 200 ألف م³، احتواء كامل']],
      [['Refrigerant drivers', 'محركات المبرد'], ['Gas turbines or electric motors of tens of MW', 'توربينات غازية أو محركات كهربائية بعشرات الميغاواط']],
    ] },
    ex: ['An LNG train is among the largest single electrical projects in the industry: thousands of Ex items per train, repeated for every train.', 'قطار الغاز المسال من أكبر المشاريع الكهربائية المنفردة في الصناعة: آلاف بنود Ex لكل قطار، تتكرر لكل قطار.'],
  },
  {
    id: 'ln-treat', track: 'og', src: S,
    t: ['Gas treating ahead of liquefaction', 'معالجة الغاز قبل التسييل'],
    lead: ['Anything that would freeze at -160 °C must go first: CO₂ to below about 50 ppm, water to below 1 ppm, mercury to trace levels, heavy hydrocarbons and aromatics.', 'كل ما قد يتجمد عند -160 درجة يجب أن يُزال أولًا: ثاني أكسيد الكربون إلى أقل من نحو 50 جزءًا في المليون، والماء إلى أقل من جزء واحد، والزئبق إلى مستويات أثرية، والهيدروكربونات الثقيلة والعطرية.'],
    p: [
      ['Inlet receiving and condensate stabilisation; an amine acid gas removal unit (AGRU) for CO₂ and H₂S; molecular sieve dehydration with regeneration gas heaters; mercury removal beds. A scrub column or NGL extraction removes heavy components that would freeze or upset the liquefaction.',
        'الاستلام عند المدخل وتثبيت المكثفات، ووحدة إزالة الغاز الحمضي بالأمين لثاني أكسيد الكربون وكبريتيد الهيدروجين، والتجفيف بالمناخل الجزيئية مع سخانات غاز التجديد، وأسرّة إزالة الزئبق. ويزيل عمود غسيل أو استخلاص السوائل المكونات الثقيلة التي قد تتجمد أو تخل بالتسييل.'],
      ['This front end looks like a gas plant: columns, pumps, air coolers, and many motors and instruments. Its electrical scope is similar per tonne of gas.',
        'وهذه المقدمة تشبه معمل الغاز: أعمدة ومضخات ومبردات هوائية ومحركات وأجهزة كثيرة، ونطاقها الكهربائي مشابه لكل طن غاز.'],
    ],
    ex: ['Treating units are motor-dense (amine pumps, air cooler fans): control stations and JBs dominate here.', 'وحدات المعالجة كثيفة المحركات (مضخات الأمين ومراوح المبردات الهوائية): محطات التحكم والصناديق تهيمن هنا.'],
  },
  {
    id: 'ln-liq', confirm: true, track: 'og', src: S,
    t: ['Liquefaction: refrigerant cycles and the main exchanger', 'التسييل: دورات المبرد والمبادل الرئيسي'],
    lead: ['Gas is cooled in steps by refrigerants that are themselves compressed, condensed and expanded in closed loops; the main cryogenic heat exchanger does the final cooling.', 'يُبرد الغاز على مراحل بمبردات تُضغط وتُكثف وتتمدد في حلقات مغلقة، ويقوم المبادل الحراري المبرد الرئيسي بالتبريد النهائي.'],
    p: [
      ['In a common process, a propane cycle precools gas to about -35 °C, then a mixed refrigerant (nitrogen, methane, ethane, propane) cools it to about -150 to -160 °C in a large spiral-wound heat exchanger (a tall column-like vessel). The liquid is flashed to near atmospheric pressure and pumped to storage; end-flash gas becomes fuel.',
        'في عملية شائعة تبرد دورة بروبان الغاز مسبقًا إلى نحو -35 درجة، ثم يبرده مبرد مختلط (نيتروجين وميثان وإيثان وبروبان) إلى نحو -150 إلى -160 درجة في مبادل حراري حلزوني كبير (وعاء طويل يشبه العمود). ويُخفض ضغط السائل إلى قرب الضغط الجوي ويُضخ إلى التخزين، ويصبح غاز التبخر النهائي وقودًا.'],
      ['Refrigerant compressors are the heart: huge centrifugal machines in strings, driven by industrial gas turbines or electric motors of tens of MW. They sit under shelters with lube and seal systems, large air coolers for refrigerant condensing, and refrigerant storage (propane, ethylene in some processes), which is a large flammable inventory.',
        'وضواغط المبرد هي القلب: آلات طاردة مركزية ضخمة في سلاسل، تديرها توربينات غازية صناعية أو محركات كهربائية بعشرات الميغاواط. وتقع تحت مآوٍ مع أنظمة تزييت وإحكام ومبردات هوائية كبيرة لتكثيف المبرد وتخزين المبرد (البروبان، والإيثيلين في بعض العمليات)، وهو مخزون قابل للاشتعال كبير.'],
      ['Because refrigerants include propane and sometimes ethylene, owners often specify IIB (ethylene) for the whole liquefaction area and IIB or IIC everywhere for consistency.',
        'ولأن المبردات تشمل البروبان وأحيانًا الإيثيلين، كثيرًا ما يطلب المالكون IIB (للإيثيلين) لمنطقة التسييل كلها وIIB أو IIC في كل مكان للتوحيد.'],
    ],
    ex: ['The main exchanger structure carries many instruments on many levels but few motors: instrument JBs, platform lighting and stairs lighting dominate there. Compressor strings carry dense controls and indoor lighting.', 'يحمل هيكل المبادل الرئيسي أجهزة كثيرة على مستويات كثيرة ومحركات قليلة: تهيمن هناك صناديق الأجهزة وإنارة المنصات والسلالم. وتحمل سلاسل الضواغط تحكمات كثيفة وإنارة داخلية.'],
  },
  {
    id: 'ln-tank', confirm: true, track: 'og', src: S,
    t: ['LNG storage, boil-off and loading', 'تخزين الغاز المسال والغاز المتبخر والتحميل'],
    lead: ['Full-containment tanks hold LNG at -162 °C; heat leak makes some boil off, which compressors return to fuel or reliquefaction; pumps and arms load carriers.', 'تحفظ خزانات الاحتواء الكامل الغاز المسال عند -162 درجة، ويسبب تسرب الحرارة تبخر بعضه، فتعيده الضواغط إلى الوقود أو إعادة التسييل، وتحمّل المضخات والأذرع الناقلات.'],
    p: [
      ['A full-containment tank has a 9 % nickel steel inner tank inside a prestressed concrete outer tank with a concrete roof; all connections enter through the roof, so there are no bottom penetrations to leak. In-tank submerged pumps (motor and pump in the liquid, with special cryogenic cables) lift LNG out through pump wells.',
        'لخزان الاحتواء الكامل خزان داخلي من فولاذ النيكل 9٪ داخل خزان خارجي من الخرسانة سابقة الإجهاد بسقف خرساني، وتدخل كل الوصلات من السقف فلا توجد فتحات سفلية تتسرب. وترفع المضخات المغمورة داخل الخزان (المحرك والمضخة في السائل مع كابلات مبردة خاصة) الغاز المسال عبر آبار المضخات.'],
      ['Boil-off gas (BOG) compressors take vapour from the tanks and from ship loading and send it to fuel gas or back to liquefaction. Loading lines, kept cold by recirculation, run to the jetty where cryogenic loading arms connect to the carrier; a vapour return arm sends displaced vapour back.',
        'وتأخذ ضواغط الغاز المتبخر البخار من الخزانات ومن تحميل السفن وترسله إلى غاز الوقود أو إلى التسييل مجددًا. وتمتد خطوط التحميل، المحفوظة باردة بإعادة التدوير، إلى الرصيف حيث تتصل أذرع التحميل المبردة بالناقلة، وتعيد ذراع إرجاع الأبخرة البخار المزاح.'],
      ['Tank roofs carry pump well platforms, relief valves, instruments and lighting; they are Zone 1 around the pump wells and relief vents. Cold spill protection and impounding basins collect any spill.',
        'وتحمل أسقف الخزانات منصات آبار المضخات وصمامات التخفيف والأجهزة والإنارة، وهي منطقة 1 حول آبار المضخات وفتحات التخفيف. وتجمع أحواض الحجز والحماية من الانسكاب البارد أي انسكاب.'],
    ],
    ex: ['Tank roof scope: Zone 1 platform lighting, JBs for pump and instrument cables, sockets, ESD stations at stair heads, and lighting on the long access stairs. In-tank pump cables and penetrations are specialist items supplied with the pumps.', 'نطاق سقف الخزان: إنارة منصات منطقة 1 وصناديق لكابلات المضخات والأجهزة ومقابس ومحطات إيقاف عند رؤوس السلالم وإنارة على سلالم الوصول الطويلة. وكابلات المضخات داخل الخزان واختراقاتها بنود متخصصة تُورد مع المضخات.'],
  },
  {
    id: 'ln-safe', track: 'og', src: S, confirm: true,
    t: ['Safety: cold spills, vapour clouds and fire', 'السلامة: الانسكاب البارد وسحب البخار والحريق'],
    lead: ['LNG spills boil into cold, initially heavy vapour clouds; cold liquid embrittles steel; pool fires are intense. Detection, spill control and ESD are designed around these.', 'ينسكب الغاز المسال فيغلي إلى سحب بخار باردة ثقيلة في البداية، ويُضعف السائل البارد الفولاذ، وحرائق البرك شديدة. ويُصمم الكشف والتحكم بالانسكاب والإيقاف حولها.'],
    p: [
      ['Cold vapour from a spill stays low until it warms, so vapour dispersion studies decide plant spacing and the extent of hazardous areas. Low-temperature detectors in spill channels, gas and flame detectors, high-expansion foam on impounding basins, and water curtains form the protection.',
        'يبقى البخار البارد من الانسكاب منخفضًا حتى يسخن، لذا تحدد دراسات تشتت البخار تباعد المعمل وامتداد المناطق الخطرة. وتشكل كواشف الحرارة المنخفضة في قنوات الانسكاب وكواشف الغاز واللهب والرغوة عالية التمدد على أحواض الحجز والستائر المائية الحماية.'],
      ['ESD isolates trains and tanks; large flares (wet, dry and marine flares) handle blowdown. Escape routes, refuges and emergency lighting follow the same logic as other plants, sized for large plot areas.',
        'ويعزل الإيقاف الطارئ القطارات والخزانات، وتتعامل شعلات كبيرة (رطبة وجافة وبحرية) مع التنفيس. وتتبع طرق الهروب والملاجئ وإنارة الطوارئ المنطق نفسه كما في المعامل الأخرى، مصممة لمساحات كبيرة.'],
    ],
    ex: ['Equipment near cold spill channels and on cold structures must be rated for low surface temperatures; check minimum temperature ratings for enclosures and glands there.', 'يجب أن تُصنف المعدات قرب قنوات الانسكاب البارد وعلى الهياكل الباردة لحرارة سطح منخفضة، فتحقق من تصنيفات الحرارة الدنيا للأغلفة والجلندات هناك.'],
  },
  // ── Part 2
  {
    id: 'ln-areas', track: 'og', src: S,
    t: ['Layout: trains, tanks, jetty and utilities', 'التخطيط: القطارات والخزانات والرصيف والمرافق'],
    lead: ['Trains in parallel along a main rack, refrigerant storage apart, LNG tanks between the trains and the jetty, buildings and substations upwind.', 'القطارات متوازية على طول حامل رئيسي، وتخزين المبرد منفصل، وخزانات الغاز المسال بين القطارات والرصيف، والمباني والمحطات الفرعية عكس الريح.'],
    p: [
      ['Outdoors: inlet facilities, treating units, the main exchanger structure, air cooler banks, refrigerant storage, LNG tanks, flares and the jetty. Shelters: refrigerant and BOG compressor strings. Indoors: train substations (one or more per train), the central control room, utilities buildings, workshops and warehouses.',
        'في الخارج: مرافق المدخل ووحدات المعالجة وهيكل المبادل الرئيسي ومجموعات المبردات الهوائية وتخزين المبرد وخزانات الغاز المسال والشعلات والرصيف. وتحت المآوي: سلاسل ضواغط المبرد والغاز المتبخر. وفي الداخل: المحطات الفرعية للقطارات (واحدة أو أكثر لكل قطار) وغرفة التحكم المركزية ومباني المرافق والورش والمستودعات.'],
      ['Why: spacing between trains limits escalation; tanks are near the jetty to keep cold loading lines short; substations sit next to their trains to shorten the thousands of cables, but outside the zones and often blast-resistant.',
        'لماذا: يحد التباعد بين القطارات من تصاعد الحوادث، والخزانات قرب الرصيف لتقصير خطوط التحميل الباردة، والمحطات الفرعية بجوار قطاراتها لتقصير آلاف الكابلات، لكنها خارج المناطق وغالبًا مقاومة للانفجار.'],
    ],
    ex: ['Each train has its own substation and its own set of field equipment, so the Ex scope scales almost linearly with the number of trains.', 'لكل قطار محطته الفرعية ومجموعة معداته الحقلية، لذا يتناسب نطاق Ex تقريبًا خطيًا مع عدد القطارات.'],
  },
  {
    id: 'ln-serve', track: 'og', src: S,
    t: ['How the LNG plant connects to gas fields and markets', 'كيف يرتبط معمل الغاز المسال بحقول الغاز والأسواق'],
    lead: ['Upstream it is fed by offshore or onshore gas fields through pipelines and sometimes a gas plant; downstream by LNG carriers to importing terminals.', 'من الأعلى تغذيه حقول غاز بحرية أو برية عبر الأنابيب وأحيانًا معمل غاز، ومن الأسفل ناقلات الغاز المسال إلى محطات الاستيراد.'],
    p: [
      ['By-products: condensate and LPG to export or petrochemicals, sulfur from the AGRU acid gas, helium in some plants. Power from on-site generation or the grid; water from desalination; nitrogen and air from utilities.',
        'المنتجات الثانوية: المكثفات وغاز البترول المسال إلى التصدير أو البتروكيماويات، والكبريت من غاز وحدة الإزالة الحمضي، والهيليوم في بعض المعامل. والكهرباء من التوليد في الموقع أو الشبكة، والماء من التحلية، والنيتروجين والهواء من المرافق.'],
    ],
    ex: ['LNG expansions come as new trains next to existing ones: brownfield tie-ins plus a greenfield-sized scope.', 'تأتي توسعات الغاز المسال كقطارات جديدة بجوار القائمة: ربط بمواقع قائمة مع نطاق بحجم مشروع جديد.'],
  },
  // ── Part 3
  {
    id: 'ln-zones', track: 'ex', src: X, confirm: true, fig: 'groups',
    t: ['Hazardous areas and gas groups at an LNG plant', 'المناطق الخطرة ومجموعات الغاز في معمل الغاز المسال'],
    lead: ['Methane is IIA, but propane, mixed refrigerant and ethylene push owners to IIB or IIC; zones extend with cold heavy vapour.', 'الميثان IIA، لكن البروبان والمبرد المختلط والإيثيلين تدفع المالكين إلى IIB أو IIC، وتمتد المناطق مع البخار البارد الثقيل.'],
    p: [
      ['Typical: Zone 2 over process areas, Zone 1 at compressor seals, LNG pump wells on tank roofs, loading arm connections, sample points and drains. Cold vapour from leaks may justify larger Zone 2 envelopes near grade.',
        'النموذجي: منطقة 2 فوق مناطق العملية، ومنطقة 1 عند إحكامات الضواغط وآبار مضخات الغاز المسال على أسقف الخزانات ووصلات أذرع التحميل ونقاط العينات والمصارف. وقد يبرر البخار البارد من التسربات أغلفة منطقة 2 أكبر قرب الأرض.'],
      ['Gas group: IIA for methane-rich streams; IIB for ethylene-containing refrigerant; many owners specify IIB T3/T4 or IIC T4 plant-wide. Temperature class T3 at least.',
        'مجموعة الغاز: IIA للتيارات الغنية بالميثان، وIIB للمبرد المحتوي على الإيثيلين، وكثير من المالكين يطلبون IIB T3/T4 أو IIC T4 في المعمل كله. وفئة الحرارة T3 على الأقل.'],
    ],
    ex: ['Default for an LNG enquiry without data: Zone 1, IIC T4 (or IIB T4 if specified), 316L or GRP, IP66/67, wide ambient including low temperatures near cold equipment.', 'الافتراض لطلب غاز مسال بلا بيانات: منطقة 1 وIIC T4 (أو IIB T4 إن حُدد) و316L أو بوليستر مقوى وIP66/67 ومدى حرارة واسع يشمل الحرارة المنخفضة قرب المعدات الباردة.'],
  },
  {
    id: 'ln-ex', track: 'ex', src: X,
    t: ['Ex products at an LNG plant: what, why and where', 'منتجات Ex في معمل الغاز المسال: ماذا ولماذا وأين'],
    lead: ['Treating units bring motors and stations, the cold section brings instruments and platform lighting, compressor strings bring dense controls, tanks bring roof and stair lighting.', 'وحدات المعالجة تجلب المحركات والمحطات، والقسم البارد يجلب الأجهزة وإنارة المنصات، وسلاسل الضواغط تجلب تحكمات كثيفة، والخزانات تجلب إنارة الأسقف والسلالم.'],
    p: [
      ['Control stations per motor (pumps, fans, compressor auxiliaries, BOG compressors); instrument JBs on every structure level; power JBs for heaters and lighting; lighting on every platform of the main exchanger structure, the pipe racks, the air cooler banks, compressor shelters and tank roofs; floodlights on tank areas and roads; emergency lighting on escape routes; ESD stations at unit boundaries, compressor shelter doors and tank stair heads; sockets on platforms.',
        'محطات تحكم لكل محرك (المضخات والمراوح ومساعدات الضواغط وضواغط الغاز المتبخر)، وصناديق أجهزة على كل مستوى هيكل، وصناديق قدرة للسخانات والإنارة، وإنارة على كل منصة في هيكل المبادل الرئيسي وحوامل الأنابيب ومجموعات المبردات ومآوي الضواغط وأسقف الخزانات، وكشافات على مناطق الخزانات والطرق، وإنارة طوارئ على طرق الهروب، ومحطات إيقاف عند حدود الوحدات وأبواب مآوي الضواغط ورؤوس سلالم الخزانات، ومقابس على المنصات.'],
    ],
    facts: { h: [['Item (representative train on this page)', 'البند (قطار نموذجي في هذه الصفحة)'], ['Approximate count', 'العدد التقريبي']], rows: [
      [['Local control stations', 'محطات التحكم المحلية'], ['about 70 plus about 2 other controls', 'نحو 70 ونحو تحكمين آخرين']],
      [['JBs / instrument JBs', 'الصناديق / صناديق الأجهزة'], ['about 46 / 70', 'نحو 46 / 70']],
      [['Fittings and floodlights', 'المصابيح والكشافات'], ['about 360 including substations', 'نحو 360 مع المحطات الفرعية']],
      [['Emergency fittings', 'مصابيح الطوارئ'], ['about 80', 'نحو 80']],
      [['ESD stations, sockets', 'محطات الإيقاف والمقابس'], ['about 14, 50', 'نحو 14 و50']],
      [['Cable glands', 'الجلندات'], ['about 900', 'نحو 900']],
    ] },
    ex: ['Counts from the representative model on this page; real trains are much larger (often several thousand Ex items). Count from the motor list, instrument index and lighting layouts per train.', 'الأعداد من النموذج في هذه الصفحة، والقطارات الحقيقية أكبر بكثير (غالبًا عدة آلاف من بنود Ex). احسب من قائمة المحركات وفهرس الأجهزة ومخططات الإنارة لكل قطار.'],
  },
  {
    id: 'ln-spec', track: 'ex', src: X, confirm: true,
    t: ['Specifications that decide selection at LNG plants', 'المواصفات التي تحدد الاختيار في معامل الغاز المسال'],
    lead: ['Gas group, coastal corrosion, low-temperature ratings near cold equipment, and strict project documentation.', 'مجموعة الغاز والتآكل الساحلي وتصنيفات الحرارة المنخفضة قرب المعدات الباردة والتوثيق الصارم للمشروع.'],
    p: [
      ['IIB or IIC per owner, T3 or T4; 316L or GRP for coastal sites; IP66/67; minimum ambient ratings (for example -40 or -50 °C) for items mounted near cryogenic equipment or in cold spill paths; LED fittings tested for the plant\'s ambient range.',
        'IIB أو IIC بحسب المالك وT3 أو T4، و316L أو بوليستر مقوى للمواقع الساحلية، وIP66/67، وتصنيفات حرارة دنيا (مثل -40 أو -50 درجة) للبنود المركبة قرب المعدات المبردة أو في مسارات الانسكاب البارد، ومصابيح LED مختبرة لمدى حرارة المعمل.'],
      ['LNG projects run under large EPC contracts with detailed vendor data requirements: certificates, test reports, material certificates, packing and marking. Approval on the project vendor list is often required before quoting.',
        'وتُنفذ مشاريع الغاز المسال بعقود هندسة وتوريد وإنشاء كبيرة بمتطلبات بيانات موردين مفصلة: الشهادات وتقارير الاختبار وشهادات المواد والتغليف والوسم. وكثيرًا ما يلزم الاعتماد في قائمة موردي المشروع قبل التسعير.'],
    ],
    ex: ['Get on the EPC contractor\'s vendor list early: LNG packages are bought in large lots at a defined project phase.', 'ادخل قائمة موردي مقاول الهندسة والتوريد مبكرًا: تُشترى حزم الغاز المسال بكميات كبيرة في مرحلة محددة من المشروع.'],
  },
  {
    id: 'ln-new', track: 'og', src: [...S, 'newtech'],
    t: ['New technology in LNG and the needs it creates', 'التقنيات الجديدة في الغاز المسال والاحتياجات التي تولدها'],
    lead: ['Electric drive trains, carbon capture, small-scale and floating LNG, and LNG bunkering.', 'القطارات المدارة كهربائيًا واحتجاز الكربون والغاز المسال الصغير والعائم وتزويد السفن بالغاز المسال.'],
    p: [
      ['Electric-driven liquefaction (e-LNG) replaces gas turbines with large motors and VSDs, powered from a grid or a central plant: bigger substations and more motor auxiliaries in the zones. Carbon capture on AGRU vent gas adds CO₂ compression and pipelines.',
        'يستبدل التسييل المدار كهربائيًا التوربينات الغازية بمحركات كبيرة ومحولات سرعة تُغذى من الشبكة أو محطة مركزية: محطات فرعية أكبر ومساعدات محركات أكثر في المناطق. ويضيف احتجاز الكربون من غاز تنفيس وحدة الإزالة الحمضي ضغطًا وأنابيب لثاني أكسيد الكربون.'],
      ['Small-scale LNG (truck loading, bunkering stations for ships) creates many small sites with loading bays, tanks and BOG handling, each with a compact Ex kit. FLNG and FSRUs follow offshore and marine rules.',
        'ويخلق الغاز المسال الصغير (تحميل الشاحنات ومحطات تزويد السفن) مواقع صغيرة كثيرة بخلجان تحميل وخزانات ومناولة للغاز المتبخر، لكل منها طقم Ex مدمج. وتتبع الوحدات العائمة قواعد البحر والسفن.'],
    ],
    ex: ['Small-scale LNG and bunkering sites look like product terminals with cryogenic twists: standard Ex kits plus low-temperature ratings.', 'مواقع الغاز المسال الصغيرة والتزويد تشبه محطات المنتجات مع خصوصيات التبريد العميق: أطقم Ex قياسية مع تصنيفات حرارة منخفضة.'],
  },
  {
    id: 'ln-size', track: 'ex', src: S,
    t: ['Sizing the LNG opportunity: method and worked example', 'تقدير فرصة الغاز المسال: الطريقة ومثال محسوب'],
    lead: ['Count trains and tanks; use per-train ratios from one detailed train; add jetty and utilities. Numbers are stated assumptions.', 'عُدّ القطارات والخزانات، واستخدم نسب كل قطار من قطار مفصل واحد، وأضف الرصيف والمرافق. الأرقام افتراضات مذكورة.'],
    p: [
      ['Step 1, drivers: new trains announced (final investment decisions are public), new tanks, and jetty additions. Step 2, per-train ratios: control stations ≈ LV motors (often 250 to 400 per train including air cooler fans); instrument JBs ≈ instruments ÷ 10 (often 3,000 to 5,000 instruments); lighting from platform and plot areas.',
        'الخطوة 1، المحركات: القطارات الجديدة المعلنة (قرارات الاستثمار النهائية علنية) والخزانات الجديدة وإضافات الرصيف. والخطوة 2، نسب كل قطار: محطات التحكم ≈ محركات الجهد المنخفض (غالبًا 250 إلى 400 لكل قطار مع مراوح المبردات)، وصناديق الأجهزة ≈ الأجهزة ÷ 10 (غالبًا 3000 إلى 5000 جهاز)، والإنارة من مساحات المنصات والموقع.'],
      ['Worked example with stated assumptions: one new train with 300 LV motors, 4,000 instruments and 20,000 m² of platforms and walkways. Control stations ≈ 300; power/control JBs ≈ 150; instrument JBs ≈ 400; fittings ≈ 20,000 ÷ 20 = 1,000 plus 15 % emergency ≈ 150; floodlights ≈ 100; ESD ≈ 30; sockets ≈ 120; glands ≈ 2.5 × 2,250 ≈ 5,600.',
        'مثال محسوب بافتراضات مذكورة: قطار جديد فيه 300 محرك جهد منخفض و4000 جهاز و20 ألف م² من المنصات والممرات. محطات التحكم ≈ 300، وصناديق القدرة والتحكم ≈ 150، وصناديق الأجهزة ≈ 400، والمصابيح ≈ 20000 ÷ 20 = 1000 مع 15٪ طوارئ ≈ 150، والكشافات ≈ 100، والإيقاف ≈ 30، والمقابس ≈ 120، والجلندات ≈ 2.5 × 2250 ≈ 5600.'],
      ['What changes the answer: package vendors\' on-skid scope, fieldbus or wireless instruments, and owner lux levels. Validate against the train\'s actual lists when available. No money values are given: apply your own price list to the counts.',
        'ما يغيّر النتيجة: نطاق موردي الحزم على الهياكل، وأجهزة الناقل الحقلي أو اللاسلكية، ومستويات اللوكس لدى المالك. تحقق بقوائم القطار الفعلية عند توفرها. ولا تُذكر قيم مالية: طبّق قائمة أسعارك على الأعداد.'],
    ],
    ex: ['One LNG train equals several GOSPs in Ex scope; plan supply capacity and delivery schedules around the EPC phases.', 'قطار غاز مسال واحد يعادل عدة معامل فصل في نطاق Ex، فخطط سعة التوريد وجداول التسليم حول مراحل مقاول الهندسة والتوريد.'],
  },
]
