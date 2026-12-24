// Detailed models built in Claude 3D Builds and exported as base64 GLB (public/models/...).
// Facilities: one model per equipment shape, reused by every skid of that shape.
// Products: one model per catalogue size family; the note says which catalogue row it is drawn at.
type Tx = [string, string]
export type CadModel = { url: string; t: Tx; note: Tx; view?: [number, number, number] }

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
} satisfies Record<string, CadModel>)
