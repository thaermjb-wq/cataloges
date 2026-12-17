import type { DeepChapter } from '../types'

// Extra chapters for the offshore central production platform (the general platform chapters are in offshore.ts).
// Our own words from the reference shelf; typical teaching values.
const S: DeepChapter['src'] = ['dalvi', 'warren', 'devold']
export const OFFPROD: DeepChapter[] = [
  {
    id: 'op-risers', track: 'og', src: S, confirm: true,
    t: ['Risers, pig receivers and subsea tie-backs: how the platform is fed', 'الرافعات ومستقبلات الكاشطات والربط تحت البحري: كيف تُغذى المنصة'],
    lead: ['Every barrel the production platform handles arrives up a riser, from a wellhead platform or from subsea wells.', 'كل برميل تعالجه منصة الإنتاج يصل عبر رافع، من منصة رؤوس آبار أو من آبار تحت البحر.'],
    p: [
      ['A riser is the vertical pipe from the seabed pipeline up the jacket to the deck. Each incoming line from a wellhead platform has its own riser, ending at a pig receiver on the cellar deck and then the inlet manifold. Export lines leave by their own risers with pig launchers.',
        'الرافع هو الأنبوب الرأسي من خط قاع البحر صعودًا على الهيكل إلى السطح. ولكل خط قادم من منصة رؤوس آبار رافعه الخاص، ينتهي بمستقبل كاشطات على سطح القبو ثم مجمع الدخول. وتغادر خطوط التصدير برافعاتها الخاصة مع مطلقات الكاشطات.'],
      ['Why risers matter for safety: a long pipeline holds a large inventory of oil or gas under pressure. If a fire starts on the platform, that inventory could feed it for hours. A riser emergency shutdown valve, placed low on the riser and protected from fire, isolates the pipeline. Riser areas and pig receivers are Zone 1 around their flanges and doors.',
        'لماذا تهم الرافعات للسلامة: يحمل الخط الطويل مخزونًا كبيرًا من النفط أو الغاز تحت الضغط. وإذا بدأ حريق على المنصة قد يغذيه هذا المخزون ساعات. ويعزل صمام الإيقاف الطارئ على الرافع، الموضوع في أسفله والمحمي من الحريق، الخط. ومناطق الرافعات ومستقبلات الكاشطات منطقة 1 حول شفاهها وأبوابها.'],
      ['Subsea tie-backs: instead of a new wellhead platform, wells can be completed on the seabed with subsea trees, a subsea manifold and a control umbilical (hydraulic lines, chemical lines, power and fibre). The production platform then hosts the topside umbilical termination unit, the hydraulic power unit and the subsea control equipment, which add electrical loads and junction boxes on its deck.',
        'الربط تحت البحري: بدل منصة رؤوس آبار جديدة يمكن إكمال الآبار على قاع البحر بأشجار تحت بحرية ومجمع تحت بحري وكابل تحكم (خطوط هيدروليك وكيماويات وكهرباء وألياف). وتستضيف منصة الإنتاج عندها وحدة إنهاء الكابل العلوية ووحدة القدرة الهيدروليكية ومعدات التحكم تحت البحري، فتضيف أحمالًا كهربائية وصناديق توصيل على سطحها.'],
    ],
    ex: ['Riser and pig receiver area: Zone 1 lighting, a socket at each receiver, an ESD station at the riser valves, and instrument JBs for valve positions and pig signallers. Zone extents to confirm with the area classification drawing.', 'منطقة الرافعات ومستقبلات الكاشطات: إنارة منطقة 1، ومقبس عند كل مستقبل، ومحطة إيقاف عند صمامات الرافعات، وصناديق أجهزة لمواضع الصمامات ومؤشرات الكاشطات. وتُراجع حدود المناطق مع مخطط التصنيف.'],
  },
  {
    id: 'op-fpso', track: 'og', src: S,
    t: ['FPSOs and floating production: the production platform on a ship', 'وحدات FPSO والإنتاج العائم: منصة الإنتاج على سفينة'],
    lead: ['In deeper water or remote fields, a floating unit does the production platform\'s job and also stores the oil.', 'في المياه الأعمق أو الحقول البعيدة تؤدي وحدة عائمة عمل منصة الإنتاج وتخزن النفط أيضًا.'],
    p: [
      ['An FPSO (floating production, storage and offloading) is a ship-shaped hull, new or converted from a tanker, moored over the field. Risers from subsea wells come up through a turret (around which the ship turns with the weather) or along the side. The topsides carry the same modules as a production platform: separation, compression, water treatment, power generation. The crude is stored in the hull tanks and offloaded to shuttle tankers.',
        'وحدة FPSO (الإنتاج والتخزين والتفريغ العائمة) بدن على شكل سفينة، جديد أو محول من ناقلة، مربوط فوق الحقل. وتصعد الرافعات من الآبار تحت البحرية عبر برج دوار (تدور حوله السفينة مع الطقس) أو على جانبها. ويحمل السطح العلوي وحدات منصة الإنتاج نفسها: الفصل والضغط ومعالجة الماء وتوليد الكهرباء. ويُخزن الخام في خزانات البدن ويُفرغ إلى ناقلات مكوكية.'],
      ['Why choose one: no pipeline to shore is needed, the unit can be moved to another field, and it suits deep water where fixed jackets are not practical. Other floating types are semi-submersibles, spars and tension-leg platforms, which do not store oil. The first FPSOs appeared in the late 1970s; today there are well over a hundred in service worldwide.',
        'لماذا تُختار: لا حاجة إلى خط أنابيب إلى البر، ويمكن نقل الوحدة إلى حقل آخر، وتناسب المياه العميقة حيث لا تكون الهياكل الثابتة عملية. ومن الأنواع العائمة الأخرى شبه الغاطسة والأعمدة العائمة ومنصات الأرجل المشدودة، وهي لا تخزن النفط. وظهرت أولى وحدات FPSO في أواخر السبعينيات، واليوم يعمل منها أكثر من مئة في العالم.'],
      ['What changes for electrical equipment: an FPSO is a ship as well as a plant, so marine class society rules and IEC 61892 (electrical installations on mobile and fixed offshore units) apply alongside IEC 60079. The hull tank deck, cargo pump rooms and vent outlets add hazardous areas a fixed platform does not have. Equipment must withstand ship motion and vibration, and often needs class type approval.',
        'ما يتغير للمعدات الكهربائية: وحدة FPSO سفينة ومنشأة معًا، فتنطبق قواعد هيئات التصنيف البحري وIEC 61892 (التركيبات الكهربائية في الوحدات البحرية المتنقلة والثابتة) إلى جانب IEC 60079. ويضيف سطح خزانات البدن وغرف مضخات الشحنة ومخارج التنفيس مناطق خطرة لا توجد في المنصة الثابتة. ويجب أن تتحمل المعدات حركة السفينة واهتزازها، وكثيرًا ما تحتاج اعتماد نوع من هيئة التصنيف.'],
    ],
    facts: { h: [['Type', 'النوع'], ['Stores oil · Typical use', 'يخزن النفط · الاستخدام النموذجي']], rows: [
      [['Fixed jacket platform', 'منصة بهيكل ثابت'], ['No · Shallow water, pipeline to shore', 'لا · مياه ضحلة وخط إلى البر']],
      [['FPSO', 'FPSO'], ['Yes, in the hull · Deep or remote fields', 'نعم، في البدن · حقول عميقة أو بعيدة']],
      [['Semi-submersible, spar, TLP', 'شبه غاطسة، عمود عائم، أرجل مشدودة'], ['No · Deep water with export pipelines', 'لا · مياه عميقة مع خطوط تصدير']],
    ] },
    ex: ['FPSO scope is close to a production platform plus a tanker: more Ex lighting on the main deck and in pump rooms, and products need marine class approval as well as Ex certification.', 'نطاق FPSO قريب من منصة إنتاج مع ناقلة: إنارة Ex أكثر على السطح الرئيسي وفي غرف المضخات، وتحتاج المنتجات اعتمادًا من هيئة التصنيف البحري إضافة إلى شهادة Ex.'],
  },
]
