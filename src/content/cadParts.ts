// Readable names, roles and assembly order for the bodies of the Ex product models built in Claude 3D Builds.
// The models name each body (body, cover, cover_bolts, glands[0] …); this turns those names into words in
// English and Arabic. Roles are general descriptions of what such a part does, not data for any one product:
// no part numbers, ratings or certification claims. Step: the order parts go on when the product is put
// together (1 fixing → 2 housing → 3 inside → 4 seal → 5 cover → 6 fasteners → 7 operators and optics →
// 8 entries → 9 marking and earth).
import { facGroup, facInfo } from './cadPartsFac'

export type PartTx = { n: [string, string]; d: [string, string]; s: number }

const P = (en: string, ar: string, den: string, dar: string, s: number): PartTx => ({ n: [en, ar], d: [den, dar], s })

const BODY = P('Body', 'الجسم', 'The main housing: holds everything inside and carries the entries and fixings.', 'الغلاف الرئيسي: يحمل كل ما بداخله وعليه المداخل ونقاط التثبيت.', 2)
const COVER = P('Cover', 'الغطاء', 'Closes the housing. On flameproof (Ex d) housings the joint between cover and body is the flame path, so it must stay clean and undamaged.', 'يغلق الغلاف. في الأغلفة المقاومة للانفجار (Ex d) يكون الوصل بين الغطاء والجسم هو مسار اللهب، لذا يجب أن يبقى نظيفًا وسليمًا.', 5)
const LID = P('Lid', 'الغطاء العلوي', 'Closes the box. Opened for wiring and inspection.', 'يغلق الصندوق، ويُفتح للتوصيل والفحص.', 5)
const SCREWS = P('Cover screws', 'براغي الغطاء', 'Hold the cover closed. Use every screw on refit: a missing one can break the protection.', 'تثبّت الغطاء مغلقًا. تُركّب كلها عند الإعادة، فغياب واحد منها قد يُفقد الحماية.', 6)
const BOLTS = P('Cover bolts', 'مسامير الغطاء', 'Clamp the cover to the body. Replace only with bolts of the grade the maker states.', 'تشد الغطاء إلى الجسم. لا تُستبدل إلا بمسامير بالدرجة التي يحددها الصانع.', 6)
const GASKET = P('Gasket', 'الحشية', 'Seals the cover to the body against water and dust; the ingress protection (IP) depends on it.', 'تُحكم إغلاق الغطاء على الجسم ضد الماء والغبار، وعليها تعتمد درجة الحماية من الدخول (IP).', 4)
const GLANDS = P('Cable glands', 'جلندات الكابلات', 'Bring the cables in and grip and seal them. The gland type must suit the protection type and the cable.', 'تُدخل الكابلات وتثبّتها وتحكم إغلاقها. يجب أن يناسب نوعها نوع الحماية والكابل.', 8)
const PLUG = P('Stopping plug', 'سدادة المدخل', 'Closes an unused entry so the housing stays sealed and protected.', 'تسد مدخلًا غير مستخدم ليبقى الغلاف محكمًا ومحميًا.', 8)
const HUBS = P('Conduit hubs', 'مداخل المواسير', 'Threaded entries for conduit, as used in North American (NEC) installations.', 'مداخل ملولبة للمواسير كما في تركيبات أمريكا الشمالية (NEC).', 8)
const TERMS = P('Terminals', 'الأطراف', 'Rail-mounted terminals where the field cables are connected.', 'أطراف مركّبة على القضيب تُوصل إليها كابلات الموقع.', 3)
const PE = P('Earth terminal', 'طرف التأريض', 'Connects the protective earth conductors of the incoming cables.', 'يوصل موصلات التأريض الواقي للكابلات الداخلة.', 3)
const RAIL = P('DIN rail', 'قضيب DIN', 'Standard mounting rail that carries the terminals and devices.', 'قضيب تثبيت قياسي يحمل الأطراف والأجهزة.', 3)
const STOPS = P('End stops', 'مصدّات النهاية', 'Clamp the ends of a terminal row so it cannot slide along the rail.', 'تثبت طرفي صف الأطراف كي لا ينزلق على القضيب.', 3)
const MPLATE = P('Mounting plate', 'لوح التركيب', 'Inner plate that carries the rails and devices inside the housing.', 'لوح داخلي يحمل القضبان والأجهزة داخل الغلاف.', 3)
const BRACKETS = P('Mounting brackets', 'حوامل التثبيت', 'Fix the product to a wall, structure or pole.', 'تثبّت المنتج على جدار أو هيكل أو عمود.', 1)
const LUGS = P('Fixing lugs', 'أذرع التثبيت', 'Lugs with holes for fixing the housing to the structure.', 'أذرع بثقوب لتثبيت الغلاف على الهيكل.', 1)
const EARTH = P('Earth stud', 'مسمار التأريض', 'External earth point for bonding the housing to the site earth.', 'نقطة تأريض خارجية لربط الغلاف بأرضي الموقع.', 9)
const LABEL = P('Marking plate', 'لوحة البيانات', 'Carries the Ex marking, certificate number and ratings. Check it against the area classification.', 'تحمل علامة Ex ورقم الشهادة والمقننات. طابقها مع تصنيف المنطقة.', 9)
const LEGEND = P('Legend strips', 'شرائح الوصف', 'Text labels for the operators (start, stop and so on).', 'ملصقات نصية للمشغّلات (تشغيل، إيقاف وغيرها).', 9)
const BREAKERS = P('Circuit breakers', 'قواطع الدارات', 'Miniature circuit breakers that protect each outgoing circuit.', 'قواطع صغيرة تحمي كل دارة خارجة.', 3)
const TOGGLES = P('Breaker toggles', 'مقابض القواطع', 'The switch levers of the breakers.', 'أذرع التشغيل في القواطع.', 3)
const MAIN = P('Main switch', 'المفتاح الرئيسي', 'Isolates the incoming supply to the whole board.', 'يعزل التغذية الداخلة عن اللوحة كلها.', 3)
const BUSBAR = P('Busbar', 'قضيب التوزيع', 'Carries the supply from the main switch to the breakers.', 'ينقل التغذية من المفتاح الرئيسي إلى القواطع.', 3)
const HINGES = P('Hinges', 'المفصلات', 'Let the door or cover swing open while staying attached.', 'تتيح فتح الباب أو الغطاء مع بقائه متصلًا.', 5)
const HANDLE = P('Handle', 'المقبض', 'Operates the switch or opens the door from outside.', 'يشغّل المفتاح أو يفتح الباب من الخارج.', 7)
const WINDOW = P('Viewing window', 'نافذة الرؤية', 'Lets you read the devices inside without opening the housing.', 'تتيح قراءة الأجهزة بالداخل دون فتح الغلاف.', 5)
const HOUSING = P('Housing', 'الغلاف', 'The main body of the luminaire or device.', 'الجسم الرئيسي للكشاف أو الجهاز.', 2)
const DIFFUSER = P('Diffuser', 'الناشر', 'Translucent cover that spreads the light and protects the light source.', 'غطاء شفاف يوزّع الضوء ويحمي مصدره.', 5)
const LED = P('LED module', 'وحدة LED', 'The light source.', 'مصدر الضوء.', 3)
const GEAR = P('Control gear', 'وحدة التشغيل', 'Driver and electronics that power the light source.', 'المشغّل والإلكترونيات التي تغذي مصدر الضوء.', 3)
const CLIPS = P('Clips', 'المشابك', 'Hold the diffuser closed on the housing.', 'تثبّت الناشر مغلقًا على الغلاف.', 6)
const LENS = P('Lens', 'العدسة', 'Clear front that shapes and lets out the light.', 'واجهة شفافة تشكّل الضوء وتسمح بخروجه.', 7)
const GLASS = P('Front glass', 'الزجاج الأمامي', 'Toughened glass front that lets the light out and protects the inside.', 'واجهة زجاجية مقسّاة يخرج منها الضوء وتحمي الداخل.', 5)
const YOKE = P('Mounting yoke', 'حامل التوجيه', 'U-bracket that fixes the floodlight and lets it be aimed.', 'حامل على شكل U يثبّت الكشاف ويسمح بتوجيهه.', 1)
const BEZEL = P('Bezel', 'الإطار الأمامي', 'Front ring or frame that holds the glass or lens in place.', 'حلقة أو إطار أمامي يثبّت الزجاج أو العدسة.', 6)
const GUARD = P('Guard', 'الواقي', 'Protects the lens or button from knocks or accidental operation.', 'يحمي العدسة أو الزر من الصدمات أو التشغيل غير المقصود.', 7)
const BUTTON = P('Pushbutton', 'زر ضغط', 'Operator pressed by hand to start, stop or reset.', 'مشغّل يُضغط باليد للتشغيل أو الإيقاف أو إعادة الضبط.', 7)
const CAPS = P('Button caps', 'أغطية الأزرار', 'Coloured caps of the pushbuttons; the colour shows the function.', 'أغطية ملونة للأزرار، يدل لونها على الوظيفة.', 7)
const ESTOP = P('Emergency stop', 'زر الإيقاف الطارئ', 'Red mushroom-head button that stops the equipment in an emergency.', 'زر أحمر برأس فطري يوقف المعدة في حالات الطوارئ.', 7)
const LAMP = P('Pilot lamp', 'مصباح الإشارة', 'Shows the state of the equipment (running, fault and so on).', 'يبيّن حالة المعدة (تعمل، عطل وغيرها).', 7)
const CONTACTS = P('Contact blocks', 'كتل التلامس', 'The switching contacts behind each operator.', 'نقاط التلامس الكهربائية خلف كل مشغّل.', 3)
const LOCKNUT = P('Locknut', 'صامولة القفل', 'Locks the part to the enclosure wall.', 'تقفل القطعة على جدار الغلاف.', 8)
const WASHER = P('Sealing washer', 'حلقة إحكام', 'Seals the thread at the enclosure wall.', 'تحكم إغلاق اللولب عند جدار الغلاف.', 8)
const WALLPLATE = P('Wall plate', 'لوح الجدار', 'Plate that fixes the fitting to the wall or ceiling.', 'لوح يثبّت الوحدة على الجدار أو السقف.', 1)
const OPHEAD = P('Operator head', 'رأس المشغّل', 'The part you press or turn.', 'الجزء الذي تضغطه أو تديره.', 7)
const HUB = P('Entry hub', 'محور المدخل', 'Threaded hub where the cable or conduit enters.', 'محور ملولب يدخل منه الكابل أو الماسورة.', 8)
const ENDCAPS = P('End caps', 'أغطية الأطراف', 'Close the ends of the luminaire body.', 'تغلق طرفي جسم الكشاف.', 5)
const INDICATOR = P('Position indicator', 'مؤشر الوضع', 'Shows whether the switch is on or off.', 'يبيّن إن كان المفتاح مغلقًا أو مفتوحًا.', 7)

const D: Record<string, PartTx> = {
  body: BODY, upper_body: P('Upper body', 'الجسم العلوي', 'Upper half of the housing.', 'النصف العلوي من الغلاف.', 2), housing: HOUSING, housing_base: P('Housing base', 'قاعدة الغلاف', 'Lower part of the housing that carries the fixings and entries.', 'الجزء السفلي من الغلاف وعليه التثبيت والمداخل.', 2),
  switch_housing: P('Switch housing', 'غلاف المفتاح', 'Housing of the switch mechanism.', 'غلاف آلية المفتاح.', 2), led_housing: P('LED housing', 'غلاف LED', 'Housing of the light source; also spreads the heat.', 'غلاف مصدر الضوء، ويبدد الحرارة أيضًا.', 2),
  driver_housing: P('Driver housing', 'غلاف المشغّل', 'Separate housing for the driver electronics.', 'غلاف منفصل لإلكترونيات المشغّل.', 2), barrel: P('Barrel', 'الأسطوانة', 'Tube-shaped body.', 'جسم أنبوبي الشكل.', 2),
  enclosure_wall: P('Enclosure wall (for reference)', 'جدار الغلاف (للمرجع)', 'A piece of the enclosure wall, shown to see how the part fits through it.', 'جزء من جدار الغلاف لبيان كيف تمر القطعة خلاله.', 1),
  cover: COVER, lid: LID, round_cover: P('Round cover', 'الغطاء الدائري', 'Threaded or bolted round cover of the housing.', 'غطاء دائري ملولب أو مثبت بمسامير.', 5), lower_cover: P('Lower cover', 'الغطاء السفلي', 'Lower half of the housing.', 'النصف السفلي من الغلاف.', 5),
  door: P('Door', 'الباب', 'Hinged front door of the enclosure.', 'الباب الأمامي المفصلي للغلاف.', 5), terminal_lid: P('Terminal box lid', 'غطاء صندوق الأطراف', 'Closes the terminal box.', 'يغلق صندوق الأطراف.', 5), terminal_cover: P('Terminal cover', 'غطاء الأطراف', 'Closes the connection compartment.', 'يغلق حجرة التوصيل.', 5),
  win: WINDOW, window: WINDOW, glass: GLASS, diffuser: DIFFUSER, refractor: P('Refractor', 'الكاسر الضوئي', 'Glass or plastic cover that spreads the light.', 'غطاء زجاجي أو بلاستيكي يوزّع الضوء.', 5), end_caps: ENDCAPS,
  gasket: GASKET, seal: GASKET, inner_seal: P('Inner seal', 'الإحكام الداخلي', 'Seals onto the cable inner sheath.', 'يُحكم على الغلاف الداخلي للكابل.', 8), outer_seal: P('Outer seal', 'الإحكام الخارجي', 'Seals onto the cable outer sheath against water and dust.', 'يُحكم على الغلاف الخارجي للكابل ضد الماء والغبار.', 8),
  sealing_washer: WASHER,
  screws: SCREWS, cover_screws: SCREWS, lid_screws: P('Lid screws', 'براغي الغطاء', 'Hold the lid closed.', 'تثبّت الغطاء مغلقًا.', 6), bolts: BOLTS, cover_bolts: BOLTS, flange_bolts: P('Flange bolts', 'مسامير الشفة', 'Bolt the two halves of the housing together.', 'تربط نصفي الغلاف معًا.', 6),
  lug_screws: P('Lug screws', 'براغي الأطراف', 'Clamp the cables in the terminal lugs.', 'تشد الكابلات في أطراف التوصيل.', 6), terminal_screws: P('Terminal screws', 'براغي الأطراف', 'Clamp the wires in the terminals.', 'تشد الأسلاك في الأطراف.', 6), pivot_bolts: P('Pivot bolts', 'مسامير المحور', 'Let the floodlight tilt on its yoke and lock the angle.', 'تتيح إمالة الكشاف على حامله وتثبيت الزاوية.', 6),
  locking_screw: P('Locking screw', 'برغي القفل', 'Stops the cover being unscrewed by hand.', 'يمنع فك الغطاء باليد.', 6), cover_lugs: P('Cover lugs', 'نتوءات الغطاء', 'Raised lugs for a tool to turn the screwed cover.', 'نتوءات بارزة لأداة تدير الغطاء الملولب.', 5), clips: CLIPS, clip: P('Clip', 'المشبك', 'Holds the torch on a belt or helmet.', 'يثبّت الكشاف اليدوي على حزام أو خوذة.', 7),
  latches: P('Latches', 'المزالج', 'Quick fasteners that hold the lid or lens closed.', 'مثبتات سريعة تبقي الغطاء أو العدسة مغلقة.', 6), fixings: P('Fixings', 'مثبتات', 'Screws and bolts for the brackets.', 'براغي ومسامير للحوامل.', 6),
  mounting_plate: MPLATE, plate: MPLATE, back_panel: P('Back panel', 'اللوح الخلفي', 'Inner panel that carries the rails and devices.', 'لوح داخلي يحمل القضبان والأجهزة.', 3),
  din_rail: RAIL, din_rails: RAIL, din_rail_2: RAIL, rail: RAIL, rails: RAIL, rail_a: RAIL, rail_b: RAIL, rail_adapter: P('Rail adapter', 'محوّل القضيب', 'Lets the device clip onto the DIN rail.', 'يتيح تركيب الجهاز على قضيب DIN.', 3), base_rails: P('Base rails', 'قضبان القاعدة', 'Rails the device is fixed on.', 'قضبان يُثبّت عليها الجهاز.', 1),
  terminals: TERMS, terms: TERMS, terms_a: TERMS, terms_b: TERMS, terminals_top: TERMS, terminals_bottom: TERMS, insert: P('Socket insert', 'حشوة المقبس', 'The contacts the plug pins go into.', 'نقاط التلامس التي تدخلها أطراف القابس.', 3),
  terminals_line: P('Line terminals', 'أطراف الدخل', 'Where the supply cable connects.', 'يوصل إليها كابل التغذية.', 3), line_terminals: P('Line terminals', 'أطراف الدخل', 'Where the supply cable connects.', 'يوصل إليها كابل التغذية.', 3),
  terminals_load: P('Load terminals', 'أطراف الخرج', 'Where the outgoing cable connects.', 'يوصل إليها الكابل الخارج.', 3), load_terminals: P('Load terminals', 'أطراف الخرج', 'Where the outgoing cable connects.', 'يوصل إليها الكابل الخارج.', 3),
  pe: PE, pe_a: PE, pe_b: PE, stops: STOPS, bars: P('Mounting bars', 'قضبان التثبيت', 'Inner bars that carry the devices.', 'قضبان داخلية تحمل الأجهزة.', 3),
  breakers: BREAKERS, toggles: TOGGLES, toggle: P('Toggle', 'ذراع التشغيل', 'Switch lever of the breaker.', 'ذراع تشغيل القاطع.', 7), main_switch: MAIN, busbar: BUSBAR,
  mcb_body: P('Miniature circuit breaker', 'قاطع صغير', 'Protects a circuit against overload and short circuit.', 'يحمي الدارة من الحمل الزائد والقصر.', 3), mcb_toggle: P('Breaker toggle', 'ذراع القاطع', 'Switch lever of the breaker.', 'ذراع تشغيل القاطع.', 7),
  mpcb_body: P('Motor protection breaker', 'قاطع حماية المحرك', 'Protects a motor against overload and short circuit.', 'يحمي المحرك من الحمل الزائد والقصر.', 3), mpcb_knob: P('Breaker knob', 'مقبض القاطع', 'Turns the motor breaker on and off.', 'يشغّل قاطع المحرك ويفصله.', 7), mpcb_setting: P('Current setting dial', 'قرص ضبط التيار', 'Sets the trip current to the motor rating.', 'يضبط تيار الفصل على مقنن المحرك.', 7),
  contactor_body: P('Contactor', 'الكونتاكتور', 'Switches the motor on and off from the control circuit.', 'يشغّل المحرك ويفصله من دارة التحكم.', 3), contactor_aux: P('Auxiliary contact', 'تلامس مساعد', 'Extra contacts for signals and interlocks.', 'نقاط تلامس إضافية للإشارات والتعشيق.', 3), overload_relay: P('Overload relay', 'مرحل الحمل الزائد', 'Trips the contactor if the motor draws too much current for too long.', 'يفصل الكونتاكتور إذا سحب المحرك تيارًا زائدًا لمدة طويلة.', 3),
  starter: P('Starter', 'وحدة البدء', 'The motor starter inside the housing.', 'وحدة بدء المحرك داخل الغلاف.', 3), contact_block: CONTACTS, contact_blocks: CONTACTS,
  mod_top: P('Operator module (top)', 'وحدة المشغّل (علوية)', 'Snap-in module that carries one operator and its contacts.', 'وحدة تُركب بالضغط تحمل مشغّلًا وتلامساته.', 3), mod_mid: P('Operator module (middle)', 'وحدة المشغّل (وسطى)', 'Snap-in module that carries one operator and its contacts.', 'وحدة تُركب بالضغط تحمل مشغّلًا وتلامساته.', 3), mod_bot: P('Operator module (bottom)', 'وحدة المشغّل (سفلية)', 'Snap-in module that carries one operator and its contacts.', 'وحدة تُركب بالضغط تحمل مشغّلًا وتلامساته.', 3),
  led_board: LED, led_module: LED, led_modules: LED, gear_tray: GEAR, gear: GEAR, electronics_box: P('Electronics box', 'صندوق الإلكترونيات', 'Holds the driver and electronics.', 'يضم المشغّل والإلكترونيات.', 3),
  battery: P('Battery', 'البطارية', 'Stores the energy for the lamp.', 'تخزّن الطاقة للمصباح.', 3), cells: P('Battery cells', 'خلايا البطارية', 'The cells that power the torch.', 'الخلايا التي تغذي الكشاف.', 3), leads: P('Connection leads', 'أسلاك التوصيل', 'Wires to the contact block.', 'أسلاك إلى كتلة التلامس.', 3),
  reflector: P('Reflector', 'العاكس', 'Directs the light forward.', 'يوجّه الضوء إلى الأمام.', 3), reflector_ring: P('Reflector ring', 'حلقة العاكس', 'Shapes the light around the light source.', 'يشكّل الضوء حول مصدره.', 3), dial_plate: P('Dial plate', 'لوحة الأوضاع', 'Shows the switch positions.', 'تبيّن أوضاع المفتاح.', 7),
  lens: LENS, bezel: BEZEL, front_frame: P('Front frame', 'الإطار الأمامي', 'Holds the front glass in place.', 'يثبّت الزجاج الأمامي.', 6), head_ring: P('Head ring', 'حلقة الرأس', 'Holds the lens in the lamp head.', 'تثبّت العدسة في رأس المصباح.', 6), guard_ring: P('Guard ring', 'حلقة الحماية', 'Protects the lens from knocks.', 'تحمي العدسة من الصدمات.', 7),
  guard: GUARD, wire_guard: P('Wire guard', 'واقي سلكي', 'Wire cage that protects the luminaire from knocks.', 'قفص سلكي يحمي الكشاف من الصدمات.', 7),
  button: BUTTON, buttons: BUTTON, pb: BUTTON, start: P('Start button', 'زر التشغيل', 'Starts the equipment.', 'يشغّل المعدة.', 7), stop: P('Stop button', 'زر الإيقاف', 'Stops the equipment.', 'يوقف المعدة.', 7), on_bar: P('On button', 'زر التشغيل', 'Starts the equipment.', 'يشغّل المعدة.', 7), off_ring: P('Off ring', 'حلقة الإيقاف', 'Surround of the stop operator.', 'إطار مشغّل الإيقاف.', 7),
  cap: CAPS, caps: CAPS, estop: ESTOP, estop_base: P('Emergency stop base', 'قاعدة الإيقاف الطارئ', 'Holds the emergency stop button.', 'تحمل زر الإيقاف الطارئ.', 7), collar: P('Collar', 'الطوق', 'Surround that protects the operator.', 'إطار يحمي المشغّل.', 7), collars: P('Collars', 'الأطواق', 'Surrounds that protect the operators.', 'أطر تحمي المشغّلات.', 7),
  lamp: LAMP, pilot_light: LAMP, operator: OPHEAD, operators: P('Operators', 'المشغّلات', 'Switches and buttons on the front.', 'المفاتيح والأزرار على الواجهة.', 7), operator_head: OPHEAD, rocker: P('Rocker switch', 'مفتاح هزاز', 'Switches the socket on and off.', 'يشغّل المقبس ويفصله.', 7),
  switch: P('Switch', 'المفتاح', 'Turns the lamp on and off.', 'يشغّل المصباح ويطفئه.', 7), handle: HANDLE, operating_handle: HANDLE, door_handle: P('Door handle', 'مقبض الباب', 'Opens and locks the door.', 'يفتح الباب ويقفله.', 7), handle_boss: P('Handle boss', 'قاعدة المقبض', 'Seat of the operating handle.', 'مقعد مقبض التشغيل.', 7),
  indicator: INDICATOR, position_indicator: INDICATOR, padlock_hasp: P('Padlock hasp', 'حلقة القفل', 'Lets the handle be padlocked off for safe isolation.', 'تتيح قفل المقبض في وضع الفصل للعزل الآمن.', 7), lock: P('Door lock', 'قفل الباب', 'Keeps the door shut; opened with a tool or key.', 'يبقي الباب مغلقًا، ويُفتح بأداة أو مفتاح.', 7),
  head: P('Lamp head', 'رأس المصباح', 'Front of the torch with the light source.', 'مقدمة الكشاف وفيها مصدر الضوء.', 7), tail_cap: P('Tail cap', 'الغطاء الخلفي', 'Closes the battery tube.', 'يغلق أنبوب البطارية.', 5),
  glands: GLANDS, gland: P('Cable gland', 'جلند الكابل', 'Brings the cable in and grips and seals it.', 'يُدخل الكابل ويثبّته ويحكم إغلاقه.', 8), cable_glands: GLANDS, m20: P('M20 cable glands', 'جلندات M20', 'Cable glands in M20 entries.', 'جلندات في مداخل M20.', 8), m20a: P('M20 cable gland', 'جلند M20', 'Cable gland in an M20 entry.', 'جلند في مدخل M20.', 8), m20b: P('M20 cable gland', 'جلند M20', 'Cable gland in an M20 entry.', 'جلند في مدخل M20.', 8),
  m25: P('M25 cable glands', 'جلندات M25', 'Cable glands in M25 entries.', 'جلندات في مداخل M25.', 8), m25a: P('M25 cable gland', 'جلند M25', 'Cable gland in an M25 entry.', 'جلند في مدخل M25.', 8), m25b: P('M25 cable gland', 'جلند M25', 'Cable gland in an M25 entry.', 'جلند في مدخل M25.', 8),
  plug: PLUG, plugs: P('Stopping plugs', 'سدادات المداخل', 'Close unused entries so the housing stays sealed and protected.', 'تسد المداخل غير المستخدمة ليبقى الغلاف محكمًا ومحميًا.', 8), stopping_plug: PLUG, stopping_plugs: P('Stopping plugs', 'سدادات المداخل', 'Close unused entries so the housing stays sealed and protected.', 'تسد المداخل غير المستخدمة ليبقى الغلاف محكمًا ومحميًا.', 8),
  hubs: HUBS, conduit_hubs: HUBS, hub: HUB, entry: P('Cable entry', 'مدخل الكابل', 'Where the supply cable enters.', 'يدخل منه كابل التغذية.', 8), small: P('Small entry plate', 'لوح مدخل صغير', 'Blank plate on a smaller opening, drilled for entries when needed.', 'لوح مصمت على فتحة أصغر، يُثقب للمداخل عند الحاجة.', 8),
  gland_plate: P('Gland plate', 'لوح الجلندات', 'Removable plate that is drilled for the cable glands.', 'لوح قابل للفك يُثقب لجلندات الكابلات.', 8), gplate: P('Gland plate', 'لوح الجلندات', 'Removable plate that is drilled for the cable glands.', 'لوح قابل للفك يُثقب لجلندات الكابلات.', 8), plates: P('Entry plates', 'ألواح المداخل', 'Blank plates that are drilled for entries when needed.', 'ألواح مصمتة تُثقب للمداخل عند الحاجة.', 8),
  plate_top: P('Entry plate (top)', 'لوح المدخل (علوي)', 'Plate for the cable entries on the top face.', 'لوح لمداخل الكابلات على الوجه العلوي.', 8), plate_bot: P('Entry plate (bottom)', 'لوح المدخل (سفلي)', 'Plate for the cable entries on the bottom face.', 'لوح لمداخل الكابلات على الوجه السفلي.', 8),
  terminal_box: P('Terminal box', 'صندوق الأطراف', 'Separate compartment where the cables are connected.', 'حجرة منفصلة تُوصل فيها الكابلات.', 2), ext: P('Extension frame', 'إطار التمديد', 'Adds depth or entries to the box.', 'يضيف عمقًا أو مداخل للصندوق.', 2),
  union_nuts: P('Union nuts', 'صواميل الوصل', 'Join the fitting to the conduit so it can be taken apart.', 'تصل القطعة بالماسورة بحيث يمكن فكها.', 6), union_ends: P('Union ends', 'نهايات الوصل', 'Threaded ends that join the conduit.', 'نهايات ملولبة تصل الماسورة.', 8),
  reducer: P('Reducer', 'المخفّض', 'Adapts a larger entry thread to a smaller gland thread.', 'يحوّل لولب مدخل أكبر إلى لولب جلند أصغر.', 8), locknut: LOCKNUT, wall_plate: WALLPLATE,
  threaded_stem: P('Threaded stem', 'الساق الملولبة', 'Screws into the enclosure entry.', 'تُربط في مدخل الغلاف.', 8), hex_body: P('Hex body', 'الجسم السداسي', 'Body of the breather, turned with a spanner.', 'جسم المنفّس، يُدار بمفتاح ربط.', 8), vent_element: P('Vent element', 'عنصر التهوية', 'Lets air pass while keeping the flame path or seal intact.', 'يسمح بمرور الهواء مع الحفاظ على مسار اللهب أو الإحكام.', 8), drain_flap: P('Drain flap', 'صمام التصريف', 'Lets condensed water drain out of the enclosure.', 'يسمح بتصريف الماء المتكاثف من الغلاف.', 8),
  armour_cone: P('Armour cone', 'مخروط الدرع', 'Clamps the cable armour wires.', 'يشد أسلاك درع الكابل.', 8), clamp_ring: P('Clamp ring', 'حلقة الشد', 'Grips the armour against the cone.', 'تشد الدرع على المخروط.', 8), cap_nut: P('Cap nut', 'الصامولة الخارجية', 'Tightened to compress the seals and clamp the armour.', 'تُشد لضغط الإحكام وتثبيت الدرع.', 8), cable: P('Cable (for reference)', 'الكابل (للمرجع)', 'A length of cable to show how it passes through.', 'قطعة كابل لبيان كيف يمر.', 9),
  brackets: BRACKETS, bracket: P('Mounting bracket', 'حامل التثبيت', 'Fixes the operator to the panel or wall.', 'يثبّت المشغّل على اللوحة أو الجدار.', 1), wall_bracket: P('Wall bracket', 'حامل جداري', 'Fixes the luminaire to a wall.', 'يثبّت الكشاف على جدار.', 1), pole_adaptor: P('Pole adaptor', 'محوّل العمود', 'Fixes the luminaire to a pole.', 'يثبّت الكشاف على عمود.', 1),
  mounting_feet: P('Mounting feet', 'أرجل التثبيت', 'Feet for bolting the housing down.', 'أرجل لتثبيت الغلاف بالمسامير.', 1), feet: P('Mounting feet', 'أرجل التثبيت', 'Feet for bolting the housing down.', 'أرجل لتثبيت الغلاف بالمسامير.', 1), mounting_lugs: LUGS, lugs: LUGS, yoke: YOKE, mount_cone: P('Mounting cone', 'مخروط التثبيت', 'Joins the luminaire to its pendant or bracket.', 'يصل الكشاف بحامله المعلق أو الجداري.', 1),
  earth: EARTH, earth_stud: EARTH, stud: EARTH, ground: P('Ground screw', 'برغي التأريض', 'Earth (ground) connection point.', 'نقطة توصيل التأريض.', 9),
  label: LABEL, nameplate: LABEL, marking_plate: LABEL, label_plate: LABEL, front_label: P('Front label', 'الملصق الأمامي', 'Shows the circuit or device name.', 'يبيّن اسم الدارة أو الجهاز.', 9), label_strips: LEGEND,
  hinges: HINGES,
}

// the glTF loader drops the brackets, so screws[0] arrives as screws0; m20 and m25 keep their digits
const base = (name: string): string => {
  // a/b copies of one part (rail_a, rail_b, m20a …) are one group
  const ab = /^(rail|terms|pe)_[ab]$|^(m2[05])[ab]$/.exec(name)
  if (ab) return ab[1] ?? ab[2]
  if (D[name]) return name
  const a = name.replace(/(\[\d+\]|_\d+)$/, '')
  if (D[a]) return a
  const m = /^(m2[05])\d+$/.exec(name)
  if (m) return m[1]
  const b = name.replace(/(\D)\d+$/, '$1')
  return D[b] ? b : a
}

// A readable name and role for a model body name; unknown names get a tidied-up version of the name.
// model: the facility model's file name (wellhead, pumps …) for oil & gas models; null for Ex products.
export function partInfo(name: string, model: string | null = null): { n: [string, string]; d: [string, string] | null; s: number } {
  if (model) { const f = facInfo(name, model); if (f) return f }
  const p = D[base(name)]
  if (p) return p
  const t = (model ? facGroup(name) : base(name)).replace(/[_.]+/g, ' ').trim()
  const en = t.charAt(0).toUpperCase() + t.slice(1)
  return { n: [en, en], d: null, s: 5 }
}
export const partGroup = (name: string, model: string | null = null) => (model ? facGroup(name) : base(name))
