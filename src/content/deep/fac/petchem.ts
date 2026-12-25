import type { DeepChapter } from '../types'

// Petrochemical complex in depth, in the three parts of the subject template.
// Our own words from the reference shelf; typical teaching values; sizing numbers are stated assumptions.
const S: DeepChapter['src'] = ['dalvi', 'warren', 'hp']
const X: DeepChapter['src'] = [...S, 'singh', 'exbasic']
export const PETCHEM: DeepChapter[] = [
  // ── Part 1
  {
    id: 'pc-why', confirm: true, track: 'og', src: S,
    t: ['Why petrochemical complexes exist', 'لماذا توجد مجمعات البتروكيماويات'],
    lead: ['Plastics, fibres, rubbers, detergents and solvents start as ethane, propane or naphtha. A petrochemical complex cracks them into ethylene and propylene, then polymerises or converts them into products.', 'تبدأ البلاستيكات والألياف والمطاط والمنظفات والمذيبات كإيثان أو بروبان أو نافثا. ويكسرها مجمع البتروكيماويات إلى إيثيلين وبروبيلين ثم يبلمرها أو يحولها إلى منتجات.'],
    p: [
      ['The heart is a steam cracker: feed mixed with steam is cracked in furnaces at about 800 to 850 °C for a fraction of a second, then quenched, compressed and separated in a cold section into ethylene, propylene, butadiene, aromatics and fuel gas. Downstream plants turn ethylene into polyethylene, ethylene oxide and glycols, and propylene into polypropylene and other chemicals.',
        'القلب هو فرن التكسير البخاري: يُكسر اللقيم المخلوط بالبخار في أفران عند نحو 800 إلى 850 درجة لجزء من الثانية، ثم يُبرد فجأة ويُضغط ويُفصل في قسم بارد إلى إيثيلين وبروبيلين وبيوتادين وعطريات وغاز وقود. وتحوّل المصانع اللاحقة الإيثيلين إلى بولي إيثيلين وأكسيد الإيثيلين والجلايكولات، والبروبيلين إلى بولي بروبيلين وكيماويات أخرى.'],
      ['Where found: next to gas plants (ethane feed) or refineries (naphtha feed), in large industrial cities on the coast for export. The Gulf, the US Gulf Coast and East Asia host the largest complexes.',
        'أين توجد: بجوار معامل الغاز (لقيم الإيثان) أو المصافي (لقيم النافثا)، في مدن صناعية كبيرة على الساحل للتصدير. ويستضيف الخليج وساحل خليج الولايات المتحدة وشرق آسيا أكبر المجمعات.'],
      ['History: steam cracking grew from the 1940s with the plastics boom; low-cost ethane in the Gulf from the 1980s and US shale gas from the 2010s drove huge ethane crackers. Today, crude-to-chemicals and recycling of plastics are new directions.',
        'التاريخ: نما التكسير البخاري منذ الأربعينيات مع طفرة البلاستيك، ودفع الإيثان منخفض التكلفة في الخليج منذ الثمانينيات وغاز الصخر الأمريكي منذ العقد الثاني من الألفية إلى أفران تكسير إيثان ضخمة. واليوم يمثل تحويل الخام إلى كيماويات وإعادة تدوير البلاستيك اتجاهات جديدة.'],
    ],
    ex: ['Petrochemicals combine gas zones (IIB for ethylene, IIC for hydrogen and acetylene) with dust zones in polymer handling: two certification worlds on one site.', 'تجمع البتروكيماويات بين مناطق الغاز (IIB للإيثيلين وIIC للهيدروجين والأسيتيلين) ومناطق الغبار في مناولة البوليمرات: عالمان من الشهادات في موقع واحد.'],
  },
  {
    id: 'pc-crack', confirm: true, track: 'og', src: S,
    t: ['The cracker: furnaces, compressors and the cold section', 'فرن التكسير: الأفران والضواغط والقسم البارد'],
    lead: ['Furnaces crack, the cracked-gas compressor lifts the gas, chilling and distillation at down to about -100 °C and below separate the products.', 'تكسر الأفران، ويرفع ضاغط الغاز المكسر الغاز، ويفصل التبريد والتقطير حتى نحو -100 درجة وأقل المنتجات.'],
    p: [
      ['Cracking furnaces (often 6 to 12 in a row) have radiant coils heated by hundreds of burners; induced-draft fans, decoking systems and transfer line exchangers that make high-pressure steam. The furnace area has many burners and fans but is partly a non-hazardous zone near fireboxes by nature.',
        'لأفران التكسير (غالبًا 6 إلى 12 في صف) ملفات إشعاعية تسخنها مئات الحراقات، ومراوح سحب مستحث وأنظمة إزالة فحم ومبادلات خط النقل التي تنتج بخارًا عالي الضغط. ومنطقة الأفران فيها حراقات ومراوح كثيرة، لكنها جزئيًا غير مصنفة قرب صناديق الاحتراق بطبيعتها.'],
      ['The cracked-gas compressor (five stages, tens of MW, steam-turbine or motor-driven), the propylene and ethylene refrigeration compressors, caustic wash, driers, then the cold box and fractionation train (demethaniser, deethaniser, acetylene hydrogenation, C2 and C3 splitters). Acetylene converters use hydrogen: IIC.',
        'ضاغط الغاز المكسر (خمس مراحل بعشرات الميغاواط، يديره توربين بخاري أو محرك)، وضاغطا تبريد البروبيلين والإيثيلين، والغسيل الكاوي، والمجففات، ثم الصندوق البارد وقطار التجزئة (نزع الميثان ونزع الإيثان وهدرجة الأسيتيلين وفاصلا C2 وC3). وتستخدم محولات الأسيتيلين الهيدروجين: IIC.'],
      ['The fractionation area has very tall columns (C2 and C3 splitters can exceed 80 m), each with many platforms, instruments and lighting.',
        'وفي منطقة التجزئة أعمدة طويلة جدًا (قد يتجاوز فاصلا C2 وC3 ثمانين مترًا)، لكل منها منصات وأجهزة وإنارة كثيرة.'],
    ],
    ex: ['Tall columns multiply lighting and instrument JBs per tonne of product; compressor houses concentrate Zone 1 IIB/IIC equipment.', 'تضاعف الأعمدة الطويلة الإنارة وصناديق الأجهزة لكل طن منتج، وتركز بيوت الضواغط معدات منطقة 1 من IIB/IIC.'],
  },
  {
    id: 'pc-poly', track: 'og', src: S,
    t: ['Polymer plants: reaction, finishing and powder handling', 'مصانع البوليمرات: التفاعل والتشطيب ومناولة المساحيق'],
    lead: ['Monomer becomes powder in reactors, powder becomes pellets in extruders, pellets go to silos and bagging: gas hazards at the start, dust hazards at the end.', 'يتحول المونومر إلى مسحوق في المفاعلات، والمسحوق إلى حبيبات في البثاقات، والحبيبات إلى الصوامع والتعبئة: مخاطر غاز في البداية ومخاطر غبار في النهاية.'],
    p: [
      ['Polyethylene and polypropylene are made in gas-phase, slurry or solution reactors with catalysts, hydrogen and comonomers; unreacted gas is recovered and recycled. The reaction area is a gas hazardous area, often inside buildings for climate and noise.',
        'يُصنع البولي إيثيلين والبولي بروبيلين في مفاعلات طور غازي أو معلق أو محلول مع محفزات وهيدروجين ومونومرات مساعدة، ويُسترجع الغاز غير المتفاعل ويُعاد تدويره. ومنطقة التفاعل منطقة خطرة غازية، غالبًا داخل مبانٍ للمناخ والضوضاء.'],
      ['Powder is purged of hydrocarbons, then melted and pelletised in large extruders (motors of several MW). Pellets are conveyed pneumatically to blending and storage silos, then to bagging lines, warehouses and bulk loading. Purge bins and silos may still release hydrocarbon (gas zones) and powder fines form dust clouds (dust zones 20, 21, 22).',
        'يُطهر المسحوق من الهيدروكربونات، ثم يُصهر ويُحبّب في بثاقات كبيرة (محركات بعدة ميغاواط). وتُنقل الحبيبات هوائيًا إلى صوامع الخلط والتخزين ثم إلى خطوط التعبئة والمستودعات والتحميل السائب. وقد تطلق صناديق التطهير والصوامع هيدروكربونات (مناطق غاز)، وتشكل نواعم المسحوق سحب غبار (مناطق غبار 20 و21 و22).'],
    ],
    ex: ['Polymer plants are motor-dense (conveying blowers, rotary valves, extruder auxiliaries, bagging lines) and need equipment certified for both gas and dust in silo and bagging areas.', 'مصانع البوليمرات كثيفة المحركات (منافخ النقل والصمامات الدوارة ومساعدات البثاقات وخطوط التعبئة) وتحتاج معدات معتمدة للغاز والغبار معًا في مناطق الصوامع والتعبئة.'],
  },
  {
    id: 'pc-safe', track: 'og', src: S, confirm: true,
    t: ['Safety: reactive chemicals, cold, dust and runaway reactions', 'السلامة: الكيماويات التفاعلية والبرودة والغبار والتفاعلات الجامحة'],
    lead: ['Ethylene and hydrogen ignite easily; some chemicals polymerise or decompose; cold sections embrittle steel; powders explode.', 'يشتعل الإيثيلين والهيدروجين بسهولة، وبعض الكيماويات تتبلمر أو تتحلل، والأقسام الباردة تُضعف الفولاذ، والمساحيق تنفجر.'],
    p: [
      ['Reactor safety systems (kill systems that inject inhibitor), high-integrity shutdowns, and blowdown to large flares protect against runaway. Dust explosion protection: venting panels on silos, suppression systems, inerting and strict ignition control, including electrostatic discharge.',
        'تحمي أنظمة سلامة المفاعلات (أنظمة الإخماد التي تحقن مثبطًا) والإيقافات عالية الموثوقية والتنفيس إلى شعلات كبيرة من التفاعل الجامح. وحماية انفجار الغبار: ألواح تنفيس على الصوامع وأنظمة إخماد وتخميل وتحكم صارم بالاشتعال يشمل التفريغ الكهروستاتيكي.'],
    ],
    ex: ['In dust areas, enclosure surface temperature limits are given in °C (for example T85 °C) rather than T classes, and must stay below the dust\'s layer and cloud ignition temperatures with margin. Confirm with the dust data from the plant.', 'في مناطق الغبار تُعطى حدود حرارة سطح الأغلفة بالدرجات (مثل T85 °C) بدل فئات T، ويجب أن تبقى تحت حرارة اشتعال طبقة الغبار وسحابته بهامش. أكّد ذلك ببيانات الغبار من المصنع.'],
  },
  // ── Part 2
  {
    id: 'pc-areas', track: 'og', src: S,
    t: ['Layout: cracker, derivative plants and logistics', 'التخطيط: فرن التكسير والمصانع اللاحقة واللوجستيات'],
    lead: ['The cracker at the centre, polymer and derivative plants around it, silos, warehouses and loading at the edge, utilities and substations shared.', 'فرن التكسير في المركز، ومصانع البوليمرات والمشتقات حوله، والصوامع والمستودعات والتحميل على الأطراف، والمرافق والمحطات الفرعية مشتركة.'],
    p: [
      ['Outdoors: furnaces, quench, cold section, fractionation, flares, tank farms and spheres. Indoors or in buildings: compressor houses, polymer reaction areas (in some designs), extrusion halls, bagging and warehouses, substations and control buildings.',
        'في الخارج: الأفران والتبريد السريع والقسم البارد والتجزئة والشعلات ومزارع الخزانات والكرات. وفي الداخل أو في مبانٍ: بيوت الضواغط، ومناطق تفاعل البوليمرات (في بعض التصاميم)، وصالات البثق، والتعبئة والمستودعات، والمحطات الفرعية ومباني التحكم.'],
      ['Why: indoor polymer areas protect product quality and equipment; this creates indoor gas zones that need ventilation, detection and Ex equipment. Warehouses with bagged polymer are usually safe areas but have dust housekeeping rules.',
        'لماذا: تحمي مناطق البوليمرات الداخلية جودة المنتج والمعدات، وهذا يخلق مناطق غاز داخلية تحتاج تهوية وكشفًا ومعدات Ex. والمستودعات ذات البوليمر المعبأ غالبًا مناطق آمنة لكن لها قواعد نظافة من الغبار.'],
    ],
    ex: ['Indoor polymer areas need high-bay Ex lighting, often dust-rated too, plus many control stations on conveying and bagging equipment.', 'تحتاج مناطق البوليمرات الداخلية إنارة Ex للأسقف العالية، غالبًا مصنفة للغبار أيضًا، إضافة إلى محطات تحكم كثيرة على معدات النقل والتعبئة.'],
  },
  {
    id: 'pc-serve', track: 'og', src: S,
    t: ['How the complex connects to refineries and gas plants', 'كيف يرتبط المجمع بالمصافي ومعامل الغاز'],
    lead: ['Feed in from gas plants and refineries; hydrogen, fuel gas and by-products swapped back; products out by ship, truck and rail.', 'اللقيم يدخل من معامل الغاز والمصافي، والهيدروجين وغاز الوقود والمنتجات الثانوية تُتبادل عائدة، والمنتجات تخرج بالسفن والشاحنات والقطارات.'],
    p: [
      ['Ethane comes by pipeline from gas plants; naphtha and LPG from refineries; hydrogen and fuel gas from the cracker go back to refineries or utilities. Polymer pellets are shipped in containers and bulk; liquid chemicals through terminals.',
        'يأتي الإيثان بالأنابيب من معامل الغاز، والنافثا والغاز المسال من المصافي، ويعود الهيدروجين وغاز الوقود من فرن التكسير إلى المصافي أو المرافق. وتُشحن حبيبات البوليمر في حاويات وسائبة، والكيماويات السائلة عبر المحطات.'],
    ],
    ex: ['Integration projects (new derivative plants on an existing cracker) are frequent and medium-sized: good targets for complete Ex packages.', 'مشاريع التكامل (مصانع مشتقات جديدة على فرن تكسير قائم) متكررة ومتوسطة الحجم: أهداف جيدة لحزم Ex كاملة.'],
  },
  // ── Part 3
  {
    id: 'pc-zones', track: 'ex', src: X, confirm: true, fig: 'groups',
    t: ['Gas and dust zones in petrochemicals', 'مناطق الغاز والغبار في البتروكيماويات'],
    lead: ['IIB for ethylene, IIC for hydrogen and acetylene, T2/T3 by product and hot surfaces, plus dust zones 21/22 in powder handling.', 'IIB للإيثيلين وIIC للهيدروجين والأسيتيلين وT2/T3 بحسب المنتج والأسطح الساخنة، إضافة إلى مناطق الغبار 21/22 في مناولة المساحيق.'],
    p: [
      ['Gas: ethylene is IIB with an autoignition around 440 °C (T2), but propylene and other components and hot surfaces often set T3. Hydrogen and acetylene services are IIC. Most owners specify IIC T3 or T4 for the cracker for simplicity.',
        'الغاز: الإيثيلين IIB بحرارة اشتعال ذاتي نحو 440 درجة (T2)، لكن البروبيلين والمكونات الأخرى والأسطح الساخنة كثيرًا ما تحدد T3. وخدمات الهيدروجين والأسيتيلين IIC. ويطلب معظم المالكين IIC T3 أو T4 لفرن التكسير للتبسيط.'],
      ['Dust: polymer powders and fines are combustible dusts (group IIIB, or IIIC if conductive); silo interiors Zone 20, around filling points and filters Zone 21, wider areas Zone 22. Equipment must be marked for dust (Ex tb, Ex tc) with a maximum surface temperature in °C.',
        'الغبار: مساحيق البوليمرات ونواعمها غبار قابل للاحتراق (المجموعة IIIB، أو IIIC إن كان موصلًا)، وداخل الصوامع منطقة 20، وحول نقاط التعبئة والمرشحات منطقة 21، والمساحات الأوسع منطقة 22. ويجب أن تُوسم المعدات للغبار (Ex tb وEx tc) مع حد أقصى لحرارة السطح بالدرجات.'],
    ],
    ex: ['Many items need dual marking (gas and dust), for example II 2G Ex db eb IIC T4 Gb and II 2D Ex tb IIIC T85 °C Db. Check that each quoted item carries both markings where the area needs them.', 'تحتاج بنود كثيرة وسمًا مزدوجًا (غاز وغبار)، مثل II 2G Ex db eb IIC T4 Gb وII 2D Ex tb IIIC T85 °C Db. تحقق من أن كل بند مسعّر يحمل الوسمين حيث تتطلب المنطقة ذلك.'],
  },
  {
    id: 'pc-ex', track: 'ex', src: X,
    t: ['Ex products in petrochemicals: what, why and where', 'منتجات Ex في البتروكيماويات: ماذا ولماذا وأين'],
    lead: ['Cracker: refinery-like scope in IIB/IIC; polymer plants: motor-dense indoor scope with dust ratings; logistics: high-bay lighting and conveyor controls.', 'فرن التكسير: نطاق يشبه المصفاة في IIB/IIC، ومصانع البوليمرات: نطاق داخلي كثيف المحركات بتصنيفات غبار، واللوجستيات: إنارة أسقف عالية وتحكمات نواقل.'],
    p: [
      ['Control stations for every pump, fan, blower, rotary valve and conveyor; junction boxes on structures and skids; lighting on tall columns, furnace platforms, compressor houses and indoor polymer halls; dust-rated fittings and control stations in silo and bagging areas; ESD at units and buildings; sockets and DBs per area; glands everywhere.',
        'محطات تحكم لكل مضخة ومروحة ونافخ وصمام دوار وناقل، وصناديق توصيل على الهياكل والوحدات، وإنارة على الأعمدة الطويلة ومنصات الأفران وبيوت الضواغط وصالات البوليمرات الداخلية، ومصابيح ومحطات تحكم مصنفة للغبار في مناطق الصوامع والتعبئة، وإيقاف عند الوحدات والمباني، ومقابس ولوحات لكل منطقة، وجلندات في كل مكان.'],
    ],
    facts: { h: [['Item (representative complex on this page)', 'البند (نموذج المجمع في هذه الصفحة)'], ['Approximate count', 'العدد التقريبي']], rows: [
      [['Local control stations', 'محطات التحكم المحلية'], ['about 240 plus 16 other controls', 'نحو 240 و16 تحكمًا آخر']],
      [['Junction boxes / instrument JBs', 'الصناديق / صناديق الأجهزة'], ['about 90 / 120', 'نحو 90 / 120']],
      [['Fittings', 'المصابيح'], ['about 1,100 including substations', 'نحو 1100 مع المحطات الفرعية']],
      [['ESD stations, sockets, Ex DBs', 'محطات الإيقاف والمقابس ولوحات Ex'], ['about 30, 140, 25', 'نحو 30 و140 و25']],
      [['Cable glands', 'الجلندات'], ['about 2,200', 'نحو 2200']],
    ] },
    ex: ['Counts from the representative model on this page. Real complexes are counted plant by plant from motor lists, instrument indexes and lighting layouts.', 'الأعداد من النموذج في هذه الصفحة. وتُعد المجمعات الحقيقية مصنعًا بمصنع من قوائم المحركات وفهارس الأجهزة ومخططات الإنارة.'],
  },
  {
    id: 'pc-spec', track: 'ex', src: X, confirm: true,
    t: ['Specifications that decide selection in petrochemicals', 'المواصفات التي تحدد الاختيار في البتروكيماويات'],
    lead: ['Gas group (IIB/IIC), dust group and surface temperature, indoor high-bay lighting, and chemical resistance.', 'مجموعة الغاز (IIB/IIC) ومجموعة الغبار وحرارة السطح وإنارة الأسقف العالية والمقاومة الكيميائية.'],
    p: [
      ['Gas: IIC T3/T4 common; dust: IIIB or IIIC with T85 to T135 °C depending on dust data; IP6X for dust tightness. Indoor high-bay Ex lighting with suitable optics and mounting for 10 to 20 m heights. Chemical resistance of gaskets and enclosures to solvents, caustic and monomers.',
        'الغاز: IIC T3/T4 شائعة، والغبار: IIIB أو IIIC مع T85 إلى T135 درجة بحسب بيانات الغبار، وIP6X لإحكام الغبار. وإنارة Ex داخلية للأسقف العالية ببصريات وتثبيت مناسبين لارتفاعات 10 إلى 20 م. ومقاومة الحشوات والأغلفة كيميائيًا للمذيبات والمواد الكاوية والمونومرات.'],
    ],
    ex: ['Ask for the dust properties (minimum ignition temperature of layer and cloud) before selecting dust-area equipment.', 'اطلب خصائص الغبار (الحد الأدنى لحرارة اشتعال الطبقة والسحابة) قبل اختيار معدات مناطق الغبار.'],
  },
  {
    id: 'pc-new', track: 'og', src: [...S, 'newtech'],
    t: ['New technology in petrochemicals and the needs it creates', 'التقنيات الجديدة في البتروكيماويات والاحتياجات التي تولدها'],
    lead: ['Electric cracking furnaces, crude-to-chemicals, chemical recycling and specialty chemicals add new plant types.', 'أفران التكسير الكهربائية وتحويل الخام إلى كيماويات وإعادة التدوير الكيميائي والكيماويات المتخصصة تضيف أنواع مصانع جديدة.'],
    p: [
      ['Electrically heated cracking furnaces (in pilot and demonstration) replace burners with large electrical power systems at the furnaces. Crude-to-chemicals complexes combine refinery and cracker scopes. Chemical recycling (pyrolysis of plastic waste) creates new small and medium plants with gas and dust zones.',
        'تستبدل أفران التكسير المسخنة كهربائيًا (في مرحلة تجريبية واستعراضية) الحراقات بأنظمة طاقة كهربائية كبيرة عند الأفران. وتجمع مجمعات تحويل الخام إلى كيماويات نطاقي المصفاة وفرن التكسير. وتنشئ إعادة التدوير الكيميائي (تحلل نفايات البلاستيك حراريًا) مصانع صغيرة ومتوسطة جديدة بمناطق غاز وغبار.'],
    ],
    ex: ['Specialty and recycling plants are often smaller with mixed gas and dust zones: dual-certified standard items fit them well.', 'مصانع الكيماويات المتخصصة وإعادة التدوير غالبًا أصغر بمناطق غاز وغبار مختلطة: البنود القياسية المزدوجة الشهادة تناسبها جيدًا.'],
  },
  {
    id: 'pc-size', track: 'ex', src: S,
    t: ['Sizing the petrochemical opportunity: method and worked example', 'تقدير فرصة البتروكيماويات: الطريقة ومثال محسوب'],
    lead: ['Count furnaces and columns for the cracker, motors and floor area for polymer plants, silos and lines for logistics. Numbers are stated assumptions.', 'عُدّ الأفران والأعمدة لفرن التكسير، والمحركات والمساحة لمصانع البوليمرات، والصوامع والخطوط للوجستيات. الأرقام افتراضات مذكورة.'],
    p: [
      ['Worked example with stated assumptions: a new polyethylene line with 120 LV motors, 800 instruments, 8,000 m² of indoor floors and platforms (one fitting per 15 m² indoors) and 6 silos with bagging. Control stations ≈ 120; JBs ≈ 60; instrument JBs ≈ 80; fittings ≈ 530 plus 15 % emergency ≈ 80; dust-rated share (silos and bagging) about 20 % of fittings and stations; ESD ≈ 12; sockets ≈ 40; DBs ≈ 8; glands ≈ 2.5 × 930 ≈ 2,300.',
        'مثال محسوب بافتراضات مذكورة: خط بولي إيثيلين جديد فيه 120 محرك جهد منخفض و800 جهاز و8000 م² من الأرضيات والمنصات الداخلية (مصباح لكل 15 م² في الداخل) و6 صوامع مع تعبئة. محطات التحكم ≈ 120، والصناديق ≈ 60، وصناديق الأجهزة ≈ 80، والمصابيح ≈ 530 مع 15٪ طوارئ ≈ 80، وحصة المصنفة للغبار (الصوامع والتعبئة) نحو 20٪ من المصابيح والمحطات، والإيقاف ≈ 12، والمقابس ≈ 40، واللوحات ≈ 8، والجلندات ≈ 2.5 × 930 ≈ 2300.'],
      ['What changes the answer: process technology (gas phase vs slurry), vendor scope of extruders and packages, and owner lighting standards. Validate against one built line. No money values are given: apply your own price list to the counts.',
        'ما يغيّر النتيجة: تقنية العملية (طور غازي أو معلق)، ونطاق موردي البثاقات والحزم، ومعايير الإنارة لدى المالك. تحقق بخط مبني. ولا تُذكر قيم مالية: طبّق قائمة أسعارك على الأعداد.'],
    ],
    ex: ['Separate the gas-only and dust-rated quantities in every petrochemical estimate: they come from different product ranges.', 'افصل كميات الغاز فقط والمصنفة للغبار في كل تقدير بتروكيماويات: فهي تأتي من مجموعات منتجات مختلفة.'],
  },
]
