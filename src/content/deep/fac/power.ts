import type { DeepChapter } from '../types'

// Power, substations and buildings in depth, in the three parts of the subject template.
// Our own words from the reference shelf; typical teaching values; sizing numbers are stated assumptions.
const S: DeepChapter['src'] = ['dalvi', 'warren', 'devold']
const X: DeepChapter['src'] = [...S, 'singh', 'exbasic']
export const POWER: DeepChapter[] = [
  // ── Part 1
  {
    id: 'pw-why', track: 'og', src: S,
    t: ['Why every site needs its own power system', 'لماذا يحتاج كل موقع نظام كهرباء خاصًا'],
    lead: ['Oil and gas sites run motors from a few watts to tens of megawatts, around the clock, often far from any grid. The power system generates or receives, transforms and distributes that power, and keeps the essential loads alive in an emergency.', 'تشغّل مواقع النفط والغاز محركات من بضعة واطات إلى عشرات الميغاواط على مدار الساعة، وغالبًا بعيدًا عن أي شبكة. ونظام الكهرباء يولد الطاقة أو يستقبلها ويحولها ويوزعها، ويُبقي الأحمال الأساسية عاملة في الطوارئ.'],
    p: [
      ['Sources: a grid intake at high voltage (for example 132 kV) through a main intake substation, or an on-site power plant with gas turbine generators burning the site\'s own gas, or both. Emergency diesel generators and UPS systems back up essential and critical loads.',
        'المصادر: مدخل شبكة بجهد عالٍ (مثل 132 كيلوفولت) عبر محطة استقبال رئيسية، أو محطة توليد في الموقع بمولدات توربينات غازية تحرق غاز الموقع، أو الاثنان. وتدعم مولدات الديزل الطارئة وأنظمة UPS الأحمال الأساسية والحرجة.'],
      ['Distribution: MV switchgear (33, 11 or 6.6 kV) feeds area substations or e-houses placed near each process area; there, transformers feed LV switchboards and MCCs that drive motors and feed lighting and small power boards. Large motors connect at MV directly or through VSDs.',
        'التوزيع: تغذي لوحات الجهد المتوسط (33 أو 11 أو 6.6 كيلوفولت) المحطات الفرعية للمناطق أو الغرف الكهربائية الجاهزة الموضوعة قرب كل منطقة عمليات، وهناك تغذي المحولات لوحات الجهد المنخفض ومراكز التحكم بالمحركات التي تشغّل المحركات وتغذي لوحات الإنارة والقدرة الصغيرة. وتتصل المحركات الكبيرة بالجهد المتوسط مباشرة أو عبر محولات السرعة.'],
      ['History: early fields used steam engines and local generators. Electrification with large central power plants, then gas turbines from the 1960s, then VSDs, digital protection and prefabricated e-houses shaped today\'s systems. Now electrification from renewable grids is the new direction.',
        'التاريخ: استخدمت الحقول المبكرة المحركات البخارية والمولدات المحلية. وشكّلت الكهربة بمحطات مركزية كبيرة، ثم التوربينات الغازية منذ الستينيات، ثم محولات السرعة والحماية الرقمية والغرف الكهربائية الجاهزة أنظمة اليوم. والاتجاه الجديد الآن هو الكهربة من شبكات الطاقة المتجددة.'],
    ],
    ex: ['Most power equipment sits in safe areas and is not Ex. The Ex scope here is at the boundary: generators in hazardous areas, battery rooms, outdoor equipment near the process, and the emergency systems that must work during a gas release.', 'معظم معدات الكهرباء في مناطق آمنة وليست Ex. ونطاق Ex هنا عند الحدود: المولدات في المناطق الخطرة وغرف البطاريات والمعدات الخارجية قرب العملية وأنظمة الطوارئ التي يجب أن تعمل أثناء تسرب الغاز.'],
  },
  {
    id: 'pw-gen', confirm: true, track: 'og', src: S,
    t: ['Gas turbine generators and their hazardous areas', 'مولدات التوربينات الغازية ومناطقها الخطرة'],
    lead: ['The turbine burns fuel gas inside an acoustic enclosure; the fuel gas system and the enclosure are hazardous areas.', 'يحرق التوربين غاز الوقود داخل حاوية صوتية، ونظام غاز الوقود والحاوية مناطق خطرة.'],
    p: [
      ['A generator package has the gas turbine, gearbox (for some sizes), generator, lube oil system, air intake filters, exhaust stack, and an enclosure with ventilation fans and gas and fire detection. A fuel gas skid filters, heats and regulates gas before the turbine.',
        'تتكون حزمة المولد من التوربين الغازي وعلبة التروس (لبعض الأحجام) والمولد ونظام زيت التزييت ومرشحات مدخل الهواء ومدخنة العادم، وحاوية بمراوح تهوية وكشف غاز وحريق. وتنقي وحدة غاز الوقود الغاز وتسخنه وتنظمه قبل التوربين.'],
      ['The enclosure is ventilated so that the inside is Zone 2 (with fuel gas leaks diluted); on loss of ventilation or gas detection the turbine trips. The fuel gas skid is Zone 1 or 2 around valves and filters. Equipment inside the enclosure (lighting, auxiliary motors, JBs) must be Ex.',
        'وتُهوّى الحاوية بحيث يكون داخلها منطقة 2 (مع تخفيف تسربات غاز الوقود)، وعند فقد التهوية أو كشف الغاز يتوقف التوربين. ووحدة غاز الوقود منطقة 1 أو 2 حول الصمامات والمرشحات. ويجب أن تكون المعدات داخل الحاوية (الإنارة والمحركات المساعدة والصناديق) Ex.'],
    ],
    ex: ['Generator packages are usually supplied complete by the turbine vendor with Ex items inside; off-package items (fuel gas skid lighting, local stations, area lighting) are in the site contractor\'s scope.', 'تُورد حزم المولدات عادة كاملة من مورد التوربين مع بنود Ex داخلها، أما البنود خارج الحزمة (إنارة وحدة غاز الوقود والمحطات المحلية وإنارة المنطقة) فضمن نطاق مقاول الموقع.'],
  },
  {
    id: 'pw-sub', track: 'og', src: S,
    t: ['Substations, e-houses and MCCs', 'المحطات الفرعية والغرف الكهربائية الجاهزة ومراكز التحكم بالمحركات'],
    lead: ['The building that holds switchgear, transformers, MCCs, VSDs and UPS is placed outside the zones or protected so that it can stay non-Ex.', 'المبنى الذي يضم اللوحات والمحولات ومراكز التحكم بالمحركات ومحولات السرعة وUPS يوضع خارج المناطق أو يُحمى ليبقى غير Ex.'],
    p: [
      ['Substations are usually raised on a cable cellar or false floor where cables enter from trays or trenches. E-houses are prefabricated, tested in the factory and shipped; they are common on fast-track projects and remote sites. HVAC keeps electronics cool; in hot climates, HVAC failure is a major risk.',
        'تُرفع المحطات الفرعية عادة على قبو كابلات أو أرضية مرتفعة تدخلها الكابلات من الحوامل أو الخنادق. والغرف الكهربائية الجاهزة تُصنع مسبقًا وتُختبر في المصنع وتُشحن، وهي شائعة في المشاريع السريعة والمواقع البعيدة. ويحافظ التكييف على برودة الإلكترونيات، وفشله في المناخ الحار خطر كبير.'],
      ['If a substation must be near a hazardous area, it is pressurised with air from a safe location, with gas detection on the intake that trips non-essential equipment. Transformers outdoors near the boundary are kept outside the zones by distance.',
        'وإذا وجب أن تكون المحطة الفرعية قرب منطقة خطرة تُضغط بهواء من موقع آمن، مع كشف غاز على المدخل يفصل المعدات غير الأساسية. وتُبقى المحولات الخارجية قرب الحد خارج المناطق بالمسافة.'],
    ],
    ex: ['The substation\'s Ex items are few but important: external lighting on the side facing the process, emergency fittings at doors, and any equipment kept live after gas detection at the HVAC intake.', 'بنود Ex في المحطة الفرعية قليلة لكنها مهمة: الإنارة الخارجية على الجانب المواجه للعملية ومصابيح الطوارئ عند الأبواب وأي معدات تبقى مكهربة بعد كشف الغاز عند مدخل التكييف.'],
  },
  {
    id: 'pw-batt', track: 'og', src: S, confirm: true,
    t: ['Batteries, UPS and emergency power', 'البطاريات وUPS والطاقة الطارئة'],
    lead: ['Batteries keep safety and control systems alive when power fails, but vented lead-acid and nickel-cadmium batteries release hydrogen while charging.', 'تُبقي البطاريات أنظمة السلامة والتحكم عاملة عند انقطاع الكهرباء، لكن بطاريات الرصاص الحمضية والنيكل كادميوم المهواة تطلق الهيدروجين أثناء الشحن.'],
    p: [
      ['Battery rooms are ventilated to keep hydrogen well below its lower flammable limit; standards give the air flow based on charging current and battery type. If ventilation is adequate and monitored, the room is not classified; otherwise the area close to the batteries may be classified IIC for hydrogen.',
        'تُهوّى غرف البطاريات لإبقاء الهيدروجين أقل بكثير من حده الأدنى للاشتعال، وتعطي المعايير تدفق الهواء بحسب تيار الشحن ونوع البطارية. وإذا كانت التهوية كافية ومراقبة لا تُصنف الغرفة، وإلا قد تُصنف المنطقة القريبة من البطاريات IIC للهيدروجين.'],
      ['Lithium-ion batteries in modern UPS and energy storage do not vent hydrogen in normal use, but thermal runaway can release flammable gases; their rooms have their own detection and fire suppression rules.',
        'وبطاريات الليثيوم أيون في أنظمة UPS وتخزين الطاقة الحديثة لا تطلق الهيدروجين في الاستخدام العادي، لكن الانفلات الحراري قد يطلق غازات قابلة للاشتعال، ولغرفها قواعد كشف وإطفاء خاصة.'],
    ],
    ex: ['Battery rooms often specify Ex IIC lighting and switches near the batteries, and Ex extract fans. Confirm with the room\'s ventilation calculation and the owner\'s rules.', 'كثيرًا ما تُحدد لغرف البطاريات إنارة ومفاتيح Ex IIC قرب البطاريات ومراوح شفط Ex. أكّد ذلك بحساب تهوية الغرفة وقواعد المالك.'],
  },
  // ── Part 2
  {
    id: 'pw-areas', track: 'og', src: S,
    t: ['Where power equipment sits, and why', 'أين تقع معدات الكهرباء، ولماذا'],
    lead: ['Generation and intake at the edge of the site; area substations close to the loads but outside the zones; cable routes linking them.', 'التوليد والاستقبال على حافة الموقع، والمحطات الفرعية للمناطق قرب الأحمال لكن خارج المناطق، ومسارات الكابلات تربطها.'],
    p: [
      ['Indoors: switchgear, MCCs, VSDs, UPS, batteries, control and telecom rooms, workshops, warehouses and laboratories. Outdoors: transformers (in bays with fire walls), generator packages (in enclosures), overhead line terminations and earthing grids.',
        'في الداخل: اللوحات ومراكز التحكم بالمحركات ومحولات السرعة وUPS والبطاريات وغرف التحكم والاتصالات والورش والمستودعات والمختبرات. وفي الخارج: المحولات (في خلجان بجدران حريق) وحزم المولدات (في حاويات) ونهايات الخطوط الهوائية وشبكات التأريض.'],
      ['Why near the loads: shorter LV cables reduce voltage drop and cost; why outside the zones: so the equipment can be standard industrial, which is cheaper and easier to maintain than Ex. Workshops and warehouses are kept away from the process for the same reason.',
        'لماذا قرب الأحمال: الكابلات الأقصر للجهد المنخفض تقلل هبوط الجهد والتكلفة، ولماذا خارج المناطق: لتكون المعدات صناعية قياسية أرخص وأسهل صيانة من Ex. وتُبعد الورش والمستودعات عن العملية للسبب نفسه.'],
    ],
    ex: ['The boundary between Ex and non-Ex is decided here. Every cable leaving a substation into a zone ends in an Ex item with an Ex gland.', 'يُحسم الحد بين Ex وغير Ex هنا، فكل كابل يغادر المحطة الفرعية إلى منطقة خطرة ينتهي في بند Ex بجلند Ex.'],
  },
  {
    id: 'pw-serve', track: 'og', src: S,
    t: ['How power serves every other facility', 'كيف تخدم الكهرباء كل مرفق آخر'],
    lead: ['Every facility in this course depends on its power system: when power fails, production stops and only emergency systems remain.', 'كل مرفق في هذه الدورة يعتمد على نظام كهربائه: عندما تنقطع الكهرباء يتوقف الإنتاج ولا تبقى إلا أنظمة الطوارئ.'],
    p: [
      ['Load groups: process motors (most of the load), utilities (air, water, cooling), lighting and small power, buildings (HVAC), and safety systems. Load shedding drops less important loads first if generation is lost, keeping critical ones running.',
        'مجموعات الأحمال: محركات العمليات (معظم الحمل)، والمرافق (الهواء والماء والتبريد)، والإنارة والقدرة الصغيرة، والمباني (التكييف)، وأنظمة السلامة. ويُسقط فصل الأحمال الأقل أهمية أولًا عند فقد التوليد، فتبقى الحرجة عاملة.'],
    ],
    ex: ['Lighting and small power are a few percent of the load but a large share of the Ex items; that is why Ex suppliers follow lighting design closely.', 'الإنارة والقدرة الصغيرة بضعة بالمئة من الحمل لكنها حصة كبيرة من بنود Ex، ولهذا يتابع موردو Ex تصميم الإنارة عن قرب.'],
  },
  // ── Part 3
  {
    id: 'pw-zones', track: 'ex', src: X, confirm: true,
    t: ['Hazardous areas in power systems', 'المناطق الخطرة في أنظمة الكهرباء'],
    lead: ['Mostly safe areas, with three exceptions: turbine enclosures and fuel gas skids, battery rooms, and buildings that rely on pressurisation.', 'غالبًا مناطق آمنة، مع ثلاثة استثناءات: حاويات التوربينات ووحدات غاز الوقود، وغرف البطاريات، والمباني التي تعتمد على الضغط.'],
    p: [
      ['Turbine enclosures: Zone 2 inside with ventilation proven. Fuel gas skids: Zone 1/2 around valves and filters, IIA T3. Battery rooms: unclassified with adequate ventilation, otherwise IIC near the batteries. Pressurised buildings: safe while pressurised; on loss of pressurisation or gas detection, non-Ex equipment is isolated and only Ex-rated essential equipment keeps running.',
        'حاويات التوربينات: منطقة 2 من الداخل مع إثبات التهوية. ووحدات غاز الوقود: منطقة 1/2 حول الصمامات والمرشحات، IIA T3. وغرف البطاريات: غير مصنفة مع التهوية الكافية، وإلا IIC قرب البطاريات. والمباني المضغوطة: آمنة ما دامت مضغوطة، وعند فقد الضغط أو كشف الغاز تُعزل المعدات غير Ex ولا تبقى عاملة إلا المعدات الأساسية المصنفة Ex.'],
    ],
    ex: ['Ask which loads stay live after gas detection at a building\'s HVAC intake: those are Ex items even inside a "safe" building.', 'اسأل عن الأحمال التي تبقى مكهربة بعد كشف الغاز عند مدخل تكييف المبنى: فهي بنود Ex حتى داخل مبنى "آمن".'],
  },
  {
    id: 'pw-ex', confirm: true, track: 'ex', src: X,
    t: ['Ex products around power systems: what, why and where', 'منتجات Ex حول أنظمة الكهرباء: ماذا ولماذا وأين'],
    lead: ['Generator area lighting and controls, battery room fittings and fans, emergency fittings at building exits facing the process, and boundary junction boxes.', 'إنارة وتحكمات منطقة المولدات، ومصابيح ومراوح غرف البطاريات، ومصابيح الطوارئ عند مخارج المباني المواجهة للعملية، وصناديق التوصيل عند الحدود.'],
    p: [
      ['Generator areas: control stations for auxiliary motors (fuel gas heater, lube, ventilation), lighting on the fuel gas skid and around enclosures, JBs, sockets. Battery rooms: Ex IIC fittings, switches and extract fan controls where required. Buildings: Ex emergency fittings and external fittings on walls facing hazardous areas.',
        'مناطق المولدات: محطات تحكم للمحركات المساعدة (سخان غاز الوقود والتزييت والتهوية)، وإنارة على وحدة غاز الوقود وحول الحاويات، وصناديق ومقابس. وغرف البطاريات: مصابيح ومفاتيح IIC وتحكمات مراوح الشفط حيث يلزم. والمباني: مصابيح طوارئ Ex ومصابيح خارجية على الجدران المواجهة للمناطق الخطرة.'],
    ],
    facts: { h: [['Item (representative site power on this page)', 'البند (كهرباء الموقع النموذجية في هذه الصفحة)'], ['Approximate count', 'العدد التقريبي']], rows: [
      [['Control stations (generator auxiliaries)', 'محطات التحكم (مساعدات المولدات)'], ['about 24', 'نحو 24']],
      [['JBs / instrument JBs (generator area)', 'الصناديق / صناديق الأجهزة (منطقة المولدات)'], ['about 12 / 18', 'نحو 12 / 18']],
      [['Fittings in the generator area', 'المصابيح في منطقة المولدات'], ['about 60', 'نحو 60']],
      [['Glands', 'الجلندات'], ['about 120', 'نحو 120']],
    ] },
    ex: ['The bulk of lighting in substations and buildings is non-Ex; only count Ex where the classification or the owner\'s essential-equipment rule requires it.', 'معظم الإنارة في المحطات الفرعية والمباني غير Ex، فلا تعدّ Ex إلا حيث يتطلبه التصنيف أو قاعدة المالك للمعدات الأساسية.'],
  },
  {
    id: 'pw-spec', track: 'ex', src: X, confirm: true,
    t: ['Specifications that decide selection in a power plant', 'المواصفات التي تحدد الاختيار في محطة الكهرباء'],
    lead: ['Most of the plant is a safe area; the Ex items sit at the fuel gas skid, inside turbine enclosures, at diesel tanks and in battery rooms.', 'معظم المحطة منطقة آمنة؛ وتوجد معدات Ex عند هيكل غاز الوقود وداخل أغلفة التوربينات وعند خزانات الديزل وفي غرف البطاريات.'],
    p: [
      ['Fuel gas skid and turbine enclosure: the area classification drawing sets the zone and gas group, usually around natural gas (IIA). Inside the enclosure, lighting, junction boxes and detectors must suit the zone, and the temperature class must stay below the gas ignition temperature even with hot turbine surfaces nearby.',
        'هيكل غاز الوقود وغلاف التوربين: يحدد مخطط تصنيف المناطق المنطقة ومجموعة الغاز، وغالبًا حول الغاز الطبيعي (IIA). وداخل الغلاف يجب أن تناسب الإنارة وصناديق التوصيل والكواشف المنطقة، وأن تبقى فئة الحرارة دون درجة اشتعال الغاز حتى مع قرب أسطح التوربين الساخنة.'],
      ['Battery rooms with vented lead-acid or nickel-cadmium cells can release hydrogen while charging. Where the ventilation design does not make the room safe, the lights and fans are chosen for hydrogen (gas group IIC). Valve-regulated batteries release much less, and the owner\'s study decides.',
        'غرف البطاريات ذات الخلايا الرصاصية أو النيكل-كادميوم المفتوحة قد تطلق الهيدروجين أثناء الشحن. وحيث لا يجعل تصميم التهوية الغرفة آمنة، تُختار الإنارة والمراوح للهيدروجين (مجموعة الغاز IIC). وتطلق البطاريات المنظمة بالصمام كمية أقل بكثير، ودراسة المالك هي التي تقرر.'],
      ['Diesel tanks and day tanks: diesel has a high flash point, so the area is often unclassified or a small zone at vents and fill points; the owner\'s classification decides. Outdoors: IP66, UV-stable materials, corrosion protection by the site atmosphere, and emergency lighting duration as per the owner.',
        'خزانات الديزل والخزانات اليومية: للديزل نقطة وميض عالية، لذا تكون المنطقة غالبًا غير مصنفة أو منطقة صغيرة عند فتحات التنفيس ونقاط التعبئة؛ وتصنيف المالك هو الذي يقرر. وفي الخارج: IP66 ومواد مستقرة تحت الأشعة وحماية من التآكل بحسب جو الموقع ومدة إنارة الطوارئ بحسب المالك.'],
    ],
    ex: ['Ask for the area classification drawing of the fuel gas skid, turbine enclosure and battery room: they set the Ex scope of a power plant, and battery rooms are where IIC items are most often needed.', 'اطلب مخطط تصنيف المناطق لهيكل غاز الوقود وغلاف التوربين وغرفة البطاريات؛ فهي تحدد نطاق Ex في محطة الكهرباء، وغرف البطاريات هي أكثر مكان تُطلب فيه معدات IIC.'],
  },
  {
    id: 'pw-new', track: 'og', src: [...S, 'newtech'],
    t: ['New technology in site power and the needs it creates', 'التقنيات الجديدة في كهرباء المواقع والاحتياجات التي تولدها'],
    lead: ['Grid electrification, solar plus storage, larger VSDs and digital substations.', 'الكهربة من الشبكة والطاقة الشمسية مع التخزين ومحولات سرعة أكبر والمحطات الفرعية الرقمية.'],
    p: [
      ['Electrification replaces site turbines with grid intakes and larger substations; solar farms with battery storage power remote sites and reduce fuel use, adding battery containers with their own safety rules; digital substations reduce copper wiring. Each step moves equipment between Ex and non-Ex areas and changes what is bought.',
        'تستبدل الكهربة توربينات الموقع بمداخل شبكة ومحطات فرعية أكبر، وتغذي المزارع الشمسية مع تخزين البطاريات المواقع البعيدة وتقلل استهلاك الوقود، فتضيف حاويات بطاريات بقواعد سلامة خاصة، وتقلل المحطات الرقمية الأسلاك النحاسية. وكل خطوة تنقل المعدات بين مناطق Ex وغير Ex وتغير ما يُشترى.'],
    ],
    ex: ['Electrification increases motor and VSD counts in the zones (motor auxiliaries, local stations) even while removing turbine packages.', 'تزيد الكهربة عدد المحركات ومحولات السرعة في المناطق (مساعدات المحركات والمحطات المحلية) حتى وهي تلغي حزم التوربينات.'],
  },
  {
    id: 'pw-size', confirm: true, track: 'ex', src: S,
    t: ['Sizing the power-system opportunity: method', 'تقدير فرصة أنظمة الكهرباء: الطريقة'],
    lead: ['Count generator packages, battery rooms and buildings facing the process; apply a small kit to each. Numbers are stated assumptions.', 'عُدّ حزم المولدات وغرف البطاريات والمباني المواجهة للعملية، وطبّق طقمًا صغيرًا على كل منها. الأرقام افتراضات مذكورة.'],
    p: [
      ['Worked example with stated assumptions: a site with 3 generator packages (each 8 off-package auxiliary motors → 8 stations, 4 JBs, 20 fittings, 40 glands), 4 battery rooms (each 4 IIC fittings, 1 switch, 1 fan control) and 6 buildings facing the process (each 4 external Ex fittings and 2 Ex emergency fittings at doors). Totals: 24 stations, 12 JBs, 60 + 16 + 36 = 112 fittings, 4 switches, 4 fan controls, about 120 + 60 = 180 glands.',
        'مثال محسوب بافتراضات مذكورة: موقع فيه 3 حزم مولدات (لكل منها 8 محركات مساعدة خارج الحزمة ← 8 محطات و4 صناديق و20 مصباحًا و40 جلندًا) و4 غرف بطاريات (لكل منها 4 مصابيح IIC ومفتاح وتحكم مروحة) و6 مبانٍ مواجهة للعملية (لكل منها 4 مصابيح Ex خارجية ومصباحا طوارئ Ex عند الأبواب). المجموع: 24 محطة و12 صندوقًا و60 + 16 + 36 = 112 مصباحًا و4 مفاتيح و4 تحكمات مراوح ونحو 120 + 60 = 180 جلندًا.'],
      ['Power-system Ex scope is small compared with process areas, but it comes in every project. No money values are given: apply your own price list to the counts.',
        'نطاق Ex في أنظمة الكهرباء صغير مقارنة بمناطق العمليات، لكنه يأتي في كل مشروع. ولا تُذكر قيم مالية: طبّق قائمة أسعارك على الأعداد.'],
    ],
    ex: ['Add the power-system kit to every facility estimate rather than treating it as a separate market.', 'أضف طقم أنظمة الكهرباء إلى تقدير كل مرفق بدل معاملته كسوق منفصلة.'],
  },
]
