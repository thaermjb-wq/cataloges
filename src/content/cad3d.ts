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

ALT_CAD.push({
  shape: 'furnace', match: /cracking|cracker|ethylene/i, url: 'models/cracker.glb.json', view: [0.9, 0.5, 1.1],
  t: ['Detailed model: steam cracking furnace', 'نموذج تفصيلي: فرن التكسير بالبخار'],
  note: [B + 'Radiant firebox about 20 × 4 × 15 m with floor and wall burners and peep doors, convection section with soot blowers, eight transfer line exchangers and a steam drum on the roof, induced draft fan and stack to 56 m, walkways at four levels, stair tower, feed, steam, cracked gas and fuel gas piping, burner management panel, cable tray and Ex e junction boxes. Refractory and radiant coils inside the box are not drawn.' + TYP,
    BA + 'صندوق الإشعاع بنحو ' + ltr('20 × 4 × 15 m') + ' مع حوارق أرضية وجدارية وفتحات مراقبة، قسم الحمل مع منافخ السخام، ثمانية مبادلات خط النقل وأسطوانة بخار على السطح، مروحة السحب ومدخنة حتى ' + ltr('56 m') + '، ممرات على أربعة مستويات، برج درج، أنابيب التغذية والبخار والغاز المكسر وغاز الوقود، لوحة إدارة الحوارق، مجرى كابلات وصناديق توصيل ' + ltr('Ex e') + '. الحراريات والملفات داخل الصندوق غير مرسومة.' + TYPA],
})

ALT_CAD.push({
  shape: 'coldbox', match: /liquefaction|cryogenic heat|main cryogenic|mche|mchx/i, url: 'models/mchx.glb.json', view: [0.8, 0.5, 1.1],
  t: ['Detailed model: main cryogenic heat exchanger', 'نموذج تفصيلي: المبادل الحراري المبرد الرئيسي'],
  note: [B + 'Coil-wound exchanger shell about 50 m tall on a fireproofed skirt, inside a braced steel tower with eight deck levels, stair and caged ladders; insulated feed gas, mixed refrigerant and LNG rundown lines to a two-tier pipe rack, Joule-Thomson valve station at grade, cable ladder riser and Ex e junction boxes. The coil bundles inside the shell are not drawn.' + TYP,
    BA + 'غلاف مبادل ملفوف بارتفاع نحو ' + ltr('50 m') + ' على تنورة مقاومة للحريق، داخل برج فولاذي مدعم بثمانية طوابق ودرج وسلالم بأقفاص؛ خطوط معزولة لغاز التغذية وسائل التبريد المختلط و' + ltr('LNG') + ' إلى رف أنابيب بطبقتين، محطة صمامات جول-طومسون على الأرض، صاعد سلم كابلات وصناديق توصيل ' + ltr('Ex e') + '. حزم الملفات داخل الغلاف غير مرسومة.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /lifeboat|escape route/i, url: 'models/boats.glb.json', view: [0.9, 0.5, 1.1],
  t: ['Detailed model: lifeboat station and escape route', 'نموذج تفصيلي: محطة قوارب النجاة ومسار الهروب'],
  note: [B + 'Two enclosed lifeboats about 8.5 m long in gravity davits with winches, embarkation deck with yellow handrails, green escape route markings and muster point signs, life raft canisters on a cradle, escape stair to a lower deck, Ex emergency lights and an Ex e junction box. Boat interiors and propulsion are not drawn.' + TYP,
    BA + 'قاربا نجاة مغلقان بطول نحو ' + ltr('8.5 m') + ' على روافع جاذبية مع ونشات، سطح الصعود مع درابزين أصفر، علامات مسار الهروب الخضراء ولافتات نقطة التجمع، حاويات طوافات النجاة على مهد، درج هروب إلى سطح سفلي، إنارة طوارئ ' + ltr('Ex') + ' وصندوق توصيل ' + ltr('Ex e') + '. التصميم الداخلي للقوارب والدفع غير مرسومين.' + TYPA],
})

ALT_CAD.push({
  shape: 'reactor', match: /polymer|\bpe\b|\bpp\b/i, url: 'models/poly.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: polymer plant reactor section", "نموذج تفصيلي: قسم مفاعل مصنع البوليمر"],
  note: [B + "Gas-phase fluidised-bed reactor with an expanded top in a braced steel structure with five decks, cycle gas cooler and compressor, product discharge vessels and purge bin, extruder building with two pellet silos, pipe rack with cable ladder and Ex e junction boxes. Vessel internals and the extruder inside the building are not drawn." + TYP,
    BA + 'مفاعل طبقة مميعة بالطور الغازي بقمة متسعة داخل هيكل فولاذي مدعم بخمسة طوابق، مبرد وضاغط غاز الدورة، أوعية تفريغ المنتج وصومعة التطهير، مبنى البثق مع صومعتي حبيبات، رف أنابيب مع سلم كابلات وصناديق توصيل ' + ltr('Ex e') + '. الأجزاء الداخلية للأوعية والباثق داخل المبنى غير مرسومة.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /crane/i, url: 'models/crane.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: offshore pedestal crane", "نموذج تفصيلي: رافعة القاعدة البحرية"],
  note: [B + "Pedestal crane on a platform deck: 3 m pedestal with ring platform, slew bearing, machinery house with cab and counterweight, A-frame gantry, 36 m lattice boom with hoist ropes and hook block, boom rest, laydown area with yellow markings, Ex floodlights and an Ex e junction box. Winches inside the house are not drawn; ropes are straight rods." + TYP,
    BA + 'رافعة قاعدة على سطح منصة: قاعدة ' + ltr('3 m') + ' مع منصة دائرية، محمل الدوران، غرفة الماكينات مع الكابينة والثقل الموازن، إطار ' + ltr('A') + '، ذراع شبكي ' + ltr('36 m') + ' مع حبال الرفع وكتلة الخطاف، مسند الذراع، منطقة تنزيل بعلامات صفراء، كشافات ' + ltr('Ex') + ' وصندوق توصيل ' + ltr('Ex e') + '. الونشات داخل الغرفة غير مرسومة؛ والحبال قضبان مستقيمة.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /helideck/i, url: 'models/helideck.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: offshore helideck", "نموذج تفصيلي: مهبط الطائرات العمودية البحري"],
  note: [B + "Octagonal helideck about 22 m across on columns and raking braces off the top of a living quarters block, perimeter safety net shelf, perimeter lights and floodlights, painted touchdown circle and H, two access stairs, foam and water fire monitors, windsock and Ex e junction boxes. Markings follow no regulator's dimensions; the net is shown as a flat plate." + TYP,
    BA + 'مهبط مثمن بعرض نحو ' + ltr('22 m') + ' على أعمدة ودعامات مائلة فوق كتلة السكن، رف شبكة الأمان المحيطية، أضواء المحيط والكشافات، دائرة الهبوط وحرف ' + ltr('H') + ' مرسومة، درجان للوصول، مدفعا رغوة وماء، كم الرياح وصناديق توصيل ' + ltr('Ex e') + '. العلامات لا تتبع أبعاد أي جهة تنظيمية؛ والشبكة معروضة كلوح مسطح.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /floodlight|lighting/i, url: 'models/mast.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: area floodlight mast", "نموذج تفصيلي: صاري الإنارة الكاشفة"],
  note: [B + "20 m tapered octagonal mast on a concrete plinth, head ring with six generic Ex LED floodlights, service platform with handrail, caged ladder, and at the base an Ex isolator, Ex socket box and Ex junction box with the incoming cable duct. A fixed-ladder mast is shown; lowering-winch masts are also used." + TYP,
    BA + 'صاري مثمن مستدق بارتفاع ' + ltr('20 m') + ' على قاعدة خرسانية، حلقة علوية بستة كشافات ' + ltr('LED Ex') + ' عامة، منصة خدمة بدرابزين، سلم بقفص، وعند القاعدة عازل ' + ltr('Ex') + ' وعلبة مقبس ' + ltr('Ex') + ' وصندوق توصيل ' + ltr('Ex') + ' مع مجرى الكابل الداخل. يظهر صاري بسلم ثابت؛ وتُستخدم أيضاً صواري بونش إنزال.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /fire monitor|foam/i, url: 'models/firemon.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: fire monitor tower", "نموذج تفصيلي: برج مدفع الإطفاء"],
  note: [B + "15 m braced steel tower on a jetty deck with a grated platform and caged ladder, remote-controlled water and foam monitor with Ex slew and elevation drives, red fire water riser from the ring main with valves, foam concentrate tank and proportioner, Ex local control station and Ex junction boxes. Foam pump, deluge valve and hose reels are not drawn." + TYP,
    BA + 'برج فولاذي مدعم بارتفاع ' + ltr('15 m') + ' على سطح الرصيف مع منصة شبكية وسلم بقفص، مدفع ماء ورغوة يُتحكم به عن بعد بمحركات ' + ltr('Ex') + ' للدوران والارتفاع، صاعد مياه الإطفاء الأحمر من الحلقة الرئيسية مع الصمامات، خزان مركز الرغوة والمُناسِب، محطة تحكم محلية ' + ltr('Ex') + ' وصناديق توصيل ' + ltr('Ex') + '. مضخة الرغوة وصمام الغمر وبكرات الخراطيم غير مرسومة.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /mooring hook/i, url: 'models/hooks.glb.json', view: [0.7, 0.55, 0.8],
  t: ["Detailed model: quick-release mooring hooks", "نموذج تفصيلي: خطافات الربط سريعة الفك"],
  note: [B + "Concrete mooring dolphin on piles with fenders, a triple quick-release hook unit on a slewing base with release lever and load-cell pins, electric capstan with Ex motor, bollard, grated catwalk with handrails, and Ex junction boxes for load monitoring and capstan supply. The release mechanism is shown as a closed housing." + TYP,
    BA + 'دلفين ربط خرساني على ركائز مع مصدات، وحدة ثلاثية من خطافات الفك السريع على قاعدة دوارة مع ذراع الفك ومسامير خلايا الحمل، ونش كهربائي بمحرك ' + ltr('Ex') + '، عمود ربط، ممر شبكي بدرابزين، وصناديق توصيل ' + ltr('Ex') + ' لمراقبة الحمل وتغذية الونش. آلية الفك معروضة كغلاف مغلق.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /produced water/i, url: 'models/pwt.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: produced water treatment package", "نموذج تفصيلي: وحدة معالجة المياه المصاحبة"],
  note: [B + "Three hydrocyclone vessels on a skid, degasser drum with platform and caged ladder, four-cell induced gas flotation tank with rotor drives, skimmer and walkway, transfer pumps, oil-in-water analyser cabinet, pipe rack stub with cable ladder and Ex e junction boxes. Hydrocyclone liners and flotation internals are not drawn." + TYP,
    BA + 'ثلاثة أوعية فصل دوامي على قاعدة، أسطوانة نزع الغاز مع منصة وسلم بقفص، خزان تعويم بالغاز من أربع خلايا مع محركات الدوارات والقاشطة والممر، مضخات النقل، خزانة محلل الزيت في الماء، جزء من رف الأنابيب مع سلم كابلات وصناديق توصيل ' + ltr('Ex e') + '. البطانات الداخلية وأجزاء التعويم الداخلية غير مرسومة.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /vapou?r recovery/i, url: 'models/vru.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: vapour recovery unit", "نموذج تفصيلي: وحدة استرجاع الأبخرة"],
  note: [B + "Tank vent lines with flame arrestors to a vent header, suction scrubber, screw compressor skid with Ex d motor, lube oil separator and cooler, small air-cooled aftercooler, discharge separator with pressure control valve, control panel shelter, cable ladder and Ex e junction boxes. Compressor rotors and vessel internals are not drawn." + TYP,
    BA + 'خطوط تنفيس الخزانات مع مانعات اللهب إلى مجمع التنفيس، وعاء غسل السحب، قاعدة ضاغط لولبي بمحرك ' + ltr('Ex d') + '، فاصل ومبرد زيت التزييت، مبرد لاحق صغير بالهواء، فاصل التصريف مع صمام التحكم بالضغط، غرفة لوحة التحكم، سلم كابلات وصناديق توصيل ' + ltr('Ex e') + '. دوارات الضاغط والأجزاء الداخلية للأوعية غير مرسومة.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /wellhead control/i, url: 'models/whcp.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: wellhead control panel", "نموذج تفصيلي: لوحة التحكم برأس البئر"],
  note: [B + "Stainless hydraulic panel cabinet on a skid with gauges, valve knobs and ESD button on the doors, hydraulic power unit with two Ex d motor pumps and reservoir, accumulator rack, stainless tubing to a grade tray, sunshade canopy and an Ex e junction box. The cabinet inside is not drawn; tubing stops short of the wellheads." + TYP,
    BA + 'خزانة لوحة هيدروليكية من الفولاذ المقاوم للصدأ على قاعدة مع عدادات ومقابض صمامات وزر إيقاف طوارئ على الأبواب، وحدة قدرة هيدروليكية بمضختين بمحركات ' + ltr('Ex d') + ' وخزان، رف المراكم، أنابيب دقيقة إلى مجرى أرضي، مظلة وصندوق توصيل ' + ltr('Ex e') + '. داخل الخزانة غير مرسوم؛ والأنابيب تتوقف قبل رؤوس الآبار.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /chemical injection/i, url: 'models/chem.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: chemical injection skid", "نموذج تفصيلي: وحدة حقن المواد الكيميائية"],
  note: [B + "Bunded skid with three stainless chemical day tanks, diaphragm dosing pumps with Ex d motors, calibration pots, discharge manifold with relief valve, sunshade canopy, Ex e junction box and an Ex local control station." + TYP,
    BA + 'قاعدة محاطة بحاجز مع ثلاثة خزانات يومية للمواد الكيميائية من الفولاذ المقاوم للصدأ، مضخات جرعات غشائية بمحركات ' + ltr('Ex d') + '، أوعية المعايرة، مجمع التصريف مع صمام الأمان، مظلة، صندوق توصيل ' + ltr('Ex e') + ' ومحطة تحكم محلية ' + ltr('Ex') + '.' + TYPA],
})

ALT_CAD.push({
  shape: 'skid', match: /utilit/i, url: 'models/util.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: utilities skid: air and nitrogen", "نموذج تفصيلي: وحدة المرافق: الهواء والنيتروجين"],
  note: [B + "Instrument air compressor package, air receiver, twin-tower desiccant dryer with filters, nitrogen membrane rack and receiver, small fuel gas filter skid, single-line piping, cable ladder and Ex e junction boxes. Potable water and chemical systems named for this unit are not drawn." + TYP,
    BA + 'وحدة ضاغط هواء الأجهزة، خزان الهواء، مجفف بالمادة المجففة ببرجين مع المرشحات، رف أغشية النيتروجين وخزانه، قاعدة صغيرة لمرشح غاز الوقود، أنابيب مبسطة، سلم كابلات وصناديق توصيل ' + ltr('Ex e') + '. أنظمة مياه الشرب والمواد الكيميائية المذكورة لهذه الوحدة غير مرسومة.' + TYPA],
})

ALT_CAD.push({
  shape: 'bldg', match: /accommodation|living quarters|temporary refuge/i, url: 'models/lq.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: offshore accommodation block", "نموذج تفصيلي: كتلة السكن البحرية"],
  note: [B + "Five-storey living quarters module on a platform deck with a two-storey temporary refuge and airlock, two open stair towers, painted muster area, roof air-handling units, intake hoods and telecom mast, Ex bulkhead fittings, floodlights and Ex e junction boxes. The helideck and lifeboat station are separate models; the module has no interior." + TYP,
    BA + 'وحدة سكن من خمسة طوابق على سطح المنصة مع ملجأ مؤقت من طابقين وغرفة عازلة، برجا درج مفتوحان، منطقة تجمع مرسومة، وحدات معالجة الهواء على السطح، فتحات السحب وصاري الاتصالات، وحدات إنارة ' + ltr('Ex') + '، كشافات وصناديق توصيل ' + ltr('Ex e') + '. المهبط ومحطة قوارب النجاة نموذجان منفصلان؛ والوحدة بلا تصميم داخلي.' + TYPA],
})

ALT_CAD.push({
  shape: 'bldg', match: /workshop|warehouse|laborator/i, url: 'models/ws.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: workshop, warehouse and laboratory", "نموذج تفصيلي: الورشة والمستودع والمختبر"],
  note: [B + "Portal-frame steel workshop about 36 × 20 m with roller shutters and an overhead crane seen through the open door, workbenches and machine tools, adjoining laboratory block with fume extract stacks, pallet racking in the yard and 10 m lighting poles. This is a safe area, so ordinary (not Ex) lighting is shown." + TYP,
    BA + 'ورشة بهيكل فولاذي بنحو ' + ltr('36 × 20 m') + ' مع أبواب لفافة ورافعة علوية تظهر من الباب المفتوح، طاولات عمل وآلات، مبنى مختبر ملاصق مع مداخن سحب الأبخرة، رفوف منصات في الساحة وأعمدة إنارة ' + ltr('10 m') + '. هذه منطقة آمنة، لذا تظهر إنارة عادية وليست ' + ltr('Ex') + '.' + TYPA],
})

ALT_CAD.push({
  shape: 'reactor', match: /catalytic reformer|ccr/i, url: 'models/ccr.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: CCR catalytic reformer", "نموذج تفصيلي: وحدة الإصلاح الحفزي المستمر (CCR)"],
  note: [B + "Four reactors stacked in a braced frame with platforms, catalyst regenerator on a 26 m tower with lift pots and lift lines, four-cell interheater with floor burners and a 45 m stack, insulated transfer lines, feed/effluent exchanger, separator, recycle compressor, pipe rack with cable ladder and Ex e junction boxes. Catalyst beds, heater coils and the reactor-to-heater return lines are not drawn." + TYP,
    BA + 'أربعة مفاعلات مكدسة في هيكل مدعم مع منصات، مجدد المحفز على برج ' + ltr('26 m') + ' مع أوعية ورفع وخطوط رفع المحفز، مسخن بيني من أربع خلايا بحوارق أرضية ومدخنة ' + ltr('45 m') + '، خطوط نقل معزولة، مبادل التغذية والمخرج، فاصل، ضاغط إعادة التدوير، رف أنابيب مع سلم كابلات وصناديق توصيل ' + ltr('Ex e') + '. طبقات المحفز وملفات المسخن وخطوط العودة غير مرسومة.' + TYPA],
})

ALT_CAD.push({
  shape: 'bldg', match: /fire ?water pump/i, url: 'models/fwph.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: fire water pump house", "نموذج تفصيلي: غرفة مضخات مياه الإطفاء"],
  note: [B + "Steel-clad pump house about 12 × 8 m with roll-up door, louvres and roof ventilators, open canopy over a diesel-driven and an electric main fire pump set and a jockey pump, red suction, discharge and test headers with valves, ring main stub, exhaust silencer, bunded diesel day tank, pump controllers, Ex LED floodlights and Ex e junction boxes. Pumps and engine are block shapes; the building has no interior." + TYP,
    BA + 'غرفة مضخات مكسوة بالفولاذ بنحو ' + ltr('12 × 8 m') + ' مع باب لفاف وفتحات تهوية ومراوح سقف، مظلة مفتوحة فوق مجموعة مضخة إطفاء رئيسية بمحرك ديزل وأخرى كهربائية ومضخة تعويض، مجمعات السحب والتصريف والاختبار الحمراء مع الصمامات، بداية الحلقة الرئيسية، كاتم العادم، خزان ديزل يومي داخل حاجز، لوحات تحكم المضخات، كشافات ' + ltr('LED Ex') + ' وصناديق توصيل ' + ltr('Ex e') + '. المضخات والمحرك أشكال مبسطة؛ والمبنى بلا تصميم داخلي.' + TYPA],
})

ALT_CAD.push({
  shape: 'bldg', match: /instrument|battery|telecom/i, url: 'models/ier.glb.json', view: [0.9, 0.5, 1.1],
  t: ["Detailed model: instrument, battery and telecom room", "نموذج تفصيلي: غرفة الأجهزة والبطاريات والاتصالات"],
  note: [B + "A60-style steel module about 9 × 4 × 3.5 m on a skid on a platform deck, airlock lobby and emergency door with steps, roof HVAC unit with fire dampers, battery room extract fan, 6 m telecom mast with antennas and dish, cable transit frames with a ladder-type cable tray, Ex LED floodlights and Ex e junction boxes. Insulation and interior are not drawn." + TYP,
    BA + 'وحدة فولاذية بنمط ' + ltr('A60') + ' بنحو ' + ltr('9 × 4 × 3.5 m') + ' على قاعدة فوق سطح المنصة، غرفة عازلة وباب طوارئ مع درجات، وحدة تكييف على السطح مع مخمدات الحريق، مروحة سحب غرفة البطاريات، صاري اتصالات ' + ltr('6 m') + ' مع هوائيات وطبق، إطارات عبور الكابلات مع مجرى كابلات سلمي، كشافات ' + ltr('LED Ex') + ' وصناديق توصيل ' + ltr('Ex e') + '. العزل والتصميم الداخلي غير مرسومين.' + TYPA],
})


// product models with no catalogue size table: typical proportions only
const PTYP = (x: [string, string]): Tx => [
  `Built in Claude 3D Builds with typical proportions, not catalogue dimensions; no part number, rating or certification is shown. ${x[0]} Drag to turn.`,
  `بُني في Claude 3D Builds بنسب نموذجية وليس بأبعاد الكتالوج؛ لا يظهر رقم قطعة أو تصنيف أو شهادة. ${x[1]} اسحب للتدوير.`]

// product models whose overall size comes from one catalogue row; the rest is typical
const PENV = (row: string, pg: string, x: [string, string]): Tx => [
  `Built in Claude 3D Builds. Overall size from the catalogue row ${row} (page ${pg}); inner split, fins, brackets and entries are typical. No part number, rating or certification is shown. ${x[0]} Drag to turn.`,
  `بُني في Claude 3D Builds. المقاس الكلي من صف الكتالوج ${ltr(row)} (صفحة ${pg})؛ والتقسيم الداخلي والزعانف والحوامل والمداخل نموذجية. لا يظهر رقم قطعة أو تصنيف أو شهادة. ${x[1]} اسحب للتدوير.`]

FAM_CAD["agp17"] = { url: 'models/cad/agp17-typ.glb.json', t: ttl("AGP17 Ex distribution board, typical"), note: PTYP(["Stainless body with gasket, hinged cover and handle, brass glands; inside a mounting plate, three DIN rails with generic breaker blocks, main switch, busbar and terminals, as separate parts for take-apart. No wiring.", "جسم من الفولاذ المقاوم للصدأ مع حشية وغطاء بمفصلات ومقبض وجلندات نحاسية؛ وفي الداخل لوح تركيب وثلاث قضبان DIN مع قواطع عامة ومفتاح رئيسي وقضيب توزيع وأطراف، كأجزاء منفصلة للتفكيك. بلا أسلاك."]) }

FAM_CAD["ejba"] = { url: 'models/cad/ejba-typ.glb.json', t: ttl("EJBA flameproof enclosure"), note: PENV("EJBA161608, 516 \u00d7 516 \u00d7 285 mm", "1", ["Cast body with a flame-path flange and a bolted cover, brass glands; inside two DIN rails with generic devices, busbar and terminals. Bolt count and flange width are typical, not measured.", "جسم مصبوب مع حافة مسار اللهب وغطاء مثبت بالبراغي وجلندات نحاسية؛ وفي الداخل قضيبا DIN مع أجهزة عامة وقضيب توزيع وأطراف. عدد البراغي وعرض الحافة نموذجيان وليسا مقاسين."]) }

FAM_CAD["ghg619"] = { url: 'models/cad/ghg619-typ.glb.json', t: ttl("GHG 619 Ex e distribution board, typical"), note: PTYP(["Ribbed GRP body with a window cover, gasket, hinges and plastic glands; inside two DIN rails with generic breaker blocks, main switch, busbar and terminals.", "جسم GRP مضلع مع غطاء بنافذة وحشية ومفصلات وجلندات بلاستيكية؛ وفي الداخل قضيبا DIN مع قواطع عامة ومفتاح رئيسي وقضيب توزيع وأطراف."]) }

FAM_CAD["powerplus"] = { url: 'models/cad/powerplus-typ.glb.json', t: ttl("PowerPlus explosionproof panelboard, typical"), note: PTYP(["Cast aluminium body with a flame-path flange, bolted cover, conduit hubs and external breaker operating handles; inside generic breaker blocks, busbar and terminals.", "جسم من الألمنيوم المصبوب مع حافة مسار اللهب وغطاء مثبت بالبراغي ومداخل أنابيب ومقابض تشغيل خارجية للقواطع؛ وفي الداخل قواطع عامة وقضيب توزيع وأطراف."]) }

FAM_CAD["synergex"] = { url: 'models/cad/synergex-typ.glb.json', t: ttl("SynergEX Division 2 panelboard"), note: PENV("enclosure size C, 610 \u00d7 990 \u00d7 254 mm", "2", ["Stainless body with a window door, gasket, hinges, handle and conduit hubs; inside generic breaker blocks, main switch, busbar and terminals.", "جسم من الفولاذ المقاوم للصدأ مع باب بنافذة وحشية ومفصلات ومقبض ومداخل أنابيب؛ وفي الداخل قواطع عامة ومفتاح رئيسي وقضيب توزيع وأطراف."]) }

FAM_CAD["ea"] = { url: 'models/cad/ea-typ.glb.json', t: ttl("built-in switchgear components, typical"), note: PTYP(["A demonstration DIN rail rather than one product: a miniature circuit breaker, a motor-protective circuit breaker, and a contactor with an overload relay, plus terminals.", "قضيب DIN توضيحي وليس منتجاً واحداً: قاطع دارة مصغر وقاطع حماية محرك وملامس مع مرحل حمل زائد، إضافة إلى الأطراف."]) }

FAM_CAD["ecd"] = { url: 'models/cad/ecd-typ.glb.json', t: ttl("breather and drain, typical"), note: PTYP(["Breather and drain fitted through a short piece of enclosure wall: threaded stem, hex body, locknut, sealing washer, vent element and drain flap.", "منفس وتصريف مركب عبر جزء قصير من جدار الحاوية: ساق ملولبة وجسم سداسي وصامولة قفل وحلقة إحكام وعنصر تنفيس وصمام تصريف."]) }

FAM_CAD["exko"] = { url: 'models/cad/exko-typ.glb.json', t: ttl("Ex main circuit breaker"), note: PENV("EXKO 7318, 400 A, 430 \u00d7 1056 \u00d7 329 mm", "482", ["Switch housing with round bolted cover, operating handle and position indicator, blank label plate, terminal box with lid, gland plate and generic cable glands.", "غلاف المفتاح مع غطاء دائري مثبت بالبراغي ومقبض التشغيل ومؤشر الوضع ولوحة بيانات فارغة وصندوق أطراف بغطاء ولوح الجلندات وجلندات كابلات عامة."]) }

FAM_CAD["eib"] = { url: 'models/cad/eib-typ.glb.json', t: ttl("compact explosionproof circuit breaker"), note: PENV("EIB size A, 266 \u00d7 317 \u00d7 194 mm", "1", ["Body with mounting lugs, bolted cover, side operating handle, conduit hubs top and bottom and a blank nameplate.", "جسم مع أذرع تثبيت وغطاء مثبت بالبراغي ومقبض تشغيل جانبي ومداخل أنابيب من الأعلى والأسفل ولوحة بيانات فارغة."]) }

FAM_CAD["ebmb"] = { url: 'models/cad/ebmb-typ.glb.json', t: ttl("explosionproof circuit breaker enclosure"), note: PENV("EBMBG, 375 \u00d7 998 \u00d7 260 mm", "4", ["Body with flanged bolted cover, mounting feet, operating handle with padlock hasp, conduit hubs and a blank nameplate.", "جسم مع غطاء بحافة مثبت بالبراغي وأقدام تثبيت ومقبض تشغيل مع قفل ومداخل أنابيب ولوحة بيانات فارغة."]) }




FAM_CAD["ellk"] = { url: 'models/cad/ellk-typ.glb.json', t: ttl("eLLK 92 LED linear luminaire"), note: PENV("eLLK 92 LED 800A, 1360 \u00d7 188 \u00d7 130 mm", "32\u201333", ["Housing, diffuser, LED module, clips, mounting brackets, glands and a blank label as separate parts.", "الغلاف والناشر ووحدة LED والمشابك وحوامل التثبيت والجلندات ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["exlin"] = { url: 'models/cad/exlin-typ.glb.json', t: ttl("ExLin LED linear luminaire"), note: PENV("ExLin 3L-1 / 5L-1, 770 \u00d7 201 \u00d7 115 mm", "23", ["Housing, diffuser, LED module, clips, mounting brackets, glands and a blank label as separate parts. Same typical cross-section as the other linear fittings.", "الغلاف والناشر ووحدة LED والمشابك وحوامل التثبيت والجلندات ولوحة بيانات فارغة كأجزاء منفصلة. نفس المقطع النموذجي لوحدات الإنارة الخطية الأخرى."]) }

FAM_CAD["hll"] = { url: 'models/cad/hll-typ.glb.json', t: ttl("HLL LED linear luminaire"), note: PENV("HLL / NHLL 2 series, 735 \u00d7 180 \u00d7 130 mm", "19, 75", ["Housing, diffuser, LED module, clips, mounting brackets, glands and a blank label as separate parts.", "الغلاف والناشر ووحدة LED والمشابك وحوامل التثبيت والجلندات ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["fmva"] = { url: 'models/cad/fmva-typ.glb.json', t: ttl("Champ FMVA LED floodlight"), note: PENV("FMVA 3L\u201325L, 393.7 \u00d7 304.8 \u00d7 177.8 mm", "69", ["Finned housing, bezel, glass, LED board, yoke, gland and blank label as separate parts.", "الغلاف المزعنف والإطار والزجاج ولوحة LED والحامل والجلندة ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["hfl"] = { url: 'models/cad/hfl-typ.glb.json', t: ttl("HFL LED floodlight"), note: PENV("HFL 20L with bracket, 398 \u00d7 539 \u00d7 97 mm", "64", ["Finned housing, bezel, glass, LED board, bracket, gland and blank label as separate parts.", "الغلاف المزعنف والإطار والزجاج ولوحة LED والحامل والجلندة ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["cpmv"] = { url: 'models/cad/cpmv-typ.glb.json', t: ttl("Champ CPMV LED luminaire"), note: PENV("Champ CPMV, 321.8 \u00d7 325.9 \u00d7 253.5 mm", "see library", ["Wall plate, housing, refractor, guard, LED board and gland as separate parts; the guard is a simplified cage.", "لوح الجدار والغلاف والعاكس والواقي ولوحة LED والجلندة كأجزاء منفصلة؛ والواقي قفص مبسط."]) }

FAM_CAD["hpln"] = { url: 'models/cad/hpln-typ.glb.json', t: ttl("HPLN LED pendant luminaire"), note: PENV("HPLN 3L\u201311L pendant, \u00d8260 \u00d7 275 mm", "40", ["Finned housing, hub, reflector ring, lens, LED board and screws as separate parts.", "الغلاف المزعنف والمحور وحلقة العاكس والعدسة ولوحة LED والبراغي كأجزاء منفصلة."]) }

FAM_CAD["gub"] = { url: 'models/cad/gub-typ.glb.json', t: ttl("GUB explosionproof junction box"), note: PENV("GUB01, \u00d8165.1 \u00d7 146.05 mm, lugs 177.8 mm", "1", ["Threaded body, cover with lugs and a plug as separate parts; hub sizes and the body/cover height split are typical, threads are not modelled.", "الجسم الملولب والغطاء بالأذرع والسدادة كأجزاء منفصلة؛ مقاسات المداخل وتقسيم ارتفاع الجسم والغطاء نموذجية، والقلاووظ غير مرسوم."]) }

FAM_CAD["ltacc"] = { url: 'models/cad/ltacc-typ.glb.json', t: ttl("lighting accessories, typical set"), note: PTYP(["One representative set chosen for illustration (wall bracket, pole adaptor, wire guard and fixings), not taken from any catalogue row.", "مجموعة تمثيلية مختارة للتوضيح (حامل جداري ومحول عمود وواقٍ سلكي ومثبتات)، وليست من أي صف في الكتالوج."]) }

FAM_CAD["jbexd"] = { url: 'models/cad/jbexd-typ.glb.json', t: ttl("C30 / C31 Ex d terminal box"), note: PENV("C31, 150 \u00d7 150 \u00d7 104 mm", "207", ["Body with lug flange, round screwed cover, locking screw, mounting plate, terminals, gland and stopping plugs as separate parts. The cover thread is not modelled.", "الجسم بحافة التثبيت والغطاء الدائري الملولب وبرغي القفل ولوح التركيب والأطراف والجلندة والسدادات كأجزاء منفصلة. قلاووظ الغطاء غير مرسوم."]) }

FAM_CAD["jbss"] = { url: 'models/cad/jbss-typ.glb.json', t: ttl("GHG 74x stainless Ex e terminal enclosure"), note: PENV("GHG 746 23 (drawn landscape), 627 \u00d7 313 \u00d7 151 mm", "225", ["Stainless body and lid, gasket, lid screws, DIN rail with terminals, brackets, glands and blank label as separate parts.", "جسم وغطاء من الفولاذ المقاوم للصدأ وحشية وبراغي الغطاء وقضيب DIN مع الأطراف والحوامل والجلندات ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["medc"] = { url: 'models/cad/medc-typ.glb.json', t: ttl("JB10 / JB11 GRP terminal box"), note: PENV("JB11, 151 \u00d7 151 \u00d7 96 mm", "2", ["GRP body and lid, gasket, lid screws, DIN rail with terminals, glands, stopping plug and blank label as separate parts.", "جسم وغطاء GRP وحشية وبراغي الغطاء وقضيب DIN مع الأطراف والجلندات والسدادة ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["njb"] = { url: 'models/cad/njb-typ.glb.json', t: ttl("NJB non-metallic enclosure, typical"), note: PTYP(["Body, hinged lid with latches, gasket, feet, back panel, DIN rail with terminals and hubs as separate parts.", "الجسم والغطاء بمفصلات ومزاليج وحشية وأقدام ولوح خلفي وقضيب DIN مع الأطراف والمداخل كأجزاء منفصلة."]) }

FAM_CAD["nxt"] = { url: 'models/cad/nxt-typ.glb.json', t: ttl("NXT stainless terminal box"), note: PENV("NXT 37 31 15, 310 \u00d7 370 \u00d7 150 mm", "3", ["Stainless body and lid, gasket, lid screws, two DIN rails with terminals, brackets, gland plate, glands, earth stud and blank label as separate parts.", "جسم وغطاء من الفولاذ المقاوم للصدأ وحشية وبراغي الغطاء وقضيبا DIN مع الأطراف والحوامل ولوح الجلندات والجلندات ومسمار التأريض ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["abox"] = { url: 'models/cad/abox-typ.glb.json', t: ttl("AboX aluminium Ex e junction box"), note: PENV("ABX261609, 260 \u00d7 90 \u00d7 160 mm", "4", ["Aluminium body and lid, gasket, screws, DIN rail with terminals, glands, earth stud and blank label as separate parts.", "جسم وغطاء من الألمنيوم وحشية وبراغي وقضيب DIN مع الأطراف والجلندات ومسمار التأريض ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["gua"] = { url: 'models/cad/gua-typ.glb.json', t: ttl("GUA junction box with union hubs, typical"), note: PTYP(["Body, cover with lugs, union nuts and union ends as separate parts; threads and bores are not modelled.", "الجسم والغطاء بالأذرع وصواميل الوصل وأطراف الوصل كأجزاء منفصلة؛ القلاووظ والفتحات غير مرسومة."]) }

FAM_CAD["gup"] = { url: 'models/cad/gup-typ.glb.json', t: ttl("GUP explosionproof junction box"), note: PENV("GUP315, 124 \u00d7 75 \u00d7 124 mm", "1", ["Body, cover with lugs and a plug as separate parts; threads are not modelled.", "الجسم والغطاء بالأذرع والسدادة كأجزاء منفصلة؛ القلاووظ غير مرسوم."]) }

FAM_CAD["eaj"] = { url: 'models/cad/eaj-typ.glb.json', t: ttl("EAJ conduit outlet box, typical"), note: PTYP(["T-shaped body, cover and cover lugs as separate parts.", "جسم على شكل T والغطاء وأذرع الغطاء كأجزاء منفصلة."]) }

FAM_CAD["glands"] = { url: 'models/cad/glands-typ.glb.json', t: ttl("Ex cable gland, typical"), note: PTYP(["Entry thread with locknut, body, inner seal, armour cone, clamp ring, cap nut, outer seal and a cable stub as separate parts; M25 armoured sizing for illustration only.", "قلاووظ الدخول مع صامولة القفل والجسم والحشوة الداخلية ومخروط التسليح وحلقة الشد وصامولة الغطاء والحشوة الخارجية وجزء من الكابل كأجزاء منفصلة؛ مقاس M25 المسلح للتوضيح فقط."]) }

FAM_CAD["ghg273"] = { url: 'models/cad/ghg273-typ.glb.json', t: ttl("GHG 273 Ex installation switch"), note: PENV("dimension drawing, 85 \u00d7 85 mm, 64 mm deep to the actuator, 115 mm with gland, fixing 75 \u00d7 52 mm", "2.4.7", ["Body, cover with guard and window, insert, rocker, screws, blank label and gland as separate parts; this drawing covers several part numbers, so the model is not any one of them.", "الجسم والغطاء مع الواقي والنافذة والحشوة والمفتاح المتأرجح والبراغي ولوحة بيانات فارغة والجلندة كأجزاء منفصلة؛ يغطي هذا الرسم عدة أرقام قطع، لذا لا يمثل النموذج رقماً بعينه."]) }

FAM_CAD["emn"] = { url: 'models/cad/emn-typ.glb.json', t: ttl("EMN pushbutton manual starter enclosure"), note: PENV("dimension drawing, 201.6 \u00d7 233.4 mm, 192.9 mm deep, plate 265.1 mm", "334", ["Mounting plate, body, flanged cover with operator housing, bolts, manual motor starter, start and stop buttons and a blank rating plate as separate parts. Wall thickness, bosses and the starter block are typical.", "لوح التثبيت والجسم والغطاء بحافة مع غلاف المشغل والبراغي وبادئ المحرك اليدوي وزرا التشغيل والإيقاف ولوحة تصنيف فارغة كأجزاء منفصلة. سماكة الجدار والنتوءات وكتلة البادئ نموذجية."]) }

FAM_CAD["ghg44"] = { url: 'models/cad/ghg44-typ.glb.json', t: ttl("GHG 44 custom-built control station"), note: PENV("GHG 444 23, 134 \u00d7 271 \u00d7 136 mm", "308", ["Body with two entries, cover, screws, top-hat rail, three modules, lamp, double pushbutton, emergency stop with guard, label and glands as separate parts.", "الجسم بمدخلين والغطاء والبراغي والقضيب وثلاث وحدات ومصباح وزر ضغط مزدوج وزر طوارئ مع واقٍ ولوحة بيانات وجلندات كأجزاء منفصلة."]) }

FAM_CAD["n2s"] = { url: 'models/cad/n2s-typ.glb.json', t: ttl("N2S non-metallic control station"), note: PENV("N2S 1 device, 97 \u00d7 184 \u00d7 111 mm", "9", ["Body with hub boss, cover, screws, start and stop pushbuttons, blank plates and ground plate as separate parts.", "الجسم مع نتوء المدخل والغطاء والبراغي وزرا التشغيل والإيقاف وألواح فارغة ولوح التأريض كأجزاء منفصلة."]) }

FAM_CAD["eds"] = { url: 'models/cad/eds-typ.glb.json', t: ttl("EDS explosionproof control station"), note: PENV("EDS single-gang, 89 \u00d7 172 \u00d7 187 mm", "7", ["Aluminium body with hubs, contact blocks, gasket, cover with bolts, label strips, a pilot light and a start/stop operator as separate parts.", "جسم من الألمنيوم مع المداخل ووحدات التلامس والحشية والغطاء مع البراغي وشرائط البيانات ومصباح بيان ومشغل تشغيل/إيقاف كأجزاء منفصلة."]) }

FAM_CAD["efs"] = { url: 'models/cad/efs-typ.glb.json', t: ttl("EFS pushbutton station"), note: PENV("EFS single-gang, 87 \u00d7 172 \u00d7 172 mm", "2", ["Iron body with hub and mounting ears, contact blocks, gasket, cover with bolts, label strips and two guarded buttons as separate parts.", "جسم من الحديد مع المدخل وأذرع التثبيت ووحدات التلامس والحشية والغطاء مع البراغي وشرائط البيانات وزران محميان كأجزاء منفصلة."]) }

FAM_CAD["dsd"] = { url: 'models/cad/dsd-typ.glb.json', t: ttl("DSD cover-and-device subassembly, typical"), note: PTYP(["Cover subassembly only, without the back box: gasket, cover with bolts, label strips, button in a bezel and the contact block behind it.", "مجموعة الغطاء فقط بدون الصندوق الخلفي: الحشية والغطاء مع البراغي وشرائط البيانات وزر داخل إطار ووحدة التلامس خلفه."]) }

FAM_CAD["oac"] = { url: 'models/cad/oac-typ.glb.json', t: ttl("OAC operating-handle station"), note: PENV("OAC pushbutton station, 121 \u00d7 159 \u00d7 171 mm", "1", ["Cast upper body with hubs, flanged lower cover, flange bolts, handle boss, side lever and a blank nameplate. The internal switch is not drawn.", "الجسم العلوي المصبوب مع المداخل والغطاء السفلي بحافة وبراغي الحافة ونتوء المقبض والذراع الجانبية ولوحة بيانات فارغة. المفتاح الداخلي غير مرسوم."]) }

FAM_CAD["emp"] = { url: 'models/cad/emp-typ.glb.json', t: ttl("EMP operator barrel assembly"), note: PENV("EMP029, 67 \u00d7 67 \u00d7 156 mm", "4", ["Threaded barrel, locknut, bracket, operator head, lens, contact block and leads as separate parts; the thread is shown as rings.", "الأسطوانة الملولبة وصامولة القفل والحامل ورأس المشغل والعدسة ووحدة التلامس والأسلاك كأجزاء منفصلة؛ القلاووظ معروض كحلقات."]) }

FAM_CAD["vll"] = { url: 'models/cad/vll-typ.glb.json', t: ttl("VLL LED linear luminaire"), note: PENV("VLL 5L / 7L, 1333 \u00d7 178 \u00d7 125 mm", "15", ["Housing, diffuser, clips, gear tray, end caps, entry, brackets and blank label as separate parts.", "الغلاف والناشر والمشابك وصينية التجهيزات والأغطية الطرفية والمدخل والحوامل ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["nllk"] = { url: 'models/cad/nllk-typ.glb.json', t: ttl("nLLK 15 LED linear luminaire"), note: PENV("nLLK 15 LED 1200, 1360 \u00d7 188 \u00d7 130 mm", "brochure", ["Housing, diffuser, clips, gear tray, end caps, entry, brackets and blank label as separate parts.", "الغلاف والناشر والمشابك وصينية التجهيزات والأغطية الطرفية والمدخل والحوامل ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["mll"] = { url: 'models/cad/mll-typ.glb.json', t: ttl("Champ MLL LED linear luminaire"), note: PENV("MLL4, 1329.1 \u00d7 157.9 \u00d7 68.6 mm", "brochure", ["Finned housing, lens, gear tray, end caps, entry, brackets and blank label as separate parts.", "الغلاف المزعنف والعدسة وصينية التجهيزات والأغطية الطرفية والمدخل والحوامل ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["nle"] = { url: 'models/cad/nle-typ.glb.json', t: ttl("NLE LED pendant luminaire"), note: PENV("NLE, \u00d8250 \u00d7 174 mm", "79", ["Finned body, hub, lens, guard ring, gear and blank label as separate parts.", "الجسم المزعنف والمحور والعدسة وحلقة الواقي والتجهيزات ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["vmvl"] = { url: 'models/cad/vmvl-typ.glb.json', t: ttl("Champ VMVL LED pendant luminaire"), note: PENV("VMVL 17-25 pendant, \u00d8360 \u00d7 301.5 mm", "59", ["LED housing, driver housing, mounting cone, hub, lens, latches and blank label as separate parts.", "غلاف LED وغلاف المشغل ومخروط التثبيت والمحور والعدسة والمزاليج ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["pxled"] = { url: 'models/cad/pxled-typ.glb.json', t: ttl("PXLED LED floodlight"), note: PENV("PXLED 10L, 502 \u00d7 303 \u00d7 197 mm", "6", ["Housing, front frame, two LED modules, electronics box, terminal cover, yoke, pivot bolts, entry and blank label as separate parts.", "الغلاف والإطار الأمامي ووحدتا LED وصندوق الإلكترونيات وغطاء الأطراف والحامل ومسامير المحور والمدخل ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["seb"] = { url: 'models/cad/seb-typ.glb.json', t: ttl("SEB portable Ex searchlight"), note: PENV("SEB 10, 119 \u00d7 147 \u00d7 325 mm", "4", ["Body, battery, reflector, lens, head ring, handle, switch and lugs as separate parts.", "الجسم والبطارية والعاكس والعدسة وحلقة الرأس والمقبض والمفتاح والأذرع كأجزاء منفصلة."]) }

FAM_CAD["stabex"] = { url: 'models/cad/stabex-typ.glb.json', t: ttl("Stabex Ex torch"), note: PENV("Stabex HF LED, 220 \u00d7 60 \u00d7 60 mm", "4", ["Barrel, cells, head, lens, bezel, tail cap, switch and clip as separate parts.", "الأسطوانة والبطاريات والرأس والعدسة والإطار والغطاء الخلفي والمفتاح والمشبك كأجزاء منفصلة."]) }

FAM_CAD["ghg62"] = { url: 'models/cad/ghg62-typ.glb.json', t: ttl("GHG 62 encapsulated MCB, 3-pole"), note: PENV("GHG 622, size 3, 72 \u00d7 177 \u00d7 132 mm", "6", ["Encapsulated breaker body on a DIN rail with rail adapter, line and load terminals, terminal screws, handle and blank marking plate as separate parts.", "جسم القاطع المغلف على قضيب DIN مع محول القضيب وأطراف الدخل والخرج وبراغي الأطراف والمقبض ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["ghg61"] = { url: 'models/cad/ghg61-typ.glb.json', t: ttl("GHG 61 Ex d built-in component"), note: PENV("GHG 612, size 4, 106 \u00d7 144 \u00d7 120 mm", "534", ["Ex d module body on a DIN rail with front label, toggle, top and bottom terminals, terminal screws and blank marking plate as separate parts.", "جسم الوحدة Ex d على قضيب DIN مع الملصق الأمامي والمفتاح والأطراف العلوية والسفلية وبراغي الأطراف ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["ghg635"] = { url: 'models/cad/ghg635-typ.glb.json', t: ttl("GHG 635 motor protection switch"), note: PENV("GHG 635-1 in GRP enclosure, 140 \u00d7 225 \u00d7 156 mm", "489", ["Housing base, cover, blank dial plate, rotary handle, mounting lugs, glands, cover screws and blank marking plate as separate parts.", "قاعدة الغلاف والغطاء ولوحة القرص الفارغة والمقبض الدوار وأذرع التثبيت والجلندات وبراغي الغطاء ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["necbrk"] = { url: 'models/cad/necbrk-typ.glb.json', t: ttl("NEC encapsulated breaker, 2-pole"), note: PENV("Size 2, 54 \u00d7 177 \u00d7 132 mm", "3", ["Encapsulated breaker body on a DIN rail with rail adapter, terminals, terminal screws, handle, indicator and blank marking plate as separate parts.", "جسم القاطع المغلف على قضيب DIN مع محول القضيب والأطراف والبراغي والمقبض والمؤشر ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["ste"] = { url: 'models/cad/ste-typ.glb.json', t: ttl("STE encapsulated main breaker"), note: PENV("STE size 1, 356 \u00d7 528 \u00d7 348 mm", "3", ["Breaker body on base rails with line and load terminals, lug screws, rotary handle, indicator and blank marking plate as separate parts.", "جسم القاطع على قضبان القاعدة مع أطراف الدخل والخرج وبراغي الأطراف والمقبض الدوار والمؤشر ولوحة بيانات فارغة كأجزاء منفصلة."]) }

FAM_CAD["raxton"] = { url: 'models/cad/raxton-typ.glb.json', t: ttl("Ex reducing ring, M25 to M20"), note: PENV("metal reducing ring M25 x 1.5 to M20 x 1.5 (CAP 740 294)", "master 261", ["Reducer shown fitted in a piece of enclosure wall with sealing washer and locknut, as separate parts; the hex size, length and bore are typical and threads are drawn plain.", "المخفض معروض مركباً في جزء من جدار الحاوية مع حلقة الإحكام وصامولة القفل كأجزاء منفصلة؛ مقاس السداسي والطول والفتحة نموذجية والقلاووظ مرسوم بدون أسنان."]) }

