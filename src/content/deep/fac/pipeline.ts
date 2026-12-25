import type { DeepChapter } from '../types'

// Pipelines and stations in depth, in the three parts of the subject template.
// Our own words from the reference shelf; typical teaching values; sizing numbers are stated assumptions.
const S: DeepChapter['src'] = ['dalvi', 'warren', 'devold']
const X: DeepChapter['src'] = [...S, 'singh', 'exbasic']
export const PIPELINE: DeepChapter[] = [
  // ── Part 1
  {
    id: 'pl-why', track: 'og', src: S,
    t: ['Why pipelines exist and how a pipeline system is built', 'لماذا توجد الأنابيب وكيف يُبنى نظام الأنابيب'],
    lead: ['Pipelines are the cheapest, safest way to move large volumes of oil and gas over land. The pipe is mostly buried and passive; the stations along it do the work.', 'الأنابيب أرخص الطرق وأكثرها أمانًا لنقل كميات كبيرة من النفط والغاز برًا. والأنبوب مدفون وخامل غالبًا، والمحطات على طوله هي التي تعمل.'],
    p: [
      ['Types: gathering lines (field to plant), trunk or transmission lines (plant to terminal, refinery or city, hundreds of kilometres, large diameter, high pressure), and distribution lines (to end users). Crude, refined products, gas, NGL and water each have their own lines, though product lines carry several fuels in batches.',
        'الأنواع: خطوط التجميع (من الحقل إلى المعمل)، والخطوط الرئيسية أو خطوط النقل (من المعمل إلى المحطة أو المصفاة أو المدينة، مئات الكيلومترات بقطر كبير وضغط عالٍ)، وخطوط التوزيع (إلى المستخدمين). وللخام والمنتجات المكررة والغاز والسوائل والماء خطوطها، وإن كانت خطوط المنتجات تنقل عدة أنواع وقود على دفعات.'],
      ['Stations along the line: pump stations (liquids) or compressor stations (gas) every 50 to 200 km to make up the pressure lost to friction; block valve stations every 10 to 30 km to isolate sections in a leak; pig launchers and receivers for cleaning and inspection; metering stations at custody transfer points; pressure-reducing stations where gas enters lower-pressure networks.',
        'المحطات على الخط: محطات ضخ (للسوائل) أو ضغط (للغاز) كل 50 إلى 200 كم لتعويض الضغط المفقود بالاحتكاك، ومحطات صمامات عزل كل 10 إلى 30 كم لعزل المقاطع عند التسرب، ومطلقات ومستقبلات كاشطات للتنظيف والفحص، ومحطات قياس عند نقاط نقل الملكية، ومحطات خفض ضغط حيث يدخل الغاز شبكات أقل ضغطًا.'],
      ['History: early oil moved by barrel, rail and tanker; the first long crude pipelines appeared in the late 1800s. Welded steel line pipe, large-diameter transmission lines from the 1940s, SCADA and leak detection from the 1970s, and intelligent pigs that inspect wall thickness from the 1980s shaped the modern system.',
        'التاريخ: انتقل النفط المبكر بالبراميل والقطارات والناقلات، وظهرت أولى خطوط الخام الطويلة في أواخر القرن التاسع عشر. وشكّلت أنابيب الفولاذ الملحومة وخطوط النقل كبيرة القطر منذ الأربعينيات، وSCADA وكشف التسرب منذ السبعينيات، والكاشطات الذكية التي تفحص سماكة الجدار منذ الثمانينيات النظام الحديث.'],
    ],
    facts: { h: [['Station', 'المحطة'], ['Typical spacing / role', 'التباعد / الدور النموذجي']], rows: [
      [['Pump or compressor station', 'محطة ضخ أو ضغط'], ['50–200 km, restores pressure', '50–200 كم، تعيد الضغط']],
      [['Block valve station', 'محطة صمام العزل'], ['10–30 km, isolates sections', '10–30 كم، تعزل المقاطع']],
      [['Pig launcher / receiver', 'مطلق / مستقبل الكاشطات'], ['At stations and line ends', 'عند المحطات ونهايات الخط']],
      [['Metering / pressure-reducing', 'القياس / خفض الضغط'], ['At custody transfer and city gates', 'عند نقل الملكية وبوابات المدن']],
    ] },
    ex: ['The pipe itself needs almost no Ex equipment; the stations do. A long pipeline is a chain of many small remote sites plus a few large stations.', 'الأنبوب نفسه لا يحتاج تقريبًا معدات Ex، أما المحطات فتحتاج. والخط الطويل سلسلة من مواقع بعيدة صغيرة كثيرة مع بضع محطات كبيرة.'],
  },
  {
    id: 'pl-pump', confirm: true, track: 'og', src: S,
    t: ['Pump stations: how liquids are pushed', 'محطات الضخ: كيف تُدفع السوائل'],
    lead: ['Large centrifugal pumps in series or parallel, driven by electric motors (often with VSDs) or engines, with booster pumps, filters, surge relief and tankage.', 'مضخات طاردة مركزية كبيرة على التوالي أو التوازي، تديرها محركات كهربائية (غالبًا بمحولات سرعة) أو محركات احتراق، مع مضخات تعزيز ومرشحات وتخفيف اندفاع وخزانات.'],
    p: [
      ['A station takes suction from the incoming line (or from tanks at the origin), passes the liquid through strainers, and raises pressure through main line pumps, typically two to four running plus a spare. A pressure control valve or the VSD holds discharge pressure; surge relief valves protect the line against pressure waves when valves close suddenly.',
        'تسحب المحطة من الخط الوارد (أو من الخزانات عند البداية)، وتمرر السائل عبر مصافٍ، وترفع الضغط بمضخات الخط الرئيسي، عادة 2 إلى 4 عاملة مع احتياطية. ويحافظ صمام تحكم بالضغط أو محول السرعة على ضغط الطرد، وتحمي صمامات تخفيف الاندفاع الخط من موجات الضغط عند الإغلاق المفاجئ للصمامات.'],
      ['Each main pump has a large MV motor, a lube system, seal support, vibration monitoring and motor-operated suction and discharge valves. Pumps may be in the open, under a shelter, or in a building for weather and noise; a building often turns the inside into Zone 1 unless ventilation is proven.',
        'لكل مضخة رئيسية محرك جهد متوسط كبير ونظام تزييت ودعم إحكام ومراقبة اهتزاز وصمامات سحب وطرد كهربائية. وقد تكون المضخات في الخارج أو تحت مأوى أو في مبنى للطقس والضوضاء، والمبنى كثيرًا ما يجعل الداخل منطقة 1 ما لم تُثبت التهوية.'],
      ['Auxiliaries: sump pumps and drain tanks, a small flare or vent, fire water, instrument air, a station substation and control room. Larger stations are manned; many are now remotely operated from a central pipeline control centre.',
        'المساعدات: مضخات أحواض وخزانات صرف وشعلة أو تنفيس صغير وماء حريق وهواء أجهزة ومحطة فرعية وغرفة تحكم للمحطة. والمحطات الأكبر مأهولة، وكثير منها اليوم يُشغل عن بعد من مركز تحكم مركزي للأنابيب.'],
    ],
    ex: ['Per main pump: local control station, stations for lube and seal auxiliaries, MOV stations, instrument JBs; plus pump hall lighting, ESD at doors, sockets.', 'لكل مضخة رئيسية: محطة تحكم محلية ومحطات لمساعدات التزييت والإحكام ومحطات الصمامات الكهربائية وصناديق أجهزة، إضافة إلى إنارة صالة المضخات وإيقاف عند الأبواب ومقابس.'],
  },
  {
    id: 'pl-comp', confirm: true, track: 'og', src: S,
    t: ['Compressor stations: how gas is pushed', 'محطات الضغط: كيف يُدفع الغاز'],
    lead: ['Gas loses pressure over distance; compressor units in buildings raise it again, cooled before it re-enters the line.', 'يفقد الغاز الضغط مع المسافة، فترفعه وحدات ضغط داخل مبانٍ مجددًا، ويُبرد قبل دخوله الخط من جديد.'],
    p: [
      ['A station has inlet scrubbers to remove liquids and dust, two to four compressor units (centrifugal, driven by gas turbines or electric motors), gas coolers (air coolers), and station valves that let the line bypass the station. Each unit has lube oil, seal gas, fuel gas (for turbines), and an enclosure with ventilation and gas detection.',
        'في المحطة مرشحات دخول لإزالة السوائل والغبار، ومن 2 إلى 4 وحدات ضغط (طاردة مركزية تديرها توربينات غازية أو محركات كهربائية)، ومبردات غاز (هوائية)، وصمامات محطة تسمح للخط بتجاوزها. ولكل وحدة زيت تزييت وغاز إحكام وغاز وقود (للتوربينات) وحاوية بتهوية وكشف غاز.'],
      ['Compressor buildings are usually Zone 1 or Zone 2 inside depending on ventilation; turbine enclosures are Zone 2 inside with forced ventilation. Unit control panels, fire and gas panels and the station control room are in safe areas.',
        'ومباني الضواغط عادة منطقة 1 أو 2 من الداخل بحسب التهوية، وحاويات التوربينات منطقة 2 من الداخل بتهوية قسرية. ولوحات تحكم الوحدات ولوحات الحريق والغاز وغرفة تحكم المحطة في مناطق آمنة.'],
      ['Station ESD isolates and blows down the station gas through a vent stack; the main line valves close and the line continues past on bypass. Because compressor stations are often remote, reliability and remote diagnostics drive equipment choices.',
        'ويعزل إيقاف المحطة الطارئ غازها ويفرغه عبر مدخنة تنفيس، وتُغلق صمامات الخط الرئيسي ويستمر الخط عبر التجاوز. ولأن محطات الضغط غالبًا بعيدة، تقود الموثوقية والتشخيص عن بعد اختيار المعدات.'],
    ],
    ex: ['Compressor buildings need dense indoor Ex lighting, emergency lighting, ESD at doors, control stations for auxiliaries (lube pumps, coolers\' fans, ventilation fans) and large instrument JBs per unit.', 'تحتاج مباني الضواغط إنارة Ex داخلية كثيفة وإنارة طوارئ وإيقافًا عند الأبواب ومحطات تحكم للمساعدات (مضخات التزييت ومراوح المبردات ومراوح التهوية) وصناديق أجهزة كبيرة لكل وحدة.'],
  },
  {
    id: 'pl-bvs', confirm: true, track: 'og', src: S,
    t: ['Block valve stations, pigging and metering', 'محطات صمامات العزل والكشط والقياس'],
    lead: ['Small remote sites along the line isolate sections, launch and receive pigs, and measure what is bought and sold.', 'مواقع بعيدة صغيرة على طول الخط تعزل المقاطع وتطلق الكاشطات وتستقبلها وتقيس ما يُشترى ويُباع.'],
    p: [
      ['Block valve station: a full-bore valve on the main line with an actuator (electric, gas-over-oil or electro-hydraulic), bypass and blowdown valves, pressure transmitters for leak detection, an RTU, solar or grid power with batteries, and a cathodic protection test point. It is fenced and unmanned.',
        'محطة صمام العزل: صمام كامل الفتحة على الخط الرئيسي بمشغل (كهربائي أو غاز فوق زيت أو كهروهيدروليكي) وصمامات تجاوز وتنفيس ومرسلات ضغط لكشف التسرب ووحدة RTU وتغذية شمسية أو من الشبكة مع بطاريات ونقطة اختبار للحماية الكاثودية، وهي مسورة وبلا أشخاص.'],
      ['Pig traps: a launcher is a larger-diameter barrel with a quick-opening closure where the pig is loaded; a receiver catches it. Cleaning pigs remove wax and water; intelligent pigs measure wall loss and cracks. Opening the closure releases hydrocarbon, so the area around the door is Zone 1 during pigging.',
        'مصائد الكاشطات: المطلق أسطوانة بقطر أكبر مع غطاء سريع الفتح تُحمّل فيها الكاشطة، والمستقبل يلتقطها. وتزيل كاشطات التنظيف الشمع والماء، وتقيس الكاشطات الذكية فقد الجدار والشقوق. وفتح الغطاء يطلق هيدروكربونات، لذا تكون المنطقة حول الباب منطقة 1 أثناء الكشط.'],
      ['Metering and pressure-reducing stations: parallel meter runs (ultrasonic or turbine), a prover or master meter, gas chromatographs, filters, heaters (gas cools when pressure drops and may form hydrates), and pressure regulators. These are often in shelters with Ex instruments, heaters and lighting.',
        'محطات القياس وخفض الضغط: خطوط قياس متوازية (فوق صوتية أو توربينية) وجهاز معايرة أو عداد مرجعي وأجهزة كروماتوغرافيا ومرشحات وسخانات (يبرد الغاز عند انخفاض ضغطه وقد يكوّن هيدرات) ومنظمات ضغط. وكثيرًا ما تكون في مآوٍ بأجهزة Ex وسخانات وإنارة.'],
    ],
    ex: ['Block valve stations repeat every 10 to 30 km: one control station, a JB or two, an instrument JB, two to four lights, glands. Small kits, many sites.', 'تتكرر محطات صمامات العزل كل 10 إلى 30 كم: محطة تحكم وصندوق أو اثنان وصندوق أجهزة ومن 2 إلى 4 مصابيح وجلندات. أطقم صغيرة ومواقع كثيرة.'],
  },
  {
    id: 'pl-safe', track: 'og', src: S, confirm: true,
    t: ['Integrity, leak detection and shutdown', 'سلامة الأنبوب وكشف التسرب والإيقاف'],
    lead: ['Coating plus cathodic protection against corrosion, pigs for inspection, SCADA for leak detection, and valves to isolate.', 'الطلاء مع الحماية الكاثودية ضد التآكل، والكاشطات للفحص، وSCADA لكشف التسرب، والصمامات للعزل.'],
    p: [
      ['Cathodic protection: rectifiers or sacrificial anodes keep the buried steel negative relative to the soil so it does not corrode. Insulating joints at stations separate the protected line from station earthing; spark gaps or surge protection across them can be in hazardous areas and need suitable ratings.',
        'الحماية الكاثودية: تحافظ المقومات أو الأنودات المضحية على الفولاذ المدفون سالبًا بالنسبة للتربة فلا يتآكل. وتفصل الوصلات العازلة عند المحطات الخط المحمي عن تأريض المحطة، وقد تقع فجوات الشرارة أو حماية الصواعق عبرها في مناطق خطرة وتحتاج تصنيفات مناسبة.'],
      ['Leak detection uses pressure and flow balance across sections in SCADA; a confirmed leak closes the block valves on either side. Stations have ESD systems similar to process plants but smaller.',
        'ويستخدم كشف التسرب توازن الضغط والتدفق عبر المقاطع في SCADA، والتسرب المؤكد يغلق صمامات العزل على جانبيه. وللمحطات أنظمة إيقاف طارئ تشبه معامل العمليات لكنها أصغر.'],
    ],
    ex: ['CP rectifiers near stations and insulating-joint surge devices may need Ex ratings if they sit in a zone: check the station classification drawing.', 'قد تحتاج مقومات الحماية الكاثودية قرب المحطات وأجهزة الحماية عبر الوصلات العازلة تصنيفات Ex إن وقعت في منطقة خطرة: تحقق من مخطط تصنيف المحطة.'],
  },
  // ── Part 2
  {
    id: 'pl-areas', confirm: true, track: 'og', src: S,
    t: ['What sits where in a station, indoors and outdoors, and why', 'ما الذي يقع أين في المحطة، داخلًا وخارجًا، ولماذا'],
    lead: ['Pipework, scrubbers, pig traps and coolers outdoors; pumps and compressors outdoors, in shelters or in buildings; electrical and control indoors, separated by distance.', 'الأنابيب والمرشحات ومصائد الكاشطات والمبردات في الخارج، والمضخات والضواغط في الخارج أو تحت مآوٍ أو في مبانٍ، والكهرباء والتحكم في الداخل مفصولة بالمسافة.'],
    p: [
      ['Outdoors: station valves, scrubbers, filters, pig traps, coolers and vent stack, on an open slab for ventilation. Why: leaks disperse and zones stay small.',
        'في الخارج: صمامات المحطة والمرشحات والفلاتر ومصائد الكاشطات والمبردات ومدخنة التنفيس على بلاطة مفتوحة للتهوية. لماذا: تتبدد التسربات وتبقى المناطق صغيرة.'],
      ['Buildings or shelters: compressor units (noise, weather, cold climates), sometimes pumps; metering in shelters to protect instruments. Why the trade-off: protection and noise control versus reduced ventilation and larger Zone 1 inside.',
        'المباني أو المآوي: وحدات الضغط (الضوضاء والطقس والمناخ البارد) وأحيانًا المضخات، والقياس تحت مآوٍ لحماية الأجهزة. والمقايضة: الحماية والتحكم بالضوضاء مقابل تهوية أقل ومنطقة 1 أكبر في الداخل.'],
      ['Safe-area buildings: substation, control room, workshop, accommodation on manned stations, placed upwind and at distance. Block valve stations: everything outdoors except a small RTU/battery cabinet or shelter set outside the zone.',
        'مباني المنطقة الآمنة: المحطة الفرعية وغرفة التحكم والورشة والسكن في المحطات المأهولة، عكس الريح وعلى مسافة. ومحطات صمامات العزل: كل شيء في الخارج عدا خزانة أو مأوى صغير لوحدة RTU والبطاريات خارج المنطقة.'],
    ],
    ex: ['Large stations look like small process plants; block valve stations look like well pads. Use the right kit for each.', 'المحطات الكبيرة تشبه معامل عمليات صغيرة، ومحطات صمامات العزل تشبه منصات الآبار. استخدم الطقم المناسب لكل منها.'],
  },
  {
    id: 'pl-serve', track: 'og', src: S,
    t: ['How pipelines connect the value chain', 'كيف تربط الأنابيب سلسلة القيمة'],
    lead: ['Pipelines link every facility: fields to plants, plants to tank farms, refineries, LNG and terminals, and terminals to cities.', 'تربط الأنابيب كل مرفق: الحقول بالمعامل، والمعامل بمزارع الخزانات والمصافي والغاز المسال والمحطات، والمحطات بالمدن.'],
    p: [
      ['Crude lines run from GOSPs to tank farms and export terminals or refineries; gas lines from gas plants to the grid, power plants, LNG and petrochemical plants; product lines from refineries to distribution terminals and airports. Each start and end is a station.',
        'تمتد خطوط الخام من معامل الفصل إلى مزارع الخزانات ومحطات التصدير أو المصافي، وخطوط الغاز من معامل الغاز إلى الشبكة ومحطات الكهرباء والغاز المسال ومصانع البتروكيماويات، وخطوط المنتجات من المصافي إلى محطات التوزيع والمطارات. وكل بداية ونهاية محطة.'],
      ['Power for stations comes from the local grid or from gas engines and turbines on site; remote block valves often use solar. Communications by fibre laid with the pipe or by radio and satellite.',
        'وتأتي كهرباء المحطات من الشبكة المحلية أو من محركات وتوربينات غاز في الموقع، وتستخدم صمامات العزل البعيدة غالبًا الطاقة الشمسية. والاتصالات بألياف ممدودة مع الأنبوب أو بالراديو والأقمار الصناعية.'],
    ],
    ex: ['A new long pipeline is a package of stations. Ask for the station list and types early: it gives the kit count directly.', 'الخط الطويل الجديد حزمة محطات. اطلب قائمة المحطات وأنواعها مبكرًا: فهي تعطي عدد الأطقم مباشرة.'],
  },
  // ── Part 3
  {
    id: 'pl-zones', track: 'ex', src: X, confirm: true, fig: 'zones',
    t: ['Hazardous areas at pipeline stations', 'المناطق الخطرة في محطات الأنابيب'],
    lead: ['Zone 2 over station pipework, Zone 1 at seals, vents, pig trap doors and inside poorly ventilated buildings.', 'منطقة 2 فوق أنابيب المحطة، ومنطقة 1 عند الإحكامات وفتحات التنفيس وأبواب مصائد الكاشطات وداخل المباني ضعيفة التهوية.'],
    p: [
      ['Secondary sources: flanges, valve stems and instrument fittings give Zone 2. Primary sources: pump and compressor seals (depending on seal type), vents, sample points, drain points and pig trap doors during pigging give local Zone 1. Gas group IIA (natural gas, crude, products) T3 in most cases; product lines with additives may need IIB.',
        'المصادر الثانوية: الشفاه وسيقان الصمامات ووصلات الأجهزة تعطي منطقة 2. والمصادر الأولية: إحكامات المضخات والضواغط (بحسب نوع الإحكام) وفتحات التنفيس ونقاط العينات والصرف وأبواب مصائد الكاشطات أثناء الكشط تعطي منطقة 1 موضعية. ومجموعة الغاز IIA (الغاز الطبيعي والخام والمنتجات) وT3 غالبًا، وقد تحتاج خطوط المنتجات ذات الإضافات IIB.'],
      ['Vent stacks: the area around the outlet is Zone 1 or 2 out to a distance set by vent rate; compressor station blowdown vents are tall for this reason. The station\'s area classification drawing decides.',
        'مداخن التنفيس: المنطقة حول المخرج منطقة 1 أو 2 حتى مسافة يحددها معدل التنفيس، ولهذا تكون مداخن تنفيس محطات الضغط عالية. ومخطط تصنيف المحطة هو الحاكم.'],
    ],
    ex: ['Default for a pipeline station without data: Zone 1, IIB T4 for equipment near pumps, compressors and pig traps; Zone 2 equipment acceptable elsewhere if the owner allows.', 'الافتراض لمحطة أنابيب بلا بيانات: منطقة 1 وIIB T4 للمعدات قرب المضخات والضواغط ومصائد الكاشطات، ومعدات منطقة 2 مقبولة في غيرها إن سمح المالك.'],
  },
  {
    id: 'pl-ex', track: 'ex', src: X,
    t: ['Ex products along a pipeline: what, why and where', 'منتجات Ex على طول الأنبوب: ماذا ولماذا وأين'],
    lead: ['Big stations need process-plant kits; small stations need compact, low-power, long-life kits.', 'المحطات الكبيرة تحتاج أطقم معامل العمليات، والمحطات الصغيرة تحتاج أطقمًا مدمجة منخفضة الاستهلاك طويلة العمر.'],
    p: [
      ['Pump and compressor stations: control stations per motor and per MOV, ESD at building doors and unit boundaries, instrument JBs per unit, lighting inside buildings and over the yard, emergency lighting, sockets and lighting DBs.',
        'محطات الضخ والضغط: محطات تحكم لكل محرك وكل صمام كهربائي، وإيقاف عند أبواب المباني وحدود الوحدات، وصناديق أجهزة لكل وحدة، وإنارة داخل المباني وفوق الساحة، وإنارة طوارئ ومقابس ولوحات إنارة.'],
      ['Block valve stations: one control station for the valve actuator (local open/close, lockable), one power JB, one instrument JB, two to four LED fittings (often solar-friendly), glands. Pig traps: a control station for the trap valves if motorised, lighting at the closure, a socket, and a signaller junction box.',
        'محطات صمامات العزل: محطة تحكم لمشغل الصمام (فتح وإغلاق محلي قابل للقفل)، وصندوق قدرة، وصندوق أجهزة، ومن 2 إلى 4 مصابيح LED (غالبًا مناسبة للطاقة الشمسية)، وجلندات. ومصائد الكاشطات: محطة تحكم لصمامات المصيدة إن كانت كهربائية، وإنارة عند الغطاء، ومقبس، وصندوق توصيل لمؤشر مرور الكاشطة.'],
      ['Metering stations: instrument JBs (often Ex i for the analysers and meters), heater power JBs, shelter lighting, sockets for calibration equipment.',
        'محطات القياس: صناديق أجهزة (غالبًا Ex i للمحللات والعدادات) وصناديق قدرة للسخانات وإنارة المأوى ومقابس لمعدات المعايرة.'],
    ],
    facts: { h: [['Item (representative stations on this page)', 'البند (المحطات النموذجية في هذه الصفحة)'], ['Approximate count', 'العدد التقريبي']], rows: [
      [['Per block valve station', 'لكل محطة صمام عزل'], ['1 control station, 1 JB, 1 instrument JB, 2 lights, 8 glands', 'محطة تحكم وصندوق وصندوق أجهزة ومصباحان و8 جلندات']],
      [['Pump station', 'محطة الضخ'], ['about 10 stations, 6 JBs, 6 instrument JBs, 30 lights, 3 ESD', 'نحو 10 محطات و6 صناديق و6 صناديق أجهزة و30 مصباحًا و3 إيقاف']],
      [['Compressor station', 'محطة الضغط'], ['about 12 stations, 6 JBs, 8 instrument JBs, 36 lights, 4 ESD', 'نحو 12 محطة و6 صناديق و8 صناديق أجهزة و36 مصباحًا و4 إيقاف']],
      [['Metering station', 'محطة القياس'], ['2 stations, 2 JBs, 4 instrument JBs, 10 lights', 'محطتان وصندوقان و4 صناديق أجهزة و10 مصابيح']],
    ] },
    ex: ['Counts from the representative model on this page. Real stations are counted from each station\'s P&ID, motor list and lighting layout.', 'الأعداد من النموذج في هذه الصفحة. وتُعد المحطات الحقيقية من مخطط الأنابيب والأجهزة وقائمة المحركات ومخطط الإنارة لكل محطة.'],
  },
  {
    id: 'pl-spec', track: 'ex', src: X, confirm: true,
    t: ['Specifications that decide selection for pipelines', 'المواصفات التي تحدد الاختيار للأنابيب'],
    lead: ['Remote, unmanned, sun-exposed and sometimes solar-powered: reliability, low power and long maintenance intervals matter most.', 'بعيدة وبلا أشخاص ومعرضة للشمس وأحيانًا تعمل بالطاقة الشمسية: الموثوقية والاستهلاك المنخفض وفترات الصيانة الطويلة هي الأهم.'],
    p: [
      ['Ambient and UV: desert routes need high ambient ratings and UV-stable materials; cold routes need low-temperature ratings. IP66 against dust and sand; sunshades for enclosures.',
        'الحرارة والأشعة فوق البنفسجية: المسارات الصحراوية تحتاج تصنيفات حرارة محيطة عالية ومواد مستقرة تحت الأشعة، والمسارات الباردة تحتاج تصنيفات حرارة منخفضة. وIP66 ضد الغبار والرمل ومظلات للأغلفة.'],
      ['Power: low-power LED fittings and DC-compatible equipment where sites are solar; surge protection because long lines and remote sites see lightning. Standardisation: one kit for all block valve stations simplifies spares across hundreds of kilometres.',
        'الطاقة: مصابيح LED منخفضة الاستهلاك ومعدات متوافقة مع التيار المستمر حيث تكون المواقع شمسية، وحماية من الصواعق لأن الخطوط الطويلة والمواقع البعيدة تتعرض للبرق. والتوحيد: طقم واحد لكل محطات صمامات العزل يبسط قطع الغيار عبر مئات الكيلومترات.'],
    ],
    ex: ['Offer a standard block valve station kit with a fixed bill of materials: it fits how pipeline owners buy.', 'قدّم طقمًا قياسيًا لمحطة صمام العزل بقائمة مواد ثابتة: فهذا يناسب طريقة شراء مالكي الأنابيب.'],
  },
  {
    id: 'pl-new', confirm: true, track: 'og', src: [...S, 'newtech'],
    t: ['New technology on pipelines and the needs it creates', 'التقنيات الجديدة في الأنابيب والاحتياجات التي تولدها'],
    lead: ['Electric drives replacing turbines, hydrogen and CO₂ pipelines, fibre-optic leak detection and drones change station design.', 'المحركات الكهربائية بدل التوربينات وأنابيب الهيدروجين وثاني أكسيد الكربون وكشف التسرب بالألياف الضوئية والطائرات المسيرة تغير تصميم المحطات.'],
    p: [
      ['Electric-driven compressor stations cut emissions and add large motors, VSDs and substations. Hydrogen blending or dedicated hydrogen pipelines move the gas group to IIC and need new equipment ratings at every station. CO₂ pipelines for carbon storage create new stations with their own safety logic (CO₂ is toxic and heavier than air, though not flammable).',
        'تقلل محطات الضغط المدارة كهربائيًا الانبعاثات وتضيف محركات كبيرة ومحولات سرعة ومحطات فرعية. ومزج الهيدروجين أو أنابيب الهيدروجين المخصصة تنقل مجموعة الغاز إلى IIC وتحتاج تصنيفات معدات جديدة في كل محطة. وأنابيب ثاني أكسيد الكربون للتخزين تنشئ محطات جديدة بمنطق سلامة خاص (ثاني أكسيد الكربون سام وأثقل من الهواء وإن لم يكن قابلًا للاشتعال).'],
      ['Distributed fibre sensing and drones reduce patrols; remote stations get more cameras and sensors, each in an Ex housing with power and data junction boxes.',
        'ويقلل الاستشعار الموزع بالألياف والطائرات المسيرة الدوريات، وتحصل المحطات البعيدة على كاميرات وحساسات أكثر، كل منها في غلاف Ex مع صناديق توصيل للطاقة والبيانات.'],
    ],
    ex: ['Hydrogen readiness is a clear selling point: IIC-rated control stations, JBs and fittings let a station be converted later without replacing the electrical equipment.', 'الجاهزية للهيدروجين نقطة بيع واضحة: محطات التحكم والصناديق والمصابيح المصنفة IIC تسمح بتحويل المحطة لاحقًا دون استبدال المعدات الكهربائية.'],
  },
  {
    id: 'pl-size', track: 'ex', src: S,
    t: ['Sizing the pipeline opportunity: method and worked example', 'تقدير فرصة الأنابيب: الطريقة ومثال محسوب'],
    lead: ['Length gives the number of block valve stations; hydraulics give pump or compressor stations; ends give metering. Multiply by the kit. Numbers are stated assumptions.', 'الطول يعطي عدد محطات صمامات العزل، والهيدروليكا تعطي محطات الضخ أو الضغط، والنهايات تعطي القياس. اضرب في الطقم. الأرقام افتراضات مذكورة.'],
    p: [
      ['Step 1, the driver: new pipeline length per year and its type (gas or liquid) from published projects; spacing rules from the owner or the pipeline code (block valves every 10 to 30 km depending on location class).',
        'الخطوة 1، المحرك: طول الأنابيب الجديدة سنويًا ونوعها (غاز أو سائل) من المشاريع المنشورة، وقواعد التباعد من المالك أو كود الأنابيب (صمامات العزل كل 10 إلى 30 كم بحسب فئة الموقع).'],
      ['Worked example with stated assumptions: a new 400 km gas line, block valves every 25 km → 16 block valve stations; two compressor stations; metering at each end (2). Kit: block valve station 1 control station, 2 JBs, 2–4 fittings, 10 glands; compressor station 12 stations, 6 JBs, 8 instrument JBs, 36 fittings plus 6 floodlights, 4 ESD, 4 sockets, 100 glands; metering 2 stations, 6 JBs, 10 fittings, 30 glands.',
        'مثال محسوب بافتراضات مذكورة: خط غاز جديد بطول 400 كم، صمامات عزل كل 25 كم ← 16 محطة صمام عزل، ومحطتا ضغط، وقياس عند كل طرف (2). والطقم: محطة صمام العزل محطة تحكم وصندوقان ومن 2 إلى 4 مصابيح و10 جلندات، ومحطة الضغط 12 محطة تحكم و6 صناديق و8 صناديق أجهزة و36 مصباحًا مع 6 كشافات و4 إيقاف و4 مقابس و100 جلند، والقياس محطتا تحكم و6 صناديق و10 مصابيح و30 جلندًا.'],
      ['Totals for the project: about 44 control stations, 72 JBs (all types), about 150 fittings and floodlights, 8 ESD stations, 8 sockets and about 420 glands. What changes the answer: solar block valves with integral controls, bigger stations with buildings, and the owner\'s lighting standard. Check against one built station. No money values are given: apply your own price list to the counts.',
        'مجموع المشروع: نحو 44 محطة تحكم و72 صندوقًا (كل الأنواع) ونحو 150 مصباحًا وكشافًا و8 محطات إيقاف و8 مقابس ونحو 420 جلندًا. وما يغيّر النتيجة: صمامات العزل الشمسية ذات التحكم المدمج، والمحطات الأكبر ذات المباني، ومعيار الإنارة لدى المالك. قارن بمحطة مبنية. ولا تُذكر قيم مالية: طبّق قائمة أسعارك على الأعداد.'],
    ],
    ex: ['Pipeline counts are small per site but predictable: once you have the station list, the quantity take-off is almost mechanical.', 'أعداد الأنابيب صغيرة لكل موقع لكنها متوقعة: بمجرد حصولك على قائمة المحطات يصبح حصر الكميات شبه آلي.'],
  },
]
