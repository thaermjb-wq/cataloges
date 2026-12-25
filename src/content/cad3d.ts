// Detailed models built in Claude 3D Builds and exported as base64 GLB (public/models/...).
// Facilities: one model per equipment shape, reused by every skid of that shape.
// Products: one model per catalogue size family; the note says which catalogue row it is drawn at.
type Tx = [string, string]
// match: when set, the model is shown only for skids whose English name matches (a shape can cover unlike buildings)
export type CadModel = { url: string; t: Tx; note: Tx; view?: [number, number, number]; match?: RegExp }
// ALT_CAD: extra models for units whose equipment type has a different look; each needs a match on the unit's English name and wins over SHAPE_CAD
export const ALT_CAD: (CadModel & { shape: string; match: RegExp })[] = []
export const cadFor = (shape: string, name: string) => { const a = ALT_CAD.find(x => x.shape === shape && x.match.test(name)); if (a) return a; const m = SHAPE_CAD[shape]; return m && (!m.match || m.match.test(name)) ? m : null }

const B = 'Built in Claude 3D Builds. ', BA = 'بُني في Claude 3D Builds. '
const TYP = ' Typical sizes, not from any maker; for illustration only. The same model is shown for every unit of this equipment type, so the real unit can differ in type and layout. Drag to turn.', TYPA = ' أحجام نموذجية وليست من مصنّع محدد؛ للتوضيح فقط. يظهر النموذج نفسه لكل وحدة من هذا النوع، لذا قد تختلف الوحدة الفعلية في نوعها وترتيبها. اسحب للتدوير.'
// wraps Latin/number runs so they read left-to-right inside Arabic text
export const ltr = (s: string) => '\u2066' + s + '\u2069'

export const SHAPE_CAD: Record<string, CadModel> = {
  wellhead: {
    url: 'models/wellhead.glb.json', view: [0.9, 0.55, 1.2],
    t: ['Detailed model: wellhead and christmas tree', 'نموذج تفصيلي: رأس البئر وشجرة الميلاد'],
    note: [B + 'Casing head and tubing head, lower and upper master valves, swab valve, wing valve with surface safety valve actuator, choke and flowline, with studs and handwheels; an onshore 5,000 psi class well.' + TYP,
      BA + 'رأس التغليف ورأس الأنابيب، صماما الرئيسي السفلي والعلوي، صمام المسح، الصمام الجانبي مع مشغّل صمام الأمان السطحي، الخانق وخط التدفق، مع المسامير والعجلات؛ بئر بري من فئة ' + ltr('5,000 psi') + '.' + TYPA],
  },
}

SHAPE_CAD.pumpjack = {
  url: 'models/pumpjack.glb.json', view: [0.35, 0.45, 1.2],
  t: ['Detailed model: beam pumping unit', 'نموذج تفصيلي: وحدة الضخ بالعمود (المضخة الحصانية)'],
  note: [B + 'Horsehead, walking beam, samson post, pitman arms, cranks and counterweights, gear reducer with brake, Ex d motor and belt guard, pumping wellhead with stuffing box, and a local control station; a 320-class unit about 11 m long.' + TYP,
    BA + 'رأس الحصان، العمود المتأرجح، القائم، أذرع التوصيل، الكرنكات والأثقال الموازنة، علبة التروس مع الفرامل، محرك ' + ltr('Ex d') + ' وواقي السيور، رأس بئر الضخ مع صندوق الحشو، ومحطة تحكم محلية؛ وحدة من فئة ' + ltr('320') + ' بطول نحو ' + ltr('11 m') + '.' + TYPA],
}

SHAPE_CAD.comp = {
  url: 'models/compressor.glb.json', view: [0.8, 0.6, 1.1],
  t: ['Detailed model: gas compression skid', 'نموذج تفصيلي: وحدة ضغط الغاز'],
  note: [B + 'Ex d motor and coupling guard, four-throw reciprocating compressor with suction and discharge pulsation bottles, suction scrubber, fin-fan gas cooler, PSVs and valves, local control panel, Ex e junction boxes and cable ladder; a skid about 12 × 5 m.' + TYP,
    BA + 'محرك ' + ltr('Ex d') + ' وواقي القارنة، ضاغط ترددي بأربعة مكابس مع قوارير تخميد السحب والطرد، فاصل السحب، مبرد غاز بالمراوح، صمامات الأمان والصمامات، لوحة تحكم محلية، صناديق توصيل ' + ltr('Ex e') + ' وسلم كابلات؛ قاعدة بنحو ' + ltr('12 × 5 m') + '.' + TYPA],
}

SHAPE_CAD.pumps = {
  url: 'models/pumps.glb.json', view: [0.9, 0.7, 1.1],
  t: ['Detailed model: centrifugal pump pair', 'نموذج تفصيلي: زوج مضخات طاردة مركزية'],
  note: [B + 'Two end-suction centrifugal pumps with flameproof motors and coupling guards, suction gate valves and basket strainers, discharge check and gate valves, headers on pipe supports, pressure gauges, a local control station beside each pump, an Ex e junction box and cable ladder.' + TYP,
    BA + 'مضختان طاردتان مركزيتان بسحب طرفي مع محركات مقاومة للانفجار وواقيات القارنة، صمامات بوابة ومصافٍ على السحب، صمامات عدم رجوع وبوابة على الطرد، مجمّعات على حوامل، مقاييس ضغط، محطة تحكم محلية بجانب كل مضخة، صندوق توصيل ' + ltr('Ex e') + ' وسلم كابلات.' + TYPA],
}

SHAPE_CAD.hsep = {
  url: 'models/separator.glb.json', view: [0.6, 0.6, 1.2],
  t: ['Detailed model: horizontal three-phase separator', 'نموذج تفصيلي: فاصل أفقي ثلاثي الأطوار'],
  note: [B + 'Vessel about 2.4 m ID × 9 m on saddles and a skid, inlet with gate valve, gas pressure control valve, oil and water level control valves, PSV, level bridles with gauges and transmitters, manway with davit, platform and caged ladder, Ex e junction box and cable ladder.' + TYP,
    BA + 'وعاء بقطر داخلي نحو ' + ltr('2.4 m') + ' وطول ' + ltr('9 m') + ' على مساند وقاعدة، مدخل بصمام بوابة، صمام التحكم بضغط الغاز، صماما التحكم بمستوى الزيت والماء، صمام الأمان، أعمدة المستوى مع المقاييس والمرسلات، فتحة الدخول مع الرافعة، منصة وسلم بقفص، صندوق توصيل ' + ltr('Ex e') + ' وسلم كابلات.' + TYPA],
}

SHAPE_CAD.vsep = {
  url: 'models/vsep.glb.json', view: [0.8, 0.5, 1.2],
  t: ['Detailed model: vertical separator / scrubber', 'نموذج تفصيلي: فاصل رأسي / مُنقٍّ'],
  note: [B + 'Vessel about 1.8 m ID × 5 m on a skirt and skid, tangential inlet with gate valve, gas outlet with pressure control valve, liquid level control valve, PSV, level bridle with gauge and transmitter, manway, top platform with caged ladder, Ex e junction box and cable ladder. Pipe ends stop at plain flanges.' + TYP,
    BA + 'وعاء بقطر داخلي نحو ' + ltr('1.8 m') + ' وطول ' + ltr('5 m') + ' على تنورة وقاعدة، مدخل مماسي بصمام بوابة، مخرج غاز بصمام تحكم بالضغط، صمام تحكم بمستوى السائل، صمام الأمان، عمود المستوى مع المقياس والمرسل، فتحة الدخول، منصة علوية وسلم بقفص، صندوق توصيل ' + ltr('Ex e') + ' وسلم كابلات. نهايات الأنابيب تنتهي بشفاه مفتوحة.' + TYPA],
}

SHAPE_CAD.manifold = {
  url: 'models/manifold.glb.json', view: [0.8, 0.7, 1.1],
  t: ['Detailed model: production and test manifold', 'نموذج تفصيلي: مجمّع الإنتاج والاختبار'],
  note: [B + 'Five flowlines, each with gate valve, pressure gauge, check valve and choke, branching through motor-operated valves to the production and test headers; drip-tray skid, pressure transmitters, Ex e junction box, cable ladder and a local control station for the MOVs.' + TYP,
    BA + 'خمسة خطوط تدفق، لكلٍّ منها صمام بوابة ومقياس ضغط وصمام عدم رجوع وخانق، تتفرع عبر صمامات تعمل بمحرك إلى مجمّعي الإنتاج والاختبار؛ قاعدة بحوض تنقيط، مرسلات ضغط، صندوق توصيل ' + ltr('Ex e') + '، سلم كابلات ومحطة تحكم محلية للصمامات.' + TYPA],
}
SHAPE_CAD.meter = {
  url: 'models/meter.glb.json', view: [0.8, 0.7, 1.1],
  t: ['Detailed model: fiscal metering skid', 'نموذج تفصيلي: وحدة القياس المالي'],
  note: [B + 'Inlet and outlet headers, three meter runs (gate valves, basket strainer, flow conditioner, ultrasonic meter, pressure and temperature transmitters), compact prover, automatic sampler, instrument cabinet, Ex e junction boxes and cable ladder. Piping is illustrative, not a hydraulic design.' + TYP,
    BA + 'مجمّعا الدخول والخروج، ثلاثة خطوط قياس (صمامات بوابة، مصفاة، مُعدِّل تدفق، عدّاد فوق صوتي، مرسلات ضغط وحرارة)، مُعايِر مدمج، جهاز أخذ عينات آلي، خزانة أجهزة، صناديق توصيل ' + ltr('Ex e') + ' وسلم كابلات. الأنابيب توضيحية وليست تصميمًا هيدروليكيًا.' + TYPA],
}

SHAPE_CAD.tank = {
  url: 'models/tank.glb.json', view: [0.9, 0.7, 1.2],
  t: ['Detailed model: storage tank', 'نموذج تفصيلي: خزان التخزين'],
  note: [B + 'Cone-roof tank about 30 m × 15 m on a ring wall: shell courses, spiral stair, roof handrail, gauge hatch, radar level gauge, vents, foam chambers, shell manways, earthing bosses, inlet and outlet with motor-operated valves, part of the bund, a lighting mast with Ex floodlights and an Ex junction box.' + TYP,
    BA + 'خزان بسقف مخروطي بنحو ' + ltr('30 m × 15 m') + ' على جدار حلقي: حلقات الجدار، سلم حلزوني، درابزين السقف، فتحة القياس، مقياس مستوى راداري، فتحات التهوية، غرف الرغوة، فتحات الدخول، نقاط التأريض، المدخل والمخرج بصمامات تعمل بمحرك، جزء من الحاجز الترابي، صارية إنارة بكشافات ' + ltr('Ex') + ' وصندوق توصيل ' + ltr('Ex') + '.' + TYPA],
}

SHAPE_CAD.column = {
  url: 'models/column.glb.json', view: [0.9, 0.45, 1.3],
  t: ['Detailed model: process column', 'نموذج تفصيلي: عمود المعالجة (برج التقطير)'],
  note: [B + 'Insulated column about 2.8 m × 31 m on a skirt, nozzles and manways, four ring platforms with caged ladders, PSV and davit, overhead line to an air cooler and reflux drum, reflux pumps with Ex d motors, kettle reboiler, level bridle, vertical cable ladder with Ex e junction boxes. No internals; piping is illustrative.' + TYP,
    BA + 'عمود معزول بنحو ' + ltr('2.8 m × 31 m') + ' على تنورة، الفوهات وفتحات الدخول، أربع منصات حلقية بسلالم ذات أقفاص، صمام الأمان والرافعة، خط علوي إلى مبرد هوائي وأسطوانة الارتجاع، مضخات الارتجاع بمحركات ' + ltr('Ex d') + '، مُعيد غلي، عمود المستوى، سلم كابلات رأسي مع صناديق توصيل ' + ltr('Ex e') + '. بلا مكونات داخلية؛ الأنابيب توضيحية.' + TYPA],
}

SHAPE_CAD.bldg = {
  url: 'models/bldg.glb.json', view: [0.8, 0.7, 1.1], match: /substation|switch|mcc|e-house|control|ler\b|ups/i,
  t: ['Detailed model: substation and MCC building', 'نموذج تفصيلي: مبنى المحطة الفرعية ومركز التحكم بالمحركات'],
  note: [B + 'Single-storey building about 25 × 12 m on a cable cellar, blast-style walls, double and personnel doors, rooftop HVAC, two bunded transformer bays with fire walls, cable ladders through wall transits, earthing pits, lighting and a palisade fence.' + TYP,
    BA + 'مبنى من طابق واحد بنحو ' + ltr('25 × 12 m') + ' فوق قبو كابلات، جدران مقاومة للانفجار، أبواب مزدوجة وأبواب أفراد، تكييف على السطح، حجرتا محولات بحواجز نار، سلالم كابلات عبر منافذ الجدران، حفر تأريض، إنارة وسياج.' + TYPA],
}

SHAPE_CAD.gt = {
  url: 'models/gt.glb.json', view: [0.8, 0.6, 1.1], match: /gas turbine/i,
  t: ['Detailed model: gas turbine generator package', 'نموذج تفصيلي: وحدة توليد بالتوربين الغازي'],
  note: [B + 'Acoustic enclosures for turbine and generator on a 20 × 4.6 m base frame, air filter house with weather hoods and inlet duct, exhaust silencer and stack, roof extract fans, lube oil cooler, fuel gas skid, fire and gas cabinet, generator terminal box with cable ladder and trench, stairs and walkways. Enclosures are shown closed.' + TYP,
    BA + 'حاويات صوتية للتوربين والمولد على إطار ' + ltr('20 × 4.6 m') + '، بيت مرشحات الهواء مع أغطية الطقس ومجرى الدخول، كاتم العادم والمدخنة، مراوح سحب على السطح، مبرد زيت التزييت، وحدة غاز الوقود، خزانة الحريق والغاز، صندوق أطراف المولد مع سلم وخندق الكابلات، سلالم وممرات. الحاويات مغلقة.' + TYPA],
}

SHAPE_CAD.flare = {
  url: 'models/flare.glb.json', view: [0.7, 0.4, 1.2], match: /^(?!.*boom)/i,
  t: ['Detailed model: onshore flare system', 'نموذج تفصيلي: نظام الشعلة البري'],
  note: [B + 'Guyed flare stack about 40 m with tip, windshield and pilots, pilot gas lines and ignition panel, platforms with obstruction lights, flare header with knock-out drum and pump-out pump, liquid seal drum, Ex junction boxes and cable ladder.' + TYP,
    BA + 'مدخنة شعلة مثبتة بأسلاك بارتفاع نحو ' + ltr('40 m') + ' مع الرأس وواقي الرياح والشعلات الدليلية، خطوط غاز الإشعال ولوحة الإشعال، منصات بأضواء تحذير، المجمّع الرئيسي مع أسطوانة فصل السوائل ومضخة التفريغ، أسطوانة الختم السائل، صناديق توصيل ' + ltr('Ex') + ' وسلم كابلات.' + TYPA],
}

SHAPE_CAD.shelter = {
  url: 'models/shelter.glb.json', view: [0.8, 0.6, 1.1],
  t: ['Detailed model: equipment shelter on a well pad', 'نموذج تفصيلي: ملجأ المعدات على منصة الآبار'],
  note: [B + 'Prefabricated shelter about 6 × 3 × 3 m on plinths, door with canopy and steps, roof sun shade, wall HVAC units, cable transit frames, floodlights, earthing, step-up transformer in a fenced bund, telecom pole with antennas, cable ladder to an Ex junction box at the boundary.' + TYP,
    BA + 'ملجأ مسبق الصنع بنحو ' + ltr('6 × 3 × 3 m') + ' على قواعد، باب بمظلة ودرج، مظلة شمسية للسطح، وحدات تكييف جدارية، إطارات عبور الكابلات، كشافات، تأريض، محول رافع داخل حوض مسوّر، صارية اتصالات بهوائيات، سلم كابلات إلى صندوق توصيل ' + ltr('Ex') + ' عند الحد.' + TYPA],
}
SHAPE_CAD.aircool = {
  url: 'models/aircool.glb.json', view: [0.8, 0.6, 1.1],
  t: ['Detailed model: air-cooled heat exchanger', 'نموذج تفصيلي: مبادل حراري مبرد بالهواء'],
  note: [B + 'Two-bay forced-draft fin-fan on a pipe-rack structure about 12 × 6 m and 10 m high: finned tube bundles with plug headers, four fans with Ex motors, V-belt guards and vibration switches, inlet and outlet manifolds, header and drive walkways with caged ladders, cable tray and Ex junction boxes.' + TYP,
    BA + 'مبرد بالمراوح من خليتين بدفع قسري على هيكل رف أنابيب بنحو ' + ltr('12 × 6 m') + ' وارتفاع ' + ltr('10 m') + ': حزم أنابيب مزعنفة برؤوس سدادات، أربع مراوح بمحركات ' + ltr('Ex') + ' وواقيات السيور ومفاتيح الاهتزاز، مجمّعا الدخول والخروج، ممرات الرؤوس والمحركات بسلالم ذات أقفاص، مجرى كابلات وصناديق توصيل ' + ltr('Ex') + '.' + TYPA],
}

SHAPE_CAD.pig = {
  url: 'models/pig.glb.json', view: [0.8, 0.6, 1.1],
  t: ['Detailed model: pig launcher', 'نموذج تفصيلي: قاذف الكشط (المكشطة)'],
  note: [B + '16 in barrel on a 12 in line with a hinged quick-opening closure, barrel and mainline ball valves (gear operator and electric actuator), kicker line, pig signaller, pressure gauge and transmitter, vent and drain valves, pig handling tray, buried line with insulating joint shown in a trench cutaway, Ex e junction box and local panel. The offshore receivers differ in layout.' + TYP,
    BA + 'أسطوانة ' + ltr('16 in') + ' على خط ' + ltr('12 in') + ' بباب سريع الفتح بمفصلة، صمامات كروية للأسطوانة والخط الرئيسي (مشغّل تروس ومشغّل كهربائي)، خط الدفع، كاشف مرور الكاشطة، مقياس ومرسل ضغط، صمامات التنفيس والتصريف، صينية مناولة الكاشطة، الخط المدفون مع وصلة عازلة في مقطع خندق، صندوق توصيل ' + ltr('Ex e') + ' ولوحة محلية. تختلف مستقبلات المنصات البحرية في ترتيبها.' + TYPA],
}

SHAPE_CAD.furnace = {
  url: 'models/furnace.glb.json', view: [0.8, 0.5, 1.1], match: /^fired heater/i,
  t: ['Detailed model: vertical cylindrical fired heater', 'نموذج تفصيلي: فرن تسخين أسطواني رأسي'],
  note: [B + 'Radiant section about 7.6 m OD on columns with burner access underneath, six floor burners with fuel gas ring header and double shut-off valves, convection box with header boxes, stack with damper, four platform levels with caged ladders, inlet and outlet process passes, burner management panel and Ex e junction boxes. Coils and refractory are not drawn. Box-type cracking furnaces look different.' + TYP,
    BA + 'قسم إشعاعي بقطر نحو ' + ltr('7.6 m') + ' على أعمدة مع وصول للحارقات من الأسفل، ست حارقات أرضية مع حلقة غاز الوقود وصمامي إغلاق مزدوجين، صندوق الحمل الحراري مع صناديق الرؤوس، المدخنة مع المخمد، أربع منصات بسلالم ذات أقفاص، ممرات الدخول والخروج، لوحة إدارة الحارقات وصناديق توصيل ' + ltr('Ex e') + '. الأنابيب الداخلية والحراريات غير مرسومة. أفران التكسير الصندوقية تختلف في الشكل.' + TYPA],
}

SHAPE_CAD.reactor = {
  url: 'models/reactor.glb.json', view: [1, 0.6, 1.4], match: /hydrotreat|hydrocrack/i,
  t: ['Detailed model: fixed-bed hydroprocessing reactor', 'نموذج تفصيلي: مفاعل المعالجة الهيدروجينية ذو الطبقة الثابتة'],
  note: [B + 'Down-flow reactor about 3 m inside diameter on a fireproofed skirt with anchor chairs, top inlet with feed line, bottom outlet through the skirt, mid-bed quench nozzle, catalyst dump nozzles, thermocouple nozzles, two ring platforms with caged ladders, top davit and an Ex e junction box. The plant has more equipment around it than shown.' + TYP,
    BA + 'مفاعل بتدفق هابط بقطر داخلي نحو ' + ltr('3 m') + ' على تنورة مقاومة للحريق مع كراسي التثبيت، مدخل علوي مع خط التغذية، مخرج سفلي عبر التنورة، فوهة التبريد بين الطبقات، فوهات تفريغ المحفز، فوهات المزدوجات الحرارية، منصتان حلقيتان بسلالم ذات أقفاص، رافعة علوية وصندوق توصيل ' + ltr('Ex e') + '. في الوحدة معدات أخرى حوله غير معروضة.' + TYPA],
}

SHAPE_CAD.sphere = {
  url: 'models/sphere.glb.json', view: [0.8, 0.45, 1.2],
  t: ['Detailed model: LPG storage sphere', 'نموذج تفصيلي: كرة تخزين الغاز المسال'],
  note: [B + 'Sphere about 16 m across on 10 tubular legs with fireproofing and tie-rod bracing, spiral stair to a top platform, manway with davit, relief valves to a vent riser, radar level gauge, water spray rings, bottom liquid line with a shut-off valve. A real site has several spheres.' + TYP,
    BA + 'كرة بقطر نحو ' + ltr('16 m') + ' على عشرة أرجل أنبوبية مع حماية من الحريق وأقطار تثبيت، درج حلزوني إلى منصة علوية، فتحة دخول مع رافعة، صمامات أمان إلى مدخنة تنفيس، مقياس مستوى راداري، حلقات رش المياه، خط السائل السفلي مع صمام إغلاق. في الموقع الحقيقي عدة كرات.' + TYPA],
}

SHAPE_CAD.lngtank = {
  url: 'models/lngtank.glb.json', view: [0.8, 0.5, 1.1],
  t: ['Detailed model: full-containment LNG storage tank', 'نموذج تفصيلي: خزان تخزين الغاز الطبيعي المسال كامل الاحتواء'],
  note: [B + 'Prestressed concrete outer tank about 82 m across with a concrete dome, raised on a pile cap with an air gap, roof platform with in-tank pump columns and hoist gantry, relief and vacuum valves, boil-off, fill, rundown and pump discharge lines down a riser rack, stair tower, lighting, cable tray and Ex e junction boxes. The inner nickel-steel tank and insulation are not drawn.' + TYP,
    BA + 'خزان خارجي من الخرسانة سابقة الإجهاد بقطر نحو ' + ltr('82 m') + ' بقبة خرسانية، مرفوع على قاعدة أوتاد مع فجوة هوائية، منصة سطح مع أعمدة المضخات الغاطسة ورافعة، صمامات الأمان والتفريغ، خطوط الغاز المتبخر والتعبئة والتصريف ومخرج المضخات على رف صاعد، برج درج، إنارة، مجرى كابلات وصناديق توصيل ' + ltr('Ex e') + '. الخزان الداخلي من فولاذ النيكل والعزل غير مرسومين.' + TYPA],
}

SHAPE_CAD.coldbox = {
  url: 'models/coldbox.glb.json', view: [0.8, 0.5, 1.1], match: /ngl|turboexpander|cold box/i,
  t: ['Detailed model: cold box and turboexpander', 'نموذج تفصيلي: الصندوق البارد والتوربين التمددي'],
  note: [B + 'Insulated cold box casing about 4 × 4 × 20 m with stiffeners, perlite fill nozzles, nitrogen purge, platform and caged ladders; cold separator; turboexpander-compressor skid with inlet guide-vane actuator and trip valve; lube oil console with twin pumps and filters; insulated cold piping, Ex e junction boxes and cable ladder. The plate-fin exchangers inside the box are not drawn.' + TYP,
    BA + 'غلاف صندوق بارد معزول بنحو ' + ltr('4 × 4 × 20 m') + ' مع دعامات وفوهات تعبئة البيرلايت وتطهير بالنيتروجين ومنصة وسلالم ذات أقفاص؛ فاصل بارد؛ وحدة توربين تمددي وضاغط مع مشغل ريش التوجيه وصمام الفصل؛ وحدة زيت التزييت بمضختين ومرشحين؛ أنابيب باردة معزولة، صناديق توصيل ' + ltr('Ex e') + ' وسلم كابلات. المبادلات ذات الزعانف داخل الصندوق غير مرسومة.' + TYPA],
}

SHAPE_CAD.jetty = {
  url: 'models/jetty.glb.json', view: [0.8, 0.55, 1.1],
  t: ['Detailed model: jetty head with marine loading arms', 'نموذج تفصيلي: رأس الرصيف مع أذرع التحميل البحرية'],
  note: [B + 'Piled concrete jetty deck with three counterbalanced loading arms (one reaching out), emergency release and quick-connect couplers, product manifold, hydraulic power unit, gangway tower, fire monitor towers, fenders and quick-release mooring hooks, control and ESD shelter, ESD push-button stations, lighting masts, cable ladder and Ex junction boxes. No ship is shown.' + TYP,
    BA + 'سطح رصيف خرساني على أوتاد مع ثلاثة أذرع تحميل موازنة (أحدها ممدود)، وصلات الفصل الطارئ والتوصيل السريع، مجمع المنتج، وحدة القدرة الهيدروليكية، برج الممر، أبراج مدافع الحريق، المصدات وخطافات الرسو سريعة الفك، غرفة التحكم والإيقاف الطارئ، محطات أزرار الإيقاف الطارئ، أعمدة إنارة، سلم كابلات وصناديق توصيل ' + ltr('Ex') + '. لا تظهر سفينة.' + TYPA],
}

SHAPE_CAD.loading = {
  url: 'models/loading.glb.json', view: [0.9, 0.22, 1.1],
  t: ['Detailed model: truck loading gantry', 'نموذج تفصيلي: منصة تحميل الشاحنات'],
  note: [B + 'Two-bay canopy with Ex lighting, operator platform and stair, swing gangways with safety cages, top and bottom loading arms, meter skid per bay (strainer, flow meter, control valve) with an Ex d batch controller, earth verification unit, emergency stops, water deluge and foam headers, cable ladder, Ex junction boxes and a generic tanker in one bay. Drag down to look under the roof.' + TYP,
    BA + 'مظلة بموقفين مع إنارة ' + ltr('Ex') + '، منصة المشغل والدرج، ممرات متأرجحة بأقفاص أمان، أذرع تحميل علوية وسفلية، وحدة عدّاد لكل موقف (مصفاة، عدّاد تدفق، صمام تحكم) مع وحدة تحكم بالدفعات ' + ltr('Ex d') + '، وحدة التحقق من التأريض، أزرار الطوارئ، رؤوس رش المياه والرغوة، سلم كابلات، صناديق توصيل ' + ltr('Ex') + ' وصهريج عام في أحد المواقف. اسحب للأسفل لرؤية ما تحت السقف.' + TYPA],
}

SHAPE_CAD.silo = {
  url: 'models/silo.glb.json', view: [0.8, 0.45, 1.2],
  t: ['Detailed model: polymer pellet silos', 'نموذج تفصيلي: صوامع حبيبات البوليمر'],
  note: [B + 'Four aluminium silos about 5 m across on a steel table, roof walkway and stair tower, pneumatic conveying with blower and diverter valves, bin vent filters, rotary valves, bagging line with a pallet, bulk loading spouts, bonding straps, Ex lighting, cable ladder, Ex e junction boxes and local control stations (dust zone).' + TYP,
    BA + 'أربع صوامع ألمنيوم بقطر نحو ' + ltr('5 m') + ' على هيكل فولاذي، ممر السطح وبرج الدرج، نقل هوائي مع نافخ وصمامات تحويل، مرشحات التنفيس، صمامات دوارة، خط تعبئة الأكياس مع منصة نقالة، فتحات التحميل السائب، أشرطة الربط، إنارة ' + ltr('Ex') + '، سلم كابلات، صناديق توصيل ' + ltr('Ex e') + ' ومحطات تحكم محلية (منطقة غبار).' + TYPA],
}

SHAPE_CAD.valve = {
  url: 'models/valve.glb.json', view: [0.8, 0.5, 1.1],
  t: ['Detailed model: pipeline block valve station', 'نموذج تفصيلي: محطة صمام عزل خط الأنابيب'],
  note: [B + 'Fenced gravel compound with a 30 in mainline rising to a full-bore ball valve with a gas-over-oil actuator, 8 in bypass with two valves, blowdown valve and vent stack, pressure transmitters each side, solar-powered RTU with radio mast, equipment kiosk, cable ladder, Ex e junction box, earth pits and line markers. The buried pipe is shown under the gravel with no soil around it; many stations bury the valve too.' + TYP,
    BA + 'ساحة حصوية مسوّرة يصعد فيها خط رئيسي ' + ltr('30 in') + ' إلى صمام كروي كامل الفتحة بمشغّل غاز فوق زيت، خط تجاوز ' + ltr('8 in') + ' بصمامين، صمام التنفيس ومدخنته، مرسلات ضغط على الجانبين، وحدة تحكم عن بعد بالطاقة الشمسية مع صارية راديو، كشك معدات، سلم كابلات، صندوق توصيل ' + ltr('Ex e') + '، حفر تأريض وعلامات الخط. يظهر الأنبوب المدفون تحت الحصى دون تربة؛ وفي محطات كثيرة يُدفن الصمام أيضًا.' + TYPA],
}

SHAPE_CAD.cooltower = {
  url: 'models/cooltower.glb.json', view: [0.8, 0.5, 1.1],
  t: ['Detailed model: mechanical-draft cooling tower', 'نموذج تفصيلي: برج تبريد بسحب ميكانيكي'],
  note: [B + 'Three-cell induced-draft counterflow tower on a concrete basin: GRP casing, air inlet louvres with fill behind, fan stacks with fans, gearboxes, drive shafts and Ex motors, stair and fan-deck rails, three circulation pumps in a pit with valves, hot-water header, chemical dosing skid, cable ladder, Ex e junction boxes and local push-button stations. The pumps are drawn smaller than real cooling-water pumps.' + TYP,
    BA + 'برج بثلاث خلايا بسحب مستحث وتدفق معاكس على حوض خرساني: غلاف ' + ltr('GRP') + '، فتحات دخول الهواء مع الحشوة خلفها، مداخن المراوح مع المراوح وصناديق التروس وأعمدة الإدارة ومحركات ' + ltr('Ex') + '، درج وحواجز سطح المراوح، ثلاث مضخات تدوير في حفرة مع صماماتها، مجمع المياه الساخنة، وحدة حقن المواد الكيميائية، سلم كابلات، صناديق توصيل ' + ltr('Ex e') + ' ومحطات أزرار محلية. المضخات مرسومة أصغر من مضخات مياه التبريد الحقيقية.' + TYPA],
}

export const FAM_CAD: Record<string, CadModel> = {
  gbox: {
    url: 'models/cad/gbox-261609.glb.json',
    t: ['Detailed model: GboX 260 × 160 × 90 mm', 'نموذج تفصيلي: ' + ltr('GboX 260 × 160 × 90 mm')],
    note: ['Built in Claude 3D Builds at the catalogue outside size (GBX 261609: 260 × 160 × 90 mm, fixing centres 240 × 110 mm, 214 mm rail). Wall thickness, corners, terminals and glands are approximate, for illustration. Drag to turn.',
      'بُني في Claude 3D Builds بالمقاس الخارجي من الكتالوج (' + ltr('GBX 261609: 260 × 160 × 90 mm') + '، مراكز التثبيت ' + ltr('240 × 110 mm') + '، قضيب ' + ltr('214 mm') + '). سماكة الجدران والزوايا والأطراف والغدد تقديرية للتوضيح. اسحب للتدوير.'],
  },
}

const MOD = (code: string, sz: string, pg: string, extra: [string, string]): Tx => [
  `Built in Claude 3D Builds at the catalogue outside size (${code}: ${sz}, catalogue page ${pg}). ${extra[0]} Drag to turn.`,
  `بُني في Claude 3D Builds بالمقاس الخارجي من الكتالوج (${ltr(code + ': ' + sz)}، صفحة ${pg}). ${extra[1]} اسحب للتدوير.`]
const ttl = (n: string): Tx => ['Detailed model: ' + n, 'نموذج تفصيلي: ' + ltr(n)]
Object.assign(FAM_CAD, {
  ghg7: { url: 'models/cad/ghg7-72100.glb.json', t: ttl('GHG 721 00, 165 × 165 × 131.5 mm'),
    note: MOD('GHG 721 00', '165 × 165 × 131.5 mm, fixing centres 152 × 141 mm', '10', ['Body and lid depth split, walls, terminals and glands are approximate, for illustration.', 'تقسيم عمق الجسم والغطاء والجدران والأطراف والغدد تقديرية للتوضيح.']) },
  ghg793: { url: 'models/cad/ghg793-72300.glb.json', t: ttl('GHG 723 00, 220 × 120 × 80 mm'),
    note: MOD('GHG 723 00', '220 × 120 × 80 mm, fixing centres 204 × 78 mm', '203', ['Wall thickness, rail, terminals, glands and earth studs are approximate, for illustration.', 'سماكة الجدران والقضيب والأطراف والغدد ومسامير التأريض تقديرية للتوضيح.']) },
  excell: { url: 'models/cad/excell-303015.glb.json', t: ttl('Ex-CELL 30/30/15, 305 × 305 × 152 mm'),
    note: MOD('Ex-CELL 30/30/15, XLHS13030150', '305 × 305 × 152 mm, fixing centres 203 × 361 mm', '216', ['Sheet thickness, hinges, lock, brackets, terminals and glands are approximate, for illustration.', 'سماكة الصاج والمفصلات والقفل والحوامل والأطراف والغدد تقديرية للتوضيح.']) },
  ejb: { url: 'models/cad/ejb-121206.glb.json', t: ttl('EJB121206, 433.4 × 433.4 × 225.4 mm'),
    note: MOD('EJB121206', '433.4 × 433.4 × 225.4 mm, nominal inside 12 × 12 × 6 in', '5', ['Flange and wall thickness, cover bolt size, hub positions and mounting bars are approximate; conduit entries are made to order.', 'سماكة الشفة والجدران ومقاس براغي الغطاء ومواضع المداخل وقضبان التثبيت تقديرية؛ مداخل المواسير حسب الطلب.']) },
  ntb: { url: 'models/cad/ntb-4.glb.json', t: ttl('N-TB 4, 306 × 306 × 160 mm'),
    note: MOD('N-TB 4, NXTS13030160', '306 × 306 × 160 mm', '212', ['Sheet thickness, bracket fixing centres, hinges, lock, rails, terminals and glands are approximate, for illustration.', 'سماكة الصاج ومراكز تثبيت الحوامل والمفصلات والقفل والقضبان والأطراف والغدد تقديرية للتوضيح.']) },
  stb: { url: 'models/cad/stb-4.glb.json', t: ttl('S-TB 4, 250 × 250 × 120 mm'),
    note: MOD('S-TB 4, STBS1252512', '250 × 250 × 120 mm', '222', ['Sheet thickness, lid depth, screws, rails, terminals, glands and lugs are approximate; entries are drilled to order.', 'سماكة الصاج وعمق الغطاء والبراغي والقضبان والأطراف والغدد والحوامل تقديرية؛ المداخل تُثقب حسب الطلب.']) },
  ghg600: { url: 'models/cad/ghg600-size3.glb.json', t: ttl('GHG 600 size 3 (GRP), 271 × 544 × 136 mm'),
    note: MOD('GHG 600 size 3', '271 × 544 × 136 mm, 285 mm over the lugs, fixing centres 247 × 520 mm, 2 mounting areas', '2', ['Shown empty with two 213 mm rails. Body and lid depth split, walls, screws, lugs and the mounting plate are approximate; sizes 1, 2 and 4 differ.', 'معروض فارغًا بقضيبين ' + ltr('213 mm') + '. تقسيم عمق الجسم والغطاء والجدران والبراغي والحوامل ولوحة التركيب تقديرية؛ المقاسات 1 و2 و4 مختلفة.']) },
  ghg64: { url: 'models/cad/ghg64-size5.glb.json', t: ttl('GHG 64 size 5, 320 × 320 × 284 mm'),
    note: MOD('GHG 64 size 5, GHG 640 1905 R02XX', '320 × 320 × 284 mm', '597', ['Flange, wall, rib and lug sizes, bolt size and positions, and the entries are approximate; entries are made to order and the model does not change for the IIB, H2, hinge or IP66 options.', 'مقاسات الشفة والجدران والأضلاع والحوامل ومقاس البراغي ومواضعها والمداخل تقديرية؛ المداخل حسب الطلب ولا يتغير النموذج لخيارات ' + ltr('IIB, H2') + ' أو المفصلة أو ' + ltr('IP66') + '.']) },
  ghg600m: { url: 'models/cad/ghg600m-size2.glb.json', t: ttl('GHG 600 metal size 2, 312.5 × 312.5 × 153 mm'),
    note: MOD('GHG 600 metal size 2', '312.5 × 312.5 × 153 mm, 392.5 mm over the lugs, fixing centres 362.5 × 247 mm', '4', ['Shown in the window version from the catalogue photo; this row has more than one part number, so the model is not any one of them. Body and lid depth split, sheet thickness, window, lugs, glands and earth stud position are approximate.', 'معروض بنسخة النافذة كما في صورة الكتالوج؛ لهذا الصف أكثر من رقم قطعة، لذا لا يمثل النموذج رقمًا بعينه. تقسيم عمق الجسم والغطاء وسماكة الصفيح والنافذة والحوامل والجلندات وموضع مسمار التأريض تقديرية.']) },
  ghg66: { url: 'models/cad/ghg66-5.glb.json', t: ttl('GHG 66/67 size 5, 430 × 456 × 327 mm'),
    note: MOD('GHG 66/67 size 5 (part number on request)', '430 × 456 × 327 mm, fixing centres 405 × 430 mm', '6', ['Shown empty with a blank round cover and blank entry plates. Frame depth, opening, walls, plates, screws and cover shape are approximate; other sizes differ.', 'معروض فارغًا بغطاء دائري مصمت وألواح مداخل مصمتة. عمق الإطار والفتحة والجدران والألواح والبراغي وشكل الغطاء تقديرية؛ المقاسات الأخرى مختلفة.']) },
  ghg41: { url: 'models/cad/ghg41-41182.glb.json', t: ttl('GHG 411 82 control station, 85 × 125 × 77.5 mm'),
    note: MOD('GHG 411 82', '85 × 125 × 77.5 mm, fixing centres 75 × 92 mm, 2 mounting areas', '277', ['Moulded plastic (polyamide). Shown with a pushbutton and a red pilot lamp as in the catalogue photo; this row has many part numbers, so the model is not any one of them. Body and lid split, screws, operator sizes, positions and the single gland are approximate; no contact blocks inside.', 'بلاستيك مصبوب (بولي أميد). معروض بزر ضغط ومصباح إشارة أحمر كما في صورة الكتالوج؛ لهذا الصف أرقام قطع كثيرة، لذا لا يمثل النموذج رقمًا بعينه. تقسيم الجسم والغطاء والبراغي ومقاسات المشغلات ومواضعها والجلند الواحد تقديرية؛ لا توجد وحدات تلامس بالداخل.']) },
  ghg414: { url: 'models/cad/ghg414-41481.glb.json', t: ttl('GHG 414 81 control station, 140 × 166 × 76 mm'),
    note: MOD('GHG 414 81', '140 × 166 × 76 mm, 148 mm over the fixing lugs, fixing centres 87.5 × 214 mm, 2 mounting areas, 3 × M20 entries', '296', ['Stainless steel. Shown with a double pushbutton and an emergency stop as in the catalogue photo; this row has many part numbers, so the model is not any one of them. Body and cover split, screws, operator sizes, brackets and glands are approximate; no earth stud or contacts shown.', 'فولاذ مقاوم للصدأ. معروض بزر ضغط مزدوج وزر طوارئ كما في صورة الكتالوج؛ لهذا الصف أرقام قطع كثيرة، لذا لا يمثل النموذج رقمًا بعينه. تقسيم الجسم والغطاء والبراغي ومقاسات المشغلات والحوامل والجلندات تقديرية؛ لا يظهر مسمار التأريض ولا وحدات التلامس.']) },
  ghg413: { url: 'models/cad/ghg413-41384.glb.json', t: ttl('GHG 413 84 control station, 120 × 122 × 81 mm'),
    note: MOD('GHG 413 84', '120 × 122 × 81 mm, fixing centres 82 × 106 mm, 2 mounting areas', '290', ['Light alloy. Shown with a double pushbutton and an emergency stop as in the catalogue photo; this row has many part numbers, so the model is not any one of them. Body and lid split, screws, operator sizes, glands and earth stud are approximate.', 'سبيكة خفيفة. معروض بزر ضغط مزدوج وزر طوارئ كما في صورة الكتالوج؛ لهذا الصف أرقام قطع كثيرة، لذا لا يمثل النموذج رقمًا بعينه. تقسيم الجسم والغطاء والبراغي ومقاسات المشغلات والجلندات ومسمار التأريض تقديرية.']) },
} satisfies Record<string, CadModel>)

ALT_CAD.push({
  shape: 'reactor', match: /fcc|fluid catalytic/i, url: 'models/fcc.glb.json', view: [0.8, 0.45, 1.2],
  t: ['Detailed model: FCC converter', 'نموذج تفصيلي: محوّل التكسير الحفزي المميع'],
  note: [B + 'Regenerator about 12 m across and reactor-stripper in a braced structure about 54 m high, external riser, standpipes with slide valves and hydraulic actuators, flue gas line to a third-stage separator, power-recovery expander and CO boiler with a 62 m stack, main air blower, catalyst hoppers, stair tower, cable ladder and Ex junction boxes. Cyclones and refractory lining are not modelled.' + TYP,
    BA + 'مُجدِّد بقطر نحو ' + ltr('12 m') + ' ومفاعل مع مُجرِّد في هيكل مدعّم بارتفاع نحو ' + ltr('54 m') + '، أنبوب صاعد خارجي، أنابيب نزول مع صمامات منزلقة ومشغلات هيدروليكية، خط غاز المداخن إلى فاصل المرحلة الثالثة، توربين استرجاع الطاقة وغلاية ' + ltr('CO') + ' مع مدخنة ' + ltr('62 m') + '، نافخ الهواء الرئيسي، صوامع المحفز، برج درج، سلم كابلات وصناديق توصيل ' + ltr('Ex') + '. السيكلونات والبطانة الحرارية غير مرسومة.' + TYPA],
})

ALT_CAD.push({
  shape: 'gt', match: /emergency generator/i, url: 'models/edg.glb.json', view: [0.8, 0.5, 1.1],
  t: ['Detailed model: emergency diesel generator', 'نموذج تفصيلي: مولد الديزل للطوارئ'],
  note: [B + 'Acoustic enclosure about 12 × 3 × 3.5 m on plinths with radiator and intake louvres, doors and steps, roof silencer and stack with spark arrestor, roof handrail and ladder, bunded day tank and transfer pump, separate bulk fuel tank, control and battery panels under a canopy, cable trench to an Ex junction box, earthing and lighting. The engine and alternator inside are not drawn.' + TYP,
    BA + 'حاوية صوتية بنحو ' + ltr('12 × 3 × 3.5 m') + ' على قواعد مع فتحات المبرد والهواء، أبواب ودرجات، كاتم ومدخنة على السطح مع مانع الشرر، درابزين وسلم السطح، خزان يومي داخل حوض مع مضخة نقل، خزان وقود رئيسي منفصل، لوحتا التحكم والبطاريات تحت مظلة، خندق كابلات إلى صندوق توصيل ' + ltr('Ex') + '، تأريض وإنارة. المحرك والمولد في الداخل غير مرسومين.' + TYPA],
})

ALT_CAD.push({
  shape: 'flare', match: /boom/i, url: 'models/flareboom.glb.json', view: [0.9, 0.45, 1.1],
  t: ['Detailed model: offshore flare boom', 'نموذج تفصيلي: ذراع الشعلة البحري'],
  note: [B + 'Lattice truss boom about 60 m long at 45° from a platform corner, pinned root pedestals, backstays and knee struts, HP and LP flare headers to two tips with windshields and pilots, tip platform with obstruction lights, inclined walkway, pilot gas and ignition lines, ignition panel, cable ladder and Ex junction boxes. The platform is shown as a small deck corner on legs.' + TYP,
    BA + 'ذراع شبكي بطول نحو ' + ltr('60 m') + ' بزاوية ' + ltr('45°') + ' من ركن المنصة، قواعد تثبيت بمفصلات، شدادات ودعامات، مجمعا الشعلة للضغط العالي والمنخفض إلى رأسين مع واقيات الرياح والشعلات الدليلية، منصة الرأس مع أضواء التحذير، ممر مائل، خطوط غاز الإشعال، لوحة الإشعال، سلم كابلات وصناديق توصيل ' + ltr('Ex') + '. تظهر المنصة كركن سطح صغير على أرجل.' + TYPA],
})

ALT_CAD.push({
  shape: 'furnace', match: /sulfur|claus/i, url: 'models/sru.glb.json', view: [0.8, 0.5, 1.1],
  t: ['Detailed model: Claus sulfur recovery unit', 'نموذج تفصيلي: وحدة استرجاع الكبريت (كلاوس)'],
  note: [B + 'Reaction furnace with burner and air blower, waste heat boiler and steam drum, three catalytic converters with reheaters and sulfur condensers, rundown lines and seal pots to a covered sulfur pit, tail gas incinerator with a 55 m stack, amine regenerator column, pipe rack with cable tier, cable ladder, Ex e junction boxes and H2S detectors. Refractory, tubes and catalyst beds are not drawn; jacketed lines are shown as plain lines.' + TYP,
    BA + 'فرن التفاعل مع الحارق ونافخ الهواء، غلاية استرجاع الحرارة وأسطوانة البخار، ثلاثة محولات حفزية مع مسخنات ومكثفات الكبريت، خطوط التصريف وأوعية الختم إلى حفرة كبريت مغطاة، محرقة الغاز المتبقي مع مدخنة ' + ltr('55 m') + '، عمود تجديد الأمين، رف أنابيب مع طبقة كابلات، سلم كابلات، صناديق توصيل ' + ltr('Ex e') + ' وكواشف ' + ltr('H2S') + '. الحراريات والأنابيب الداخلية وطبقات المحفز غير مرسومة؛ والخطوط المغلفة معروضة كخطوط عادية.' + TYPA],
})

ALT_CAD.push({
  shape: 'furnace', match: /hydrogen|smr|steam methane/i, url: 'models/smr.glb.json', view: [0.8, 0.5, 1.1],
  t: ['Detailed model: steam methane reformer', 'نموذج تفصيلي: فرن إصلاح الميثان بالبخار'],
  note: [B + 'Top-fired reformer box about 25 × 12 m with 160 catalyst tube ends, inlet and outlet pigtails and headers, 100 roof burners with air ducts and fuel gas, convection section with steam drum, process gas boiler, induced draft fan and 45 m stack, PSA unit with ten adsorbers and a valve skid, walkways, stair tower, cable tray and Ex e junction boxes. Refractory, convection coils and the tubes inside the box are not drawn.' + TYP,
    BA + 'فرن إصلاح بإشعال علوي بنحو ' + ltr('25 × 12 m') + ' مع أطراف 160 أنبوب محفز، الأنابيب المرنة والمجمعات عند الدخول والخروج، 100 حارق على السطح مع مجاري الهواء وغاز الوقود، قسم الحمل الحراري مع أسطوانة البخار، غلاية الغاز، مروحة السحب ومدخنة ' + ltr('45 m') + '، وحدة ' + ltr('PSA') + ' بعشرة أوعية امتزاز ووحدة صمامات، ممرات، برج درج، مجرى كابلات وصناديق توصيل ' + ltr('Ex e') + '. الحراريات وملفات الحمل والأنابيب داخل الفرن غير مرسومة.' + TYPA],
})

