// One deep chapter for every unit (component) of every facility: what it is and why, what it consists of,
// how it works, what flows in and out and from/to which units, how it serves the others, where it sits and
// its zone, and the electrical items it needs. Written from the pages named in each chapter's sources line
// and the academy's facility register (docs/OWNER_RULES.md, In depth).
import type { DeepChapter } from '../types'
export type CompChapter = DeepChapter & { fac: string; unit: string }
export const COMP: CompChapter[] = [
 {
  "id": "c-wellpad-tree",
  "fac": "wellpad",
  "unit": "tree",
  "track": "og",
  "t": [
   "The wellhead and christmas tree, in depth",
   "رأس البئر وشجرة الميلاد بالتفصيل"
  ],
  "lead": [
   "The valve stack where the reservoir meets the surface: it holds the well's pressure, sets the flow and shuts the well in safely.",
   "مجموعة الصمامات التي يلتقي عندها المكمن بالسطح: تحتوي ضغط البئر وتضبط التدفق وتغلق البئر بأمان."
  ],
  "p": [
   [
    "The wellhead and christmas tree is the point where the reservoir meets the surface plant, and on an onshore well pad it is the reason the pad exists. Every other unit on the gravel area is there to lift, protect, dose or watch the flow that leaves this valve stack. A typical pad carries six of them in a row. Its task is to contain the well's pressure safely, to let operators start, stop and throttle production, and to give crews a way into the well for maintenance without losing control of the fluids below.",
    "يمثل رأس البئر وشجرة الميلاد النقطة التي يلتقي فيها المكمن بمنشآت السطح، وهما في منصة الآبار البرية سبب وجود المنصة أصلاً. فكل وحدة أخرى على الساحة المفروشة بالحصى موجودة لرفع التدفق الخارج من مجموعة الصمامات هذه أو حمايته أو حقنه بالكيماويات أو مراقبته. وتحمل المنصة النموذجية ست وحدات منها في صف واحد. ومهمتها احتواء ضغط البئر بأمان، وتمكين المشغلين من بدء الإنتاج وإيقافه وخنقه، وإتاحة مدخل إلى البئر لأعمال الصيانة دون فقدان السيطرة على الموائع الموجودة تحته."
   ],
   [
    "Two separate pieces of equipment are stacked here. The wellhead below supports the casing and tubing strings, seals the pressure between them and offers outlets for monitoring the annuli. The christmas tree on top is the valve assembly: two master valves, the upper one usually hydraulically actuated for remote shut-in; a production wing valve leading to the flowline; a kill wing valve used to inject fluids such as corrosion inhibitor; a swab valve at the top for wireline work; and a choke that sets the rate. Pressure transmitters and valve position switches complete the stack.",
    "تتراكب هنا معدتان منفصلتان. فرأس البئر في الأسفل يحمل سلاسل التغليف وأنابيب الإنتاج، ويحكم عزل الضغط بينها، ويوفر منافذ لمراقبة الفراغات الحلقية. أما شجرة الميلاد في الأعلى فهي مجموعة الصمامات: صماما رئيسيان يكون العلوي منهما عادة مشغلاً هيدروليكياً للإغلاق عن بعد، وصمام جناح الإنتاج المؤدي إلى خط التدفق، وصمام جناح الحقن المستخدم لحقن موائع مثل مثبط التآكل، وصمام المسح في القمة لأعمال الأسلاك، وصمام الخنق الذي يحدد معدل الإنتاج. وتكمل مرسلات الضغط ومفاتيح وضع الصمامات هذه المجموعة."
   ],
   [
    "In normal production the master valves stay fully open and are left alone, so the flowing stream does not wear their sealing faces. Fluid rises up the tubing, passes the open master and wing valves and is throttled across the choke, where its pressure falls to flowline pressure. When the well must be stopped, the actuated wing valve closes first and spares the masters. The surface and subsurface safety valves are held open by hydraulic pressure from the control panel; if that pressure is lost they close by themselves and the well shuts in without anyone acting.",
    "في الإنتاج العادي تبقى الصمامات الرئيسية مفتوحة بالكامل ولا تُشغَّل، حتى لا يُتلف التيار المتدفق أسطح إحكامها. يصعد المائع عبر أنبوب الإنتاج ويمر بالصمامين الرئيسي والجناحي المفتوحين ثم يُخنق عبر صمام الخنق حيث ينخفض ضغطه إلى ضغط خط التدفق. وعند الحاجة إلى إيقاف البئر يُغلق صمام الجناح المشغَّل أولاً فيحمي الصمامات الرئيسية. ويُبقى صماما الأمان السطحي وتحت السطحي مفتوحين بضغط هيدروليكي من لوحة التحكم، فإذا فُقد هذا الضغط انغلقا تلقائياً وأُغلقت البئر دون تدخل أحد."
   ],
   [
    "Into the tree comes reservoir fluid: oil, gas and water, often carrying sand and H2S. Where lift is needed, energy arrives as well, either as the rod motion of the Beam pump (pumpjack) or as power sent from the ESP drive and switchboard shelter to a pump deep in the well. The Chemical injection skid doses inhibitor into the stream, and hydraulic tubing from the Wellhead control panel keeps the safety valves open. Out of the tree goes one well stream at wellhead pressure into the flowline, which leaves the pad for the gathering manifold or the GOSP.",
    "يدخل إلى الشجرة مائع المكمن: نفط وغاز وماء، يحمل غالباً رمالاً وكبريتيد الهيدروجين H2S. وحيث يلزم الرفع الاصطناعي تصل الطاقة أيضاً، إما حركةً لقضبان مضخة الرافعة (المضخة الهزازة)، وإما قدرةً كهربائية ترسلها مظلة محرك ولوحة مفاتيح المضخة الغاطسة الكهربائية إلى مضخة في عمق البئر. وتحقن زلاجة حقن الكيماويات المثبطات في التيار، ويُبقي أنبوب هيدروليكي من لوحة تحكم رأس البئر صمامات الأمان مفتوحة. ويخرج من الشجرة تيار بئر واحد بضغط رأس البئر إلى خط التدفق، الذي يغادر المنصة نحو مشعب التجميع أو محطة فصل الغاز عن النفط."
   ],
   [
    "Every other unit on the pad exists to serve this one, so the relationship runs in reverse. If a tree is shut in, its pump, drive and dosing line lose their purpose for that well, while the other wells on the pad carry on producing. If a tree failed to close on demand, the whole pad and the people on it would be exposed, which is why its actuated valves are designed to fail closed. A leaking tree also widens the hazardous area around it, which affects every electrical item installed nearby.",
    "كل وحدة أخرى على المنصة موجودة لخدمة هذه الوحدة، لذا تسير العلاقة في الاتجاه المعاكس. فإذا أُغلقت شجرة فقدت مضختها ومحركها وخط حقنها غايتها بالنسبة لتلك البئر، بينما تواصل الآبار الأخرى على المنصة الإنتاج. ولو أخفقت الشجرة في الإغلاق عند الطلب لتعرضت المنصة كلها ومن عليها للخطر، ولهذا صُممت صماماتها المشغَّلة لتنغلق عند العطل. كما أن الشجرة التي تسرب توسّع المنطقة الخطرة حولها، وهو ما يؤثر في كل بند كهربائي مركب بالقرب منها."
   ],
   [
    "Trees stand outdoors in a row with a clear lane beside them so a workover rig can reach any well, while the control panel and drive shelter are kept at the pad edge, outside the closest hazardous radius. Flanges, valve stems and the stuffing box can release gas during normal operation, so the area around the tree is Zone 1, gas group IIA, temperature class T3. Equipment here must reach EPL Gb: flameproof Ex d, whose enclosure contains any internal explosion; increased safety Ex e, built so sparks and hot spots cannot arise; or intrinsic safety Ex ib, which limits circuit energy. T3 keeps surfaces at or below 200 °C.",
    "تقف الأشجار في العراء في صف واحد بجانبه ممر خالٍ لتصل حفارة الصيانة إلى أي بئر، بينما توضع لوحة التحكم ومظلة المحرك عند حافة المنصة خارج أقرب نطاق خطر. ويمكن أن تطلق الشفاه وسيقان الصمامات وصندوق الحشو غازاً أثناء التشغيل العادي، لذا تُصنَّف المنطقة حول الشجرة Zone 1 بمجموعة غاز IIA وفئة حرارة T3. ويجب أن تبلغ المعدات هنا مستوى الحماية EPL Gb: المقاوم للانفجار Ex d الذي يحتوي غلافه أي انفجار داخلي، أو السلامة المعززة Ex e المبنية بحيث لا تنشأ شرارات أو نقاط ساخنة، أو السلامة الذاتية Ex ib التي تحد طاقة الدائرة. وتضمن فئة T3 ألا تتجاوز حرارة الأسطح 200 °C."
   ],
   [
    "The academy register gives each tree, typically, one instrument junction box, two Ex luminaires, about 12 m of cable tray and six Ex cable glands. The junction box gathers the transmitters and position switches on the stack and is mounted on a stand beside the tree at working height, from where the signals travel to the RTU. The luminaires light the handwheels and gauges for night work and are fixed on short poles or the access platform. The tray carries cables from the pad trench to the stack, and each gland seals a cable entry while keeping the enclosure's protection intact.",
    "يخصص سجل الأكاديمية لكل شجرة عادةً صندوق توصيل للأجهزة، واثنين من وحدات الإنارة Ex، ونحو 12 متراً من حوامل الكابلات، وستاً من جلب الكابلات Ex. يجمع صندوق التوصيل المرسلات ومفاتيح الوضع المركبة على المجموعة، ويُثبت على حامل بجانب الشجرة على ارتفاع العمل، ومنه تنتقل الإشارات إلى وحدة الطرف البعيد RTU. وتضيء وحدات الإنارة عجلات الصمامات والعدادات للعمل الليلي، وتُثبت على أعمدة قصيرة أو على منصة الوصول. وتحمل الحوامل الكابلات من خندق المنصة إلى المجموعة، وتحكم كل جلبة مدخل كابل مع الحفاظ على حماية الغلاف سليمة."
   ]
  ],
  "ex": [
   "Each tree is a small order, but a pad holds several and a field holds many pads, so Zone 1 junction boxes, luminaires and certified glands repeat at scale. Products must be marked IIA T3 or better and survive sun, sand and IP66 duty.",
   "كل شجرة طلبية صغيرة، لكن المنصة تضم عدة أشجار والحقل يضم منصات كثيرة، فتتكرر صناديق التوصيل ووحدات الإنارة والجلب المعتمدة لـ Zone 1 على نطاق واسع. ويجب أن تحمل المنتجات علامة IIA T3 أو أفضل وأن تتحمل الشمس والرمال ومتطلبات IP66."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-wellpad-pumpjack",
  "fac": "wellpad",
  "unit": "pumpjack",
  "track": "og",
  "t": [
   "The beam pump (pumpjack), in depth",
   "مضخة الرافعة (المضخة الهزازة) بالتفصيل"
  ],
  "lead": [
   "An electric motor rocks a walking beam that strokes a rod string and a plunger pump at the bottom of the well, lifting oil the reservoir can no longer push up.",
   "محرك كهربائي يهز عارضة متأرجحة تحرك سلسلة قضبان ومضخة مكبسية في قاع البئر، فترفع النفط الذي لم يعد المكمن قادراً على دفعه."
  ],
  "p": [
   [
    "A beam pump, the nodding pumpjack, gives a well the lift it loses as reservoir pressure falls. Young wells flow on their own, but over the years the pressure drops until the column of fluid in the tubing is too heavy to rise to the surface. The pumpjack then takes over, mechanically drawing the liquid up stroke by stroke. On this onshore pad it is one of the artificial lift options, typically two of them, and it is common in older and smaller fields where wells are shallow enough for a rod string.",
    "تمنح مضخة الرافعة، أي المضخة الهزازة، البئرَ الرفعَ الذي تفقده مع انخفاض ضغط المكمن. فالآبار الحديثة تتدفق ذاتياً، لكن الضغط ينخفض مع السنين حتى يصبح عمود المائع في أنبوب الإنتاج أثقل من أن يصعد إلى السطح. عندئذ تتولى المضخة الهزازة المهمة فتسحب السائل ميكانيكياً شوطاً بعد شوط. وهي في هذه المنصة البرية أحد خيارات الرفع الاصطناعي، ويوجد منها عادةً اثنتان، وهي شائعة في الحقول الأقدم والأصغر حيث تكون الآبار ضحلة بما يكفي لسلسلة القضبان."
   ],
   [
    "At the surface sit the prime mover, an electric motor of 15 to 75 kW, belts and a gearbox that turn a pair of cranks, and counterweights that balance the heavy rod load. The cranks rock a walking beam pivoted on an A-frame; its curved horsehead keeps the bridle cable vertical. The bridle holds the polished rod, which slides through a seal at the wellhead. Below it hangs the sucker rod string, and at the bottom of the tubing a piston pump with two ball check valves, the fixed standing valve and the moving travelling valve.",
    "على السطح يوجد المحرك الأساسي، وهو محرك كهربائي بقدرة 15 إلى 75 كيلوواط، وسيور وعلبة تروس تدير زوجاً من الأذرع المرفقية، وأثقال موازنة توازن حمل القضبان الثقيل. وتهز الأذرعُ عارضةً متأرجحة ترتكز على إطار على شكل حرف A، ويحافظ رأسها المقوس المسمى رأس الحصان على عمودية كابل التعليق. ويحمل الكابل القضيبَ المصقول الذي ينزلق عبر مانع تسرب عند رأس البئر. وتتدلى تحته سلسلة قضبان الشفط، وفي قاع أنبوب الإنتاج مضخة مكبسية بصمامي كرة لا رجعيين: الصمام الثابت والصمام المتحرك."
   ],
   [
    "The motor turns the gearbox, the cranks rise and fall, and the beam converts that rotation into a slow up-and-down stroke of the rods. On the upstroke the travelling valve is closed, the plunger lifts the column of liquid above it, and the standing valve opens so the pump barrel refills from the well. On the downstroke the standing valve closes, the travelling valve opens and the plunger slides down through the trapped liquid. Each cycle moves a fixed volume a little higher until it reaches the tree and the flowline.",
    "يدير المحرك علبة التروس فترتفع الأذرع المرفقية وتنخفض، وتحوّل العارضة هذا الدوران إلى شوط بطيء صاعد ونازل للقضبان. في الشوط الصاعد يكون الصمام المتحرك مغلقاً فيرفع المكبس عمود السائل فوقه، وينفتح الصمام الثابت فيمتلئ برميل المضخة من البئر. وفي الشوط النازل ينغلق الصمام الثابت وينفتح الصمام المتحرك، فينزلق المكبس نزولاً عبر السائل المحبوس. وكل دورة ترفع حجماً ثابتاً مسافة أعلى قليلاً حتى يصل إلى الشجرة وخط التدفق."
   ],
   [
    "The pumpjack takes in electrical power and gives out mechanical work; the fluid itself passes through the well, not through the unit. Power reaches the motor through the local control station on the pad, and the rod string delivers the lift to the well beneath the Wellhead and christmas tree. Reservoir fluid drawn up by the plunger leaves through the tree's wing valve into the flowline, already dosed with inhibitor from the Chemical injection skid. The Pad lighting and small power unit provides the lighting and sockets crews use around the unit.",
    "تأخذ المضخة الهزازة قدرة كهربائية وتعطي شغلاً ميكانيكياً، أما المائع نفسه فيمر عبر البئر لا عبر الوحدة. تصل القدرة إلى المحرك عبر محطة التحكم المحلية على المنصة، وتنقل سلسلة القضبان الرفعَ إلى البئر الواقعة تحت رأس البئر وشجرة الميلاد. ويغادر مائع المكمن الذي يرفعه المكبس عبر صمام جناح الشجرة إلى خط التدفق، بعد أن تكون زلاجة حقن الكيماويات قد حقنته بالمثبطات. وتوفر وحدة إنارة المنصة والقدرة الصغيرة الإنارة والمقابس التي يستخدمها الطاقم حول الوحدة."
   ],
   [
    "For a well on rod lift the pumpjack is the production: if it stops, the liquid column settles back and the well delivers almost nothing to the flowline. The tree, the dosing line and the instruments then have little to handle, and the volume reaching the gathering manifold falls. The pump must also stop on command, because a workover or an ESD on the pad needs the rods still and the motor isolated before anyone works at the wellhead, so its control station is part of the pad's safety chain.",
    "بالنسبة للبئر العاملة بالرفع بالقضبان فإن المضخة الهزازة هي الإنتاج نفسه: فإذا توقفت هبط عمود السائل ولم تعطِ البئر خط التدفق شيئاً يُذكر. عندئذ يقل ما تعالجه الشجرة وخط الحقن والأجهزة، وينخفض الحجم الواصل إلى مشعب التجميع. ويجب أيضاً أن تتوقف المضخة عند الأمر، لأن أعمال الصيانة أو الإيقاف الطارئ ESD على المنصة يتطلبان سكون القضبان وعزل المحرك قبل أن يعمل أحد عند رأس البئر، ولذلك تعد محطة تحكمها جزءاً من سلسلة السلامة في المنصة."
   ],
   [
    "The unit stands outdoors on a concrete base right beside the well it serves, because the rod string must hang straight down into the tubing. The motor therefore sits within a few metres of the wellhead. Around the pumpjack the area is Zone 2, IIA, T3: gas appears only if something goes wrong, such as a leaking stuffing box. Zone 2 needs EPL Gc, met by non-sparking Ex ec or Ex nA designs, whose normal operation produces no arcs or hot surfaces, or by any Zone 1 equipment. The motors are usually Ex ec or Ex db.",
    "تقف الوحدة في العراء على قاعدة خرسانية بجانب البئر التي تخدمها مباشرة، لأن سلسلة القضبان يجب أن تتدلى مستقيمة داخل أنبوب الإنتاج. ولذلك يقع المحرك على بعد أمتار قليلة من رأس البئر. وتُصنَّف المنطقة حول المضخة Zone 2 بمجموعة IIA وفئة T3: فالغاز لا يظهر إلا إذا حدث خلل، مثل تسرب صندوق الحشو. وتتطلب Zone 2 مستوى EPL Gc الذي تحققه التصاميم غير المولدة للشرر Ex ec أو Ex nA، التي لا ينتج تشغيلها العادي أقواساً أو أسطحاً ساخنة، أو أي معدة صالحة لـ Zone 1. وتكون المحركات عادةً Ex ec أو Ex db."
   ],
   [
    "The register lists for each pumpjack, typically, one local control station, one multi-function control panel, one power junction box, about 20 m of cable tray and six Ex cable glands. The local control station stands on a post within sight of the motor and carries start and a lockable stop, so a crew can isolate the drive before touching the rods. The control panel, at the access side, holds the pump-off and alarm functions. The power junction box joins the incoming feeder to the motor cable near its terminal box, and the tray guides both cables from the trench.",
    "يخصص السجل لكل مضخة هزازة عادةً محطة تحكم محلية واحدة، ولوحة تحكم متعددة الوظائف، وصندوق توصيل للقدرة، ونحو 20 متراً من حوامل الكابلات، وستاً من جلب الكابلات Ex. تقف محطة التحكم المحلية على عمود في مرمى نظر المحرك، وتحمل زر تشغيل وزر إيقاف قابلاً للقفل، ليتمكن الطاقم من عزل المحرك قبل لمس القضبان. أما لوحة التحكم على جانب الوصول فتضم وظائف الإيقاف عند جفاف البئر والإنذارات. ويربط صندوق توصيل القدرة الكابل المغذي بكابل المحرك قرب صندوق أطرافه، وتوجه الحوامل الكابلين من الخندق."
   ]
  ],
  "ex": [
   "Every pumpjack needs its own Zone 2 control station, power junction box and glands, often in GRP or stainless steel for the desert. Conversions and replacements in older fields keep this demand going long after construction.",
   "تحتاج كل مضخة هزازة إلى محطة تحكم وصندوق توصيل قدرة وجلب خاصة بها صالحة لـ Zone 2، وغالباً من GRP أو الفولاذ المقاوم للصدأ لظروف الصحراء. وتُبقي عمليات التحويل والاستبدال في الحقول الأقدم هذا الطلب قائماً بعد البناء بزمن طويل."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-wellpad-espvsd",
  "fac": "wellpad",
  "unit": "espvsd",
  "track": "og",
  "t": [
   "The ESP drive and switchboard shelter, in depth",
   "مظلة محرك ولوحة مفاتيح المضخة الغاطسة الكهربائية بالتفصيل"
  ],
  "lead": [
   "A shaded safe-area shelter at the pad edge where the variable speed drive and step-up transformer turn incoming power into the high-voltage supply of a pump deep in the well.",
   "مظلة في منطقة آمنة عند حافة المنصة يحوّل فيها محرك السرعة المتغيرة ومحول الرفع القدرة الواردة إلى تغذية بجهد عالٍ لمضخة في عمق البئر."
  ],
  "p": [
   [
    "The ESP drive and switchboard shelter is the electrical heart of a well on electric submersible pump lift. An ESP hangs deep in the well with its motor below the pump, and everything that controls it has to stay at the surface, away from gas. The shelter gathers that equipment in one shaded place at the edge of the pad, typically one per pad, so the drive and switchboard can work in ordinary industrial form, protected from sun and sand, while still being close enough to the well to feed it.",
    "تمثل مظلة محرك ولوحة مفاتيح المضخة الغاطسة القلبَ الكهربائي للبئر العاملة بالرفع بمضخة غاطسة كهربائية ESP. فهذه المضخة تتدلى في عمق البئر ومحركها أسفلها، وكل ما يتحكم فيها يجب أن يبقى على السطح بعيداً عن الغاز. وتجمع المظلة هذه المعدات في مكان مظلل واحد عند حافة المنصة، ويوجد منها عادةً واحدة لكل منصة، كي يعمل المحرك ولوحة المفاتيح بصيغتهما الصناعية العادية محميين من الشمس والرمال، مع بقائهما قريبين بما يكفي من البئر لتغذيتها."
   ],
   [
    "Inside the shelter or small e-house stand the wellsite switchboard that receives the incoming supply, the variable speed drive that controls the pump motor, and the step-up transformer that raises the drive output to the downhole voltage. A UPS with batteries keeps controls and communications alive through supply dips. Outside, between the shelter and the wellhead, sits a vented junction box. Downhole, the system continues as a power cable strapped along the tubing to a seal section, a gas separator at the intake and a stack of centrifugal pump stages.",
    "داخل المظلة أو غرفة الكهرباء الصغيرة توجد لوحة مفاتيح موقع البئر التي تستقبل التغذية الواردة، ومحرك السرعة المتغيرة الذي يتحكم في محرك المضخة، ومحول الرفع الذي يرفع خرج المحرك إلى جهد قاع البئر. ويحافظ نظام UPS مع بطارياته على عمل أنظمة التحكم والاتصالات أثناء انخفاضات التغذية. وفي الخارج، بين المظلة ورأس البئر، يوجد صندوق توصيل مزوّد بفتحة تهوية. ويستمر النظام في قاع البئر بكابل قدرة مثبت على طول أنبوب الإنتاج حتى قسم الإحكام، وفاصل الغاز عند المدخل، ومجموعة من مراحل المضخة الطاردة المركزية."
   ],
   [
    "Power enters the switchboard, passes to the drive, which builds an output of adjustable frequency, and then to the transformer, which lifts it to roughly 3 to 5 kV for the long cable run down the well. The squirrel-cage motor at the bottom turns the shaft, and each impeller spins the liquid outward while its diffuser turns that speed into pressure, stage after stage, pushing the fluid up the tubing. Changing frequency changes motor speed, so operators match the pump to the well's inflow instead of choking it.",
    "تدخل القدرة إلى لوحة المفاتيح، ثم تنتقل إلى محرك السرعة المتغيرة الذي يكوّن خرجاً بتردد قابل للضبط، ثم إلى المحول الذي يرفعها إلى نحو 3 إلى 5 كيلوفولت لمسار الكابل الطويل إلى قاع البئر. ويدير المحرك ذو القفص السنجابي في القاع العمودَ، فيدفع كل دافع السائل نحو الخارج بينما يحوّل الناشر المرافق له هذه السرعة إلى ضغط، مرحلة بعد مرحلة، فيندفع المائع صاعداً في أنبوب الإنتاج. وتغيير التردد يغير سرعة المحرك، فيوائم المشغلون المضخة مع تدفق البئر بدلاً من خنقها."
   ],
   [
    "Into the shelter comes electrical power, by overhead line and a pole-mounted transformer or from a solar and battery system on remote pads, together with control signals from the RTU. Out of it go the high-voltage pump feed, through the vented junction box, to the ESP cable at the Wellhead and christmas tree, and low-voltage circuits to the Pad lighting and small power board and to the pumps of the Wellhead control panel and Chemical injection skid. Status and alarms leave by the communications link for the central control room.",
    "تدخل إلى المظلة القدرة الكهربائية عبر خط هوائي ومحول مثبت على عمود، أو من نظام طاقة شمسية وبطاريات في المنصات النائية، إلى جانب إشارات التحكم من وحدة الطرف البعيد. ويخرج منها خط تغذية المضخة بالجهد العالي، مروراً بصندوق التوصيل ذي التهوية، إلى كابل المضخة الغاطسة عند رأس البئر وشجرة الميلاد، ودوائر الجهد المنخفض إلى لوحة إنارة المنصة والقدرة الصغيرة وإلى مضخات لوحة تحكم رأس البئر وزلاجة حقن الكيماويات. وتغادر الحالة والإنذارات عبر وصلة الاتصالات إلى غرفة التحكم المركزية."
   ],
   [
    "Without the shelter an ESP well simply stops: the motor has no supply and the fluid column falls back. Because the switchboard also feeds smaller loads, a fault here can darken the pad and stop the dosing pumps too, so production and corrosion protection suffer at the same time. The drive's speed setting decides how much the well delivers to the gathering manifold, and its trip on loss of power or on an ESD signal is what takes the pump down safely before work starts at the tree.",
    "من دون هذه المظلة تتوقف بئر المضخة الغاطسة ببساطة: فالمحرك يفقد تغذيته ويهبط عمود المائع. ولأن لوحة المفاتيح تغذي أحمالاً أصغر أيضاً، فإن عطلاً هنا قد يطفئ إنارة المنصة ويوقف مضخات الحقن، فيتضرر الإنتاج والحماية من التآكل معاً. ويحدد ضبط سرعة المحرك مقدار ما تعطيه البئر لمشعب التجميع، وفصله عند انقطاع القدرة أو عند إشارة الإيقاف الطارئ هو ما يوقف المضخة بأمان قبل بدء العمل عند الشجرة."
   ],
   [
    "The shelter sits under a canopy at the pad edge, upwind where possible and outside the hazardous radius of the wellheads, which makes its inside a safe area by location. Ordinary industrial drives and switchgear can therefore be used. The vented junction box matters here: gas can migrate up inside the ESP cable, and the box lets it escape in the open before it reaches the panel. Any item fixed outside the shelter on a wall facing the wells must match the zone of that area, and loss of the safe condition must be noticed and acted on.",
    "تقع المظلة تحت سقف عند حافة المنصة، في اتجاه الريح ما أمكن وخارج النطاق الخطر لرؤوس الآبار، مما يجعل داخلها منطقة آمنة بحكم موقعها. ولذلك يمكن استخدام محركات ومفاتيح صناعية عادية. ولصندوق التوصيل ذي التهوية أهمية هنا: إذ يمكن أن يتسرب الغاز صاعداً داخل كابل المضخة الغاطسة، فيتيح الصندوق خروجه في الهواء الطلق قبل أن يصل إلى اللوحة. وأي بند يُثبت خارج المظلة على جدار يواجه الآبار يجب أن يطابق تصنيف تلك المنطقة، ويجب رصد زوال الوضع الآمن والتعامل معه."
   ],
   [
    "The register lists, typically, one power junction box, one Ex socket outlet, two Ex luminaires, about 25 m of cable tray, one variable speed drive, one UPS and battery system and one transformer. The drive, UPS and transformer stand inside on the shelter floor as safe-area equipment. The power junction box is the vented box on a stand between shelter and wellhead. The socket and luminaires are Ex because they are mounted on the outer face and canopy edge, where they serve the area towards the wells. The tray carries feeders from the shelter to the trench.",
    "يخصص السجل عادةً صندوق توصيل قدرة واحداً، ومقبساً Ex واحداً، واثنتين من وحدات الإنارة Ex، ونحو 25 متراً من حوامل الكابلات، ومحرك سرعة متغيرة، ونظام UPS مع بطاريات، ومحولاً واحداً. ويقف المحرك ونظام UPS والمحول في الداخل على أرضية المظلة بوصفها معدات منطقة آمنة. أما صندوق توصيل القدرة فهو الصندوق ذو التهوية المثبت على حامل بين المظلة ورأس البئر. والمقبس ووحدات الإنارة من فئة Ex لأنها مثبتة على الوجه الخارجي وحافة السقف حيث تخدم المنطقة المواجهة للآبار. وتحمل الحوامل الكابلات المغذية من المظلة إلى الخندق."
   ]
  ],
  "ex": [
   "The drive and transformer are safe-area sales, but the vented junction box, outer luminaires and socket are Ex items that come with every ESP conversion. A supplier should offer both and know which side of the boundary each sits on.",
   "المحرك والمحول مبيعات منطقة آمنة، لكن صندوق التوصيل ذا التهوية ووحدات الإنارة الخارجية والمقبس بنود Ex تأتي مع كل تحويل إلى المضخات الغاطسة. وعلى المورد أن يقدم الصنفين وأن يعرف في أي جانب من الحد يقع كل منهما."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-wellpad-whcp",
  "fac": "wellpad",
  "unit": "whcp",
  "track": "og",
  "t": [
   "The wellhead control panel, in depth",
   "لوحة تحكم رأس البئر بالتفصيل"
  ],
  "lead": [
   "A hydraulic panel that keeps every well's safety valves open while all is well and lets them close the moment fire, high pressure or an ESD calls for it.",
   "لوحة هيدروليكية تُبقي صمامات أمان كل بئر مفتوحة ما دام الوضع سليماً، وتتركها تنغلق لحظة يستدعي ذلك حريق أو ضغط مرتفع أو إيقاف طارئ."
  ],
  "p": [
   [
    "The wellhead control panel is the guardian of the wells on the pad. The safety valves on each tree and deep in each well are built to close on their own, and they stay open only while something actively holds them open. That something is this panel. Its purpose is to supply that holding pressure in normal operation and to remove it, well by well or for the whole pad, when a dangerous condition appears. A typical pad has one panel serving all its wells.",
    "لوحة تحكم رأس البئر هي حارسة الآبار على المنصة. فصمامات الأمان المركبة على كل شجرة وفي عمق كل بئر مصممة لتنغلق من تلقاء نفسها، ولا تبقى مفتوحة إلا ما دام هناك ما يُبقيها مفتوحة بفاعلية. وهذا الشيء هو هذه اللوحة. وغرضها توفير ضغط الإبقاء هذا في التشغيل العادي وإزالته، بئراً بئراً أو للمنصة كلها، عند ظهور حالة خطرة. وفي المنصة النموذجية لوحة واحدة تخدم جميع آبارها."
   ],
   [
    "The panel is a packaged skid: a reservoir of hydraulic fluid, two electric pumps, typically duty and standby, an accumulator that stores pressure so valves stay open through short pump stops, and one hydraulic circuit per well with its own pressure regulator and dump valve. A logic section, pneumatic, hydraulic or electronic, reads the shutdown inputs, among them fusible plugs that melt in a fire, high and low pressure pilots on the flowlines, and the ESD signal from the pad. Gauges, a local push-button panel and instrument junction boxes sit on the access side.",
    "اللوحة زلاجة مجمّعة تضم خزاناً للسائل الهيدروليكي، ومضختين كهربائيتين عادةً إحداهما عاملة والأخرى احتياطية، ومركماً يخزن الضغط لتبقى الصمامات مفتوحة أثناء توقف المضخات القصير، ودائرة هيدروليكية لكل بئر بمنظم ضغط وصمام تفريغ خاصين بها. ويقرأ قسم منطقي، هوائي أو هيدروليكي أو إلكتروني، مدخلات الإيقاف، ومنها السدادات المنصهرة التي تذوب عند الحريق، ومستشعرات الضغط المرتفع والمنخفض على خطوط التدفق، وإشارة الإيقاف الطارئ من المنصة. وتقع العدادات ولوحة أزرار محلية وصناديق توصيل الأجهزة على جانب الوصول."
   ],
   [
    "In normal running the pumps charge the accumulator and keep each well circuit at the pressure that compresses the springs in the valve actuators, so the valves stay open. When a shutdown input trips, the logic opens the dump valve of the affected circuit, the fluid returns to the reservoir, and the actuator springs drive the valves shut. The sequence is ordered: the surface wing valve closes first, then the upper master, and the subsurface valve last, so each valve closes against little flow. Reopening needs a deliberate local reset once the cause is cleared.",
    "في التشغيل العادي تشحن المضخات المركم وتُبقي دائرة كل بئر عند الضغط الذي يضغط النوابض في مشغلات الصمامات فتبقى الصمامات مفتوحة. وعندما ينطلق أحد مدخلات الإيقاف يفتح القسم المنطقي صمام التفريغ في الدائرة المعنية، فيعود السائل إلى الخزان، وتدفع نوابض المشغلات الصمامات إلى الإغلاق. ويجري التسلسل بترتيب: يُغلق صمام الجناح السطحي أولاً، ثم الصمام الرئيسي العلوي، ثم صمام قاع البئر أخيراً، كي ينغلق كل صمام في وجه تدفق قليل. ولا تُعاد فتحها إلا بإعادة ضبط محلية متعمدة بعد زوال السبب."
   ],
   [
    "The panel takes electrical power for its pumps from the ESP drive and switchboard shelter and receives shutdown commands from the pad ESD station and the RTU. Its outputs are hydraulic: small-bore tubing runs from each well circuit to the surface safety valve actuator and down through the wellhead to the subsurface valve of every Wellhead and christmas tree. It also exchanges status with the Beam pump (pumpjack) and the Chemical injection skid, which are stopped on a pad shutdown, and its alarms and valve positions go back to the RTU.",
    "تأخذ اللوحة القدرة الكهربائية لمضخاتها من مظلة محرك ولوحة مفاتيح المضخة الغاطسة، وتتلقى أوامر الإيقاف من محطة الإيقاف الطارئ في المنصة ومن وحدة الطرف البعيد. ومخرجاتها هيدروليكية: أنابيب صغيرة القطر تمتد من دائرة كل بئر إلى مشغل صمام الأمان السطحي ونزولاً عبر رأس البئر إلى صمام قاع البئر في كل رأس بئر وشجرة ميلاد. كما تتبادل الحالة مع مضخة الرافعة (المضخة الهزازة) وزلاجة حقن الكيماويات اللتين تتوقفان عند إيقاف المنصة، وتعود إنذاراتها ومواضع الصمامات إلى وحدة الطرف البعيد."
   ],
   [
    "Every well on the pad depends on this panel to stay open, so if its pumps stop for too long the accumulator drains and the wells close one after another, cutting the flow to the gathering manifold even though nothing dangerous happened. That is the safe way to fail, but it costs production, which is why two pumps and a stored reserve are standard. The other units also rely on it in an emergency: no other device on the pad can close the wells as quickly and reliably.",
    "تعتمد كل بئر في المنصة على هذه اللوحة لتبقى مفتوحة، فإذا توقفت مضخاتها مدة طويلة نفد المركم وانغلقت الآبار واحدة بعد أخرى، فانقطع التدفق إلى مشعب التجميع مع أنه لم يحدث شيء خطر. وهذه هي الطريقة الآمنة للفشل، لكنها تكلف إنتاجاً، ولهذا كان وجود مضختين واحتياطي مخزون أمراً معتاداً. وتعتمد عليها الوحدات الأخرى أيضاً في الطوارئ، إذ لا يوجد جهاز آخر على المنصة يستطيع إغلاق الآبار بالسرعة والموثوقية نفسيهما."
   ],
   [
    "The panel stands outdoors on a concrete pad at the edge of the well row, close enough to keep hydraulic runs short yet outside the closest hazardous radius of the trees. Its own hydraulic fluid is not flammable gas, but gas from the wells can reach it if a leak occurs, so the location is classified Zone 2, IIA, T3. Equipment here must be at least EPL Gc: Ex ec for motors and terminals, where good construction prevents sparks in normal service, or any type approved for Zone 1, such as Ex d or Ex i.",
    "تقف اللوحة في العراء على قاعدة خرسانية عند حافة صف الآبار، قريبة بما يكفي لإبقاء الخطوط الهيدروليكية قصيرة، لكنها خارج أقرب نطاق خطر للأشجار. والسائل الهيدروليكي ليس غازاً قابلاً للاشتعال، لكن غاز الآبار قد يصل إليها إذا حدث تسرب، لذا يُصنَّف الموقع Zone 2 بمجموعة IIA وفئة T3. ويجب أن تبلغ المعدات هنا مستوى EPL Gc على الأقل: Ex ec للمحركات والأطراف، حيث يمنع البناء الجيد الشرر في الخدمة العادية، أو أي نوع معتمد لـ Zone 1 مثل Ex d أو Ex i."
   ],
   [
    "The register lists, typically, two local control stations, one emergency stop station, one multi-function control panel, one power junction box, two instrument junction boxes, one Ex luminaire, about 15 m of tray and twelve Ex cable glands. The two control stations sit beside the pump motors so each can be started and isolated locally. The emergency stop station is placed on the escape route, letting anyone shut the pad in from outside. The control panel is the front face of the skid. The instrument boxes gather pressure switches and fusible loop signals at the skid edge.",
    "يخصص السجل عادةً محطتي تحكم محليتين، ومحطة إيقاف طارئ واحدة، ولوحة تحكم متعددة الوظائف، وصندوق توصيل قدرة، وصندوقي توصيل للأجهزة، ووحدة إنارة Ex واحدة، ونحو 15 متراً من الحوامل، واثنتي عشرة جلبة كابل Ex. وتقع محطتا التحكم بجانب محركي المضختين ليمكن تشغيل كل منهما وعزله محلياً. وتوضع محطة الإيقاف الطارئ على طريق الهروب لتتيح لأي شخص إغلاق المنصة من الخارج. ولوحة التحكم هي الواجهة الأمامية للزلاجة. وتجمع صناديق الأجهزة مفاتيح الضغط وإشارات حلقة السدادات المنصهرة عند حافة الزلاجة."
   ]
  ],
  "ex": [
   "The panel turns into a cluster of Zone 2 orders per pad: control stations, an emergency stop, junction boxes and glands. Reliability and clear, durable marking matter because these items sit in the safety chain.",
   "تتحول هذه اللوحة إلى مجموعة طلبيات صالحة لـ Zone 2 في كل منصة: محطات تحكم ومحطة إيقاف طارئ وصناديق توصيل وجلب. وتهم الموثوقية ووضوح العلامات ومتانتها لأن هذه البنود جزء من سلسلة السلامة."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-wellpad-chem",
  "fac": "wellpad",
  "unit": "chem",
  "track": "og",
  "t": [
   "The chemical injection skid, in depth",
   "زلاجة حقن الكيماويات بالتفصيل"
  ],
  "lead": [
   "Small tanks and metering pumps that feed corrosion inhibitor, scale inhibitor and demulsifier into each well's stream in measured doses.",
   "خزانات صغيرة ومضخات معايرة تغذي تيار كل بئر بجرعات محسوبة من مثبط التآكل ومثبط الترسبات ومزيل الاستحلاب."
  ],
  "p": [
   [
    "The chemical injection skid protects the wells, flowlines and downstream plant from the fluids they carry. Reservoir water is salty, the gas can be sour and corrosive, dissolved minerals form scale as pressure drops, and oil and water can bind into tight emulsions. Small, steady doses of the right chemical, added as early as possible, slow all of these problems. That is why the skid sits on the pad itself, one per pad typically, injecting at the tree rather than waiting until the fluid reaches the plant.",
    "تحمي زلاجة حقن الكيماويات الآبارَ وخطوط التدفق والمنشآت اللاحقة من الموائع التي تحملها. فماء المكمن مالح، والغاز قد يكون حامضاً وأكّالاً، والمعادن الذائبة تكوّن ترسبات مع انخفاض الضغط، والنفط والماء قد يرتبطان في مستحلبات متماسكة. والجرعات الصغيرة المنتظمة من المادة الكيميائية المناسبة، إذا أضيفت في أبكر وقت ممكن، تبطئ كل هذه المشكلات. ولهذا تقع الزلاجة على المنصة نفسها، واحدة لكل منصة عادةً، فتحقن عند الشجرة بدلاً من الانتظار حتى يصل المائع إلى المنشأة."
   ],
   [
    "On a common steel base the skid carries small storage tanks, one for each chemical: corrosion inhibitor, scale inhibitor and demulsifier. Each tank feeds a metering pump, typically a small motor-driven diaphragm or plunger pump whose stroke sets the dose. Suction strainers, calibration pots for checking the rate, pressure relief valves and outlet check valves surround the pumps. Small-bore injection lines run from the outlets to injection points on each well. Level gauges, pressure switches and a skid-edge instrument junction box report the state of the system.",
    "تحمل الزلاجة على قاعدة فولاذية مشتركة خزانات تخزين صغيرة، واحداً لكل مادة كيميائية: مثبط التآكل، ومثبط الترسبات، ومزيل الاستحلاب. ويغذي كل خزان مضخة معايرة، وهي عادةً مضخة صغيرة غشائية أو مكبسية يديرها محرك ويحدد شوطها الجرعة. وتحيط بالمضخات مصافٍ للشفط وأوعية معايرة لفحص المعدل وصمامات تنفيس للضغط وصمامات لا رجعية عند المخارج. وتمتد خطوط حقن صغيرة القطر من المخارج إلى نقاط الحقن في كل بئر. وتُبلغ مقاييس المستوى ومفاتيح الضغط وصندوق توصيل للأجهزة عند حافة الزلاجة عن حالة النظام."
   ],
   [
    "A positive displacement pump pushes a fixed volume with every stroke, so the dose depends only on stroke length and speed, not on the pressure in the flowline. Operators set each pump to the rate the chemists recommend for that well, and check it by timing the drop in the calibration pot. The chemical is drawn from its tank, raised above flowline pressure and pushed through the check valve into the injection point, where a quill spreads it into the stream. A pressure switch stops the pump if a line blocks.",
    "تدفع مضخة الإزاحة الموجبة حجماً ثابتاً مع كل شوط، لذا تعتمد الجرعة على طول الشوط وسرعته فقط، لا على الضغط في خط التدفق. ويضبط المشغلون كل مضخة على المعدل الذي يوصي به الكيميائيون لتلك البئر، ويتحققون منه بقياس زمن انخفاض المستوى في وعاء المعايرة. وتُسحب المادة من خزانها، ويُرفع ضغطها فوق ضغط خط التدفق، وتُدفع عبر الصمام اللارجعي إلى نقطة الحقن حيث تنشرها أداة حقن في التيار. ويوقف مفتاح ضغط المضخة إذا انسد أحد الخطوط."
   ],
   [
    "Chemicals arrive by truck and are transferred into the skid tanks, and power for the pump motors comes from the switchboard in the ESP drive and switchboard shelter. The outputs are the dosed chemical streams, delivered through injection lines to the kill wing or a flowline point at each Wellhead and christmas tree. From there the protected stream leaves the pad in the flowline towards the gathering manifold. The skid also accepts a stop command from the Wellhead control panel, so dosing halts when the wells are shut in.",
    "تصل الكيماويات بالشاحنات وتُنقل إلى خزانات الزلاجة، وتأتي القدرة لمحركات المضخات من لوحة المفاتيح في مظلة محرك ولوحة مفاتيح المضخة الغاطسة. والمخرجات هي تيارات الكيماويات المحقونة، التي تصل عبر خطوط الحقن إلى جناح الحقن أو إلى نقطة على خط التدفق عند كل رأس بئر وشجرة ميلاد. ومن هناك يغادر التيار المحمي المنصة في خط التدفق نحو مشعب التجميع. كما تتقبل الزلاجة أمر إيقاف من لوحة تحكم رأس البئر، فيتوقف الحقن عند إغلاق الآبار."
   ],
   [
    "The benefit of the skid is felt far downstream. Inhibitor protects the flowline steel all the way to the manifold, scale inhibitor keeps valves and chokes free, and demulsifier makes the separators at the GOSP work faster. If the skid stops for a short time nothing visible happens; if it stays down, corrosion rates climb, scale builds in tubing and pumps, and emulsions upset separation downstream. That slow, hidden failure is why its pumps are monitored and its tanks are refilled on a schedule.",
    "تظهر فائدة الزلاجة بعيداً في المراحل اللاحقة. فالمثبط يحمي فولاذ خط التدفق حتى المشعب، ومثبط الترسبات يُبقي الصمامات وصمامات الخنق نظيفة، ومزيل الاستحلاب يسرّع عمل الفواصل في محطة فصل الغاز عن النفط. وإذا توقفت الزلاجة مدة قصيرة لا يحدث شيء ظاهر، أما إذا طال توقفها فترتفع معدلات التآكل، وتتراكم الترسبات في أنابيب الإنتاج والمضخات، وتخل المستحلبات بعملية الفصل لاحقاً. وهذا الفشل البطيء الخفي هو سبب مراقبة مضخاتها وإعادة ملء خزاناتها وفق جدول."
   ],
   [
    "The skid stands outdoors on its own concrete pad near the wells, so injection lines stay short, with a walkway around it and space for a truck to reach the filling point. Many of the chemicals are carried in flammable solvents, and well gas can drift over in a leak, so the area is Zone 2, IIA, T3. Equipment must reach EPL Gc. Pump motors are typically Ex ec, the non-sparking type in which careful construction prevents arcs and hot spots; instrument circuits are often Ex i, where energy is limited too low to ignite gas.",
    "تقف الزلاجة في العراء على قاعدة خرسانية خاصة بها قرب الآبار لتبقى خطوط الحقن قصيرة، ويحيط بها ممر ومساحة تتيح للشاحنة الوصول إلى نقطة التعبئة. وكثير من الكيماويات محمول في مذيبات قابلة للاشتعال، وقد ينجرف غاز الآبار إليها عند التسرب، لذا تُصنَّف المنطقة Zone 2 بمجموعة IIA وفئة T3. ويجب أن تبلغ المعدات مستوى EPL Gc. وتكون محركات المضخات عادةً Ex ec، وهو النوع غير المولد للشرر الذي يمنع فيه البناء الدقيق الأقواس والنقاط الساخنة، بينما تكون دوائر الأجهزة غالباً Ex i حيث تُحد الطاقة إلى مستوى أدنى من أن يشعل الغاز."
   ],
   [
    "The register lists, typically, three local control stations, one power junction box, one instrument junction box, one Ex socket outlet, one Ex luminaire, about 15 m of tray and twelve Ex cable glands. There is one control station per pump motor, mounted on the skid frame next to its pump, so each dose line can be stopped and isolated separately. The power box distributes the incoming feeder to the three motors. The instrument box at the skid edge collects level and pressure signals. The socket serves portable transfer pumps and tools, and the luminaire lights the filling point.",
    "يخصص السجل عادةً ثلاث محطات تحكم محلية، وصندوق توصيل قدرة، وصندوق توصيل للأجهزة، ومقبساً Ex، ووحدة إنارة Ex، ونحو 15 متراً من الحوامل، واثنتي عشرة جلبة كابل Ex. وهناك محطة تحكم لكل محرك مضخة، مثبتة على إطار الزلاجة بجانب مضختها، ليمكن إيقاف كل خط جرعة وعزله منفرداً. ويوزع صندوق القدرة الكابل المغذي على المحركات الثلاثة. ويجمع صندوق الأجهزة عند حافة الزلاجة إشارات المستوى والضغط. ويخدم المقبس مضخات النقل المحمولة والأدوات، وتضيء وحدة الإنارة نقطة التعبئة."
   ]
  ],
  "ex": [
   "Chemical skids are small but numerous, each needing several Zone 2 control stations and junction boxes that resist chemical splash as well as sun. Enclosure material and gasket compatibility with the dosing chemicals are real selling points.",
   "زلاجات الكيماويات صغيرة لكنها كثيرة، وتحتاج كل منها إلى عدة محطات تحكم وصناديق توصيل لـ Zone 2 تقاوم رذاذ الكيماويات والشمس معاً. ومادة الغلاف وتوافق الحشوات مع كيماويات الحقن نقاط بيع حقيقية."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-wellpad-padlight",
  "fac": "wellpad",
  "unit": "padlight",
  "track": "og",
  "t": [
   "Pad lighting and small power, in depth",
   "إنارة المنصة والقدرة الصغيرة بالتفصيل"
  ],
  "lead": [
   "Floodlights at the pad corners, an Ex lighting board and sockets for rigs and tools: the circuits that make night work and maintenance on the pad possible.",
   "كشافات في أركان المنصة ولوحة إنارة Ex ومقابس للحفارات والأدوات: الدوائر التي تجعل العمل الليلي والصيانة على المنصة ممكنين."
  ],
  "p": [
   [
    "Pad lighting and small power covers the general electrical services every other unit relies on, rather than any one process task. Wells are visited at night, workover rigs need power, and emergencies do not wait for daylight, so the pad must be lit and must offer safe outlets for tools. This unit, typically one per pad, provides the floodlighting of the whole area, an escape light at the exit, and a small distribution board feeding sockets, so crews can see, move and plug in equipment anywhere inside the fence.",
    "تشمل إنارة المنصة والقدرة الصغيرة الخدمات الكهربائية العامة التي تعتمد عليها كل الوحدات الأخرى، بدلاً من أي مهمة معالجة بعينها. فالآبار تُزار ليلاً، وحفارات الصيانة تحتاج إلى قدرة، والطوارئ لا تنتظر النهار، لذا يجب أن تكون المنصة مضاءة وأن توفر مخارج آمنة للأدوات. وتوفر هذه الوحدة، ويوجد منها عادةً واحدة لكل منصة، الإنارة الكاشفة للمنطقة كلها، وإنارة هروب عند المخرج، ولوحة توزيع صغيرة تغذي المقابس، ليتمكن الطاقم من الرؤية والحركة وتوصيل المعدات في أي مكان داخل السياج."
   ],
   [
    "The main parts are floodlights on poles at the pad corners, aimed across the well row and access lane, and a compact Ex distribution board that holds the circuit breakers and earth-leakage devices for lighting and sockets. A photocell or timer switches the floods at dusk. Socket outlets, rated for 230 V and 400 V, are placed where rigs and maintenance tools are used. An emergency escape light, with its own battery, marks the exit route. Armoured cables on tray and in the trench link everything back to the board.",
    "الأجزاء الرئيسية هي كشافات على أعمدة في أركان المنصة موجهة عبر صف الآبار وممر الوصول، ولوحة توزيع Ex مدمجة تضم قواطع الدوائر وأجهزة حماية التسرب الأرضي للإنارة والمقابس. وتشغّل خلية ضوئية أو مؤقت الكشافات عند الغروب. وتوضع المقابس، المصنفة لجهد 230 و400 فولت، حيث تُستخدم الحفارات وأدوات الصيانة. وتحدد إنارة هروب طارئة ببطاريتها الخاصة طريق الخروج. وتربط كابلات مدرعة على الحوامل وفي الخندق كل ذلك باللوحة."
   ],
   [
    "Power comes from the pad switchboard to the lighting board, where each outgoing circuit has its own breaker and earth-leakage protection, so a fault on one floodlight or socket trips only that circuit. At dusk the photocell closes the lighting contactor and the floods come on together. Sockets are interlocked so a plug cannot be inserted or withdrawn while live, preventing a spark at the contacts. The escape light charges its battery while mains is present and lights automatically when the supply fails, guiding people out.",
    "تأتي القدرة من لوحة مفاتيح المنصة إلى لوحة الإنارة، حيث يكون لكل دائرة خارجة قاطعها وحماية تسربها الأرضي، فيفصل عطل في كشاف أو مقبس تلك الدائرة وحدها. وعند الغروب تغلق الخلية الضوئية ملامس الإنارة فتضيء الكشافات معاً. والمقابس معشّقة بحيث لا يمكن إدخال القابس أو سحبه وهو موصول بالجهد، مما يمنع حدوث شرارة عند نقاط التلامس. وتشحن إنارة الهروب بطاريتها ما دامت التغذية الرئيسية موجودة، وتضيء تلقائياً عند انقطاعها لترشد الناس إلى الخارج."
   ],
   [
    "This unit handles electricity, not process fluid. Its input is a low-voltage feeder from the switchboard in the ESP drive and switchboard shelter. Its outputs are light over the Wellhead and christmas tree row, the Beam pump (pumpjack), the Wellhead control panel and the Chemical injection skid, and socket power for the workover rig, welding sets, portable pumps and lamps brought to any of them. It also feeds the escape light at the pad exit, the route crews take when they leave the area in an alarm.",
    "تتعامل هذه الوحدة مع الكهرباء لا مع موائع المعالجة. ومدخلها كابل تغذية بجهد منخفض من لوحة المفاتيح في مظلة محرك ولوحة مفاتيح المضخة الغاطسة. ومخرجاتها الإنارة فوق صف رؤوس الآبار وأشجار الميلاد، ومضخة الرافعة (المضخة الهزازة)، ولوحة تحكم رأس البئر، وزلاجة حقن الكيماويات، وقدرة المقابس لحفارة الصيانة وأجهزة اللحام والمضخات والمصابيح المحمولة التي تُجلب إلى أي منها. كما تغذي إنارة الهروب عند مخرج المنصة، وهو الطريق الذي يسلكه الطاقم عند مغادرة المنطقة أثناء الإنذار."
   ],
   [
    "Without this unit the pad still produces, but it can no longer be worked on safely after dark. Night rounds, valve checks and repairs stop, and a workover rig arriving for a well cannot be powered from the pad. In an emergency at night, the escape light and floods are what let people find the exit and let responders see the wellheads. Good lighting is therefore part of the safety case for every other unit, even though it moves no oil itself.",
    "من دون هذه الوحدة تظل المنصة تنتج، لكن لا يمكن العمل عليها بأمان بعد حلول الظلام. فتتوقف الجولات الليلية وفحص الصمامات والإصلاحات، ولا يمكن تغذية حفارة صيانة تصل إلى إحدى الآبار من المنصة. وفي حالة الطوارئ ليلاً، تكون إنارة الهروب والكشافات هي ما يتيح للناس إيجاد المخرج ويتيح لفرق الاستجابة رؤية رؤوس الآبار. لذا فالإنارة الجيدة جزء من حالة السلامة لكل وحدة أخرى، مع أنها لا تنقل أي نفط بنفسها."
   ],
   [
    "Floodlight poles stand at the corners and along the fence, positioned to light the wells without placing the fittings right above a wellhead, and the lighting board stands where the trench enters the pad, beside the access road. The whole pad around the wells is classified, and the outer area where this unit's items sit is Zone 2, IIA, T3. Every fitting therefore needs EPL Gc at least: Ex ec luminaires, Ex e or Ex d boards, and interlocked Ex sockets. The T3 class also limits lamp surface temperatures to 200 °C.",
    "تقف أعمدة الكشافات في الأركان وعلى امتداد السياج، في مواضع تضيء الآبار دون وضع الوحدات فوق رأس بئر مباشرة، وتقف لوحة الإنارة حيث يدخل الخندق إلى المنصة بجانب طريق الوصول. والمنصة كلها حول الآبار مصنفة، والمنطقة الخارجية التي تقع فيها بنود هذه الوحدة هي Zone 2 بمجموعة IIA وفئة T3. لذا يحتاج كل بند إلى مستوى EPL Gc على الأقل: وحدات إنارة Ex ec، ولوحات Ex e أو Ex d، ومقابس Ex معشّقة. وتحد فئة T3 أيضاً حرارة أسطح المصابيح بـ 200 °C."
   ],
   [
    "The register lists, typically, one Ex distribution board, two Ex socket outlets, four Ex floodlights, one emergency escape light, about 30 m of tray and fourteen Ex cable glands. The board stands on a frame with a sunshade at the pad entrance. The four floodlights are mounted high on the corner poles so their beams cover the whole well row. The sockets are fixed on posts near the wells where rigs set up. The escape light is placed over the exit gate. Glands seal every cable entering the board and fittings.",
    "يخصص السجل عادةً لوحة توزيع Ex واحدة، ومقبسين Ex، وأربعة كشافات Ex، وإنارة هروب طارئة واحدة، ونحو 30 متراً من الحوامل، وأربع عشرة جلبة كابل Ex. وتقف اللوحة على إطار مع مظلة شمسية عند مدخل المنصة. وتُركب الكشافات الأربعة عالياً على أعمدة الأركان لتغطي حزمها صف الآبار كله. وتُثبت المقابس على أعمدة قرب الآبار حيث تتمركز الحفارات. وتوضع إنارة الهروب فوق بوابة الخروج. وتحكم الجلب إغلاق كل كابل يدخل اللوحة والوحدات."
   ]
  ],
  "ex": [
   "Lighting and small power give a supplier a repeatable package per pad: one Ex board, floods, sockets and an escape light. LED floodlights rated for high ambient and UV make the strongest offer.",
   "تمنح الإنارة والقدرة الصغيرة المورد حزمة متكررة لكل منصة: لوحة Ex وكشافات ومقابس وإنارة هروب. وتمثل كشافات LED المصنفة للحرارة المحيطة العالية والأشعة فوق البنفسجية أقوى عرض."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-manifold-hdr",
  "fac": "manifold",
  "unit": "hdr",
  "track": "og",
  "t": [
   "The production and test headers with MOVs, in depth",
   "مجمّعا الإنتاج والاختبار مع الصمامات المشغلة بمحرك بالتفصيل"
  ],
  "lead": [
   "A row of well inlets, each with two motor-operated valves, that sends every well either to production or, one at a time, to the test line.",
   "صف من مداخل الآبار لكل منها صمامان مشغلان بمحرك، يرسل كل بئر إما إلى الإنتاج وإما، واحدة تلو الأخرى، إلى خط الاختبار."
  ],
  "p": [
   [
    "The production and test headers are where the flowlines from many well pads meet and are sorted. Pipelines are expensive, so instead of running a line from every well to the GOSP, the field brings them together here and sends the combined stream onward in one trunk line. At the same time engineers need to know what each well produces, so the headers let any single well be diverted to a test line while the rest keep flowing. This sorting task is why the gathering manifold exists, and the headers are its core.",
    "مجمّعا الإنتاج والاختبار هما المكان الذي تلتقي فيه خطوط التدفق القادمة من منصات آبار كثيرة وتُفرز. فخطوط الأنابيب مكلفة، لذا بدلاً من مد خط من كل بئر إلى محطة فصل الغاز عن النفط، يجمعها الحقل هنا ويرسل التيار المجمّع في خط رئيسي واحد. وفي الوقت نفسه يحتاج المهندسون إلى معرفة إنتاج كل بئر، فيتيح المجمّعان تحويل أي بئر منفردة إلى خط اختبار بينما تواصل البقية التدفق. ومهمة الفرز هذه هي سبب وجود مشعب التجميع، والمجمّعان هما قلبه."
   ],
   [
    "The unit is a row of 8 to 24 inlet lines, each arriving from a well or pad. Every inlet splits into two branches, one to the production header and one to the test header, and each branch carries a motor-operated valve, an MOV, with an electric actuator, so each well has a pair. The two headers are large-bore pipes running along the row. Check valves stop backflow, pressure and temperature transmitters watch each inlet, and the whole bank sits on a steel skid with access platforms at walking height for the valve operators.",
    "تتكون الوحدة من صف من 8 إلى 24 خط دخول، يأتي كل منها من بئر أو منصة. وينقسم كل مدخل إلى فرعين، أحدهما إلى مجمّع الإنتاج والآخر إلى مجمّع الاختبار، ويحمل كل فرع صماماً مشغلاً بمحرك MOV بمشغل كهربائي، فيكون لكل بئر زوج منها. والمجمّعان أنبوبان كبيرا القطر يمتدان على طول الصف. وتمنع الصمامات اللارجعية التدفق العكسي، وتراقب مرسلات الضغط والحرارة كل مدخل، ويستقر الصف كله على زلاجة فولاذية مع منصات وصول على ارتفاع المشي لمشغلي الصمامات."
   ],
   [
    "No energy is added here: the headers only steer flow. In normal running each well's production MOV is open and its test MOV closed, so every stream joins the production header. To test a well, the control room opens that well's test MOV and then closes its production MOV, sending it alone into the test header. After the test, the sequence reverses and the next well takes its turn. Interlocks prevent both valves of a well from closing at once, which would block the flowline, and limit switches confirm every position.",
    "لا تُضاف أي طاقة هنا: فالمجمّعان يوجهان التدفق فقط. في التشغيل العادي يكون صمام الإنتاج لكل بئر مفتوحاً وصمام الاختبار مغلقاً، فينضم كل تيار إلى مجمّع الإنتاج. ولاختبار بئر تفتح غرفة التحكم صمام الاختبار لتلك البئر ثم تغلق صمام إنتاجها، فترسلها وحدها إلى مجمّع الاختبار. وبعد الاختبار ينعكس التسلسل وتأخذ البئر التالية دورها. وتمنع أقفال التعشيق انغلاق صمامي البئر معاً، مما قد يسد خط التدفق، وتؤكد مفاتيح النهاية كل وضع."
   ],
   [
    "Into the headers come the flowlines from the well pads, each carrying a mixed stream of oil, gas and water. The production header delivers the combined stream into the trunk line to the GOSP. The test header delivers one well at a time to the Test separator or multiphase meter skid, whose outlet rejoins production afterwards. Power for the MOV actuators comes from the small board in the RTU, telecom and power shelter, and open and close commands travel the same way from the control room. The Area lighting and ESD unit can close the inlet valves on a shutdown.",
    "تدخل إلى المجمّعين خطوط التدفق القادمة من منصات الآبار، ويحمل كل منها تياراً مختلطاً من النفط والغاز والماء. ويسلّم مجمّع الإنتاج التيار المجمّع إلى الخط الرئيسي المتجه إلى محطة فصل الغاز عن النفط. ويسلّم مجمّع الاختبار بئراً واحدة في كل مرة إلى زلاجة فاصل الاختبار أو العداد متعدد الأطوار، التي يعود مخرجها إلى الإنتاج بعد ذلك. وتأتي القدرة لمشغلات الصمامات من اللوحة الصغيرة في مظلة وحدة الطرف البعيد والاتصالات والقدرة، وتنتقل أوامر الفتح والإغلاق بالطريق نفسه من غرفة التحكم. ويمكن لوحدة إنارة المنطقة والإيقاف الطارئ إغلاق صمامات الدخول عند الإيقاف."
   ],
   [
    "The headers decide what every other unit at the station sees. The test skid has nothing to measure unless a test MOV opens, and the whole field's flow passes through the production header on its way to the GOSP. If an MOV fails closed on the production side, its well backs up and stops; if a header must be isolated, the station's entire throughput stops with it. Remote valve switching is also what lets these stations run unmanned, so a failed actuator often means a crew drive to the site.",
    "يحدد المجمّعان ما تراه كل وحدة أخرى في المحطة. فزلاجة الاختبار لا تجد ما تقيسه ما لم يُفتح صمام اختبار، ويمر تدفق الحقل كله عبر مجمّع الإنتاج في طريقه إلى محطة فصل الغاز عن النفط. وإذا انغلق صمام في جانب الإنتاج بسبب عطل تراكم الضغط في بئره وتوقفت؛ وإذا لزم عزل أحد المجمّعين توقف إنتاج المحطة كله معه. والتبديل عن بعد هو أيضاً ما يتيح تشغيل هذه المحطات دون طاقم، لذا يعني تعطل مشغل غالباً رحلة طاقم إلى الموقع."
   ],
   [
    "The valve bank stands outdoors close to where the flowlines enter the station, on a skid at walking height so every actuator and handwheel can be reached. The shelter and lighting board are kept at a distance from it. Flanges and valve stems are potential leak points, but leaks are not expected in normal operation, so the area is Zone 2, IIA, T3. The actuators and control stations need EPL Gc; many are Ex d or Ex de, flameproof motor and switch compartments with increased-safety terminals, which also satisfy Zone 1 where a station is classified more strictly.",
    "يقف صف الصمامات في العراء قرب نقطة دخول خطوط التدفق إلى المحطة، على زلاجة بارتفاع المشي ليمكن الوصول إلى كل مشغل وعجلة يدوية. وتُبقى المظلة ولوحة الإنارة على مسافة منه. والشفاه وسيقان الصمامات نقاط تسرب محتملة، لكن التسرب غير متوقع في التشغيل العادي، لذا تُصنَّف المنطقة Zone 2 بمجموعة IIA وفئة T3. وتحتاج المشغلات ومحطات التحكم إلى مستوى EPL Gc، وكثير منها Ex d أو Ex de، أي حجيرات محرك ومفاتيح مقاومة للانفجار مع أطراف بسلامة معززة، وهي تفي أيضاً بمتطلبات Zone 1 حيث تُصنَّف محطة ما تصنيفاً أشد."
   ],
   [
    "The register lists, typically, sixteen multi-function control stations, four power junction boxes, four instrument junction boxes, six Ex luminaires, about 120 m of cable tray and sixty-four Ex cable glands. Each MOV has its own Open, Stop and Close station, fixed on the skid rail beside its valve, so an operator can move it by hand while watching it. The power boxes split the incoming feeders along the row, and the instrument boxes gather limit switches and transmitters. Luminaires on the platform posts light the actuators for night work.",
    "يخصص السجل عادةً ست عشرة محطة تحكم متعددة الوظائف، وأربعة صناديق توصيل قدرة، وأربعة صناديق توصيل للأجهزة، وست وحدات إنارة Ex، ونحو 120 متراً من حوامل الكابلات، وأربعاً وستين جلبة كابل Ex. ولكل صمام مشغل بمحرك محطة فتح وإيقاف وإغلاق خاصة به، مثبتة على حاجز الزلاجة بجانب صمامها، ليتمكن المشغل من تحريكه يدوياً وهو يراقبه. وتقسم صناديق القدرة الكابلات المغذية على امتداد الصف، وتجمع صناديق الأجهزة مفاتيح النهاية والمرسلات. وتضيء وحدات الإنارة المثبتة على أعمدة المنصة المشغلات للعمل الليلي."
   ]
  ],
  "ex": [
   "With one control station and feed per MOV, a single manifold can need more than a dozen Zone 2 stations and many glands. These remote sites favour robust, low-maintenance enclosures for sun and sand.",
   "مع محطة تحكم وتغذية لكل صمام، قد يحتاج مشعب واحد إلى أكثر من اثنتي عشرة محطة لـ Zone 2 وجلب كثيرة. وتفضّل هذه المواقع النائية أغلفة متينة قليلة الصيانة تتحمل الشمس والرمال."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-manifold-mpfm",
  "fac": "manifold",
  "unit": "mpfm",
  "track": "og",
  "t": [
   "The test separator or multiphase meter skid, in depth",
   "زلاجة فاصل الاختبار أو العداد متعدد الأطوار بالتفصيل"
  ],
  "lead": [
   "The skid that measures one well at a time, either by separating its stream and metering each phase or by measuring the mixture directly.",
   "الزلاجة التي تقيس بئراً واحدة في كل مرة، إما بفصل تيارها وقياس كل طور، وإما بقياس الخليط مباشرة."
  ],
  "p": [
   [
    "The test separator or multiphase meter skid tells the field how each well is performing. Reservoir engineers need to know how much oil, gas and water every well produces, because changes in those rates reveal falling pressure, water breakthrough or a failing pump. Measuring every well continuously would be costly, so the station measures them in turn, one well at a time, through this single skid. The results feed production allocation and decisions about where to intervene, which is why the manifold carries one such skid.",
    "تخبر زلاجة فاصل الاختبار أو العداد متعدد الأطوار الحقلَ بأداء كل بئر. فمهندسو المكامن يحتاجون إلى معرفة كمية النفط والغاز والماء التي تنتجها كل بئر، لأن تغيرات هذه المعدلات تكشف انخفاض الضغط أو اختراق الماء أو تعطل مضخة. وقياس كل بئر باستمرار سيكون مكلفاً، لذا تقيسها المحطة بالتناوب، بئراً واحدة في كل مرة، عبر هذه الزلاجة الوحيدة. وتغذي النتائج توزيع الإنتاج وقرارات مواضع التدخل، ولهذا يحمل المشعب زلاجة واحدة من هذا النوع."
   ],
   [
    "Two designs exist. A test separator is a pressure vessel, horizontal or vertical, with an inlet device, a settling section, a weir and a mist extractor; it splits the stream into gas, oil and water, and each outlet carries its own meter and control valve, driven by level and pressure controllers. A multiphase flow meter is a compact spool that often combines a venturi with a gamma densitometer and works out the three phase rates without separating them. Both skids carry pressure and temperature transmitters, relief valves and instrument junction boxes.",
    "يوجد تصميمان. ففاصل الاختبار وعاء ضغط أفقي أو رأسي، فيه أداة دخول وقسم ترسيب وهدار ومستخلص للرذاذ؛ يقسم التيار إلى غاز ونفط وماء، ويحمل كل مخرج عداده وصمام تحكمه الخاص الذي تديره متحكمات المستوى والضغط. أما العداد متعدد الأطوار فبكرة أنبوبية مدمجة تجمع غالباً بين أنبوب فنتوري ومقياس كثافة بأشعة غاما، وتحسب معدلات الأطوار الثلاثة دون فصلها. وتحمل الزلاجتان مرسلات للضغط والحرارة وصمامات تنفيس وصناديق توصيل للأجهزة."
   ],
   [
    "In the test separator, gravity does the work. The stream slows on entering the vessel, gas rises to the top and passes the mist extractor, water settles to the bottom, and oil collects in the middle and spills over the weir. Level and interface controllers open each outlet valve just enough to hold the levels steady, so the meters on the three outlets read each phase directly. A multiphase meter instead measures the mixture's velocity and density at line pressure, then uses fluid property data to convert the readings to standard volumes for each phase.",
    "في فاصل الاختبار تؤدي الجاذبية العمل. إذ يتباطأ التيار عند دخول الوعاء، فيرتفع الغاز إلى الأعلى ويمر بمستخلص الرذاذ، ويترسب الماء في القاع، ويتجمع النفط في الوسط ويفيض فوق الهدار. وتفتح متحكمات المستوى والسطح الفاصل كل صمام مخرج بالقدر الذي يُبقي المستويات ثابتة، فتقرأ العدادات على المخارج الثلاثة كل طور مباشرة. أما العداد متعدد الأطوار فيقيس سرعة الخليط وكثافته عند ضغط الخط، ثم يستخدم بيانات خصائص المائع لتحويل القراءات إلى أحجام قياسية لكل طور."
   ],
   [
    "The skid receives a single well stream from the test header of the Production and test headers with MOVs unit, selected by opening that well's test valve. After measurement the separated gas, oil and water, or the unseparated stream from a multiphase meter, are recombined and returned to the production header, so nothing is lost. Measurement results go as signals to the RTU, telecom and power shelter, which sends them to the control room. Power for heat tracing, instruments and lighting comes from the same shelter, and the Area lighting and ESD unit can isolate the skid.",
    "تتلقى الزلاجة تيار بئر واحدة من مجمّع الاختبار في وحدة مجمّعي الإنتاج والاختبار مع الصمامات المشغلة بمحرك، يُختار بفتح صمام الاختبار لتلك البئر. وبعد القياس يُعاد دمج الغاز والنفط والماء المفصولة، أو التيار غير المفصول من العداد متعدد الأطوار، ويُعاد إلى مجمّع الإنتاج فلا يضيع شيء. وتذهب نتائج القياس إشاراتٍ إلى مظلة وحدة الطرف البعيد والاتصالات والقدرة التي ترسلها إلى غرفة التحكم. وتأتي القدرة لتسخين الأنابيب والأجهزة والإنارة من المظلة نفسها، ويمكن لوحدة إنارة المنطقة والإيقاف الطارئ عزل الزلاجة."
   ],
   [
    "The skid does not move product, so if it stops the field keeps producing; what is lost is knowledge. Without well tests, engineers cannot see which wells are declining, the allocation of production among wells and owners becomes uncertain, and lift equipment cannot be tuned. A stuck level controller, however, can send liquid into the gas outlet or gas into the oil line, upsetting the production header it returns to, so the skid's controls and safety valves are watched as closely as any process unit.",
    "لا تنقل الزلاجة المنتَج، لذا إذا توقفت يواصل الحقل الإنتاج؛ وما يُفقد هو المعرفة. فمن دون اختبارات الآبار لا يستطيع المهندسون رؤية الآبار المتراجعة، ويصبح توزيع الإنتاج بين الآبار والمالكين غير مؤكد، ولا يمكن ضبط معدات الرفع. غير أن تعطل متحكم مستوى قد يرسل سائلاً إلى مخرج الغاز أو غازاً إلى خط النفط، فيخل بمجمّع الإنتاج الذي يعود إليه التيار، لذا تُراقب أجهزة تحكم الزلاجة وصمامات أمانها بعناية لا تقل عن أي وحدة معالجة."
   ],
   [
    "The skid sits outdoors next to the headers so the test line is short, with platforms at the instrument nozzles and the control valves at grade. A test separator has level gauges, sample points, drains and relief vents that release gas during normal operation, so its surroundings are classified Zone 1, IIA, T3. Equipment here must reach EPL Gb: flameproof Ex d, increased safety Ex e, or intrinsically safe Ex ia or Ex ib circuits. Intrinsic safety suits the many transmitters well, because it keeps the energy in each loop too low to ignite gas even during a fault.",
    "تقع الزلاجة في العراء بجانب المجمّعين ليبقى خط الاختبار قصيراً، مع منصات عند فتحات الأجهزة وصمامات التحكم على مستوى الأرض. ولفاصل الاختبار مقاييس مستوى ونقاط أخذ عينات وتصريفات وفتحات تنفيس تطلق غازاً أثناء التشغيل العادي، لذا تُصنَّف المنطقة المحيطة به Zone 1 بمجموعة IIA وفئة T3. ويجب أن تبلغ المعدات هنا مستوى EPL Gb: المقاوم للانفجار Ex d، أو السلامة المعززة Ex e، أو دوائر السلامة الذاتية Ex ia أو Ex ib. والسلامة الذاتية تناسب المرسلات الكثيرة جيداً، لأنها تُبقي الطاقة في كل حلقة أدنى من أن تشعل الغاز حتى أثناء العطل."
   ],
   [
    "The register lists, typically, one power junction box, three instrument junction boxes, one Ex socket outlet, four Ex luminaires, about 40 m of cable tray and twenty Ex cable glands. The instrument boxes are mounted on the vessel platforms and the skid edge, collecting the level, pressure, temperature and meter signals, most of them intrinsically safe and kept apart from power cables. The power box feeds heat tracing and analysers. The luminaires light the platforms and gauge glasses, and the socket serves calibration and maintenance tools.",
    "يخصص السجل عادةً صندوق توصيل قدرة واحداً، وثلاثة صناديق توصيل للأجهزة، ومقبساً Ex واحداً، وأربع وحدات إنارة Ex، ونحو 40 متراً من حوامل الكابلات، وعشرين جلبة كابل Ex. وتُركب صناديق الأجهزة على منصات الوعاء وحافة الزلاجة، فتجمع إشارات المستوى والضغط والحرارة والعدادات، ومعظمها ذاتي السلامة ومفصول عن كابلات القدرة. ويغذي صندوق القدرة تسخين الأنابيب وأجهزة التحليل. وتضيء وحدات الإنارة المنصات وزجاجات المقاييس، ويخدم المقبس أدوات المعايرة والصيانة."
   ]
  ],
  "ex": [
   "This Zone 1 skid is instrument-heavy, so Ex i junction boxes, segregated blue cabling and Ex d or Ex e enclosures are the main sales. Suppliers who can explain intrinsically safe loop wiring win credibility here.",
   "هذه الزلاجة في Zone 1 كثيفة الأجهزة، لذا فإن صناديق التوصيل Ex i والكابلات الزرقاء المفصولة والأغلفة Ex d أو Ex e هي المبيعات الرئيسية. ويكسب المورد الذي يشرح توصيل الحلقات ذاتية السلامة المصداقية هنا."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-manifold-rtu",
  "fac": "manifold",
  "unit": "rtu",
  "track": "og",
  "t": [
   "The RTU, telecom and power shelter, in depth",
   "مظلة وحدة الطرف البعيد والاتصالات والقدرة بالتفصيل"
  ],
  "lead": [
   "The safe-area shelter that powers the station, reads every field signal and links the unmanned manifold to the central control room.",
   "المظلة الواقعة في منطقة آمنة التي تغذي المحطة بالقدرة، وتقرأ كل إشارة ميدانية، وتربط المشعب غير المأهول بغرفة التحكم المركزية."
  ],
  "p": [
   [
    "Gathering manifolds are usually unmanned, so something on site must supply power to the valves and instruments and stay in contact with the operators miles away. The RTU, telecom and power shelter does both. It is the station's small substation and its communications node in one, typically one per manifold. Through it, the control room can open and close the well valves, start a well test and see alarms, and the station keeps working through short supply interruptions thanks to its batteries.",
    "مشاعب التجميع عادةً غير مأهولة، لذا يجب أن يوجد في الموقع ما يزود الصمامات والأجهزة بالقدرة ويبقى على اتصال بالمشغلين البعيدين. وتؤدي مظلة وحدة الطرف البعيد والاتصالات والقدرة الأمرين معاً. فهي المحطة الفرعية الصغيرة للمحطة وعقدة اتصالاتها في آن واحد، ويوجد منها عادةً واحدة لكل مشعب. ومن خلالها تستطيع غرفة التحكم فتح صمامات الآبار وإغلاقها وبدء اختبار بئر ورؤية الإنذارات، وتواصل المحطة العمل خلال انقطاعات التغذية القصيرة بفضل بطارياتها."
   ],
   [
    "Inside the shelter are a transformer that steps the incoming line down to low voltage, a small motor control centre or LV board with a starter or feeder for each MOV actuator, and a UPS with batteries for the control and telecom loads. The remote terminal unit, a microprocessor-based device, holds the input and output cards wired to the field. A radio, fibre terminal or satellite link connects it to the control system. On remote sites solar panels and a battery bank may replace or back up the line supply.",
    "داخل المظلة يوجد محول يخفض جهد الخط الوارد إلى جهد منخفض، ومركز تحكم صغير بالمحركات أو لوحة جهد منخفض فيها بادئ أو مغذٍّ لكل مشغل صمام، ونظام UPS مع بطاريات لأحمال التحكم والاتصالات. وتحمل وحدة الطرف البعيد، وهي جهاز قائم على معالج دقيق، بطاقات المدخلات والمخرجات الموصولة بالميدان. ويربطها جهاز راديو أو طرف ألياف ضوئية أو وصلة أقمار صناعية بنظام التحكم. وفي المواقع النائية قد تحل الألواح الشمسية وبنك البطاريات محل تغذية الخط أو تدعمها."
   ],
   [
    "Power arrives, is transformed down and distributed through the board to each valve actuator and to heat tracing, lighting and sockets. The UPS charges its batteries while mains is present and carries the RTU and radio when it is not. The RTU reads on/off signals, such as valve limit switches, and analogue 4–20 mA signals, such as pressures, then reports them to the master station over protocols like Modbus or DNP3. Commands from the control room come back the same way and the RTU switches its outputs to move valves.",
    "تصل القدرة فيُخفض جهدها وتُوزع عبر اللوحة على كل مشغل صمام وعلى تسخين الأنابيب والإنارة والمقابس. ويشحن نظام UPS بطارياته ما دامت التغذية الرئيسية موجودة، ويحمل وحدة الطرف البعيد والراديو عند غيابها. وتقرأ وحدة الطرف البعيد إشارات التشغيل والإيقاف مثل مفاتيح نهاية الصمامات، والإشارات التماثلية 4–20 mA مثل الضغوط، ثم تبلغ بها المحطة الرئيسية عبر بروتوكولات مثل Modbus أو DNP3. وتعود الأوامر من غرفة التحكم بالطريق نفسه، فتبدّل الوحدة مخرجاتها لتحريك الصمامات."
   ],
   [
    "Into the shelter come the incoming power line and the field signals: valve positions and transmitter readings from the Production and test headers with MOVs, measurements from the Test separator or multiphase meter skid, and the status of the ESD stations in the Area lighting and ESD unit. Out of it go power feeders to every MOV actuator, to the instruments and to the lighting board, together with the commands that open and close valves. Data and alarms leave over the telecom link to the central control room, usually at the GOSP.",
    "تدخل إلى المظلة خط القدرة الوارد والإشارات الميدانية: مواضع الصمامات وقراءات المرسلات من مجمّعي الإنتاج والاختبار مع الصمامات المشغلة بمحرك، والقياسات من زلاجة فاصل الاختبار أو العداد متعدد الأطوار، وحالة محطات الإيقاف الطارئ في وحدة إنارة المنطقة والإيقاف الطارئ. ويخرج منها مغذيات القدرة إلى كل مشغل صمام وإلى الأجهزة ولوحة الإنارة، مع الأوامر التي تفتح الصمامات وتغلقها. وتغادر البيانات والإنذارات عبر وصلة الاتصالات إلى غرفة التحكم المركزية، وهي عادةً في محطة فصل الغاز عن النفط."
   ],
   [
    "Every electrical item at the station depends on this shelter. If it loses power and its batteries run down, the MOVs freeze in place, well tests stop, the lights go out and the control room loses sight of the station. If only the telecom link fails, the valves can still be worked locally, but someone has to drive out to do it. That dependence is why the shelter has battery backup and why its alarms, including loss of supply, are among the first things the control room watches.",
    "يعتمد كل بند كهربائي في المحطة على هذه المظلة. فإذا فقدت القدرة ونفدت بطارياتها تجمدت الصمامات المشغلة بمحرك في أماكنها، وتوقفت اختبارات الآبار، وانطفأت الأنوار، وفقدت غرفة التحكم رؤيتها للمحطة. وإذا تعطلت وصلة الاتصالات وحدها أمكن تشغيل الصمامات محلياً، لكن على أحد أن يقطع الطريق إلى الموقع لفعل ذلك. وهذا الاعتماد هو سبب وجود الدعم بالبطاريات، وسبب كون إنذاراتها، ومنها انقطاع التغذية، من أول ما تراقبه غرفة التحكم."
   ],
   [
    "The shelter stands at the edge of the station, upwind where possible and outside the hazardous radius around the valve bank, with cable trenches leading out to the skids. Because gas cannot reach it in any foreseeable condition, its inside is a safe area by location, and ordinary industrial switchgear, UPS and RTU cabinets are used. The boundary still matters: luminaires, sockets or detectors fixed on the outside walls facing the headers must suit Zone 2, IIA, T3, and cables leaving the shelter enter classified ground.",
    "تقف المظلة عند حافة المحطة، في اتجاه الريح ما أمكن وخارج النطاق الخطر حول صف الصمامات، مع خنادق كابلات تمتد إلى الزلاجات. ولأن الغاز لا يمكن أن يصل إليها في أي ظرف متوقع، فإن داخلها منطقة آمنة بحكم موقعها، وتُستخدم فيه مفاتيح ونظام UPS وخزائن وحدة طرف بعيد صناعية عادية. ومع ذلك يبقى الحد مهماً: فوحدات الإنارة أو المقابس أو الكواشف المثبتة على الجدران الخارجية المواجهة للمجمّعين يجب أن تناسب Zone 2 بمجموعة IIA وفئة T3، والكابلات الخارجة من المظلة تدخل أرضاً مصنفة."
   ],
   [
    "The register lists, typically, one Ex socket outlet, two Ex luminaires, about 30 m of cable tray, one motor control centre, one UPS and battery system and one transformer. The MCC, UPS and transformer are installed inside the shelter as safe-area equipment, the transformer often on its own plinth beside it. The two luminaires and the socket are Ex because they are mounted on the outside face and the canopy, where they light and serve the approach from the valve bank. The tray carries the outgoing feeders and signal cables from the shelter to the trench.",
    "يخصص السجل عادةً مقبساً Ex واحداً، ووحدتي إنارة Ex، ونحو 30 متراً من حوامل الكابلات، ومركز تحكم بالمحركات واحداً، ونظام UPS مع بطاريات، ومحولاً واحداً. ويُركب مركز التحكم ونظام UPS والمحول داخل المظلة بوصفها معدات منطقة آمنة، وغالباً ما يكون المحول على قاعدته الخاصة بجانبها. ووحدتا الإنارة والمقبس من فئة Ex لأنها مثبتة على الوجه الخارجي والسقف، حيث تضيء وتخدم الممر القادم من صف الصمامات. وتحمل الحوامل الكابلات المغذية الخارجة وكابلات الإشارات من المظلة إلى الخندق."
   ]
  ],
  "ex": [
   "The shelter mixes safe-area equipment, such as the MCC, UPS and transformer, with a few Ex items on its outer face. Knowing where the boundary runs lets a supplier quote both correctly.",
   "تجمع المظلة بين معدات المنطقة الآمنة، مثل مركز التحكم بالمحركات ونظام UPS والمحول، وعدد قليل من بنود Ex على وجهها الخارجي. ومعرفة موضع الحد تتيح للمورد تقديم عرض صحيح للصنفين."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-manifold-mfl",
  "fac": "manifold",
  "unit": "mfl",
  "track": "og",
  "t": [
   "Area lighting and ESD at the manifold, in depth",
   "إنارة المنطقة والإيقاف الطارئ في المشعب بالتفصيل"
  ],
  "lead": [
   "Floodlights, an Ex lighting board and emergency stop stations at the gate and escape route: the services that make the station safe to visit and quick to shut down.",
   "كشافات ولوحة إنارة Ex ومحطات إيقاف طارئ عند البوابة وطريق الهروب: الخدمات التي تجعل زيارة المحطة آمنة وإيقافها سريعاً."
  ],
  "p": [
   [
    "Area lighting and ESD brings together two services that every visitor to the gathering manifold relies on. The station is unmanned, so when crews arrive, often at night or in an emergency, they must be able to see the valve bank and must have a way to shut the whole station down at once. This unit provides the floodlighting, escape lighting and sockets for the site and the emergency shutdown stations at the gate and along the escape route, typically one such package per manifold.",
    "تجمع إنارة المنطقة والإيقاف الطارئ خدمتين يعتمد عليهما كل زائر لمشعب التجميع. فالمحطة غير مأهولة، لذا عندما يصل الطاقم، ليلاً في الغالب أو في حالة طارئة، يجب أن يتمكن من رؤية صف الصمامات وأن يملك وسيلة لإيقاف المحطة كلها دفعة واحدة. وتوفر هذه الوحدة الإنارة الكاشفة وإنارة الهروب والمقابس للموقع، ومحطات الإيقاف الطارئ عند البوابة وعلى طريق الهروب، ويوجد منها عادةً حزمة واحدة لكل مشعب."
   ],
   [
    "The parts are floodlights on poles or high masts around the station, an Ex lighting and small power distribution board with breakers and earth-leakage protection, socket outlets for tools and portable equipment, battery-backed escape lights along the exit route, and emergency stop stations, each a robust enclosure with a large latching push button behind a guard. Cables on tray and in the trench link the board to every fitting and the stop stations back to the RTU and the shutdown logic.",
    "الأجزاء هي كشافات على أعمدة أو صوارٍ عالية حول المحطة، ولوحة توزيع Ex للإنارة والقدرة الصغيرة بقواطع وحماية من التسرب الأرضي، ومقابس للأدوات والمعدات المحمولة، وإنارات هروب مدعومة بالبطاريات على امتداد طريق الخروج، ومحطات إيقاف طارئ، كل منها غلاف متين بزر ضغط كبير ذي إقفال خلف واقٍ. وتربط كابلات على الحوامل وفي الخندق اللوحة بكل وحدة، ومحطات الإيقاف بوحدة الطرف البعيد ومنطق الإيقاف."
   ],
   [
    "The lighting board takes a low-voltage feeder and splits it into protected circuits, so one faulty fitting trips only its own circuit. A photocell switches the floods at dusk, and the escape lights keep their batteries charged and light up if mains fails. Each emergency stop station is wired in a normally closed loop: pressing the button opens the loop, the shutdown logic sees the break and trips the station, closing the inlet MOVs and isolating power to the skids. The button stays latched until it is deliberately reset.",
    "تأخذ لوحة الإنارة كابل تغذية بجهد منخفض وتقسمه إلى دوائر محمية، فيفصل عطل في وحدة واحدة دائرتها فقط. وتشغّل خلية ضوئية الكشافات عند الغروب، وتُبقي إنارات الهروب بطارياتها مشحونة وتضيء إذا انقطعت التغذية الرئيسية. وتُوصل كل محطة إيقاف طارئ في حلقة مغلقة عادةً: فالضغط على الزر يفتح الحلقة، فيرى منطق الإيقاف الانقطاع ويوقف المحطة، فيغلق صمامات الدخول ويعزل القدرة عن الزلاجات. ويبقى الزر مقفلاً حتى يُعاد ضبطه عمداً."
   ],
   [
    "Power for the board comes from the LV board in the RTU, telecom and power shelter, and the stop stations report back to the same shelter, where the RTU passes their state to the control room. The outputs are light over the Production and test headers with MOVs and the Test separator or multiphase meter skid, socket power for maintenance on either of them, and the shutdown signal that closes the header inlet valves. No process fluid passes through this unit; it carries only electricity and signals.",
    "تأتي القدرة للوحة من لوحة الجهد المنخفض في مظلة وحدة الطرف البعيد والاتصالات والقدرة، وتبلغ محطات الإيقاف حالتها إلى المظلة نفسها، حيث تنقلها وحدة الطرف البعيد إلى غرفة التحكم. والمخرجات هي الإنارة فوق مجمّعي الإنتاج والاختبار مع الصمامات المشغلة بمحرك وزلاجة فاصل الاختبار أو العداد متعدد الأطوار، وقدرة المقابس للصيانة على أي منهما، وإشارة الإيقاف التي تغلق صمامات دخول المجمّعين. ولا يمر أي مائع معالجة عبر هذه الوحدة؛ فهي تحمل الكهرباء والإشارات فقط."
   ],
   [
    "The process units keep running if the lights fail, but nobody can work on them safely after dark, and a station visited mainly for repairs becomes hard to maintain. The ESD stations matter even more: they are the means by which a person who sees a leak or fire can stop the flow into the station from a safe spot. If a stop station failed, an emergency would have to be handled by remote command alone, which is slower and depends on the telecom link.",
    "تواصل وحدات المعالجة العمل إذا تعطلت الإنارة، لكن لا يمكن لأحد العمل عليها بأمان بعد الظلام، وتصبح صيانة محطة تُزار أساساً للإصلاحات أمراً صعباً. ومحطات الإيقاف الطارئ أهم من ذلك: فهي الوسيلة التي يستطيع بها من يرى تسرباً أو حريقاً إيقاف التدفق إلى المحطة من مكان آمن. ولو تعطلت محطة إيقاف لتعين التعامل مع الطارئ بالأوامر عن بعد وحدها، وهي أبطأ وتعتمد على وصلة الاتصالات."
   ],
   [
    "The floodlights stand around the perimeter, aimed inwards across the valve bank and skid, and the stop stations are placed at the gate and on the escape route, so a person can trip the station while moving away from danger. The lighting board stands near the shelter on the access side. The whole area around the headers and skid is classified, and the outer zone where these items sit is Zone 2, IIA, T3, so each fitting needs EPL Gc: Ex ec lighting, Ex e or Ex d boards and stations.",
    "تقف الكشافات حول المحيط موجهة إلى الداخل عبر صف الصمامات والزلاجة، وتوضع محطات الإيقاف عند البوابة وعلى طريق الهروب، ليتمكن الشخص من إيقاف المحطة وهو يبتعد عن الخطر. وتقف لوحة الإنارة قرب المظلة على جانب الوصول. والمنطقة كلها حول المجمّعين والزلاجة مصنفة، والنطاق الخارجي الذي تقع فيه هذه البنود هو Zone 2 بمجموعة IIA وفئة T3، لذا يحتاج كل بند إلى مستوى EPL Gc: إنارة Ex ec، ولوحات ومحطات Ex e أو Ex d."
   ],
   [
    "The register lists, typically, two emergency stop stations, one Ex distribution board, two Ex socket outlets, four Ex floodlights, two emergency escape lights, about 60 m of cable tray and twenty Ex cable glands. One stop station is fixed on a post at the gate and the other on the escape route. The board sits on a frame under a sunshade. The floodlights are mounted on corner poles, the escape lights along the exit path, and the sockets on posts beside the skids. The long tray run follows the trench around the station.",
    "يخصص السجل عادةً محطتي إيقاف طارئ، ولوحة توزيع Ex واحدة، ومقبسين Ex، وأربعة كشافات Ex، وإنارتي هروب طارئتين، ونحو 60 متراً من حوامل الكابلات، وعشرين جلبة كابل Ex. وتُثبت إحدى محطتي الإيقاف على عمود عند البوابة والأخرى على طريق الهروب. وتستقر اللوحة على إطار تحت مظلة شمسية. وتُركب الكشافات على أعمدة الأركان، وإنارات الهروب على امتداد مسار الخروج، والمقابس على أعمدة بجانب الزلاجات. ويتبع مسار الحوامل الطويل الخندق حول المحطة."
   ]
  ],
  "ex": [
   "Each manifold repeats the same package of Ex lighting, a board, sockets and ESD stations. Emergency stop stations need clear marking and a latching action, and floodlights must cope with high desert ambient temperatures.",
   "يكرر كل مشعب الحزمة نفسها من إنارة Ex ولوحة ومقابس ومحطات إيقاف طارئ. وتحتاج محطات الإيقاف الطارئ إلى علامات واضحة وآلية إقفال، ويجب أن تتحمل الكشافات درجات الحرارة المحيطة العالية في الصحراء."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-inlet",
  "fac": "gosp",
  "unit": "inlet",
  "track": "og",
  "t": [
   "The inlet manifold and slug catcher, in depth",
   "مشعب الدخول ومصيدة الدفقات بالتفصيل"
  ],
  "lead": [
   "The front door of the GOSP: it receives every trunk line from the field, catches liquid slugs and pigs, and hands a steadier stream to the separators.",
   "الباب الأمامي لمحطة فصل الغاز عن النفط: يستقبل كل الخطوط الرئيسية من الحقل، ويلتقط دفقات السائل والكاشطات، ويسلّم الفواصل تياراً أكثر انتظاماً."
  ],
  "p": [
   [
    "The inlet manifold and slug catcher is where the raw well stream from the whole field enters the GOSP. Trunk lines arrive from the gathering manifolds carrying oil, gas and water together, and that mixture does not flow smoothly: liquid gathers in low points and moves in large plugs called slugs, and pigs sent through the lines push more liquid ahead of them. This unit exists to receive all those lines in one place, to absorb the surges, and to let the plant isolate the field in an emergency.",
    "مشعب الدخول ومصيدة الدفقات هما المكان الذي يدخل منه تيار الآبار الخام من الحقل كله إلى محطة فصل الغاز عن النفط. إذ تصل الخطوط الرئيسية من مشاعب التجميع حاملة النفط والغاز والماء معاً، وهذا الخليط لا يتدفق بانتظام: فالسائل يتجمع في المواضع المنخفضة ويتحرك في سدادات كبيرة تسمى الدفقات، والكاشطات المرسلة عبر الخطوط تدفع مزيداً من السائل أمامها. وتوجد هذه الوحدة لاستقبال كل تلك الخطوط في مكان واحد، وامتصاص الاندفاعات، وتمكين المنشأة من عزل الحقل في حالات الطوارئ."
   ],
   [
    "Each trunk line ends in a pig receiver, an enlarged trap with a quick-opening closure where pigs are caught and removed. Downstream stand the ESD valves that can shut each line in, then the inlet headers with motor-operated and actuated valves that route the flow. The slug catcher follows, either a single large vessel or a finger-type array of long parallel pipes that together give the buffer volume. Level and pressure transmitters, pig signallers, relief valves and drain lines complete the unit.",
    "ينتهي كل خط رئيسي بمستقبِل كاشطات، وهو مصيدة موسّعة بغطاء سريع الفتح تُلتقط فيها الكاشطات وتُزال. وبعدها تقف صمامات الإيقاف الطارئ القادرة على إغلاق كل خط، ثم مجمّعات الدخول بصمامات مشغلة بمحرك أو بمشغلات أخرى توجّه التدفق. وتليها مصيدة الدفقات، وهي إما وعاء كبير واحد وإما مصفوفة إصبعية من أنابيب طويلة متوازية تعطي معاً حجم التخزين المؤقت. وتكمل مرسلات المستوى والضغط ومؤشرات مرور الكاشطات وصمامات التنفيس وخطوط التصريف الوحدة."
   ],
   [
    "Flow from the trunk lines passes the open ESD valves and enters the slug catcher, which is sized to hold the largest slug expected. When a slug arrives, the liquid level in the catcher rises instead of flooding the separators, and the outlet valve then drains that liquid onward at a steady, controlled rate while gas leaves from the top. When a pig is due, operators line up the receiver, let the pig arrive behind its slug of liquid, isolate and depressurise the trap, and open the closure to recover it.",
    "يمر التدفق القادم من الخطوط الرئيسية عبر صمامات الإيقاف الطارئ المفتوحة ويدخل مصيدة الدفقات، المصممة لتتسع لأكبر دفقة متوقعة. فعندما تصل دفقة يرتفع مستوى السائل في المصيدة بدلاً من أن يغمر الفواصل، ثم يصرّف صمام المخرج ذلك السائل بمعدل ثابت ومضبوط بينما يخرج الغاز من الأعلى. وعندما يحين وصول كاشطة يجهز المشغلون المستقبِل، ويتركون الكاشطة تصل خلف دفقة السائل، ثم يعزلون المصيدة ويخفضون ضغطها ويفتحون الغطاء لاستخراجها."
   ],
   [
    "Into the unit flows the combined production of the field, delivered by trunk lines from the gathering manifolds and well pads, often carrying sand and H2S. Out of it goes the same stream, now steadied, to the HP and LP three-phase separators. Liquids drained from the pig receivers go to closed drains, and relief valves discharge to the Flare system. Power for the valve actuators comes from the Main substation and MCC building, and the ESD valves close on command from the Control building.",
    "يتدفق إلى الوحدة إنتاج الحقل المجمّع، الذي تسلّمه الخطوط الرئيسية القادمة من مشاعب التجميع ومنصات الآبار، وغالباً ما يحمل رمالاً وكبريتيد الهيدروجين H2S. ويخرج منها التيار نفسه، وقد صار أكثر انتظاماً، إلى الفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط. وتذهب السوائل المصرّفة من مستقبِلات الكاشطات إلى المصارف المغلقة، وتفرّغ صمامات التنفيس إلى نظام الشعلة. وتأتي القدرة لمشغلات الصمامات من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات، وتنغلق صمامات الإيقاف الطارئ بأمر من مبنى التحكم."
   ],
   [
    "Everything downstream depends on the steadiness this unit provides. Without a slug catcher, a large plug of liquid would flood the HP separator, carry liquid into the gas compressors and trip them, and swing the levels in every vessel that follows. If the inlet ESD valves close, the whole GOSP loses its feed within minutes and the process units shut down in sequence. Its pig receivers also allow the trunk lines to be cleaned and inspected, which keeps the field's flow capacity available.",
    "يعتمد كل ما يلي على الانتظام الذي توفره هذه الوحدة. فمن دون مصيدة دفقات قد تغمر سدادة سائل كبيرة الفاصل عالي الضغط، وتحمل السائل إلى ضواغط الغاز فتوقفها، وتؤرجح المستويات في كل وعاء لاحق. وإذا انغلقت صمامات الإيقاف الطارئ عند الدخول فقدت المحطة كلها تغذيتها في غضون دقائق وتوقفت وحدات المعالجة بالتسلسل. كما تتيح مستقبِلات الكاشطات تنظيف الخطوط الرئيسية وفحصها، مما يحافظ على قدرة الحقل على التدفق."
   ],
   [
    "The unit sits outdoors at the edge of the plant where the trunk lines arrive, close to the pipe entry and on the side facing the field, with roads that let a crane reach the pig receivers. Finger-type catchers need a large footprint. The area is Zone 2, IIA, T3, because flanges and valves are designed not to leak in normal service; opening a pig trap is a controlled operation under permit. Equipment must reach EPL Gc, met by Ex ec non-sparking designs or by any Zone 1 type such as Ex d, Ex e or Ex i.",
    "تقع الوحدة في العراء عند حافة المنشأة حيث تصل الخطوط الرئيسية، قرب نقطة دخول الأنابيب وعلى الجانب المواجه للحقل، مع طرق تتيح لرافعة الوصول إلى مستقبِلات الكاشطات. وتحتاج المصائد الإصبعية إلى مساحة كبيرة. وتُصنَّف المنطقة Zone 2 بمجموعة IIA وفئة T3، لأن الشفاه والصمامات مصممة لعدم التسرب في الخدمة العادية؛ وفتح مصيدة الكاشطات عملية مضبوطة بتصريح عمل. ويجب أن تبلغ المعدات مستوى EPL Gc، الذي تحققه تصاميم Ex ec غير المولدة للشرر أو أي نوع صالح لـ Zone 1 مثل Ex d أو Ex e أو Ex i."
   ],
   [
    "The register lists, typically, two emergency stop stations, six multi-function control stations, three power junction boxes, six instrument junction boxes, two Ex socket outlets, twelve Ex luminaires, about 200 m of cable tray and fifty Ex cable glands. The control stations sit beside the actuated inlet valves. The emergency stops are placed at the unit's exits. Instrument boxes on the receivers and catcher collect level, pressure and pig-signal circuits. Luminaires light the receivers and platforms, and sockets serve tools during pigging.",
    "يخصص السجل عادةً محطتي إيقاف طارئ، وست محطات تحكم متعددة الوظائف، وثلاثة صناديق توصيل قدرة، وستة صناديق توصيل للأجهزة، ومقبسين Ex، واثنتي عشرة وحدة إنارة Ex، ونحو 200 متر من حوامل الكابلات، وخمسين جلبة كابل Ex. وتقع محطات التحكم بجانب صمامات الدخول المشغَّلة. وتوضع محطات الإيقاف الطارئ عند مخارج الوحدة. وتجمع صناديق الأجهزة على المستقبِلات والمصيدة دوائر المستوى والضغط وإشارات الكاشطات. وتضيء وحدات الإنارة المستقبِلات والمنصات، وتخدم المقابس الأدوات أثناء عمليات الكشط."
   ]
  ],
  "ex": [
   "The inlet area is one of the larger Zone 2 packages at a GOSP, with valve control stations, ESD stations and long tray runs. Brownfield tie-ins of new trunk lines bring repeat orders for the same items.",
   "منطقة الدخول من أكبر حزم Zone 2 في محطة فصل الغاز عن النفط، بمحطات تحكم في الصمامات ومحطات إيقاف طارئ ومسارات حوامل طويلة. وتجلب توصيلات الخطوط الرئيسية الجديدة في المنشآت القائمة طلبيات متكررة للبنود نفسها."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-hpsep",
  "fac": "gosp",
  "unit": "hpsep",
  "track": "og",
  "t": [
   "The HP and LP three-phase separators, in depth",
   "الفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط بالتفصيل"
  ],
  "lead": [
   "Large horizontal vessels where gravity and a few minutes of calm split the well stream into gas, oil and water, in stages of falling pressure.",
   "أوعية أفقية كبيرة تفصل فيها الجاذبية وبضع دقائق من الهدوء تيار الآبار إلى غاز ونفط وماء، على مراحل يتناقص فيها الضغط."
  ],
  "p": [
   [
    "The HP and LP three-phase separators perform the GOSP's central task: turning one mixed well stream into three separate streams that can each be treated in its own way. Oil must go on to drying and stabilising, gas to compression, and water to cleaning and reinjection, and none of that can begin until the phases are apart. The separators do the bulk of that work. Using a high-pressure stage followed by a low-pressure stage lets dissolved gas come out gently, so more liquid hydrocarbons stay in the oil.",
    "تؤدي الفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط المهمة المركزية لمحطة فصل الغاز عن النفط: تحويل تيار آبار مختلط واحد إلى ثلاثة تيارات منفصلة يمكن معالجة كل منها بطريقته. فالنفط يجب أن يمضي إلى التجفيف والتثبيت، والغاز إلى الضغط، والماء إلى التنظيف وإعادة الحقن، ولا يمكن بدء أي من ذلك قبل افتراق الأطوار. وتقوم الفواصل بالجزء الأكبر من هذا العمل. واستخدام مرحلة عالية الضغط تليها مرحلة منخفضة الضغط يتيح خروج الغاز الذائب بلطف، فتبقى كمية أكبر من الهيدروكربونات السائلة في النفط."
   ],
   [
    "Each separator is a horizontal pressure vessel about 4 m in diameter and 20 m long, resting on saddles. Inside, an inlet device breaks the momentum of the incoming stream, a long settling section gives the phases time to part, a weir divides the oil compartment from the water, and a mist extractor near the gas outlet catches fine droplets. Outside sit level and interface instruments, a pressure controller on the gas outlet, control valves on the oil and water outlets, relief valves, and often a sand-jetting system to wash out settled solids.",
    "كل فاصل وعاء ضغط أفقي قطره نحو 4 أمتار وطوله نحو 20 متراً، يرتكز على مساند. وفي داخله أداة دخول تكسر زخم التيار الداخل، وقسم ترسيب طويل يمنح الأطوار وقتاً لتفترق، وهدار يفصل حجيرة النفط عن الماء، ومستخلص رذاذ قرب مخرج الغاز يلتقط القطيرات الدقيقة. وفي الخارج توجد أجهزة المستوى والسطح الفاصل، ومتحكم ضغط على مخرج الغاز، وصمامات تحكم على مخرجي النفط والماء، وصمامات تنفيس، وغالباً نظام نفث رملي لغسل المواد الصلبة المترسبة."
   ],
   [
    "The stream hits the inlet device, slows and spreads along the vessel. Over a retention time of a few minutes, gravity sorts the phases by density: gas rises to the top, water sinks to the bottom, and oil floats between them and spills over the weir into its own compartment. A pressure controller holds the vessel pressure by throttling the gas outlet, while level controllers open the oil and water valves just enough to keep the oil level and the oil-water interface steady. The HP vessel's oil then drops to the lower pressure of the LP separator, releasing more gas.",
    "يصطدم التيار بأداة الدخول فيتباطأ وينتشر على طول الوعاء. وخلال زمن مكوث يبلغ بضع دقائق تفرز الجاذبية الأطوار حسب كثافتها: يرتفع الغاز إلى الأعلى، ويغوص الماء إلى القاع، ويطفو النفط بينهما ويفيض فوق الهدار إلى حجيرته الخاصة. ويحافظ متحكم الضغط على ضغط الوعاء بخنق مخرج الغاز، بينما تفتح متحكمات المستوى صمامي النفط والماء بالقدر الذي يُبقي مستوى النفط والسطح الفاصل بين النفط والماء ثابتين. ثم ينتقل نفط الوعاء عالي الضغط إلى الضغط الأدنى في الفاصل منخفض الضغط، فيتحرر مزيد من الغاز."
   ],
   [
    "The separators receive the steadied well stream from the Inlet manifold and slug catcher. Gas from the outlets goes to the Gas compression trains, the LP gas entering at a lower stage than the HP gas. Oil goes on to the Dehydrator and electrostatic desalter. Water drawn from the bottom goes to Produced water treatment. Relief valves discharge to the Flare system in an upset, and sand washed out during maintenance goes to disposal. Instrument air and nitrogen come from the Utilities unit, and the control loops run from the Control building.",
    "تتلقى الفواصل تيار الآبار المنتظم من مشعب الدخول ومصيدة الدفقات. ويذهب الغاز من مخارجها إلى قطارات ضغط الغاز، فيدخل غاز الفاصل منخفض الضغط في مرحلة أدنى من غاز الفاصل عالي الضغط. ويمضي النفط إلى وحدة نزع الماء ونازع الأملاح الكهروستاتيكي. ويذهب الماء المسحوب من القاع إلى معالجة المياه المنتجة. وتفرّغ صمامات التنفيس إلى نظام الشعلة عند الاضطراب، وتذهب الرمال المغسولة أثناء الصيانة إلى التخلص منها. ويأتي هواء الأجهزة والنيتروجين من وحدة المرافق، وتعمل حلقات التحكم من مبنى التحكم."
   ],
   [
    "Every downstream unit relies on clean separation. If the oil carries too much water, the desalter is overloaded; if gas carries liquid, the compressor scrubbers fill and the machines trip; if water carries oil, the water treatment cannot meet its limit. Should the separators stop, the plant has nowhere to send the incoming stream, so the inlet valves close and the whole GOSP comes to a halt. Their steady levels are therefore one of the most closely watched sets of readings in the control room.",
    "تعتمد كل وحدة لاحقة على فصل نظيف. فإذا حمل النفط ماءً زائداً أُثقل نازع الأملاح؛ وإذا حمل الغاز سائلاً امتلأت أوعية تنقية الضواغط وتوقفت الآلات؛ وإذا حمل الماء نفطاً عجزت معالجة المياه عن بلوغ حدها. وإذا توقفت الفواصل لم يعد للمنشأة مكان ترسل إليه التيار الداخل، فتنغلق صمامات الدخول وتتوقف المحطة كلها. لذا فإن ثبات مستوياتها من أكثر مجموعات القراءات مراقبة في غرفة التحكم."
   ],
   [
    "The vessels lie outdoors in a row along the pipe rack, on saddles at grade, with platforms at the instrument nozzles and control valves at ground level for access; a typical GOSP has four. Leaks are not expected from the welded vessel in normal operation, though flanges, instrument connections and drains could release gas if something fails, so the area is Zone 2, IIA, T3. Equipment needs EPL Gc: Ex ec lighting and junction boxes, and Ex i loops for the many level and pressure instruments, whose energy is kept too low to ignite gas.",
    "ترقد الأوعية في العراء في صف على امتداد حامل الأنابيب، على مساند عند مستوى الأرض، مع منصات عند فتحات الأجهزة وصمامات تحكم على مستوى الأرض لسهولة الوصول؛ وفي المحطة النموذجية أربعة منها. ولا يُتوقع تسرب من الوعاء الملحوم في التشغيل العادي، لكن الشفاه ووصلات الأجهزة والتصريفات قد تطلق غازاً إذا حدث عطل، لذا تُصنَّف المنطقة Zone 2 بمجموعة IIA وفئة T3. وتحتاج المعدات إلى مستوى EPL Gc: إنارة وصناديق توصيل Ex ec، وحلقات Ex i لأجهزة المستوى والضغط الكثيرة، التي تُبقى طاقتها أدنى من أن تشعل الغاز."
   ],
   [
    "The register lists, typically, one power junction box, four instrument junction boxes, one Ex socket outlet, ten Ex luminaires, two emergency escape lights, about 80 m of cable tray and thirty Ex cable glands. The instrument boxes are mounted on the vessel platforms, where they gather the level, interface and pressure circuits, many of them intrinsically safe. The luminaires light platforms, ladders and gauge glasses, and the escape lights mark the stairs down. The power box feeds heat tracing and the socket, which serves maintenance tools.",
    "يخصص السجل عادةً صندوق توصيل قدرة واحداً، وأربعة صناديق توصيل للأجهزة، ومقبساً Ex واحداً، وعشر وحدات إنارة Ex، وإنارتي هروب طارئتين، ونحو 80 متراً من حوامل الكابلات، وثلاثين جلبة كابل Ex. وتُركب صناديق الأجهزة على منصات الأوعية حيث تجمع دوائر المستوى والسطح الفاصل والضغط، وكثير منها ذاتي السلامة. وتضيء وحدات الإنارة المنصات والسلالم وزجاجات المقاييس، وتحدد إنارتا الهروب الدرج النازل. ويغذي صندوق القدرة تسخين الأنابيب والمقبس الذي يخدم أدوات الصيانة."
   ]
  ],
  "ex": [
   "Separators need little power but many instrument circuits, so Ex i junction boxes and platform lighting are the main business. Multiplied by four or more vessels per GOSP, the volumes are significant.",
   "تحتاج الفواصل إلى قدرة قليلة لكن إلى دوائر أجهزة كثيرة، لذا فإن صناديق التوصيل Ex i وإنارة المنصات هي العمل الرئيسي. وعند ضربها في أربعة أوعية أو أكثر لكل محطة تصبح الكميات كبيرة."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-desalter",
  "fac": "gosp",
  "unit": "desalter",
  "track": "og",
  "t": [
   "The dehydrator and electrostatic desalter, in depth",
   "وحدة نزع الماء ونازع الأملاح الكهروستاتيكي بالتفصيل"
  ],
  "lead": [
   "Vessels where wash water and a high-voltage electric field pull the last droplets of salty water out of the crude.",
   "أوعية يسحب فيها ماء الغسل ومجال كهربائي عالي الجهد آخر قطيرات الماء المالح من النفط الخام."
  ],
  "p": [
   [
    "The dehydrator and electrostatic desalter finish the job the separators begin. After separation the oil still holds fine droplets of water, and that water carries dissolved salt. Salt and water corrode pipelines and tanks, foul heat exchangers and are penalised by buyers, so crude for export must meet tight limits on both. Gravity alone works too slowly on such small droplets, so this unit uses wash water and an electric field to make them grow and fall out. A typical GOSP has two of these vessels.",
    "تكمل وحدة نزع الماء ونازع الأملاح الكهروستاتيكي العمل الذي تبدؤه الفواصل. فبعد الفصل يظل النفط محتوياً على قطيرات ماء دقيقة، وهذا الماء يحمل أملاحاً ذائبة. والملح والماء يسببان تآكل خطوط الأنابيب والخزانات، ويلوثان المبادلات الحرارية، ويعاقب عليهما المشترون، لذا يجب أن يفي الخام المعد للتصدير بحدود صارمة لكليهما. والجاذبية وحدها تعمل ببطء شديد على قطيرات بهذا الصغر، لذا تستخدم هذه الوحدة ماء الغسل ومجالاً كهربائياً لتكبر القطيرات وتسقط. وفي المحطة النموذجية وعاءان من هذا النوع."
   ],
   [
    "The unit consists of a dehydrator vessel and a desalter vessel, both horizontal and similar in build. Ahead of the desalter, a wash water line and a mixing point blend fresh water into the oil. Inside each vessel, electrode grids hang in the oil, energised by a transformer mounted on top of the vessel. A water outlet at the bottom, an oil collector at the top, interface level instruments and the transformer's power control unit complete the system, together with wash water and brine pumps.",
    "تتكون الوحدة من وعاء لنزع الماء ووعاء لنزع الأملاح، كلاهما أفقي ومتشابهان في البناء. وقبل نازع الأملاح يمزج خط ماء غسل ونقطة خلط الماء العذب بالنفط. وداخل كل وعاء تتدلى شبكات أقطاب كهربائية في النفط، يغذيها محول مثبت فوق الوعاء. ويكمل النظامَ مخرج للماء في القاع، ومجمّع للنفط في الأعلى، وأجهزة لمستوى السطح الفاصل، ووحدة التحكم في قدرة المحول، إلى جانب مضخات ماء الغسل والماء المالح."
   ],
   [
    "Warm crude is mixed with a small share of fresh wash water, which dilutes the salt held in the remaining droplets. The mixture enters the vessel and rises through the electrode grids, where the transformer applies 15 to 30 kV. The electric field polarises the water droplets, so neighbouring droplets attract one another, merge into larger drops and sink to the bottom, carrying the salt with them. The salty water is drawn off under interface control, and the dry, desalted oil leaves from the top. The dehydrator does the same with less emphasis on washing.",
    "يُمزج الخام الدافئ بحصة صغيرة من ماء الغسل العذب، الذي يخفف الملح الموجود في القطيرات المتبقية. ويدخل الخليط الوعاء ويصعد عبر شبكات الأقطاب، حيث يطبق المحول جهداً من 15 إلى 30 كيلوفولت. ويستقطب المجال الكهربائي قطيرات الماء، فتتجاذب القطيرات المتجاورة وتندمج في قطرات أكبر وتغوص إلى القاع حاملة الملح معها. ويُسحب الماء المالح تحت تحكم السطح الفاصل، ويخرج النفط الجاف منزوع الأملاح من الأعلى. ويؤدي وعاء نزع الماء العمل نفسه مع تركيز أقل على الغسل."
   ],
   [
    "Oil arrives from the HP and LP three-phase separators, still carrying some water and salt. The treated crude leaves for the Crude stabiliser column. The salty water drained from the bottom goes to Produced water treatment, and any gas released is routed to the gas system or the Flare system. Wash water is supplied from the plant's water system, and the transformer and pumps are fed from the Main substation and MCC building. Interface levels and transformer status are controlled and monitored from the Control building.",
    "يصل النفط من الفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط وهو لا يزال يحمل بعض الماء والملح. ويغادر الخام المعالَج إلى عمود تثبيت الخام. ويذهب الماء المالح المصرّف من القاع إلى معالجة المياه المنتجة، ويوجَّه أي غاز متحرر إلى نظام الغاز أو نظام الشعلة. ويُزوَّد ماء الغسل من شبكة مياه المنشأة، ويتغذى المحول والمضخات من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات. ويُتحكم في مستويات السطح الفاصل وحالة المحول ويُراقبان من مبنى التحكم."
   ],
   [
    "Clean, dry crude is what the stabiliser, tanks, pumps and export pipeline are designed to handle. If the desalter stops or its transformer trips, water and salt pass through: the stabiliser's reboiler fouls, tank bottoms fill with brine, and export crude may fall off specification and be rejected. A disturbed interface can also send oil into the water outlet, overloading the water treatment. Operators therefore watch the transformer current closely, since a rising current often means water is building up between the grids.",
    "الخام النظيف والجاف هو ما صُمم عمود التثبيت والخزانات والمضخات وخط التصدير للتعامل معه. فإذا توقف نازع الأملاح أو فصل محوله مرّ الماء والملح: فيتلوث مُعيد الغليان في عمود التثبيت، وتمتلئ قيعان الخزانات بالماء المالح، وقد يخرج خام التصدير عن المواصفات ويُرفض. كما أن اضطراب السطح الفاصل قد يرسل النفط إلى مخرج الماء فيُثقل معالجة المياه. لذا يراقب المشغلون تيار المحول عن كثب، لأن ارتفاع التيار يعني غالباً تراكم الماء بين الشبكات."
   ],
   [
    "The vessels lie outdoors in the process row next to the separators, with platforms giving access to the transformer and instruments on top. The unit is classified Zone 1, IIA, T3, because the transformer, its high-voltage entry, sample points and level gauges sit where gas can be present during normal operation. Equipment must reach EPL Gb. Transformer enclosures and switching parts are often Ex d, flameproof so an internal ignition cannot escape, or Ex p, pressurised to keep gas out, while instruments use Ex i loops and terminals Ex e.",
    "ترقد الأوعية في العراء في صف المعالجة بجانب الفواصل، مع منصات تتيح الوصول إلى المحول والأجهزة في الأعلى. وتُصنَّف الوحدة Zone 1 بمجموعة IIA وفئة T3، لأن المحول ومدخل الجهد العالي ونقاط أخذ العينات ومقاييس المستوى تقع حيث يمكن أن يوجد الغاز أثناء التشغيل العادي. ويجب أن تبلغ المعدات مستوى EPL Gb. وكثيراً ما تكون أغلفة المحولات وأجزاء التبديل Ex d، أي مقاومة للانفجار بحيث لا يفلت أي اشتعال داخلي، أو Ex p، أي مضغوطة لإبقاء الغاز خارجها، بينما تستخدم الأجهزة حلقات Ex i والأطراف Ex e."
   ],
   [
    "The register lists, typically, two local control stations, one multi-function control panel, two power junction boxes, two instrument junction boxes, one Ex socket outlet, eight Ex luminaires, about 60 m of cable tray and twenty-four Ex cable glands. The control stations stand beside the wash water and brine pump motors. The control panel serves the transformer's power unit at grade. Power boxes feed the transformer and pumps; instrument boxes on the platform collect interface and pressure loops. Luminaires light the platforms and the transformer area.",
    "يخصص السجل عادةً محطتي تحكم محليتين، ولوحة تحكم متعددة الوظائف، وصندوقي توصيل قدرة، وصندوقي توصيل للأجهزة، ومقبساً Ex واحداً، وثماني وحدات إنارة Ex، ونحو 60 متراً من حوامل الكابلات، وأربعاً وعشرين جلبة كابل Ex. وتقف محطتا التحكم بجانب محركي مضختي ماء الغسل والماء المالح. وتخدم لوحة التحكم وحدة قدرة المحول على مستوى الأرض. وتغذي صناديق القدرة المحول والمضخات، وتجمع صناديق الأجهزة على المنصة حلقات السطح الفاصل والضغط. وتضيء وحدات الإنارة المنصات ومنطقة المحول."
   ]
  ],
  "ex": [
   "The desalter is a Zone 1 unit with a high-voltage transformer, so Ex d and Ex e enclosures, Zone 1 control stations and barrier glands are the core products. Correct gland selection for flameproof boxes is a common point of failure suppliers can help avoid.",
   "نازع الأملاح وحدة في Zone 1 بمحول عالي الجهد، لذا فإن أغلفة Ex d وEx e ومحطات التحكم لـ Zone 1 والجلب الحاجزة هي المنتجات الأساسية. واختيار الجلبة الصحيحة للصناديق المقاومة للانفجار نقطة فشل شائعة يمكن للمورد المساعدة على تجنبها."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-stab",
  "fac": "gosp",
  "unit": "stab",
  "track": "og",
  "t": [
   "The crude stabiliser column, in depth",
   "عمود تثبيت الخام بالتفصيل"
  ],
  "lead": [
   "A distillation column with a reboiler that drives the light ends out of the crude so it will not boil off in tanks, tankers or pipelines.",
   "عمود تقطير بمُعيد غليان يطرد المكونات الخفيفة من الخام كي لا يتبخر في الخزانات أو الناقلات أو خطوط الأنابيب."
  ],
  "p": [
   [
    "The crude stabiliser column makes the oil safe to store and ship. Even after separation and desalting, the crude still holds dissolved light ends, butane and lighter, that would boil off at atmospheric pressure and in the desert heat. Such crude would lose vapour from tanks, create a fire risk and fail the buyer's vapour pressure specification. The stabiliser removes these components in a controlled way so the crude meets its vapour pressure limit, and it can also strip hydrogen sulphide from sour crude.",
    "يجعل عمود تثبيت الخام النفطَ آمناً للتخزين والشحن. فحتى بعد الفصل ونزع الأملاح، يظل الخام محتوياً على مكونات خفيفة ذائبة، البيوتان وما هو أخف منه، قد تتبخر عند الضغط الجوي وفي حرارة الصحراء. ومثل هذا الخام يفقد أبخرة من الخزانات، ويخلق خطر حريق، ويخفق في استيفاء مواصفة ضغط البخار لدى المشتري. ويزيل عمود التثبيت هذه المكونات بطريقة مضبوطة كي يفي الخام بحد ضغط البخار، ويمكنه أيضاً تجريد كبريتيد الهيدروجين من الخام الحامض."
   ],
   [
    "The unit centres on a tall column shell filled with trays or packing. At its foot is a reboiler, a heat exchanger that boils part of the liquid in the column sump. Overhead, a condenser, often an air cooler with electric fans, cools the vapour leaving the top into a reflux drum. Reflux pumps return part of that liquid to the column, and bottoms pumps send the stabilised crude away. Temperature sensors along the column, differential pressure gauges across the trays, level instruments and product analysers complete the equipment.",
    "تتمحور الوحدة حول غلاف عمود طويل مملوء بالصواني أو الحشوات. وعند قاعدته مُعيد غليان، وهو مبادل حراري يغلي جزءاً من السائل في حوض العمود. وفي الأعلى مكثف، غالباً مبرد هوائي بمراوح كهربائية، يبرد البخار الخارج من القمة إلى أسطوانة الارتجاع. وتعيد مضخات الارتجاع جزءاً من ذلك السائل إلى العمود، وترسل مضخات القاع الخام المثبت بعيداً. وتكمل المعداتِ حساساتُ الحرارة على طول العمود ومقاييس فرق الضغط عبر الصواني وأجهزة المستوى ومحللات المنتجات."
   ],
   [
    "Feed crude enters partway up the column. Liquid flows down over the trays while vapour, generated by the reboiler at the bottom, rises through them. On each tray the rising vapour heats the falling liquid, and the lightest components boil out and move upward, while heavier ones stay in the liquid. At the top, the condenser turns some vapour back to liquid, and returning it as reflux sharpens the separation. Light ends leave overhead as gas, and the crude drawn from the bottom, now lean in light ends, is stable.",
    "يدخل الخام المغذّي في منتصف ارتفاع العمود تقريباً. ويتدفق السائل نزولاً فوق الصواني بينما يصعد عبرها البخار الذي يولده مُعيد الغليان في القاع. وعلى كل صينية يسخّن البخار الصاعد السائل الهابط، فتغلي أخف المكونات وتتحرك صعوداً بينما تبقى الأثقل في السائل. وفي القمة يحول المكثف بعض البخار إلى سائل، وإعادته ارتجاعاً تزيد حدة الفصل. وتغادر المكونات الخفيفة من الأعلى غازاً، ويكون الخام المسحوب من القاع، وقد قلّت فيه المكونات الخفيفة، مستقراً."
   ],
   [
    "Feed arrives from the Dehydrator and electrostatic desalter as dry, low-salt crude. Stabilised crude leaves the bottom and goes, via the transfer side of the Crude transfer and export pumps, to the Crude storage tanks. The overhead light ends go to the Gas compression trains, where they join the gas stream for sale or processing. Heat for the reboiler and power for pumps and fans come from the plant's utilities and the Main substation and MCC building, and relief valves discharge to the Flare system.",
    "تصل التغذية من وحدة نزع الماء ونازع الأملاح الكهروستاتيكي خاماً جافاً منخفض الملوحة. ويغادر الخام المثبت من القاع ويذهب، عبر جانب النقل في مضخات نقل وتصدير الخام، إلى خزانات تخزين الخام. وتذهب المكونات الخفيفة العلوية إلى قطارات ضغط الغاز حيث تنضم إلى تيار الغاز للبيع أو المعالجة. وتأتي حرارة مُعيد الغليان وقدرة المضخات والمراوح من مرافق المنشأة ومن مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات، وتفرّغ صمامات التنفيس إلى نظام الشعلة."
   ],
   [
    "The stabiliser protects the storage and export chain. If it stops, unstable crude would reach the tanks, venting vapour, raising fire risk and adding gas to the tank vents, and the export crude would fail its vapour pressure limit. Plants therefore usually stop sending crude to export rather than ship it unstabilised. The column also adds valuable light ends to the gas stream, so its operation affects what the compression trains and the downstream gas plant receive.",
    "يحمي عمود التثبيت سلسلة التخزين والتصدير. فإذا توقف وصل خام غير مستقر إلى الخزانات، فتنفث الأبخرة ويرتفع خطر الحريق ويزداد الغاز في فتحات تهوية الخزانات، ويخفق خام التصدير في حد ضغط البخار. لذا تتوقف المنشآت عادةً عن إرسال الخام للتصدير بدلاً من شحنه دون تثبيت. كما يضيف العمود مكونات خفيفة قيّمة إلى تيار الغاز، فيؤثر تشغيله فيما تتلقاه قطارات الضغط ومعمل الغاز اللاحق."
   ],
   [
    "The column stands outdoors on a concrete plinth in the structure line beside the pipe rack, with ladders and platforms every few metres up to the top manway; the reboiler, reflux drum and pumps sit at its foot. Flanges, instrument connections and pump seals would release gas only on a fault, so the unit is Zone 2, IIA, T3. Equipment needs EPL Gc: Ex ec motors on the pumps and fans, Ex ec or Ex e lighting up the platforms, and Ex i loops for the temperature profile.",
    "يقف العمود في العراء على قاعدة خرسانية في خط الهياكل بجانب حامل الأنابيب، مع سلالم ومنصات كل بضعة أمتار حتى فتحة الدخول العلوية؛ ويقع مُعيد الغليان وأسطوانة الارتجاع والمضخات عند قاعدته. ولا تطلق الشفاه ووصلات الأجهزة وموانع تسرب المضخات غازاً إلا عند العطل، لذا تُصنَّف الوحدة Zone 2 بمجموعة IIA وفئة T3. وتحتاج المعدات إلى مستوى EPL Gc: محركات Ex ec على المضخات والمراوح، وإنارة Ex ec أو Ex e على امتداد المنصات، وحلقات Ex i لقياس توزع الحرارة."
   ],
   [
    "The register lists, typically, four local control stations, two power junction boxes, four instrument junction boxes, two Ex socket outlets, sixteen Ex luminaires, three emergency escape lights, about 100 m of cable tray and forty Ex cable glands. The control stations stand at grade beside the reflux and bottoms pump motors and fan drives. The luminaires and escape lights climb the column with the platforms, lighting each landing and stair. Instrument boxes sit on several platform levels to collect temperature and pressure loops.",
    "يخصص السجل عادةً أربع محطات تحكم محلية، وصندوقي توصيل قدرة، وأربعة صناديق توصيل للأجهزة، ومقبسين Ex، وست عشرة وحدة إنارة Ex، وثلاث إنارات هروب طارئة، ونحو 100 متر من حوامل الكابلات، وأربعين جلبة كابل Ex. وتقف محطات التحكم على مستوى الأرض بجانب محركات مضخات الارتجاع والقاع ومحركات المراوح. وتصعد وحدات الإنارة وإنارات الهروب مع المنصات على العمود، فتضيء كل بسطة ودرج. وتقع صناديق الأجهزة على عدة مستويات من المنصات لتجمع حلقات الحرارة والضغط."
   ]
  ],
  "ex": [
   "A tall column means long vertical lighting runs, escape lighting and junction boxes at height, all for Zone 2. Fittings that are light, vibration-resistant and easy to relamp are valued here.",
   "العمود الطويل يعني مسارات إنارة رأسية طويلة وإنارة هروب وصناديق توصيل على ارتفاعات، وكلها لـ Zone 2. وتحظى الوحدات الخفيفة المقاومة للاهتزاز السهلة في تغيير مصابيحها بالتقدير هنا."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-crudepumps",
  "fac": "gosp",
  "unit": "crudepumps",
  "track": "og",
  "t": [
   "The crude transfer and export pumps, in depth",
   "مضخات نقل وتصدير الخام بالتفصيل"
  ],
  "lead": [
   "A row of centrifugal pumps that moves stabilised crude into the tanks and then pushes it out through the meters into the export pipeline.",
   "صف من المضخات الطاردة المركزية ينقل الخام المثبت إلى الخزانات ثم يدفعه عبر العدادات إلى خط التصدير."
  ],
  "p": [
   [
    "The crude transfer and export pumps give the finished oil the pressure it needs to leave the GOSP. After stabilising, the crude is at low pressure; it must be lifted into the storage tanks and later driven into a long export pipeline that may run to a terminal or refinery far away. Gravity cannot do that, so a bank of pumps supplies the energy. The transfer duty fills the tanks, and the export duty, with much larger machines, empties them into the pipeline. A typical GOSP has two such pump skids.",
    "تمنح مضخات نقل وتصدير الخام النفطَ النهائي الضغطَ الذي يحتاجه لمغادرة المحطة. فبعد التثبيت يكون الخام عند ضغط منخفض، ويجب رفعه إلى خزانات التخزين ثم دفعه لاحقاً في خط تصدير طويل قد يمتد إلى ميناء أو مصفاة بعيدة. والجاذبية لا تستطيع ذلك، فتوفر مجموعة من المضخات الطاقة اللازمة. وتملأ خدمة النقل الخزانات، بينما تفرغها خدمة التصدير، بآلات أكبر بكثير، في خط الأنابيب. وفي المحطة النموذجية زلاجتان من هذه المضخات."
   ],
   [
    "Each skid holds a row of centrifugal pumps on baseplates, typically two or three running plus one standby, with power ranging from 200 kW to several MW for export service, where medium-voltage motors run through variable speed drives. Each pump has a suction valve and strainer, a check valve and discharge valve, a mechanical seal with its support system, and a minimum-flow line back to suction. Couplings join pump and motor under guards. Large machines add lube oil consoles, and instruments measure pressure, flow, bearing temperature and vibration.",
    "تحمل كل زلاجة صفاً من المضخات الطاردة المركزية على قواعد، عادةً اثنتين أو ثلاثاً عاملة وواحدة احتياطية، بقدرات تتراوح بين 200 كيلوواط وعدة ميغاواط في خدمة التصدير، حيث تعمل محركات الجهد المتوسط عبر محركات سرعة متغيرة. ولكل مضخة صمام شفط ومصفاة، وصمام لا رجعي وصمام تصريف، ومانع تسرب ميكانيكي بنظام دعمه، وخط حد أدنى للتدفق يعود إلى الشفط. وتربط وصلات المضخة بالمحرك تحت واقيات. وتضيف الآلات الكبيرة وحدات زيت تزييت، وتقيس الأجهزة الضغط والتدفق وحرارة المحامل والاهتزاز."
   ],
   [
    "A centrifugal pump works by speed. Crude enters at the eye of a spinning impeller, the vanes fling it outward at high velocity, and the casing slows it down again, turning that velocity into pressure. Several stages in series give the high pressure an export line needs. The check valve stops reverse flow when a pump stops, and the minimum-flow line keeps enough liquid passing to avoid overheating when demand is low. With variable speed drives, the motor speed is adjusted to match the pipeline flow instead of throttling a valve.",
    "تعمل المضخة الطاردة المركزية بالسرعة. فيدخل الخام عند عين دافع دوّار، فتقذفه الريش نحو الخارج بسرعة عالية، ثم يبطئه الغلاف من جديد فيحول تلك السرعة إلى ضغط. وتعطي عدة مراحل متتالية الضغط العالي الذي يحتاجه خط التصدير. ويمنع الصمام اللارجعي التدفق العكسي عند توقف المضخة، ويحافظ خط الحد الأدنى للتدفق على مرور كمية كافية من السائل لتجنب السخونة عند انخفاض الطلب. ومع محركات السرعة المتغيرة تُضبط سرعة المحرك لتوافق تدفق خط الأنابيب بدلاً من خنق صمام."
   ],
   [
    "On the transfer side, the pumps take stabilised crude from the Crude stabiliser column and deliver it into the Crude storage tanks. On the export side, they draw from the tanks and push the crude through the Fiscal metering skid into the export pipeline that leaves the facility. Their motors are fed from the Main substation and MCC building, the large ones through its variable speed drives. Seal and drain leakage goes to closed drains, and pump start, stop and speed commands come from the Control building.",
    "في جانب النقل تأخذ المضخات الخام المثبت من عمود تثبيت الخام وتسلّمه إلى خزانات تخزين الخام. وفي جانب التصدير تسحب من الخزانات وتدفع الخام عبر زلاجة القياس المالي إلى خط التصدير الذي يغادر المنشأة. وتتغذى محركاتها من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات، والكبيرة منها عبر محركات السرعة المتغيرة فيه. ويذهب تسرب موانع التسرب والتصريفات إلى المصارف المغلقة، وتأتي أوامر التشغيل والإيقاف والسرعة من مبنى التحكم."
   ],
   [
    "These pumps are the last moving link between the plant and the buyer. If the transfer pumps stop, the stabiliser backs up and the process must slow down; if the export pumps stop, the tanks fill and, once they are full, production upstream has to be cut. The standby pump is there so one machine can be repaired without stopping export. Their flow also sets what the fiscal meters record, so steady pumping helps accurate custody measurement.",
    "هذه المضخات هي آخر حلقة متحركة بين المنشأة والمشتري. فإذا توقفت مضخات النقل تراكم الخام في عمود التثبيت ووجب إبطاء العملية؛ وإذا توقفت مضخات التصدير امتلأت الخزانات، ومتى امتلأت وجب خفض الإنتاج في المراحل السابقة. والمضخة الاحتياطية موجودة ليمكن إصلاح آلة دون إيقاف التصدير. كما يحدد تدفقها ما تسجله العدادات المالية، لذا يساعد الضخ المنتظم على دقة قياس نقل الملكية."
   ],
   [
    "The pumps sit outdoors in a row at grade, beside or under the pipe rack, with motors facing the access road, a control station on a stand at each motor end and a clear aisle for maintenance and lifting. Mechanical seals can weep crude vapour during normal running, so the pump area is Zone 1, IIA, T3. Equipment needs EPL Gb. Motors are commonly Ex d, whose flameproof enclosure contains an internal ignition, or Ex e, built so no sparks or hot spots arise; large machines may be Ex p, purged and kept above outside pressure.",
    "تقع المضخات في العراء في صف عند مستوى الأرض، بجانب حامل الأنابيب أو تحته، ومحركاتها مواجهة لطريق الوصول، مع محطة تحكم على حامل عند طرف كل محرك وممر خالٍ للصيانة والرفع. ويمكن أن ترشح موانع التسرب الميكانيكية أبخرة الخام أثناء التشغيل العادي، لذا تُصنَّف منطقة المضخات Zone 1 بمجموعة IIA وفئة T3. وتحتاج المعدات إلى مستوى EPL Gb. وتكون المحركات عادةً Ex d، الذي يحتوي غلافه المقاوم للانفجار أي اشتعال داخلي، أو Ex e المبني بحيث لا تنشأ شرارات أو نقاط ساخنة؛ وقد تكون الآلات الكبيرة Ex p، أي مطهرة ومحفوظة بضغط أعلى من الخارج."
   ],
   [
    "The register lists, typically, four local control stations, four power junction boxes, two instrument junction boxes, one Ex socket outlet, six Ex luminaires, about 70 m of cable tray and forty Ex cable glands. Each pump motor has its own control station with start, a lockable stop and often an ammeter and a local/remote selector, mounted within sight of the motor. The power boxes serve auxiliary feeds such as heaters and lube pumps. Instrument boxes beside the row collect vibration, temperature and seal-leak loops, and luminaires light the aisle.",
    "يخصص السجل عادةً أربع محطات تحكم محلية، وأربعة صناديق توصيل قدرة، وصندوقي توصيل للأجهزة، ومقبساً Ex واحداً، وست وحدات إنارة Ex، ونحو 70 متراً من حوامل الكابلات، وأربعين جلبة كابل Ex. ولكل محرك مضخة محطة تحكم خاصة بزر تشغيل وزر إيقاف قابل للقفل، وغالباً مقياس تيار ومفتاح اختيار محلي/عن بعد، مثبتة في مرمى نظر المحرك. وتخدم صناديق القدرة التغذيات المساعدة مثل السخانات ومضخات التزييت. وتجمع صناديق الأجهزة بجانب الصف حلقات الاهتزاز والحرارة وتسرب موانع التسرب، وتضيء وحدات الإنارة الممر."
   ]
  ],
  "ex": [
   "Each pump brings a Zone 1 control station, power boxes and many glands, and large export motors bring higher-value Ex motor accessories. Control stations with ammeters and lockable stops are standard requests here.",
   "تجلب كل مضخة محطة تحكم لـ Zone 1 وصناديق قدرة وجلباً كثيرة، وتجلب محركات التصدير الكبيرة ملحقات محركات Ex أعلى قيمة. ومحطات التحكم المزودة بمقاييس تيار وأزرار إيقاف قابلة للقفل طلبات معتادة هنا."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-gascomp",
  "fac": "gosp",
  "unit": "gascomp",
  "track": "og",
  "t": [
   "The gas compression trains, in depth",
   "قطارات ضغط الغاز بالتفصيل"
  ],
  "lead": [
   "Two or three stages of compressors, with scrubbers and coolers between them, that raise separator gas to the pressure needed for sale, gas lift or injection.",
   "مرحلتان أو ثلاث من الضواغط، بينها أوعية تنقية ومبردات، ترفع غاز الفواصل إلى الضغط اللازم للبيع أو الرفع بالغاز أو الحقن."
  ],
  "p": [
   [
    "The gas compression trains turn the gas released by separation into a useful product. Gas leaves the separators and the stabiliser at low pressure, too low to flow into a gas plant, a pipeline or back down the wells. Without compression it could only be burned in the flare. The trains raise its pressure step by step so it can be sold, processed, used for gas lift or reinjected to support the reservoir. A typical GOSP has two trains, and they are usually the largest electrical loads on the site.",
    "تحول قطارات ضغط الغاز الغازَ المتحرر من الفصل إلى منتج مفيد. فالغاز يغادر الفواصل وعمود التثبيت عند ضغط منخفض، أقل من أن يتدفق إلى معمل غاز أو خط أنابيب أو عائداً إلى الآبار. ومن دون ضغط لا يمكن إلا حرقه في الشعلة. وترفع القطارات ضغطه خطوة بخطوة ليمكن بيعه أو معالجته أو استخدامه للرفع بالغاز أو إعادة حقنه لدعم المكمن. وفي المحطة النموذجية قطاران، وهما عادةً أكبر الأحمال الكهربائية في الموقع."
   ],
   [
    "Each train has two or three compression stages, either centrifugal or reciprocating machines, driven by a gas turbine or a large electric motor with a variable speed drive, sometimes through a gearbox. Ahead of each stage stands a suction scrubber, a vessel that removes liquid droplets, and after each stage a cooler. A lube oil console, a seal gas system, an anti-surge recycle valve and blowdown valves complete the train. Vibration probes, bearing temperature sensors and surge control transmitters watch the machines, and an overhead crane serves maintenance.",
    "لكل قطار مرحلتان أو ثلاث مراحل ضغط، بآلات طاردة مركزية أو ترددية، يديرها توربين غازي أو محرك كهربائي كبير بمحرك سرعة متغيرة، وأحياناً عبر علبة تروس. وأمام كل مرحلة وعاء تنقية للشفط يزيل قطيرات السائل، وبعد كل مرحلة مبرد. وتكمل القطارَ وحدةُ زيت التزييت ونظامُ غاز موانع التسرب وصمامُ إعادة التدوير المانع للاندفاع وصماماتُ التفريغ. وتراقب الآلاتِ مجساتُ الاهتزاز وحساساتُ حرارة المحامل ومرسلاتُ التحكم في الاندفاع، وتخدم رافعة علوية أعمال الصيانة."
   ],
   [
    "Gas enters the first scrubber, where liquid drops fall out, then passes into the first compressor stage. In a centrifugal machine an impeller flings the gas outward and a diffuser turns that speed into pressure; a reciprocating machine squeezes it in cylinders. Compression heats the gas, so it is cooled before the next scrubber and stage, which saves power and condenses liquids that are removed. Centrifugal stages are limited to modest pressure ratios, which is why several are used. If flow falls too low, the anti-surge valve recycles gas so the machine does not surge.",
    "يدخل الغاز وعاء التنقية الأول حيث تسقط قطرات السائل، ثم يمر إلى مرحلة الضغط الأولى. ففي الآلة الطاردة المركزية يقذف الدافع الغاز نحو الخارج ويحول الناشر تلك السرعة إلى ضغط؛ أما الآلة الترددية فتعصره داخل أسطوانات. والضغط يسخّن الغاز، لذا يُبرَّد قبل وعاء التنقية والمرحلة التاليين، مما يوفر القدرة ويكثف سوائل تُزال. ومراحل الطرد المركزي محدودة بنسب ضغط معتدلة، ولهذا تُستخدم عدة مراحل. وإذا انخفض التدفق كثيراً يعيد صمام منع الاندفاع تدوير الغاز كي لا تتعرض الآلة للاندفاع."
   ],
   [
    "Low-pressure gas arrives from the HP and LP three-phase separators and the overhead of the Crude stabiliser column, each entering at the stage that matches its pressure. Compressed gas leaves the facility towards the gas processing plant or a pipeline, or returns to the field for gas lift and injection. Liquids knocked out in the scrubbers go back to the separators. On a trip, blowdown valves release the gas to the Flare system. Motor drives are fed from the Main substation and MCC building, and fuel gas for turbines comes from the Utilities unit.",
    "يصل الغاز منخفض الضغط من الفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط ومن قمة عمود تثبيت الخام، فيدخل كل منها في المرحلة التي توافق ضغطه. ويغادر الغاز المضغوط المنشأة نحو معمل معالجة الغاز أو خط أنابيب، أو يعود إلى الحقل للرفع بالغاز والحقن. وتعود السوائل المزالة في أوعية التنقية إلى الفواصل. وعند الفصل تطلق صمامات التفريغ الغاز إلى نظام الشعلة. وتتغذى محركات الإدارة من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات، ويأتي وقود التوربينات من وحدة المرافق."
   ],
   [
    "Compression decides whether the gas earns value or is wasted. If a train trips, its gas has nowhere to go and must be flared, and if flaring limits are reached, oil production must be cut because oil and gas come out of the wells together. Gas lift wells in the field also lose their lift gas, so their output falls. The separators depend on the compressors to hold their pressure, which makes the compression trains one of the units whose availability most affects the whole field.",
    "يقرر الضغط ما إذا كان الغاز يحقق قيمة أم يُهدر. فإذا فصل قطار لم يعد لغازه مكان يذهب إليه فيجب حرقه، وإذا بُلغت حدود الحرق وجب خفض إنتاج النفط لأن النفط والغاز يخرجان من الآبار معاً. كما تفقد آبار الرفع بالغاز في الحقل غاز رفعها فينخفض إنتاجها. وتعتمد الفواصل على الضواغط للحفاظ على ضغطها، مما يجعل قطارات الضغط من الوحدات التي يؤثر توافرها أكثر من غيرها في الحقل كله."
   ],
   [
    "The trains sit under a shelter or inside a ventilated compressor house, for noise and weather, with a crane over the machines, auxiliary skids alongside and coolers outside. Seals, valves and many flanged joints mean gas can be present in normal operation, especially under a roof where it gathers, so the area is Zone 1, IIA, T3. Equipment needs EPL Gb: Ex d or Ex e motors and junction boxes, Ex p for large motors whose enclosures are purged and pressurised, and Ex i instrument loops. Gas detectors in the house trigger ventilation and shutdown.",
    "تقع القطارات تحت مظلة أو داخل بيت ضواغط مهوّى، للحد من الضجيج والحماية من الطقس، مع رافعة فوق الآلات، وزلاجات مساعدة بجانبها، ومبردات في الخارج. وموانع التسرب والصمامات والوصلات الشفهية الكثيرة تعني إمكانية وجود الغاز في التشغيل العادي، خاصة تحت سقف يتجمع فيه، لذا تُصنَّف المنطقة Zone 1 بمجموعة IIA وفئة T3. وتحتاج المعدات إلى مستوى EPL Gb: محركات وصناديق توصيل Ex d أو Ex e، وEx p للمحركات الكبيرة التي تُطهَّر أغلفتها وتُضغط، وحلقات أجهزة Ex i. وتطلق كواشف الغاز في البيت التهوية والإيقاف."
   ],
   [
    "The register lists, typically, eight local control stations, two emergency stop stations, four power junction boxes, eight instrument junction boxes, three Ex socket outlets, twenty Ex luminaires, two Ex floodlights, four emergency escape lights, about 200 m of cable tray and eighty Ex cable glands. The control stations stand beside the auxiliary motors: lube pumps, cooler fans and heaters. The emergency stops are mounted at every exit of the house. Instrument boxes line the skid edge, luminaires hang from the shelter structure, floodlights cover the coolers, and escape lights mark the exits.",
    "يخصص السجل عادةً ثماني محطات تحكم محلية، ومحطتي إيقاف طارئ، وأربعة صناديق توصيل قدرة، وثمانية صناديق توصيل للأجهزة، وثلاثة مقابس Ex، وعشرين وحدة إنارة Ex، وكشافين Ex، وأربع إنارات هروب طارئة، ونحو 200 متر من حوامل الكابلات، وثمانين جلبة كابل Ex. وتقف محطات التحكم بجانب المحركات المساعدة: مضخات التزييت ومراوح المبردات والسخانات. وتُركب محطتا الإيقاف الطارئ عند كل مخرج من البيت. وتصطف صناديق الأجهزة على حافة الزلاجة، وتتدلى وحدات الإنارة من هيكل المظلة، وتغطي الكشافات المبردات، وتحدد إنارات الهروب المخارج."
   ]
  ],
  "ex": [
   "Compression trains are the largest single Ex package at a GOSP: Zone 1 control stations, emergency stops, many junction boxes and lighting under a roof. Large Ex p motors and their purge systems add specialised, higher-value opportunities.",
   "قطارات الضغط أكبر حزمة Ex منفردة في محطة فصل الغاز عن النفط: محطات تحكم لـ Zone 1 ومحطات إيقاف طارئ وصناديق توصيل كثيرة وإنارة تحت سقف. وتضيف محركات Ex p الكبيرة وأنظمة تطهيرها فرصاً متخصصة أعلى قيمة."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-pwt",
  "fac": "gosp",
  "unit": "pwt",
  "track": "og",
  "t": [
   "Produced water treatment, in depth",
   "معالجة المياه المنتجة بالتفصيل"
  ],
  "lead": [
   "Hydrocyclones, a degassing drum and a gas flotation unit that strip oil from the water that comes out of the wells, so it can be reinjected or disposed of.",
   "أجهزة فصل دوامية وأسطوانة نزع غاز ووحدة تعويم بالغاز تنزع النفط من الماء الخارج من الآبار ليمكن إعادة حقنه أو التخلص منه."
  ],
  "p": [
   [
    "Produced water treatment cleans the water that arrives with the oil. Many wells produce more water than oil as they age, and that water carries dispersed oil droplets, dissolved gas and solids. It cannot be reinjected into the reservoir or disposed of until the oil is removed, because oil blocks the rock pores around injection wells and harms the environment. This unit brings the oil-in-water content down to the injection or disposal limit, typically in one package per GOSP, and recovers the skimmed oil for sale.",
    "تنظف معالجة المياه المنتجة الماء الذي يصل مع النفط. فكثير من الآبار تنتج ماءً أكثر من النفط مع تقدمها في العمر، وهذا الماء يحمل قطيرات نفط مشتتة وغازاً ذائباً ومواد صلبة. ولا يمكن إعادة حقنه في المكمن أو التخلص منه قبل إزالة النفط، لأن النفط يسد مسام الصخور حول آبار الحقن ويضر بالبيئة. وتخفض هذه الوحدة محتوى النفط في الماء إلى حد الحقن أو التخلص، وعادةً في حزمة واحدة لكل محطة، وتستعيد النفط المقشوط لبيعه."
   ],
   [
    "The unit has three main stages. Hydrocyclones are cone-shaped tubes, grouped in vessels, that separate oil from water by spinning the stream. A degassing drum, operating close to atmospheric pressure, lets dissolved gas escape. An induced gas flotation unit is a tank divided into cells, where gas bubbles are introduced by impellers, eductors or spargers and a skimmer removes the oily froth. Transfer pumps, skim oil pumps, chemical dosing for coagulants, level controls and oil-in-water analysers complete the package.",
    "للوحدة ثلاث مراحل رئيسية. فأجهزة الفصل الدوامية أنابيب مخروطية الشكل مجمعة في أوعية، تفصل النفط عن الماء بتدوير التيار. وأسطوانة نزع الغاز، العاملة قرب الضغط الجوي، تتيح خروج الغاز الذائب. ووحدة التعويم بالغاز المستحث خزان مقسم إلى خلايا تُدخل فيها فقاعات الغاز بواسطة دافعات أو قاذفات أو موزعات، وتزيل مكشطة الرغوة الزيتية. وتكمل الحزمةَ مضخاتُ النقل ومضخاتُ النفط المقشوط وحقنُ المواد المخثرة وأجهزةُ التحكم في المستوى ومحللاتُ النفط في الماء."
   ],
   [
    "Water enters each hydrocyclone tangentially under pressure, so it spins down the narrowing cone. The heavier water is forced to the wall and leaves at the bottom outlet, while the lighter oil gathers in the centre and leaves through a small top outlet; the device has no moving parts. The water then flows to the degassing drum, where the drop in pressure releases dissolved gas. Finally, in the flotation cells, fine gas bubbles attach to the remaining droplets and lift them to the surface as froth, which is skimmed off. Gas rather than air is used, to avoid an explosive mixture.",
    "يدخل الماء كل جهاز فصل دوامي مماسياً تحت ضغط، فيدور نزولاً في المخروط المتضيق. ويُدفع الماء الأثقل إلى الجدار ويخرج من المخرج السفلي، بينما يتجمع النفط الأخف في المركز ويخرج من مخرج علوي صغير؛ ولا توجد في الجهاز أجزاء متحركة. ثم يتدفق الماء إلى أسطوانة نزع الغاز حيث يحرر انخفاض الضغط الغاز الذائب. وأخيراً، في خلايا التعويم، تلتصق فقاعات غاز دقيقة بالقطيرات المتبقية وترفعها إلى السطح رغوةً تُقشط. ويُستخدم الغاز بدلاً من الهواء لتجنب تكوين خليط متفجر."
   ],
   [
    "Oily water arrives from the HP and LP three-phase separators and from the Dehydrator and electrostatic desalter. The cleaned water goes on to the Water injection pumps, which send it back into the reservoir. Recovered oil is pumped back to the separators to rejoin production, and gas released in the degassing drum goes to the Flare system or the low-pressure gas system. Flotation gas and nitrogen come from the Utilities unit, and the pump motors are fed from the Main substation and MCC building.",
    "يصل الماء الزيتي من الفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط ومن وحدة نزع الماء ونازع الأملاح الكهروستاتيكي. ويمضي الماء المنظف إلى مضخات حقن المياه التي تعيده إلى المكمن. ويُضخ النفط المستعاد عائداً إلى الفواصل لينضم إلى الإنتاج، ويذهب الغاز المتحرر في أسطوانة نزع الغاز إلى نظام الشعلة أو نظام الغاز منخفض الضغط. ويأتي غاز التعويم والنيتروجين من وحدة المرافق، وتتغذى محركات المضخات من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات."
   ],
   [
    "The separators can only keep producing if their water has somewhere to go. If this unit stops, water levels rise in the separators and desalter, and the plant must cut throughput or divert water to emergency storage. Poorly treated water damages the injection wells, so reservoir pressure support suffers over time. The unit also recovers oil that would otherwise be lost, so its performance shows up both in production figures and in the condition of the reservoir.",
    "لا تستطيع الفواصل مواصلة الإنتاج إلا إذا وجد ماؤها مكاناً يذهب إليه. فإذا توقفت هذه الوحدة ارتفعت مستويات الماء في الفواصل ونازع الأملاح، ووجب على المنشأة خفض الإنتاج أو تحويل الماء إلى تخزين طارئ. والماء المعالج معالجة سيئة يتلف آبار الحقن، فيتضرر دعم ضغط المكمن مع الوقت. كما تستعيد الوحدة نفطاً كان سيضيع لولاها، لذا يظهر أداؤها في أرقام الإنتاج وفي حالة المكمن معاً."
   ],
   [
    "The package sits outdoors on concrete pads at grade near the separators and the injection pumps, with walkways around it and the skid panel on the access side. Although the stream is mostly water, it carries oil and dissolved gas, and flotation uses gas, so leaks could release flammable gas in abnormal conditions. The area is classified Zone 2, IIA, T3, and equipment must reach EPL Gc: Ex ec motors and lighting, which are built to produce no sparks in normal service, and Ex i loops for level and analyser signals.",
    "تقع الحزمة في العراء على قواعد خرسانية عند مستوى الأرض قرب الفواصل ومضخات الحقن، مع ممرات حولها ولوحة الزلاجة على جانب الوصول. ومع أن التيار ماء في معظمه، فإنه يحمل نفطاً وغازاً ذائباً، ويستخدم التعويم الغاز، لذا قد تطلق التسربات غازاً قابلاً للاشتعال في الظروف غير العادية. وتُصنَّف المنطقة Zone 2 بمجموعة IIA وفئة T3، ويجب أن تبلغ المعدات مستوى EPL Gc: محركات وإنارة Ex ec مبنية بحيث لا تنتج شرراً في الخدمة العادية، وحلقات Ex i لإشارات المستوى والمحللات."
   ],
   [
    "The register lists, typically, six local control stations, two power junction boxes, three instrument junction boxes, one Ex socket outlet, ten Ex luminaires, about 80 m of cable tray and forty Ex cable glands. Each pump and flotation impeller motor has a control station mounted beside it, so it can be isolated for maintenance. The power boxes distribute feeders across the skids. Instrument boxes at the skid edges gather level, flow and analyser circuits. Luminaires light the tank tops and walkways, and the socket serves maintenance tools.",
    "يخصص السجل عادةً ست محطات تحكم محلية، وصندوقي توصيل قدرة، وثلاثة صناديق توصيل للأجهزة، ومقبساً Ex واحداً، وعشر وحدات إنارة Ex، ونحو 80 متراً من حوامل الكابلات، وأربعين جلبة كابل Ex. ولكل محرك مضخة أو دافع تعويم محطة تحكم مثبتة بجانبه ليمكن عزله للصيانة. وتوزع صناديق القدرة المغذيات على الزلاجات. وتجمع صناديق الأجهزة عند حواف الزلاجات دوائر المستوى والتدفق والمحللات. وتضيء وحدات الإنارة أسطح الخزانات والممرات، ويخدم المقبس أدوات الصيانة."
   ]
  ],
  "ex": [
   "Water treatment grows as fields age and produce more water, creating brownfield demand for Zone 2 control stations and junction boxes. Wet, corrosive surroundings favour stainless or GRP enclosures with high IP ratings.",
   "تتوسع معالجة المياه مع تقدم الحقول في العمر وزيادة إنتاجها من الماء، مما يخلق طلباً في المنشآت القائمة على محطات التحكم وصناديق التوصيل لـ Zone 2. وتفضّل البيئات الرطبة الأكّالة الأغلفة من الفولاذ المقاوم للصدأ أو GRP بدرجات IP عالية."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-wip",
  "fac": "gosp",
  "unit": "wip",
  "track": "og",
  "t": [
   "The water injection pumps, in depth",
   "مضخات حقن المياه بالتفصيل"
  ],
  "lead": [
   "High-pressure multistage pumps in a pump house that push treated water back into the reservoir to hold up its pressure.",
   "مضخات متعددة المراحل عالية الضغط في بيت مضخات تدفع الماء المعالج عائداً إلى المكمن للحفاظ على ضغطه."
  ],
  "p": [
   [
    "The water injection pumps keep the reservoir alive. As oil, gas and water are produced, the pressure in the reservoir falls, and with it the rate at which wells can flow. Injecting water into the reservoir replaces the volume taken out and pushes oil towards the producing wells, which raises how much of the oil in place can be recovered and keeps production up for longer. These pumps provide the very high pressure needed to force water into the rock, typically in one pump house per GOSP.",
    "تحافظ مضخات حقن المياه على حيوية المكمن. فمع إنتاج النفط والغاز والماء ينخفض الضغط في المكمن، وينخفض معه المعدل الذي تستطيع به الآبار التدفق. وحقن الماء في المكمن يعوّض الحجم المسحوب منه ويدفع النفط نحو الآبار المنتجة، مما يرفع نسبة ما يمكن استخلاصه من النفط الموجود ويحافظ على الإنتاج مدة أطول. وتوفر هذه المضخات الضغط العالي جداً اللازم لدفع الماء داخل الصخر، وعادةً في بيت مضخات واحد لكل محطة."
   ],
   [
    "The house holds a row of high-pressure multistage centrifugal pumps, often 2 to 5 MW each, driven by medium-voltage motors that are frequently speed-controlled. Each pump has a suction valve and strainer, a discharge check valve and isolation valve, a minimum-flow return line, mechanical seals with their support systems, and a lube oil system with its own small pumps. Booster pumps may feed the main pumps. Pressure, flow, bearing temperature and vibration instruments watch every machine, and an overhead crane allows heavy parts to be lifted out.",
    "يضم البيت صفاً من المضخات الطاردة المركزية متعددة المراحل عالية الضغط، غالباً بقدرة 2 إلى 5 ميغاواط لكل منها، تديرها محركات جهد متوسط كثيراً ما تكون سرعتها مضبوطة. ولكل مضخة صمام شفط ومصفاة، وصمام تصريف لا رجعي وصمام عزل، وخط عودة للحد الأدنى من التدفق، وموانع تسرب ميكانيكية بأنظمة دعمها، ونظام زيت تزييت بمضخاته الصغيرة الخاصة. وقد تغذي مضخات تعزيز المضخات الرئيسية. وتراقب أجهزة الضغط والتدفق وحرارة المحامل والاهتزاز كل آلة، وتتيح رافعة علوية رفع القطع الثقيلة."
   ],
   [
    "Water enters the first impeller of each pump, is spun outward and slowed in the diffuser to gain pressure, then passes to the next stage, and the next, until it leaves at the discharge pressure needed to overcome the reservoir pressure at the injection wells. The motor speed or a control valve sets the flow to each injection header. The check valve stops water rushing back when a pump stops, and the minimum-flow line protects the pump from overheating at low demand. Before injection, the water must be filtered and stripped of oxygen to limit corrosion and plugging.",
    "يدخل الماء الدافع الأول في كل مضخة فيُدار نحو الخارج ويُبطَّأ في الناشر ليكتسب ضغطاً، ثم ينتقل إلى المرحلة التالية فالتي تليها، حتى يخرج بضغط التصريف اللازم للتغلب على ضغط المكمن عند آبار الحقن. وتحدد سرعة المحرك أو صمام تحكم التدفق إلى كل مجمّع حقن. ويمنع الصمام اللارجعي اندفاع الماء عائداً عند توقف المضخة، ويحمي خط الحد الأدنى للتدفق المضخة من السخونة عند انخفاض الطلب. وقبل الحقن يجب ترشيح الماء ونزع الأكسجين منه للحد من التآكل والانسداد."
   ],
   [
    "Treated water arrives from Produced water treatment, sometimes topped up with treated seawater or aquifer water to make up the volume, because produced water alone rarely replaces everything taken out. The pumps send it at high pressure into injection lines that leave the facility for the water injection wells in the field. Their large motors are fed from the Main substation and MCC building, often through its variable speed drives, and the pumps are started, stopped and monitored from the Control building.",
    "يصل الماء المعالج من وحدة معالجة المياه المنتجة، ويُستكمل أحياناً بمياه بحر أو مياه طبقات جوفية معالجة لتعويض الحجم، لأن الماء المنتج وحده نادراً ما يعوّض كل ما يُسحب. وترسله المضخات بضغط عالٍ في خطوط حقن تغادر المنشأة إلى آبار حقن المياه في الحقل. وتتغذى محركاتها الكبيرة من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات، وغالباً عبر محركات السرعة المتغيرة فيه، وتُشغَّل المضخات وتوقف وتُراقب من مبنى التحكم."
   ],
   [
    "These pumps close the water loop of the GOSP. If they stop, the treated water has nowhere to go, the water treatment backs up, and eventually the separators cannot drain their water, forcing the plant to cut production. Over a longer period, lost injection lets reservoir pressure fall, so wells across the field produce less. Because the pumps are among the biggest motors on site, their starting and running also weigh heavily on the electrical system that feeds every other unit.",
    "تغلق هذه المضخات دورة المياه في المحطة. فإذا توقفت لم يجد الماء المعالج مكاناً يذهب إليه، فتتراكم المياه في وحدة المعالجة، وفي النهاية تعجز الفواصل عن تصريف مائها، فتضطر المنشأة إلى خفض الإنتاج. وعلى مدى أطول، يتيح فقدان الحقن انخفاض ضغط المكمن، فتنتج الآبار في أنحاء الحقل أقل. ولأن المضخات من أكبر المحركات في الموقع، فإن بدء تشغيلها وعملها يثقلان أيضاً على النظام الكهربائي الذي يغذي كل وحدة أخرى."
   ],
   [
    "The pumps stand indoors in a pump house, which protects the large machines from sun and sand and contains their noise, placed near the water treatment and the main substation to keep the big feeders short. When the water has been treated and degassed, it carries no flammable gas and the house can be classified as a safe area; otherwise it would be Zone 2. In a safe-area house ordinary industrial motors may be used, but any item fixed outside on a wall facing the process area must match that area's zone, and gas detection at the air intake guards the boundary.",
    "تقف المضخات داخل بيت مضخات يحمي الآلات الكبيرة من الشمس والرمال ويحتوي ضجيجها، ويقع قرب وحدة معالجة المياه والمحطة الفرعية الرئيسية لتبقى الكابلات المغذية الكبيرة قصيرة. وعندما يكون الماء قد عولج ونُزع منه الغاز فإنه لا يحمل غازاً قابلاً للاشتعال، ويمكن تصنيف البيت منطقة آمنة؛ وإلا لكان Zone 2. وفي البيت الآمن يمكن استخدام محركات صناعية عادية، لكن أي بند يُثبت في الخارج على جدار يواجه منطقة المعالجة يجب أن يطابق تصنيفها، ويحرس كشف الغاز عند مدخل الهواء هذا الحد."
   ],
   [
    "The register lists, typically, four local control stations, four power junction boxes, four instrument junction boxes, three Ex socket outlets, sixteen Ex luminaires, about 120 m of cable tray and forty Ex cable glands. A control station stands beside each main pump motor, within sight of it, for local start and lockable stop. Power boxes serve the lube oil pumps and heaters, and instrument boxes along the pump row collect vibration and temperature loops. The register still lists Ex fittings here, which covers the case where water is not fully degassed and the house is classified Zone 2.",
    "يخصص السجل عادةً أربع محطات تحكم محلية، وأربعة صناديق توصيل قدرة، وأربعة صناديق توصيل للأجهزة، وثلاثة مقابس Ex، وست عشرة وحدة إنارة Ex، ونحو 120 متراً من حوامل الكابلات، وأربعين جلبة كابل Ex. وتقف محطة تحكم بجانب كل محرك مضخة رئيسي، في مرمى نظره، للتشغيل المحلي والإيقاف القابل للقفل. وتخدم صناديق القدرة مضخات زيت التزييت والسخانات، وتجمع صناديق الأجهزة على امتداد صف المضخات حلقات الاهتزاز والحرارة. ويظل السجل يدرج بنود Ex هنا، وهو ما يغطي حالة عدم نزع الغاز من الماء كلياً وتصنيف البيت Zone 2."
   ]
  ],
  "ex": [
   "Whether the pump house is safe area or Zone 2 depends on how well the water is degassed, so a supplier should ask for the area classification before quoting. Big motors also bring VSD and MV switchgear business in the substation.",
   "يعتمد كون بيت المضخات منطقة آمنة أو Zone 2 على مدى جودة نزع الغاز من الماء، لذا ينبغي للمورد أن يطلب تصنيف المنطقة قبل تقديم العرض. كما تجلب المحركات الكبيرة أعمالاً في محركات السرعة المتغيرة ومفاتيح الجهد المتوسط في المحطة الفرعية."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-flare",
  "fac": "gosp",
  "unit": "flare",
  "track": "og",
  "t": [
   "The flare system, in depth",
   "نظام الشعلة بالتفصيل"
  ],
  "lead": [
   "The plant's safety outlet: relief and blowdown gas is collected, stripped of liquid and burned at a tall stack where pilots never go out.",
   "منفذ الأمان في المنشأة: يُجمع غاز التنفيس والتفريغ، ويُنزع منه السائل، ويُحرق عند مدخنة عالية لا تنطفئ فيها الشعلات الدليلية."
  ],
  "p": [
   [
    "The flare system is the GOSP's last line of defence against overpressure. Vessels, compressors and pipes can be pushed above their design pressure by a blocked outlet, a fire or a failed controller, and when that happens their relief valves open. In a shutdown, blowdown valves also empty equipment of gas so it cannot feed a fire. All that gas has to go somewhere safe. The flare collects it and burns it high above the plant, away from people, typically in one system serving the whole facility.",
    "نظام الشعلة هو خط الدفاع الأخير في المحطة ضد الضغط الزائد. فالأوعية والضواغط والأنابيب قد تُدفع فوق ضغطها التصميمي بسبب مخرج مسدود أو حريق أو متحكم معطل، وعندما يحدث ذلك تنفتح صمامات التنفيس فيها. وعند الإيقاف تفرغ صمامات التفريغ أيضاً المعدات من الغاز كي لا يغذي حريقاً. وكل هذا الغاز يجب أن يذهب إلى مكان آمن. وتجمعه الشعلة وتحرقه عالياً فوق المنشأة بعيداً عن الناس، وعادةً في نظام واحد يخدم المنشأة كلها."
   ],
   [
    "The system begins with relief valves and blowdown lines on every unit, which feed large flare headers running back through the pipe rack. At the foot of the stack stands a knock-out drum, a vessel that removes liquids from the gas, with pumps to return them. A seal drum follows, preventing flame from travelling back into the header. The stack itself, self-supported, guyed or held in a derrick and 60 to 120 m high, carries the tip, continuous pilot burners, their ignition system and flame monitors, and aviation warning lights.",
    "يبدأ النظام بصمامات التنفيس وخطوط التفريغ في كل وحدة، التي تغذي مجمّعات شعلة كبيرة تمتد عائدة عبر حامل الأنابيب. وعند قاعدة المدخنة تقف أسطوانة فصل السوائل، وهي وعاء يزيل السوائل من الغاز، مع مضخات لإعادتها. وتليها أسطوانة إحكام تمنع رجوع اللهب إلى المجمّع. وتحمل المدخنة نفسها، القائمة بذاتها أو المشدودة بأسلاك أو المحمولة في برج، وبارتفاع 60 إلى 120 متراً، الفوهةَ والشعلاتِ الدليلية المستمرة ونظامَ إشعالها ومراقباتِ اللهب وأضواءَ التحذير الجوية."
   ],
   [
    "When a relief valve lifts or a blowdown valve opens, gas flows through the header to the knock-out drum. There the flow slows, liquid droplets fall out, and the level is pumped back to the process. The dry gas passes the seal drum and rises up the stack to the tip, where the pilots, which burn all the time, light it at once. Purge gas flows continuously through the system to keep air out, so a flammable mixture cannot form inside the header. Operators watch the pilot flames, because a flare without pilots would release unburned gas.",
    "عندما يرتفع صمام تنفيس أو ينفتح صمام تفريغ يتدفق الغاز عبر المجمّع إلى أسطوانة فصل السوائل. وهناك يتباطأ التدفق وتسقط قطيرات السائل، ويُضخ السائل المتجمع عائداً إلى العملية. ويمر الغاز الجاف بأسطوانة الإحكام ويصعد في المدخنة إلى الفوهة، حيث تشعله الشعلات الدليلية المشتعلة طوال الوقت فوراً. ويتدفق غاز التطهير باستمرار عبر النظام لإبقاء الهواء خارجه، فلا يمكن أن يتكون خليط قابل للاشتعال داخل المجمّع. ويراقب المشغلون لهب الشعلات الدليلية، لأن الشعلة بلا دليل ستطلق غازاً غير محترق."
   ],
   [
    "The flare receives relief and blowdown gas from every process unit: the Inlet manifold and slug catcher, the HP and LP three-phase separators, the Dehydrator and electrostatic desalter, the Crude stabiliser column, the Gas compression trains and the gas from Produced water treatment. Fuel and purge gas come from the Utilities unit. Its outputs are combustion products released high into the air and the liquids caught in the knock-out drum, which are pumped back to the process. Power for the pumps and ignition panel comes from the Main substation and MCC building.",
    "تتلقى الشعلة غاز التنفيس والتفريغ من كل وحدة معالجة: مشعب الدخول ومصيدة الدفقات، والفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط، ووحدة نزع الماء ونازع الأملاح الكهروستاتيكي، وعمود تثبيت الخام، وقطارات ضغط الغاز، والغاز القادم من معالجة المياه المنتجة. ويأتي غاز الوقود والتطهير من وحدة المرافق. ومخرجاتها نواتج احتراق تُطلق عالياً في الهواء، والسوائل الملتقطة في أسطوانة فصل السوائل التي تُضخ عائدة إلى العملية. وتأتي القدرة للمضخات ولوحة الإشعال من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات."
   ],
   [
    "Every pressure-containing unit counts on the flare being ready. If the flare were unavailable, relief valves could not safely discharge, and the plant would not be allowed to run. If the knock-out drum overfilled, burning liquid could rain from the tip, so its level and pumps are safety-critical. The flare also sets limits on operations: when compressors trip, gas goes to the flare, and permits on flaring can force oil production to be cut.",
    "تعتمد كل وحدة تحتوي الضغط على جاهزية الشعلة. فلو لم تكن الشعلة متاحة لما استطاعت صمامات التنفيس التفريغ بأمان، ولما سُمح للمنشأة بالعمل. ولو امتلأت أسطوانة فصل السوائل فوق حدها لأمكن أن يتساقط سائل مشتعل من الفوهة، لذا فإن مستواها ومضخاتها حرجة للسلامة. كما تضع الشعلة حدوداً للتشغيل: فعندما تفصل الضواغط يذهب الغاز إلى الشعلة، وقد تفرض تصاريح الحرق خفض إنتاج النفط."
   ],
   [
    "The stack stands at the edge of the site, at a distance set by heat radiation and noise, with a sterile area around it that is entered only under permit during flaring; the knock-out drum and its pumps sit at the foot. The drum, pumps and drains can leak gas only if something goes wrong, so the area at the foot is Zone 2, IIA, T3. Equipment there needs EPL Gc: Ex ec motors, an Ex ignition panel, and Ex lighting. Heat from the flame also means fittings must cope with radiant heat.",
    "تقف المدخنة عند حافة الموقع، على مسافة يحددها الإشعاع الحراري والضجيج، وحولها منطقة معزولة لا يُدخل إليها إلا بتصريح أثناء الحرق؛ وتقع أسطوانة فصل السوائل ومضخاتها عند القاعدة. ولا يمكن أن تسرب الأسطوانة والمضخات والتصريفات غازاً إلا إذا حدث خلل، لذا فإن المنطقة عند القاعدة Zone 2 بمجموعة IIA وفئة T3. وتحتاج المعدات هناك إلى مستوى EPL Gc: محركات Ex ec، ولوحة إشعال Ex، وإنارة Ex. كما تعني حرارة اللهب أن على الوحدات تحمل الحرارة المشعة."
   ],
   [
    "The register lists, typically, two local control stations, one multi-function control panel, one power junction box, two instrument junction boxes, one Ex socket outlet, six Ex luminaires, about 150 m of cable tray and twenty Ex cable glands. The control stations stand beside the two knock-out drum pump motors. The control panel is the local ignition panel at grade. Instrument boxes collect pilot flame signals and drum level. The long tray run reflects the distance from the plant to the stack, and luminaires light the drum and pump area.",
    "يخصص السجل عادةً محطتي تحكم محليتين، ولوحة تحكم متعددة الوظائف، وصندوق توصيل قدرة، وصندوقي توصيل للأجهزة، ومقبساً Ex واحداً، وست وحدات إنارة Ex، ونحو 150 متراً من حوامل الكابلات، وعشرين جلبة كابل Ex. وتقف محطتا التحكم بجانب محركي مضختي أسطوانة فصل السوائل. ولوحة التحكم هي لوحة الإشعال المحلية على مستوى الأرض. وتجمع صناديق الأجهزة إشارات لهب الشعلات الدليلية ومستوى الأسطوانة. ويعكس مسار الحوامل الطويل المسافة من المنشأة إلى المدخنة، وتضيء وحدات الإنارة منطقة الأسطوانة والمضخات."
   ]
  ],
  "ex": [
   "The flare is a small but safety-critical Ex package: an ignition panel, control stations and long cable runs. Fittings near the stack must tolerate radiant heat as well as desert sun.",
   "الشعلة حزمة Ex صغيرة لكنها حرجة للسلامة: لوحة إشعال ومحطات تحكم ومسارات كابلات طويلة. ويجب أن تتحمل الوحدات القريبة من المدخنة الحرارة المشعة إلى جانب شمس الصحراء."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-tanks",
  "fac": "gosp",
  "unit": "tanks",
  "track": "og",
  "t": [
   "The crude storage tanks, in depth",
   "خزانات تخزين الخام بالتفصيل"
  ],
  "lead": [
   "Large floating-roof tanks that buffer stabilised crude between the plant and export, holding it safely while limiting vapour loss.",
   "خزانات كبيرة ذات سقف عائم تعمل مخزناً مؤقتاً للخام المثبت بين المنشأة والتصدير، وتحفظه بأمان مع الحد من فقد الأبخرة."
  ],
  "p": [
   [
    "The crude storage tanks decouple production from export. The plant produces crude continuously, but the export pipeline, the terminal or the tankers it serves do not always take it at the same rate. Tanks absorb that difference, so the GOSP can keep running when export pauses, and export can continue for a while when production dips. They also give time to check quality before the crude leaves. A typical GOSP has three such tanks, each holding between 300,000 and 1,000,000 barrels.",
    "تفصل خزانات تخزين الخام الإنتاجَ عن التصدير. فالمنشأة تنتج الخام باستمرار، لكن خط التصدير أو الميناء أو الناقلات التي يخدمها لا تأخذه دائماً بالمعدل نفسه. وتمتص الخزانات هذا الفرق، فتستطيع المحطة مواصلة العمل عند توقف التصدير، ويستمر التصدير مدة عند انخفاض الإنتاج. كما تمنح وقتاً لفحص الجودة قبل مغادرة الخام. وفي المحطة النموذجية ثلاثة خزانات من هذا النوع، يسع كل منها ما بين 300,000 و1,000,000 برميل."
   ],
   [
    "Each tank is a large steel shell with a floating roof that rests on the crude and rises and falls with the level, sealed against the shell by a rim seal. Roof drains carry rainwater off the roof. Motor-operated valves sit on the inlet and outlet lines, mixers keep sediment and water from settling, and foam pourers and cooling rings protect against fire. Radar level gauges, temperature probes and an independent high-high level switch watch the contents. Around each group of tanks a bund wall contains any spill.",
    "كل خزان غلاف فولاذي كبير بسقف عائم يستقر على الخام ويرتفع وينخفض مع المستوى، ويُحكم مع الغلاف بمانع تسرب محيطي. وتحمل مصارف السقف مياه الأمطار عنه. وتقع صمامات مشغلة بمحرك على خطي الدخول والخروج، وتمنع الخلاطات ترسب الرواسب والماء، وتحمي مصبات الرغوة وحلقات التبريد من الحريق. وتراقب المحتوياتِ مقاييسُ مستوى رادارية ومجساتُ حرارة ومفتاحُ مستوى مرتفع جداً مستقل. وحول كل مجموعة خزانات جدار حوض يحتوي أي انسكاب."
   ],
   [
    "Crude flows in through the inlet MOV and the roof floats up on it. Because the roof sits directly on the liquid, there is almost no vapour space above the crude, which greatly reduces evaporation losses and the release of flammable vapour. Mixers run to keep the contents uniform. When export starts, the outlet MOV opens and the pumps draw crude down, and the roof sinks with the level. The overfill protection works independently of the normal gauge: if the high-high switch trips, it closes the inlet valve on its own.",
    "يتدفق الخام عبر صمام الدخول المشغل بمحرك فيطفو السقف عليه صاعداً. ولأن السقف يستقر مباشرة على السائل، لا يكاد يوجد فراغ بخار فوق الخام، مما يقلل كثيراً من فقد التبخر وانطلاق الأبخرة القابلة للاشتعال. وتعمل الخلاطات لإبقاء المحتويات متجانسة. وعند بدء التصدير ينفتح صمام الخروج وتسحب المضخات الخام فيهبط السقف مع المستوى. وتعمل حماية الامتلاء الزائد مستقلة عن المقياس العادي: فإذا انطلق مفتاح المستوى المرتفع جداً أغلق صمام الدخول من تلقاء نفسه."
   ],
   [
    "Stabilised crude arrives from the Crude stabiliser column, delivered by the transfer side of the Crude transfer and export pumps. When export runs, the export side of the same pumps draws crude from the tanks and pushes it through the Fiscal metering skid into the export pipeline. Water drained from the tank bottoms goes to Produced water treatment, and any vapour is routed to recovery or the Flare system. Power for mixers and MOVs comes from the Main substation and MCC building, and fire water from the Fire water pump house feeds the foam and cooling rings.",
    "يصل الخام المثبت من عمود تثبيت الخام، ويسلّمه جانب النقل في مضخات نقل وتصدير الخام. وعند التصدير يسحب جانب التصدير في المضخات نفسها الخام من الخزانات ويدفعه عبر زلاجة القياس المالي إلى خط التصدير. ويذهب الماء المصرّف من قيعان الخزانات إلى معالجة المياه المنتجة، ويوجَّه أي بخار إلى الاستعادة أو نظام الشعلة. وتأتي القدرة للخلاطات والصمامات من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات، وتغذي مياه الإطفاء من بيت مضخات مياه الإطفاء حلقات الرغوة والتبريد."
   ],
   [
    "The tanks give the whole plant room to breathe. Without them, any hold-up at export would stop production immediately, and any dip in production would starve the export line. If a tank must be taken out of service, the remaining tanks carry the load, which is why several are built. A tank overfill or fire, however, would endanger the whole site, so the overfill protection and the fire water systems are among the most important safeguards at the GOSP.",
    "تمنح الخزانات المنشأة كلها هامشاً للتنفس. فمن دونها يوقف أي تأخر في التصدير الإنتاجَ فوراً، ويحرم أي انخفاض في الإنتاج خطَ التصدير من التغذية. وإذا لزم إخراج خزان من الخدمة تحمّل الخزانات الباقية الحمل، ولهذا تُبنى عدة خزانات. غير أن امتلاء خزان فوق حده أو اشتعاله يعرّض الموقع كله للخطر، لذا تعد حماية الامتلاء الزائد وأنظمة مياه الإطفاء من أهم الضمانات في المحطة."
   ],
   [
    "Tanks stand outdoors in bunded groups, with spacing between them set by fire codes, roads around each group, pumps in a manifold area outside the bunds, and lighting masts at the bund corners. The classification is layered: inside the tank is Zone 0, the space above the floating roof is Zone 1, and the bund is Zone 2, all IIA, T3. Equipment on the shell and roof must reach EPL Gb at least, which means Ex d, Ex e or Ex i, and anything entering the vapour space needs Ex ia, the highest form of intrinsic safety.",
    "تقف الخزانات في العراء في مجموعات داخل أحواض، بتباعد بينها تحدده قوانين الحريق، وطرق حول كل مجموعة، ومضخات في منطقة مشعب خارج الأحواض، وصوارٍ للإنارة عند أركان الأحواض. والتصنيف متدرج: داخل الخزان Zone 0، والفراغ فوق السقف العائم Zone 1، والحوض Zone 2، وكلها IIA وT3. ويجب أن تبلغ المعدات على الغلاف والسقف مستوى EPL Gb على الأقل، أي Ex d أو Ex e أو Ex i، وأي شيء يدخل فراغ البخار يحتاج إلى Ex ia، وهو أعلى أشكال السلامة الذاتية."
   ],
   [
    "The register lists, typically, three local control stations, two power junction boxes, three instrument junction boxes, two Ex socket outlets, eight Ex luminaires, two Ex floodlights, about 120 m of cable tray and thirty Ex cable glands. The control stations stand near the mixers on the shell, one per mixer motor. Power boxes feed the MOVs and mixers. Instrument boxes at the base of each tank collect radar gauge, temperature and level switch circuits. Luminaires light the stairs and roof platform, floodlights on the bund corners cover the tank field, and long tray runs cross the site.",
    "يخصص السجل عادةً ثلاث محطات تحكم محلية، وصندوقي توصيل قدرة، وثلاثة صناديق توصيل للأجهزة، ومقبسين Ex، وثماني وحدات إنارة Ex، وكشافين Ex، ونحو 120 متراً من حوامل الكابلات، وثلاثين جلبة كابل Ex. وتقف محطات التحكم قرب الخلاطات على الغلاف، واحدة لكل محرك خلاط. وتغذي صناديق القدرة الصمامات والخلاطات. وتجمع صناديق الأجهزة عند قاعدة كل خزان دوائر المقياس الراداري والحرارة ومفتاح المستوى. وتضيء وحدات الإنارة السلالم ومنصة السقف، وتغطي الكشافات عند أركان الأحواض ساحة الخزانات، وتعبر مسارات الحوامل الطويلة الموقع."
   ]
  ],
  "ex": [
   "Tank farms combine Zone 0, 1 and 2, so suppliers must match each item to its exact location, from Ex ia gauging to Zone 2 floodlights. Long cable runs and many glands add steady volume.",
   "تجمع ساحات الخزانات بين Zone 0 و1 و2، لذا يجب على المورد مطابقة كل بند لموقعه الدقيق، من قياس المستوى Ex ia إلى كشافات Zone 2. وتضيف مسارات الكابلات الطويلة والجلب الكثيرة حجماً ثابتاً."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-meter",
  "fac": "gosp",
  "unit": "meter",
  "track": "og",
  "t": [
   "The fiscal metering skid, in depth",
   "زلاجة القياس المالي بالتفصيل"
  ],
  "lead": [
   "Meter runs, a prover and a flow computer that measure every barrel of export crude to custody-transfer accuracy: the basis for sales and royalties.",
   "خطوط عدادات وجهاز معايرة وحاسوب تدفق تقيس كل برميل من خام التصدير بدقة نقل الملكية: أساس المبيعات والإتاوات."
  ],
  "p": [
   [
    "The fiscal metering skid measures the crude at the point where it changes hands, so it is where the product turns into money. Every barrel exported is invoiced and taxed on the basis of these readings, and both buyer and seller rely on them; a small measurement error over large volumes becomes a large financial difference. The skid exists to make that measurement as accurate and traceable as possible, with liquid custody transfer aiming at an overall uncertainty of about plus or minus 0.25 percent. A typical GOSP has one.",
    "تقيس زلاجة القياس المالي الخام عند النقطة التي تنتقل فيها ملكيته، لذا فهي المكان الذي يتحول فيه المنتج إلى مال. فكل برميل يُصدَّر يُفوتر ويُفرض عليه الرسم على أساس هذه القراءات، ويعتمد عليها المشتري والبائع معاً؛ وخطأ قياس صغير في أحجام كبيرة يصبح فرقاً مالياً كبيراً. وتوجد الزلاجة لجعل هذا القياس دقيقاً وقابلاً للتتبع قدر الإمكان، إذ يستهدف نقل ملكية السوائل عدم يقين إجمالياً بنحو زائد أو ناقص 0.25 في المئة. وفي المحطة النموذجية زلاجة واحدة."
   ],
   [
    "The skid holds several parallel meter runs, each with isolation valves, a flow conditioner and a meter, such as an ultrasonic, Coriolis or turbine meter. A prover loop, a section of known volume, allows the meters to be checked in place. Pressure, temperature and density transmitters sit on each run. An automatic sampler takes a flow-proportional sample for water content and density analysis, often in an analyser house. A flow computer in a metering cabinet combines all the readings, and motor-operated valves switch runs in and out.",
    "تحمل الزلاجة عدة خطوط عدادات متوازية، لكل منها صمامات عزل ومُعدِّل تدفق وعداد، مثل العداد فوق الصوتي أو عداد كوريوليس أو العداد التوربيني. وتتيح حلقة المعايرة، وهي قسم معلوم الحجم، فحص العدادات في مكانها. وتقع مرسلات الضغط والحرارة والكثافة على كل خط. ويأخذ جهاز أخذ عينات آلي عينة متناسبة مع التدفق لتحليل محتوى الماء والكثافة، وغالباً في بيت تحليل. ويجمع حاسوب تدفق في خزانة القياس كل القراءات، وتبدّل صمامات مشغلة بمحرك الخطوط بين الخدمة وخارجها."
   ],
   [
    "No energy is added; the skid only measures. Crude flows through the active meter runs, and each meter produces a signal proportional to flow. The flow computer corrects the raw reading for temperature, pressure and density, converting it to volume at standard reference conditions. To confirm accuracy, a known volume is sent through the prover and compared with what each meter recorded, typically before, during and after a batch, and the meter factor is adjusted. The sampler draws small portions throughout the transfer so that the average water content can be deducted.",
    "لا تُضاف أي طاقة؛ فالزلاجة تقيس فقط. يتدفق الخام عبر خطوط العدادات العاملة، وينتج كل عداد إشارة متناسبة مع التدفق. ويصحح حاسوب التدفق القراءة الخام وفق الحرارة والضغط والكثافة، فيحولها إلى حجم عند الظروف المرجعية القياسية. ولتأكيد الدقة يُمرَّر حجم معلوم عبر جهاز المعايرة ويُقارن بما سجله كل عداد، عادةً قبل الدفعة وأثناءها وبعدها، ويُعدَّل معامل العداد. ويسحب جهاز أخذ العينات أجزاء صغيرة طوال النقل ليمكن خصم متوسط محتوى الماء."
   ],
   [
    "Crude arrives from the export side of the Crude transfer and export pumps, which draw it from the Crude storage tanks. After measurement it leaves the facility in the export pipeline towards the terminal or refinery. Measurement results and alarms go from the flow computer to the Control building, and from there to the commercial systems. Power for valve actuators, analysers, heat tracing and the analyser house air conditioning comes from the Main substation and MCC building.",
    "يصل الخام من جانب التصدير في مضخات نقل وتصدير الخام، التي تسحبه من خزانات تخزين الخام. وبعد القياس يغادر المنشأة في خط التصدير نحو الميناء أو المصفاة. وتذهب نتائج القياس والإنذارات من حاسوب التدفق إلى مبنى التحكم، ومنه إلى الأنظمة التجارية. وتأتي القدرة لمشغلات الصمامات والمحللات وتسخين الأنابيب وتكييف بيت التحليل من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات."
   ],
   [
    "The metering skid does not change the product, but it gives value to all the work upstream. If a meter fails, flow switches to a spare run; if the whole skid is out, export may have to stop or rely on less accurate backup methods agreed between the parties, which can delay sales. Its sampler also confirms that the separators, desalter and stabiliser have done their job, since water content and density measured here show whether the crude meets its specification.",
    "لا تغير زلاجة القياس المنتَج، لكنها تمنح قيمة لكل العمل السابق. فإذا تعطل عداد انتقل التدفق إلى خط احتياطي؛ وإذا خرجت الزلاجة كلها من الخدمة فقد يتعين إيقاف التصدير أو الاعتماد على طرق احتياطية أقل دقة يتفق عليها الطرفان، مما قد يؤخر المبيعات. كما يؤكد جهاز أخذ العينات أن الفواصل ونازع الأملاح وعمود التثبيت قد أدت عملها، لأن محتوى الماء والكثافة المقيسين هنا يبينان ما إذا كان الخام يفي بمواصفته."
   ],
   [
    "The skid sits under a shelter at the outlet of the plant, close to where the export line leaves, with the analyser house and metering cabinet beside it. The shelter protects instruments from direct sun, which would disturb temperature readings. Flanged meters, sample points and valve stems are not expected to leak in normal operation, so the area is Zone 2, IIA, T3. Equipment needs EPL Gc, and the many measurement loops are commonly Ex i so that energy stays below the ignition level and instruments can be worked on live.",
    "تقع الزلاجة تحت مظلة عند مخرج المنشأة، قرب نقطة مغادرة خط التصدير، وبجانبها بيت التحليل وخزانة القياس. وتحمي المظلة الأجهزة من الشمس المباشرة التي قد تخل بقراءات الحرارة. ولا يُتوقع تسرب من العدادات الشفهية ونقاط العينات وسيقان الصمامات في التشغيل العادي، لذا تُصنَّف المنطقة Zone 2 بمجموعة IIA وفئة T3. وتحتاج المعدات إلى مستوى EPL Gc، وتكون حلقات القياس الكثيرة عادةً Ex i لتبقى الطاقة دون مستوى الاشتعال وليمكن العمل على الأجهزة وهي موصولة بالجهد."
   ],
   [
    "The register lists, typically, three multi-function control stations, two power junction boxes, six instrument junction boxes, two Ex socket outlets, eight Ex luminaires, about 80 m of cable tray and thirty Ex cable glands. The control stations sit beside the motor-operated run valves and the prover valve. The six instrument boxes, along the meter runs, collect the many transmitter and meter signals, most of them intrinsically safe. Power boxes feed heat tracing and actuators. Luminaires under the shelter light the gauges, and sockets serve calibration equipment.",
    "يخصص السجل عادةً ثلاث محطات تحكم متعددة الوظائف، وصندوقي توصيل قدرة، وستة صناديق توصيل للأجهزة، ومقبسين Ex، وثماني وحدات إنارة Ex، ونحو 80 متراً من حوامل الكابلات، وثلاثين جلبة كابل Ex. وتقع محطات التحكم بجانب صمامات الخطوط المشغلة بمحرك وصمام جهاز المعايرة. وتجمع صناديق الأجهزة الستة على امتداد خطوط العدادات إشارات المرسلات والعدادات الكثيرة، ومعظمها ذاتي السلامة. وتغذي صناديق القدرة تسخين الأنابيب والمشغلات. وتضيء وحدات الإنارة تحت المظلة المقاييس، وتخدم المقابس معدات المعايرة."
   ]
  ],
  "ex": [
   "Metering skids are instrument-dense, so Ex i junction boxes and well-segregated cabling dominate. Buyers here value tidy, well-documented installations because every circuit may be audited.",
   "زلاجات القياس كثيفة الأجهزة، لذا تهيمن صناديق التوصيل Ex i والكابلات المفصولة جيداً. ويقدّر المشترون هنا التركيبات المرتبة الموثقة جيداً لأن كل دائرة قد تخضع للتدقيق."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-util",
  "fac": "gosp",
  "unit": "util",
  "track": "og",
  "t": [
   "The utilities: air, nitrogen, fuel gas and chemicals, in depth",
   "المرافق: الهواء والنيتروجين وغاز الوقود والكيماويات بالتفصيل"
  ],
  "lead": [
   "The supporting skids that give every process unit clean dry air for its valves, nitrogen for purging, conditioned fuel gas and treatment chemicals.",
   "الزلاجات المساندة التي تمنح كل وحدة معالجة هواءً نظيفاً جافاً لصماماتها، ونيتروجيناً للتطهير، وغاز وقود مهيأً، وكيماويات المعالجة."
  ],
  "p": [
   [
    "The utilities unit supplies the services the process cannot run without, even though none of them is the product. Control valves and actuated valves across the plant move on instrument air, which must be clean and dry. Nitrogen is needed to purge vessels and lines of air or gas, and to blanket equipment. Turbines, heaters and flare pilots burn fuel gas that must be clean and at steady pressure. Chemicals protect equipment and help separation. This unit gathers these supplies in one area, typically one per GOSP.",
    "توفر وحدة المرافق الخدمات التي لا تستطيع العملية العمل من دونها، مع أن أياً منها ليس هو المنتج. فصمامات التحكم والصمامات المشغَّلة في أنحاء المنشأة تتحرك بهواء الأجهزة الذي يجب أن يكون نظيفاً وجافاً. ويلزم النيتروجين لتطهير الأوعية والخطوط من الهواء أو الغاز ولتغطية المعدات. وتحرق التوربينات والسخانات والشعلات الدليلية غاز وقود يجب أن يكون نظيفاً وبضغط ثابت. وتحمي الكيماويات المعدات وتساعد على الفصل. وتجمع هذه الوحدة هذه الإمدادات في منطقة واحدة، وعادةً واحدة لكل محطة."
   ],
   [
    "The unit is a group of packaged skids. Instrument air compressors, usually duty and standby, feed air dryers that remove moisture, followed by filters and an air receiver that stores a reserve. A nitrogen generator separates nitrogen from compressed air, with its own storage. A fuel gas conditioning skid uses a scrubber, filters, a heater and pressure regulators to prepare gas taken from the process. Chemical injection skids hold tanks and metering pumps. Each skid has its own control panel, instruments and outlet headers.",
    "تتكون الوحدة من مجموعة زلاجات مجمّعة. فضواغط هواء الأجهزة، عادةً عاملة واحتياطية، تغذي مجففات هواء تزيل الرطوبة، تليها مرشحات وخزان هواء يحفظ احتياطياً. ويفصل مولد نيتروجين النيتروجين عن الهواء المضغوط، مع تخزينه الخاص. وتستخدم زلاجة تهيئة غاز الوقود وعاء تنقية ومرشحات وسخاناً ومنظمات ضغط لتجهيز الغاز المأخوذ من العملية. وتحمل زلاجات حقن الكيماويات خزانات ومضخات معايرة. ولكل زلاجة لوحة تحكمها وأجهزتها ومجمّعات مخارجها الخاصة."
   ],
   [
    "Air is drawn in, compressed and cooled, then passed through dryers so that no water can condense in the instrument lines and freeze or corrode valve actuators; the receiver smooths demand and carries the plant through a short compressor stop. The nitrogen generator passes compressed air through membranes or adsorbent beds that let nitrogen through while holding oxygen back. Fuel gas from the compressors is scrubbed of liquid, filtered, warmed so it stays dry after pressure reduction, and regulated to the pressure each user needs. Chemical pumps dose fixed volumes per stroke.",
    "يُسحب الهواء ويُضغط ويُبرَّد، ثم يمر عبر المجففات كي لا يتكثف ماء في خطوط الأجهزة فيتجمد أو يسبب تآكل مشغلات الصمامات؛ ويوازن الخزان الطلب ويحمل المنشأة خلال توقف قصير للضاغط. ويمرر مولد النيتروجين الهواء المضغوط عبر أغشية أو طبقات امتزاز تسمح بمرور النيتروجين وتحتجز الأكسجين. ويُنقّى غاز الوقود القادم من الضواغط من السائل ويُرشَّح ويُدفأ ليبقى جافاً بعد خفض الضغط، ويُنظَّم عند الضغط الذي يحتاجه كل مستخدم. وتحقن مضخات الكيماويات أحجاماً ثابتة في كل شوط."
   ],
   [
    "Atmospheric air enters the compressors, and fuel gas is taken from the Gas compression trains. Instrument air goes to every actuated valve in the plant, from the Inlet manifold and slug catcher to the Fiscal metering skid. Nitrogen goes for purging and blanketing, including the Flare system purge and gas for Produced water treatment flotation. Fuel gas feeds turbine drivers and the flare pilots. Chemicals are injected into the HP and LP three-phase separators and other process points. Power comes from the Main substation and MCC building.",
    "يدخل الهواء الجوي إلى الضواغط، ويؤخذ غاز الوقود من قطارات ضغط الغاز. ويذهب هواء الأجهزة إلى كل صمام مشغَّل في المنشأة، من مشعب الدخول ومصيدة الدفقات إلى زلاجة القياس المالي. ويذهب النيتروجين للتطهير والتغطية، ومنه تطهير نظام الشعلة وغاز التعويم في معالجة المياه المنتجة. ويغذي غاز الوقود محركات التوربينات والشعلات الدليلية. وتُحقن الكيماويات في الفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط ونقاط معالجة أخرى. وتأتي القدرة من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات."
   ],
   [
    "Most of the plant depends on these supplies without anyone noticing. If instrument air pressure falls, control valves move to their fail-safe positions and the plant trips, which is why air compressors have standby units and a receiver. Loss of fuel gas can put out flare pilots and stop turbine-driven compressors. Without nitrogen, maintenance cannot safely purge equipment, and without chemicals, corrosion and emulsions slowly worsen. The utilities are therefore treated as critical even though they are small.",
    "يعتمد معظم المنشأة على هذه الإمدادات دون أن يلاحظ أحد. فإذا انخفض ضغط هواء الأجهزة تحركت صمامات التحكم إلى أوضاعها الآمنة عند العطل وتوقفت المنشأة، ولهذا يكون لضواغط الهواء وحدات احتياطية وخزان. وقد يطفئ فقدان غاز الوقود الشعلات الدليلية ويوقف الضواغط المدارة بالتوربينات. ومن دون النيتروجين لا تستطيع الصيانة تطهير المعدات بأمان، ومن دون الكيماويات يتفاقم التآكل والاستحلاب ببطء. لذا تُعامل المرافق على أنها حرجة مع صغر حجمها."
   ],
   [
    "The skids sit under a shelter or canopy on concrete pads close to the process area, with walkways and the skid panels on the access side; the air intakes are placed where they draw clean air away from gas sources. Fuel gas conditioning handles flammable gas, and other skids are near process equipment, so the area is Zone 2, IIA, T3. Equipment needs EPL Gc: Ex ec motors on compressors and pumps, Ex ec lighting, and Ex i or Ex e instrument boxes. A shelter traps any leaked gas less than a closed room, which keeps the zone at Zone 2.",
    "تقع الزلاجات تحت مظلة أو سقف على قواعد خرسانية قريبة من منطقة المعالجة، مع ممرات ولوحات الزلاجات على جانب الوصول؛ وتوضع مداخل الهواء حيث تسحب هواءً نظيفاً بعيداً عن مصادر الغاز. وتتعامل زلاجة تهيئة غاز الوقود مع غاز قابل للاشتعال، والزلاجات الأخرى قريبة من معدات المعالجة، لذا تُصنَّف المنطقة Zone 2 بمجموعة IIA وفئة T3. وتحتاج المعدات إلى مستوى EPL Gc: محركات Ex ec على الضواغط والمضخات، وإنارة Ex ec، وصناديق أجهزة Ex i أو Ex e. والمظلة تحبس الغاز المتسرب أقل مما تحبسه غرفة مغلقة، مما يُبقي التصنيف عند Zone 2."
   ],
   [
    "The register lists, typically, eight local control stations, two power junction boxes, four instrument junction boxes, two Ex socket outlets, twelve Ex luminaires, about 100 m of cable tray and forty Ex cable glands. Each compressor, dryer and pump motor has its own control station mounted beside it on the skid. Power boxes distribute feeders to the skids under the canopy. Instrument boxes at the skid edges collect pressure, dew point and level signals. Luminaires hang from the shelter structure, and sockets serve maintenance tools.",
    "يخصص السجل عادةً ثماني محطات تحكم محلية، وصندوقي توصيل قدرة، وأربعة صناديق توصيل للأجهزة، ومقبسين Ex، واثنتي عشرة وحدة إنارة Ex، ونحو 100 متر من حوامل الكابلات، وأربعين جلبة كابل Ex. ولكل محرك ضاغط ومجفف ومضخة محطة تحكم خاصة مثبتة بجانبه على الزلاجة. وتوزع صناديق القدرة المغذيات على الزلاجات تحت السقف. وتجمع صناديق الأجهزة عند حواف الزلاجات إشارات الضغط ونقطة الندى والمستوى. وتتدلى وحدات الإنارة من هيكل المظلة، وتخدم المقابس أدوات الصيانة."
   ]
  ],
  "ex": [
   "Utility skids are usually bought from package vendors, so Ex control stations and junction boxes reach the site through those vendors as well as the EPC contractor. Being on vendor approved lists matters here.",
   "تُشترى زلاجات المرافق عادةً من موردي الحزم، لذا تصل محطات التحكم وصناديق التوصيل Ex إلى الموقع عبر هؤلاء الموردين إلى جانب مقاول الهندسة والتوريد والإنشاء. والوجود على قوائم الموردين المعتمدين مهم هنا."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-fw",
  "fac": "gosp",
  "unit": "fw",
  "track": "og",
  "t": [
   "The fire water pump house, in depth",
   "بيت مضخات مياه الإطفاء بالتفصيل"
  ],
  "lead": [
   "Diesel and electric fire pumps, with jockey pumps and controllers, that keep the fire water ring pressurised and ready to deliver full flow in seconds.",
   "مضخات إطفاء تعمل بالديزل والكهرباء، مع مضخات حفظ الضغط ووحدات التحكم، تُبقي حلقة مياه الإطفاء مضغوطة وجاهزة لتوفير التدفق الكامل خلال ثوانٍ."
  ],
  "p": [
   [
    "The fire water pump house protects the GOSP and its people if a fire breaks out. A plant full of oil and gas must be able to deliver large volumes of water at once to cool vessels, feed deluge systems, supply foam to the tanks and serve fire hoses and monitors. The pumps in this house keep the fire water ring main under pressure at all times and start automatically when water is drawn. It is one of the few systems built to work when everything else has failed. A typical GOSP has one such house.",
    "يحمي بيت مضخات مياه الإطفاء المحطةَ والعاملين فيها إذا اندلع حريق. فالمنشأة المليئة بالنفط والغاز يجب أن تستطيع توفير كميات كبيرة من الماء دفعة واحدة لتبريد الأوعية وتغذية أنظمة الغمر وتزويد الخزانات بالرغوة وخدمة خراطيم الإطفاء والمدافع. وتُبقي المضخات في هذا البيت حلقة مياه الإطفاء الرئيسية تحت الضغط في كل الأوقات، وتبدأ العمل تلقائياً عند سحب الماء. وهو من الأنظمة القليلة المبنية لتعمل حين يتعطل كل شيء آخر. وفي المحطة النموذجية بيت واحد من هذا النوع."
   ],
   [
    "Inside the house are the main fire pumps, at least one driven by an electric motor and one by a diesel engine so that a power failure cannot disable both. Next to them sit small jockey pumps, usually multistage centrifugal units, and a controller for each pump with pressure sensors and starting logic. The diesel engine has its own fuel tank, batteries and exhaust. Suction comes from a fire water tank or reservoir, and the discharge feeds the ring main. Test lines and flow meters allow the pumps to be tested regularly.",
    "داخل البيت توجد مضخات الإطفاء الرئيسية، تُدار إحداها على الأقل بمحرك كهربائي وأخرى بمحرك ديزل كي لا يعطل انقطاع القدرة كلتيهما. وبجانبها مضخات صغيرة لحفظ الضغط، عادةً وحدات طاردة مركزية متعددة المراحل، ووحدة تحكم لكل مضخة بحساسات ضغط ومنطق تشغيل. ولمحرك الديزل خزان وقوده وبطارياته وعادمه الخاصة. ويأتي الشفط من خزان أو حوض مياه إطفاء، ويغذي التصريف الحلقة الرئيسية. وتتيح خطوط الاختبار وعدادات التدفق اختبار المضخات بانتظام."
   ],
   [
    "In standby, the jockey pump keeps the ring main at pressure, making up for small losses from leaks or temperature changes. It is sized smaller than any real demand, so when a deluge valve or hydrant opens, pressure drops faster than the jockey can recover it. The controllers sense the drop and start the main pumps, the electric one first and the diesel as backup if pressure is still falling or power has failed. Once started, the main pumps run until they are stopped by hand, so a fire cannot be left without water by an automatic stop.",
    "في وضع الاستعداد تُبقي مضخة حفظ الضغط الحلقة الرئيسية مضغوطة، معوّضة الفقد الصغير الناتج عن التسربات أو تغيرات الحرارة. وهي أصغر حجماً من أي طلب حقيقي، فعندما ينفتح صمام غمر أو فوهة إطفاء ينخفض الضغط أسرع مما تستطيع مضخة حفظ الضغط استعادته. وتستشعر وحدات التحكم الانخفاض فتشغل المضخات الرئيسية، الكهربائية أولاً ثم الديزل احتياطاً إذا استمر الضغط في الانخفاض أو انقطعت القدرة. وبعد التشغيل تعمل المضخات الرئيسية حتى تُوقف يدوياً، كي لا يُترك حريق بلا ماء بسبب إيقاف تلقائي."
   ],
   [
    "Water comes from the fire water tank or reservoir. The pumps deliver it into the ring main that surrounds the process area, feeding hydrants, monitors, deluge systems on the HP and LP three-phase separators and the Gas compression trains, and the foam pourers and cooling rings of the Crude storage tanks. The electric pump is fed from the Main substation and MCC building through a dedicated, protected feeder, and the pump status and fire alarms are reported to the fire and gas system in the Control building.",
    "يأتي الماء من خزان أو حوض مياه الإطفاء. وتسلّمه المضخات إلى الحلقة الرئيسية التي تحيط بمنطقة المعالجة، فتغذي فوهات الإطفاء والمدافع وأنظمة الغمر على الفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط وقطارات ضغط الغاز، ومصبات الرغوة وحلقات التبريد في خزانات تخزين الخام. وتتغذى المضخة الكهربائية من مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات عبر مغذٍّ مخصص ومحمي، وتُبلَّغ حالة المضخات وإنذارات الحريق إلى نظام الحريق والغاز في مبنى التحكم."
   ],
   [
    "Every unit on the site counts on this house in an emergency, even though it does nothing during normal production. If the fire pumps were unavailable, a small fire could grow and spread from vessel to vessel, and the plant would normally not be allowed to operate. That is why the pumps are tested regularly, why the electric and diesel pumps have independent energy sources, and why their feeders and controllers are protected so that they keep running even under fault conditions that would trip ordinary motors.",
    "تعتمد كل وحدة في الموقع على هذا البيت في حالات الطوارئ، مع أنه لا يفعل شيئاً أثناء الإنتاج العادي. فلو لم تكن مضخات الإطفاء متاحة لأمكن أن يكبر حريق صغير وينتشر من وعاء إلى آخر، ولما سُمح للمنشأة عادةً بالعمل. ولهذا تُختبر المضخات بانتظام، ولهذا يكون للمضخات الكهربائية ومضخات الديزل مصادر طاقة مستقلة، ولهذا تُحمى مغذياتها ووحدات تحكمها لتواصل العمل حتى في ظروف أعطال توقف المحركات العادية."
   ],
   [
    "The pump house is a building placed outside the hazardous area and away from the process units it protects, so that a fire in the plant cannot reach the pumps that must fight it. In North America, NFPA 20 governs how stationary fire pumps are installed. Because no flammable gas is expected there, the house is classified as a safe area, and its pumps, controllers and diesel engine can be of industrial design. Items fixed outside on walls facing the plant, and the lighting needed during an emergency, must still be chosen for the area they face.",
    "بيت المضخات مبنى يقع خارج المنطقة الخطرة وبعيداً عن وحدات المعالجة التي يحميها، كي لا يصل حريق في المنشأة إلى المضخات التي يجب أن تكافحه. وفي أمريكا الشمالية يحكم المعيار NFPA 20 طريقة تركيب مضخات الإطفاء الثابتة. ولأنه لا يُتوقع وجود غاز قابل للاشتعال هناك، يُصنَّف البيت منطقة آمنة، ويمكن أن تكون مضخاته ووحدات تحكمه ومحرك الديزل فيه بتصميم صناعي. ومع ذلك يجب اختيار البنود المثبتة في الخارج على الجدران المواجهة للمنشأة، والإنارة اللازمة أثناء الطوارئ، وفق المنطقة التي تواجهها."
   ],
   [
    "The register lists, typically, two Ex socket outlets, eight Ex luminaires, three emergency escape lights and about 40 m of cable tray. The luminaires light the pump hall and the outside approach, so crews can operate the pumps day or night; those on the outer walls face the plant. The escape lights, with their own batteries, mark the exits and stay lit if power fails during a fire. The sockets serve test equipment and tools. The tray carries the dedicated pump feeder and the controller cables in from the outside trench.",
    "يخصص السجل عادةً مقبسين Ex، وثماني وحدات إنارة Ex، وثلاث إنارات هروب طارئة، ونحو 40 متراً من حوامل الكابلات. وتضيء وحدات الإنارة قاعة المضخات والممر الخارجي ليتمكن الطاقم من تشغيل المضخات ليلاً ونهاراً؛ وتلك المثبتة على الجدران الخارجية تواجه المنشأة. وتحدد إنارات الهروب، ببطارياتها الخاصة، المخارج وتبقى مضاءة إذا انقطعت القدرة أثناء الحريق. وتخدم المقابس معدات الاختبار والأدوات. وتحمل الحوامل مغذي المضخة المخصص وكابلات وحدات التحكم من الخندق الخارجي إلى الداخل."
   ]
  ],
  "ex": [
   "Fire water houses are small orders for luminaires, escape lights and sockets, but reliability expectations are high. Escape lighting with long battery autonomy and proven performance in heat is what buyers look for.",
   "بيوت مياه الإطفاء طلبيات صغيرة لوحدات الإنارة وإنارات الهروب والمقابس، لكن توقعات الموثوقية عالية. وما يبحث عنه المشترون هو إنارة هروب باستقلالية بطارية طويلة وأداء مثبت في الحرارة."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-sub",
  "fac": "gosp",
  "unit": "sub",
  "track": "og",
  "t": [
   "The main substation and MCC building, in depth",
   "مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات بالتفصيل"
  ],
  "lead": [
   "The building where the site's power is received, transformed and distributed: every motor in the plant has its feeder here.",
   "المبنى الذي تُستقبل فيه قدرة الموقع وتُحوَّل وتُوزَّع: لكل محرك في المنشأة مغذيه هنا."
  ],
  "p": [
   [
    "The main substation and MCC building is the electrical centre of the GOSP. Every pump, compressor, fan, heater, valve actuator and light in the plant needs power, and that power must arrive at the right voltage, be switched safely and be protected against faults. Rather than spreading switchgear around the hazardous process area, the plant concentrates it in one building where ordinary electrical equipment can work safely. From here, cables leave on tray along the pipe rack to every unit. A typical GOSP has one such building.",
    "مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات هو المركز الكهربائي للمحطة. فكل مضخة وضاغط ومروحة وسخان ومشغل صمام ومصباح في المنشأة يحتاج إلى قدرة، ويجب أن تصل هذه القدرة بالجهد الصحيح وأن تُبدَّل بأمان وأن تُحمى من الأعطال. وبدلاً من نشر المفاتيح في منطقة المعالجة الخطرة، تركزها المنشأة في مبنى واحد يمكن أن تعمل فيه المعدات الكهربائية العادية بأمان. ومن هنا تخرج الكابلات على الحوامل على امتداد حامل الأنابيب إلى كل وحدة. وفي المحطة النموذجية مبنى واحد من هذا النوع."
   ],
   [
    "The building houses medium-voltage switchgear that receives the incoming supply, transformers that step it down, LV switchboards, and motor control centres. Each MCC is a row of cabinet sections sharing a common busbar, with plug-in units that each hold a contactor, overload protection, fuses or a breaker and a disconnect for one motor. Variable speed drives control the large motors, a UPS with batteries keeps protection and control alive through outages, and distribution boards feed lighting and small power. Cables enter through a cable floor or trench.",
    "يضم المبنى مفاتيح الجهد المتوسط التي تستقبل التغذية الواردة، والمحولات التي تخفض جهدها، ولوحات مفاتيح الجهد المنخفض، ومراكز التحكم بالمحركات. وكل مركز تحكم صف من أقسام الخزائن تتشارك قضيب توزيع مشتركاً، مع وحدات قابلة للسحب تضم كل منها ملامساً وحماية من الحمل الزائد ومصهرات أو قاطعاً وفاصلاً لمحرك واحد. وتتحكم محركات السرعة المتغيرة في المحركات الكبيرة، ويُبقي نظام UPS مع بطارياته الحماية والتحكم عاملين أثناء الانقطاعات، وتغذي لوحات التوزيع الإنارة والقدرة الصغيرة. وتدخل الكابلات عبر أرضية كابلات أو خندق."
   ],
   [
    "Power enters at medium voltage and passes through the incoming breakers to the MV busbars. Large motors, such as export and injection pumps and compressors, are fed directly at MV, often through drives. Transformers step the rest down to low voltage for the switchboards and MCCs, where each motor's starter closes its contactor on a start command from the field control station or the control system. Protection relays and overloads trip a feeder on a fault, so only the faulty circuit is lost. The UPS supplies control power and emergency loads if the main supply fails.",
    "تدخل القدرة بالجهد المتوسط وتمر عبر قواطع الدخول إلى قضبان الجهد المتوسط. وتتغذى المحركات الكبيرة، مثل مضخات التصدير والحقن والضواغط، مباشرة بالجهد المتوسط وغالباً عبر محركات سرعة متغيرة. وتخفض المحولات الباقي إلى جهد منخفض للوحات المفاتيح ومراكز التحكم بالمحركات، حيث يغلق بادئ كل محرك ملامسه عند أمر تشغيل من محطة التحكم الميدانية أو نظام التحكم. وتفصل مرحلات الحماية وأجهزة الحمل الزائد المغذي عند العطل، فلا تُفقد إلا الدائرة المعطلة. ويزود نظام UPS قدرة التحكم وأحمال الطوارئ إذا انقطعت التغذية الرئيسية."
   ],
   [
    "Power comes in from the grid or the site's own generators. Out of the building go feeders to every process and utility unit: the Crude transfer and export pumps, the Gas compression trains, the Water injection pumps, the HP and LP three-phase separators, the Utilities unit, the Flare system, the Fire water pump house and the rest. Start and stop signals come in from field control stations and from the Control building, and the building returns status, alarms and energy readings to the control system.",
    "تدخل القدرة من الشبكة أو من مولدات الموقع الخاصة. ويخرج من المبنى مغذيات إلى كل وحدة معالجة ومرافق: مضخات نقل وتصدير الخام، وقطارات ضغط الغاز، ومضخات حقن المياه، والفواصل ثلاثية الأطوار عالية الضغط ومنخفضة الضغط، ووحدة المرافق، ونظام الشعلة، وبيت مضخات مياه الإطفاء، وغيرها. وتدخل إشارات التشغيل والإيقاف من محطات التحكم الميدانية ومن مبنى التحكم، ويعيد المبنى الحالة والإنذارات وقراءات الطاقة إلى نظام التحكم."
   ],
   [
    "If this building loses power, almost every motor at the GOSP stops at once and the plant shuts down; only the diesel fire pump and battery-backed systems carry on. A fault on a single MCC section stops the motors it feeds, so critical duty and standby motors are fed from different sections or switchboards. The building also sets the limits on brownfield work: every new motor needs a spare feeder here, so adding units often begins with extending the MCCs.",
    "إذا فقد هذا المبنى القدرة توقف كل محرك تقريباً في المحطة دفعة واحدة وتوقفت المنشأة؛ ولا يستمر إلا مضخة الإطفاء بالديزل والأنظمة المدعومة بالبطاريات. ويوقف عطل في قسم واحد من مركز التحكم المحركات التي يغذيها، لذا تُغذى المحركات الحرجة العاملة والاحتياطية من أقسام أو لوحات مفاتيح مختلفة. كما يضع المبنى حدود أعمال التوسعة في المنشآت القائمة: فكل محرك جديد يحتاج إلى مغذٍّ احتياطي هنا، لذا كثيراً ما تبدأ إضافة الوحدات بتوسيع مراكز التحكم بالمحركات."
   ],
   [
    "The building stands at the edge of the process area, upwind, outside the hazardous zones, with cable trenches or a cable floor leading out to the pipe rack. Its air conditioning keeps the switchgear cool in desert heat, and where the building lies close to a zone it may be pressurised so that gas cannot enter, with loss of pressure alarmed and acted on. The inside is a safe area, so industrial switchgear is used. Any item mounted outside on a wall facing the process, and the HVAC intake, must match the zone they face.",
    "يقف المبنى عند حافة منطقة المعالجة، في اتجاه الريح، خارج المناطق الخطرة، مع خنادق كابلات أو أرضية كابلات تؤدي إلى حامل الأنابيب. ويحافظ تكييفه على برودة المفاتيح في حر الصحراء، وحيث يقع المبنى قرب منطقة خطرة قد يُضغط داخله كي لا يدخل الغاز، مع إطلاق إنذار عند فقد الضغط والتعامل معه. وداخل المبنى منطقة آمنة، لذا تُستخدم مفاتيح صناعية. وأي بند يُركب في الخارج على جدار يواجه منطقة المعالجة، ومدخل التكييف، يجب أن يطابق المنطقة التي يواجهها."
   ],
   [
    "The register lists, typically, eight Ex socket outlets, forty Ex luminaires, ten emergency escape lights, about 600 m of cable tray, six motor control centres, two LV switchboards, six variable speed drives, two UPS and battery systems and four transformers. The MCCs, switchboards, drives and UPS stand inside on the switchroom floor; the transformers sit in bays beside the building. The luminaires and sockets listed as Ex are those on the outer walls and around the entrances facing the plant. Escape lights mark exits, and the long tray run carries every feeder out.",
    "يخصص السجل عادةً ثمانية مقابس Ex، وأربعين وحدة إنارة Ex، وعشر إنارات هروب طارئة، ونحو 600 متر من حوامل الكابلات، وستة مراكز تحكم بالمحركات، ولوحتي مفاتيح جهد منخفض، وستة محركات سرعة متغيرة، ونظامي UPS مع بطاريات، وأربعة محولات. وتقف مراكز التحكم ولوحات المفاتيح والمحركات ونظاما UPS في الداخل على أرضية غرفة المفاتيح؛ وتقع المحولات في حجيرات بجانب المبنى. ووحدات الإنارة والمقابس المدرجة بوصفها Ex هي تلك المثبتة على الجدران الخارجية وحول المداخل المواجهة للمنشأة. وتحدد إنارات الهروب المخارج، ويحمل مسار الحوامل الطويل كل مغذٍّ إلى الخارج."
   ]
  ],
  "ex": [
   "The substation is mostly safe-area business: MCCs, switchboards, drives, UPS and transformers, plus a large tray quantity. The Ex share is the outer lighting and sockets, but the building is the starting point for every feeder that ends at an Ex item in the field.",
   "المحطة الفرعية في معظمها أعمال منطقة آمنة: مراكز تحكم بالمحركات ولوحات مفاتيح ومحركات سرعة متغيرة وأنظمة UPS ومحولات، إضافة إلى كمية كبيرة من الحوامل. وحصة Ex هي الإنارة والمقابس الخارجية، لكن المبنى هو نقطة بداية كل مغذٍّ ينتهي عند بند Ex في الميدان."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-gosp-ccr",
  "fac": "gosp",
  "unit": "ccr",
  "track": "og",
  "t": [
   "The control building, in depth",
   "مبنى التحكم بالتفصيل"
  ],
  "lead": [
   "The blast-resistant, pressurised building where operators run the GOSP through the DCS, ESD and fire and gas systems.",
   "المبنى المقاوم للانفجار والمضغوط الذي يدير منه المشغلون المحطة عبر نظام التحكم الموزع ونظام الإيقاف الطارئ ونظام الحريق والغاز."
  ],
  "p": [
   [
    "The control building is where the GOSP is run. Operators there watch every pressure, level and flow, start and stop pumps and compressors, and respond to alarms, often for the whole field, including the unmanned well pads and manifolds. Because the plant's safety systems also live here, the building must stay habitable and working even during an incident outside. It exists to give the people and systems that control the plant a safe, protected place. A typical GOSP has one control building.",
    "مبنى التحكم هو المكان الذي تُدار منه المحطة. فالمشغلون هناك يراقبون كل ضغط ومستوى وتدفق، ويشغلون المضخات والضواغط ويوقفونها، ويستجيبون للإنذارات، وغالباً للحقل كله بما في ذلك منصات الآبار والمشاعب غير المأهولة. ولأن أنظمة السلامة في المنشأة توجد هنا أيضاً، يجب أن يبقى المبنى صالحاً للإشغال وعاملاً حتى أثناء حادث في الخارج. ويوجد ليمنح الأشخاص والأنظمة التي تتحكم في المنشأة مكاناً آمناً ومحمياً. وفي المحطة النموذجية مبنى تحكم واحد."
   ],
   [
    "The building contains the control room with operator consoles and screens, an equipment room holding the DCS cabinets, the emergency shutdown system and the fire and gas system, and a marshalling area where field cables are terminated and sorted. A UPS with batteries keeps the systems running through any loss of supply. Telecom equipment links the building to the remote sites. The structure is often blast-resistant, and an HVAC system with pressurisation fans, gas detectors at the air intake and dampers keeps the inside clean and at a slight overpressure.",
    "يضم المبنى غرفة التحكم بلوحات المشغلين وشاشاتهم، وغرفة معدات تحوي خزائن نظام التحكم الموزع ونظام الإيقاف الطارئ ونظام الحريق والغاز، ومنطقة تجميع تُنهى فيها كابلات الميدان وتُفرز. ويُبقي نظام UPS مع بطارياته الأنظمة عاملة أثناء أي انقطاع للتغذية. وتربط معدات الاتصالات المبنى بالمواقع النائية. وكثيراً ما يكون الهيكل مقاوماً للانفجار، ويحافظ نظام تكييف بمراوح ضغط وكواشف غاز عند مدخل الهواء وبوابات هواء على نظافة الداخل وعلى ضغط أعلى قليلاً من الخارج."
   ],
   [
    "Signals from field instruments arrive on cables, pass through the marshalling cabinets and enter the DCS, which runs the control loops and shows the process on the operators' screens. The ESD system works separately: it watches the safety inputs and closes valves and stops equipment when limits are exceeded. The fire and gas system reads detectors across the plant and triggers alarms, deluge and shutdown. The HVAC keeps the rooms above outside pressure, so gas cannot leak in; if a gas detector at the intake trips, dampers close to stop gas from being drawn inside.",
    "تصل الإشارات من الأجهزة الميدانية عبر الكابلات، وتمر بخزائن التجميع، وتدخل نظام التحكم الموزع الذي يدير حلقات التحكم ويعرض العملية على شاشات المشغلين. ويعمل نظام الإيقاف الطارئ منفصلاً: فهو يراقب مدخلات السلامة ويغلق الصمامات ويوقف المعدات عند تجاوز الحدود. ويقرأ نظام الحريق والغاز الكواشف في أنحاء المنشأة ويطلق الإنذارات والغمر والإيقاف. ويُبقي التكييف الغرف عند ضغط أعلى من الخارج كي لا يتسرب الغاز إلى الداخل؛ وإذا انطلق كاشف غاز عند المدخل أُغلقت بوابات الهواء لمنع سحب الغاز إلى الداخل."
   ],
   [
    "Signals flow in from every unit: the Inlet manifold and slug catcher, the separators, the desalter, the stabiliser, the pumps, the compressors, the water systems, the tanks, the Fiscal metering skid, the Flare system and the Utilities unit, and also by telecom from the remote well pads and manifolds. Commands go out to control valves, MOVs and the motor starters in the Main substation and MCC building. Power for the building comes from that substation, backed by the building's own UPS.",
    "تتدفق الإشارات إلى الداخل من كل وحدة: مشعب الدخول ومصيدة الدفقات، والفواصل، ونازع الأملاح، وعمود التثبيت، والمضخات، والضواغط، وأنظمة المياه، والخزانات، وزلاجة القياس المالي، ونظام الشعلة، ووحدة المرافق، وأيضاً عبر الاتصالات من منصات الآبار والمشاعب النائية. وتخرج الأوامر إلى صمامات التحكم والصمامات المشغلة بمحرك وبادئات المحركات في مبنى المحطة الفرعية الرئيسية ومراكز التحكم بالمحركات. وتأتي القدرة للمبنى من تلك المحطة الفرعية، مدعومة بنظام UPS الخاص بالمبنى."
   ],
   [
    "Every unit at the GOSP is controlled and protected from this building. If the DCS failed, operators would lose their view and the plant would usually be shut down in a controlled way; if the ESD or fire and gas systems failed, the plant could not run safely at all. The building's protection therefore protects everything else too: as long as it stays habitable and powered, operators can manage an emergency, isolate units and guide responders.",
    "كل وحدة في المحطة يُتحكم فيها وتُحمى من هذا المبنى. فلو تعطل نظام التحكم الموزع لفقد المشغلون رؤيتهم، وعادةً ما تُوقف المنشأة بطريقة مضبوطة؛ ولو تعطل نظام الإيقاف الطارئ أو نظام الحريق والغاز لما أمكن تشغيل المنشأة بأمان أصلاً. لذا فإن حماية المبنى تحمي كل شيء آخر أيضاً: فما دام صالحاً للإشغال ومغذى بالقدرة يستطيع المشغلون إدارة الطوارئ وعزل الوحدات وتوجيه فرق الاستجابة."
   ],
   [
    "The building stands at the edge of the process area, upwind and at a distance from the main hazards, with cable entries leading in from the pipe rack. Inside is a safe area, kept so by its location and by pressurisation: the HVAC holds the rooms slightly above outside pressure, the same principle used in Ex p equipment, where an enclosure is purged and kept at overpressure so gas cannot enter. Loss of pressurisation is alarmed and acted on. Items mounted outside on walls facing the plant, including the HVAC intake detectors, must suit the zone they face.",
    "يقف المبنى عند حافة منطقة المعالجة، في اتجاه الريح وعلى مسافة من المخاطر الرئيسية، مع مداخل كابلات تأتي من حامل الأنابيب. وداخله منطقة آمنة، تبقى كذلك بموقعها وبالضغط: إذ يحافظ التكييف على الغرف عند ضغط أعلى قليلاً من الخارج، وهو المبدأ نفسه المستخدم في معدات Ex p، حيث يُطهَّر الغلاف ويُحفظ بضغط زائد كي لا يدخل الغاز. ويُطلق إنذار عند فقد الضغط ويُتعامل معه. والبنود المركبة في الخارج على الجدران المواجهة للمنشأة، ومنها كواشف مدخل التكييف، يجب أن تناسب المنطقة التي تواجهها."
   ],
   [
    "The register lists, typically, twenty Ex socket outlets, sixty Ex luminaires, ten emergency escape lights, about 300 m of cable tray and one UPS and battery system. The UPS stands in its own room inside, as safe-area equipment. The luminaires and sockets marked Ex are those mounted on the outer walls, entrances and walkways facing the plant, and around the HVAC plant on the roof. Escape lights mark corridors and exits, guiding people out if power fails. The tray carries the many field cables from the pipe rack into the marshalling room.",
    "يخصص السجل عادةً عشرين مقبساً Ex، وستين وحدة إنارة Ex، وعشر إنارات هروب طارئة، ونحو 300 متر من حوامل الكابلات، ونظام UPS واحداً مع بطاريات. ويقف نظام UPS في غرفته الخاصة في الداخل بوصفه معدة منطقة آمنة. ووحدات الإنارة والمقابس الموسومة Ex هي تلك المثبتة على الجدران الخارجية والمداخل والممرات المواجهة للمنشأة، وحول معدات التكييف على السطح. وتحدد إنارات الهروب الممرات والمخارج لترشد الناس إلى الخارج إذا انقطعت القدرة. وتحمل الحوامل كابلات الميدان الكثيرة من حامل الأنابيب إلى غرفة التجميع."
   ]
  ],
  "ex": [
   "The control building's Ex demand sits on its skin: outer lighting, sockets and intake detection, while the UPS and systems inside are safe-area items. A supplier who understands pressurised buildings can advise where the boundary lies.",
   "يقع طلب Ex في مبنى التحكم على غلافه الخارجي: الإنارة الخارجية والمقابس وكشف الغاز عند المدخل، بينما يُعد نظام UPS والأنظمة الداخلية بنود منطقة آمنة. والمورد الذي يفهم المباني المضغوطة يستطيع أن ينصح بموضع الحد."
  ],
  "src": [],
  "srcText": "Sources: Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead); Pumpjack (https://en.wikipedia.org/wiki/Pumpjack); Submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Remote terminal unit (https://en.wikipedia.org/wiki/Remote_terminal_unit); Slugcatcher (https://en.wikipedia.org/wiki/Slug_catcher); Pigging (https://en.wikipedia.org/wiki/Pigging); Desalter (https://en.wikipedia.org/wiki/Desalter); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Compressor (https://en.wikipedia.org/wiki/Gas_compressor); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Induced gas flotation (https://en.wikipedia.org/wiki/Induced_gas_flotation); Water injection (oil production) (https://en.wikipedia.org/wiki/Water_injection_(oil_production)); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer); Fire pump (https://en.wikipedia.org/wiki/Fire_pump); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-offshore-wellbay",
  "fac": "offshore",
  "unit": "wellbay",
  "track": "og",
  "t": [
   "The wellbay and wellhead deck, in depth",
   "منطقة الآبار وسطح رؤوس الآبار، بتعمق"
  ],
  "lead": [
   "The wellbay is the deck where the platform's wells end in christmas trees, and every other unit of the wellhead platform exists to serve, steer or protect the flow that starts here.",
   "منطقة الآبار هي السطح الذي تنتهي عنده آبار المنصة بأشجار الإنتاج، وكل وحدة أخرى في منصة رؤوس الآبار موجودة لخدمة التدفق الذي يبدأ هنا أو توجيهه أو حمايته."
  ],
  "p": [
   [
    "A wellhead platform is a small steel jacket placed over a cluster of offshore wells, and the wellbay is the reason it exists. The register describes a platform carrying typically 6 to 20 wells, each finished at deck level with a christmas tree. The wellbay gives those trees a safe, organised home and keeps a clear space with skid beams so that a jack-up rig can later move in to drill new wells or work over old ones. Such platforms are commonly run without a resident crew and controlled remotely, with visits only for maintenance or well work.",
    "منصة رؤوس الآبار هيكل فولاذي صغير يُنصب فوق مجموعة من الآبار البحرية، ومنطقة الآبار هي سبب وجوده. يصف سجل الأكاديمية منصة تحمل عادة من 6 إلى 20 بئرًا، تنتهي كل منها عند مستوى السطح بشجرة إنتاج. توفر منطقة الآبار لهذه الأشجار مكانًا آمنًا ومنظمًا، وتحتفظ بمساحة خالية مع عوارض انزلاق كي تتمكن منصة حفر ذاتية الرفع لاحقًا من الاقتراب لحفر آبار جديدة أو صيانة الآبار القديمة. وتُشغَّل هذه المنصات عادة دون طاقم مقيم ويُتحكم فيها عن بعد، ولا تُزار إلا للصيانة أو أعمال الآبار."
   ],
   [
    "Each well is a set of steel casings and a production tubing that reach down to the reservoir. At the deck the wellhead holds these strings, and the christmas tree sits on top: a vertical stack of valves with a side outlet. A sophisticated tree has two master valves at the bottom, a production wing valve on the side, a swab valve on top for wireline and coiled-tubing access, and often a kill wing for injecting methanol or corrosion inhibitor. A choke after the wing valve sets the flow rate, and a surface safety valve with its actuator can close the line.",
    "تتكون كل بئر من مجموعة أغلفة فولاذية وأنبوب إنتاج يصل إلى المكمن. عند السطح يحمل رأس البئر هذه الأنابيب، وتجلس شجرة الإنتاج فوقه: وهي مجموعة صمامات رأسية لها مخرج جانبي. تضم الشجرة المتطورة صمامين رئيسيين في الأسفل، وصمامًا جانبيًا للإنتاج، وصمام تنظيف في الأعلى للوصول بالسلك أو الأنابيب الملفوفة، وغالبًا صمامًا جانبيًا للحقن يُستعمل لحقن الميثانول أو مانع التآكل. ويضبط الخانق بعد الصمام الجانبي معدل التدفق، ويستطيع صمام الأمان السطحي مع مشغّله إغلاق الخط."
   ],
   [
    "Reservoir pressure pushes oil, gas and water up the tubing. The master valves stay fully open during normal production so their seats are not worn by the flow; the upper one is usually hydraulically actuated. When a well must be shut in, the actuated wing valve closes first, sparing the master valves. These hydraulic valves are fail-safe: they need pressure to stay open, so if control fluid is lost the well closes by itself. When reservoir pressure declines, artificial lift such as an electric submersible pump or injected gas adds the missing energy.",
    "يدفع ضغط المكمن النفط والغاز والماء صعودًا في أنبوب الإنتاج. تبقى الصمامات الرئيسية مفتوحة تمامًا أثناء الإنتاج العادي حتى لا تتآكل مقاعدها بفعل التدفق، ويكون العلوي منها عادة مشغَّلًا هيدروليكيًا. وعندما يجب إغلاق البئر يُغلق الصمام الجانبي المشغَّل أولًا، فتُحفظ الصمامات الرئيسية. هذه الصمامات الهيدروليكية آمنة عند العطل: تحتاج إلى ضغط لتبقى مفتوحة، فإذا فُقد سائل التحكم أُغلقت البئر من تلقاء نفسها. وعندما ينخفض ضغط المكمن يضيف الرفع الاصطناعي، مثل مضخة غاطسة كهربائية أو غاز محقون، الطاقة الناقصة."
   ],
   [
    "The input is reservoir fluid: a mixture of oil, gas and water that often carries sand and sometimes H2S, plus any lift energy and injected chemicals. The output is one well stream per tree at wellhead pressure, which leaves through the flowline into the Production and test header. Hydraulic tubing runs the other way, from the Wellhead control panel (hydraulics) to each tree's safety valves. Signals from the tree transmitters travel to the Instrument, battery and telecom room, and tools and spares for well work arrive by the Pedestal crane and laydown.",
    "المدخل هو مائع المكمن: خليط من النفط والغاز والماء يحمل غالبًا الرمل وأحيانًا كبريتيد الهيدروجين، إضافة إلى أي طاقة رفع وكيماويات محقونة. والمخرج تيار بئر واحد لكل شجرة عند ضغط رأس البئر، يغادر عبر خط التدفق إلى مجمّع الإنتاج والاختبار. ويسير الأنبوب الهيدروليكي في الاتجاه المعاكس، من لوحة التحكم في رؤوس الآبار (الهيدروليكية) إلى صمامات الأمان في كل شجرة. وتنتقل إشارات أجهزة الإرسال على الشجرة إلى غرفة الأجهزة والبطاريات والاتصالات، وتصل الأدوات وقطع الغيار لأعمال الآبار عبر الرافعة القاعدية ومنطقة التنزيل."
   ],
   [
    "Everything downstream on the platform depends on the wellbay. The header can only route and test what the trees deliver, the pig launcher can only send onward what the header collects, and the whole platform sends its product to the offshore central production platform. If the wellbay stops, for example because the safety valves close on an emergency shutdown, the flow to the header and export line falls to zero and the host loses that platform's share of production. The other units then idle, waiting for the wells to be reopened.",
    "كل ما يقع بعد منطقة الآبار على المنصة يعتمد عليها. فالمجمّع لا يستطيع توجيه واختبار إلا ما تسلّمه الأشجار، وقاذف الكاشطات لا يرسل إلا ما يجمعه المجمّع، والمنصة كلها ترسل إنتاجها إلى منصة الإنتاج المركزية البحرية. وإذا توقفت منطقة الآبار، مثلًا لأن صمامات الأمان أُغلقت عند إيقاف طارئ، ينخفض التدفق إلى المجمّع وخط التصدير إلى الصفر، وتفقد المنصة المضيفة حصة هذه المنصة من الإنتاج. وتبقى الوحدات الأخرى عندئذ في حالة انتظار إلى أن تُعاد الآبار إلى الإنتاج."
   ],
   [
    "The wellbay is outdoors on the open deck, because the trees must stand directly above the wells and a rig must be able to reach them. It is classified Zone 1, meaning a flammable gas atmosphere is likely in normal operation, since valve stems, flanges, vents and well interventions release gas regularly. The gas is group IIA with temperature class T3, so no hot surface may exceed 200 °C. Equipment must suit Zone 1: flameproof Ex d boxes that contain an internal explosion, increased-safety Ex e that prevents sparks, or intrinsically safe Ex i circuits that limit energy.",
    "تقع منطقة الآبار في الهواء الطلق على السطح المكشوف، لأن الأشجار يجب أن تقف فوق الآبار مباشرة، ولأن منصة الحفر يجب أن تصل إليها. وهي مصنفة منطقة 1، أي أن الجو الغازي القابل للاشتعال مرجح في التشغيل العادي، إذ تطلق سيقان الصمامات والشفاه والفتحات وأعمال التدخل في الآبار غازًا بانتظام. والغاز من المجموعة IIA بفئة حرارة T3، فلا يجوز أن يتجاوز أي سطح ساخن 200 °م. ويجب أن تناسب المعدات المنطقة 1: صناديق Ex d المقاومة للهب التي تحتوي الانفجار الداخلي، أو Ex e ذات الأمان المعزز التي تمنع الشرر، أو دوائر Ex i الآمنة ذاتيًا التي تحد الطاقة."
   ],
   [
    "The register gives the wellbay typically 20 Ex luminaires and 6 emergency or escape lights on the deck and walkways, so visiting crews can work and escape at night. It lists 2 local control stations beside lift equipment, 2 emergency stop stations at the exits and 1 multi-function control station. Power reaches these through 2 power junction boxes, while 6 instrument junction boxes collect the tree transmitters and valve switches. There are 3 Ex socket outlets for portable tools, 2 PA/GA loudspeakers for alarms, about 200 metres of cable ladder and some 50 Ex cable glands where cables enter enclosures.",
    "يخصص السجل لمنطقة الآبار عادة 20 مصباحًا من نوع Ex و6 مصابيح طوارئ أو هروب على السطح والممرات، كي تعمل الطواقم الزائرة وتهرب ليلًا. ويذكر محطتي تحكم محليتين بجوار معدات الرفع، ومحطتي إيقاف طارئ عند المخارج، ومحطة تحكم واحدة متعددة الوظائف. تصل الكهرباء إليها عبر صندوقي توصيل للقدرة، بينما تجمع 6 صناديق توصيل للأجهزة إشارات أجهزة الإرسال ومفاتيح الصمامات على الأشجار. وهناك 3 مقابس Ex للأدوات المحمولة، ومكبرا صوت للنداء والإنذار، ونحو 200 متر من سلالم الكابلات، ونحو 50 جلبة كابلات Ex حيث تدخل الكابلات إلى الحاويات."
   ]
  ],
  "ex": [
   "Almost every wellbay item is Zone 1 and marine-exposed, so a supplier should offer IIA T3 (or better) Zone 1 equipment in 316L stainless steel or GRP with IP66/IP67, multiplied across the many wellhead platforms of a field.",
   "كل بنود منطقة الآبار تقريبًا في المنطقة 1 ومعرضة للبيئة البحرية، لذا ينبغي للمورد أن يقدم معدات للمنطقة 1 بتصنيف IIA T3 أو أعلى من الفولاذ 316L أو GRP بدرجة IP66/IP67، مضروبة في عدد منصات رؤوس الآبار الكثيرة في الحقل."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offshore-header",
  "fac": "offshore",
  "unit": "header",
  "track": "og",
  "t": [
   "The production and test header, in depth",
   "مجمّع الإنتاج والاختبار، بتعمق"
  ],
  "lead": [
   "The header collects every well's flowline into one production stream and lets operators switch a single well to a test line so its output can be measured.",
   "يجمع المجمّع خطوط تدفق جميع الآبار في تيار إنتاج واحد، ويتيح للمشغلين تحويل بئر واحدة إلى خط اختبار لقياس إنتاجها."
  ],
  "p": [
   [
    "A wellhead platform has many wells but only one export line, so the separate well streams must be combined before they leave. The production and test header does this. It also supplies a figure the reservoir engineers need constantly: the amount of oil, gas and water each individual well is producing. Because the wells flow together most of the time, the header allows one well at a time to be diverted to a test line or a multiphase meter. Those measurements show which wells are declining, watering out or producing sand, and guide decisions about chokes, lift and workovers.",
    "لمنصة رؤوس الآبار آبار كثيرة لكن خط تصدير واحد فقط، لذا يجب دمج تيارات الآبار المنفصلة قبل مغادرتها. يقوم مجمّع الإنتاج والاختبار بذلك. كما يوفر رقمًا يحتاجه مهندسو المكامن باستمرار: كمية النفط والغاز والماء التي تنتجها كل بئر على حدة. ولأن الآبار تتدفق معًا معظم الوقت، يسمح المجمّع بتحويل بئر واحدة في كل مرة إلى خط اختبار أو عدّاد متعدد الأطوار. وتكشف هذه القياسات أي الآبار يتراجع إنتاجها أو يزداد ماؤها أو تنتج رملًا، وتوجه القرارات بشأن الخوانق والرفع وأعمال الصيانة."
   ],
   [
    "The unit is a steel skid of pipes and valves. Its backbone is two large pipes running side by side: the production header and the test header. Each incoming flowline connects to both through its own valves, usually actuated ball valves or motor-operated valves, so it can be routed to either. Downstream of the test header sits the meter, either a multiphase meter or a line to a test separator on the host. Pressure and temperature transmitters, valve position switches and access platforms at walking height complete the skid, placed close to where the flowlines arrive.",
    "الوحدة منصة فولاذية من الأنابيب والصمامات. عمودها الفقري أنبوبان كبيران متجاوران: مجمّع الإنتاج ومجمّع الاختبار. يتصل كل خط تدفق وارد بكليهما عبر صماماته الخاصة، وهي عادة صمامات كروية مشغَّلة أو صمامات تعمل بمحرك، فيمكن توجيهه إلى أي منهما. وبعد مجمّع الاختبار يأتي العدّاد، إما عدّاد متعدد الأطوار أو خط إلى فاصل اختبار على المنصة المضيفة. وتكتمل المنصة بأجهزة إرسال للضغط والحرارة، ومفاتيح لمواضع الصمامات، ومنصات وصول على ارتفاع المشي، وكلها قريبة من مكان وصول خطوط التدفق."
   ],
   [
    "The header adds no energy; it only steers flow that the wells already push. In normal operation every well's production valve is open and its test valve shut, so all streams merge into the production header. To test a well, the operator opens that well's test valve and closes its production valve, so its fluid alone passes through the meter. The stream is left to stabilise, then measured for several hours, and the well is switched back. The cycle moves through all wells in turn, building a production history for each one without stopping the platform.",
    "لا يضيف المجمّع أي طاقة؛ إنه يوجه فقط تدفقًا تدفعه الآبار أصلًا. في التشغيل العادي يكون صمام الإنتاج لكل بئر مفتوحًا وصمام الاختبار مغلقًا، فتندمج كل التيارات في مجمّع الإنتاج. ولاختبار بئر يفتح المشغل صمام الاختبار لتلك البئر ويغلق صمام إنتاجها، فيمر مائعها وحده عبر العدّاد. يُترك التيار حتى يستقر، ثم يُقاس لعدة ساعات، وتُعاد البئر إلى الإنتاج. وتتنقل الدورة بين جميع الآبار تباعًا، فتبني سجل إنتاج لكل منها دون إيقاف المنصة."
   ],
   [
    "Each flowline from the Wellbay and wellhead deck brings one well stream into the header. The combined production stream leaves to the Pig launcher and export riser, which starts the subsea pipeline to the host. The test stream, after metering, rejoins that export route. Signals from the meter, transmitters and valve switches go to the Instrument, battery and telecom room, which passes them to the host's control room. Shutdown commands come back the same way, so the safety system can close the header's isolation valves together with the wells.",
    "يجلب كل خط تدفق من منطقة الآبار وسطح رؤوس الآبار تيار بئر واحدًا إلى المجمّع. ويغادر تيار الإنتاج المشترك إلى قاذف الكاشطات وأنبوب التصدير الصاعد، الذي يبدأ عنده خط الأنابيب البحري إلى المنصة المضيفة. أما تيار الاختبار فينضم بعد القياس إلى مسار التصدير نفسه. وتذهب إشارات العدّاد وأجهزة الإرسال ومفاتيح الصمامات إلى غرفة الأجهزة والبطاريات والاتصالات، التي تنقلها إلى غرفة تحكم المنصة المضيفة. وتعود أوامر الإيقاف بالطريق نفسه، فيستطيع نظام الأمان إغلاق صمامات عزل المجمّع مع الآبار."
   ],
   [
    "The header turns many small streams into one that the export system can handle, so the pig launcher and pipeline see a single, steady flow. Its test data serve the host and the reservoir team, who rely on per-well figures to allocate production and plan work on the wellbay. If the header is isolated, the wells behind it must be shut in, because their fluid has nowhere else to go, and the export line stops. A fault limited to the test side is less serious: production continues, but well testing pauses until it is repaired.",
    "يحوّل المجمّع تيارات صغيرة كثيرة إلى تيار واحد يستطيع نظام التصدير التعامل معه، فيرى قاذف الكاشطات وخط الأنابيب تدفقًا واحدًا منتظمًا. وتخدم بيانات الاختبار المنصة المضيفة وفريق المكامن، الذين يعتمدون على أرقام كل بئر لتوزيع الإنتاج وتخطيط الأعمال في منطقة الآبار. وإذا عُزل المجمّع يجب إغلاق الآبار التي خلفه، لأن مائعها لا يجد مكانًا آخر يذهب إليه، ويتوقف خط التصدير. أما العطل المقتصر على جانب الاختبار فأقل خطورة: يستمر الإنتاج، لكن اختبار الآبار يتوقف حتى الإصلاح."
   ],
   [
    "The header sits outdoors on the deck next to the wellbay, because the flowlines from the trees should be short and the open air disperses any leak quickly. It is Zone 1: dozens of flanges, valve stems and instrument connections on a live hydrocarbon skid make a flammable atmosphere likely in normal operation. The gas is IIA and the temperature class T3. Electrical items therefore need Zone 1 protection, such as Ex d enclosures, Ex e terminal boxes and luminaires, or Ex i loops for the instruments, all sealed against salt spray.",
    "يقع المجمّع في الهواء الطلق على السطح بجوار منطقة الآبار، لأن خطوط التدفق من الأشجار ينبغي أن تكون قصيرة، ولأن الهواء المفتوح يبدد أي تسرب بسرعة. وهو منطقة 1: فعشرات الشفاه وسيقان الصمامات ووصلات الأجهزة على منصة هيدروكربونية عاملة تجعل الجو القابل للاشتعال مرجحًا في التشغيل العادي. والغاز IIA وفئة الحرارة T3. لذلك تحتاج البنود الكهربائية إلى حماية المنطقة 1، مثل حاويات Ex d، وصناديق أطراف ومصابيح Ex e، أو دوائر Ex i للأجهزة، وكلها محكمة ضد رذاذ الملح."
   ],
   [
    "The register gives the header typically 8 Ex luminaires and 2 emergency or escape lights, mounted on the skid frame and access platforms so valves can be read and operated in the dark. Two power junction boxes distribute the lighting and actuator supplies along the skid. Four instrument junction boxes gather the transmitter and valve-position signals before a multicore cable takes them to the instrument room. About 80 metres of cable ladder carry these cables along the skid, and roughly 30 Ex cable glands seal each cable where it enters a box or fitting.",
    "يخصص السجل للمجمّع عادة 8 مصابيح Ex ومصباحي طوارئ أو هروب، مثبتة على إطار المنصة ومنصات الوصول كي تُقرأ الصمامات وتُشغَّل في الظلام. ويوزع صندوقا توصيل للقدرة تغذية الإنارة والمشغلات على طول المنصة. وتجمع 4 صناديق توصيل للأجهزة إشارات أجهزة الإرسال ومواضع الصمامات قبل أن ينقلها كابل متعدد الأسلاك إلى غرفة الأجهزة. ويحمل نحو 80 مترًا من سلالم الكابلات هذه الكابلات على طول المنصة، ونحو 30 جلبة كابلات Ex تحكم إغلاق كل كابل حيث يدخل صندوقًا أو تجهيزة."
   ]
  ],
  "ex": [
   "The header is a compact, repeatable Zone 1 package: junction boxes, luminaires and glands in marine-grade materials that are ordered again for every wellhead platform in a field.",
   "المجمّع حزمة مدمجة متكررة في المنطقة 1: صناديق توصيل ومصابيح وجلبات من مواد بحرية تُطلب من جديد لكل منصة رؤوس آبار في الحقل."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offshore-pigl",
  "fac": "offshore",
  "unit": "pigl",
  "track": "og",
  "t": [
   "The pig launcher and export riser, in depth",
   "قاذف الكاشطات وأنبوب التصدير الصاعد، بتعمق"
  ],
  "lead": [
   "Here the platform's production enters the subsea pipeline to the host, and from here pigs are sent down that line to clean and inspect it.",
   "هنا يدخل إنتاج المنصة خط الأنابيب البحري إلى المنصة المضيفة، ومن هنا تُرسل الكاشطات في هذا الخط لتنظيفه وفحصه."
  ],
  "p": [
   [
    "A wellhead platform does not process its fluid, so everything it produces must travel through a subsea pipeline to a central production platform or to shore. The pig launcher and export riser is the start of that journey. The riser is the pipe that carries the flow down the jacket to the seabed. The launcher allows pigs to be put into the line without stopping production. Pigs keep the pipeline clear of wax, water and debris, and intelligent pigs record the condition of the pipe wall, so the line can be kept in service safely for many years.",
    "لا تعالج منصة رؤوس الآبار مائعها، لذا يجب أن ينتقل كل ما تنتجه عبر خط أنابيب بحري إلى منصة إنتاج مركزية أو إلى الشاطئ. وقاذف الكاشطات وأنبوب التصدير الصاعد هما بداية هذه الرحلة. الأنبوب الصاعد هو الأنبوب الذي ينقل التدفق نزولًا على الهيكل إلى قاع البحر. ويتيح القاذف إدخال الكاشطات في الخط دون إيقاف الإنتاج. وتبقي الكاشطات الخط خاليًا من الشمع والماء والرواسب، وتسجل الكاشطات الذكية حالة جدار الأنبوب، فيبقى الخط في الخدمة بأمان لسنوات طويلة."
   ],
   [
    "The launcher is an oversized section of pipe, called a barrel, that narrows down to the pipeline diameter. One end has a quick-opening closure through which the pig is loaded. Around the barrel are the kicker valve that admits the driving flow, the main line valve, vent and drain valves, a pressure gauge and a pig signaller that confirms the pig has left. A local interlock prevents the door from opening while the barrel is under pressure. The export riser, with its shutdown valve, connects the launcher to the pipe running down the jacket.",
    "القاذف جزء من الأنبوب أكبر قطرًا يسمى البرميل، يضيق إلى قطر خط الأنابيب. لأحد طرفيه غطاء سريع الفتح تُحمَّل عبره الكاشطة. وحول البرميل صمام الدفع الذي يُدخل التدفق الدافع، وصمام الخط الرئيسي، وصمامات التنفيس والتصريف، ومقياس ضغط، ومُبلِّغ الكاشطة الذي يؤكد مغادرتها. ويمنع قفل تعشيق محلي فتح الباب ما دام البرميل تحت الضغط. ويصل أنبوب التصدير الصاعد، بصمام الإيقاف الخاص به، القاذفَ بالأنبوب النازل على الهيكل."
   ],
   [
    "A pig is a plug that fits the pipe and is pushed along by the product's own flow. To launch one, the crew isolates and depressurises the barrel, opens the closure, loads the pig and closes it again. They then pressurise the barrel slowly, open the main valve and the kicker valve and partly close the bypass, so the flow drives the pig into the line. It travels to a receiver at the host, cleaning or inspecting as it goes. Venting the barrel fully before opening is vital, because trapped pressure has caused serious injuries.",
    "الكاشطة سدادة تناسب الأنبوب ويدفعها تدفق المنتج نفسه. لإطلاق واحدة يعزل الطاقم البرميل ويزيل ضغطه، ويفتح الغطاء، ويُحمّل الكاشطة، ثم يغلقه من جديد. بعدها يرفعون ضغط البرميل ببطء، ويفتحون الصمام الرئيسي وصمام الدفع ويغلقون التحويلة جزئيًا، فيدفع التدفق الكاشطة إلى الخط. وتنتقل إلى مستقبِل في المنصة المضيفة، تنظف أو تفحص في طريقها. ومن الضروري تنفيس البرميل بالكامل قبل فتحه، لأن الضغط المحبوس تسبب في إصابات خطيرة."
   ],
   [
    "The combined production stream arrives from the Production and test header and passes through the launcher area into the export riser, then leaves the platform by subsea pipeline for the offshore central production platform. Pigs and their handling gear are lifted to the launcher by the Pedestal crane and laydown. Pressure, valve position and pig-passage signals go to the Instrument, battery and telecom room. The riser shutdown valve is tied to the same safety logic that closes the trees, and its hydraulic supply comes from the Wellhead control panel (hydraulics).",
    "يصل تيار الإنتاج المشترك من مجمّع الإنتاج والاختبار ويمر عبر منطقة القاذف إلى أنبوب التصدير الصاعد، ثم يغادر المنصة عبر خط أنابيب بحري إلى منصة الإنتاج المركزية البحرية. وتُرفع الكاشطات ومعدات مناولتها إلى القاذف بواسطة الرافعة القاعدية ومنطقة التنزيل. وتذهب إشارات الضغط ومواضع الصمامات ومرور الكاشطة إلى غرفة الأجهزة والبطاريات والاتصالات. ويرتبط صمام إيقاف الأنبوب الصاعد بمنطق الأمان نفسه الذي يغلق الأشجار، وتأتي تغذيته الهيدروليكية من لوحة التحكم في رؤوس الآبار (الهيدروليكية)."
   ],
   [
    "The launcher and riser are the platform's only exit, so every other production unit depends on them. A clean pipeline lets the wells flow at lower back-pressure, which helps the wellbay deliver more. Inspection pigs warn of corrosion before a leak occurs, protecting both the platform and the host. If the riser valve closes or the line is blocked, the header can no longer pass fluid, the wells must be shut in, and the central production platform loses this supply. A launcher fault alone is milder: production continues, but pigging is postponed.",
    "القاذف والأنبوب الصاعد هما المخرج الوحيد للمنصة، لذا تعتمد عليهما كل وحدة إنتاج أخرى. فالخط النظيف يسمح للآبار بالتدفق عند ضغط معاكس أقل، ما يساعد منطقة الآبار على تسليم المزيد. وتنذر كاشطات الفحص بالتآكل قبل حدوث التسرب، فتحمي المنصة والمنصة المضيفة معًا. وإذا أُغلق صمام الأنبوب الصاعد أو انسد الخط، لا يعود المجمّع قادرًا على تمرير المائع، ويجب إغلاق الآبار، وتفقد منصة الإنتاج المركزية هذا الإمداد. أما عطل القاذف وحده فأخف: يستمر الإنتاج، لكن التكشيط يؤجَّل."
   ],
   [
    "The launcher is outdoors at the deck edge above the riser, with clear space at the closure end to load long pigs and a lifting path from the crane. Opening the barrel releases gas every time a pig is loaded, and vents and drains are part of normal work, so the area is Zone 1. With IIA gas and a T3 limit, its lighting and junction boxes must be Zone 1 types, typically Ex d or Ex e, and any pig signaller or pressure transmitter is usually Ex i or Ex d, with all enclosures resistant to salt spray.",
    "يقع القاذف في الهواء الطلق عند حافة السطح فوق الأنبوب الصاعد، مع مساحة خالية عند طرف الغطاء لتحميل الكاشطات الطويلة ومسار رفع من الرافعة. وفتح البرميل يطلق غازًا في كل مرة تُحمَّل فيها كاشطة، كما أن التنفيس والتصريف جزء من العمل العادي، لذا فالمنطقة منطقة 1. ومع غاز IIA وحد T3 يجب أن تكون الإنارة وصناديق التوصيل من أنواع المنطقة 1، وعادة Ex d أو Ex e، وأي مُبلِّغ كاشطة أو جهاز إرسال ضغط يكون عادة Ex i أو Ex d، مع حاويات كلها مقاومة لرذاذ الملح."
   ],
   [
    "The register gives this small unit typically 4 Ex luminaires and 1 emergency or escape light, aimed at the closure end and the valves so pigging can be done safely at night. One power junction box feeds the lights and the socket. One Ex socket outlet supplies portable tools or a hand lamp during pig handling. Two instrument junction boxes collect the pressure, valve-position and pig-signaller signals. About 30 metres of cable ladder bring the cables from the main tray, and around 12 Ex cable glands seal the entries.",
    "يخصص السجل لهذه الوحدة الصغيرة عادة 4 مصابيح Ex ومصباح طوارئ أو هروب واحدًا، موجهة إلى طرف الغطاء والصمامات كي يُجرى التكشيط بأمان ليلًا. ويغذي صندوق توصيل قدرة واحد المصابيح والمقبس. ويزود مقبس Ex واحد الأدوات المحمولة أو مصباحًا يدويًا أثناء مناولة الكاشطات. ويجمع صندوقا توصيل للأجهزة إشارات الضغط ومواضع الصمامات ومُبلِّغ الكاشطة. ويجلب نحو 30 مترًا من سلالم الكابلات الكابلات من الحامل الرئيسي، ونحو 12 جلبة كابلات Ex تحكم إغلاق المداخل."
   ]
  ],
  "ex": [
   "The pig launcher is a small but certain Zone 1 order on every wellhead platform: a few luminaires, a socket, junction boxes and glands, all IIA T3 and marine-proof.",
   "قاذف الكاشطات طلب صغير لكنه مؤكد في المنطقة 1 على كل منصة رؤوس آبار: بضعة مصابيح ومقبس وصناديق توصيل وجلبات، كلها IIA T3 ومقاومة للبيئة البحرية."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offshore-whcp",
  "fac": "offshore",
  "unit": "whcp",
  "track": "og",
  "t": [
   "The wellhead control panel, in depth",
   "لوحة التحكم في رؤوس الآبار، بتعمق"
  ],
  "lead": [
   "The wellhead control panel supplies the hydraulic pressure that holds every well's safety valves open, so that losing that pressure shuts the wells in.",
   "توفر لوحة التحكم في رؤوس الآبار الضغط الهيدروليكي الذي يبقي صمامات الأمان في كل بئر مفتوحة، بحيث يؤدي فقدان هذا الضغط إلى إغلاق الآبار."
  ],
  "p": [
   [
    "Offshore wells are fitted with safety valves that close automatically if anything goes wrong, and the wellhead control panel is what keeps them open the rest of the time. It is the platform's link between the safety system and the valves in the trees and down the wells. Because the valves are fail-safe, the panel's job is really to hold pressure: as long as it supplies hydraulic fluid the wells can flow, and the moment pressure is released, by command or by a fault, the wells close. On an unmanned platform this is the main line of defence.",
    "تُجهَّز الآبار البحرية بصمامات أمان تُغلق تلقائيًا إذا حدث أي خلل، ولوحة التحكم في رؤوس الآبار هي ما يبقيها مفتوحة بقية الوقت. إنها حلقة الوصل في المنصة بين نظام الأمان والصمامات في الأشجار وفي أعماق الآبار. ولأن الصمامات آمنة عند العطل، فمهمة اللوحة في الحقيقة هي الحفاظ على الضغط: ما دامت تزود السائل الهيدروليكي تستطيع الآبار التدفق، ولحظة تحرير الضغط، بأمر أو بعطل، تُغلق الآبار. وعلى منصة بلا طاقم هذا هو خط الدفاع الرئيسي."
   ],
   [
    "The panel is a packaged skid. It contains a hydraulic reservoir, electric motor-driven pumps with a standby, accumulators that store pressurised fluid, filters, and pressure regulators. There are usually two pressure levels: a lower one for the surface valves on the tree and a much higher one for the subsurface safety valve down the tubing. For each well, a control module with solenoid valves and gauges sends fluid out through small-bore hydraulic tubing. A local panel face carries push buttons, lamps and gauges so a visiting crew can open wells and check status.",
    "اللوحة منصة مجمّعة. تضم خزانًا هيدروليكيًا، ومضخات تديرها محركات كهربائية مع مضخة احتياطية، ومراكم تخزن السائل المضغوط، ومرشحات، ومنظمات ضغط. وتوجد عادة درجتا ضغط: منخفضة للصمامات السطحية على الشجرة، وأعلى بكثير لصمام الأمان تحت السطحي في أنبوب الإنتاج. ولكل بئر وحدة تحكم بصمامات ملفية ومقاييس ترسل السائل عبر أنابيب هيدروليكية رفيعة. وتحمل واجهة اللوحة المحلية أزرار ضغط ومصابيح ومقاييس كي يتمكن الطاقم الزائر من فتح الآبار والتحقق من حالتها."
   ],
   [
    "The pumps fill the accumulators to working pressure and then stop, restarting only when pressure drops, so the motors run in short bursts. Through each well's solenoid valve, pressure is applied to the actuators of the subsurface safety valve, the upper master valve and the wing valve, holding them open against their springs. When the safety system calls for a shut-in, or detects fire or gas, the solenoid de-energises and bleeds the line; springs then close the valves, the wing first and the downhole valve last. The same happens if power or the panel itself fails.",
    "تملأ المضخات المراكم حتى ضغط العمل ثم تتوقف، ولا تعاود التشغيل إلا عند انخفاض الضغط، فتعمل المحركات على دفعات قصيرة. وعبر الصمام الملفي لكل بئر يُطبَّق الضغط على مشغلات صمام الأمان تحت السطحي والصمام الرئيسي العلوي والصمام الجانبي، فيبقيها مفتوحة ضد نوابضها. وعندما يطلب نظام الأمان إغلاقًا، أو يكتشف حريقًا أو غازًا، يُفصل التيار عن الصمام الملفي فيُفرَّغ الخط؛ ثم تغلق النوابض الصمامات، الجانبي أولًا وصمام القاع أخيرًا. ويحدث الشيء نفسه إذا تعطلت الكهرباء أو اللوحة نفسها."
   ],
   [
    "Electrical power for the pump motors and the panel logic comes from the distribution board in the Instrument, battery and telecom room, with the batteries keeping control alive if supply is lost. Shutdown and status signals pass between the panel and that same room, which links them to the host. Out of the panel, hydraulic tubing runs to every tree on the Wellbay and wellhead deck and to the riser shutdown valve at the Pig launcher and export riser. Hydraulic fluid returns to the reservoir when lines are bled, and fluid top-ups arrive by the Pedestal crane and laydown.",
    "تأتي الكهرباء لمحركات المضخات ومنطق اللوحة من لوحة التوزيع في غرفة الأجهزة والبطاريات والاتصالات، مع بطاريات تبقي التحكم عاملًا إذا انقطعت التغذية. وتنتقل إشارات الإيقاف والحالة بين اللوحة والغرفة نفسها، التي تربطها بالمنصة المضيفة. ومن اللوحة تمتد الأنابيب الهيدروليكية إلى كل شجرة في منطقة الآبار وسطح رؤوس الآبار، وإلى صمام إيقاف الأنبوب الصاعد عند قاذف الكاشطات وأنبوب التصدير الصاعد. ويعود السائل الهيدروليكي إلى الخزان عند تفريغ الخطوط، وتصل كميات التعبئة عبر الرافعة القاعدية ومنطقة التنزيل."
   ],
   [
    "Without the panel no well can be opened, so the wellbay, header and export riser all depend on it to produce at all. It also protects them: in an emergency it is the panel that turns a shutdown command into closed valves, cutting off the fuel for any fire. If the panel stops, for example through a pump failure, the accumulators hold pressure for a while; once it decays, the valves close and the whole platform stops producing. This is the intended safe outcome, but it costs production until the panel is restored.",
    "بدون اللوحة لا يمكن فتح أي بئر، لذا تعتمد عليها منطقة الآبار والمجمّع وأنبوب التصدير كي تنتج أصلًا. وهي تحميها أيضًا: ففي الطوارئ اللوحة هي التي تحوّل أمر الإيقاف إلى صمامات مغلقة، فتقطع الوقود عن أي حريق. وإذا توقفت اللوحة، مثلًا بسبب عطل مضخة، تحتفظ المراكم بالضغط لبعض الوقت؛ وما إن يتلاشى حتى تُغلق الصمامات وتتوقف المنصة كلها عن الإنتاج. هذه هي النتيجة الآمنة المقصودة، لكنها تكلف إنتاجًا حتى تُعاد اللوحة إلى العمل."
   ],
   [
    "The panel stands outdoors on the deck, close enough to the trees to keep tubing runs short but at the edge of the wellbay, outside the closest hazardous radius, with an access walkway on its operating side. That position puts it in Zone 2, where gas appears only in abnormal conditions and briefly. With IIA and T3, its motors, solenoids and lighting may be non-sparking Ex ec or Ex nA types, although many specifications still ask for Ex d or Ex e. Ex ec and Ex nA designs avoid sparks and hot spots in normal running, which is enough for Zone 2.",
    "تقف اللوحة في الهواء الطلق على السطح، قريبة بما يكفي من الأشجار لتقصير مسارات الأنابيب لكن عند حافة منطقة الآبار، خارج أقرب نطاق خطر، مع ممر وصول على جانب التشغيل. هذا الموقع يضعها في المنطقة 2، حيث لا يظهر الغاز إلا في الظروف غير العادية ولفترة قصيرة. ومع IIA وT3 يمكن أن تكون محركاتها وصماماتها الملفية وإنارتها من أنواع Ex ec أو Ex nA غير المولّدة للشرر، وإن كانت مواصفات كثيرة ما زالت تطلب Ex d أو Ex e. وتتجنب تصاميم Ex ec وEx nA الشرر والنقاط الساخنة في التشغيل العادي، وهذا يكفي للمنطقة 2."
   ],
   [
    "The register gives the panel typically 2 local control stations, one beside each hydraulic pump motor so it can be started, stopped and locked off for maintenance. Two power junction boxes take the incoming supply and split it to the motors, heaters and panel. Two instrument junction boxes collect the pressure switches, transmitters and solenoid circuits that talk to the safety system. Four Ex luminaires and 1 emergency or escape light illuminate the panel face and walkway. About 40 metres of cable ladder and some 20 Ex cable glands complete the installation.",
    "يخصص السجل للوحة عادة محطتي تحكم محليتين، واحدة بجوار كل محرك مضخة هيدروليكية كي يُشغَّل ويُوقف ويُقفل للصيانة. ويستقبل صندوقا توصيل للقدرة التغذية الواردة ويوزعانها على المحركات والسخانات واللوحة. ويجمع صندوقا توصيل للأجهزة مفاتيح الضغط وأجهزة الإرسال ودوائر الصمامات الملفية التي تتواصل مع نظام الأمان. وتضيء 4 مصابيح Ex ومصباح طوارئ أو هروب واحد واجهة اللوحة والممر. ويكمل التركيبَ نحو 40 مترًا من سلالم الكابلات ونحو 20 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "The panel's safety role means its Ex solenoids, stations and junction boxes must be reliable and certified for the zone; suppliers also meet it inside vendor skids, so packagers are customers too.",
   "دور اللوحة في الأمان يعني أن صماماتها الملفية ومحطاتها وصناديق توصيلها من نوع Ex يجب أن تكون موثوقة ومعتمدة للمنطقة؛ ويلتقي بها المورد أيضًا داخل منصات المصنعين، فمجمّعو الحزم عملاء كذلك."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offshore-crane",
  "fac": "offshore",
  "unit": "crane",
  "track": "og",
  "t": [
   "The pedestal crane and laydown, in depth",
   "الرافعة القاعدية ومنطقة التنزيل، بتعمق"
  ],
  "lead": [
   "The small pedestal crane lifts tools, spares and supplies from visiting boats onto the laydown area, keeping an unmanned platform maintainable.",
   "ترفع الرافعة القاعدية الصغيرة الأدوات وقطع الغيار والإمدادات من القوارب الزائرة إلى منطقة التنزيل، فتبقى المنصة غير المأهولة قابلة للصيانة."
  ],
  "p": [
   [
    "Everything a maintenance crew needs on a wellhead platform, from pigs and valve parts to gas bottles and hydraulic fluid, has to come by sea. The pedestal crane is the platform's only way to lift such loads from a supply boat to the deck, and the laydown area is the marked space where they are set down, stored and prepared. Without the crane, heavy items could not be brought aboard and visits would be limited to what people can carry up the boat-landing stairs, which would make most repairs impossible.",
    "كل ما يحتاجه طاقم الصيانة على منصة رؤوس الآبار، من الكاشطات وقطع الصمامات إلى أسطوانات الغاز والسائل الهيدروليكي، يجب أن يأتي بحرًا. والرافعة القاعدية هي الوسيلة الوحيدة في المنصة لرفع هذه الأحمال من قارب الإمداد إلى السطح، ومنطقة التنزيل هي المساحة المحددة حيث توضع وتُخزَّن وتُجهَّز. وبدون الرافعة لا يمكن إحضار البنود الثقيلة، وتقتصر الزيارات على ما يستطيع الأفراد حمله صعودًا على درج رصيف القوارب، ما يجعل معظم الإصلاحات مستحيلة."
   ],
   [
    "The crane is mounted on a tubular pedestal welded to the deck structure. On top sits a slewing ring that lets it rotate, a boom that can be raised and lowered, a hoist winch with wire rope and hook, and a small operator's cab or a control station. Small platform cranes are commonly driven by an electric motor turning a hydraulic power pack, which in turn drives the slew, luff and hoist motors. The laydown area beside it is a reinforced, marked deck section with barriers, tie-down points and floodlighting.",
    "تُركَّب الرافعة على قاعدة أنبوبية ملحومة بهيكل السطح. وفي أعلاها حلقة دوران تسمح لها بالالتفاف، وذراع يمكن رفعه وخفضه، وونش رفع بحبل سلكي وخطاف، وكابينة مشغل صغيرة أو محطة تحكم. وتُدار رافعات المنصات الصغيرة عادة بمحرك كهربائي يدير وحدة قدرة هيدروليكية، تدير بدورها محركات الدوران وتغيير زاوية الذراع والرفع. ومنطقة التنزيل بجوارها جزء مقوّى ومحدد من السطح مزود بحواجز ونقاط تثبيت وإنارة كاشفة."
   ],
   [
    "When a supply boat holds station below, the operator starts the crane's power pack from the control station and checks wind and sea conditions. The boom is slewed out over the boat and lowered, the deck crew on the boat attach the load, and the hoist lifts it clear of the moving vessel quickly to avoid it being struck again by a rising wave. The load is slewed back and landed in the laydown area. Limit switches and load indicators stop motions that would overload the crane, and the boom is parked in its rest when not in use.",
    "عندما يثبت قارب الإمداد موقعه في الأسفل، يشغل المشغل وحدة قدرة الرافعة من محطة التحكم ويتحقق من حالة الرياح والبحر. يُدار الذراع فوق القارب ويُخفض، ويربط طاقم القارب الحمل، ويرفعه الونش بسرعة بعيدًا عن السفينة المتحركة كي لا تصطدم به موجة صاعدة مرة أخرى. ثم يُدار الحمل عائدًا ويُنزل في منطقة التنزيل. وتوقف مفاتيح الحدود ومؤشرات الحمل الحركات التي قد تحمّل الرافعة فوق طاقتها، ويُركن الذراع في مسنده عند عدم الاستخدام."
   ],
   [
    "The crane handles no process fluid; what flows through it are loads and power. Electrical supply comes from the distribution board in the Instrument, battery and telecom room. Loads move outward to the units that need them: pigs to the Pig launcher and export riser, spares and tools to the Wellbay and wellhead deck and the Production and test header, and fluid drums to the Wellhead control panel (hydraulics). Used parts and waste travel back the other way, from the laydown to the boat. Crew themselves arrive separately by the Boat landing, helideck and navigation aids.",
    "لا تتعامل الرافعة مع أي مائع عملية؛ ما يمر عبرها هو الأحمال والكهرباء. تأتي التغذية الكهربائية من لوحة التوزيع في غرفة الأجهزة والبطاريات والاتصالات. وتنتقل الأحمال إلى الوحدات التي تحتاجها: الكاشطات إلى قاذف الكاشطات وأنبوب التصدير الصاعد، وقطع الغيار والأدوات إلى منطقة الآبار وسطح رؤوس الآبار ومجمّع الإنتاج والاختبار، وبراميل السوائل إلى لوحة التحكم في رؤوس الآبار (الهيدروليكية). وتعود القطع المستعملة والنفايات في الاتجاه المعاكس من منطقة التنزيل إلى القارب. أما الأفراد فيصلون بشكل منفصل عبر رصيف القوارب ومهبط المروحيات ومساعدات الملاحة."
   ],
   [
    "The crane is what makes the other units maintainable. Pigging campaigns, valve replacements, panel servicing and instrument repairs all start with a lift. If the crane is out of service, production continues because no process depends on it directly, but planned work stalls and a breakdown on another unit takes much longer to fix, since heavy parts cannot be brought up. During a well workover, the rig usually brings its own cranes, but the platform crane still handles routine supplies.",
    "الرافعة هي ما يجعل الوحدات الأخرى قابلة للصيانة. فحملات التكشيط واستبدال الصمامات وصيانة اللوحات وإصلاح الأجهزة تبدأ كلها برفعة. وإذا خرجت الرافعة من الخدمة يستمر الإنتاج لأن أي عملية لا تعتمد عليها مباشرة، لكن الأعمال المخططة تتعطل، ويستغرق إصلاح عطل في وحدة أخرى وقتًا أطول بكثير، إذ لا يمكن إحضار القطع الثقيلة. وأثناء صيانة بئر تجلب منصة الحفر عادة رافعاتها الخاصة، لكن رافعة المنصة تظل تتولى الإمدادات الاعتيادية."
   ],
   [
    "The crane stands outdoors on the side of the platform that boats approach, with a clear radius over the sea and over the laydown, and away from the wellbay so loads are not swung above live trees. Being further from leak sources, its area is Zone 2. The cab or control station, motor and floodlights therefore need at least Zone 2 protection for IIA T3: non-sparking Ex ec equipment is sufficient, while Ex d or Ex e items are also acceptable. Marine exposure is severe here, so enclosures need high ingress protection and corrosion-resistant materials.",
    "تقف الرافعة في الهواء الطلق على جانب المنصة الذي تقترب منه القوارب، مع نطاق خالٍ فوق البحر وفوق منطقة التنزيل، وبعيدًا عن منطقة الآبار كي لا تُؤرجح الأحمال فوق أشجار عاملة. ولأنها أبعد عن مصادر التسرب، فمنطقتها منطقة 2. لذلك تحتاج الكابينة أو محطة التحكم والمحرك والكشافات إلى حماية المنطقة 2 على الأقل لـ IIA T3: تكفي معدات Ex ec غير المولّدة للشرر، كما تُقبل بنود Ex d أو Ex e. والتعرض البحري هنا شديد، لذا تحتاج الحاويات إلى درجة حماية عالية من الدخول ومواد مقاومة للتآكل."
   ],
   [
    "The register gives the crane typically 1 multi-function control station, used to start the power pack and operate or stop the crane, with an emergency stop on its face. Two power junction boxes bring the motor and lighting supplies to the pedestal. Four Ex floodlights on the boom or pedestal light the laydown and the sea below for night lifting, while 2 Ex luminaires light the pedestal access ladder and platform. About 30 metres of cable ladder run from the main tray to the pedestal, and around 12 Ex cable glands seal the cable entries.",
    "يخصص السجل للرافعة عادة محطة تحكم واحدة متعددة الوظائف، تُستعمل لتشغيل وحدة القدرة وتشغيل الرافعة أو إيقافها، وعلى واجهتها زر إيقاف طارئ. ويجلب صندوقا توصيل للقدرة تغذية المحرك والإنارة إلى القاعدة. وتضيء 4 كشافات Ex على الذراع أو القاعدة منطقة التنزيل والبحر تحتها للرفع الليلي، بينما يضيء مصباحا Ex سلم الوصول إلى القاعدة ومنصتها. ويمتد نحو 30 مترًا من سلالم الكابلات من الحامل الرئيسي إلى القاعدة، ونحو 12 جلبة كابلات Ex تحكم إغلاق مداخل الكابلات."
   ]
  ],
  "ex": [
   "Crane packages bring floodlights, control stations and junction boxes for Zone 2 marine duty; reaching crane makers as well as the operator widens the supplier's market.",
   "تجلب حزم الرافعات كشافات ومحطات تحكم وصناديق توصيل لخدمة بحرية في المنطقة 2؛ والوصول إلى مصنعي الرافعات إضافة إلى المشغل يوسع سوق المورد."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offshore-ier",
  "fac": "offshore",
  "unit": "ier",
  "track": "og",
  "t": [
   "The instrument, battery and telecom room, in depth",
   "غرفة الأجهزة والبطاريات والاتصالات، بتعمق"
  ],
  "lead": [
   "This small safe-area room is the platform's brain and power heart: it holds the RTU, the battery-backed supply, the distribution board and the link to the host.",
   "هذه الغرفة الصغيرة في منطقة آمنة هي عقل المنصة وقلبها الكهربائي: فيها وحدة المحطة الطرفية البعيدة، والتغذية المدعومة بالبطاريات، ولوحة التوزيع، ووصلة الاتصال بالمنصة المضيفة."
  ],
  "p": [
   [
    "Because a wellhead platform usually has nobody on board, it must be watched and controlled from somewhere else. The instrument, battery and telecom room makes that possible. It gathers every field signal, sends it to the host's control room, receives commands back, and keeps the safety functions powered even when the main supply fails. It also distributes the low-voltage power that feeds lights, sockets and the hydraulic panel. In short, it is where the unattended platform keeps its intelligence, its memory and its emergency energy.",
    "لأن منصة رؤوس الآبار لا يكون عليها أحد عادة، يجب مراقبتها والتحكم فيها من مكان آخر. وغرفة الأجهزة والبطاريات والاتصالات تجعل ذلك ممكنًا. فهي تجمع كل إشارة ميدانية، وترسلها إلى غرفة تحكم المنصة المضيفة، وتستقبل الأوامر عائدة، وتبقي وظائف الأمان مغذاة حتى عند انقطاع التغذية الرئيسية. كما توزع الكهرباء منخفضة الجهد التي تغذي المصابيح والمقابس واللوحة الهيدروليكية. وباختصار، هي المكان الذي تحتفظ فيه المنصة غير المراقبة بذكائها وذاكرتها وطاقتها الطارئة."
   ],
   [
    "Inside are a remote terminal unit (RTU) or small controller with its input and output cards, marshalling terminals for the field cables, and the safety logic for shutdown. A battery bank with its charger forms an uninterruptible power supply. A distribution board with breakers feeds the platform's lighting, socket and motor circuits. Telecom equipment, such as a fibre-optic terminal from the subsea cable or a radio link, connects to the host. Small HVAC units keep the equipment cool and dry, and the room is lit by ordinary and emergency fittings.",
    "في داخلها وحدة محطة طرفية بعيدة (RTU) أو وحدة تحكم صغيرة مع بطاقات المداخل والمخارج، وأطراف تجميع لكابلات الميدان، ومنطق الأمان للإيقاف. ويشكل بنك بطاريات مع شاحنه مصدر تغذية غير منقطعة. وتغذي لوحة توزيع بقواطعها دوائر الإنارة والمقابس والمحركات في المنصة. وتتصل معدات الاتصالات، مثل طرف ألياف ضوئية من الكابل البحري أو وصلة لاسلكية، بالمنصة المضيفة. وتبقي وحدات تكييف صغيرة المعدات باردة وجافة، وتُضاء الغرفة بتجهيزات عادية وطارئة."
   ],
   [
    "Power enters from the host's subsea cable, or from solar panels on small platforms, and passes through the charger, which keeps the batteries full while feeding the loads. If the input fails, the batteries carry the essential loads with no break, so the RTU, safety logic and telecom link stay alive and the wells can still be shut in safely. Field signals arrive on multicore cables, are sorted in the marshalling, read by the RTU and sent over fibre or radio. Commands from the host travel the reverse path to valves and motors.",
    "تدخل الكهرباء من الكابل البحري للمنصة المضيفة، أو من ألواح شمسية على المنصات الصغيرة، وتمر عبر الشاحن الذي يبقي البطاريات ممتلئة بينما يغذي الأحمال. وإذا انقطع المدخل تحمل البطاريات الأحمال الأساسية دون انقطاع، فتبقى وحدة RTU ومنطق الأمان ووصلة الاتصال عاملة، ويمكن إغلاق الآبار بأمان. وتصل الإشارات الميدانية على كابلات متعددة الأسلاك، فتُرتَّب في أطراف التجميع، وتقرؤها وحدة RTU، وتُرسل عبر الألياف أو اللاسلكي. وتسلك أوامر المنصة المضيفة الطريق العكسي إلى الصمامات والمحركات."
   ],
   [
    "The room receives power from outside the platform and signals from every unit: instrument cables from the Wellbay and wellhead deck, the Production and test header and the Pig launcher and export riser, and status and shutdown lines from the Wellhead control panel (hydraulics). It sends power out to the panel's pump motors, to the Pedestal crane and laydown, and to the lights at the Boat landing, helideck and navigation aids. Its data leave for the central production platform, which is where operators actually watch this platform.",
    "تستقبل الغرفة الكهرباء من خارج المنصة والإشارات من كل وحدة: كابلات الأجهزة من منطقة الآبار وسطح رؤوس الآبار ومجمّع الإنتاج والاختبار وقاذف الكاشطات وأنبوب التصدير الصاعد، وخطوط الحالة والإيقاف من لوحة التحكم في رؤوس الآبار (الهيدروليكية). وترسل الكهرباء إلى محركات مضخات اللوحة، وإلى الرافعة القاعدية ومنطقة التنزيل، وإلى المصابيح عند رصيف القوارب ومهبط المروحيات ومساعدات الملاحة. وتغادر بياناتها إلى منصة الإنتاج المركزية، حيث يراقب المشغلون هذه المنصة فعليًا."
   ],
   [
    "Every other unit is blind and unpowered without this room. The wellbay, header and launcher report through it; the hydraulic panel takes its supply and shutdown commands from it; the crane and navigation lights draw their power from it. If the room loses its link, the host can no longer see the platform and will normally shut it in. If it loses both main power and batteries, the safety valves close by design, so the platform stops safely but completely, and navigation aids may go dark, which is why battery autonomy matters.",
    "كل وحدة أخرى عمياء وبلا كهرباء بدون هذه الغرفة. فمنطقة الآبار والمجمّع والقاذف ترسل تقاريرها عبرها؛ واللوحة الهيدروليكية تأخذ منها تغذيتها وأوامر الإيقاف؛ والرافعة ومصابيح الملاحة تستمد منها كهرباءها. وإذا فقدت الغرفة وصلتها لا تعود المنصة المضيفة قادرة على رؤية المنصة، فتغلقها عادة. وإذا فقدت الكهرباء الرئيسية والبطاريات معًا تُغلق صمامات الأمان بحكم التصميم، فتتوقف المنصة بأمان لكن كليًا، وقد تنطفئ مساعدات الملاحة، ولهذا تهم مدة استقلالية البطاريات."
   ],
   [
    "The room is an enclosed steel module placed at the safest corner of the deck, upwind of the wellbay where possible and beyond the hazardous radii, so it is a safe, non-hazardous area. Inside, ordinary industrial equipment can be used because gas is not expected to reach it. The door and any HVAC air intake, however, face a platform that is largely classified, so gas detection at the intake and items mounted on the outside walls must suit the zone outside. If a room cannot be kept clear of zones by position, it can be pressurised, the Ex p principle applied to a whole room.",
    "الغرفة وحدة فولاذية مغلقة توضع في أكثر زوايا السطح أمانًا، في اتجاه الريح بعيدًا عن منطقة الآبار حيث أمكن وخارج النطاقات الخطرة، لذا فهي منطقة آمنة غير خطرة. وفي الداخل يمكن استخدام معدات صناعية عادية لأن الغاز لا يُتوقع أن يصل إليها. لكن الباب وأي مأخذ هواء للتكييف يواجهان منصة مصنفة في معظمها، لذا يجب أن يناسب كشف الغاز عند المأخذ والبنود المثبتة على الجدران الخارجية المنطقةَ في الخارج. وإذا تعذر إبقاء الغرفة خارج المناطق بموقعها، يمكن ضغطها، أي تطبيق مبدأ Ex p على غرفة كاملة."
   ],
   [
    "The register gives the room typically 1 UPS and battery system, the heart of the platform's emergency supply. It lists 6 luminaires and 2 emergency or escape lights for the room and its doorway, and 2 socket outlets for test equipment and laptops; the register names them as Ex items, which suits fittings at the door or outer wall even though the interior is safe. About 60 metres of cable tray bring the field cables in through the wall transits and run them to the marshalling. Most of the room's other equipment is non-Ex industrial gear.",
    "يخصص السجل للغرفة عادة نظام UPS وبطاريات واحدًا، وهو قلب التغذية الطارئة للمنصة. ويذكر 6 مصابيح ومصباحي طوارئ أو هروب للغرفة ومدخلها، ومقبسين لمعدات الاختبار والحواسيب المحمولة؛ ويسميها السجل بنود Ex، وهو ما يناسب التجهيزات عند الباب أو الجدار الخارجي وإن كان الداخل آمنًا. ويجلب نحو 60 مترًا من حوامل الكابلات كابلات الميدان عبر منافذ الجدار ويمدها إلى أطراف التجميع. ومعظم المعدات الأخرى في الغرفة معدات صناعية ليست من نوع Ex."
   ]
  ],
  "ex": [
   "Here the supplier's opportunity is mainly at the boundary: Ex fittings and gas detection at doors and intakes, plus the UPS and distribution that feed the Ex field equipment.",
   "فرصة المورد هنا تقع أساسًا عند الحدود: تجهيزات Ex وكشف الغاز عند الأبواب والمآخذ، إضافة إلى نظام UPS والتوزيع اللذين يغذيان معدات Ex في الميدان."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offshore-landing",
  "fac": "offshore",
  "unit": "landing",
  "track": "og",
  "t": [
   "The boat landing, helideck and navigation aids, in depth",
   "رصيف القوارب ومهبط المروحيات ومساعدات الملاحة، بتعمق"
  ],
  "lead": [
   "These are the platform's front door and its warning lights: the way visiting crews arrive and leave, and the lights and fog horn that keep ships from colliding with the jacket.",
   "هذه هي البوابة الأمامية للمنصة وأضواؤها التحذيرية: طريق وصول الطواقم الزائرة ومغادرتها، والأضواء وبوق الضباب التي تمنع السفن من الاصطدام بالهيكل."
  ],
  "p": [
   [
    "A normally unmanned platform still needs people from time to time, and it needs a safe way to receive them. The boat landing at sea level and, on many platforms, a small helideck give crews a route aboard by crew boat or helicopter. Just as important, a steel jacket standing in open water is an obstacle to shipping, so navigation lights and a fog horn mark it day and night in all visibility. This unit therefore serves both the people who work on the platform and the vessels that pass near it.",
    "المنصة التي لا يقيم عليها طاقم عادة تحتاج إلى أفراد من حين لآخر، وتحتاج إلى طريقة آمنة لاستقبالهم. يوفر رصيف القوارب عند مستوى البحر، وعلى منصات كثيرة مهبط مروحيات صغير، طريقًا للطواقم للصعود بقارب الطاقم أو بالمروحية. والأهم بالقدر نفسه أن الهيكل الفولاذي القائم في المياه المفتوحة عائق أمام الملاحة، لذا تحدده أضواء الملاحة وبوق الضباب ليلًا ونهارًا وفي كل ظروف الرؤية. فهذه الوحدة تخدم العاملين على المنصة والسفن المارة قربها معًا."
   ],
   [
    "The boat landing is a steel platform near the waterline with fenders, a ladder or stair tower up the jacket, and handrails. Where a helideck is fitted, it is a flat landing surface at the top of the structure, marked so pilots can see it from the air, with a perimeter safety net, perimeter and floodlights and a wind sock. The navigation aids are lanterns at the corners of the platform, a fog horn controlled by a visibility sensor, and sometimes a radar reflector. Escape lighting lines the stairs that join these areas to the main deck.",
    "رصيف القوارب منصة فولاذية قرب خط الماء مزودة بمصدات، وسلم أو برج درج يصعد على الهيكل، ودرابزين. وحيث يوجد مهبط مروحيات فهو سطح هبوط مستوٍ في أعلى البنية، معلَّم كي يراه الطيارون من الجو، مع شبكة أمان محيطية، وأضواء محيطية وكاشفة، وكُمّ رياح. أما مساعدات الملاحة فهي فوانيس عند أركان المنصة، وبوق ضباب يتحكم فيه حساس رؤية، وأحيانًا عاكس رادار. وتصطف إنارة الهروب على السلالم التي تصل هذه المناطق بالسطح الرئيسي."
   ],
   [
    "A crew boat approaches the landing and holds against the fenders while people step across, or a helicopter lands on the marked deck after the pilot has confirmed the deck lights and wind sock. The crew climb to the main deck by the lit stairway and begin their work. Meanwhile the navigation lanterns flash in a set pattern every night, switched automatically by a light sensor, and the fog horn sounds when the visibility sensor detects fog. These systems run continuously from the platform's battery-backed supply, whether anyone is aboard or not.",
    "يقترب قارب الطاقم من الرصيف ويثبت على المصدات بينما يعبر الأفراد، أو تهبط مروحية على السطح المعلَّم بعد أن يتأكد الطيار من أضواء السطح وكُمّ الرياح. ويصعد الطاقم إلى السطح الرئيسي عبر الدرج المضاء ويبدأ عمله. وفي الوقت نفسه تومض فوانيس الملاحة بنمط محدد كل ليلة، وتُشغَّل تلقائيًا بحساس ضوء، ويصدر بوق الضباب صوته عندما يكتشف حساس الرؤية الضباب. وتعمل هذه الأنظمة باستمرار من تغذية المنصة المدعومة بالبطاريات، سواء كان على المنصة أحد أم لا."
   ],
   [
    "No product passes through this unit; its flows are people and power. Crews arrive here and spread to the Wellbay and wellhead deck, the Production and test header, the Wellhead control panel (hydraulics) and the other units, then leave the same way. Light hand-carried items come up the stairs, while heavier loads are left to the Pedestal crane and laydown. Electrical power for the lanterns, fog horn, deck lights and stair lighting comes from the distribution board and batteries in the Instrument, battery and telecom room, which also reports their status to the host.",
    "لا يمر أي منتج عبر هذه الوحدة؛ تدفقاتها هي الأفراد والكهرباء. يصل الطاقم إلى هنا ويتوزع على منطقة الآبار وسطح رؤوس الآبار ومجمّع الإنتاج والاختبار ولوحة التحكم في رؤوس الآبار (الهيدروليكية) والوحدات الأخرى، ثم يغادر بالطريق نفسه. وتُصعد البنود الخفيفة المحمولة باليد على الدرج، بينما تُترك الأحمال الأثقل للرافعة القاعدية ومنطقة التنزيل. وتأتي الكهرباء للفوانيس وبوق الضباب وأضواء السطح وإنارة الدرج من لوحة التوزيع والبطاريات في غرفة الأجهزة والبطاريات والاتصالات، التي تبلغ المنصة المضيفة أيضًا بحالتها."
   ],
   [
    "All maintenance on the other units depends on people getting aboard and, if necessary, getting off quickly; the landing and helideck are also the escape routes for a visiting crew. The navigation aids protect the whole platform, and the pipeline below it, from ship collision, which could be far more damaging than any process upset. If the landing is unusable, visits must wait for good weather or a helicopter. If the navigation lights fail, the operator must report it and restore them quickly, as the jacket becomes a hazard to passing vessels.",
    "تعتمد كل أعمال الصيانة في الوحدات الأخرى على صعود الأفراد ونزولهم بسرعة عند الحاجة؛ والرصيف ومهبط المروحيات هما أيضًا طريقا الهروب للطاقم الزائر. وتحمي مساعدات الملاحة المنصة كلها، وخط الأنابيب تحتها، من اصطدام السفن، الذي قد يكون أشد ضررًا بكثير من أي اضطراب في العملية. وإذا تعذر استخدام الرصيف يجب أن تنتظر الزيارات طقسًا جيدًا أو مروحية. وإذا تعطلت أضواء الملاحة يجب على المشغل الإبلاغ عنها وإعادتها بسرعة، لأن الهيكل يصبح خطرًا على السفن المارة."
   ],
   [
    "The boat landing is at sea level on the jacket leg facing the usual approach, and the helideck is on the highest point, clear of obstructions and away from the gas-bearing wellbay. Navigation lanterns sit at the outer corners where ships can see them. These outdoor areas are away from the main leak sources and are classified Zone 2. For IIA and T3, lighting and junction boxes there can be Ex ec or Ex nA types, though Ex e or Ex d are also used. Salt spray and waves make sealing and corrosion resistance just as important as the Ex rating.",
    "يقع رصيف القوارب عند مستوى البحر على ساق الهيكل المواجهة لطريق الاقتراب المعتاد، ويقع مهبط المروحيات في أعلى نقطة، بعيدًا عن العوائق وعن منطقة الآبار الحاملة للغاز. وتجلس فوانيس الملاحة عند الأركان الخارجية حيث تراها السفن. وهذه المناطق الخارجية بعيدة عن مصادر التسرب الرئيسية ومصنفة منطقة 2. ولـ IIA وT3 يمكن أن تكون الإنارة وصناديق التوصيل فيها من أنواع Ex ec أو Ex nA، وإن كانت Ex e أو Ex d تُستعمل أيضًا. ويجعل رذاذ الملح والأمواج الإحكامَ ومقاومة التآكل بأهمية تصنيف Ex نفسها."
   ],
   [
    "The register gives this unit typically 6 Ex luminaires for the landing and stairways and 2 Ex floodlights to light the landing area or the helideck surface. Four emergency or escape lights, more than for most units of this size, mark the escape route from the deck down to the boat landing, since this is the way out. Two power junction boxes distribute supply to these fittings and to the navigation aids. About 40 metres of cable ladder follow the jacket and stair tower, and some 12 Ex cable glands seal the connections against spray.",
    "يخصص السجل لهذه الوحدة عادة 6 مصابيح Ex للرصيف والسلالم، وكشافي Ex لإضاءة منطقة الرصيف أو سطح مهبط المروحيات. وتحدد 4 مصابيح طوارئ أو هروب، وهو عدد أكبر من معظم الوحدات بهذا الحجم، طريق الهروب من السطح نزولًا إلى رصيف القوارب، لأنه طريق الخروج. ويوزع صندوقا توصيل للقدرة التغذية على هذه التجهيزات وعلى مساعدات الملاحة. ويتبع نحو 40 مترًا من سلالم الكابلات الهيكل وبرج الدرج، ونحو 12 جلبة كابلات Ex تحكم إغلاق الوصلات ضد الرذاذ."
   ]
  ],
  "ex": [
   "Escape lighting and floodlights for access areas must work in Zone 2 salt spray with long battery autonomy, a specification where marine-grade Ex emergency fittings stand out.",
   "يجب أن تعمل إنارة الهروب والكشافات في مناطق الوصول ضمن رذاذ الملح في المنطقة 2 مع استقلالية بطاريات طويلة، وهي مواصفة تتميز فيها تجهيزات طوارئ Ex البحرية."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offprod-risers",
  "fac": "offprod",
  "unit": "risers",
  "track": "og",
  "t": [
   "The risers and pig receivers, in depth",
   "الأنابيب الصاعدة ومستقبلات الكاشطات، بتعمق"
  ],
  "lead": [
   "On the cellar deck the pipelines from the surrounding wellhead platforms rise up the jacket, pass their shutdown valves and pig receivers, and enter the inlet manifold of the central production platform.",
   "على السطح السفلي تصعد خطوط الأنابيب القادمة من منصات رؤوس الآبار المحيطة على الهيكل، وتمر بصمامات الإيقاف ومستقبلات الكاشطات، وتدخل مجمّع المدخل في منصة الإنتاج المركزية."
  ],
  "p": [
   [
    "A central production platform receives the well fluids of a whole field from the smaller wellhead platforms around it, and the risers are where that fluid arrives. Each subsea line climbs the jacket as a riser and ends on the cellar deck, the lowest working deck. Here the platform must be able to receive pigs sent from the wellhead platforms, isolate any incoming line instantly in an emergency, and gather all lines into one inlet manifold that feeds the separators. The unit is therefore the platform's front gate and one of its most important safety barriers.",
    "تستقبل منصة الإنتاج المركزية موائع آبار حقل كامل من منصات رؤوس الآبار الأصغر المحيطة بها، والأنابيب الصاعدة هي مكان وصول هذا المائع. يصعد كل خط بحري على الهيكل كأنبوب صاعد وينتهي عند السطح السفلي، وهو أدنى سطح عمل. وهنا يجب أن تتمكن المنصة من استقبال الكاشطات المرسلة من منصات رؤوس الآبار، وعزل أي خط وارد فورًا في الطوارئ، وجمع كل الخطوط في مجمّع مدخل واحد يغذي الفواصل. فالوحدة إذن هي البوابة الأمامية للمنصة وأحد أهم حواجز الأمان فيها."
   ],
   [
    "Each riser is a heavy-wall pipe clamped to a jacket leg, often protected where it passes the splash zone. Near the top it carries a riser emergency shutdown valve, a fast-acting, fail-closed valve with its own actuator. After it comes a pig receiver: an oversized barrel with a quick-opening door, a vent, a drain and a pig signaller. The lines then join the inlet manifold, a set of headers and valves that direct each stream to the inlet separator or the test separator. Pressure transmitters, valve switches and access platforms surround the equipment.",
    "كل أنبوب صاعد أنبوب سميك الجدار مثبت بمشابك على ساق الهيكل، ومحمي غالبًا حيث يمر بمنطقة الرذاذ. وقرب أعلاه يحمل صمام إيقاف طارئ للأنبوب الصاعد، وهو صمام سريع الحركة يُغلق عند العطل وله مشغله الخاص. وبعده يأتي مستقبل الكاشطات: برميل أكبر قطرًا بباب سريع الفتح وفتحة تنفيس وتصريف ومُبلِّغ كاشطة. ثم تنضم الخطوط إلى مجمّع المدخل، وهو مجموعة مجمّعات وصمامات توجه كل تيار إلى فاصل المدخل أو فاصل الاختبار. وتحيط بالمعدات أجهزة إرسال الضغط ومفاتيح الصمامات ومنصات الوصول."
   ],
   [
    "In normal operation the shutdown valves stand open and the fluid flows straight through to the manifold. When a pig is expected, the operator lines up the receiver so that the flow passes through the barrel; the pig, pushed by the product, arrives and is trapped there while the fluid continues around it. The barrel is then isolated, vented and drained before the door is opened and the pig, with any wax or debris it collected, is removed. If the safety system detects fire, gas or a pressure upset, the riser valves close and cut off the pipeline inventory from the deck.",
    "في التشغيل العادي تكون صمامات الإيقاف مفتوحة ويتدفق المائع مباشرة إلى المجمّع. وعندما تُتوقع كاشطة يرتب المشغل المستقبل بحيث يمر التدفق عبر البرميل؛ فتصل الكاشطة التي يدفعها المنتج وتُحتجز هناك بينما يستمر المائع حولها. ثم يُعزل البرميل ويُنفَّس ويُصرَّف قبل فتح الباب وإخراج الكاشطة مع ما جمعته من شمع أو رواسب. وإذا اكتشف نظام الأمان حريقًا أو غازًا أو اضطرابًا في الضغط، تُغلق صمامات الأنابيب الصاعدة وتعزل مخزون خط الأنابيب عن السطح."
   ],
   [
    "In come the well streams from every wellhead platform of the field, carrying oil, gas, water and some sand, together with the pigs launched there. Out goes the combined flow from the inlet manifold to the Separation: inlet and test separators, where one selected stream can be sent to the test separator. Liquids and gas vented or drained from the receivers go to the closed drain and the Flare boom. Pigs and spare parts are handled by the Pedestal cranes. Valve and pressure signals travel to the Switchgear room (LER) and control room.",
    "تدخل تيارات الآبار من كل منصة رؤوس آبار في الحقل، حاملة النفط والغاز والماء وبعض الرمل، مع الكاشطات المطلقة من هناك. ويخرج التدفق المشترك من مجمّع المدخل إلى قسم الفصل: فواصل المدخل والاختبار، حيث يمكن إرسال تيار مختار إلى فاصل الاختبار. وتذهب السوائل والغازات المنفَّسة أو المصرَّفة من المستقبلات إلى التصريف المغلق وذراع الشعلة. وتتولى الرافعات القاعدية مناولة الكاشطات وقطع الغيار. وتنتقل إشارات الصمامات والضغط إلى غرفة المفاتيح الكهربائية (LER) وغرفة التحكم."
   ],
   [
    "All processing on the platform starts with the flow this unit admits. The separators, compressors, export pumps and even the turbine generators, which burn the platform's own gas, depend on it. Its shutdown valves also protect them all: a pipeline holds a large stored inventory, and the Piper Alpha disaster in the North Sea in 1988 showed how ruptured gas risers can feed jet fires that destroy a platform. If the risers are isolated, the platform loses its feed, the process winds down, and power generation must switch to backup fuel or stop.",
    "تبدأ كل المعالجة على المنصة بالتدفق الذي تسمح به هذه الوحدة. فالفواصل والضواغط ومضخات التصدير، بل حتى المولدات التوربينية التي تحرق غاز المنصة نفسه، تعتمد عليها. وتحميها صمامات الإيقاف كلها أيضًا: فخط الأنابيب يحمل مخزونًا كبيرًا، وقد أظهرت كارثة بايبر ألفا في بحر الشمال عام 1988 كيف يمكن لأنابيب الغاز الصاعدة الممزقة أن تغذي حرائق نفاثة تدمر منصة. وإذا عُزلت الأنابيب الصاعدة تفقد المنصة تغذيتها، وتتباطأ العملية حتى تتوقف، ويجب أن ينتقل توليد الكهرباء إلى وقود احتياطي أو يتوقف."
   ],
   [
    "The risers sit outdoors on the cellar deck because that is where the pipes come up the jacket, as low and as far from the living areas as possible. Pig doors open regularly, and vents, drains and many flanges are present, so the area is Zone 1 with IIA gas and a T3 limit. Electrical equipment here must be Zone 1 rated: flameproof Ex d enclosures, increased-safety Ex e boxes and luminaires, and Ex i circuits for instruments. Being close to the sea, the cellar deck is also the wettest area, so high ingress protection and corrosion resistance are essential.",
    "تقع الأنابيب الصاعدة في الهواء الطلق على السطح السفلي لأن الأنابيب تصعد على الهيكل هناك، في أدنى مكان وأبعده عن مناطق المعيشة. وتُفتح أبواب الكاشطات بانتظام، وتوجد فتحات تنفيس وتصريف وشفاه كثيرة، لذا فالمنطقة منطقة 1 بغاز IIA وحد T3. ويجب أن تكون المعدات الكهربائية هنا مصنفة للمنطقة 1: حاويات Ex d المقاومة للهب، وصناديق ومصابيح Ex e ذات الأمان المعزز، ودوائر Ex i للأجهزة. ولأن السطح السفلي قريب من البحر فهو أيضًا أكثر المناطق رطوبة، لذا فالحماية العالية من الدخول ومقاومة التآكل ضروريتان."
   ],
   [
    "The register gives this area typically 8 Ex luminaires and 2 emergency or escape lights, covering the receivers, valves and escape routes on the cellar deck. One emergency stop station lets anyone on the deck trigger a shutdown. Two power junction boxes distribute lighting and small-power circuits, and 1 Ex socket outlet serves tools during pigging. Three instrument junction boxes gather the riser valve, pressure and pig-signaller signals. About 60 metres of cable ladder run up to the production deck, with roughly 20 Ex cable glands at the enclosure entries.",
    "يخصص السجل لهذه المنطقة عادة 8 مصابيح Ex ومصباحي طوارئ أو هروب، تغطي المستقبلات والصمامات وطرق الهروب على السطح السفلي. وتتيح محطة إيقاف طارئ واحدة لأي شخص على السطح إطلاق الإيقاف. ويوزع صندوقا توصيل للقدرة دوائر الإنارة والقدرة الصغيرة، ويخدم مقبس Ex واحد الأدوات أثناء التكشيط. وتجمع 3 صناديق توصيل للأجهزة إشارات صمامات الأنابيب الصاعدة والضغط ومُبلِّغ الكاشطة. ويمتد نحو 60 مترًا من سلالم الكابلات صعودًا إلى سطح الإنتاج، مع نحو 20 جلبة كابلات Ex عند مداخل الحاويات."
   ]
  ],
  "ex": [
   "Cellar-deck equipment faces the worst combination of Zone 1 and sea spray, so certified IIA T3 Zone 1 items in 316L or GRP with IP66/IP67 sealing are the expected offer.",
   "تواجه معدات السطح السفلي أسوأ اجتماع للمنطقة 1 ورذاذ البحر، لذا فالعرض المتوقع بنود معتمدة للمنطقة 1 بتصنيف IIA T3 من 316L أو GRP مع إحكام IP66/IP67."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offprod-proc",
  "fac": "offprod",
  "unit": "proc",
  "track": "og",
  "t": [
   "The inlet and test separators, in depth",
   "فواصل المدخل والاختبار، بتعمق"
  ],
  "lead": [
   "On the production deck, separators split the incoming well stream into gas, oil and water, the step on which every later process on the platform depends.",
   "على سطح الإنتاج تفصل الفواصل تيار الآبار الوارد إلى غاز ونفط وماء، وهي الخطوة التي تعتمد عليها كل عملية لاحقة على المنصة."
  ],
  "p": [
   [
    "The fluid arriving from the wells is a mixture that no pipeline, compressor or pump can handle well, and no customer will buy. The separation unit does offshore what a gas-oil separation plant does on land: it breaks the stream into its three parts so each can be treated and sent on. Gas goes to compression, oil to export, water to treatment. The test separator does the same for one well at a time so that well can be measured. Without this unit, the platform would be only a junction of pipes.",
    "المائع القادم من الآبار خليط لا يستطيع أي خط أنابيب أو ضاغط أو مضخة التعامل معه جيدًا، ولا يشتريه أي عميل. ويؤدي قسم الفصل في البحر ما تؤديه محطة فصل الغاز عن النفط على اليابسة: يقسم التيار إلى أجزائه الثلاثة كي يُعالج كل منها ويُرسل. يذهب الغاز إلى الضغط، والنفط إلى التصدير، والماء إلى المعالجة. ويفعل فاصل الاختبار الشيء نفسه لبئر واحدة في كل مرة كي تُقاس. وبدون هذه الوحدة لن تكون المنصة سوى ملتقى للأنابيب."
   ],
   [
    "The main items are horizontal pressure vessels. A three-phase separator has an inlet device that breaks the incoming momentum, a long settling section, a weir that holds back oil while water collects beneath it, and a mist extractor, such as a mesh pad or vane pack, that strips fine droplets from the outgoing gas. Around the vessels are level and pressure controllers, control valves, relief valves, a sand-jetting system, heaters or coolers, and the oil and water transfer pumps. On space-limited platforms, vessels may be stacked to give several stages in a small footprint.",
    "البنود الرئيسية أوعية ضغط أفقية. للفاصل ثلاثي الأطوار جهاز مدخل يكسر زخم التدفق الوارد، وقسم ترسيب طويل، وهدار يحجز النفط بينما يتجمع الماء تحته، ومستخلص رذاذ، مثل الحشوة الشبكية أو حزمة الريش، ينزع القطيرات الدقيقة من الغاز الخارج. وحول الأوعية وحدات التحكم في المستوى والضغط، وصمامات التحكم، وصمامات التنفيس، ونظام لإزالة الرمل بالنفث، وسخانات أو مبردات، ومضخات نقل النفط والماء. وعلى المنصات محدودة المساحة قد تُكدَّس الأوعية لتوفير عدة مراحل في مساحة صغيرة."
   ],
   [
    "Separation relies on gravity and time. Gas, oil and water have different densities, so inside a calm vessel they stratify: gas rises to the top, water sinks to the bottom and oil floats between. The vessel is made large enough to give the liquids time to part. Lower pressure widens the density gap between gas and liquid, which is why separation is done in stages, high then lower pressure, releasing gas gradually. Controllers hold the gas pressure and the oil and water levels steady by adjusting the outlet valves, and relief valves protect the vessel from overpressure.",
    "يعتمد الفصل على الجاذبية والزمن. للغاز والنفط والماء كثافات مختلفة، لذا تتطبق داخل وعاء هادئ: يصعد الغاز إلى الأعلى، ويهبط الماء إلى القاع، ويطفو النفط بينهما. ويُصمم الوعاء كبيرًا بما يكفي ليمنح السوائل وقتًا للانفصال. والضغط الأقل يوسع فرق الكثافة بين الغاز والسائل، ولهذا يتم الفصل على مراحل، ضغط عالٍ ثم أقل، فيتحرر الغاز تدريجيًا. وتحافظ وحدات التحكم على ثبات ضغط الغاز ومستويي النفط والماء بضبط صمامات المخرج، وتحمي صمامات التنفيس الوعاء من الضغط الزائد."
   ],
   [
    "The mixed stream arrives from the Risers and pig receivers (cellar deck) through the inlet manifold. Gas leaves the top of the vessels to Gas compression and dehydration, or to the Flare boom during upsets. Oil, once stabilised, goes to the Export pumps and metering. The separated water goes to Produced water treatment. Relief valves and blowdown lines discharge to the flare system. Power for the pumps and lighting comes from the motor control centres in the Switchgear room (LER) and control room, where the controllers also report.",
    "يصل التيار المختلط من الأنابيب الصاعدة ومستقبلات الكاشطات (السطح السفلي) عبر مجمّع المدخل. ويغادر الغاز أعلى الأوعية إلى ضغط الغاز وتجفيفه، أو إلى ذراع الشعلة أثناء الاضطرابات. ويذهب النفط بعد تثبيته إلى مضخات التصدير والقياس. ويذهب الماء المفصول إلى معالجة المياه المنتجة. وتصرف صمامات التنفيس وخطوط التفريغ إلى نظام الشعلة. وتأتي الكهرباء للمضخات والإنارة من مراكز التحكم في المحركات في غرفة المفاتيح الكهربائية (LER) وغرفة التحكم، حيث ترسل وحدات التحكم تقاريرها أيضًا."
   ],
   [
    "Every downstream unit receives its feed from the separators: the compressors need gas free of liquid, the export pumps need oil free of gas and water, and the water treatment needs water that is mostly free of oil. Even the gas turbine generators depend on them, since fuel gas comes from the separated gas. If separation trips, the inlet is shut, the compressors and export pumps lose their feed and stop, and the platform may fall back to backup power. Poor separation is also harmful: liquid carried into a compressor can damage it.",
    "تستلم كل وحدة لاحقة تغذيتها من الفواصل: فالضواغط تحتاج غازًا خاليًا من السوائل، ومضخات التصدير تحتاج نفطًا خاليًا من الغاز والماء، والمعالجة تحتاج ماءً خاليًا من النفط في معظمه. وحتى المولدات التوربينية الغازية تعتمد عليها، لأن غاز الوقود يأتي من الغاز المفصول. وإذا توقف الفصل يُغلق المدخل، وتفقد الضواغط ومضخات التصدير تغذيتها وتتوقف، وقد تعود المنصة إلى الكهرباء الاحتياطية. والفصل الرديء ضار كذلك: فالسائل المحمول إلى الضاغط قد يتلفه."
   ],
   [
    "The separators sit outdoors on the production deck, packed tightly but in the open so wind can sweep away leaks, and placed between the risers below and the compressors so piping stays short. With many flanges, level gauges, sample points and pump seals handling live hydrocarbons, the area is Zone 1, gas group IIA, temperature class T3. Motors, stations and junction boxes must suit Zone 1: Ex d where sparking parts are enclosed, Ex e where sparks are prevented by design, and Ex i for many instruments. Platforms and walkways give access to every instrument nozzle.",
    "تقع الفواصل في الهواء الطلق على سطح الإنتاج، متراصة لكن في العراء كي تزيل الرياح التسربات، وموضوعة بين الأنابيب الصاعدة في الأسفل والضواغط كي تبقى الأنابيب قصيرة. ومع كثرة الشفاه ومقاييس المستوى ونقاط أخذ العينات وموانع تسرب المضخات التي تتعامل مع هيدروكربونات عاملة، فالمنطقة منطقة 1، مجموعة غاز IIA، فئة حرارة T3. ويجب أن تناسب المحركات والمحطات وصناديق التوصيل المنطقة 1: Ex d حيث تُحتوى الأجزاء المولّدة للشرر، وEx e حيث يُمنع الشرر بالتصميم، وEx i لكثير من الأجهزة. وتوفر المنصات والممرات الوصول إلى كل فوهة أجهزة."
   ],
   [
    "The register gives this unit typically 6 local control stations, one beside each pump motor, and 2 emergency stop stations at the deck exits. One Ex distribution board feeds the area's lighting and small-power circuits locally. Four power junction boxes and 8 instrument junction boxes collect supply and signal cables around the vessels. There are 24 Ex luminaires and 6 emergency or escape lights on platforms and walkways, and 3 Ex socket outlets for maintenance tools. Some 250 metres of cable ladder and about 80 Ex cable glands make this one of the most cable-dense units.",
    "يخصص السجل لهذه الوحدة عادة 6 محطات تحكم محلية، واحدة بجوار كل محرك مضخة، ومحطتي إيقاف طارئ عند مخارج السطح. وتغذي لوحة توزيع Ex واحدة دوائر الإنارة والقدرة الصغيرة في المنطقة محليًا. وتجمع 4 صناديق توصيل للقدرة و8 صناديق توصيل للأجهزة كابلات التغذية والإشارات حول الأوعية. وهناك 24 مصباح Ex و6 مصابيح طوارئ أو هروب على المنصات والممرات، و3 مقابس Ex لأدوات الصيانة. ويجعل نحو 250 مترًا من سلالم الكابلات ونحو 80 جلبة كابلات Ex هذه الوحدة من أكثر الوحدات كثافة في الكابلات."
   ]
  ],
  "ex": [
   "The separation deck is the platform's largest Zone 1 order for stations, junction boxes, luminaires and an Ex distribution board, all IIA T3, marine-grade and documented to the operator's specification.",
   "سطح الفصل هو أكبر طلب في المنطقة 1 على المنصة للمحطات وصناديق التوصيل والمصابيح ولوحة توزيع Ex، كلها IIA T3 بحرية وموثقة وفق مواصفات المشغل."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offprod-comp",
  "fac": "offprod",
  "unit": "comp",
  "track": "og",
  "t": [
   "Gas compression and dehydration, in depth",
   "ضغط الغاز وتجفيفه، بتعمق"
  ],
  "lead": [
   "Compressors raise the separated gas to the pressure needed for export or gas lift, and a glycol contactor dries it so it does not form hydrates or corrode the pipeline.",
   "ترفع الضواغط الغاز المفصول إلى الضغط اللازم للتصدير أو الرفع بالغاز، ويجففه برج تلامس بالجلايكول كي لا يكوّن هيدرات أو يُآكل خط الأنابيب."
  ],
  "p": [
   [
    "Gas leaves the separators at low pressure and saturated with water vapour, and in that state it is of little use. To send it to shore or to a gas plant through a long pipeline, or to inject it back down the wells as gas lift, its pressure must be raised. To stop it forming solid hydrates or corrosive water in the pipeline, it must be dried. This unit does both. On many fields it is what turns associated gas from a problem that would otherwise be flared into a product that earns revenue and supports oil production.",
    "يغادر الغاز الفواصل بضغط منخفض ومشبعًا ببخار الماء، وفي هذه الحالة لا فائدة كبيرة منه. ولإرساله إلى الشاطئ أو إلى محطة غاز عبر خط أنابيب طويل، أو لحقنه في الآبار للرفع بالغاز، يجب رفع ضغطه. ولمنعه من تكوين هيدرات صلبة أو ماء مُآكل في خط الأنابيب، يجب تجفيفه. وهذه الوحدة تقوم بالأمرين. وفي حقول كثيرة هي ما يحوّل الغاز المصاحب من مشكلة كانت ستُحرق في الشعلة إلى منتج يحقق دخلًا ويدعم إنتاج النفط."
   ],
   [
    "A compression train consists of a suction scrubber that removes liquid droplets, the compressor itself, a cooler, and another scrubber before the next stage. The compressor is driven by an electric motor, often with a variable speed drive, or by a gas turbine, sometimes through a gearbox. Lube oil and seal gas systems, anti-surge and recycle valves and vibration monitoring support the machine. The dehydration part is a glycol contactor, a tall column with trays or packing, plus a regeneration skid with a flash vessel, a still column and a reboiler that drives the water out of the glycol.",
    "يتكون خط الضغط من وعاء تنقية في جهة السحب يزيل قطيرات السائل، والضاغط نفسه، ومبرد، ووعاء تنقية آخر قبل المرحلة التالية. ويُدار الضاغط بمحرك كهربائي، غالبًا مع محرك سرعة متغيرة، أو بتوربين غازي، أحيانًا عبر علبة تروس. وتدعم الآلةَ أنظمة زيت التزليق وغاز موانع التسرب، وصمامات منع الاندفاع وإعادة التدوير، ومراقبة الاهتزاز. أما جزء التجفيف فهو برج تلامس بالجلايكول، وهو عمود طويل بصوانٍ أو حشوة، إضافة إلى منصة تجديد فيها وعاء وميض وعمود تقطير ومُعيد غليان يطرد الماء من الجلايكول."
   ],
   [
    "A centrifugal compressor spins impellers that throw the gas outward at high speed; the casing then slows it, converting speed into pressure. Each stage heats the gas, so coolers between stages bring the temperature down and scrubbers remove any liquid that condenses. An anti-surge valve recycles gas if flow drops too low, preventing a violent flow reversal. The compressed gas then rises through the contactor against a downward flow of lean triethylene glycol, which absorbs the water. The water-rich glycol is heated in the reboiler to boil the water off, then cooled and pumped back to the top.",
    "يدير الضاغط الطارد المركزي دوارات تقذف الغاز إلى الخارج بسرعة عالية؛ ثم يبطئه الغلاف، فيحوّل السرعة إلى ضغط. وكل مرحلة تسخن الغاز، لذا تخفض المبردات بين المراحل الحرارة وتزيل أوعية التنقية أي سائل يتكثف. ويعيد صمام منع الاندفاع تدوير الغاز إذا انخفض التدفق كثيرًا، فيمنع انعكاسًا عنيفًا للتدفق. ثم يصعد الغاز المضغوط عبر برج التلامس عكس تدفق نازل من ثلاثي إيثيلين الجلايكول الفقير بالماء، الذي يمتص الماء. ويُسخَّن الجلايكول الغني بالماء في مُعيد الغليان لتبخير الماء، ثم يُبرَّد ويُضخ عائدًا إلى الأعلى."
   ],
   [
    "Low-pressure gas comes in from the Separation: inlet and test separators. Liquids knocked out in the scrubbers return to the separators. Dry, compressed gas leaves for the export gas pipeline to the gas plant, part of it may return to the wellhead platforms as lift gas, and a conditioned share feeds the Gas turbine generators as fuel. On a trip, the unit's gas is blown down to the Flare boom. Electric drivers and auxiliaries are fed from the Switchgear room (LER) and control room, which also receives the machine trips and alarms.",
    "يدخل الغاز منخفض الضغط من قسم الفصل: فواصل المدخل والاختبار. وتعود السوائل المزالة في أوعية التنقية إلى الفواصل. ويغادر الغاز الجاف المضغوط إلى خط أنابيب تصدير الغاز نحو محطة الغاز، وقد يعود جزء منه إلى منصات رؤوس الآبار غازًا للرفع، وتغذي حصة مُعالجة المولدات التوربينية الغازية وقودًا. وعند التوقف المفاجئ يُفرَّغ غاز الوحدة إلى ذراع الشعلة. وتُغذى المحركات الكهربائية والمعدات المساعدة من غرفة المفاتيح الكهربائية (LER) وغرفة التحكم، التي تستقبل أيضًا إنذارات الآلة وحالات توقفها."
   ],
   [
    "The compressors keep the separators at their working pressure by taking gas away as fast as it is released; without them, separator pressure rises until gas must be flared or the wells cut back. They also supply fuel to the turbine generators and lift gas to wells that cannot flow on their own. If compression stops, gas exports cease, flaring rises or production is reduced, gas-lifted wells slow down, and the generators may need to change to diesel. The gas plant onshore also loses its feed.",
    "تحافظ الضواغط على الفواصل عند ضغط عملها بسحب الغاز بسرعة تحرره نفسها؛ وبدونها يرتفع ضغط الفواصل حتى يجب حرق الغاز في الشعلة أو تقليص إنتاج الآبار. وتزود أيضًا المولدات التوربينية بالوقود والآبار التي لا تتدفق ذاتيًا بغاز الرفع. وإذا توقف الضغط تتوقف صادرات الغاز، ويزداد الحرق أو يُخفض الإنتاج، وتتباطأ الآبار المرفوعة بالغاز، وقد تحتاج المولدات إلى التحول إلى الديزل. وتفقد محطة الغاز على الشاطئ تغذيتها أيضًا."
   ],
   [
    "On land compressors often stand in a compressor house, but on a platform the module is usually outdoors or partly shielded, so that leaks disperse, with a crane rail over the machines and coolers beside them. It is placed close to the separators and well away from the living quarters. Compressor seals, many flanges and frequent maintenance make it Zone 1, with IIA gas and a T3 limit. Large motors here are commonly flameproof Ex d or pressurised Ex p designs, while stations, boxes and luminaires are Ex d or Ex e and instruments often Ex i.",
    "على اليابسة تقف الضواغط غالبًا في مبنى ضواغط، لكن على المنصة تكون الوحدة عادة في العراء أو محمية جزئيًا كي تتبدد التسربات، مع سكة رافعة فوق الآلات ومبردات بجوارها. وتوضع قريبة من الفواصل وبعيدة جدًا عن أماكن المعيشة. وتجعلها موانع تسرب الضواغط وكثرة الشفاه والصيانة المتكررة منطقة 1، بغاز IIA وحد T3. والمحركات الكبيرة هنا تكون عادة بتصميم Ex d المقاوم للهب أو Ex p المضغوط، بينما تكون المحطات والصناديق والمصابيح Ex d أو Ex e، والأجهزة غالبًا Ex i."
   ],
   [
    "The register gives this unit typically 4 local control stations for auxiliaries such as lube oil pumps, cooler fans and glycol pumps, and 1 emergency stop station at the module exit. Three power junction boxes distribute supply to heaters, small motors and lighting, and 8 instrument junction boxes gather the many vibration, temperature and pressure signals. Sixteen Ex luminaires and 4 emergency or escape lights cover the machine area, with 2 Ex socket outlets for tools. About 160 metres of cable ladder and some 60 Ex cable glands complete the list.",
    "يخصص السجل لهذه الوحدة عادة 4 محطات تحكم محلية للمعدات المساعدة مثل مضخات زيت التزليق ومراوح المبردات ومضخات الجلايكول، ومحطة إيقاف طارئ واحدة عند مخرج الوحدة. وتوزع 3 صناديق توصيل للقدرة التغذية على السخانات والمحركات الصغيرة والإنارة، وتجمع 8 صناديق توصيل للأجهزة إشارات الاهتزاز والحرارة والضغط الكثيرة. وتغطي 16 مصباح Ex و4 مصابيح طوارئ أو هروب منطقة الآلات، مع مقبسي Ex للأدوات. ويكمل القائمةَ نحو 160 مترًا من سلالم الكابلات ونحو 60 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "Compression modules mix vendor packages and site scope, so Ex stations, boxes and instruments are sold both to compressor packagers and to the platform contractor, all to Zone 1 IIA T3.",
   "تجمع وحدات الضغط بين حزم المصنعين ونطاق الموقع، لذا تُباع محطات Ex وصناديقها وأجهزتها لمجمّعي حزم الضواغط ولمقاول المنصة معًا، وكلها للمنطقة 1 بتصنيف IIA T3."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offprod-pwt",
  "fac": "offprod",
  "unit": "pwt",
  "track": "og",
  "t": [
   "Produced water treatment, in depth",
   "معالجة المياه المنتجة، بتعمق"
  ],
  "lead": [
   "Hydrocyclones and a flotation unit remove oil from the water separated out of the well stream so it can be discharged overboard or reinjected.",
   "تزيل الأعاصير المائية ووحدة التعويم النفط من الماء المفصول عن تيار الآبار كي يمكن تصريفه في البحر أو إعادة حقنه."
  ],
  "p": [
   [
    "Oil wells produce water along with the oil, and as fields age the water share of total production rises. This produced water is mostly brine and still carries dispersed oil and suspended solids, sometimes with heavy metals or traces of naturally occurring radioactive material. It cannot be released as it leaves the separators. The produced water treatment unit cleans it to the level allowed for discharge to sea, or prepares it for injection back into a reservoir. Its capacity often limits how much oil an older field can produce.",
    "تنتج آبار النفط ماءً مع النفط، ومع تقادم الحقول ترتفع حصة الماء من إجمالي الإنتاج. وهذا الماء المنتج في معظمه ماء مالح، وما زال يحمل نفطًا مشتتًا ومواد صلبة عالقة، وأحيانًا معادن ثقيلة أو آثارًا من مواد مشعة طبيعية المنشأ. ولا يمكن إطلاقه كما يخرج من الفواصل. وتنظفه وحدة معالجة المياه المنتجة إلى المستوى المسموح به للتصريف في البحر، أو تجهزه للحقن مرة أخرى في مكمن. وغالبًا ما تحد سعتها كمية النفط التي يستطيع حقل متقادم إنتاجها."
   ],
   [
    "The treatment train is usually a packaged skid. Its first stage is a bank of hydrocyclones: narrow conical liners in a pressure vessel. The second stage is a flotation unit, in which fine gas bubbles lift remaining oil droplets to the surface. Other technologies, such as plate coalescers or nut shell filters, are used on some installations. The skid also carries transfer pumps, a skim oil pump and recovered-oil tank, chemical injection pumps for flocculants, oil-in-water analysers and a local control panel. Discharge goes to a caisson, a vertical pipe that reaches below sea level.",
    "خط المعالجة عادة منصة مجمّعة. مرحلتها الأولى مجموعة أعاصير مائية: بطانات مخروطية ضيقة داخل وعاء ضغط. والمرحلة الثانية وحدة تعويم، ترفع فيها فقاعات غاز دقيقة قطيرات النفط المتبقية إلى السطح. وتُستخدم تقنيات أخرى، مثل المجمّعات اللوحية أو مرشحات قشور الجوز، في بعض المنشآت. وتحمل المنصة أيضًا مضخات نقل، ومضخة للنفط المقشود وخزان النفط المستعاد، ومضخات حقن كيماويات للمخثرات، ومحللات للنفط في الماء، ولوحة تحكم محلية. ويذهب التصريف إلى أنبوب رأسي يمتد تحت مستوى البحر."
   ],
   [
    "In a hydrocyclone the water enters tangentially under pressure and spins. The heavier water is flung against the cone wall and leaves through the narrow end, while the lighter oil gathers in the central core and is pushed out of the overflow at the top. The device has no moving parts and uses only the pressure of the incoming water. The partly cleaned water then flows to the flotation unit, where gas is dispersed into it; bubbles attach to the remaining oil droplets and carry them up into a skim layer, which is removed and returned to the process.",
    "في الإعصار المائي يدخل الماء مماسيًا تحت الضغط ويدور. فيُقذف الماء الأثقل نحو جدار المخروط ويخرج من الطرف الضيق، بينما يتجمع النفط الأخف في اللب المركزي ويُدفع خارج مخرج الفائض في الأعلى. والجهاز ليس فيه أجزاء متحركة ويستخدم ضغط الماء الوارد فقط. ثم يتدفق الماء المنظف جزئيًا إلى وحدة التعويم، حيث يُنثر فيه الغاز؛ فتلتصق الفقاعات بقطيرات النفط المتبقية وتحملها صعودًا إلى طبقة قشط، تُزال وتُعاد إلى العملية."
   ],
   [
    "Water enters from the Separation: inlet and test separators, where it was drawn from the bottom of the vessels. Recovered oil from the hydrocyclone overflow and the flotation skim is pumped back to the separators, so it is not lost but sold with the rest of the crude through the Export pumps and metering. Gas released in the flotation cell goes to the low-pressure flare header and the Flare boom. Clean water leaves overboard through the caisson or to injection. Power comes from the Switchgear room (LER) and control room.",
    "يدخل الماء من قسم الفصل: فواصل المدخل والاختبار، حيث سُحب من قاع الأوعية. ويُضخ النفط المستعاد من فائض الأعاصير المائية ومن قشط التعويم عائدًا إلى الفواصل، فلا يضيع بل يُباع مع بقية الخام عبر مضخات التصدير والقياس. ويذهب الغاز المتحرر في خلية التعويم إلى مجمّع الشعلة منخفض الضغط وذراع الشعلة. ويغادر الماء النظيف إلى البحر عبر الأنبوب الرأسي أو إلى الحقن. وتأتي الكهرباء من غرفة المفاتيح الكهربائية (LER) وغرفة التحكم."
   ],
   [
    "The separators can only keep producing if their water is drawn off continuously, and this unit is where it goes. It also recovers oil that would otherwise be lost and protects the platform's licence to operate by keeping discharges within limits. If produced water treatment stops, water levels rise in the separators, and the operator must cut back the wells, starting with the wettest ones, to avoid discharging oily water. On mature fields with high water cut, a water treatment outage can therefore reduce oil output more than any other single unit.",
    "لا تستطيع الفواصل مواصلة الإنتاج إلا إذا سُحب ماؤها باستمرار، وهذه الوحدة هي المكان الذي يذهب إليه. كما تستعيد نفطًا كان سيضيع، وتحمي ترخيص تشغيل المنصة بإبقاء التصريفات ضمن الحدود. وإذا توقفت معالجة المياه المنتجة ترتفع مستويات الماء في الفواصل، ويجب على المشغل تقليص إنتاج الآبار، بدءًا بأكثرها ماءً، لتجنب تصريف ماء زيتي. وفي الحقول الناضجة ذات نسبة الماء العالية قد يؤدي توقف معالجة الماء إلى خفض إنتاج النفط أكثر من أي وحدة منفردة أخرى."
   ],
   [
    "The skid stands outdoors on the production or cellar deck near the separators, since its feed comes from their bottoms, and close to the caisson for discharge. The water it handles still contains oil and dissolved gas, but leaks of gas are not expected in normal operation, so the area is Zone 2 with IIA gas and a T3 limit. For Zone 2, non-sparking Ex ec or Ex nA motors and fittings are acceptable, while Ex d and Ex e remain common where the specification asks for a single standard across the platform.",
    "تقف المنصة في الهواء الطلق على سطح الإنتاج أو السطح السفلي قرب الفواصل، لأن تغذيتها تأتي من قيعانها، وقرب الأنبوب الرأسي للتصريف. والماء الذي تعالجه ما زال يحتوي نفطًا وغازًا مذابًا، لكن تسربات الغاز غير متوقعة في التشغيل العادي، لذا فالمنطقة منطقة 2 بغاز IIA وحد T3. وللمنطقة 2 تُقبل المحركات والتجهيزات غير المولّدة للشرر Ex ec أو Ex nA، بينما تظل Ex d وEx e شائعتين حيث تطلب المواصفة معيارًا واحدًا على مستوى المنصة."
   ],
   [
    "The register gives this unit typically 3 local control stations, one beside each pump motor such as transfer, skim oil and chemical pumps. Two power junction boxes distribute supply around the skid, and 3 instrument junction boxes collect level, flow and analyser signals for the skid panel and control room. Eight Ex luminaires and 2 emergency or escape lights light the skid and its access way, and 1 Ex socket outlet supports maintenance. About 60 metres of cable ladder and some 24 Ex cable glands connect it all.",
    "يخصص السجل لهذه الوحدة عادة 3 محطات تحكم محلية، واحدة بجوار كل محرك مضخة مثل مضخات النقل والنفط المقشود والكيماويات. ويوزع صندوقا توصيل للقدرة التغذية حول المنصة، وتجمع 3 صناديق توصيل للأجهزة إشارات المستوى والتدفق والمحللات للوحة المنصة وغرفة التحكم. وتضيء 8 مصابيح Ex ومصباحا طوارئ أو هروب المنصة وممر الوصول إليها، ويدعم مقبس Ex واحد الصيانة. ويربط كل ذلك نحو 60 مترًا من سلالم الكابلات ونحو 24 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "Water treatment skids are bought from packagers with their Ex stations and boxes installed, and they grow or are added as fields mature, giving repeat Zone 2 brownfield orders.",
   "تُشترى منصات معالجة الماء من المجمّعين مع محطاتها وصناديقها من نوع Ex مركبة، وتتوسع أو تُضاف مع نضوج الحقول، ما يمنح طلبات متكررة في المنطقة 2 للمنشآت القائمة."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offprod-export",
  "fac": "offprod",
  "unit": "export",
  "track": "og",
  "t": [
   "The export pumps and metering, in depth",
   "مضخات التصدير والقياس، بتعمق"
  ],
  "lead": [
   "Pumps push the stabilised oil into the export pipeline, and a fiscal meter measures every barrel that leaves, because that figure is what is sold and taxed.",
   "تدفع المضخات النفط المثبت إلى خط أنابيب التصدير، ويقيس عدّاد مالي كل برميل يغادر، لأن هذا الرقم هو ما يُباع ويُفرض عليه الضريبة."
  ],
  "p": [
   [
    "After separation the oil is at low pressure, far too low to travel through a long subsea pipeline to a tank farm on shore. The export pumps provide that pressure. Because this oil is the platform's product, it must also be measured precisely: the fiscal meter determines how much the operator sells, how royalties are paid and how production is shared between partners. This unit is therefore where the platform's work turns into money, and its accuracy and availability are watched as closely as any safety system.",
    "بعد الفصل يكون النفط بضغط منخفض، أقل بكثير مما يلزم لينتقل عبر خط أنابيب بحري طويل إلى مستودع خزانات على الشاطئ. وتوفر مضخات التصدير هذا الضغط. ولأن هذا النفط هو منتج المنصة، يجب قياسه بدقة أيضًا: فالعدّاد المالي يحدد كمية ما يبيعه المشغل، وكيفية دفع الإتاوات، وكيفية تقاسم الإنتاج بين الشركاء. لذا فهذه الوحدة هي المكان الذي يتحول فيه عمل المنصة إلى مال، وتُراقب دقتها وجاهزيتها عن كثب كأي نظام أمان."
   ],
   [
    "The unit has two parts. The pumping part holds duty and standby centrifugal pumps on baseplates, each with an Ex motor, a coupling and guard, mechanical seals with a seal-support system, a suction strainer and a check valve on the discharge. Booster pumps may feed the main pumps. The metering part is a skid with parallel meter runs, flow conditioners, ultrasonic, Coriolis or turbine meters, a prover loop or master meter to check them, sampling equipment and a flow computer. Valves, transmitters and walkways complete the layout.",
    "للوحدة جزءان. يضم جزء الضخ مضخات طاردة مركزية عاملة واحتياطية على قواعد، لكل منها محرك Ex، وقارنة وواقٍ، وموانع تسرب ميكانيكية مع نظام دعم لها، ومصفاة سحب، وصمام عدم رجوع على جهة الطرد. وقد تغذي مضخات تعزيز المضخات الرئيسية. وجزء القياس منصة بخطوط عدّادات متوازية، ومكيّفات تدفق، وعدّادات فوق صوتية أو كوريوليس أو توربينية، وحلقة معايرة أو عدّاد مرجعي للتحقق منها، ومعدات أخذ عينات، وحاسوب تدفق. وتكمل الصمامات وأجهزة الإرسال والممرات التخطيط."
   ],
   [
    "Oil flows from the suction header through the strainer into the pump. The rotating impeller accelerates it, and the volute converts that speed into pressure; the check valve then stops any reverse flow when a pump stops. A minimum-flow line protects the pump if the outlet is restricted. One pump runs while the other stands by, and they swap for maintenance. Downstream, the oil passes through the meter runs; the flow computer converts the meter signal into a corrected volume, and at intervals the meters are proved against the prover to confirm their accuracy.",
    "يتدفق النفط من مجمّع السحب عبر المصفاة إلى المضخة. فيسرّعه الدوار، ويحوّل الغلاف الحلزوني هذه السرعة إلى ضغط؛ ثم يمنع صمام عدم الرجوع أي تدفق عكسي عند توقف المضخة. ويحمي خط الحد الأدنى للتدفق المضخة إذا تقيد المخرج. تعمل مضخة بينما تقف الأخرى احتياطًا، وتتبادلان للصيانة. وبعد ذلك يمر النفط عبر خطوط العدّادات؛ فيحوّل حاسوب التدفق إشارة العدّاد إلى حجم مصحح، وعلى فترات تُعاير العدّادات مقابل حلقة المعايرة لتأكيد دقتها."
   ],
   [
    "Stabilised oil arrives from the Separation: inlet and test separators, together with the oil recovered by Produced water treatment. After pumping and metering it leaves the platform through the export pipeline toward the tank farm and product terminal on shore. Pressure relief and drains go to the closed drain system and the Flare boom. Motor power comes from the motor control centres and variable speed drives in the Switchgear room (LER) and control room, and the flow computer sends its fiscal data there for reporting.",
    "يصل النفط المثبت من قسم الفصل: فواصل المدخل والاختبار، مع النفط المستعاد بواسطة معالجة المياه المنتجة. وبعد الضخ والقياس يغادر المنصة عبر خط أنابيب التصدير نحو مستودع الخزانات ومحطة المنتجات على الشاطئ. ويذهب تنفيس الضغط والتصريفات إلى نظام التصريف المغلق وذراع الشعلة. وتأتي كهرباء المحركات من مراكز التحكم في المحركات ومحركات السرعة المتغيرة في غرفة المفاتيح الكهربائية (LER) وغرفة التحكم، ويرسل حاسوب التدفق بياناته المالية إليها لإعداد التقارير."
   ],
   [
    "The export pumps empty the separators of oil; without them, oil levels rise and the inlet must be throttled or shut. They are the last link between all the platform's processing and its customers. If they stop, the separators fill, the wells are cut back, and gas production may also fall because oil and gas come out of the same wells. A metering fault is different: oil can sometimes still flow under agreed backup procedures, but commercial disputes follow if the figures are uncertain.",
    "تُفرغ مضخات التصدير الفواصل من النفط؛ وبدونها ترتفع مستويات النفط ويجب خنق المدخل أو إغلاقه. وهي الحلقة الأخيرة بين كل معالجة المنصة وعملائها. وإذا توقفت تمتلئ الفواصل، ويُقلَّص إنتاج الآبار، وقد ينخفض إنتاج الغاز أيضًا لأن النفط والغاز يخرجان من الآبار نفسها. أما عطل القياس فمختلف: إذ يمكن أحيانًا أن يستمر تدفق النفط وفق إجراءات احتياطية متفق عليها، لكن نزاعات تجارية تتبع إذا كانت الأرقام غير مؤكدة."
   ],
   [
    "The pumps sit outdoors in a row on the production deck, close to the separators to keep suction lines short, with motors facing a maintenance aisle and the control stations at the motor ends. The meter skid stands beside them near the export riser. Pump seals and the many flanges of the meter runs can release gas in normal operation, so the area is Zone 1 with IIA gas and a T3 limit. Motors are typically Ex d or Ex e, the control stations Ex d or Ex de, and the meters and transmitters Ex i or Ex d.",
    "تقع المضخات في الهواء الطلق في صف على سطح الإنتاج، قريبة من الفواصل لتقصير خطوط السحب، مع محركات تواجه ممر صيانة ومحطات تحكم عند أطراف المحركات. وتقف منصة العدّادات بجوارها قرب أنبوب التصدير الصاعد. ويمكن أن تطلق موانع تسرب المضخات وشفاه خطوط العدّادات الكثيرة غازًا في التشغيل العادي، لذا فالمنطقة منطقة 1 بغاز IIA وحد T3. والمحركات عادة Ex d أو Ex e، ومحطات التحكم Ex d أو Ex de، والعدّادات وأجهزة الإرسال Ex i أو Ex d."
   ],
   [
    "The register gives this unit typically 4 local control stations, one at each pump motor, with start, a lockable stop and often an ammeter and local or remote selector. Two power junction boxes feed lighting and small power, and 4 instrument junction boxes collect the meter, seal and vibration signals. Eight Ex luminaires and 2 emergency or escape lights light the pump row and meter skid. About 60 metres of cable ladder bring motor and control cables from the switchgear room, and some 30 Ex cable glands seal the entries.",
    "يخصص السجل لهذه الوحدة عادة 4 محطات تحكم محلية، واحدة عند كل محرك مضخة، فيها زر تشغيل، وزر إيقاف قابل للقفل، وغالبًا مقياس تيار ومفتاح اختيار محلي أو بعيد. ويغذي صندوقا توصيل للقدرة الإنارة والقدرة الصغيرة، وتجمع 4 صناديق توصيل للأجهزة إشارات العدّادات وموانع التسرب والاهتزاز. وتضيء 8 مصابيح Ex ومصباحا طوارئ أو هروب صف المضخات ومنصة العدّادات. ويجلب نحو 60 مترًا من سلالم الكابلات كابلات المحركات والتحكم من غرفة المفاتيح، ونحو 30 جلبة كابلات Ex تحكم إغلاق المداخل."
   ]
  ],
  "ex": [
   "Each export pump brings a Zone 1 control station, glands and an Ex motor, and fiscal metering adds intrinsically safe instrument loops, a steady mix for stations, junction boxes and IS interfaces.",
   "تجلب كل مضخة تصدير محطة تحكم للمنطقة 1 وجلبات ومحرك Ex، ويضيف القياس المالي دوائر أجهزة آمنة ذاتيًا، وهو مزيج ثابت من المحطات وصناديق التوصيل وواجهات الأمان الذاتي."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offprod-gtg",
  "fac": "offprod",
  "unit": "gtg",
  "track": "og",
  "t": [
   "The gas turbine generators, in depth",
   "المولدات التوربينية الغازية، بتعمق"
  ],
  "lead": [
   "Two to four turbine generators burn the platform's own gas to make the electricity for the whole offshore complex, each in an acoustic enclosure with its own fire and gas protection.",
   "يحرق مولدان إلى أربعة مولدات توربينية غاز المنصة نفسه لإنتاج الكهرباء لكامل المجمع البحري، كل منها في حاوية عازلة للصوت بحمايتها الخاصة من الحريق والغاز."
  ],
  "p": [
   [
    "An offshore complex has no grid connection in most cases, so it must generate its own electricity; a typical production platform is self-sufficient in energy. The gas turbine generators are its power station. The register describes typically two to four sets of 10 to 25 MW each. They supply the compressors, pumps, lighting, living quarters and the subsea cables to the wellhead platforms. Using the field's own gas as fuel avoids shipping fuel offshore, which is why turbines, rather than diesel engines, are the normal choice for main power.",
    "لا يرتبط المجمع البحري بشبكة كهرباء في معظم الحالات، لذا يجب أن يولد كهرباءه بنفسه؛ فمنصة الإنتاج النموذجية مكتفية ذاتيًا بالطاقة. والمولدات التوربينية الغازية هي محطة الكهرباء فيها. ويصف السجل عادة مجموعتين إلى أربع مجموعات بقدرة 10 إلى 25 ميغاواط لكل منها. وهي تغذي الضواغط والمضخات والإنارة وأماكن المعيشة والكابلات البحرية إلى منصات رؤوس الآبار. واستخدام غاز الحقل نفسه وقودًا يغني عن نقل الوقود إلى البحر، ولهذا تكون التوربينات، لا محركات الديزل، الخيار المعتاد للكهرباء الرئيسية."
   ],
   [
    "Each set has a gas turbine, a gearbox where needed and a generator on a common base, inside an acoustic enclosure. The turbine core is a compressor, a combustor and a turbine. Around it are an air intake with filters above the enclosure, an exhaust stack, a lube oil system with pumps and coolers, a fuel gas skid with shutoff valves, a starter, enclosure ventilation fans and heaters, and a dedicated fire and gas system with detectors and an extinguishing agent. Aeroderivative turbines, based on aircraft engines, are often chosen offshore because they are lighter.",
    "لكل مجموعة توربين غازي، وعلبة تروس عند الحاجة، ومولد على قاعدة مشتركة داخل حاوية عازلة للصوت. ولب التوربين ضاغط وغرفة احتراق وتوربين. وحوله مأخذ هواء بمرشحات فوق الحاوية، ومدخنة عادم، ونظام زيت تزليق بمضخات ومبردات، ومنصة غاز وقود بصمامات إغلاق، وبادئ تشغيل، ومراوح تهوية وسخانات للحاوية، ونظام حريق وغاز مخصص بكواشف ومادة إطفاء. وكثيرًا ما تُختار في البحر التوربينات المشتقة من محركات الطائرات لأنها أخف وزنًا."
   ],
   [
    "The turbine follows the Brayton cycle. Air is drawn through the filters and compressed; fuel gas is burned in the compressed air at nearly constant pressure; the hot gas expands through the turbine, which drives both the compressor and, through the shaft, the generator. The exhaust leaves through the stack. The generator produces alternating current that is synchronised and connected to the main switchboard. When one set trips, the others pick up the load, and load shedding disconnects less important consumers if total demand exceeds what remains available.",
    "يتبع التوربين دورة برايتون. يُسحب الهواء عبر المرشحات ويُضغط؛ ويُحرق غاز الوقود في الهواء المضغوط عند ضغط شبه ثابت؛ ويتمدد الغاز الساخن عبر التوربين الذي يدير الضاغط، ويدير عبر العمود المولد أيضًا. ويخرج العادم عبر المدخنة. وينتج المولد تيارًا مترددًا يُزامَن ويُوصل بلوحة المفاتيح الرئيسية. وعندما تتوقف مجموعة تتحمل الأخرى الحمل، ويفصل نظام تخفيف الأحمال المستهلكين الأقل أهمية إذا تجاوز إجمالي الطلب ما بقي متاحًا."
   ],
   [
    "Fuel gas comes from Gas compression and dehydration, conditioned and reduced in pressure on the fuel gas skid; diesel is often kept as a backup fuel. Air enters from the intake and exhaust leaves to the atmosphere. Electrical output goes to the main switchboard in the Switchgear room (LER) and control room, and from there to every unit: Separation: inlet and test separators, the compressors, Produced water treatment, the Export pumps and metering and the Pedestal cranes. Relief from the fuel gas system goes to the Flare boom.",
    "يأتي غاز الوقود من ضغط الغاز وتجفيفه، مُعالجًا ومخفض الضغط على منصة غاز الوقود؛ وكثيرًا ما يُحتفظ بالديزل وقودًا احتياطيًا. ويدخل الهواء من المأخذ ويخرج العادم إلى الجو. ويذهب الخرج الكهربائي إلى لوحة المفاتيح الرئيسية في غرفة المفاتيح الكهربائية (LER) وغرفة التحكم، ومنها إلى كل وحدة: قسم الفصل: فواصل المدخل والاختبار، والضواغط، ومعالجة المياه المنتجة، ومضخات التصدير والقياس، والرافعات القاعدية. ويذهب تنفيس نظام غاز الوقود إلى ذراع الشعلة."
   ],
   [
    "Every electrically driven unit on the complex depends on these generators, including the wellhead platforms fed by subsea cable and the living quarters. Their fuel in turn depends on the process: a circular dependency that requires careful start-up with diesel. If one generator trips, spare capacity normally covers the load. If all stop, the platform blacks out: process units shut down, the emergency generator starts to keep safety systems, lighting and communications alive, and production stops until main power is restored.",
    "تعتمد كل وحدة تعمل بالكهرباء في المجمع على هذه المولدات، بما فيها منصات رؤوس الآبار المغذاة بالكابل البحري وأماكن المعيشة. ووقودها بدوره يعتمد على العملية: اعتماد دائري يتطلب بدء تشغيل حذرًا بالديزل. وإذا توقف مولد واحد تغطي السعة الاحتياطية الحمل عادة. وإذا توقفت كلها تنقطع الكهرباء عن المنصة: تتوقف وحدات المعالجة، ويبدأ مولد الطوارئ لإبقاء أنظمة الأمان والإنارة والاتصالات عاملة، ويتوقف الإنتاج حتى تعود الكهرباء الرئيسية."
   ],
   [
    "The generators sit in a module on the upper deck, away from the wellbay and separators, with air intakes placed where gas is least likely and exhausts pointed away from the helideck. The register treats the unit as indoor, inside acoustic enclosures, and classifies it Zone 2, because the fuel gas piping inside the enclosure could leak abnormally. Ventilation dilutes any leak and gas detectors shut off the fuel. Equipment inside and around the enclosure must suit at least Zone 2, IIA, T3; ventilation fans and lighting are often Ex ec or Ex e, and some specifications ask for Ex d.",
    "تقع المولدات في وحدة على السطح العلوي، بعيدًا عن منطقة الآبار والفواصل، مع مآخذ هواء في أماكن يقل فيها احتمال الغاز، ومداخن موجهة بعيدًا عن مهبط المروحيات. ويعامل السجل الوحدة على أنها داخلية، ضمن حاويات عازلة للصوت، ويصنفها منطقة 2، لأن أنابيب غاز الوقود داخل الحاوية قد تتسرب بشكل غير عادي. وتخفف التهوية أي تسرب، وتقطع كواشف الغاز الوقود. ويجب أن تناسب المعدات داخل الحاوية وحولها المنطقة 2 على الأقل، IIA، T3؛ وتكون مراوح التهوية والإنارة غالبًا Ex ec أو Ex e، وتطلب بعض المواصفات Ex d."
   ],
   [
    "The register gives this unit typically 4 local control stations for auxiliaries such as lube oil pumps, enclosure fans and the starter. Four power junction boxes distribute the auxiliary supplies, which come from an essential board backed by the emergency generator, and 6 instrument junction boxes gather temperature, vibration and fire and gas signals. Twelve Ex luminaires and 3 emergency or escape lights light the enclosures and access ways, and 2 Ex socket outlets serve maintenance. About 120 metres of cable ladder and some 50 Ex cable glands complete the installation.",
    "يخصص السجل لهذه الوحدة عادة 4 محطات تحكم محلية للمعدات المساعدة مثل مضخات زيت التزليق ومراوح الحاوية وبادئ التشغيل. وتوزع 4 صناديق توصيل للقدرة التغذيات المساعدة، التي تأتي من لوحة أساسية مدعومة بمولد الطوارئ، وتجمع 6 صناديق توصيل للأجهزة إشارات الحرارة والاهتزاز والحريق والغاز. وتضيء 12 مصباح Ex و3 مصابيح طوارئ أو هروب الحاويات وممرات الوصول، ويخدم مقبسا Ex الصيانة. ويكمل التركيبَ نحو 120 مترًا من سلالم الكابلات ونحو 50 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "Turbine packages carry Ex fans, lighting, junction boxes and stations inside classified enclosures; turbine packagers and the platform builder are both buyers, usually to Zone 2 IIA T3 or better.",
   "تحمل حزم التوربينات مراوح وإنارة وصناديق توصيل ومحطات من نوع Ex داخل حاويات مصنفة؛ ومجمّعو حزم التوربينات وباني المنصة كلاهما مشترٍ، عادة للمنطقة 2 بتصنيف IIA T3 أو أعلى."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offprod-flare",
  "fac": "offprod",
  "unit": "flare",
  "track": "og",
  "t": [
   "The flare boom, in depth",
   "ذراع الشعلة، بتعمق"
  ],
  "lead": [
   "The flare boom burns, safely and away from the platform, the gas that must be released during upsets, maintenance and emergencies.",
   "يحرق ذراع الشعلة، بأمان وبعيدًا عن المنصة، الغاز الذي يجب تحريره أثناء الاضطرابات والصيانة والطوارئ."
  ],
  "p": [
   [
    "Every pressure vessel on the platform is protected by relief valves, and every section of plant can be blown down in an emergency. That gas has to go somewhere safe. The flare boom is that place: a long structure angled out from the platform that carries the gas to a tip where it is burned. Flares on offshore installations serve start-up, maintenance, testing, safety and emergency needs. The flare is therefore not a production unit but the platform's last safety outlet, and it must be ready at every moment.",
    "كل وعاء ضغط على المنصة محمي بصمامات تنفيس، وكل قسم من المعمل يمكن تفريغه في الطوارئ. ويجب أن يذهب ذلك الغاز إلى مكان آمن. وذراع الشعلة هو هذا المكان: بنية طويلة مائلة إلى خارج المنصة تحمل الغاز إلى رأس يُحرق فيه. وتخدم الشعل في المنشآت البحرية احتياجات بدء التشغيل والصيانة والاختبار والأمان والطوارئ. فالشعلة إذن ليست وحدة إنتاج، بل منفذ الأمان الأخير للمنصة، ويجب أن تكون جاهزة في كل لحظة."
   ],
   [
    "The unit begins with the relief and blowdown headers that collect gas from all over the platform. They lead to a knock-out drum, a vessel that catches liquid before it reaches the flame, with pumps to return that liquid. A water seal drum may follow, preventing the flame from flashing back down the system. The gas then travels along the boom, a lattice steel structure, to the flare tip. At the tip are pilot burners that burn continuously, an ignition system to relight them, and on the boom aviation obstruction lights.",
    "تبدأ الوحدة بمجمّعات التنفيس والتفريغ التي تجمع الغاز من أنحاء المنصة. وتقود إلى وعاء فصل السوائل، الذي يلتقط السائل قبل وصوله إلى اللهب، مع مضخات لإعادة هذا السائل. وقد يليه وعاء ختم مائي يمنع اللهب من الارتداد نزولًا في النظام. ثم ينتقل الغاز على طول الذراع، وهو بنية فولاذية شبكية، إلى رأس الشعلة. وعند الرأس شعلات دليلية تحترق باستمرار، ونظام إشعال لإعادة إشعالها، وعلى الذراع أضواء تحذير للطيران."
   ],
   [
    "When a relief valve lifts or blowdown valves open, gas rushes into the headers and on to the knock-out drum, where it slows and drops any liquid. The dry gas passes the seal and travels up the boom to the tip. There the pilots, which always burn a small amount of fuel gas so they are ready, ignite it at once. A small continuous purge keeps air out of the headers between releases. Liquids collected in the drum are pumped back to the process. If a pilot goes out, the ignition system relights it and an alarm alerts the control room.",
    "عندما يرتفع صمام تنفيس أو تُفتح صمامات التفريغ يندفع الغاز إلى المجمّعات ثم إلى وعاء فصل السوائل، حيث يتباطأ ويُسقط أي سائل. ويمر الغاز الجاف بالختم وينتقل صعودًا على الذراع إلى الرأس. وهناك تشعله فورًا الشعلات الدليلية، التي تحرق دائمًا كمية صغيرة من غاز الوقود كي تبقى جاهزة. ويبقي تطهير صغير مستمر الهواء خارج المجمّعات بين عمليات التحرير. وتُضخ السوائل المجمّعة في الوعاء عائدة إلى العملية. وإذا انطفأت شعلة دليلية يعيد نظام الإشعال إشعالها وينبه إنذار غرفة التحكم."
   ],
   [
    "Gas reaches the flare from relief and blowdown valves on the Risers and pig receivers (cellar deck), the Separation: inlet and test separators, Gas compression and dehydration, Produced water treatment, the Export pumps and metering and the fuel system of the Gas turbine generators. Fuel and purge gas for the pilots come from the fuel gas system. Out of the tip go combustion products to the air. Liquids from the knock-out drum are pumped back to the separators. Pump power and pilot alarms connect to the Switchgear room (LER) and control room.",
    "يصل الغاز إلى الشعلة من صمامات التنفيس والتفريغ في الأنابيب الصاعدة ومستقبلات الكاشطات (السطح السفلي)، وقسم الفصل: فواصل المدخل والاختبار، وضغط الغاز وتجفيفه، ومعالجة المياه المنتجة، ومضخات التصدير والقياس، ونظام وقود المولدات التوربينية الغازية. ويأتي غاز الوقود والتطهير للشعلات الدليلية من نظام غاز الوقود. ومن الرأس تخرج نواتج الاحتراق إلى الهواء. وتُضخ السوائل من وعاء فصل السوائل عائدة إلى الفواصل. وترتبط كهرباء المضخات وإنذارات الشعلات الدليلية بغرفة المفاتيح الكهربائية (LER) وغرفة التحكم."
   ],
   [
    "The flare lets every other process unit run within safe pressure limits, because any excess has a safe escape. During start-up it also takes gas that is not yet fit for export. If the flare system is unavailable, for example because of a blocked header or failed pilots, the platform cannot safely operate pressurised equipment and must shut down until it is restored. A flare that receives large quantities of gas for long periods is also a sign that compression or another unit is not keeping up.",
    "تتيح الشعلة لكل وحدة معالجة أخرى العمل ضمن حدود ضغط آمنة، لأن أي فائض يجد مخرجًا آمنًا. وأثناء بدء التشغيل تأخذ أيضًا الغاز غير الصالح بعد للتصدير. وإذا كان نظام الشعلة غير متاح، مثلًا بسبب انسداد مجمّع أو تعطل الشعلات الدليلية، لا تستطيع المنصة تشغيل المعدات المضغوطة بأمان ويجب أن تتوقف حتى يُعاد. والشعلة التي تستقبل كميات كبيرة من الغاز لفترات طويلة علامة أيضًا على أن الضغط أو وحدة أخرى لا تواكب الإنتاج."
   ],
   [
    "The flare is mounted on a boom angled away from the platform, usually on the side away from the prevailing wind direction relative to the quarters, and its reach is set by how much heat radiation people and equipment can tolerate. The knock-out drum and its pumps sit below on the deck. The register classifies the area Zone 2, IIA, T3: gas is present inside the system, but leaks to the outside are not expected normally. Boom lighting, junction boxes and pump motors therefore need at least Zone 2 protection such as Ex ec, with Ex d or Ex e also used.",
    "تُركَّب الشعلة على ذراع مائل بعيدًا عن المنصة، عادة على الجانب البعيد عن اتجاه الرياح السائدة بالنسبة إلى أماكن المعيشة، ويُحدَّد امتداده بمقدار الإشعاع الحراري الذي يتحمله الأفراد والمعدات. ويقع وعاء فصل السوائل ومضخاته في الأسفل على السطح. ويصنف السجل المنطقة منطقة 2، IIA، T3: فالغاز موجود داخل النظام، لكن التسرب إلى الخارج غير متوقع عادة. لذا تحتاج إنارة الذراع وصناديق التوصيل ومحركات المضخات إلى حماية المنطقة 2 على الأقل مثل Ex ec، مع استخدام Ex d أو Ex e أيضًا."
   ],
   [
    "The register gives the flare area typically 4 Ex luminaires along the boom walkway and at the knock-out drum, and 2 emergency or escape lights for anyone working on the boom. Two power junction boxes feed the lighting, drum pump motors and heat tracing, while 2 instrument junction boxes collect pilot flame detection, drum level and ignition signals. About 60 metres of cable ladder run along the boom, a long run for so few items, and around 12 Ex cable glands seal the connections. Work on the boom is only done under permit when flaring is low.",
    "يخصص السجل لمنطقة الشعلة عادة 4 مصابيح Ex على ممر الذراع وعند وعاء فصل السوائل، ومصباحي طوارئ أو هروب لمن يعمل على الذراع. ويغذي صندوقا توصيل للقدرة الإنارة ومحركات مضخات الوعاء والتتبع الحراري، بينما يجمع صندوقا توصيل للأجهزة إشارات كشف لهب الشعلات الدليلية ومستوى الوعاء والإشعال. ويمتد نحو 60 مترًا من سلالم الكابلات على طول الذراع، وهو مسار طويل لبنود قليلة، ونحو 12 جلبة كابلات Ex تحكم إغلاق الوصلات. ولا يُعمل على الذراع إلا بتصريح عندما يكون الحرق منخفضًا."
   ]
  ],
  "ex": [
   "Flare items face heat as well as salt, so heat-tolerant Ex luminaires, cable and glands with suitable temperature ratings are the supplier's differentiator, besides Zone 2 IIA T3 certification.",
   "تواجه بنود الشعلة الحرارة إضافة إلى الملح، لذا فالمصابيح والكابلات والجلبات من نوع Ex المتحملة للحرارة بتصنيفات حرارة مناسبة هي ما يميز المورد، إلى جانب اعتماد المنطقة 2 بتصنيف IIA T3."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offprod-crane",
  "fac": "offprod",
  "unit": "crane",
  "track": "og",
  "t": [
   "The pedestal cranes, in depth",
   "الرافعات القاعدية، بتعمق"
  ],
  "lead": [
   "Two pedestal cranes, with Ex cab equipment and floodlights, lift every load that comes to or leaves the production platform by supply boat.",
   "ترفع رافعتان قاعديتان، بمعدات كابينة وكشافات من نوع Ex، كل حمل يصل إلى منصة الإنتاج أو يغادرها بقارب الإمداد."
  ],
  "p": [
   [
    "A production platform consumes a steady stream of supplies: chemicals, spare parts, food for any crew aboard, tools and equipment for maintenance campaigns, and containers of waste going back to shore. All of it travels by supply vessel, and the pedestal cranes are what move it between the vessel and the deck, and around the platform itself. The register gives a typical production platform two cranes, so that lifting can continue when one is under maintenance, and so loads can be handled on both sides of the installation.",
    "تستهلك منصة الإنتاج تدفقًا ثابتًا من الإمدادات: كيماويات، وقطع غيار، وطعام لأي طاقم على متنها، وأدوات ومعدات لحملات الصيانة، وحاويات نفايات عائدة إلى الشاطئ. ينتقل كل ذلك بسفينة الإمداد، والرافعات القاعدية هي ما ينقله بين السفينة والسطح، وفي أرجاء المنصة نفسها. ويخصص السجل لمنصة الإنتاج النموذجية رافعتين، كي يستمر الرفع عندما تكون إحداهما في الصيانة، وكي تُناول الأحمال على جانبي المنشأة."
   ],
   [
    "Each crane stands on a tall pedestal welded into the deck structure. Above the slewing bearing is the crane house with the drive machinery, often an electric motor driving a hydraulic power pack, or in some designs a diesel engine. A lattice or box boom carries the main and auxiliary hoist ropes. The operator sits in a cab with controls, a load moment indicator, a radio and windows that look down to the boat. The cab carries Ex-rated electrical equipment, and floodlights on the boom light the boat deck and the laydown areas.",
    "تقف كل رافعة على قاعدة عالية ملحومة في هيكل السطح. وفوق محمل الدوران بيت الرافعة الذي يضم آلات الإدارة، وهي غالبًا محرك كهربائي يدير وحدة قدرة هيدروليكية، أو محرك ديزل في بعض التصاميم. ويحمل ذراع شبكي أو صندوقي حبال الرفع الرئيسية والمساعدة. ويجلس المشغل في كابينة بها أدوات التحكم، ومؤشر عزم الحمل، وجهاز لاسلكي، ونوافذ تطل على القارب. وتحمل الكابينة معدات كهربائية مصنفة Ex، وتضيء الكشافات على الذراع سطح القارب ومناطق التنزيل."
   ],
   [
    "Before lifting, the operator checks the weather, starts the power unit from the cab and agrees the lift by radio with the deck crew and the vessel. The boom is luffed and slewed over the supply vessel, the hook lowered, and the load attached by the vessel's crew. The operator times the hoist with the swell to lift the load clear quickly, then slews and lands it on the platform's laydown. The load moment indicator continuously compares the load and radius with the crane's rating and stops motions that would overload it.",
    "قبل الرفع يتحقق المشغل من الطقس، ويشغل وحدة القدرة من الكابينة، ويتفق على الرفعة باللاسلكي مع طاقم السطح والسفينة. ثم يُغيَّر ميل الذراع ويُدار فوق سفينة الإمداد، ويُخفض الخطاف، ويربط طاقم السفينة الحمل. ويوقّت المشغل الرفع مع حركة الموج ليرفع الحمل بعيدًا بسرعة، ثم يديره وينزله في منطقة التنزيل على المنصة. ويقارن مؤشر عزم الحمل باستمرار الحمل ونصف القطر بتصنيف الرافعة، ويوقف الحركات التي قد تحمّلها فوق طاقتها."
   ],
   [
    "Through the cranes flow loads, not fluids. Chemicals arrive for Produced water treatment and Gas compression and dehydration; spares for the Export pumps and metering and the Gas turbine generators; pigs and tools for the Risers and pig receivers (cellar deck); and parts for the Separation: inlet and test separators. Used equipment and waste go back to the vessel. Electrical power for the crane motors, cab and floodlights comes from the switchboards in the Switchgear room (LER) and control room, and an emergency stop signal links to the platform safety system.",
    "تتدفق عبر الرافعات أحمال لا موائع. فتصل الكيماويات لمعالجة المياه المنتجة ولضغط الغاز وتجفيفه؛ وقطع الغيار لمضخات التصدير والقياس وللمولدات التوربينية الغازية؛ والكاشطات والأدوات للأنابيب الصاعدة ومستقبلات الكاشطات (السطح السفلي)؛ والقطع لقسم الفصل: فواصل المدخل والاختبار. وتعود المعدات المستعملة والنفايات إلى السفينة. وتأتي كهرباء محركات الرافعة والكابينة والكشافات من لوحات المفاتيح في غرفة المفاتيح الكهربائية (LER) وغرفة التحكم، وترتبط إشارة إيقاف طارئ بنظام أمان المنصة."
   ],
   [
    "Every unit relies on the cranes for maintenance and supply, even though none relies on them to keep running minute by minute. Chemical stocks for water treatment and dehydration, filter elements for the turbines and spare parts for pumps all come up by crane. With one crane out of service the other usually copes, at the cost of slower operations. With both down, supply stops, stocks run low and repairs wait, which can eventually force units to stop for lack of chemicals or parts.",
    "تعتمد كل وحدة على الرافعات في الصيانة والإمداد، وإن كانت لا تعتمد عليها لتستمر في العمل دقيقة بدقيقة. فمخزون الكيماويات لمعالجة الماء والتجفيف، وعناصر المرشحات للتوربينات، وقطع غيار المضخات، كلها تصعد بالرافعة. ومع خروج رافعة واحدة من الخدمة تتدبر الأخرى الأمر عادة، على حساب بطء العمليات. ومع تعطل الاثنتين يتوقف الإمداد، وتنخفض المخزونات، وتنتظر الإصلاحات، ما قد يجبر الوحدات في النهاية على التوقف لنقص الكيماويات أو القطع."
   ],
   [
    "The cranes stand outdoors at the platform edges facing the boat approach, positioned so their working radius covers the laydown areas and the sea, and so that loads do not pass over the process equipment where avoidable. Because they are at the edges and above the process, their area is Zone 2, IIA, T3, though the crane may swing into Zone 1 airspace. The cab equipment, motors, floodlights and junction boxes must suit Zone 2 as a minimum: non-sparking Ex ec types are acceptable, and Ex d or Ex e items are widely used.",
    "تقف الرافعات في الهواء الطلق عند حواف المنصة المواجهة لطريق اقتراب القوارب، وموضوعة بحيث يغطي نطاق عملها مناطق التنزيل والبحر، وبحيث لا تمر الأحمال فوق معدات المعالجة حيث أمكن تجنب ذلك. ولأنها عند الحواف وفوق العملية فمنطقتها منطقة 2، IIA، T3، وإن كانت الرافعة قد تتأرجح في فضاء المنطقة 1. ويجب أن تناسب معدات الكابينة والمحركات والكشافات وصناديق التوصيل المنطقة 2 كحد أدنى: تُقبل أنواع Ex ec غير المولّدة للشرر، وتُستخدم بنود Ex d أو Ex e على نطاق واسع."
   ],
   [
    "For each crane the register gives typically 1 multi-function control station, in or beside the cab, for starting the power unit and stopping the crane in an emergency. Two power junction boxes take the incoming supply at the pedestal and distribute it to the motor and lighting. Four Ex floodlights on the boom and crane house light the vessel deck and laydown for night lifting, and 2 Ex luminaires light the pedestal ladder and access. About 30 metres of cable ladder and some 12 Ex cable glands connect the crane to the platform supply.",
    "لكل رافعة يخصص السجل عادة محطة تحكم واحدة متعددة الوظائف، في الكابينة أو بجوارها، لتشغيل وحدة القدرة وإيقاف الرافعة في الطوارئ. ويستقبل صندوقا توصيل للقدرة التغذية الواردة عند القاعدة ويوزعانها على المحرك والإنارة. وتضيء 4 كشافات Ex على الذراع وبيت الرافعة سطح السفينة ومنطقة التنزيل للرفع الليلي، ويضيء مصباحا Ex سلم القاعدة وممر الوصول. ويربط نحو 30 مترًا من سلالم الكابلات ونحو 12 جلبة كابلات Ex الرافعة بتغذية المنصة."
   ]
  ],
  "ex": [
   "Cranes are bought complete from crane makers, so Ex floodlights, stations and boxes for Zone 2 marine duty are best offered to those manufacturers as well as to the operator for replacements.",
   "تُشترى الرافعات كاملة من مصنعيها، لذا يُفضَّل عرض كشافات ومحطات وصناديق Ex لخدمة بحرية في المنطقة 2 على هؤلاء المصنعين وعلى المشغل أيضًا لقطع الاستبدال."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offprod-lers",
  "fac": "offprod",
  "unit": "lers",
  "track": "og",
  "t": [
   "The switchgear room and control room, in depth",
   "غرفة المفاتيح الكهربائية وغرفة التحكم، بتعمق"
  ],
  "lead": [
   "Pressurised rooms hold the switchboards, motor control centres, drives, UPS and the control system that power and run the whole production platform.",
   "تضم غرف مضغوطة لوحات المفاتيح ومراكز التحكم في المحركات ومحركات السرعة المتغيرة ونظام UPS ونظام التحكم التي تغذي منصة الإنتاج كلها وتشغلها."
  ],
  "p": [
   [
    "The generators make the power, but it must be divided, switched and protected before any motor or light can use it, and the process must be watched and controlled from one place. The local equipment room (LER) and control room do both. The switchgear distributes electricity to every consumer on the platform and to the wellhead platforms beyond; the control system reads every instrument, runs the control loops and executes shutdowns. These rooms are kept as safe areas so that ordinary electrical equipment, which would be a source of ignition outside, can be used inside.",
    "تنتج المولدات الكهرباء، لكن يجب تقسيمها وتحويلها وحمايتها قبل أن يستخدمها أي محرك أو مصباح، ويجب مراقبة العملية والتحكم فيها من مكان واحد. وغرفة المعدات المحلية (LER) وغرفة التحكم تقومان بالأمرين. فالمفاتيح الكهربائية توزع الكهرباء على كل مستهلك في المنصة وعلى منصات رؤوس الآبار البعيدة؛ ونظام التحكم يقرأ كل جهاز، ويشغّل حلقات التحكم، وينفذ الإيقافات. وتُبقى هذه الغرف مناطق آمنة كي تُستخدم في داخلها المعدات الكهربائية العادية، التي ستكون مصدر اشتعال في الخارج."
   ],
   [
    "The switchgear room contains medium-voltage switchboards fed by the generators, transformers, low-voltage switchboards or power control centres, motor control centres with a drawer or starter for each motor, and variable speed drives for large pumps and compressors. Uninterruptible power supplies with batteries feed the control and safety systems. The control room houses the operator consoles of the distributed control system, the safety instrumented system and the fire and gas panels, with marshalling cabinets behind them. HVAC units and pressurisation fans keep both rooms cool and gas-free.",
    "تضم غرفة المفاتيح لوحات مفاتيح متوسطة الجهد تغذيها المولدات، ومحولات، ولوحات مفاتيح منخفضة الجهد أو مراكز تحكم في القدرة، ومراكز تحكم في المحركات بدرج أو بادئ لكل محرك، ومحركات سرعة متغيرة للمضخات والضواغط الكبيرة. وتغذي مصادر التغذية غير المنقطعة ببطارياتها أنظمة التحكم والأمان. وتضم غرفة التحكم شاشات المشغلين لنظام التحكم الموزع، ونظام الأمان الآلي، ولوحات الحريق والغاز، مع خزائن التجميع خلفها. وتبقي وحدات التكييف ومراوح الضغط الغرفتين باردتين وخاليتين من الغاز."
   ],
   [
    "Generator output enters the main switchboard, where breakers connect it to busbars. Transformers step it down to low voltage, and outgoing feeders run to the motor control centres and distribution boards; each feeder has protection that trips it on a fault, so one failure does not black out the platform. In the control room, field signals arrive through the marshalling to the control system, which adjusts valves and starts or stops motors through the motor control centres. The safety system works independently, closing shutdown valves and tripping equipment when it detects a dangerous condition.",
    "يدخل خرج المولدات لوحة المفاتيح الرئيسية، حيث تصله القواطع بقضبان التوزيع. وتخفض المحولات الجهد إلى منخفض، وتمتد مغذيات خارجة إلى مراكز التحكم في المحركات ولوحات التوزيع؛ ولكل مغذٍ حماية تفصله عند العطل، فلا يطفئ عطل واحد المنصة كلها. وفي غرفة التحكم تصل الإشارات الميدانية عبر أطراف التجميع إلى نظام التحكم، الذي يضبط الصمامات ويشغل المحركات أو يوقفها عبر مراكز التحكم في المحركات. ويعمل نظام الأمان باستقلال، فيغلق صمامات الإيقاف ويوقف المعدات عندما يكتشف حالة خطرة."
   ],
   [
    "Power comes in from the Gas turbine generators and, on a blackout, from the emergency generator. It goes out to every consumer: the pumps of Separation: inlet and test separators, the auxiliaries and drives of Gas compression and dehydration, the skid of Produced water treatment, the Export pumps and metering, the Pedestal cranes, the Flare boom's pumps and lights, and the Risers and pig receivers (cellar deck). Signals flow in from all these units and commands flow back. Data also go to shore and to the wellhead platforms by fibre and radio.",
    "تدخل الكهرباء من المولدات التوربينية الغازية، وعند الانقطاع من مولد الطوارئ. وتخرج إلى كل مستهلك: مضخات قسم الفصل: فواصل المدخل والاختبار، والمعدات المساعدة ومحركات ضغط الغاز وتجفيفه، ومنصة معالجة المياه المنتجة، ومضخات التصدير والقياس، والرافعات القاعدية، ومضخات ذراع الشعلة وأضوائه، والأنابيب الصاعدة ومستقبلات الكاشطات (السطح السفلي). وتتدفق الإشارات من كل هذه الوحدات وتعود الأوامر إليها. وتذهب البيانات أيضًا إلى الشاطئ وإلى منصات رؤوس الآبار عبر الألياف واللاسلكي."
   ],
   [
    "These rooms are the platform's nervous system and its power distribution network. No motor runs, no light shines and no process is controlled without them. A fault on one feeder affects one consumer; a loss of the main switchboard stops the whole platform; a failure of the control system's power would lead the safety system to shut the platform in a controlled way. That is why the UPS and battery systems are duplicated and why these rooms are protected against fire and gas more carefully than almost any other space.",
    "هاتان الغرفتان هما الجهاز العصبي للمنصة وشبكة توزيع الكهرباء فيها. فلا يدور محرك، ولا يضيء مصباح، ولا تُضبط عملية بدونهما. والعطل في مغذٍ واحد يؤثر في مستهلك واحد؛ وفقدان لوحة المفاتيح الرئيسية يوقف المنصة كلها؛ وتعطل تغذية نظام التحكم يدفع نظام الأمان إلى إيقاف المنصة بطريقة مضبوطة. ولهذا تكون أنظمة UPS والبطاريات مزدوجة، ولهذا تُحمى هاتان الغرفتان من الحريق والغاز بعناية أكبر من أي مكان آخر تقريبًا."
   ],
   [
    "Space on a platform is tight, so the rooms cannot always be placed far from the process. Instead they are pressurised: fans keep the air inside slightly above outside pressure, taking air from an intake in a gas-free location, so that gas cannot enter, the same principle as an Ex p enclosure applied to a room. Gas detectors at the intake stop the fans and close dampers if gas is detected. Inside, the area is safe and non-hazardous. Doors facing classified decks have airlocks, and equipment mounted outside, such as intake detectors and lights, must suit the zone there.",
    "المساحة على المنصة ضيقة، لذا لا يمكن دائمًا وضع الغرف بعيدًا عن العملية. وبدلًا من ذلك تُضغط: تبقي المراوح الهواء في الداخل أعلى قليلًا من ضغط الخارج، آخذة الهواء من مأخذ في موقع خالٍ من الغاز، فلا يستطيع الغاز الدخول، وهو مبدأ حاوية Ex p نفسه مطبقًا على غرفة. وتوقف كواشف الغاز عند المأخذ المراوح وتغلق المخمدات إذا اكتُشف غاز. وفي الداخل تكون المنطقة آمنة غير خطرة. وللأبواب المواجهة للأسطح المصنفة غرف عازلة، ويجب أن تناسب المعدات المثبتة في الخارج، مثل كواشف المأخذ والمصابيح، المنطقةَ هناك."
   ],
   [
    "The register gives these rooms typically 4 motor control centres, 2 LV switchboards or power control centres, 2 variable speed drives and 2 UPS and battery systems: the heart of the platform's power distribution, all safe-area equipment. It also lists 30 luminaires and 8 emergency or escape lights, which the register records as Ex luminaires; this is a common specification choice so that lights keep working if pressurisation is lost. Some 300 metres of cable tray carry the feeders and signal cables from the rooms out to every unit.",
    "يخصص السجل لهاتين الغرفتين عادة 4 مراكز تحكم في المحركات، ولوحتي مفاتيح منخفضة الجهد أو مركزي تحكم في القدرة، ومحركي سرعة متغيرة، ونظامي UPS وبطاريات: قلب توزيع الكهرباء في المنصة، وكلها معدات منطقة آمنة. ويذكر أيضًا 30 مصباحًا و8 مصابيح طوارئ أو هروب، يسجلها السجل مصابيح Ex؛ وهذا خيار شائع في المواصفات كي تستمر الإنارة إذا فُقد الضغط. ويحمل نحو 300 متر من حوامل الكابلات المغذيات وكابلات الإشارات من الغرفتين إلى كل وحدة."
   ]
  ],
  "ex": [
   "The rooms buy mostly safe-area switchgear, but their Ex lighting, the gas detection and dampers at the intakes, and every outgoing feeder to Ex field equipment make them part of the supplier's scope.",
   "تشتري الغرف في معظمها مفاتيح للمنطقة الآمنة، لكن إنارتها من نوع Ex، وكشف الغاز والمخمدات عند المآخذ، وكل مغذٍ خارج إلى معدات Ex الميدانية، تجعلها ضمن نطاق المورد."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offlq-lq",
  "fac": "offlq",
  "unit": "lq",
  "track": "og",
  "t": [
   "The accommodation block and temporary refuge, in depth",
   "مبنى الإقامة والملجأ المؤقت، بتعمق"
  ],
  "lead": [
   "The accommodation block houses the offshore crew, and its temporary refuge is the protected space where everyone musters and survives while an emergency is brought under control or evacuation is organised.",
   "يؤوي مبنى الإقامة الطاقم البحري، وملجؤه المؤقت هو المكان المحمي الذي يتجمع فيه الجميع ويبقون آمنين ريثما تُحتوى حالة الطوارئ أو يُنظَّم الإخلاء."
  ],
  "p": [
   [
    "Offshore crews live where they work, often for shifts of two weeks, so a complex needs cabins, a galley, offices and recreation space. On larger complexes these are placed on a separate jacket linked by bridge to the production platform, so that people sleep away from the process. This practice was greatly accelerated by the Piper Alpha disaster of 1988, in which 167 people died. Besides daily living, the block contains the temporary refuge: the place where the crew gathers in an emergency and must be able to stay safe until rescue or evacuation.",
    "يعيش الطواقم البحرية حيث يعملون، غالبًا لنوبات مدتها أسبوعان، لذا يحتاج المجمع إلى غرف نوم ومطبخ ومكاتب ومساحات ترفيه. وفي المجمعات الأكبر توضع هذه على هيكل منفصل يتصل بمنصة الإنتاج بجسر، كي ينام الأفراد بعيدًا عن العملية. وقد تسارعت هذه الممارسة كثيرًا بعد كارثة بايبر ألفا عام 1988، التي توفي فيها 167 شخصًا. وإلى جانب الحياة اليومية يضم المبنى الملجأ المؤقت: المكان الذي يتجمع فيه الطاقم في الطوارئ ويجب أن يبقى فيه آمنًا حتى الإنقاذ أو الإخلاء."
   ],
   [
    "The block is a multi-storey steel building. It contains cabins with washrooms, a galley and mess room, laundry, offices, a medical room, recreation rooms and stores. The temporary refuge is usually a designated muster area within it, with walls rated against fire and blast, its own protected ventilation that can be shut off, emergency lighting, communications and a list of personnel on board. The building is served by heating, ventilation and air conditioning plant, a PA/GA system for announcements and alarms, fire detection, and escape routes leading to the lifeboats and helideck.",
    "المبنى بناء فولاذي متعدد الطوابق. يضم غرف نوم بدورات مياه، ومطبخًا وقاعة طعام، ومغسلة، ومكاتب، وغرفة طبية، وغرف ترفيه، ومخازن. والملجأ المؤقت عادة منطقة تجمع محددة داخله، بجدران مصنفة لمقاومة الحريق والانفجار، وتهوية محمية خاصة به يمكن إيقافها، وإنارة طوارئ، واتصالات، وقائمة بالأفراد على المتن. ويخدم المبنى معدات التدفئة والتهوية وتكييف الهواء، ونظام نداء وإنذار للإعلانات والإنذارات، وكشف الحريق، وطرق هروب تقود إلى قوارب النجاة ومهبط المروحيات."
   ],
   [
    "In normal times the block works like a small hotel, with power from the main generators through the living quarters' switchboards. When an alarm sounds, everyone not on emergency duty goes to the temporary refuge, where they are counted against the personnel list. The refuge's ventilation can be closed to keep smoke and gas out, its walls hold back heat and blast for a defined time, and its lighting and communications run on emergency power. From there, the command team decides whether to stay, or to evacuate by helicopter or lifeboat.",
    "في الأوقات العادية يعمل المبنى كفندق صغير، بكهرباء من المولدات الرئيسية عبر لوحات مفاتيح أماكن المعيشة. وعندما يدوي إنذار يذهب كل من ليس في واجب طوارئ إلى الملجأ المؤقت، حيث يُعدّون مقابل قائمة الأفراد. ويمكن إغلاق تهوية الملجأ لإبقاء الدخان والغاز خارجه، وتصد جدرانه الحرارة والانفجار لزمن محدد، وتعمل إنارته واتصالاته على كهرباء الطوارئ. ومن هناك يقرر فريق القيادة البقاء أو الإخلاء بالمروحية أو بقارب النجاة."
   ],
   [
    "People arrive at the block from the Helideck and leave the same way at crew change. Potable water, compressed air and sewage treatment are provided by Utilities: air, nitrogen, potable water. Emergency power comes from the Emergency generator through the Emergency switchboard, UPS and radio room, which also carries PA/GA and telephones. Fire water for sprinklers and hydrants comes from the Fire water pumps. Food and stores are lifted by the Pedestal crane. In an emergency, people flow from the refuge along the escape ways to the Lifeboats and escape routes.",
    "يصل الأفراد إلى المبنى من مهبط المروحيات ويغادرون بالطريق نفسه عند تبديل الطاقم. وتوفر وحدة المرافق: الهواء والنيتروجين ومياه الشرب الماءَ الصالح للشرب والهواء المضغوط ومعالجة مياه الصرف. وتأتي كهرباء الطوارئ من مولد الطوارئ عبر لوحة مفاتيح الطوارئ وUPS وغرفة اللاسلكي، التي تحمل أيضًا النداء والإنذار والهواتف. ويأتي ماء الإطفاء للرشاشات والحنفيات من مضخات ماء الإطفاء. ويُرفع الطعام والمخزون بالرافعة القاعدية. وفي الطوارئ يتدفق الأفراد من الملجأ عبر ممرات الهروب إلى قوارب النجاة وطرق الهروب."
   ],
   [
    "The block is the reason most of this platform's other units exist: the helideck brings its people, the utilities keep them supplied, the emergency generator and fire pumps protect them, and the lifeboats are their last way out. In turn, the crew housed here operate and maintain the production platform. If the block is unusable, for example because of a fire, the crew cannot stay offshore and production must be reduced or stopped. At Piper Alpha, the accommodation block where many workers sheltered was eventually lost, which is why refuge protection became a central lesson.",
    "المبنى هو سبب وجود معظم الوحدات الأخرى في هذه المنصة: فمهبط المروحيات يجلب أفراده، والمرافق تزودهم بما يحتاجون، ومولد الطوارئ ومضخات الإطفاء تحميهم، وقوارب النجاة طريقهم الأخير للخروج. وفي المقابل يشغّل الطاقم المقيم هنا منصة الإنتاج ويصونها. وإذا تعذر استخدام المبنى، مثلًا بسبب حريق، لا يستطيع الطاقم البقاء في البحر ويجب خفض الإنتاج أو إيقافه. وفي بايبر ألفا فُقد في النهاية مبنى الإقامة الذي احتمى فيه كثير من العمال، ولهذا أصبحت حماية الملجأ درسًا محوريًا."
   ],
   [
    "The block stands on its own jacket, or behind a fire and blast wall on smaller platforms, upwind and as far from the process as the layout allows, with the helideck on its roof. It is a safe, non-hazardous area: no process gas is handled there and its HVAC takes air from a gas-free location. Inside, ordinary domestic and industrial equipment is used. However, gas detectors at the air intakes shut the ventilation if gas from the production platform drifts across, and outdoor fittings on the walls facing classified decks may need to suit the zone outside, for example Ex ec or Ex e.",
    "يقف المبنى على هيكله الخاص، أو خلف جدار مقاوم للحريق والانفجار في المنصات الأصغر، في اتجاه الريح وبأبعد ما يسمح به التخطيط عن العملية، مع مهبط المروحيات على سطحه. وهو منطقة آمنة غير خطرة: لا يُتعامل فيه مع غاز العملية، ويأخذ نظام التكييف فيه الهواء من موقع خالٍ من الغاز. وفي الداخل تُستخدم معدات منزلية وصناعية عادية. لكن كواشف الغاز عند مآخذ الهواء توقف التهوية إذا انجرف غاز من منصة الإنتاج، وقد تحتاج التجهيزات الخارجية على الجدران المواجهة للأسطح المصنفة إلى ملاءمة المنطقة في الخارج، مثل Ex ec أو Ex e."
   ],
   [
    "The register gives the block typically 30 luminaires and 20 emergency or escape lights; the high count of escape lights reflects the many corridors and stairs that must stay lit during a blackout. It lists 20 socket outlets and 6 PA/GA loudspeakers for alarms and announcements, plus about 300 metres of cable tray running through the building. The register names the lights and sockets as Ex items, which matches common practice for fittings on outer walls, walkways and the refuge, where they must keep working if gas reaches the platform.",
    "يخصص السجل للمبنى عادة 30 مصباحًا و20 مصباح طوارئ أو هروب؛ ويعكس العدد الكبير لمصابيح الهروب الممرات والسلالم الكثيرة التي يجب أن تبقى مضاءة أثناء الانقطاع. ويذكر 20 مقبسًا و6 مكبرات صوت للنداء والإنذار للإنذارات والإعلانات، إضافة إلى نحو 300 متر من حوامل الكابلات عبر المبنى. ويسمي السجل المصابيح والمقابس بنود Ex، وهو ما يوافق الممارسة الشائعة للتجهيزات على الجدران الخارجية والممرات والملجأ، حيث يجب أن تستمر في العمل إذا وصل الغاز إلى المنصة."
   ]
  ],
  "ex": [
   "Escape lighting and PA/GA loudspeakers in the quarters must stay alive after gas release, so Ex emergency luminaires with long battery autonomy and Ex loudspeakers are the supplier's main offer here.",
   "يجب أن تبقى إنارة الهروب ومكبرات النداء والإنذار في أماكن الإقامة عاملة بعد انطلاق الغاز، لذا فمصابيح الطوارئ من نوع Ex باستقلالية بطاريات طويلة ومكبرات الصوت من نوع Ex هي العرض الرئيسي للمورد هنا."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offlq-heli",
  "fac": "offlq",
  "unit": "heli",
  "track": "og",
  "t": [
   "The helideck, in depth",
   "مهبط المروحيات، بتعمق"
  ],
  "lead": [
   "The helideck on the roof of the quarters is where crews arrive and leave by helicopter, with its own perimeter, floodlights, status lights and foam fire protection.",
   "مهبط المروحيات على سطح مبنى الإقامة هو المكان الذي يصل منه الطاقم ويغادر بالمروحية، وله محيطه وكشافاته وأضواء حالته وحماية بالرغوة من الحريق."
  ],
  "p": [
   [
    "Helicopters are the normal way for crews to travel between shore and an offshore complex and between platforms, and large ships and oil platforms usually have a landing deck for that purpose. On a living quarters platform the helideck serves every routine crew change, medical evacuation and urgent delivery of small parts. It is also an escape route of last resort. Because helicopters land among structures, in wind and at night, the deck has to be clearly marked, lit and protected against fire, and it must stay usable in an emergency.",
    "المروحيات هي الوسيلة المعتادة لتنقل الطواقم بين الشاطئ والمجمع البحري وبين المنصات، وعادة ما يكون للسفن الكبيرة ومنصات النفط سطح هبوط لهذا الغرض. وفي منصة أماكن المعيشة يخدم مهبط المروحيات كل تبديل اعتيادي للطاقم، وكل إخلاء طبي، وكل توصيل عاجل لقطع صغيرة. وهو أيضًا طريق هروب أخير. ولأن المروحيات تهبط بين المنشآت وفي الرياح وليلًا، يجب أن يكون السطح معلَّمًا بوضوح ومضاءً ومحميًا من الحريق، ويجب أن يبقى صالحًا للاستخدام في الطوارئ."
   ],
   [
    "The helideck is a flat steel or aluminium deck on top of the accommodation block, marked with a circle or the letter H so pilots can identify it from the air. Around its edge are a safety net, perimeter lights and floodlights that light the surface without dazzling the pilot, and status lights that warn when landing is not safe. A wind sock shows wind direction. A foam monitor system, fed with water and foam concentrate, protects against a fuel fire. Access stairs, a refuelling point on some installations, and a small control panel complete the unit.",
    "مهبط المروحيات سطح مستوٍ من الفولاذ أو الألومنيوم فوق مبنى الإقامة، معلَّم بدائرة أو بحرف H كي يميزه الطيارون من الجو. وحول حافته شبكة أمان، وأضواء محيطية، وكشافات تضيء السطح دون أن تبهر الطيار، وأضواء حالة تنذر عندما يكون الهبوط غير آمن. ويبين كُمّ الرياح اتجاه الريح. ويحمي نظام مدافع رغوة، يُغذى بالماء ومركز الرغوة، من حريق الوقود. وتكمل الوحدةَ سلالم الوصول، ونقطة تزود بالوقود في بعض المنشآت، ولوحة تحكم صغيرة."
   ],
   [
    "Before a flight arrives, the radio room confirms the deck is clear and the helideck crew switch on the lighting from the control panel. If anything makes landing unsafe, such as gas detected nearby or a process upset on the production platform, the status lights flash to wave the pilot off. Once the helicopter lands, passengers are escorted off and on while the crew stand by with the foam system ready. After departure, the lights are switched off or dimmed. All of this runs from supplies that can be backed by emergency power, so the deck remains usable during a blackout.",
    "قبل وصول رحلة تؤكد غرفة اللاسلكي أن السطح خالٍ، ويشغل طاقم المهبط الإنارة من لوحة التحكم. وإذا جعل أي شيء الهبوط غير آمن، مثل اكتشاف غاز قريب أو اضطراب في عملية منصة الإنتاج، تومض أضواء الحالة لتطلب من الطيار الابتعاد. وبعد هبوط المروحية يُرافق الركاب نزولًا وصعودًا بينما يقف الطاقم مستعدًا بنظام الرغوة. وبعد المغادرة تُطفأ الأضواء أو تُخفت. ويعمل كل ذلك من تغذيات يمكن دعمها بكهرباء الطوارئ، فيبقى السطح صالحًا للاستخدام أثناء الانقطاع."
   ],
   [
    "People and light cargo pass through the helideck into the Accommodation block and temporary refuge below. Water for the foam system comes from the Fire water pumps. Electrical supply for the lights and panel comes from the switchboards, with backup from the Emergency generator through the Emergency switchboard, UPS and radio room, where flight communications are also handled. During an evacuation, the helideck and the Lifeboats and escape routes are the two ways off the platform, and people may be directed to either depending on conditions.",
    "يمر الأفراد والبضائع الخفيفة عبر مهبط المروحيات إلى مبنى الإقامة والملجأ المؤقت في الأسفل. ويأتي ماء نظام الرغوة من مضخات ماء الإطفاء. وتأتي التغذية الكهربائية للأضواء واللوحة من لوحات المفاتيح، مع دعم من مولد الطوارئ عبر لوحة مفاتيح الطوارئ وUPS وغرفة اللاسلكي، حيث تُدار أيضًا اتصالات الرحلات. وأثناء الإخلاء يكون مهبط المروحيات وقوارب النجاة وطرق الهروب الطريقين للخروج من المنصة، وقد يُوجَّه الأفراد إلى أي منهما بحسب الظروف."
   ],
   [
    "The helideck keeps the whole complex staffed: without crew changes, the production platform and the quarters cannot be operated for long. It also gives the crew a fast route to hospital and the platform a way to receive urgent small spares. If the helideck is out of service, crew changes must move to boats where possible, which is slower and depends on sea state, and medical evacuations become harder. At Piper Alpha, smoke and fire blocked both the helideck and the lifeboats, which shows why its location and protection matter.",
    "يبقي مهبط المروحيات المجمع كله مزودًا بالأفراد: فبدون تبديل الطواقم لا يمكن تشغيل منصة الإنتاج وأماكن الإقامة لفترة طويلة. كما يمنح الطاقم طريقًا سريعًا إلى المستشفى، ويمنح المنصة وسيلة لاستقبال قطع الغيار الصغيرة العاجلة. وإذا خرج المهبط من الخدمة يجب نقل تبديل الطواقم إلى القوارب حيث أمكن، وهو أبطأ ويعتمد على حالة البحر، ويصبح الإخلاء الطبي أصعب. وفي بايبر ألفا سدّ الدخان والنار مهبط المروحيات وقوارب النجاة معًا، ما يبين أهمية موقعه وحمايته."
   ],
   [
    "The helideck is placed on the highest point of the quarters, as far from the flare and gas turbine exhausts as possible, with clear approach and take-off paths. The register classifies it Zone 2, IIA, T3: gas from the production platform could drift over the deck in abnormal conditions, and helicopter fuel adds another flammable source. Lighting, junction boxes and the control panel must therefore suit Zone 2, typically Ex ec, Ex e or Ex d. The equipment must also withstand downdraft, salt spray and constant sun, and the floodlights must be low enough not to obstruct the landing area.",
    "يوضع مهبط المروحيات في أعلى نقطة من مبنى الإقامة، وأبعد ما يمكن عن الشعلة وعوادم التوربينات الغازية، مع مسارات اقتراب وإقلاع خالية. ويصنفه السجل منطقة 2، IIA، T3: فقد ينجرف غاز من منصة الإنتاج فوق السطح في الظروف غير العادية، ويضيف وقود المروحيات مصدرًا آخر قابلًا للاشتعال. لذا يجب أن تناسب الإنارة وصناديق التوصيل ولوحة التحكم المنطقة 2، وعادة Ex ec أو Ex e أو Ex d. ويجب أن تتحمل المعدات أيضًا تيار الهواء النازل ورذاذ الملح والشمس الدائمة، وأن تكون الكشافات منخفضة بما يكفي كي لا تعيق منطقة الهبوط."
   ],
   [
    "The register gives the helideck typically 1 multi-function control station, from which the deck lighting and status lights are switched. Three power junction boxes distribute supply around the deck edge. Six Ex floodlights light the landing surface, and 4 Ex luminaires light stairs and access areas, while 2 emergency or escape lights keep the way down to the refuge visible in a blackout. About 60 metres of cable ladder run around the deck perimeter, and some 20 Ex cable glands seal the connections against downwash and spray.",
    "يخصص السجل لمهبط المروحيات عادة محطة تحكم واحدة متعددة الوظائف، تُشغَّل منها إنارة السطح وأضواء الحالة. وتوزع 3 صناديق توصيل للقدرة التغذية حول حافة السطح. وتضيء 6 كشافات Ex سطح الهبوط، وتضيء 4 مصابيح Ex السلالم ومناطق الوصول، بينما يبقي مصباحا طوارئ أو هروب طريق النزول إلى الملجأ مرئيًا أثناء الانقطاع. ويمتد نحو 60 مترًا من سلالم الكابلات حول محيط السطح، ونحو 20 جلبة كابلات Ex تحكم إغلاق الوصلات ضد تيار المراوح والرذاذ."
   ]
  ],
  "ex": [
   "Helideck lighting must combine aviation duty with Zone 2 certification and marine sealing; low-profile Ex floodlights and robust junction boxes are the products that fit.",
   "يجب أن تجمع إنارة مهبط المروحيات بين متطلبات الطيران واعتماد المنطقة 2 والإحكام البحري؛ والكشافات المنخفضة الارتفاع من نوع Ex وصناديق التوصيل المتينة هي المنتجات المناسبة."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offlq-fwp",
  "fac": "offlq",
  "unit": "fwp",
  "track": "og",
  "t": [
   "The fire water pumps, in depth",
   "مضخات ماء الإطفاء، بتعمق"
  ],
  "lead": [
   "Diesel or electric fire water pumps lift sea water into the deluge and hydrant ring main that protects the whole offshore complex.",
   "ترفع مضخات ماء الإطفاء الديزلية أو الكهربائية ماء البحر إلى الحلقة الرئيسية لأنظمة الغمر والحنفيات التي تحمي المجمع البحري كله."
  ],
  "p": [
   [
    "On an offshore complex there is no fire brigade to call, so the installation must fight its own fires, and water is the main agent. The fire water pumps supply it. They draw from the sea, which is an unlimited source, and pressurise a ring main that feeds deluge systems over process equipment, sprinklers in the quarters, hydrants, hose reels and the helideck foam system. They must start and run when everything else has failed, which is why they are usually driven by their own diesel engines or fed from the emergency supply.",
    "لا توجد في المجمع البحري فرقة إطفاء يمكن استدعاؤها، لذا يجب أن تكافح المنشأة حرائقها بنفسها، والماء هو العامل الرئيسي. وتوفره مضخات ماء الإطفاء. فهي تسحب من البحر، وهو مصدر لا ينفد، وتضغط حلقة رئيسية تغذي أنظمة الغمر فوق معدات المعالجة، والرشاشات في أماكن الإقامة، والحنفيات، وبكرات الخراطيم، ونظام الرغوة في مهبط المروحيات. ويجب أن تبدأ وتعمل عندما يتعطل كل شيء آخر، ولهذا تُدار عادة بمحركات ديزل خاصة بها أو تُغذى من تغذية الطوارئ."
   ],
   [
    "The register gives a typical complex two fire water pump sets, so one can fail and the other still deliver. Each set has a vertical pump with its column hanging down into the sea, often inside a caisson, a drive at deck level, either a diesel engine with fuel tank, batteries and starter or an electric motor, and a controller. A small jockey pump keeps the ring main pressurised between demands. Discharge valves, a test line, pressure switches and the ring main itself, with isolation valves to split it into sections, complete the system.",
    "يخصص السجل للمجمع النموذجي مجموعتي مضخات ماء إطفاء، كي تتعطل إحداهما وتستمر الأخرى في الضخ. لكل مجموعة مضخة رأسية يتدلى عمودها في البحر، غالبًا داخل أنبوب رأسي، ووحدة إدارة على مستوى السطح، إما محرك ديزل بخزان وقود وبطاريات وبادئ تشغيل أو محرك كهربائي، ووحدة تحكم. وتبقي مضخة صغيرة لحفظ الضغط الحلقة الرئيسية مضغوطة بين الطلبات. وتكمل النظامَ صمامات الطرد، وخط اختبار، ومفاتيح ضغط، والحلقة الرئيسية نفسها مع صمامات عزل لتقسيمها إلى أقسام."
   ],
   [
    "In standby the jockey pump holds the ring main at pressure. When a deluge valve opens, a hydrant is used or the fire and gas system calls for water, pressure falls and the pressure switches tell the controller to start the main pump automatically. The diesel cranks from its batteries, or the motor starts on the emergency supply, and the vertical pump lifts sea water into the main within seconds of the demand. The pumps can also be started manually from local stations or from the control room. They are tested regularly through the test line to prove they will start.",
    "في وضع الاستعداد تحافظ المضخة الصغيرة على ضغط الحلقة الرئيسية. وعندما يُفتح صمام غمر أو تُستخدم حنفية أو يطلب نظام الحريق والغاز الماء، ينخفض الضغط وتبلغ مفاتيح الضغط وحدة التحكم لتشغيل المضخة الرئيسية تلقائيًا. فيدور الديزل من بطارياته، أو يبدأ المحرك على تغذية الطوارئ، وترفع المضخة الرأسية ماء البحر إلى الحلقة خلال ثوانٍ من الطلب. ويمكن أيضًا تشغيل المضخات يدويًا من المحطات المحلية أو من غرفة التحكم. وتُختبر بانتظام عبر خط الاختبار لإثبات أنها ستبدأ."
   ],
   [
    "Sea water enters the pumps from below the platform. Pressurised fire water leaves into the ring main serving the Accommodation block and temporary refuge, the Helideck foam system, the Utilities: air, nitrogen, potable water area and, across the bridge, the deluge systems of the production platform. Diesel fuel for the drivers is lifted aboard by the Pedestal crane. Electric pumps and controllers draw power from the Emergency generator through the Emergency switchboard, UPS and radio room, and start signals come from the fire and gas system.",
    "يدخل ماء البحر إلى المضخات من أسفل المنصة. ويخرج ماء الإطفاء المضغوط إلى الحلقة الرئيسية التي تخدم مبنى الإقامة والملجأ المؤقت، ونظام الرغوة في مهبط المروحيات، ومنطقة المرافق: الهواء والنيتروجين ومياه الشرب، وعبر الجسر أنظمة الغمر في منصة الإنتاج. ويُرفع وقود الديزل لوحدات الإدارة إلى المتن بالرافعة القاعدية. وتستمد المضخات الكهربائية ووحدات التحكم كهرباءها من مولد الطوارئ عبر لوحة مفاتيح الطوارئ وUPS وغرفة اللاسلكي، وتأتي إشارات التشغيل من نظام الحريق والغاز."
   ],
   [
    "Every unit of the complex relies on these pumps for fire protection, and the refuge relies on them to keep a fire from reaching the people inside. Production is normally not allowed to continue without fire water available, so the pumps indirectly permit the whole complex to operate. If one pump fails, the second covers the duty but the margin is lost and urgent repair follows. If both are unavailable, operations are normally curtailed. At Piper Alpha the fire-pump system failed along with emergency power and alarms, a lesson in why these pumps must be independent.",
    "تعتمد كل وحدة في المجمع على هذه المضخات للحماية من الحريق، ويعتمد الملجأ عليها لمنع النار من الوصول إلى من بداخله. ولا يُسمح عادة باستمرار الإنتاج دون توفر ماء الإطفاء، فالمضخات بذلك تسمح بشكل غير مباشر بتشغيل المجمع كله. وإذا تعطلت مضخة تغطي الثانية الواجب لكن هامش الأمان يضيع ويتبع ذلك إصلاح عاجل. وإذا تعذرت الاثنتان تُقلَّص العمليات عادة. وفي بايبر ألفا تعطل نظام مضخات الإطفاء مع كهرباء الطوارئ والإنذارات، وهو درس في سبب وجوب استقلال هذه المضخات."
   ],
   [
    "The pumps stand outdoors on the living quarters platform, away from the process so a fire there cannot disable them, and the two sets are separated so that one incident cannot take out both. Their columns pass straight down to the sea. The register classifies the area Zone 2, IIA, T3, because gas from the production platform could reach it in abnormal conditions, and the pumps must run in exactly those conditions. Motors, stations, junction boxes and lighting therefore need at least Zone 2 protection such as Ex ec, with Ex d or Ex e also used.",
    "تقف المضخات في الهواء الطلق على منصة أماكن المعيشة، بعيدًا عن العملية كي لا يعطلها حريق هناك، وتُفصل المجموعتان بحيث لا يُخرج حادث واحد الاثنتين معًا. وتنزل أعمدتها مباشرة إلى البحر. ويصنف السجل المنطقة منطقة 2، IIA، T3، لأن غاز منصة الإنتاج قد يصل إليها في الظروف غير العادية، ويجب أن تعمل المضخات في تلك الظروف بالذات. لذا تحتاج المحركات والمحطات وصناديق التوصيل والإنارة إلى حماية المنطقة 2 على الأقل مثل Ex ec، مع استخدام Ex d أو Ex e أيضًا."
   ],
   [
    "The register gives this unit typically 2 local control stations, one per pump set, to start, stop and test it locally, and 1 multi-function control station for the pump controller. Two power junction boxes distribute supply to battery chargers, heaters and lighting. Six Ex luminaires and 2 emergency or escape lights light the pump area so it can be operated in darkness and smoke, and 1 Ex socket outlet supports maintenance. About 60 metres of cable ladder and some 20 Ex cable glands complete the installation, using fire-resistant cable where the circuit must survive a fire.",
    "يخصص السجل لهذه الوحدة عادة محطتي تحكم محليتين، واحدة لكل مجموعة مضخة، لتشغيلها وإيقافها واختبارها محليًا، ومحطة تحكم واحدة متعددة الوظائف لوحدة تحكم المضخات. ويوزع صندوقا توصيل للقدرة التغذية على شواحن البطاريات والسخانات والإنارة. وتضيء 6 مصابيح Ex ومصباحا طوارئ أو هروب منطقة المضخات كي تُشغَّل في الظلام والدخان، ويدعم مقبس Ex واحد الصيانة. ويكمل التركيبَ نحو 60 مترًا من سلالم الكابلات ونحو 20 جلبة كابلات Ex، مع استخدام كابلات مقاومة للحريق حيث يجب أن تصمد الدائرة أمام الحريق."
   ]
  ],
  "ex": [
   "Fire pump circuits must work during a fire and a gas release, so Ex stations, boxes and lighting combined with fire-resistant cabling and suitable glands are a natural package to offer.",
   "يجب أن تعمل دوائر مضخات الإطفاء أثناء الحريق وانطلاق الغاز، لذا فالمحطات والصناديق والإنارة من نوع Ex مع الكابلات المقاومة للحريق والجلبات المناسبة حزمة طبيعية للعرض."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offlq-egen",
  "fac": "offlq",
  "unit": "egen",
  "track": "og",
  "t": [
   "The emergency generator, in depth",
   "مولد الطوارئ، بتعمق"
  ],
  "lead": [
   "A diesel generator in its own room starts automatically when main power is lost and feeds the emergency switchboard that keeps the complex's safety systems alive.",
   "يبدأ مولد ديزل في غرفته الخاصة تلقائيًا عند فقدان الكهرباء الرئيسية ويغذي لوحة مفاتيح الطوارئ التي تبقي أنظمة الأمان في المجمع عاملة."
  ],
  "p": [
   [
    "The main gas turbine generators depend on the process for their fuel, so when the process shuts down in an emergency, main power can be lost exactly when it is needed most. The emergency generator is the independent backup. It keeps escape lighting, alarms, communications, fire and gas detection, the refuge's services and critical pumps running when everything else is dark. It is also needed to restart the platform after a total blackout. The living quarters platform, as the safety heart of the complex, is the natural home for it.",
    "تعتمد المولدات التوربينية الغازية الرئيسية على العملية في وقودها، لذا عندما تتوقف العملية في الطوارئ قد تُفقد الكهرباء الرئيسية في الوقت الذي تشتد فيه الحاجة إليها. ومولد الطوارئ هو البديل المستقل. فهو يبقي إنارة الهروب والإنذارات والاتصالات وكشف الحريق والغاز وخدمات الملجأ والمضخات الحرجة عاملة عندما يظلم كل شيء آخر. وهو مطلوب أيضًا لإعادة تشغيل المنصة بعد انقطاع كامل. ومنصة أماكن المعيشة، بوصفها قلب الأمان في المجمع، هي الموطن الطبيعي له."
   ],
   [
    "The unit is a diesel engine coupled to a generator on a common skid, with a day tank of fuel, a battery-powered starting system, often duplicated with a second starting method, a radiator or sea-water cooler, an exhaust with silencer, and ventilation louvres and fans for combustion and cooling air. A control panel monitors the engine and governs speed and voltage. The generator connects to the emergency switchboard through a circuit breaker, and an automatic transfer arrangement decides when to switch from the main supply to emergency power.",
    "الوحدة محرك ديزل مقرون بمولد على قاعدة مشتركة، مع خزان وقود يومي، ونظام بدء تشغيل يعمل بالبطاريات، غالبًا مزدوج بطريقة بدء ثانية، ومشع حراري أو مبرد بماء البحر، وعادم بكاتم صوت، وفتحات تهوية ومراوح لهواء الاحتراق والتبريد. وتراقب لوحة تحكم المحرك وتضبط السرعة والجهد. ويتصل المولد بلوحة مفاتيح الطوارئ عبر قاطع دائرة، ويقرر ترتيب تحويل تلقائي متى يُنتقل من التغذية الرئيسية إلى كهرباء الطوارئ."
   ],
   [
    "While main power is healthy, the emergency switchboard is fed from the main system and the diesel stands warm and ready. When the supply fails, the transfer arrangement detects the loss, the battery starter cranks the engine, and once speed and voltage are correct the generator breaker closes and the emergency loads are picked up. Because this takes some seconds, the most sensitive loads, such as control systems and some lighting, are carried through the gap by UPS batteries. When main power returns, the loads are transferred back and the engine runs down and stops.",
    "ما دامت الكهرباء الرئيسية سليمة تُغذى لوحة مفاتيح الطوارئ من النظام الرئيسي، ويقف الديزل دافئًا وجاهزًا. وعندما تنقطع التغذية يكتشف ترتيب التحويل الفقدان، ويدير بادئ البطاريات المحرك، وما إن تصح السرعة والجهد حتى يُغلق قاطع المولد وتُحمَّل أحمال الطوارئ. ولأن ذلك يستغرق بضع ثوانٍ، تُحمل الأحمال الأكثر حساسية، مثل أنظمة التحكم وبعض الإنارة، عبر هذه الفجوة ببطاريات UPS. وعندما تعود الكهرباء الرئيسية تُنقل الأحمال إليها ويتباطأ المحرك ويتوقف."
   ],
   [
    "Diesel fuel comes from the platform's storage, delivered by supply boat and lifted aboard by the Pedestal crane; combustion air enters through the louvres and exhaust leaves through the stack. Electrical output goes to the Emergency switchboard, UPS and radio room, which distributes it to the Accommodation block and temporary refuge, the Helideck lighting, the electric Fire water pumps where fitted, the Utilities: air, nitrogen, potable water essentials and the lighting of the Lifeboats and escape routes. Start and status signals link to the fire and gas and control systems.",
    "يأتي وقود الديزل من مخزون المنصة، الذي يُسلَّم بقارب الإمداد ويُرفع إلى المتن بالرافعة القاعدية؛ ويدخل هواء الاحتراق عبر فتحات التهوية ويخرج العادم عبر المدخنة. ويذهب الخرج الكهربائي إلى لوحة مفاتيح الطوارئ وUPS وغرفة اللاسلكي، التي توزعه على مبنى الإقامة والملجأ المؤقت، وإنارة مهبط المروحيات، ومضخات ماء الإطفاء الكهربائية حيث توجد، والأساسيات في المرافق: الهواء والنيتروجين ومياه الشرب، وإنارة قوارب النجاة وطرق الهروب. وترتبط إشارات التشغيل والحالة بنظامي الحريق والغاز والتحكم."
   ],
   [
    "During a blackout, every safety-critical unit on this platform depends on the emergency generator: the refuge stays lit and ventilated, the PA/GA can still give instructions, the radio room can call for help, and the escape routes and lifeboat stations are lit. If the emergency generator fails to start when needed, the complex is left on batteries alone, which last only a limited time. At Piper Alpha the emergency power system failed after the explosions, which is why independence, protection and regular start tests of this unit are emphasised.",
    "أثناء الانقطاع تعتمد كل وحدة حرجة للأمان في هذه المنصة على مولد الطوارئ: فيبقى الملجأ مضاءً ومهوّى، ويظل نظام النداء والإنذار قادرًا على إعطاء التعليمات، وتستطيع غرفة اللاسلكي طلب المساعدة، وتبقى طرق الهروب ومحطات قوارب النجاة مضاءة. وإذا فشل مولد الطوارئ في البدء عند الحاجة يُترك المجمع على البطاريات وحدها، التي لا تدوم إلا وقتًا محدودًا. وفي بايبر ألفا تعطل نظام كهرباء الطوارئ بعد الانفجارات، ولهذا يُشدَّد على استقلال هذه الوحدة وحمايتها واختبارات تشغيلها المنتظمة."
   ],
   [
    "The generator sits in its own room on the living quarters platform, separated from the main generators so that one event cannot destroy both, with air intakes placed where gas is least likely. The register treats it as indoor and classifies it Zone 2, IIA, T3, because it must keep running if gas drifts across from the production platform; it is designed to work in exactly the situation when gas may be present. Its auxiliaries, lighting and junction boxes must suit Zone 2, such as Ex ec or Ex e, and the engine itself needs protection such as air intake shut-off valves and surface temperatures kept below the T3 limit.",
    "يقع المولد في غرفته الخاصة على منصة أماكن المعيشة، مفصولًا عن المولدات الرئيسية كي لا يدمر حدث واحد الاثنين، مع مآخذ هواء في أماكن يقل فيها احتمال الغاز. ويعامله السجل على أنه داخلي ويصنفه منطقة 2، IIA، T3، لأنه يجب أن يستمر في العمل إذا انجرف غاز من منصة الإنتاج؛ فهو مصمم ليعمل في الحالة التي قد يوجد فيها الغاز بالذات. ويجب أن تناسب معداته المساعدة وإنارته وصناديق توصيله المنطقة 2، مثل Ex ec أو Ex e، ويحتاج المحرك نفسه إلى حماية مثل صمامات إغلاق مأخذ الهواء وإبقاء درجات حرارة الأسطح تحت حد T3."
   ],
   [
    "The register gives this unit typically 2 local control stations for auxiliaries such as the fuel transfer pump and ventilation fans, or for local start and stop. Two power junction boxes feed the battery charger, jacket water heater and lighting. Six Ex luminaires and 2 emergency or escape lights light the room so the engine can be attended during a blackout, and 1 Ex socket outlet serves maintenance. About 50 metres of cable ladder and some 16 Ex cable glands connect the set to the emergency switchboard and the control systems.",
    "يخصص السجل لهذه الوحدة عادة محطتي تحكم محليتين للمعدات المساعدة مثل مضخة نقل الوقود ومراوح التهوية، أو للتشغيل والإيقاف المحليين. ويغذي صندوقا توصيل للقدرة شاحن البطاريات وسخان ماء التبريد والإنارة. وتضيء 6 مصابيح Ex ومصباحا طوارئ أو هروب الغرفة كي يُتابع المحرك أثناء الانقطاع، ويخدم مقبس Ex واحد الصيانة. ويربط نحو 50 مترًا من سلالم الكابلات ونحو 16 جلبة كابلات Ex المجموعة بلوحة مفاتيح الطوارئ وأنظمة التحكم."
   ]
  ],
  "ex": [
   "Emergency generator rooms combine Zone 2 classification with must-run duty, so reliable Ex fittings, stations and junction boxes, often supplied through the generator packager, are the opportunity.",
   "تجمع غرف مولدات الطوارئ بين تصنيف المنطقة 2 وواجب العمل الإلزامي، لذا فالفرصة في تجهيزات ومحطات وصناديق توصيل Ex موثوقة، تُورَّد غالبًا عبر مجمّع حزمة المولد."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offlq-util",
  "fac": "offlq",
  "unit": "util",
  "track": "og",
  "t": [
   "The utilities: air, nitrogen and potable water, in depth",
   "المرافق: الهواء والنيتروجين ومياه الشرب، بتعمق"
  ],
  "lead": [
   "Air compressors and dryers, a nitrogen package, reverse-osmosis desalination and sewage treatment supply the services that people and equipment on the complex need every day.",
   "توفر ضواغط الهواء ومجففاته، وحزمة النيتروجين، وتحلية المياه بالتناضح العكسي، ومعالجة مياه الصرف الخدمات التي يحتاجها الأفراد والمعدات في المجمع كل يوم."
  ],
  "p": [
   [
    "A production platform is typically self-sufficient in energy and water, and much of that self-sufficiency lives in the utilities area. Instrument air drives control valves and actuators across the complex; plant air serves tools; nitrogen purges equipment and blankets vessels; fresh water is needed for drinking, cooking and washing; and sewage must be treated before discharge. None of these comes from shore by pipe, so each is made on board. The utilities unit gathers these packages together on the living quarters platform, close to the people and systems they serve.",
    "منصة الإنتاج مكتفية ذاتيًا بالطاقة والماء عادة، ويتركز كثير من هذا الاكتفاء في منطقة المرافق. فهواء الأجهزة يحرك صمامات التحكم والمشغلات في أنحاء المجمع؛ وهواء المعمل يخدم الأدوات؛ والنيتروجين يطهّر المعدات ويغطي الأوعية؛ والماء العذب مطلوب للشرب والطهي والغسل؛ ويجب معالجة مياه الصرف قبل تصريفها. ولا يأتي أي من ذلك من الشاطئ بالأنابيب، لذا يُنتج كل منها على المتن. وتجمع وحدة المرافق هذه الحزم معًا على منصة أماكن المعيشة، قريبة من الأفراد والأنظمة التي تخدمها."
   ],
   [
    "The unit is a group of vendor skids. The air package has compressors, an air receiver and dryers that remove moisture so instrument air cannot corrode or freeze in small lines. The nitrogen package separates nitrogen from compressed air, usually with membranes or adsorption beds. The water maker is a reverse osmosis plant: seawater intake and filters, a high-pressure pump, membrane vessels, and post-treatment that remineralises and disinfects the product water before it goes to storage tanks. A sewage treatment unit, chemical dosing pumps and a local Ex distribution board complete the area.",
    "الوحدة مجموعة من منصات المصنعين. فحزمة الهواء فيها ضواغط ووعاء استقبال للهواء ومجففات تزيل الرطوبة كي لا يتسبب هواء الأجهزة في تآكل الخطوط الصغيرة أو تجمدها. وتفصل حزمة النيتروجين النيتروجين عن الهواء المضغوط، عادة بالأغشية أو بأسرّة الامتزاز. ووحدة إنتاج الماء محطة تناضح عكسي: مأخذ لماء البحر ومرشحات، ومضخة عالية الضغط، وأوعية أغشية، ومعالجة لاحقة تعيد تمعدن الماء المنتج وتطهره قبل ذهابه إلى خزانات التخزين. وتكمل المنطقةَ وحدة معالجة مياه الصرف، ومضخات حقن الكيماويات، ولوحة توزيع Ex محلية."
   ],
   [
    "The air compressors fill the receiver, and the dryers pass the air through desiccant or refrigeration to remove water before it enters the instrument air header. Part of the dry air feeds the nitrogen package, where membranes let oxygen pass faster than nitrogen, leaving a nitrogen-rich stream. In the water maker, filtered seawater is pumped to a pressure well above its natural osmotic pressure of about 27 bar, typically 40 to 82 bar, forcing fresh water through the membranes while salt stays behind. The sewage unit treats waste water biologically before discharge.",
    "تملأ ضواغط الهواء وعاء الاستقبال، وتمرر المجففات الهواء عبر مادة مجففة أو تبريد لإزالة الماء قبل دخوله مجمّع هواء الأجهزة. ويغذي جزء من الهواء الجاف حزمة النيتروجين، حيث تسمح الأغشية للأكسجين بالمرور أسرع من النيتروجين، فيبقى تيار غني بالنيتروجين. وفي وحدة إنتاج الماء يُضخ ماء البحر المرشح إلى ضغط أعلى بكثير من ضغطه التناضحي الطبيعي البالغ نحو 27 بار، عادة من 40 إلى 82 بار، فيُدفع الماء العذب عبر الأغشية بينما يبقى الملح خلفها. وتعالج وحدة الصرف مياه الفضلات بيولوجيًا قبل التصريف."
   ],
   [
    "Seawater and atmospheric air are the raw materials; power comes from the switchboards, with essential loads backed by the Emergency generator through the Emergency switchboard, UPS and radio room. Potable water goes to the Accommodation block and temporary refuge, and its sewage comes back for treatment. Instrument air goes to valves on this platform, including the Fire water pumps controls, and across the bridge to the production platform. Nitrogen supports purging there. Chemicals and spare membranes are lifted in by the Pedestal crane.",
    "ماء البحر والهواء الجوي هما المادتان الخام؛ وتأتي الكهرباء من لوحات المفاتيح، مع دعم الأحمال الأساسية من مولد الطوارئ عبر لوحة مفاتيح الطوارئ وUPS وغرفة اللاسلكي. ويذهب الماء الصالح للشرب إلى مبنى الإقامة والملجأ المؤقت، وتعود مياه صرفه للمعالجة. ويذهب هواء الأجهزة إلى الصمامات في هذه المنصة، بما فيها أجهزة تحكم مضخات ماء الإطفاء، وعبر الجسر إلى منصة الإنتاج. ويدعم النيتروجين عمليات التطهير هناك. وتُرفع الكيماويات والأغشية البديلة بالرافعة القاعدية."
   ],
   [
    "Without instrument air, control valves on both platforms move to their fail-safe positions and the process shuts down; without water, the quarters cannot remain occupied for long; without nitrogen, equipment cannot be purged safely for maintenance or start-up. The utilities therefore quietly underpin both production and accommodation. Air systems usually have spare compressors and a receiver that buys time, so a single compressor fault is tolerated. A complete loss of instrument air, however, is a platform shutdown event.",
    "بدون هواء الأجهزة تنتقل صمامات التحكم في المنصتين إلى مواضعها الآمنة عند العطل وتتوقف العملية؛ وبدون الماء لا يمكن أن تبقى أماكن الإقامة مأهولة طويلًا؛ وبدون النيتروجين لا يمكن تطهير المعدات بأمان للصيانة أو بدء التشغيل. فالمرافق إذن تدعم الإنتاج والإقامة معًا بهدوء. ولأنظمة الهواء عادة ضواغط احتياطية ووعاء استقبال يكسب الوقت، لذا يُحتمل عطل ضاغط واحد. أما الفقدان الكامل لهواء الأجهزة فهو حدث يوقف المنصة."
   ],
   [
    "The utility skids stand outdoors on a lower deck of the living quarters platform, with walkways around them and panels on the access side, and with the air compressor intakes in clean, gas-free air. These skids handle no hydrocarbons, but the platform is close enough to the production jacket that gas could arrive in abnormal conditions, so the register classifies the area Zone 2, IIA, T3. Motors, stations, junction boxes and the distribution board must suit Zone 2: non-sparking Ex ec or Ex nA designs are adequate, while Ex d and Ex e are widely used.",
    "تقف منصات المرافق في الهواء الطلق على سطح سفلي من منصة أماكن المعيشة، مع ممرات حولها ولوحات على جانب الوصول، ومآخذ ضواغط الهواء في هواء نظيف خالٍ من الغاز. ولا تتعامل هذه المنصات مع الهيدروكربونات، لكن المنصة قريبة بما يكفي من هيكل الإنتاج بحيث قد يصل الغاز في الظروف غير العادية، لذا يصنف السجل المنطقة منطقة 2، IIA، T3. ويجب أن تناسب المحركات والمحطات وصناديق التوصيل ولوحة التوزيع المنطقة 2: تكفي تصاميم Ex ec أو Ex nA غير المولّدة للشرر، بينما تُستخدم Ex d وEx e على نطاق واسع."
   ],
   [
    "The register gives this unit typically 5 local control stations, one beside each main motor such as air compressors, the RO high-pressure pump and sewage blowers. One Ex distribution board feeds the area's lighting and small power. Three power junction boxes and 2 instrument junction boxes distribute supply and collect skid signals. Twelve Ex luminaires, 3 emergency or escape lights and 2 Ex socket outlets serve the skids and walkways. About 100 metres of cable ladder and some 40 Ex cable glands link the skids to the switchboards.",
    "يخصص السجل لهذه الوحدة عادة 5 محطات تحكم محلية، واحدة بجوار كل محرك رئيسي مثل ضواغط الهواء ومضخة التناضح العكسي عالية الضغط ونافخات الصرف. وتغذي لوحة توزيع Ex واحدة الإنارة والقدرة الصغيرة في المنطقة. وتوزع 3 صناديق توصيل للقدرة وصندوقا توصيل للأجهزة التغذية وتجمع إشارات المنصات. وتخدم 12 مصباح Ex و3 مصابيح طوارئ أو هروب ومقبسا Ex المنصات والممرات. ويربط نحو 100 متر من سلالم الكابلات ونحو 40 جلبة كابلات Ex المنصات بلوحات المفاتيح."
   ]
  ],
  "ex": [
   "Utility skids are bought from many packagers, each needing Zone 2 IIA T3 stations, boxes and lighting; an Ex distribution board for the area adds a higher-value item.",
   "تُشترى منصات المرافق من مجمّعين كثيرين، يحتاج كل منهم محطات وصناديق وإنارة للمنطقة 2 بتصنيف IIA T3؛ وتضيف لوحة توزيع Ex للمنطقة بندًا أعلى قيمة."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offlq-boats",
  "fac": "offlq",
  "unit": "boats",
  "track": "og",
  "t": [
   "The lifeboats and escape routes, in depth",
   "قوارب النجاة وطرق الهروب، بتعمق"
  ],
  "lead": [
   "Davit-launched lifeboats and life rafts beside the muster point, reached by lit escape routes, are the crew's final way to leave the complex by sea.",
   "قوارب النجاة التي تُنزل بالرافعات الجانبية وأطواف النجاة بجوار نقطة التجمع، والتي يُوصل إليها عبر طرق هروب مضاءة، هي الطريقة الأخيرة لمغادرة الطاقم المجمع بحرًا."
  ],
  "p": [
   [
    "If an emergency cannot be controlled and helicopters cannot come, the crew must leave by sea. Lifeboats and life rafts make that possible, and the escape routes lead people to them through smoke and darkness. Totally enclosed motor-propelled survival craft are required on floating offshore platforms and some fixed platforms under a 1983 amendment to the SOLAS convention, because they protect occupants from fire on the water, toxic gases and severe weather. On this platform they sit beside the temporary refuge, so the crew can move from shelter to boat by the shortest path.",
    "إذا تعذر احتواء الطوارئ ولم تتمكن المروحيات من الحضور، يجب أن يغادر الطاقم بحرًا. وقوارب النجاة وأطواف النجاة تجعل ذلك ممكنًا، وتقود طرق الهروب الأفراد إليها عبر الدخان والظلام. ويُشترط وجود مراكب نجاة مغلقة كليًا ذاتية الدفع في المنصات البحرية العائمة وبعض المنصات الثابتة بموجب تعديل عام 1983 لاتفاقية SOLAS، لأنها تحمي ركابها من الحريق على الماء والغازات السامة والطقس القاسي. وفي هذه المنصة تقع بجوار الملجأ المؤقت، فينتقل الطاقم من المأوى إلى القارب بأقصر طريق."
   ],
   [
    "The unit includes enclosed lifeboats, each hung from davits, the arms and winches that lower the boat to the sea, together with inflatable life rafts stored in canisters that inflate with high-pressure gas when deployed. The register gives a typical platform two of these stations. A muster point with personnel boards and PA loudspeakers sits beside each. The escape routes are marked walkways and stairs, kept clear, lit by emergency fittings and signs, leading from every working area and from the refuge to the boats. Floodlights illuminate the boarding area and the water below.",
    "تضم الوحدة قوارب نجاة مغلقة، معلقًا كل منها بالرافعات الجانبية، وهي الأذرع والونشات التي تُنزل القارب إلى البحر، إلى جانب أطواف نجاة قابلة للنفخ مخزنة في عبوات تنتفخ بغاز عالي الضغط عند إطلاقها. ويخصص السجل للمنصة النموذجية محطتين من هذا النوع. وبجوار كل منها نقطة تجمع بلوحات للأفراد ومكبرات نداء. وطرق الهروب ممرات وسلالم معلَّمة، تُبقى خالية، وتضيئها تجهيزات ولافتات طوارئ، وتقود من كل منطقة عمل ومن الملجأ إلى القوارب. وتضيء الكشافات منطقة الصعود والماء تحتها."
   ],
   [
    "When the alarm is raised, people follow the lit escape routes to the refuge and the muster points, where they are counted. If the command team orders abandonment, the crew board the lifeboat, strap in and close the hatches. The coxswain releases the boat, and the davit winch lowers it under gravity, controlled by a brake, to the water; once afloat, the hooks are released and the engine drives the boat clear of the platform. Large boats need a person to launch them. Life rafts are thrown or launched and inflate automatically for anyone who cannot reach a boat.",
    "عند إطلاق الإنذار يتبع الأفراد طرق الهروب المضاءة إلى الملجأ ونقاط التجمع، حيث يُعدّون. وإذا أمر فريق القيادة بالإخلاء، يصعد الطاقم إلى قارب النجاة ويربطون أحزمتهم ويغلقون الفتحات. ويحرر قائد القارب القارب، فيُنزله ونش الرافعة الجانبية بالجاذبية إلى الماء، مضبوطًا بمكبح؛ وما إن يطفو حتى تُحرر الخطافات ويدفع المحرك القارب بعيدًا عن المنصة. وتحتاج القوارب الكبيرة إلى شخص يطلقها. وتُرمى أطواف النجاة أو تُطلق وتنتفخ تلقائيًا لمن لا يستطيع الوصول إلى قارب."
   ],
   [
    "In an emergency, people flow along the escape routes from the Accommodation block and temporary refuge, the Utilities: air, nitrogen, potable water area, the Fire water pumps and the Helideck to the lifeboat stations, then off the platform by sea. Lighting and PA/GA power comes from the Emergency switchboard, UPS and radio room, backed by the Emergency generator, so the routes stay lit and announcements continue after main power is lost. Replacement rafts and spares are handled by the Pedestal crane, and lifeboat battery chargers draw from the same essential supply.",
    "في الطوارئ يتدفق الأفراد عبر طرق الهروب من مبنى الإقامة والملجأ المؤقت، ومنطقة المرافق: الهواء والنيتروجين ومياه الشرب، ومضخات ماء الإطفاء، ومهبط المروحيات إلى محطات قوارب النجاة، ثم خارج المنصة بحرًا. وتأتي كهرباء الإنارة والنداء والإنذار من لوحة مفاتيح الطوارئ وUPS وغرفة اللاسلكي، مدعومة بمولد الطوارئ، فتبقى الطرق مضاءة وتستمر الإعلانات بعد فقدان الكهرباء الرئيسية. وتتولى الرافعة القاعدية مناولة الأطواف البديلة وقطع الغيار، وتستمد شواحن بطاريات قوارب النجاة من التغذية الأساسية نفسها."
   ],
   [
    "This unit is the final safeguard for everyone on the complex, so all other units depend on it in the sense that no one may work offshore without enough survival craft and clear routes to them. It complements the helideck and the refuge: the refuge buys time, the helideck offers a dry exit, and the lifeboats are used when neither is enough. At Piper Alpha, of 226 people aboard, 61 survived, all by jumping into the sea or climbing down ropes, because smoke and fire blocked the lifeboats and helideck; protected routes and launch areas address exactly that failure.",
    "هذه الوحدة هي الضمانة الأخيرة لكل من في المجمع، لذا تعتمد عليها كل الوحدات الأخرى بمعنى أنه لا يجوز لأحد العمل في البحر دون مراكب نجاة كافية وطرق خالية إليها. وهي تكمل مهبط المروحيات والملجأ: فالملجأ يكسب الوقت، والمهبط يوفر مخرجًا جافًا، وقوارب النجاة تُستخدم عندما لا يكفي أي منهما. وفي بايبر ألفا نجا 61 من أصل 226 شخصًا على المتن، جميعهم بالقفز في البحر أو النزول على الحبال، لأن الدخان والنار سدّا قوارب النجاة ومهبط المروحيات؛ والطرق ومناطق الإطلاق المحمية تعالج هذا الإخفاق بالذات."
   ],
   [
    "The lifeboat stations are outdoors on the side of the quarters platform away from the production jacket, next to the refuge, with a clear drop to the sea. Escape routes run along the outer decks with protected stairs. The register classifies the area Zone 2, IIA, T3, since gas from the production platform could reach it in abnormal conditions, which are precisely the conditions in which it is used. Lighting, PA loudspeakers and junction boxes must therefore be at least Zone 2 equipment such as Ex ec or Ex e, and escape luminaires carry their own batteries.",
    "تقع محطات قوارب النجاة في الهواء الطلق على جانب منصة الإقامة البعيد عن هيكل الإنتاج، بجوار الملجأ، مع مسار نزول خالٍ إلى البحر. وتمتد طرق الهروب على الأسطح الخارجية بسلالم محمية. ويصنف السجل المنطقة منطقة 2، IIA، T3، لأن غاز منصة الإنتاج قد يصل إليها في الظروف غير العادية، وهي بالضبط الظروف التي تُستخدم فيها. لذا يجب أن تكون الإنارة ومكبرات النداء وصناديق التوصيل معدات للمنطقة 2 على الأقل مثل Ex ec أو Ex e، وتحمل مصابيح الهروب بطارياتها الخاصة."
   ],
   [
    "The register gives this unit typically 6 emergency or escape lights, which mark the routes and boarding points, and 6 Ex luminaires for general lighting along the walkways. Two Ex floodlights illuminate the lifeboat embarkation area and the sea surface below. Two PA/GA loudspeakers give alarms and abandonment instructions at the muster points. Two power junction boxes distribute supply, and 1 Ex socket outlet serves maintenance and lifeboat battery charging. About 40 metres of cable ladder and some 14 Ex cable glands complete the installation.",
    "يخصص السجل لهذه الوحدة عادة 6 مصابيح طوارئ أو هروب تحدد الطرق ونقاط الصعود، و6 مصابيح Ex للإنارة العامة على طول الممرات. ويضيء كشافا Ex منطقة الصعود إلى قوارب النجاة وسطح البحر تحتها. ويعطي مكبرا صوت للنداء والإنذار الإنذارات وتعليمات الإخلاء عند نقاط التجمع. ويوزع صندوقا توصيل للقدرة التغذية، ويخدم مقبس Ex واحد الصيانة وشحن بطاريات قوارب النجاة. ويكمل التركيبَ نحو 40 مترًا من سلالم الكابلات ونحو 14 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "Escape routes are where Ex emergency luminaires, floodlights and loudspeakers are life-critical, so long autonomy, self-test features and Zone 2 marine certification decide the sale.",
   "طرق الهروب هي المكان الذي تكون فيه مصابيح الطوارئ والكشافات ومكبرات الصوت من نوع Ex حاسمة للحياة، لذا فالاستقلالية الطويلة وميزات الاختبار الذاتي واعتماد المنطقة 2 البحري هي ما يحسم البيع."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offlq-crane",
  "fac": "offlq",
  "unit": "crane",
  "track": "og",
  "t": [
   "The pedestal crane, in depth",
   "الرافعة القاعدية، بتعمق"
  ],
  "lead": [
   "The pedestal crane lifts food, stores and spares from supply boats onto the living quarters platform.",
   "ترفع الرافعة القاعدية الطعام والمخزون وقطع الغيار من قوارب الإمداد إلى منصة أماكن المعيشة."
  ],
  "p": [
   [
    "A platform where people live consumes food, linen, drinking-water treatment chemicals, diesel for the emergency generator and fire pumps, spare parts for the utilities, and replacement life rafts. It also produces waste that must go back to shore. All of this moves by supply boat, and the pedestal crane is the link between boat and deck. Unlike the production platform's cranes, which mostly lift process spares and equipment, this crane is chiefly concerned with keeping the quarters and the safety systems supplied, which makes it part of daily life offshore.",
    "تستهلك المنصة التي يعيش عليها الأفراد الطعام والمفروشات وكيماويات معالجة مياه الشرب والديزل لمولد الطوارئ ومضخات الإطفاء وقطع غيار المرافق وأطواف النجاة البديلة. وتنتج أيضًا نفايات يجب أن تعود إلى الشاطئ. وكل ذلك ينتقل بقارب الإمداد، والرافعة القاعدية هي الصلة بين القارب والسطح. وبخلاف رافعات منصة الإنتاج، التي ترفع في الغالب قطع غيار العملية ومعداتها، تُعنى هذه الرافعة أساسًا بإبقاء أماكن الإقامة وأنظمة الأمان مزودة بما تحتاجه، ما يجعلها جزءًا من الحياة اليومية في البحر."
   ],
   [
    "The crane rests on a steel pedestal built into the platform structure. A slewing bearing carries the revolving superstructure, which houses the drive: usually an electric motor and hydraulic pumps, or a diesel engine on some cranes. A boom, raised and lowered by a luffing winch or cylinders, carries the hoist rope and hook. The operator's cab has the controls, load and radius indication, a radio and an emergency stop. Floodlights on the boom and cab light the work area, and a marked laydown area with barriers receives the loads.",
    "ترتكز الرافعة على قاعدة فولاذية مبنية في هيكل المنصة. ويحمل محمل الدوران البنية العلوية الدوارة التي تضم وحدة الإدارة: عادة محرك كهربائي ومضخات هيدروليكية، أو محرك ديزل في بعض الرافعات. ويحمل الذراع، الذي يُرفع ويُخفض بونش تغيير الميل أو بأسطوانات، حبل الرفع والخطاف. وفي كابينة المشغل أدوات التحكم، ومؤشرات الحمل ونصف القطر، وجهاز لاسلكي، وزر إيقاف طارئ. وتضيء الكشافات على الذراع والكابينة منطقة العمل، وتستقبل منطقة تنزيل معلَّمة بحواجز الأحمال."
   ],
   [
    "The operator starts the crane's drive from the cab after checking wind, sea state and the lift plan. With radio contact to the boat crew and a banksman on deck, the boom is slewed out and lowered over the vessel, the load is hooked on, and the hoist lifts it clear at the right moment in the swell. The crane slews back over the platform and lowers the load into the laydown, where it is unhooked and moved to stores. Safety devices limit hoisting, luffing and slewing and stop the crane if its load or radius limits are approached.",
    "يشغل المشغل وحدة إدارة الرافعة من الكابينة بعد التحقق من الرياح وحالة البحر وخطة الرفع. ومع الاتصال اللاسلكي بطاقم القارب وموجّه على السطح، يُدار الذراع إلى الخارج ويُخفض فوق السفينة، ويُعلَّق الحمل، ويرفعه الونش بعيدًا في اللحظة المناسبة من حركة الموج. ثم تدور الرافعة عائدة فوق المنصة وتنزل الحمل في منطقة التنزيل، حيث يُفك ويُنقل إلى المخازن. وتحد أجهزة الأمان الرفع وتغيير الميل والدوران، وتوقف الرافعة إذا اقتربت من حدود الحمل أو نصف القطر."
   ],
   [
    "Loads arriving by sea are distributed to the units that use them: food and stores to the Accommodation block and temporary refuge, diesel and spares to the Emergency generator and the Fire water pumps, chemicals and membranes to the Utilities: air, nitrogen, potable water, and life rafts to the Lifeboats and escape routes. Waste and returned equipment go back to the boat. Electrical power reaches the crane from the switchboards via the Emergency switchboard, UPS and radio room area, which also handles radio contact with the vessel.",
    "تُوزَّع الأحمال الواصلة بحرًا على الوحدات التي تستخدمها: الطعام والمخزون إلى مبنى الإقامة والملجأ المؤقت، والديزل وقطع الغيار إلى مولد الطوارئ ومضخات ماء الإطفاء، والكيماويات والأغشية إلى المرافق: الهواء والنيتروجين ومياه الشرب، والأطواف إلى قوارب النجاة وطرق الهروب. وتعود النفايات والمعدات المرتجعة إلى القارب. وتصل الكهرباء إلى الرافعة من لوحات المفاتيح عبر منطقة لوحة مفاتيح الطوارئ وUPS وغرفة اللاسلكي، التي تتولى أيضًا الاتصال اللاسلكي بالسفينة."
   ],
   [
    "The crane keeps the other units stocked. The galley needs regular food deliveries, the emergency generator and diesel fire pumps need fuel, the water maker needs chemicals, and life-saving equipment needs periodic replacement. If the crane is out of service, small items may still come by helicopter, but bulk supplies stop, and stocks of food, fuel and chemicals eventually limit how long the crew can stay and how well the safety systems are maintained. Planned crane maintenance is therefore scheduled around supply deliveries.",
    "تبقي الرافعة الوحدات الأخرى مزودة بالمخزون. فالمطبخ يحتاج إلى توصيلات طعام منتظمة، ومولد الطوارئ ومضخات الإطفاء الديزلية تحتاج إلى الوقود، ووحدة إنتاج الماء تحتاج إلى الكيماويات، ومعدات إنقاذ الحياة تحتاج إلى استبدال دوري. وإذا خرجت الرافعة من الخدمة قد تصل البنود الصغيرة بالمروحية، لكن الإمدادات الكبيرة تتوقف، وفي النهاية تحد مخزونات الطعام والوقود والكيماويات مدة بقاء الطاقم ومستوى صيانة أنظمة الأمان. لذا تُجدول صيانة الرافعة المخططة حول مواعيد الإمداد."
   ],
   [
    "The crane stands outdoors at the edge of the quarters platform facing the boat approach, positioned so its radius covers the laydown and the sea without swinging loads over the accommodation or lifeboats. The register classifies the area Zone 2, IIA, T3, because gas from the nearby production platform could reach it in abnormal conditions. The crane's motors, cab equipment, floodlights and junction boxes must therefore suit Zone 2, for which non-sparking Ex ec designs are sufficient, though Ex d and Ex e equipment is also common. Strong sealing is needed against spray and rain.",
    "تقف الرافعة في الهواء الطلق عند حافة منصة الإقامة المواجهة لطريق اقتراب القوارب، وموضوعة بحيث يغطي نطاقها منطقة التنزيل والبحر دون أن تتأرجح الأحمال فوق مبنى الإقامة أو قوارب النجاة. ويصنف السجل المنطقة منطقة 2، IIA، T3، لأن غاز منصة الإنتاج القريبة قد يصل إليها في الظروف غير العادية. لذا يجب أن تناسب محركات الرافعة ومعدات كابينتها وكشافاتها وصناديق توصيلها المنطقة 2، وتكفي لذلك تصاميم Ex ec غير المولّدة للشرر، وإن كانت معدات Ex d وEx e شائعة أيضًا. ويلزم إحكام قوي ضد الرذاذ والمطر."
   ],
   [
    "The register gives the crane typically 1 multi-function control station in or beside the cab, for starting the drive and stopping the crane in an emergency. Two power junction boxes at the pedestal split the incoming supply between drive and lighting. Four Ex floodlights on the boom and cab light the vessel deck, the hook path and the laydown, and 2 Ex luminaires light the access ladder and pedestal platform. About 30 metres of cable ladder and some 12 Ex cable glands connect the crane to the platform supply.",
    "يخصص السجل للرافعة عادة محطة تحكم واحدة متعددة الوظائف في الكابينة أو بجوارها، لتشغيل وحدة الإدارة وإيقاف الرافعة في الطوارئ. ويقسم صندوقا توصيل للقدرة عند القاعدة التغذية الواردة بين وحدة الإدارة والإنارة. وتضيء 4 كشافات Ex على الذراع والكابينة سطح السفينة ومسار الخطاف ومنطقة التنزيل، ويضيء مصباحا Ex سلم الوصول ومنصة القاعدة. ويربط نحو 30 مترًا من سلالم الكابلات ونحو 12 جلبة كابلات Ex الرافعة بتغذية المنصة."
   ]
  ],
  "ex": [
   "As on the production platform, the crane's Zone 2 floodlights, control station and boxes are sold through the crane maker or as replacements; marine durability is the selling point.",
   "كما في منصة الإنتاج، تُباع كشافات الرافعة ومحطة تحكمها وصناديقها للمنطقة 2 عبر مصنع الرافعة أو كقطع استبدال؛ والمتانة البحرية هي ميزة البيع."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-offlq-ersr",
  "fac": "offlq",
  "unit": "ersr",
  "track": "og",
  "t": [
   "The emergency switchboard, UPS and radio room, in depth",
   "لوحة مفاتيح الطوارئ وUPS وغرفة اللاسلكي، بتعمق"
  ],
  "lead": [
   "This room holds the emergency switchboard, the battery UPS, the telecoms, the PA/GA and the radio room that talks to boats and helicopters: the systems that must work when everything else has shut down.",
   "تضم هذه الغرفة لوحة مفاتيح الطوارئ، وUPS بالبطاريات، والاتصالات، ونظام النداء والإنذار، وغرفة اللاسلكي التي تتواصل مع القوارب والمروحيات: الأنظمة التي يجب أن تعمل عندما يتوقف كل شيء آخر."
  ],
  "p": [
   [
    "The living quarters platform is the safety heart of the complex, and this room is the heart of that heart. It distributes emergency power to everything that must keep running after a shutdown, bridges the seconds before the emergency generator takes over with battery power, and carries the communication systems that tell people what to do and call for help from outside. The radio room controls helicopter and vessel traffic in normal times and becomes the link to rescue services in an emergency. Losing this room would leave the crew in the dark and unable to coordinate.",
    "منصة أماكن المعيشة هي قلب الأمان في المجمع، وهذه الغرفة قلب ذلك القلب. فهي توزع كهرباء الطوارئ على كل ما يجب أن يستمر في العمل بعد الإيقاف، وتسد بكهرباء البطاريات الثواني التي تسبق تولي مولد الطوارئ، وتحمل أنظمة الاتصال التي تخبر الأفراد بما يجب فعله وتطلب المساعدة من الخارج. وتتحكم غرفة اللاسلكي في حركة المروحيات والسفن في الأوقات العادية، وتصبح الصلة بخدمات الإنقاذ في الطوارئ. وفقدان هذه الغرفة سيترك الطاقم في الظلام وعاجزًا عن التنسيق."
   ],
   [
    "The room contains the emergency low-voltage switchboard, with incoming feeders from both the main system and the emergency generator and outgoing circuits to the emergency loads. UPS units with battery banks, often duplicated, supply the most critical consumers. Telecom racks house the telephone exchange, the PA/GA amplifiers and controllers, and the links to the production platform and shore. The radio room has marine and aeronautical radios, and the fire and gas mimic or repeater panel may also be located here. HVAC, emergency lighting and a protected door complete it.",
    "تضم الغرفة لوحة مفاتيح الطوارئ منخفضة الجهد، بمغذيات واردة من النظام الرئيسي ومن مولد الطوارئ، ودوائر خارجة إلى أحمال الطوارئ. وتزود وحدات UPS مع بنوك بطارياتها، المزدوجة غالبًا، أكثر المستهلكين أهمية. وتضم خزائن الاتصالات مقسم الهاتف، ومضخمات النداء والإنذار ووحدات تحكمها، والوصلات إلى منصة الإنتاج والشاطئ. وفي غرفة اللاسلكي أجهزة لاسلكي بحرية وجوية، وقد توجد هنا أيضًا لوحة محاكاة أو تكرار لنظام الحريق والغاز. ويكملها التكييف وإنارة الطوارئ وباب محمي."
   ],
   [
    "Normally the emergency switchboard is fed from the main power system, and the UPS chargers keep the batteries full. When main power fails, an automatic transfer arrangement signals the emergency generator to start; during the seconds this takes, the UPS carries telecoms, PA/GA, control and critical lighting without a break. Once the generator is up to speed, its breaker closes onto the emergency switchboard and all emergency loads are restored. The PA/GA broadcasts alarms and instructions throughout the complex, and radio operators coordinate any helicopters or vessels.",
    "في العادة تُغذى لوحة مفاتيح الطوارئ من نظام الكهرباء الرئيسي، وتبقي شواحن UPS البطاريات ممتلئة. وعندما تنقطع الكهرباء الرئيسية يرسل ترتيب التحويل التلقائي إشارة لبدء مولد الطوارئ؛ وخلال الثواني التي يستغرقها ذلك يحمل نظام UPS الاتصالات والنداء والإنذار والتحكم والإنارة الحرجة دون انقطاع. وما إن يبلغ المولد سرعته حتى يُغلق قاطعه على لوحة مفاتيح الطوارئ وتُستعاد كل أحمال الطوارئ. ويبث نظام النداء والإنذار الإنذارات والتعليمات في أنحاء المجمع، وينسق مشغلو اللاسلكي أي مروحيات أو سفن."
   ],
   [
    "Power arrives from the main switchboards and from the Emergency generator. It leaves to the Accommodation block and temporary refuge, the Helideck lights and panel, the Fire water pumps controls, essential loads in the Utilities: air, nitrogen, potable water, the Lifeboats and escape routes lighting and loudspeakers, and the Pedestal crane. Signals from the PA/GA, telephones, fire and gas system and radios converge here. Voice and data links run across the bridge to the production platform and out to shore.",
    "تصل الكهرباء من لوحات المفاتيح الرئيسية ومن مولد الطوارئ. وتخرج إلى مبنى الإقامة والملجأ المؤقت، وأضواء مهبط المروحيات ولوحته، وأجهزة تحكم مضخات ماء الإطفاء، والأحمال الأساسية في المرافق: الهواء والنيتروجين ومياه الشرب، وإنارة قوارب النجاة وطرق الهروب ومكبرات الصوت فيها، والرافعة القاعدية. وتتجمع هنا إشارات النداء والإنذار والهواتف ونظام الحريق والغاز وأجهزة اللاسلكي. وتمتد وصلات الصوت والبيانات عبر الجسر إلى منصة الإنتاج وإلى الشاطئ."
   ],
   [
    "Every safety function on the platform passes through this room: the refuge's lighting and ventilation, escape lighting, helideck lighting, PA/GA, radio and fire pump controls. It turns the emergency generator's output into useful power and makes sure nothing critical goes dark during the switchover. If the room fails, the crew lose alarms, announcements and contact with the outside world just when they need them most. That is why its batteries are duplicated, its cables are routed separately, and it is protected from fire like the refuge itself.",
    "تمر كل وظيفة أمان في المنصة عبر هذه الغرفة: إنارة الملجأ وتهويته، وإنارة الهروب، وإنارة مهبط المروحيات، والنداء والإنذار، واللاسلكي، وأجهزة تحكم مضخات الإطفاء. فهي تحوّل خرج مولد الطوارئ إلى كهرباء مفيدة، وتضمن ألا ينطفئ أي شيء حرج أثناء التحويل. وإذا تعطلت الغرفة يفقد الطاقم الإنذارات والإعلانات والاتصال بالعالم الخارجي في أشد أوقات الحاجة إليها. ولهذا تكون بطارياتها مزدوجة، وتُمد كابلاتها في مسارات منفصلة، وتُحمى من الحريق كالملجأ نفسه."
   ],
   [
    "The room is an enclosed space within or beside the accommodation block, on the side away from the production platform, kept as a safe, non-hazardous area. Ordinary industrial switchgear, UPS and telecom equipment can therefore be used inside. Its ventilation, like that of the quarters, draws from a gas-free location and is shut down by gas detectors at the intake. Because the equipment it feeds stands in Zone 2 decks outside, the outgoing circuits must suit Ex field equipment, and items mounted on its outer walls, such as lights at the door, must be rated for the zone outside, for example Ex ec or Ex e.",
    "الغرفة مكان مغلق داخل مبنى الإقامة أو بجواره، على الجانب البعيد عن منصة الإنتاج، وتُبقى منطقة آمنة غير خطرة. لذا يمكن استخدام مفاتيح وUPS ومعدات اتصالات صناعية عادية في داخلها. وتسحب تهويتها، مثل تهوية أماكن الإقامة، من موقع خالٍ من الغاز، وتوقفها كواشف الغاز عند المأخذ. ولأن المعدات التي تغذيها تقف على أسطح المنطقة 2 في الخارج، يجب أن تناسب الدوائر الخارجة معدات Ex الميدانية، ويجب أن تكون البنود المثبتة على جدرانها الخارجية، مثل الأضواء عند الباب، مصنفة للمنطقة في الخارج، مثل Ex ec أو Ex e."
   ],
   [
    "The register gives this room typically 1 LV switchboard, the emergency switchboard itself, and 2 UPS and battery systems, so that one can fail or be maintained without losing critical supplies. It lists 12 luminaires and 4 emergency or escape lights, and 4 socket outlets for test equipment; the register records these as Ex items, which matches the practice of using zone-rated fittings at doors and outer walls. About 120 metres of cable tray carry the emergency feeders and communication cables out to the platform's units.",
    "يخصص السجل لهذه الغرفة عادة لوحة مفاتيح منخفضة الجهد واحدة، هي لوحة مفاتيح الطوارئ نفسها، ونظامي UPS وبطاريات، كي يتعطل أحدهما أو يُصان دون فقدان التغذيات الحرجة. ويذكر 12 مصباحًا و4 مصابيح طوارئ أو هروب، و4 مقابس لمعدات الاختبار؛ ويسجلها السجل بنود Ex، وهو ما يوافق ممارسة استخدام تجهيزات مصنفة للمنطقة عند الأبواب والجدران الخارجية. ويحمل نحو 120 مترًا من حوامل الكابلات مغذيات الطوارئ وكابلات الاتصال إلى وحدات المنصة."
   ]
  ],
  "ex": [
   "The room itself is safe-area equipment, but it powers every Ex emergency light, loudspeaker and station on the platform; suppliers who understand emergency circuits can sell the complete chain from UPS to Ex fitting.",
   "الغرفة نفسها معدات منطقة آمنة، لكنها تغذي كل مصباح طوارئ ومكبر صوت ومحطة من نوع Ex في المنصة؛ والموردون الذين يفهمون دوائر الطوارئ يستطيعون بيع السلسلة كاملة من UPS إلى تجهيزة Ex."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Pigging (https://en.wikipedia.org/wiki/Pigging); Gas flare (https://en.wikipedia.org/wiki/Gas_flare); Produced water (https://en.wikipedia.org/wiki/Produced_water); Hydrocyclone (https://en.wikipedia.org/wiki/Hydrocyclone); Glycol dehydration (https://en.wikipedia.org/wiki/Glycol_dehydration); Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Lifeboat (shipboard) (https://en.wikipedia.org/wiki/Lifeboat_(shipboard)); Helipad (https://en.wikipedia.org/wiki/Helipad); Emergency power system (https://en.wikipedia.org/wiki/Emergency_power_system); Reverse osmosis (https://en.wikipedia.org/wiki/Reverse_osmosis); Academy facility register"
 },
 {
  "id": "c-gasplant-slug",
  "fac": "gasplant",
  "unit": "slug",
  "track": "og",
  "t": [
   "The inlet slug catcher and separation, in depth",
   "مصيدة السدادات السائلة والفصل عند المدخل، بتعمق"
  ],
  "lead": [
   "The first area the raw gas meets: it absorbs liquid surges from the incoming lines and splits the stream into gas, condensate and water before any treatment begins.",
   "أول منطقة يصل إليها الغاز الخام: تمتص اندفاعات السوائل القادمة في الخطوط وتفصل التيار إلى غاز ومتكثفات وماء قبل أن تبدأ أي معالجة."
  ],
  "p": [
   [
    "The inlet slug catcher and separation area is the front door of the gas processing plant. Raw gas arrives from GOSPs and gas wells through long pipelines, and it rarely flows smoothly: liquid collects in low points and then travels as large plugs, called slugs, that can hit the plant in sudden waves. This area exists to swallow those waves and to remove free liquid early, so that the treating and cooling units downstream receive a steady, predictable gas stream they can actually process.",
    "منطقة مصيدة السدادات السائلة والفصل عند المدخل هي البوابة الأمامية لمصنع معالجة الغاز. يصل الغاز الخام من معامل فصل الغاز عن الزيت (GOSP) ومن آبار الغاز عبر خطوط أنابيب طويلة، ونادرا ما يتدفق بانتظام: إذ يتجمع السائل في المواضع المنخفضة ثم ينتقل على شكل كتل كبيرة تسمى السدادات السائلة، قد تضرب المصنع في موجات مفاجئة. توجد هذه المنطقة لتبتلع تلك الموجات وتزيل السائل الحر مبكرا، كي تتلقى وحدات المعالجة والتبريد اللاحقة تيار غاز ثابتا يمكن التنبؤ به وتستطيع معالجته فعلا."
   ],
   [
    "The register describes a finger-type slug catcher: several long parallel pipes laid on a slight slope, fed from a common inlet. According to the Wikipedia article on slug catchers, the inlet typically splits into two, four, six or eight horizontal fingers, and the lower pipes are commonly 100 to 250 m long. Downstream of the fingers stand inlet separators, which are pressure vessels that complete the split of gas, hydrocarbon condensate and water. Around them sit headers, isolation valves, actuated valves, drains and the instruments that watch levels and pressures.",
    "يصف سجل الأكاديمية مصيدة من النوع الإصبعي: عدة أنابيب طويلة متوازية موضوعة على ميل خفيف وتغذيها فتحة دخول مشتركة. ووفق مقالة ويكيبيديا عن مصائد السدادات، يتفرع المدخل عادة إلى إصبعين أو أربعة أو ستة أو ثمانية أصابع أفقية، وتبلغ أطوال الأنابيب السفلية عادة من 100 إلى 250 مترا. وبعد الأصابع تقف فواصل المدخل، وهي أوعية ضغط تكمل فصل الغاز عن المتكثفات الهيدروكربونية والماء. وحولها مجمعات وصمامات عزل وصمامات مشغلة آليا ومصارف، وأجهزة قياس تراقب المستويات والضغوط."
   ],
   [
    "The principle is simple storage plus gravity. When a slug enters, the gas keeps moving along the upper part of each finger while the heavier liquid drops and runs down the slope into the lower storage section. The fingers act as a buffer big enough for the largest expected slug, and the collected liquid is then drained away at a slower, controlled rate, ideally emptying before the next surge arrives. Slugs also appear when a pig is run through the incoming line, so this buffer is essential during pigging. The inlet separators then give the remaining droplets time to settle out.",
    "المبدأ بسيط: تخزين مع الاستفادة من الجاذبية. عندما تدخل سدادة سائلة، يواصل الغاز سيره في الجزء العلوي من كل إصبع، بينما يهبط السائل الأثقل وينساب مع الميل إلى قسم التخزين السفلي. تعمل الأصابع كمخزن مؤقت يتسع لأكبر سدادة متوقعة، ثم يصرف السائل المتجمع بمعدل أبطأ ومضبوط، ويفضل أن يفرغ قبل وصول الاندفاع التالي. وتظهر السدادات أيضا عند تمرير كاشطة (Pig) في الخط القادم، لذا يصبح هذا المخزن ضروريا أثناء عمليات الكشط. ثم تمنح فواصل المدخل القطيرات المتبقية وقتا كافيا لتترسب."
   ],
   [
    "Wet raw gas comes in from outside the plant, from the GOSP gas lines and the gas well flowlines. The separated gas goes forward to the Acid gas removal (amine unit), which is the next step of the train. The recovered hydrocarbon condensate is stabilised and routed onward with the plant's liquids, and the produced water goes to treatment. Liquids drained from the fingers during a pigging run follow the same paths. The area also sends its level, pressure and valve-position signals to the control room in the Substations and control building.",
    "يدخل الغاز الخام الرطب من خارج المصنع، من خطوط غاز معامل الفصل ومن خطوط تدفق آبار الغاز. ويتجه الغاز المفصول إلى وحدة إزالة الغازات الحمضية (وحدة الأمين)، وهي الخطوة التالية في القطار. أما المتكثفات الهيدروكربونية المستردة فتثبت وتوجه مع سوائل المصنع، ويذهب الماء المنتج إلى المعالجة. وتسلك السوائل المصروفة من الأصابع أثناء عملية الكشط المسارات نفسها. كما ترسل المنطقة إشارات المستوى والضغط ومواضع الصمامات إلى غرفة التحكم في مبنى المحطات الفرعية والتحكم."
   ],
   [
    "Every unit behind the inlet depends on this buffer. An amine contactor flooded with liquid hydrocarbons foams and loses its ability to absorb acid gas; a molecular-sieve bed hit by free water is overloaded; a cryogenic cold box can be damaged by liquid arriving where only gas is expected. If the slug catcher is bypassed or full, the plant must cut its intake or trip, so sales gas, NGL and sulfur production all fall together. In short, the inlet area protects the stability of the whole train.",
    "تعتمد كل وحدة خلف المدخل على هذا المخزن المؤقت. فعمود تلامس الأمين الذي يغمره سائل هيدروكربوني يرغي ويفقد قدرته على امتصاص الغاز الحمضي، وطبقة المناخل الجزيئية التي يصلها ماء حر تتحمل فوق طاقتها، وقد يتضرر الصندوق البارد شديد البرودة إذا وصله سائل حيث لا ينتظر إلا الغاز. وإذا تم تجاوز المصيدة أو امتلأت، يضطر المصنع إلى خفض كمية الدخل أو التوقف، فينخفض إنتاج غاز البيع وسوائل الغاز الطبيعي والكبريت معا. باختصار، تحمي منطقة المدخل استقرار القطار بأكمله."
   ],
   [
    "The area sits outdoors, close to where the pipelines enter the plot, because the fingers are long and heavy and are best kept at grade with open air around them to disperse any leak. The register classifies it as Zone 2: gas appears only in abnormal situations such as a flange or valve-seal leak, and only briefly. With the plant's gas group IIB and class T3, equipment needs at least EPL Gc. Zone 2 allows non-sparking designs (Ex ec or Ex nA), increased safety (Ex e), flameproof enclosures that contain any internal explosion (Ex d), or intrinsically safe circuits (Ex i).",
    "تقع المنطقة في الهواء الطلق قرب نقطة دخول خطوط الأنابيب إلى الموقع، لأن الأصابع طويلة وثقيلة ويحسن إبقاؤها على مستوى الأرض والهواء المفتوح حولها ليبدد أي تسرب. ويصنفها السجل منطقة 2 (Zone 2): لا يظهر الغاز إلا في حالات غير طبيعية مثل تسرب من شفة أو من حشوة صمام، ولفترة قصيرة. ومع مجموعة الغاز IIB وفئة الحرارة T3 للمصنع، تحتاج المعدات إلى مستوى حماية Gc على الأقل. وتسمح المنطقة 2 بالتصاميم غير المولدة للشرر (Ex ec أو Ex nA)، أو السلامة المعززة (Ex e)، أو الأغلفة المقاومة للهب التي تحتوي أي انفجار داخلي (Ex d)، أو الدوائر الآمنة جوهريا (Ex i)."
   ],
   [
    "The register typically lists for this area 4 local control stations and 4 multi-function control panels beside the actuated valves, so operators can open, stop or close a valve while watching it. Two emergency stop stations stand on the escape routes. Two power junction boxes split supply cables to the valve actuators, and 4 instrument junction boxes gather transmitter signals. Sixteen Ex luminaires light the valve banks and platforms, 2 Ex socket outlets serve maintenance tools, and about 200 m of cable tray with some 40 certified Ex cable glands carry and terminate the cables.",
    "يذكر السجل عادة لهذه المنطقة 4 محطات تحكم محلية (LCS) و4 لوحات تحكم متعددة الوظائف بجانب الصمامات المشغلة، ليتمكن المشغل من فتح الصمام أو إيقافه أو غلقه وهو يراقبه. وتقف محطتا إيقاف طوارئ على طرق الهروب. وتوزع علبتا توصيل للطاقة كابلات التغذية على مشغلات الصمامات، وتجمع 4 علب توصيل للأجهزة إشارات المرسلات. وتضيء 16 وحدة إنارة Ex مجموعات الصمامات والمنصات، وتخدم مأخذا كهرباء Ex عدد الصيانة، وتحمل نحو 200 متر من حوامل الكابلات قرابة 40 جلبة كابل Ex معتمدة تنهي الكابلات."
   ]
  ],
  "ex": [
   "For a supplier, the inlet area is a valve-control job: LCS units, junction boxes and lighting for IIB, T3, Zone 2 outdoors, built to resist sun, dust and H₂S. It is often expanded when new gas lines are tied in.",
   "بالنسبة للمورد، منطقة المدخل عمل يدور حول التحكم في الصمامات: محطات تحكم محلية وعلب توصيل وإنارة لمجموعة IIB وفئة T3 في منطقة 2 خارجية، مصنوعة لتقاوم الشمس والغبار وكبريتيد الهيدروجين. وكثيرا ما توسع عند ربط خطوط غاز جديدة."
  ],
  "src": [],
  "srcText": "Sources: Slug catcher (https://en.wikipedia.org/wiki/Slug_catcher); Natural-gas processing (https://en.wikipedia.org/wiki/Natural-gas_processing); Academy facility register (units.json)"
 },
 {
  "id": "c-gasplant-agr",
  "fac": "gasplant",
  "unit": "agr",
  "track": "og",
  "t": [
   "The acid gas removal (amine) unit, in depth",
   "وحدة إزالة الغازات الحمضية (الأمين)، بتعمق"
  ],
  "lead": [
   "A pair of tall columns in which a circulating amine solution strips H₂S and CO₂ out of the raw gas, turning sour gas into sweet gas.",
   "زوج من الأعمدة الطويلة يزيل فيها محلول أمين دائر كبريتيد الهيدروجين وثاني أكسيد الكربون من الغاز الخام، فيتحول الغاز الحامض إلى غاز حلو."
  ],
  "p": [
   [
    "The acid gas removal unit makes sour gas sweet. Raw gas in this region often carries hydrogen sulfide, which is toxic and corrosive, and carbon dioxide, which lowers the heating value and can freeze in the cold sections later. Sales gas must meet tight limits: the Wikipedia article on natural-gas processing gives a common H₂S limit of about 4 ppm and a CO₂ cap of two to three percent. The amine unit is where the plant brings the gas within those limits, and it also produces the acid gas that feeds sulfur recovery.",
    "تحول وحدة إزالة الغازات الحمضية الغاز الحامض إلى غاز حلو. فالغاز الخام في هذه المنطقة يحمل غالبا كبريتيد الهيدروجين، وهو سام وأكال، وثاني أكسيد الكربون الذي يخفض القيمة الحرارية وقد يتجمد لاحقا في الأقسام الباردة. ويجب أن يفي غاز البيع بحدود صارمة: إذ تذكر مقالة ويكيبيديا عن معالجة الغاز الطبيعي حدا شائعا لكبريتيد الهيدروجين يبلغ نحو 4 أجزاء في المليون، وسقفا لثاني أكسيد الكربون من اثنين إلى ثلاثة في المئة. وحدة الأمين هي المكان الذي يدخل فيه المصنع الغاز ضمن هذه الحدود، وهي أيضا تنتج الغاز الحمضي الذي يغذي استرداد الكبريت."
   ],
   [
    "Its heart is two columns. The absorber, or contactor, is a tall vessel full of trays or packing where gas and liquid meet. The regenerator, or still, is a second column with a steam reboiler at its base. Between them sit lean/rich amine heat exchangers, which save energy by swapping heat between the two amine streams, plus filters and a flash drum. Large amine circulation pumps, often driven by medium-voltage motors, keep the solution moving, reflux pumps return condensed water to the still, and air coolers trim the temperatures.",
    "قلب الوحدة عمودان. الممتص، أو عمود التلامس، وعاء طويل مملوء بالصواني أو الحشوات يلتقي فيه الغاز والسائل. والمجدد، أو عمود التقطير، عمود ثان في قاعدته غلاية بخارية. وبينهما مبادلات حرارية بين الأمين الفقير والأمين الغني توفر الطاقة بتبادل الحرارة بين التيارين، إضافة إلى مرشحات ووعاء تبخير سريع. وتحافظ مضخات تدوير الأمين الكبيرة، التي تدار غالبا بمحركات جهد متوسط، على حركة المحلول، وتعيد مضخات الارتجاع الماء المكثف إلى عمود التقطير، وتضبط المبردات الهوائية درجات الحرارة."
   ],
   [
    "The process is a loop. Lean amine, a water solution of an amine such as MEA, DEA or MDEA, enters the top of the absorber and flows down while sour gas rises from the bottom. The amine reacts with H₂S and CO₂ and leaves the bottom as rich amine; sweet gas leaves the top. Wikipedia's amine treating article shows a typical absorber range of 35 to 50 °C. The rich amine is heated in the exchanger and fed to the regenerator, where reboiler heat breaks the bond and releases the acid gas overhead. The regenerated lean amine is cooled and pumped back to the absorber.",
    "العملية حلقة مغلقة. يدخل الأمين الفقير، وهو محلول مائي لأمين مثل MEA أو DEA أو MDEA، من قمة الممتص وينساب إلى الأسفل بينما يصعد الغاز الحامض من القاع. يتفاعل الأمين مع كبريتيد الهيدروجين وثاني أكسيد الكربون ويخرج من القاع أمينا غنيا، ويخرج الغاز الحلو من القمة. وتبين مقالة ويكيبيديا عن معالجة الغاز بالأمين نطاقا نموذجيا للممتص من 35 إلى 50 درجة مئوية. يسخن الأمين الغني في المبادل ويغذى إلى المجدد، حيث تكسر حرارة الغلاية الارتباط وتطلق الغاز الحمضي من القمة. ثم يبرد الأمين الفقير المجدد ويضخ عائدا إلى الممتص."
   ],
   [
    "Sour gas comes in from the Inlet slug catcher and separation. Sweet but still wet gas leaves the absorber top for Dehydration and mercury removal. The concentrated acid gas from the regenerator overhead goes to the Sulfur recovery unit (Claus), which turns its H₂S into sulfur. Heat is rejected through the Air coolers on the pipe rack, and electrical power for the large pumps and motors comes from the switchgear and MCCs in the Substations and control building, which also house the control system that runs the loop.",
    "يأتي الغاز الحامض من مصيدة السدادات السائلة والفصل عند المدخل. ويخرج الغاز الحلو، الذي لا يزال رطبا، من قمة الممتص متجها إلى وحدة نزع الماء وإزالة الزئبق. ويذهب الغاز الحمضي المركز من قمة المجدد إلى وحدة استرداد الكبريت (كلاوس) التي تحول كبريتيد الهيدروجين فيه إلى كبريت. وتطرح الحرارة عبر المبردات الهوائية فوق حامل الأنابيب، وتأتي الطاقة الكهربائية للمضخات والمحركات الكبيرة من المفاتيح الكهربائية ومراكز التحكم في المحركات (MCC) في مبنى المحطات الفرعية والتحكم، الذي يضم أيضا نظام التحكم الذي يدير الحلقة."
   ],
   [
    "Downstream units are designed for sweet gas. Without amine treatment, H₂S would corrode equipment and endanger people, and CO₂ could freeze in the cold box of NGL recovery. The sulfur unit has no feed at all when the amine unit stops, and the sales gas could not meet its specification. In practice an amine trip forces the whole train to shut in or divert gas to flare, so the reliability of its pumps and their motor controls directly decides how much the plant can deliver.",
    "صممت الوحدات اللاحقة لتستقبل غازا حلوا. فبدون المعالجة بالأمين يؤدي كبريتيد الهيدروجين إلى تآكل المعدات وتعريض الناس للخطر، وقد يتجمد ثاني أكسيد الكربون في الصندوق البارد لوحدة استرداد سوائل الغاز. وتفقد وحدة الكبريت تغذيتها كليا عندما تتوقف وحدة الأمين، ولا يستطيع غاز البيع أن يفي بمواصفاته. وعمليا، يجبر توقف وحدة الأمين القطار بأكمله على الإغلاق أو تحويل الغاز إلى الشعلة، لذا فإن موثوقية مضخاتها وأنظمة التحكم في محركاتها تحدد مباشرة كمية ما يستطيع المصنع تسليمه."
   ],
   [
    "The columns stand outdoors in the open process area, with platforms at several heights reached by ladders and stairs, so wind can carry away any small leak. The register rates the unit Zone 2, because the process is closed and gas escapes only through abnormal leaks at flanges or pump seals. H₂S and heavier hydrocarbons push the plant into gas group IIB, with T3. Pumps use motors and stations rated for IIB T3 at EPL Gc or better; flameproof Ex d enclosures, increased safety Ex e terminals and Ex i signal loops are all used.",
    "تقف الأعمدة في الهواء الطلق في منطقة المعالجة المفتوحة، مع منصات على عدة ارتفاعات يصل إليها بالسلالم الرأسية والدرج، ليحمل الهواء أي تسرب صغير بعيدا. ويصنف السجل الوحدة منطقة 2، لأن العملية مغلقة ولا يتسرب الغاز إلا من تسريبات غير طبيعية عند الشفاه أو حشوات المضخات. ويدفع كبريتيد الهيدروجين والهيدروكربونات الأثقل المصنع إلى مجموعة الغاز IIB مع فئة الحرارة T3. وتستخدم المضخات محركات ومحطات مصنفة IIB T3 بمستوى حماية Gc أو أعلى، وتستعمل الأغلفة المقاومة للهب Ex d وأطراف التوصيل ذات السلامة المعززة Ex e وحلقات الإشارة Ex i."
   ],
   [
    "The register typically gives this unit 16 local control stations, one beside each pump and fan motor, so the motor can be stopped on the spot for maintenance. Six power junction boxes and 10 instrument junction boxes link field devices to the trays. One Ex distribution board feeds the area's lighting and small power. Forty Ex luminaires light the column platforms and pump bays, and 8 emergency escape lights keep ladders and stairs visible during a power loss. Four Ex sockets, about 500 m of cable tray and some 120 Ex cable glands complete the list.",
    "يمنح السجل هذه الوحدة عادة 16 محطة تحكم محلية، واحدة بجانب كل محرك مضخة أو مروحة، ليمكن إيقاف المحرك في مكانه أثناء الصيانة. وتربط 6 علب توصيل للطاقة و10 علب توصيل للأجهزة الأجهزة الميدانية بحوامل الكابلات. وتغذي لوحة توزيع Ex واحدة إنارة المنطقة والقدرة الصغيرة. وتضيء 40 وحدة إنارة Ex منصات الأعمدة وأحواض المضخات، وتبقي 8 وحدات إنارة طوارئ للهروب السلالم والدرج مرئية عند انقطاع الكهرباء. وتكمل القائمة 4 مآخذ Ex ونحو 500 متر من حوامل الكابلات وقرابة 120 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "The amine unit is one of the richest areas for LCS units and platform lighting in a gas plant, all for IIB T3, and its H₂S atmosphere rewards stainless or suitably protected materials.",
   "وحدة الأمين من أغنى مناطق مصنع الغاز بمحطات التحكم المحلية وإنارة المنصات، وكلها لمجموعة IIB وفئة T3، وجوها المحمل بكبريتيد الهيدروجين يفضل المواد غير القابلة للصدأ أو المحمية بشكل مناسب."
  ],
  "src": [],
  "srcText": "Sources: Amine gas treating (https://en.wikipedia.org/wiki/Amine_gas_treating); Natural-gas processing (https://en.wikipedia.org/wiki/Natural-gas_processing); Academy facility register (units.json)"
 },
 {
  "id": "c-gasplant-sru",
  "fac": "gasplant",
  "unit": "sru",
  "track": "og",
  "t": [
   "The sulfur recovery unit (Claus), in depth",
   "وحدة استرداد الكبريت (كلاوس)، بتعمق"
  ],
  "lead": [
   "The unit that turns the toxic H₂S removed from the gas into liquid elemental sulfur, using a furnace, catalytic converters and condensers.",
   "الوحدة التي تحول كبريتيد الهيدروجين السام المزال من الغاز إلى كبريت عنصري سائل، باستخدام فرن ومحولات حفزية ومكثفات."
  ],
  "p": [
   [
    "The sulfur recovery unit exists because the H₂S stripped out by the amine unit cannot simply be released or burned to the air. It is lethal at low concentrations, and burning it alone would send large amounts of sulfur dioxide into the atmosphere. The Claus unit converts it into elemental sulfur, a stable product that can be stored, shipped and sold. Wikipedia's Claus process article notes that world output of recovered sulfur, mostly from hydrocarbon processing, was 64 million tonnes in 2005, which shows how central this step has become.",
    "توجد وحدة استرداد الكبريت لأن كبريتيد الهيدروجين الذي تنزعه وحدة الأمين لا يمكن إطلاقه أو حرقه في الهواء ببساطة. فهو قاتل بتراكيز منخفضة، وحرقه وحده يرسل كميات كبيرة من ثاني أكسيد الكبريت إلى الجو. تحوله وحدة كلاوس إلى كبريت عنصري، وهو منتج مستقر يمكن تخزينه وشحنه وبيعه. وتذكر مقالة ويكيبيديا عن عملية كلاوس أن الإنتاج العالمي من الكبريت المسترد، ومعظمه من معالجة الهيدروكربونات، بلغ 64 مليون طن في عام 2005، مما يبين مدى مركزية هذه الخطوة."
   ],
   [
    "The register lists the main parts: a reaction furnace with its burner, a waste heat boiler that cools the hot gas while raising steam, a series of catalytic converters each followed by a sulfur condenser, a sulfur pit where the liquid product collects and is degassed, and a tail-gas unit that cleans what is left. Air blowers supply combustion air, and sulfur transfer pumps move the product. Because liquid sulfur must stay hot, every sulfur line is jacketed with steam or traced with electric heating cable.",
    "يذكر السجل الأجزاء الرئيسية: فرن تفاعل مع حارقه، وغلاية استرداد حرارة تبرد الغاز الساخن وتنتج البخار، وسلسلة من المحولات الحفزية يتبع كلا منها مكثف كبريت، وحفرة كبريت يتجمع فيها المنتج السائل وتنزع منه الغازات، ووحدة لمعالجة الغاز المتبقي تنظف ما تبقى. وتوفر نافخات الهواء هواء الاحتراق، وتنقل مضخات الكبريت المنتج. ولأن الكبريت السائل يجب أن يبقى ساخنا، يحاط كل خط كبريت بغلاف بخاري أو يتبع بكابل تسخين كهربائي."
   ],
   [
    "The Claus process runs in two stages. In the thermal stage, roughly one third of the H₂S is burned to sulfur dioxide in the furnace at temperatures above 850 °C, and this step alone yields 60 to 70% of the sulfur, according to the Wikipedia article. In the catalytic stage, the remaining H₂S reacts with that SO₂ over an alumina or titania catalyst, usually in up to three beds, each cooler than the last. After every pass a condenser drops the sulfur out as liquid. Liquid sulfur melts at 115 °C and thickens sharply above about 160 °C, so its temperature is held in that window.",
    "تعمل عملية كلاوس على مرحلتين. في المرحلة الحرارية، يحرق نحو ثلث كبريتيد الهيدروجين إلى ثاني أكسيد الكبريت في الفرن عند درجات حرارة تفوق 850 درجة مئوية، وتنتج هذه الخطوة وحدها من 60 إلى 70 في المئة من الكبريت، وفق مقالة ويكيبيديا. وفي المرحلة الحفزية، يتفاعل كبريتيد الهيدروجين المتبقي مع ثاني أكسيد الكبريت هذا فوق محفز من أكسيد الألومنيوم أو ثاني أكسيد التيتانيوم، عادة في ثلاث طبقات كحد أقصى، كل منها أبرد من سابقتها. وبعد كل مرور يسقط مكثف الكبريت سائلا. ينصهر الكبريت عند 115 درجة مئوية ويزداد لزوجة بشدة فوق نحو 160 درجة، لذا تبقى حرارته ضمن هذا النطاق."
   ],
   [
    "Its feed is the concentrated acid gas from the regenerator overhead of the Acid gas removal (amine unit). Steam raised in the waste heat boiler is exported to the plant's steam system, which in turn heats reboilers such as those of the amine regenerator. Liquid sulfur leaves the pit for storage and loading, and the treated tail gas goes to an incinerator and stack. Motor power and the heat-tracing supply come from the Substations and control building, and the unit's controls report to the control room there.",
    "تغذيته هي الغاز الحمضي المركز القادم من قمة مجدد وحدة إزالة الغازات الحمضية (وحدة الأمين). ويصدر البخار المنتج في غلاية استرداد الحرارة إلى شبكة بخار المصنع، التي تسخن بدورها غلايات مثل غلاية مجدد الأمين. ويغادر الكبريت السائل الحفرة إلى التخزين والتحميل، ويذهب الغاز المتبقي المعالج إلى محرقة ومدخنة. وتأتي قدرة المحركات وتغذية التسخين الكهربائي من مبنى المحطات الفرعية والتحكم، وترسل أنظمة تحكم الوحدة بياناتها إلى غرفة التحكم فيه."
   ],
   [
    "The sulfur unit is the outlet that lets the amine unit keep working. If it stops, the acid gas has nowhere safe to go except a flare or an incinerator, which is usually limited by environmental permits, so the plant may have to reduce the amount of sour gas it treats. In that way a Claus outage can cut sales gas and NGL output, even though the unit itself makes neither. Its steam export also supports other units, so losing it removes a useful heat source.",
    "وحدة الكبريت هي المنفذ الذي يتيح لوحدة الأمين مواصلة العمل. فإذا توقفت، لا يجد الغاز الحمضي مكانا آمنا يذهب إليه سوى الشعلة أو المحرقة، وذلك محدود عادة بالتصاريح البيئية، فقد يضطر المصنع إلى خفض كمية الغاز الحامض التي يعالجها. وبهذا قد يؤدي توقف وحدة كلاوس إلى خفض إنتاج غاز البيع وسوائل الغاز الطبيعي، رغم أن الوحدة نفسها لا تنتج أيا منهما. كما يدعم البخار الذي تصدره وحدات أخرى، فخسارتها تعني فقدان مصدر حراري مفيد."
   ],
   [
    "The unit sits outdoors, usually at a distance from occupied buildings because of the toxic gas inventory, with H₂S detectors around it. The register rates it Zone 1, meaning a flammable atmosphere is likely during normal operation; the sulfur pit vents and frequent opening of sulfur lines release H₂S, which is both toxic and flammable. Equipment must reach EPL Gb for IIB T3. That rules out Zone 2-only designs and calls for flameproof Ex d, increased safety Ex e, Ex i instrument loops, or pressurised Ex p enclosures where an analyser cabinet needs it.",
    "تقع الوحدة في الهواء الطلق، وعادة على مسافة من المباني المأهولة بسبب مخزون الغاز السام، وحولها كواشف لكبريتيد الهيدروجين. ويصنفها السجل منطقة 1 (Zone 1)، أي أن وجود جو قابل للاشتعال مرجح أثناء التشغيل العادي، إذ تطلق فتحات تهوية حفرة الكبريت وفتح خطوط الكبريت المتكرر كبريتيد الهيدروجين، وهو سام وقابل للاشتعال معا. ويجب أن تبلغ المعدات مستوى حماية Gb لمجموعة IIB وفئة T3. وهذا يستبعد التصاميم المخصصة للمنطقة 2 فقط، ويستدعي أغلفة مقاومة للهب Ex d أو سلامة معززة Ex e أو حلقات أجهزة Ex i، أو أغلفة مضغوطة Ex p حيث تحتاجها خزانة محلل."
   ],
   [
    "The register typically lists 10 local control stations for the blowers and sulfur pumps, 4 power junction boxes and 8 instrument junction boxes. One Ex distribution board feeds lighting and small power, including the circuits that run along the heated sulfur lines. Thirty Ex luminaires light the furnace front, converters and pit, 6 emergency lights mark the escape routes, and 3 Ex sockets serve maintenance. About 400 m of cable tray and some 100 Ex cable glands carry the cables; in this atmosphere, glands and enclosures need materials that resist sulfur attack.",
    "يذكر السجل عادة 10 محطات تحكم محلية للنافخات ومضخات الكبريت، و4 علب توصيل للطاقة و8 علب توصيل للأجهزة. وتغذي لوحة توزيع Ex واحدة الإنارة والقدرة الصغيرة، بما في ذلك الدوائر الممتدة على طول خطوط الكبريت المسخنة. وتضيء 30 وحدة إنارة Ex واجهة الفرن والمحولات والحفرة، وتحدد 6 وحدات إنارة طوارئ طرق الهروب، وتخدم 3 مآخذ Ex أعمال الصيانة. وتحمل نحو 400 متر من حوامل الكابلات قرابة 100 جلبة كابل Ex، ويحتاج هذا الجو إلى جلبات وأغلفة من مواد تقاوم هجوم الكبريت."
   ]
  ],
  "ex": [
   "The Claus unit is a Zone 1, IIB T3 area with a corrosive sulfur atmosphere: suppliers need Gb-rated stations, boxes and lighting with corrosion-resistant materials, plus heat-tracing connection boxes.",
   "وحدة كلاوس منطقة 1 لمجموعة IIB وفئة T3 مع جو كبريتي أكال: يحتاج الموردون إلى محطات وعلب وإنارة بمستوى Gb ومن مواد مقاومة للتآكل، إضافة إلى علب توصيل للتسخين الكهربائي."
  ],
  "src": [],
  "srcText": "Sources: Claus process (https://en.wikipedia.org/wiki/Claus_process); Academy facility register (units.json)"
 },
 {
  "id": "c-gasplant-dehy",
  "fac": "gasplant",
  "unit": "dehy",
  "track": "og",
  "t": [
   "Dehydration and mercury removal, in depth",
   "نزع الماء وإزالة الزئبق، بتعمق"
  ],
  "lead": [
   "Switching beds of molecular sieve dry the sweet gas almost completely, and a guard bed strips out mercury, so the cryogenic section can run without ice or corrosion.",
   "طبقات متناوبة من المناخل الجزيئية تجفف الغاز الحلو تجفيفا شبه كامل، وطبقة حماية تنزع الزئبق، كي يعمل القسم شديد البرودة دون جليد أو تآكل."
  ],
  "p": [
   [
    "Gas leaving the amine unit is sweet but saturated with water, because it has just been washed by a water-based solvent. That water must go before the gas is chilled, or it will form ice and gas hydrates that block exchangers and valves. Wikipedia's molecular sieve article notes that for LNG duty water must be brought below 1 ppmv for exactly this reason. Mercury, present in traces in some reservoirs, must also be removed because it attacks the aluminium of cryogenic heat exchangers. This unit does both jobs.",
    "يخرج الغاز من وحدة الأمين حلوا لكنه مشبع بالماء، لأنه غسل للتو بمذيب أساسه الماء. ويجب إزالة هذا الماء قبل تبريد الغاز، وإلا تكون جليد وهيدرات غازية تسد المبادلات والصمامات. وتذكر مقالة ويكيبيديا عن المناخل الجزيئية أن الماء في خدمة الغاز المسال يجب أن ينزل إلى أقل من جزء واحد في المليون حجما لهذا السبب تحديدا. كما يجب إزالة الزئبق، الموجود بآثار ضئيلة في بعض المكامن، لأنه يهاجم ألومنيوم المبادلات الحرارية شديدة البرودة. وتؤدي هذه الوحدة المهمتين معا."
   ],
   [
    "The unit consists of two or more vertical vessels packed with molecular sieve, a solid adsorbent made of aluminosilicate beads with uniform tiny pores. While some beds dry gas, another is regenerated. The regeneration circuit includes a gas heater, which the register lists as an electric process heater in this unit, a cooler and a knock-out drum that collects the water driven off. A separate guard bed filled with a mercury-capturing material sits in the gas line, along with dust filters, switching valves and the instruments that run the sequence.",
    "تتألف الوحدة من وعاءين رأسيين أو أكثر محشوة بالمناخل الجزيئية، وهي مادة صلبة مازة مكونة من حبيبات ألومينوسيليكات ذات مسام دقيقة متجانسة. وبينما تجفف بعض الطبقات الغاز، تجدد طبقة أخرى. وتشمل دائرة التجديد سخان غاز، يذكره السجل في هذه الوحدة سخانا كهربائيا للعمليات، ومبردا ووعاء فصل يجمع الماء المطرود. وتقع في خط الغاز طبقة حماية منفصلة مملوءة بمادة تلتقط الزئبق، مع مرشحات غبار وصمامات تبديل والأجهزة التي تدير التسلسل."
   ],
   [
    "Molecular sieves work by adsorption: water molecules are small enough to enter the pores and are held there strongly, while the methane and heavier molecules pass through. A bed slowly fills with water, so before it is saturated the switching valves send the gas to a fresh bed. The used bed is then heated with a stream of hot, dry regeneration gas; the Wikipedia article gives regeneration temperatures of 175 to 315 °C depending on the sieve type. The hot gas carries the water out, is cooled so the water condenses, and the dried bed waits for its next turn.",
    "تعمل المناخل الجزيئية بالامتزاز: فجزيئات الماء صغيرة بما يكفي لدخول المسام وتحتجز فيها بقوة، بينما تمر جزيئات الميثان والجزيئات الأثقل. تمتلئ الطبقة بالماء تدريجيا، لذا ترسل صمامات التبديل الغاز إلى طبقة جديدة قبل أن تتشبع. ثم تسخن الطبقة المستعملة بتيار من غاز تجديد ساخن وجاف، وتذكر مقالة ويكيبيديا درجات حرارة تجديد من 175 إلى 315 درجة مئوية حسب نوع المنخل. يحمل الغاز الساخن الماء إلى الخارج، ثم يبرد فيتكثف الماء، وتنتظر الطبقة المجففة دورها التالي."
   ],
   [
    "Wet sweet gas arrives from the Acid gas removal (amine unit). Dry, mercury-free gas leaves for NGL recovery (turboexpander, cold box). The regeneration gas is usually a slip of dry gas that, after cooling, rejoins the process or goes to fuel. The condensed water goes to the plant's water treatment. Heat from the regeneration cooler is often rejected through the Air coolers on the pipe rack, and power for the electric heater and valves comes from the Substations and control building.",
    "يصل الغاز الحلو الرطب من وحدة إزالة الغازات الحمضية (وحدة الأمين). ويغادر الغاز الجاف الخالي من الزئبق إلى وحدة استرداد سوائل الغاز الطبيعي (المدد التوربيني، الصندوق البارد). وغاز التجديد عادة جزء صغير من الغاز الجاف يعود بعد تبريده إلى العملية أو يذهب وقودا. ويذهب الماء المكثف إلى معالجة المياه في المصنع. وكثيرا ما تطرح حرارة مبرد التجديد عبر المبردات الهوائية فوق حامل الأنابيب، وتأتي تغذية السخان الكهربائي والصمامات من مبنى المحطات الفرعية والتحكم."
   ],
   [
    "The cryogenic section depends completely on this unit. A few parts per million of water left in the gas can freeze in the cold box and block it within hours, and mercury can slowly crack aluminium exchangers, causing a costly failure. If the dryers trip or a bed breaks through, the turboexpander train must stop, which halts NGL production and the feed of products to the fractionation columns and spheres. Reliable valve switching and heater control are therefore critical.",
    "يعتمد القسم شديد البرودة اعتمادا تاما على هذه الوحدة. فبضعة أجزاء في المليون من الماء المتبقي في الغاز قد تتجمد في الصندوق البارد وتسده خلال ساعات، وقد يسبب الزئبق تشققا بطيئا في مبادلات الألومنيوم فيؤدي إلى عطل مكلف. وإذا توقفت المجففات أو اخترق الماء طبقة ما، يجب إيقاف قطار المدد التوربيني، مما يوقف إنتاج سوائل الغاز وتغذية أعمدة التجزئة والكرات بالمنتجات. لذلك فإن موثوقية تبديل الصمامات والتحكم في السخان أمر حاسم."
   ],
   [
    "The vessels stand outdoors in the process area, with valve platforms and good access for reloading sieve, which is done through the top of the vessels. The register classifies the unit Zone 2, since the gas is enclosed and only abnormal leaks at flanges and the many switching valves could release it. Group IIB and T3 apply. The electric regeneration heater deserves attention: its surfaces and terminal box must stay within T3, so it is built with temperature control and a protection method such as Ex d or Ex e for its connection box.",
    "تقف الأوعية في الهواء الطلق في منطقة المعالجة، مع منصات للصمامات ووصول جيد لإعادة تعبئة المنخل، الذي يتم من قمة الأوعية. ويصنف السجل الوحدة منطقة 2، لأن الغاز محصور ولا يمكن أن ينطلق إلا من تسريبات غير طبيعية عند الشفاه وصمامات التبديل الكثيرة. وتنطبق مجموعة IIB وفئة T3. ويستحق سخان التجديد الكهربائي الانتباه: إذ يجب أن تبقى أسطحه وعلبة أطرافه ضمن T3، لذا يبنى بتحكم في درجة الحرارة وبطريقة حماية مثل Ex d أو Ex e لعلبة التوصيل."
   ],
   [
    "The register typically lists 4 local control stations and 2 multi-function control panels for the regeneration blower, heater and switching valves. Three power junction boxes and 6 instrument junction boxes connect the many valve position switches and transmitters. One electric process heater supplies regeneration heat. Twenty Ex luminaires light the vessel platforms, 2 Ex sockets serve reloading and maintenance work, and about 200 m of cable tray with some 50 Ex cable glands complete the installation.",
    "يذكر السجل عادة 4 محطات تحكم محلية ولوحتي تحكم متعددتي الوظائف لنافخ التجديد والسخان وصمامات التبديل. وتربط 3 علب توصيل للطاقة و6 علب توصيل للأجهزة مفاتيح مواضع الصمامات والمرسلات الكثيرة. ويوفر سخان كهربائي واحد للعمليات حرارة التجديد. وتضيء 20 وحدة إنارة Ex منصات الأوعية، ويخدم مأخذا Ex أعمال إعادة التعبئة والصيانة، وتكمل التركيب نحو 200 متر من حوامل الكابلات وقرابة 50 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "Beyond the usual stations and lighting, the dehydration unit can need an Ex-certified electric process heater with its own temperature controls, a higher-value item that must respect T3.",
   "إلى جانب المحطات والإنارة المعتادة، قد تحتاج وحدة نزع الماء إلى سخان كهربائي للعمليات معتمد Ex مع أنظمة تحكم حراري خاصة به، وهو بند أعلى قيمة يجب أن يلتزم بفئة T3."
  ],
  "src": [],
  "srcText": "Sources: Molecular sieve (https://en.wikipedia.org/wiki/Molecular_sieve); Natural-gas processing (https://en.wikipedia.org/wiki/Natural-gas_processing); Academy facility register (units.json)"
 },
 {
  "id": "c-gasplant-ngl",
  "fac": "gasplant",
  "unit": "ngl",
  "track": "og",
  "t": [
   "NGL recovery (turboexpander and cold box), in depth",
   "استرداد سوائل الغاز الطبيعي (المدد التوربيني والصندوق البارد)، بتعمق"
  ],
  "lead": [
   "The cryogenic heart of the plant: the gas is chilled to around −90 °C so ethane and heavier molecules condense, leaving methane-rich sales gas.",
   "القلب شديد البرودة للمصنع: يبرد الغاز إلى نحو 90 درجة تحت الصفر فيتكثف الإيثان والجزيئات الأثقل، ويبقى غاز بيع غني بالميثان."
  ],
  "p": [
   [
    "NGL recovery is where the plant earns much of its value. Dry gas still contains ethane, propane, butane and heavier molecules that are worth more as separate liquids than as fuel. By chilling the gas to cryogenic temperatures, this unit condenses those heavier components and leaves a lean, methane-rich residue gas that meets the heating-value limits of the sales grid. The facility register notes the gas is chilled to around −90 °C, which is why this section needs the dry, mercury-free feed prepared upstream.",
    "استرداد سوائل الغاز الطبيعي هو المكان الذي يحقق فيه المصنع جزءا كبيرا من قيمته. فالغاز الجاف لا يزال يحتوي على الإيثان والبروبان والبيوتان وجزيئات أثقل قيمتها كسوائل منفصلة أعلى منها كوقود. وبتبريد الغاز إلى درجات حرارة شديدة الانخفاض، تكثف هذه الوحدة المكونات الأثقل وتترك غازا متبقيا فقيرا غنيا بالميثان يفي بحدود القيمة الحرارية لشبكة البيع. ويذكر سجل المنشأة أن الغاز يبرد إلى نحو 90 درجة تحت الصفر، ولهذا يحتاج هذا القسم إلى التغذية الجافة الخالية من الزئبق التي تحضر قبله."
   ],
   [
    "Three items define the unit. The cold box is an insulated steel housing that contains brazed-aluminium plate-fin heat exchangers, where incoming warm gas is cooled by outgoing cold streams. The turboexpander-compressor is a machine with an expansion turbine and a compressor on one shaft. The demethaniser is a tall distillation column working at cryogenic temperature. Around them sit cold separators, a reflux system, NGL product pumps, lube and seal systems for the expander, and many temperature and pressure instruments.",
    "ثلاثة عناصر تحدد الوحدة. الصندوق البارد غلاف فولاذي معزول يحتوي على مبادلات حرارية ذات صفائح وزعانف من الألومنيوم الملحوم، يبرد فيها الغاز الدافئ الداخل بواسطة التيارات الباردة الخارجة. والمدد التوربيني مع الضاغط آلة تجمع توربين تمدد وضاغطا على عمود واحد. وعمود نزع الميثان عمود تقطير طويل يعمل بدرجات حرارة شديدة الانخفاض. وحولها فواصل باردة ونظام ارتجاع ومضخات منتج سوائل الغاز وأنظمة تزييت وإحكام للمدد، والعديد من أجهزة قياس الحرارة والضغط."
   ],
   [
    "The gas first gives up heat in the cold box and partly condenses; a cold separator splits it into liquid and vapour. The vapour then expands through the turboexpander. Because it does work on the turbine wheel, its temperature drops far more than across a valve; Wikipedia's turboexpander article describes an example where the gas falls to about −91 °C. That work drives the compressor on the same shaft, which later recompresses the residue gas. The cold streams enter the demethaniser, where methane boils off the top and the heavier liquids, the NGL, collect at the bottom.",
    "يعطي الغاز أولا حرارته في الصندوق البارد ويتكثف جزئيا، ثم يفصله فاصل بارد إلى سائل وبخار. بعد ذلك يتمدد البخار عبر المدد التوربيني. ولأنه يبذل شغلا على عجلة التوربين، تنخفض حرارته أكثر بكثير مما لو مر عبر صمام، وتصف مقالة ويكيبيديا عن المدد التوربيني مثالا تنخفض فيه حرارة الغاز إلى نحو 91 درجة تحت الصفر. ويدير هذا الشغل الضاغط المركب على العمود نفسه، الذي يعيد لاحقا ضغط الغاز المتبقي. وتدخل التيارات الباردة عمود نزع الميثان، حيث يغلي الميثان من القمة وتتجمع السوائل الأثقل، أي سوائل الغاز الطبيعي، في القاع."
   ],
   [
    "Dry gas comes from Dehydration and mercury removal. The methane-rich residue gas from the demethaniser top is warmed back through the cold box, boosted by the expander's compressor, and sent to the Sales gas compressors. The NGL from the column bottom is pumped to the Fractionation columns. The unit draws power and control from the Substations and control building, and some heat is rejected through the Air coolers on the pipe rack after recompression.",
    "يأتي الغاز الجاف من وحدة نزع الماء وإزالة الزئبق. ويسخن الغاز المتبقي الغني بالميثان من قمة عمود نزع الميثان عائدا عبر الصندوق البارد، ويرفع ضغطه ضاغط المدد، ثم يرسل إلى ضواغط غاز البيع. وتضخ سوائل الغاز الطبيعي من قاع العمود إلى أعمدة التجزئة. وتستمد الوحدة القدرة والتحكم من مبنى المحطات الفرعية والتحكم، وتطرح بعض الحرارة عبر المبردات الهوائية فوق حامل الأنابيب بعد إعادة الضغط."
   ],
   [
    "This unit sets the split between the plant's two main products. If it stops, the fractionation columns run dry, the storage spheres stop filling, and the plant can at best send unprocessed gas to the grid if its quality allows, losing most of the liquid value. The sales gas compressors also lose the boost from the expander. Because the cold box and expander are sensitive to upsets, smooth control and reliable trips matter: a fast, safe shutdown protects very expensive equipment.",
    "تحدد هذه الوحدة القسمة بين المنتجين الرئيسيين للمصنع. فإذا توقفت، تجف أعمدة التجزئة وتتوقف الكرات التخزينية عن الامتلاء، ولا يستطيع المصنع في أحسن الأحوال إلا إرسال غاز غير معالج إلى الشبكة إن سمحت جودته، فيخسر معظم قيمة السوائل. كما تفقد ضواغط غاز البيع رفع الضغط الذي يوفره المدد. ولأن الصندوق البارد والمدد حساسان للاضطرابات، فإن سلاسة التحكم وموثوقية أنظمة الإيقاف مهمة: فالإيقاف السريع الآمن يحمي معدات باهظة الثمن جدا."
   ],
   [
    "The cold box, expander skid and demethaniser stand outdoors, grouped tightly to keep the cold piping short and well insulated, with a crane or hoist access for expander maintenance. The register gives Zone 2: the system is closed and welded, and gas escapes only on abnormal leaks at flanges, expander seals or valve stems. IIB and T3 apply. The cold itself creates a special concern: equipment near cryogenic piping must tolerate condensation and frost, and cable and gland materials must cope with low temperature as well as the desert heat.",
    "يقف الصندوق البارد ووحدة المدد وعمود نزع الميثان في الهواء الطلق، متقاربة بإحكام لإبقاء الأنابيب الباردة قصيرة ومعزولة جيدا، مع إمكانية وصول رافعة لصيانة المدد. ويحدد السجل منطقة 2: فالنظام مغلق وملحوم، ولا يتسرب الغاز إلا في تسريبات غير طبيعية عند الشفاه أو حشوات المدد أو سيقان الصمامات. وتنطبق IIB وT3. ويخلق البرد نفسه اهتماما خاصا: فالمعدات القريبة من الأنابيب شديدة البرودة يجب أن تتحمل التكثف والصقيع، ويجب أن تتحمل مواد الكابلات والجلبات الحرارة المنخفضة إلى جانب حرارة الصحراء."
   ],
   [
    "The register typically lists 6 local control stations for the NGL pumps and expander auxiliaries, 1 multi-function control panel, 3 power junction boxes and 8 instrument junction boxes, the latter reflecting the dense temperature and pressure measurement around the cold box. Twenty-four Ex luminaires and 4 emergency lights cover the platforms and the expander skid, 2 Ex sockets serve maintenance, and about 250 m of cable tray with some 60 Ex cable glands carry the circuits.",
    "يذكر السجل عادة 6 محطات تحكم محلية لمضخات سوائل الغاز وملحقات المدد، ولوحة تحكم واحدة متعددة الوظائف، و3 علب توصيل للطاقة و8 علب توصيل للأجهزة، وتعكس الأخيرة كثافة قياس الحرارة والضغط حول الصندوق البارد. وتغطي 24 وحدة إنارة Ex و4 وحدات إنارة طوارئ المنصات ووحدة المدد، ويخدم مأخذا Ex الصيانة، وتحمل نحو 250 مترا من حوامل الكابلات قرابة 60 جلبة كابل Ex الدوائر."
   ]
  ],
  "ex": [
   "Instrument junction boxes and Ex i loops dominate here; suppliers should check that enclosures, glands and cables are rated for the low temperatures near the cold box as well as the desert ambient.",
   "تهيمن علب توصيل الأجهزة وحلقات Ex i هنا، وعلى الموردين التحقق من أن الأغلفة والجلبات والكابلات مصنفة للحرارة المنخفضة قرب الصندوق البارد إلى جانب الحرارة المحيطة في الصحراء."
  ],
  "src": [],
  "srcText": "Sources: Turboexpander (https://en.wikipedia.org/wiki/Turboexpander); Natural-gas processing (https://en.wikipedia.org/wiki/Natural-gas_processing); Academy facility register (units.json)"
 },
 {
  "id": "c-gasplant-frac",
  "fac": "gasplant",
  "unit": "frac",
  "track": "og",
  "t": [
   "The fractionation columns, in depth",
   "أعمدة التجزئة، بتعمق"
  ],
  "lead": [
   "A train of distillation columns that splits the mixed NGL into ethane, propane, butane and heavier liquids, one product at a time.",
   "قطار من أعمدة التقطير يفصل سوائل الغاز الطبيعي المختلطة إلى إيثان وبروبان وبيوتان وسوائل أثقل، منتجا تلو الآخر."
  ],
  "p": [
   [
    "The NGL leaving the demethaniser is a mixture, and customers want pure products: ethane for petrochemical crackers, propane and butane for LPG and feedstock, and a heavier natural gasoline or condensate cut. The fractionation columns exist to make that split on site. Wikipedia's article on natural-gas processing describes a train of up to five columns in series, from the demethaniser to a butane splitter; the register for this plant names the deethaniser, depropaniser and debutaniser as its main fractionators.",
    "سوائل الغاز الطبيعي الخارجة من عمود نزع الميثان خليط، والعملاء يريدون منتجات نقية: الإيثان لوحدات التكسير البتروكيماوية، والبروبان والبيوتان لغاز البترول المسال وكمادة خام، وقطفة أثقل من الجازولين الطبيعي أو المتكثفات. وتوجد أعمدة التجزئة لإجراء هذا الفصل في الموقع. وتصف مقالة ويكيبيديا عن معالجة الغاز الطبيعي قطارا يصل إلى خمسة أعمدة على التوالي، من عمود نزع الميثان إلى فاصل البيوتان، ويسمي سجل هذا المصنع عمود نزع الإيثان وعمود نزع البروبان وعمود نزع البيوتان أعمدة التجزئة الرئيسية فيه."
   ],
   [
    "Each column is a tall vertical vessel with trays or packing inside. At its base a reboiler, heated by steam or hot oil, boils part of the liquid. At its top the vapour passes to a condenser, which in desert plants is usually a bank of air coolers, and then to a reflux drum. Reflux pumps send part of the condensed liquid back to the top, while product pumps move the rest away. Each column also carries level, pressure and temperature instruments, relief valves, and access platforms at several heights.",
    "كل عمود وعاء رأسي طويل في داخله صواني أو حشوات. وفي قاعدته غلاية، تسخن بالبخار أو بالزيت الساخن، تغلي جزءا من السائل. وفي قمته يمر البخار إلى مكثف، يكون في مصانع الصحراء عادة مجموعة من المبردات الهوائية، ثم إلى وعاء الارتجاع. وترسل مضخات الارتجاع جزءا من السائل المكثف عائدا إلى القمة، بينما تنقل مضخات المنتج الباقي. ويحمل كل عمود أيضا أجهزة قياس للمستوى والضغط والحرارة، وصمامات تنفيس، ومنصات وصول على عدة ارتفاعات."
   ],
   [
    "Distillation separates by boiling point. The column is hottest at the bottom and coolest at the top. Vapour rising from the reboiler meets liquid flowing down from the reflux; on every tray some vapour condenses and some liquid boils, so the lighter molecules gather upward and the heavier ones move down. In the deethaniser ethane leaves the top and the rest goes on; the depropaniser then takes propane overhead, and the debutaniser takes butane, leaving the heaviest liquid at the bottom. More reflux and more trays give a sharper split, at the cost of more energy.",
    "يفصل التقطير حسب درجة الغليان. فالعمود أشد حرارة في القاع وأبرد في القمة. ويلتقي البخار الصاعد من الغلاية بالسائل النازل من الارتجاع، وفي كل صينية يتكثف بعض البخار ويغلي بعض السائل، فتتجمع الجزيئات الأخف إلى الأعلى وتتحرك الأثقل إلى الأسفل. في عمود نزع الإيثان يخرج الإيثان من القمة ويستمر الباقي، ثم يأخذ عمود نزع البروبان البروبان من القمة، ويأخذ عمود نزع البيوتان البيوتان، تاركا السائل الأثقل في القاع. وكلما زاد الارتجاع وعدد الصواني كان الفصل أدق، على حساب طاقة أكبر."
   ],
   [
    "Mixed NGL comes from NGL recovery (turboexpander, cold box). Propane and butane go to the NGL / LPG storage spheres; ethane and the heavier cuts are typically sent by pipeline to petrochemical users, as the facility register describes. Overhead vapour is condensed in the Air coolers on the pipe rack, and pump motors and controls are fed from the Substations and control building. Off-specification product can be recycled through the columns until it meets its limits.",
    "تأتي سوائل الغاز الطبيعي المختلطة من وحدة استرداد سوائل الغاز الطبيعي (المدد التوربيني، الصندوق البارد). ويذهب البروبان والبيوتان إلى كرات تخزين سوائل الغاز وغاز البترول المسال، بينما يرسل الإيثان والقطفات الأثقل عادة بالأنابيب إلى المستخدمين البتروكيماويين، كما يصف سجل المنشأة. ويكثف بخار القمة في المبردات الهوائية فوق حامل الأنابيب، وتتغذى محركات المضخات وأنظمة التحكم من مبنى المحطات الفرعية والتحكم. ويمكن إعادة تدوير المنتج غير المطابق للمواصفات عبر الأعمدة حتى يفي بحدوده."
   ],
   [
    "The fractionators turn a mixed liquid into saleable products. If they stop, the NGL recovery unit has nowhere to send its liquid and must reduce recovery, so more of the valuable ethane and propane stays in the sales gas or is lost. The spheres stop receiving product and downstream customers, such as the petrochemical complex, lose feed. Because reflux and product pumps are vital to stable columns, each pump's motor control is a small but critical link in the chain.",
    "تحول أعمدة التجزئة سائلا مختلطا إلى منتجات قابلة للبيع. فإذا توقفت، لا تجد وحدة استرداد السوائل مكانا ترسل إليه سائلها وتضطر إلى خفض الاسترداد، فيبقى قدر أكبر من الإيثان والبروبان الثمينين في غاز البيع أو يضيع. وتتوقف الكرات عن استقبال المنتج، ويفقد العملاء اللاحقون، مثل المجمع البتروكيماوي، تغذيتهم. ولأن مضخات الارتجاع والمنتج حيوية لاستقرار الأعمدة، فإن التحكم في محرك كل مضخة حلقة صغيرة لكنها حاسمة في السلسلة."
   ],
   [
    "The columns stand outdoors in a row along the pipe rack, which carries the overhead lines up to the air coolers above. Pumps sit at grade beneath, where operators can reach them. The register classifies the area Zone 2: the columns are closed systems and release gas only through abnormal leaks at pump seals and flanges. Because propane and butane vapours are heavier than air, attention goes to low points and trenches. IIB and T3 apply, so motors and LCS units carry Ex d, Ex de or Ex ec protection at Gc or better.",
    "تقف الأعمدة في الهواء الطلق في صف بمحاذاة حامل الأنابيب، الذي يحمل خطوط القمة صعودا إلى المبردات الهوائية فوقه. وتقع المضخات على مستوى الأرض تحتها حيث يصل إليها المشغلون. ويصنف السجل المنطقة منطقة 2: فالأعمدة أنظمة مغلقة ولا تطلق الغاز إلا عبر تسريبات غير طبيعية عند حشوات المضخات والشفاه. ولأن أبخرة البروبان والبيوتان أثقل من الهواء، يتجه الانتباه إلى المواضع المنخفضة والخنادق. وتنطبق IIB وT3، لذا تحمل المحركات ومحطات التحكم المحلية حماية Ex d أو Ex de أو Ex ec بمستوى Gc أو أعلى."
   ],
   [
    "The register typically lists 10 local control stations, one at each reflux and product pump, so a pump can be stopped locally before work starts. Four power junction boxes and 6 instrument junction boxes connect the field. Thirty Ex luminaires light the many column platforms and ladders, and 6 emergency escape lights keep those climbing routes visible if normal power fails. Three Ex sockets, about 300 m of cable tray running up the column structures and some 80 Ex cable glands complete the list.",
    "يذكر السجل عادة 10 محطات تحكم محلية، واحدة عند كل مضخة ارتجاع ومضخة منتج، ليمكن إيقاف المضخة محليا قبل بدء العمل. وتربط 4 علب توصيل للطاقة و6 علب توصيل للأجهزة الميدان. وتضيء 30 وحدة إنارة Ex منصات الأعمدة والسلالم الكثيرة، وتبقي 6 وحدات إنارة طوارئ للهروب طرق الصعود هذه مرئية إذا انقطعت الكهرباء العادية. وتكمل القائمة 3 مآخذ Ex ونحو 300 متر من حوامل الكابلات الممتدة صعودا على هياكل الأعمدة وقرابة 80 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "Columns mean platforms at every level, so lighting and emergency lighting are a large share of the order, together with pump LCS units for IIB T3.",
   "الأعمدة تعني منصات على كل مستوى، لذا تشكل الإنارة وإنارة الطوارئ حصة كبيرة من الطلب، إلى جانب محطات التحكم المحلية للمضخات لمجموعة IIB وفئة T3."
  ],
  "src": [],
  "srcText": "Sources: Fractionating column (https://en.wikipedia.org/wiki/Fractionating_column); Natural-gas processing (https://en.wikipedia.org/wiki/Natural-gas_processing); Academy facility register (units.json)"
 },
 {
  "id": "c-gasplant-aircool",
  "fac": "gasplant",
  "unit": "aircool",
  "track": "og",
  "t": [
   "The air coolers on the pipe rack, in depth",
   "المبردات الهوائية فوق حامل الأنابيب، بتعمق"
  ],
  "lead": [
   "Rows of fan-driven finned-tube bundles on top of the pipe rack that reject the plant's heat to the air instead of to cooling water.",
   "صفوف من حزم الأنابيب المزعنفة تدفعها المراوح فوق حامل الأنابيب، تطرح حرارة المصنع إلى الهواء بدلا من ماء التبريد."
  ],
  "p": [
   [
    "Almost every process step in a gas plant produces heat that must be removed: compressed gas comes out hot, column overheads must be condensed, and amine and regeneration streams must be cooled. In coastal plants this could be done with seawater, but in desert plants water is scarce, so the register notes that air coolers take its place. They are the plant's radiators, and they are spread along the pipe rack so that each hot stream can be cooled close to where it is produced.",
    "تنتج كل خطوة تقريبا في مصنع الغاز حرارة يجب إزالتها: فالغاز المضغوط يخرج ساخنا، وأبخرة قمم الأعمدة يجب تكثيفها، وتيارات الأمين والتجديد يجب تبريدها. وفي المصانع الساحلية يمكن فعل ذلك بماء البحر، أما في مصانع الصحراء فالماء شحيح، ولذلك يذكر السجل أن المبردات الهوائية تحل محله. إنها مشعات المصنع، وتتوزع على طول حامل الأنابيب كي يبرد كل تيار ساخن قرب مكان إنتاجه."
   ],
   [
    "Each cooler is built from bays. A bay holds one or more bundles of finned tubes, in which the hot process fluid flows inside the tubes while air passes over the fins, which greatly enlarge the surface. Below or above the bundles sit axial fans; the register states that each bay has two fans driven by motors of 30 to 55 kW. Plenums guide the air, and some designs add louvres to trim the airflow. Walkways along the top give access to the bundles, headers and fan drives for inspection and cleaning.",
    "يبنى كل مبرد من خلايا. تضم الخلية حزمة أو أكثر من الأنابيب المزعنفة، يجري فيها مائع العملية الساخن داخل الأنابيب بينما يمر الهواء فوق الزعانف التي تكبر السطح كثيرا. وتحت الحزم أو فوقها توجد مراوح محورية، ويذكر السجل أن لكل خلية مروحتين تديرهما محركات قدرتها من 30 إلى 55 كيلوواط. وتوجه حجرات الهواء التيار، وتضيف بعض التصاميم ريشا قابلة للضبط لتعديل تدفق الهواء. وتتيح الممرات العلوية الوصول إلى الحزم والمجمعات ومحركات المراوح للفحص والتنظيف."
   ],
   [
    "The principle is forced convection. The fan pushes or pulls a large volume of ambient air across the finned tubes; heat moves from the hot fluid through the tube wall into the fins and is carried away by the air. The outlet temperature is controlled by switching fans on and off, by changing blade pitch, or by running a motor on a variable speed drive. On a hot desert afternoon the air itself may be very warm, so coolers are sized for the highest ambient, and every fan matters when the temperature peaks.",
    "المبدأ هو الحمل الحراري القسري. تدفع المروحة أو تسحب حجما كبيرا من الهواء المحيط عبر الأنابيب المزعنفة، فتنتقل الحرارة من المائع الساخن عبر جدار الأنبوب إلى الزعانف ويحملها الهواء بعيدا. وتضبط درجة حرارة الخروج بتشغيل المراوح وإيقافها، أو بتغيير زاوية الشفرات، أو بتشغيل المحرك عبر محرك متغير السرعة. وفي ظهيرة صحراوية حارة قد يكون الهواء نفسه دافئا جدا، لذا تحجم المبردات لأعلى درجة حرارة محيطة، وكل مروحة مهمة حين تبلغ الحرارة ذروتها."
   ],
   [
    "Hot streams arrive from the units below: amine from the Acid gas removal (amine unit), regeneration gas from Dehydration and mercury removal, column overheads from the Fractionation columns, and discharge gas from the Sales gas compressors. The same streams return to their units cooled or condensed. The fan motors are fed and controlled from the MCCs in the Substations and control building, with a local control station at each motor.",
    "تصل التيارات الساخنة من الوحدات التي تحتها: الأمين من وحدة إزالة الغازات الحمضية (وحدة الأمين)، وغاز التجديد من وحدة نزع الماء وإزالة الزئبق، وأبخرة القمم من أعمدة التجزئة، وغاز الطرد من ضواغط غاز البيع. وتعود التيارات نفسها إلى وحداتها مبردة أو مكثفة. وتتغذى محركات المراوح ويتحكم بها من مراكز التحكم في المحركات في مبنى المحطات الفرعية والتحكم، مع محطة تحكم محلية عند كل محرك."
   ],
   [
    "Cooling is a shared utility, so losing it hurts several units at once. Without enough cooling, column condensers cannot condense their overheads and pressures rise, amine runs too hot and absorbs less H₂S, and compressor discharge gas enters the grid too warm. Operators then must cut throughput until temperatures recover. A single fan failure is usually tolerable, but several at once on a hot day can limit the whole plant, which is why fan motors and their controls are maintained carefully.",
    "التبريد خدمة مشتركة، لذا فإن فقدانه يضر بعدة وحدات في آن واحد. فبدون تبريد كاف لا تستطيع مكثفات الأعمدة تكثيف أبخرة قممها فترتفع الضغوط، ويعمل الأمين أسخن من اللازم فيمتص كبريتيد هيدروجين أقل، ويدخل غاز طرد الضواغط الشبكة أدفأ من المطلوب. وعندئذ يضطر المشغلون إلى خفض الإنتاجية حتى تعود الحرارة إلى طبيعتها. وتعطل مروحة واحدة يحتمل عادة، لكن تعطل عدة مراوح معا في يوم حار قد يحد من إنتاج المصنع بأكمله، ولهذا تصان محركات المراوح وأنظمة التحكم بها بعناية."
   ],
   [
    "The coolers sit outdoors on top of the pipe rack, high above the process units, so they draw clean air, save plot space and stay away from hot surfaces at grade. The register gives Zone 2: the bundles hold process fluid, and a leak at a header plug or tube joint is abnormal and short-lived, while the strong airflow dilutes it quickly. IIB and T3 apply. The fan motors are commonly Ex ec or Ex d, their terminal boxes Ex e, and local stations at deck level are Ex de or similar, all exposed to sun, dust and vibration.",
    "تقع المبردات في الهواء الطلق فوق حامل الأنابيب، عاليا فوق وحدات المعالجة، فتسحب هواء نظيفا وتوفر مساحة الموقع وتبقى بعيدة عن الأسطح الساخنة على مستوى الأرض. ويحدد السجل منطقة 2: فالحزم تحتوي على مائع العملية، والتسرب عند سدادة مجمع أو وصلة أنبوب غير طبيعي وقصير الأمد، بينما يخففه تيار الهواء القوي بسرعة. وتنطبق IIB وT3. وتكون محركات المراوح عادة Ex ec أو Ex d، وعلب أطرافها Ex e، ومحطات التحكم المحلية عند مستوى السطح Ex de أو ما يشبهها، وكلها معرضة للشمس والغبار والاهتزاز."
   ],
   [
    "The register typically lists 12 local control stations, one per fan motor, mounted at the rack platform beside the drive so a technician can isolate a fan before touching it. Six power junction boxes distribute supply cables along the rack. Twelve Ex luminaires light the walkways, and about 240 m of cable tray running along the rack carry the cables, terminated with some 60 Ex cable glands. There are no instrument boxes listed here, because the coolers are controlled mainly through their motors.",
    "يذكر السجل عادة 12 محطة تحكم محلية، واحدة لكل محرك مروحة، مثبتة على منصة الحامل بجانب المحرك ليتمكن الفني من عزل المروحة قبل لمسها. وتوزع 6 علب توصيل للطاقة كابلات التغذية على طول الحامل. وتضيء 12 وحدة إنارة Ex الممرات، وتحمل نحو 240 مترا من حوامل الكابلات الممتدة على طول الحامل الكابلات، وتنتهي بقرابة 60 جلبة كابل Ex. ولا تذكر هنا علب للأجهزة، لأن المبردات يتحكم بها أساسا من خلال محركاتها."
   ]
  ],
  "ex": [
   "Air coolers are a repeat order: one LCS per fan, many identical units, mounted high, vibrating and in full sun, so robust IIB T3 stations with good UV and IP ratings sell well here.",
   "المبردات الهوائية طلب متكرر: محطة تحكم محلية لكل مروحة، ووحدات كثيرة متطابقة، مثبتة عاليا ومعرضة للاهتزاز والشمس الكاملة، لذا تجد المحطات المتينة لمجموعة IIB وفئة T3 ذات المقاومة الجيدة للأشعة فوق البنفسجية وتصنيف IP الجيد سوقا جيدة هنا."
  ],
  "src": [],
  "srcText": "Sources: Air-cooled heat exchanger (https://en.wikipedia.org/wiki/Air-cooled_heat_exchanger); Academy facility register (units.json)"
 },
 {
  "id": "c-gasplant-salescomp",
  "fac": "gasplant",
  "unit": "salescomp",
  "track": "og",
  "t": [
   "The sales gas compressors, in depth",
   "ضواغط غاز البيع، بتعمق"
  ],
  "lead": [
   "Large centrifugal compressors under a shelter that raise the treated gas to grid pressure and push it into the national gas network.",
   "ضواغط طاردة مركزية كبيرة تحت مظلة ترفع ضغط الغاز المعالج إلى ضغط الشبكة وتدفعه إلى شبكة الغاز الوطنية."
  ],
  "p": [
   [
    "After treatment and NGL recovery, the residue gas has lost much of its pressure in the expander and the many vessels it passed through. The sales gas compressors restore that pressure so the gas can enter the national grid, which the facility register describes as the main destination for sales gas. This is the plant's final step and its link to customers: power stations, industry and other plants all depend on the gas these machines deliver.",
    "بعد المعالجة واسترداد السوائل، يكون الغاز المتبقي قد فقد جزءا كبيرا من ضغطه في المدد وفي الأوعية الكثيرة التي مر بها. وتعيد ضواغط غاز البيع هذا الضغط كي يدخل الغاز الشبكة الوطنية، التي يصفها سجل المنشأة بأنها الوجهة الرئيسية لغاز البيع. هذه هي الخطوة الأخيرة للمصنع وصلته بالعملاء: فمحطات الكهرباء والصناعة والمصانع الأخرى تعتمد كلها على الغاز الذي تسلمه هذه الآلات."
   ],
   [
    "Each train has a large centrifugal compressor driven either by an electric motor or by a gas turbine. Around the machine stand a lube oil skid with pumps, coolers and filters, and a dry gas seal skid that keeps process gas from escaping along the shaft. A suction scrubber removes any droplets before the gas reaches the impellers, a discharge cooler takes away the heat of compression, and an anti-surge valve and recycle line protect the machine. Vibration probes and a machine monitoring panel watch its health.",
    "لكل قطار ضاغط طارد مركزي كبير يدار إما بمحرك كهربائي أو بتوربين غازي. وحول الآلة تقف وحدة زيت التزييت بمضخاتها ومبرداتها ومرشحاتها، ووحدة إحكام الغاز الجاف التي تمنع غاز العملية من التسرب على طول العمود. ويزيل وعاء غسل عند السحب أي قطيرات قبل أن يصل الغاز إلى الدوافع، ويزيل مبرد الطرد حرارة الضغط، ويحمي الآلة صمام منع الاندفاع وخط إعادة التدوير. وتراقب مجسات الاهتزاز ولوحة مراقبة الآلة حالتها."
   ],
   [
    "A centrifugal compressor works by speed. Rotating impellers throw the gas outward at high velocity, and the stationary diffusers around them slow it down, turning that velocity into pressure. Several impellers in series raise the pressure step by step. If the flow becomes too low, the gas can reverse briefly, a violent condition called surge, so a control system opens the anti-surge valve to recycle gas. Wikipedia's compressor station article gives an example where gas is compressed through a modest ratio of about 1:1.4 so that the temperature rise stays limited.",
    "يعمل الضاغط الطارد المركزي بالسرعة. فالدوافع الدوارة تقذف الغاز إلى الخارج بسرعة عالية، والناشرات الثابتة حولها تبطئه، فتحول تلك السرعة إلى ضغط. وترفع عدة دوافع على التوالي الضغط خطوة بخطوة. وإذا انخفض التدفق كثيرا قد ينعكس الغاز لحظيا، وهي حالة عنيفة تسمى الاندفاع (Surge)، لذا يفتح نظام التحكم صمام منع الاندفاع لإعادة تدوير الغاز. وتعطي مقالة ويكيبيديا عن محطات الضغط مثالا يضغط فيه الغاز بنسبة متواضعة تبلغ نحو 1 إلى 1.4 كي يبقى ارتفاع الحرارة محدودا."
   ],
   [
    "The residue gas arrives from NGL recovery (turboexpander, cold box), already partly boosted by the expander's own compressor. After compression, hot gas is cooled in the Air coolers on the pipe rack and then leaves the plant through the export meter into the sales gas pipeline. Large electric drives draw their power from the MV switchgear and variable speed drives in the Substations and control building, where the compressor control and protection systems are also located.",
    "يصل الغاز المتبقي من وحدة استرداد سوائل الغاز الطبيعي (المدد التوربيني، الصندوق البارد) بعد أن رفع ضغطه جزئيا ضاغط المدد نفسه. وبعد الضغط يبرد الغاز الساخن في المبردات الهوائية فوق حامل الأنابيب، ثم يغادر المصنع عبر عداد التصدير إلى خط أنابيب غاز البيع. وتستمد المحركات الكهربائية الكبيرة قدرتها من مفاتيح الجهد المتوسط والمحركات متغيرة السرعة في مبنى المحطات الفرعية والتحكم، حيث تقع أيضا أنظمة التحكم والحماية للضواغط."
   ],
   [
    "If the sales compressors stop, gas still arrives at the plant but cannot leave at grid pressure. Pressure builds back through the cold section and the treating units, and the plant must reduce intake or flare. Customers on the grid lose supply, and the NGL output falls too, because liquids and gas are produced together. The compressors are therefore usually installed with spare capacity, and their drives and control systems are among the most closely watched equipment on site.",
    "إذا توقفت ضواغط البيع، يستمر وصول الغاز إلى المصنع لكنه لا يستطيع المغادرة بضغط الشبكة. فيتراكم الضغط عائدا عبر القسم البارد ووحدات المعالجة، ويضطر المصنع إلى خفض الدخل أو الحرق في الشعلة. ويفقد العملاء على الشبكة إمداداتهم، وينخفض إنتاج سوائل الغاز أيضا، لأن السوائل والغاز ينتجان معا. لذلك تركب الضواغط عادة بسعة احتياطية، وتعد محركاتها وأنظمة تحكمها من أكثر المعدات مراقبة في الموقع."
   ],
   [
    "The compressors stand under a shelter or canopy, which shades the machines and gives a crane runway for maintenance, while open sides let wind clear any leak. The register rates the area Zone 1, since seals, vents and frequent maintenance on a large gas machine make a flammable atmosphere likely in normal operation, and a roof can limit dispersion. Equipment must reach EPL Gb for IIB T3: Ex d or Ex de stations, Ex e junction boxes, Ex i instrument loops, and large motors that are often Ex p (pressurised and purged) or Ex d.",
    "تقف الضواغط تحت مظلة أو سقيفة تظلل الآلات وتوفر مسارا لرافعة الصيانة، بينما تسمح الجوانب المفتوحة للرياح بإزالة أي تسرب. ويصنف السجل المنطقة منطقة 1، لأن الحشوات وفتحات التهوية والصيانة المتكررة على آلة غاز كبيرة تجعل وجود جو قابل للاشتعال مرجحا في التشغيل العادي، وقد يحد السقف من التشتت. ويجب أن تبلغ المعدات مستوى حماية Gb لمجموعة IIB وفئة T3: محطات Ex d أو Ex de، وعلب توصيل Ex e، وحلقات أجهزة Ex i، ومحركات كبيرة تكون غالبا Ex p (مضغوطة ومطهرة) أو Ex d."
   ],
   [
    "The register typically lists 8 local control stations for lube oil pumps, seal and cooler motors, and 2 emergency stop stations near the exits from the shelter. Four power junction boxes and 8 instrument junction boxes serve the motors and the dense machine instrumentation. Twenty-four Ex luminaires light the machine floor and skids, while 2 Ex floodlights or high-mast units light the surroundings and crane area. Three Ex sockets, about 200 m of cable tray and some 70 Ex cable glands complete it.",
    "يذكر السجل عادة 8 محطات تحكم محلية لمضخات زيت التزييت ومحركات الإحكام والمبردات، ومحطتي إيقاف طوارئ قرب مخارج المظلة. وتخدم 4 علب توصيل للطاقة و8 علب توصيل للأجهزة المحركات وأجهزة القياس الكثيفة على الآلة. وتضيء 24 وحدة إنارة Ex أرضية الآلات والوحدات، بينما تضيء كشافتان Ex أو وحدتا صاري عال المحيط ومنطقة الرافعة. وتكملها 3 مآخذ Ex ونحو 200 متر من حوامل الكابلات وقرابة 70 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "A Zone 1, IIB T3 shelter: all field equipment must be Gb, and large motors may bring Ex p purge systems; emergency stops and floodlights add to the usual station and lighting list.",
   "مظلة في منطقة 1 لمجموعة IIB وفئة T3: يجب أن تكون كل المعدات الميدانية بمستوى Gb، وقد تجلب المحركات الكبيرة أنظمة تطهير Ex p، وتضيف محطات الإيقاف الطارئ والكشافات إلى القائمة المعتادة من المحطات والإنارة."
  ],
  "src": [],
  "srcText": "Sources: Compressor station (https://en.wikipedia.org/wiki/Compressor_station); Academy facility register (units.json)"
 },
 {
  "id": "c-gasplant-spheres",
  "fac": "gasplant",
  "unit": "spheres",
  "track": "og",
  "t": [
   "The NGL / LPG storage spheres, in depth",
   "كرات تخزين سوائل الغاز وغاز البترول المسال، بتعمق"
  ],
  "lead": [
   "Pressurised steel spheres that hold propane and butane as liquids until they are shipped, protected by water deluge against fire.",
   "كرات فولاذية مضغوطة تحفظ البروبان والبيوتان سائلين حتى شحنهما، ومحمية بنظام رش الماء ضد الحريق."
  ],
  "p": [
   [
    "Propane and butane come off the fractionation columns continuously, but they leave the plant in batches, by pipeline nominations or shipments. The storage spheres bridge that gap. Because these products boil well below normal air temperature, they can only be kept as liquids under pressure, and a sphere is the most efficient shape to hold pressure: the stress in its wall is the same in every direction, so it needs less steel for a given volume than a cylinder.",
    "يخرج البروبان والبيوتان من أعمدة التجزئة باستمرار، لكنهما يغادران المصنع على دفعات، عبر حصص خطوط الأنابيب أو الشحنات. وتسد كرات التخزين هذه الفجوة. ولأن هذين المنتجين يغليان عند درجة أدنى بكثير من حرارة الهواء العادية، لا يمكن حفظهما سائلين إلا تحت الضغط، والكرة أكفأ شكل لتحمل الضغط: فالإجهاد في جدارها متساو في كل الاتجاهات، لذا تحتاج إلى فولاذ أقل لحجم معين مقارنة بالأسطوانة."
   ],
   [
    "Each sphere is a welded steel ball standing on columns, with a stair winding up to a top platform where relief valves, level gauges and instruments are reached. Below it sit inlet and outlet nozzles with remotely operated isolation valves, and nearby are the transfer pumps that move product to pipelines or loading. A water spray, or deluge, ring network covers the shell. The ground beneath slopes away so a spill drains to a remote collection pit rather than pooling under the sphere.",
    "كل كرة كتلة فولاذية ملحومة قائمة على أعمدة، مع درج يلتف صاعدا إلى منصة علوية يوصل منها إلى صمامات التنفيس ومقاييس المستوى وأجهزة القياس. وتحتها فتحات الدخول والخروج مع صمامات عزل تشغل عن بعد، وبالقرب منها مضخات النقل التي تنقل المنتج إلى خطوط الأنابيب أو التحميل. وتغطي القشرة شبكة حلقات لرش الماء أو الإغراق. وتنحدر الأرض تحتها بحيث يتصرف أي انسكاب إلى حفرة تجميع بعيدة بدلا من أن يتجمع تحت الكرة."
   ],
   [
    "Inside the sphere, liquid and vapour sit in balance: the pressure is simply the vapour pressure of the product at its temperature, so on a hot day the pressure rises. Filling compresses the vapour space, and emptying lets more liquid boil. The main danger is external fire: heated steel above the liquid level weakens, and a rupture causes the liquid to flash violently, the event called a BLEVE. The Wikipedia BLEVE article cites the Feyzin refinery accident of 1966 and San Juanico in 1984, which is why water spray cooling and relief valves are essential.",
    "داخل الكرة، يكون السائل والبخار في توازن: فالضغط هو ببساطة ضغط بخار المنتج عند حرارته، لذا يرتفع الضغط في اليوم الحار. ويؤدي الملء إلى ضغط حيز البخار، ويتيح التفريغ غليان مزيد من السائل. والخطر الرئيسي هو الحريق الخارجي: فالفولاذ المسخن فوق مستوى السائل يضعف، ويسبب التمزق تبخر السائل بعنف، وهو ما يسمى انفجار البخار المتمدد من السائل المغلي (BLEVE). وتذكر مقالة ويكيبيديا عن هذا الانفجار حادث مصفاة فيزان عام 1966 وحادث سان خوانيكو عام 1984، ولهذا فإن التبريد برش الماء وصمامات التنفيس ضرورية."
   ],
   [
    "Product comes in from the Fractionation columns: propane from the depropaniser overhead and butane from the debutaniser overhead, each to its own spheres. Transfer pumps send product out to pipelines and loading facilities outside the plant. Off-specification product can be pumped back to the Fractionation columns for reprocessing. Power for pumps, deluge valves and lighting comes from the Substations and control building, which also receives the level and pressure readings.",
    "يأتي المنتج من أعمدة التجزئة: البروبان من قمة عمود نزع البروبان، والبيوتان من قمة عمود نزع البيوتان، كل منهما إلى كراته الخاصة. وترسل مضخات النقل المنتج إلى خطوط الأنابيب ومرافق التحميل خارج المصنع. ويمكن ضخ المنتج غير المطابق للمواصفات عائدا إلى أعمدة التجزئة لإعادة معالجته. وتأتي القدرة للمضخات وصمامات الإغراق والإنارة من مبنى المحطات الفرعية والتحكم، الذي يتلقى أيضا قراءات المستوى والضغط."
   ],
   [
    "The spheres allow the fractionation columns to run steadily, whatever the shipping schedule. If they are full, the columns must slow down or send product to flare, and that pressure travels back to NGL recovery. If they are out of service, the plant loses its buffer, so a pipeline outage downstream forces a cut in production. They also hold the plant's largest concentrated inventory of flammable liquid, so their safety systems protect every unit nearby.",
    "تتيح الكرات لأعمدة التجزئة العمل بثبات مهما كان جدول الشحن. فإذا امتلأت، يجب أن تبطئ الأعمدة أو ترسل المنتج إلى الشعلة، وينتقل هذا الضغط عائدا إلى وحدة استرداد السوائل. وإذا خرجت من الخدمة، يفقد المصنع مخزنه المؤقت، فيفرض أي انقطاع لخط الأنابيب اللاحق خفض الإنتاج. كما تحمل الكرات أكبر مخزون مركز من السوائل القابلة للاشتعال في المصنع، لذا تحمي أنظمة سلامتها كل وحدة قريبة."
   ],
   [
    "The spheres sit outdoors in a separate storage area, spaced from each other and from process units so a fire at one does not spread, and away from the plant's buildings. The register classifies the area Zone 2, since the spheres are sealed and release vapour only through abnormal leaks at valves, pump seals or relief devices. Propane and butane vapours are heavier than air and spread at ground level, so low points get attention. IIB and T3 apply; lighting on the stair and platform and pump stations must suit at least EPL Gc.",
    "تقع الكرات في الهواء الطلق في منطقة تخزين منفصلة، متباعدة عن بعضها وعن وحدات المعالجة كي لا ينتشر حريق إحداها، وبعيدة عن مباني المصنع. ويصنف السجل المنطقة منطقة 2، لأن الكرات محكمة ولا تطلق البخار إلا عبر تسريبات غير طبيعية عند الصمامات أو حشوات المضخات أو أجهزة التنفيس. وأبخرة البروبان والبيوتان أثقل من الهواء وتنتشر على مستوى الأرض، لذا تلقى المواضع المنخفضة اهتماما. وتنطبق IIB وT3، ويجب أن تناسب الإنارة على الدرج والمنصة ومحطات المضخات مستوى الحماية Gc على الأقل."
   ],
   [
    "The register typically lists 2 local control stations at the transfer pumps, 1 power junction box and 2 instrument junction boxes for level and pressure transmitters. Ten Ex luminaires light the spiral stair and top platform, where staff read gauges and test relief valves, and 2 Ex floodlights or high masts light the storage area for night operation and fire response. One Ex socket serves maintenance, and about 80 m of cable tray with some 20 Ex cable glands complete the list.",
    "يذكر السجل عادة محطتي تحكم محليتين عند مضخات النقل، وعلبة توصيل واحدة للطاقة، وعلبتي توصيل للأجهزة لمرسلات المستوى والضغط. وتضيء 10 وحدات إنارة Ex الدرج الحلزوني والمنصة العلوية، حيث يقرأ العاملون المقاييس ويختبرون صمامات التنفيس، وتضيء كشافتان Ex أو صاريان عاليان منطقة التخزين للتشغيل الليلي والاستجابة للحريق. ويخدم مأخذ Ex واحد الصيانة، وتكمل القائمة نحو 80 مترا من حوامل الكابلات وقرابة 20 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "A small but steady order: stair and platform lighting, floodlights and pump stations for IIB T3, often bought again when spheres are added or lighting is upgraded.",
   "طلب صغير لكنه ثابت: إنارة الدرج والمنصة والكشافات ومحطات المضخات لمجموعة IIB وفئة T3، وكثيرا ما يشترى مجددا عند إضافة كرات أو تحديث الإنارة."
  ],
  "src": [],
  "srcText": "Sources: BLEVE (https://en.wikipedia.org/wiki/BLEVE); Academy facility register (units.json)"
 },
 {
  "id": "c-gasplant-gsub",
  "fac": "gasplant",
  "unit": "gsub",
  "track": "og",
  "t": [
   "The substations and control building, in depth",
   "المحطات الفرعية ومبنى التحكم، بتعمق"
  ],
  "lead": [
   "The safe-area buildings that receive power, distribute it to every motor and circuit in the trains, and house the control system that runs the plant.",
   "المباني في المنطقة الآمنة التي تستقبل الكهرباء وتوزعها على كل محرك ودائرة في القطارات، وتضم نظام التحكم الذي يدير المصنع."
  ],
  "p": [
   [
    "Every pump, fan, compressor, heater and light in the gas plant needs electrical power, and every valve and measurement needs control. The substations and control building provide both from a safe place. The register describes area substations with MV and LV switchgear and motor control centres serving each train. By concentrating the switching, protection and control equipment in buildings outside the hazardous areas, the plant can use ordinary industrial switchgear and keep the large, sparking devices far from any gas.",
    "كل مضخة ومروحة وضاغط وسخان ووحدة إنارة في مصنع الغاز تحتاج إلى طاقة كهربائية، وكل صمام وقياس يحتاج إلى تحكم. وتوفر المحطات الفرعية ومبنى التحكم الأمرين من مكان آمن. ويصف السجل محطات فرعية للمناطق بمفاتيح جهد متوسط ومنخفض ومراكز تحكم في المحركات تخدم كل قطار. وبتركيز معدات الفصل والحماية والتحكم في مبان خارج المناطق الخطرة، يستطيع المصنع استخدام مفاتيح صناعية عادية وإبقاء الأجهزة الكبيرة المولدة للشرر بعيدا عن أي غاز."
   ],
   [
    "Inside are transformers that step the incoming voltage down, MV switchgear for the largest motors, LV switchboards or power control centres, and motor control centres made of starter drawers, one per motor. Variable speed drives control motors whose speed must change, such as large pumps or fans. UPS systems with batteries keep the control system, emergency lighting and safety systems alive during a power failure. The control room holds the operator consoles and system cabinets, and cable trenches or floors route thousands of cables out to the plant.",
    "في الداخل محولات تخفض الجهد الداخل، ومفاتيح جهد متوسط لأكبر المحركات، ولوحات توزيع جهد منخفض أو مراكز تحكم في القدرة، ومراكز تحكم في المحركات مكونة من أدراج تشغيل، درج لكل محرك. وتتحكم المحركات متغيرة السرعة في المحركات التي يجب أن تتغير سرعتها، مثل المضخات أو المراوح الكبيرة. وتبقي أنظمة الإمداد غير المنقطع (UPS) مع بطارياتها نظام التحكم وإنارة الطوارئ وأنظمة السلامة عاملة أثناء انقطاع الكهرباء. وتضم غرفة التحكم شاشات المشغلين وخزائن الأنظمة، وتوجه الخنادق أو الأرضيات آلاف الكابلات إلى المصنع."
   ],
   [
    "Power arrives at medium voltage and is transformed down to the levels the plant uses. The switchgear splits it into feeders, each protected by breakers and relays that trip on a fault. In the MCC each motor has a drawer with a contactor and overload protection; the local control station in the field sends start and stop commands back to that drawer. Drives adjust motor speed electronically. Meanwhile the control system reads thousands of signals from field junction boxes, compares them with set points, and moves valves and motors to keep the process steady.",
    "تصل الكهرباء بجهد متوسط وتحول إلى المستويات التي يستخدمها المصنع. وتقسمها المفاتيح إلى مغذيات، يحمي كلا منها قواطع ومرحلات تفصل عند حدوث عطل. وفي مركز التحكم في المحركات لكل محرك درج فيه مفتاح تلامس وحماية من الحمل الزائد، وترسل محطة التحكم المحلية في الميدان أوامر التشغيل والإيقاف عائدة إلى ذلك الدرج. وتضبط المحركات متغيرة السرعة سرعة المحرك إلكترونيا. وفي الوقت نفسه يقرأ نظام التحكم آلاف الإشارات من علب التوصيل الميدانية، ويقارنها بالقيم المطلوبة، ويحرك الصمامات والمحركات لإبقاء العملية مستقرة."
   ],
   [
    "The building receives power from the grid or the plant's own generation and sends feeders to every process unit: the Inlet slug catcher and separation, Acid gas removal (amine unit), Sulfur recovery unit (Claus), Dehydration and mercury removal, NGL recovery (turboexpander, cold box), Fractionation columns, Air coolers on the pipe rack, Sales gas compressors and NGL / LPG storage spheres. In return, signals from all these units flow back to the control room, and commands flow out to their valves and motors.",
    "يستقبل المبنى الكهرباء من الشبكة أو من توليد المصنع الخاص، ويرسل مغذيات إلى كل وحدة معالجة: مصيدة السدادات السائلة والفصل عند المدخل، ووحدة إزالة الغازات الحمضية (وحدة الأمين)، ووحدة استرداد الكبريت (كلاوس)، ووحدة نزع الماء وإزالة الزئبق، ووحدة استرداد سوائل الغاز الطبيعي، وأعمدة التجزئة، والمبردات الهوائية فوق حامل الأنابيب، وضواغط غاز البيع، وكرات تخزين سوائل الغاز وغاز البترول المسال. وفي المقابل، تتدفق الإشارات من كل هذه الوحدات عائدة إلى غرفة التحكم، وتخرج الأوامر إلى صماماتها ومحركاتها."
   ],
   [
    "This is the one unit every other unit depends on. A substation failure stops every motor it feeds at once, and a control system failure leaves operators blind, so the plant is designed to trip safely to a shutdown state. That is why substations are usually split by train, why feeders are duplicated, and why UPS systems keep control and safety systems running during a power loss. A well-kept substation is the quiet foundation of the plant's availability.",
    "هذه هي الوحدة الوحيدة التي تعتمد عليها كل الوحدات الأخرى. فتعطل محطة فرعية يوقف كل المحركات التي تغذيها دفعة واحدة، وتعطل نظام التحكم يترك المشغلين بلا رؤية، لذا يصمم المصنع ليتوقف بأمان إلى حالة الإغلاق. ولهذا تقسم المحطات الفرعية عادة حسب القطار، وتضاعف المغذيات، وتبقي أنظمة الإمداد غير المنقطع أنظمة التحكم والسلامة عاملة أثناء انقطاع الكهرباء. والمحطة الفرعية المصانة جيدا هي الأساس الهادئ لتوافر المصنع."
   ],
   [
    "The buildings sit indoors in a safe, non-hazardous area, placed outside the classified zones and usually upwind of the process, often with positive-pressure ventilation and gas detection at the air intakes so that gas cannot be drawn in. The register classifies the area as safe. Equipment inside therefore needs no Ex protection, but every cable leaving the building passes into hazardous areas, and Ex i circuits begin here at barriers or isolators mounted in the control cabinets, which keep the energy sent into the field too low to ignite gas.",
    "تقع المباني في الداخل في منطقة آمنة غير خطرة، خارج المناطق المصنفة وعادة في اتجاه الريح القادمة قبل المعالجة، وكثيرا ما تزود بتهوية بضغط موجب وكواشف غاز عند فتحات دخول الهواء كي لا يسحب الغاز إلى الداخل. ويصنف السجل المنطقة آمنة. لذا لا تحتاج المعدات في الداخل إلى حماية Ex، لكن كل كابل يغادر المبنى يمر إلى مناطق خطرة، وتبدأ دوائر Ex i هنا عند حواجز أو عوازل مثبتة في خزائن التحكم، تبقي الطاقة المرسلة إلى الميدان أقل من أن تشعل الغاز."
   ],
   [
    "The register typically lists 8 motor control centres, 2 LV switchboards, 4 variable speed drives, 2 UPS and battery systems and 4 transformers, the core of power distribution. Forty luminaires and 10 emergency escape lights light switchrooms and corridors, 10 socket outlets serve maintenance, and about 800 m of cable tray carry the outgoing cables. The register names the lighting and sockets with the same item names as the field Ex equipment; in a safe area, an ordinary industrial version can serve unless the owner's specification asks otherwise.",
    "يذكر السجل عادة 8 مراكز تحكم في المحركات، ولوحتي توزيع جهد منخفض، و4 محركات متغيرة السرعة، ونظامي إمداد غير منقطع مع بطاريات، و4 محولات، وهي جوهر توزيع الكهرباء. وتضيء 40 وحدة إنارة و10 وحدات إنارة طوارئ للهروب غرف المفاتيح والممرات، وتخدم 10 مآخذ كهرباء الصيانة، وتحمل نحو 800 متر من حوامل الكابلات الكابلات الخارجة. ويسمي السجل الإنارة والمآخذ بأسماء البنود نفسها التي تحملها معدات Ex الميدانية، وفي المنطقة الآمنة يمكن أن تخدم نسخة صناعية عادية ما لم تطلب مواصفات المالك غير ذلك."
   ]
  ],
  "ex": [
   "The building itself is not an Ex market, but it is where MCC drawers meet field LCS units and where IS barriers start, so knowing it helps a supplier match field equipment to the system.",
   "المبنى نفسه ليس سوقا لمعدات Ex، لكنه المكان الذي تلتقي فيه أدراج مراكز التحكم في المحركات بمحطات التحكم المحلية الميدانية وتبدأ منه حواجز السلامة الجوهرية، لذا تساعد معرفته المورد على مطابقة المعدات الميدانية مع النظام."
  ],
  "src": [],
  "srcText": "Sources: Academy facility register (units.json)"
 },
 {
  "id": "c-pipeline-pumpst",
  "fac": "pipeline",
  "unit": "pumpst",
  "track": "og",
  "t": [
   "The pump station main line pumps, in depth",
   "مضخات الخط الرئيسي في محطة الضخ، بتعمق"
  ],
  "lead": [
   "A row of large motor-driven pumps under a canopy that gives crude or products back the pressure they lose to friction along the pipeline.",
   "صف من المضخات الكبيرة التي تديرها المحركات تحت سقيفة، تعيد للزيت الخام أو المنتجات الضغط الذي تفقده بالاحتكاك على طول خط الأنابيب."
  ],
  "p": [
   [
    "A liquid pipeline is a long pipe in which crude oil or refined products are pushed forward by pressure. Friction against the pipe wall and climbs over high ground use up that pressure, so after a certain distance the flow would slow and stop. The pump station's main line pumps put the pressure back. Wikipedia's pipeline transport article notes that the position of each station depends on the terrain, the product and the operating conditions, which is why stations appear along the route at intervals rather than at a fixed spacing.",
    "خط أنابيب السوائل أنبوب طويل يدفع فيه الزيت الخام أو المنتجات المكررة إلى الأمام بالضغط. ويستهلك الاحتكاك بجدار الأنبوب وصعود المرتفعات هذا الضغط، فبعد مسافة معينة يتباطأ التدفق ثم يتوقف. وتعيد مضخات الخط الرئيسي في محطة الضخ الضغط من جديد. وتذكر مقالة ويكيبيديا عن النقل بالأنابيب أن موقع كل محطة يتوقف على التضاريس والمنتج وظروف التشغيل، ولهذا تظهر المحطات على طول المسار على فترات وليس بتباعد ثابت."
   ],
   [
    "The register describes three to five main line pumps driven by medium-voltage motors, arranged in series or in parallel and often fitted with variable speed drives. Smaller booster pumps feed them so their suction pressure never drops too low. A surge relief system protects the line against sudden pressure spikes, and a sump collects drained liquid. Around the pumps sit suction and discharge headers, check valves, motor-operated isolation valves, strainers, and the seal, bearing and vibration instruments that watch each machine.",
    "يصف السجل من ثلاث إلى خمس مضخات للخط الرئيسي تديرها محركات جهد متوسط، مرتبة على التوالي أو على التوازي ومزودة غالبا بمحركات متغيرة السرعة. وتغذيها مضخات تعزيز أصغر كي لا ينخفض ضغط السحب لديها كثيرا. ويحمي نظام تنفيس الاندفاع الخط من القفزات المفاجئة في الضغط، ويجمع حوض التصريف السائل المصروف. وحول المضخات مجمعات السحب والطرد وصمامات عدم الرجوع وصمامات عزل تعمل بالمحركات ومصافٍ، وأجهزة قياس الحشوات والمحامل والاهتزاز التي تراقب كل آلة."
   ],
   [
    "Each main line pump is a centrifugal machine: a spinning impeller throws the liquid outward and the casing converts that speed into pressure. Pumps in series add their pressures together to push harder; pumps in parallel add flow. Operators match the station to the required throughput by starting or stopping pumps and by changing speed through the drives, which saves energy compared with throttling a valve. If a valve downstream closes suddenly, the moving column of liquid creates a pressure surge, and the relief system opens to protect the pipe.",
    "كل مضخة في الخط الرئيسي آلة طاردة مركزية: دافع دوار يقذف السائل إلى الخارج والغلاف يحول هذه السرعة إلى ضغط. والمضخات على التوالي تجمع ضغوطها لتدفع بقوة أكبر، أما المضخات على التوازي فتجمع التدفق. ويطابق المشغلون المحطة مع الإنتاجية المطلوبة بتشغيل المضخات أو إيقافها وبتغيير السرعة عبر المحركات متغيرة السرعة، مما يوفر الطاقة مقارنة بخنق صمام. وإذا أغلق صمام لاحق فجأة، يولد عمود السائل المتحرك اندفاعا في الضغط، فيفتح نظام التنفيس لحماية الأنبوب."
   ],
   [
    "Liquid arrives along the incoming pipeline section, which can be isolated by an upstream Block valve station and is cleaned through the station's Pig launcher and receiver. After the pumps, it leaves through the next section toward further block valve stations and, at the end of the line, the Metering and pressure-reducing station that measures delivery. The MV motors and drives draw their power from the Station substation and control room, which also links the station to the pipeline control centre by SCADA.",
    "يصل السائل عبر قطاع خط الأنابيب القادم، الذي يمكن عزله بمحطة صمام القطع السابقة، وينظف عبر قاذف ومستقبل الكاشطات في المحطة. وبعد المضخات يغادر عبر القطاع التالي باتجاه محطات صمامات قطع أخرى، وفي نهاية الخط إلى محطة القياس وخفض الضغط التي تقيس التسليم. وتستمد محركات الجهد المتوسط ومحركاتها متغيرة السرعة قدرتها من محطة المحطة الفرعية وغرفة التحكم، التي تربط المحطة أيضا بمركز التحكم في خط الأنابيب عبر نظام SCADA."
   ],
   [
    "The pump station is the engine of its pipeline section. When it stops, the flow downstream falls and may stop entirely, so receiving tank farms, refineries and terminals wait for their product. Upstream, the line backs up and the shipper must cut what it sends in. Because the stations work as a chain, losing one forces the others to adjust their pressure. Reliable motor controls, emergency stops and surge protection therefore protect not only the station but the whole pipeline's delivery schedule.",
    "محطة الضخ هي محرك قطاع خط الأنابيب الخاص بها. فعندما تتوقف ينخفض التدفق اللاحق وقد يتوقف كليا، فتنتظر مزارع الخزانات والمصافي والمحطات المستقبلة منتجها. وفي الجهة السابقة يتراكم السائل في الخط، ويضطر الشاحن إلى خفض ما يرسله. ولأن المحطات تعمل كسلسلة، فإن فقدان إحداها يجبر الأخرى على تعديل ضغطها. لذلك فإن موثوقية أنظمة التحكم في المحركات ومحطات الإيقاف الطارئ والحماية من الاندفاع لا تحمي المحطة وحدها، بل جدول تسليم خط الأنابيب بأكمله."
   ],
   [
    "The pumps stand under a shelter or canopy that shades them from the desert sun and carries a maintenance crane, while the sides stay open for ventilation. The register classifies the area Zone 1, because pump seals, drains, strainers and frequent maintenance release vapour during normal operation, and the canopy slows its dispersal. With the pipeline's gas group IIA and class T3, equipment must reach EPL Gb: flameproof Ex d or Ex de control stations, Ex e boxes, Ex i instrument loops, and motors suitable for Zone 1.",
    "تقف المضخات تحت مظلة أو سقيفة تظللها من شمس الصحراء وتحمل رافعة صيانة، بينما تبقى الجوانب مفتوحة للتهوية. ويصنف السجل المنطقة منطقة 1، لأن حشوات المضخات والمصارف والمصافي والصيانة المتكررة تطلق الأبخرة أثناء التشغيل العادي، والسقيفة تبطئ تشتتها. ومع مجموعة الغاز IIA وفئة الحرارة T3 لخط الأنابيب، يجب أن تبلغ المعدات مستوى الحماية Gb: محطات تحكم مقاومة للهب Ex d أو Ex de، وعلب Ex e، وحلقات أجهزة Ex i، ومحركات مناسبة للمنطقة 1."
   ],
   [
    "The register typically lists 8 local control stations beside the main and booster pump motors and 3 emergency stop stations at the canopy exits. Six power junction boxes and 6 instrument junction boxes connect motors, valves and transmitters. One Ex distribution board feeds lighting and small power; 24 Ex luminaires light the pump floor, 4 Ex floodlights light the yard, and 4 emergency lights mark escape routes. Three Ex sockets, about 300 m of cable tray and some 80 Ex cable glands complete the list.",
    "يذكر السجل عادة 8 محطات تحكم محلية بجانب محركات المضخات الرئيسية ومضخات التعزيز، و3 محطات إيقاف طوارئ عند مخارج السقيفة. وتربط 6 علب توصيل للطاقة و6 علب توصيل للأجهزة المحركات والصمامات والمرسلات. وتغذي لوحة توزيع Ex واحدة الإنارة والقدرة الصغيرة، وتضيء 24 وحدة إنارة Ex أرضية المضخات، و4 كشافات Ex الساحة، وتحدد 4 وحدات إنارة طوارئ طرق الهروب. وتكمل القائمة 3 مآخذ Ex ونحو 300 متر من حوامل الكابلات وقرابة 80 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "Pump stations are Zone 1, IIA T3 shelters: every station, box and light must be Gb, and the remote desert sites call for high ambient ratings, UV-stable materials and sunshades.",
   "محطات الضخ مظلات في منطقة 1 لمجموعة IIA وفئة T3: يجب أن تكون كل محطة وعلبة ووحدة إنارة بمستوى Gb، وتتطلب المواقع الصحراوية النائية تصنيفات عالية للحرارة المحيطة ومواد مستقرة ضد الأشعة فوق البنفسجية ومظلات شمسية."
  ],
  "src": [],
  "srcText": "Sources: Pipeline transport (https://en.wikipedia.org/wiki/Pipeline_transport); Academy facility register (units.json)"
 },
 {
  "id": "c-pipeline-compst",
  "fac": "pipeline",
  "unit": "compst",
  "track": "og",
  "t": [
   "The compressor station units, in depth",
   "وحدات محطة الضغط، بتعمق"
  ],
  "lead": [
   "Centrifugal compressors inside a building that re-pressurise the gas at intervals along a gas pipeline, with scrubbers, coolers and a fuel gas skid.",
   "ضواغط طاردة مركزية داخل مبنى تعيد ضغط الغاز على فترات على طول خط أنابيب الغاز، مع أوعية غسل ومبردات ووحدة لغاز الوقود."
  ],
  "p": [
   [
    "A gas pipeline loses pressure to friction just as a liquid line does, and the compressor station is where that pressure is restored. Wikipedia calls the compressor station the pipeline's engine and notes that stations are typically needed every 64 to 161 km, depending on terrain, access and the number of gas wells feeding the line. Without them, a long transmission line could only deliver a fraction of its design flow. In the register's pipeline facility, the compressor station is the gas-side counterpart of the liquid pump station.",
    "يفقد خط أنابيب الغاز ضغطه بالاحتكاك تماما كما يفقده خط السوائل، ومحطة الضغط هي المكان الذي يستعاد فيه هذا الضغط. وتسمي ويكيبيديا محطة الضغط محرك خط الأنابيب، وتذكر أن المحطات تلزم عادة كل 64 إلى 161 كيلومترا، حسب التضاريس وإمكانية الوصول وعدد آبار الغاز المغذية للخط. وبدونها لا يستطيع خط النقل الطويل أن يسلم إلا جزءا من تدفقه التصميمي. وفي منشأة خطوط الأنابيب في السجل، محطة الضغط هي النظير الغازي لمحطة ضخ السوائل."
   ],
   [
    "The register lists turbine- or motor-driven centrifugal compressors housed in a compressor building, together with gas coolers, scrubbers and a fuel gas skid. Wikipedia describes three common driver arrangements: a gas turbine burning a little pipeline gas, a high-voltage electric motor, or a reciprocating engine with a reciprocating compressor. Each compressor has lube oil and seal systems and anti-surge protection. Scrubbers or filter separators upstream remove liquids and dust, and the fuel gas skid conditions gas for the turbines.",
    "يذكر السجل ضواغط طاردة مركزية تديرها توربينات أو محركات كهربائية، موضوعة في مبنى للضواغط، مع مبردات غاز وأوعية غسل ووحدة لغاز الوقود. وتصف ويكيبيديا ثلاثة ترتيبات شائعة للمحرك: توربين غازي يحرق قليلا من غاز الخط، أو محرك كهربائي عالي الجهد، أو محرك ترددي مع ضاغط ترددي. ولكل ضاغط أنظمة تزييت وإحكام وحماية من الاندفاع. وتزيل أوعية الغسل أو فواصل الترشيح قبل الضواغط السوائل والغبار، وتهيئ وحدة غاز الوقود الغاز للتوربينات."
   ],
   [
    "Gas first passes through the scrubbers, because liquid droplets would erode the compressor impellers. The compressor then raises the pressure through its rotating stages. Wikipedia gives an example of a modest pressure ratio of about 1:1.4, with the temperature rising from about 5 °C to 45 °C, and explains that keeping the ratio low limits heating so the pipeline coating is protected. Where the rise is larger, the gas coolers bring the temperature down before the gas re-enters the line. Control systems balance the units and keep each clear of surge.",
    "يمر الغاز أولا عبر أوعية الغسل، لأن قطيرات السائل قد تؤدي إلى تآكل دوافع الضاغط. ثم يرفع الضاغط الضغط عبر مراحله الدوارة. وتعطي ويكيبيديا مثالا لنسبة ضغط متواضعة تبلغ نحو 1 إلى 1.4، مع ارتفاع الحرارة من نحو 5 إلى 45 درجة مئوية، وتشرح أن إبقاء النسبة منخفضة يحد من التسخين فيحمي طلاء خط الأنابيب. وحيث يكون الارتفاع أكبر، تخفض مبردات الغاز الحرارة قبل أن يعود الغاز إلى الخط. وتوازن أنظمة التحكم بين الوحدات وتبقي كلا منها بعيدة عن الاندفاع."
   ],
   [
    "Gas arrives along the upstream pipeline section, isolated where needed by the Block valve station, and leaves re-pressurised through the downstream section. Pigs travel past the station through the Pig launcher and receiver, and at the delivery end the gas is measured and its pressure reduced at the Metering and pressure-reducing station. Electric motor drives and auxiliary motors take their power and protection from the Station substation and control room, which also hosts the SCADA link to the control centre.",
    "يصل الغاز عبر قطاع خط الأنابيب السابق، الذي يعزل عند الحاجة بمحطة صمام القطع، ويغادر بعد إعادة ضغطه عبر القطاع اللاحق. وتمر الكاشطات بالمحطة عبر قاذف ومستقبل الكاشطات، وعند طرف التسليم يقاس الغاز ويخفض ضغطه في محطة القياس وخفض الضغط. وتستمد محركات الضواغط الكهربائية والمحركات المساعدة قدرتها وحمايتها من محطة المحطة الفرعية وغرفة التحكم، التي تستضيف أيضا وصلة SCADA مع مركز التحكم."
   ],
   [
    "Downstream customers, such as power stations, industry and city gates, rely on the pressure this station delivers. If it trips, the line pressure downstream decays and deliveries must be cut, while upstream pressure rises toward its limit and producers may be forced to throttle back. Because gas is compressible, the line holds some stored gas, called line pack, that buys a short time, but a long outage will be felt along the whole route. That is why stations usually have standby units.",
    "يعتمد العملاء اللاحقون، مثل محطات الكهرباء والصناعة وبوابات المدن، على الضغط الذي تسلمه هذه المحطة. فإذا توقفت، يتناقص ضغط الخط اللاحق ويجب خفض التسليمات، بينما يرتفع الضغط السابق نحو حده وقد يضطر المنتجون إلى خفض إنتاجهم. ولأن الغاز قابل للانضغاط، يحتفظ الخط بقدر من الغاز المخزن يسمى مخزون الخط، يوفر وقتا قصيرا، لكن الانقطاع الطويل سيشعر به على طول المسار كله. ولهذا تملك المحطات عادة وحدات احتياطية."
   ],
   [
    "The register places the compressors indoors in a building, which protects them from sand and heat and contains noise. Enclosing a gas machine, however, reduces natural dispersion, so the register classifies the interior Zone 1: leaks from seals and vents during normal operation can accumulate. Forced ventilation and gas detectors help, and the zone still governs equipment choice. For IIA T3, everything must reach EPL Gb, using Ex d or Ex de stations, Ex e junction boxes, Ex i instruments, and motors that are often Ex p, kept purged with clean air.",
    "يضع السجل الضواغط في الداخل في مبنى يحميها من الرمال والحرارة ويحصر الضجيج. لكن إحاطة آلة غاز بمبنى تقلل التشتت الطبيعي، لذا يصنف السجل الداخل منطقة 1: فالتسريبات من الحشوات وفتحات التهوية أثناء التشغيل العادي قد تتراكم. وتساعد التهوية القسرية وكواشف الغاز، ومع ذلك تبقى المنطقة هي التي تحكم اختيار المعدات. ولمجموعة IIA وفئة T3 يجب أن يبلغ كل شيء مستوى الحماية Gb، باستخدام محطات Ex d أو Ex de، وعلب توصيل Ex e، وأجهزة Ex i، ومحركات تكون غالبا Ex p تبقى مطهرة بهواء نظيف."
   ],
   [
    "The register typically lists 10 local control stations for compressor auxiliaries, cooler fans and pumps, and 4 emergency stop stations at the building doors and machine floor. Six power junction boxes and 8 instrument junction boxes serve motors and machine monitoring. One Ex distribution board feeds the building's lighting and sockets. Thirty Ex luminaires, 6 emergency escape lights, 4 Ex sockets, about 300 m of cable tray and some 90 Ex cable glands complete the installation.",
    "يذكر السجل عادة 10 محطات تحكم محلية لملحقات الضواغط ومراوح المبردات والمضخات، و4 محطات إيقاف طوارئ عند أبواب المبنى وأرضية الآلات. وتخدم 6 علب توصيل للطاقة و8 علب توصيل للأجهزة المحركات ومراقبة الآلات. وتغذي لوحة توزيع Ex واحدة إنارة المبنى ومآخذه. وتكمل التركيب 30 وحدة إنارة Ex و6 وحدات إنارة طوارئ للهروب و4 مآخذ Ex ونحو 300 متر من حوامل الكابلات وقرابة 90 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "An enclosed Zone 1 building for IIA T3: indoor Ex lighting, Gb stations and emergency stops at the doors, and often Ex p motors, all specified with ventilation and gas detection in mind.",
   "مبنى مغلق في منطقة 1 لمجموعة IIA وفئة T3: إنارة Ex داخلية، ومحطات بمستوى Gb، ومحطات إيقاف طوارئ عند الأبواب، وغالبا محركات Ex p، وكلها تحدد مع مراعاة التهوية وكشف الغاز."
  ],
  "src": [],
  "srcText": "Sources: Compressor station (https://en.wikipedia.org/wiki/Compressor_station); Pipeline transport (https://en.wikipedia.org/wiki/Pipeline_transport); Academy facility register (units.json)"
 },
 {
  "id": "c-pipeline-bvs",
  "fac": "pipeline",
  "unit": "bvs",
  "track": "og",
  "t": [
   "The block valve station, in depth",
   "محطة صمام القطع، بتعمق"
  ],
  "lead": [
   "A small fenced plot along the route where a large actuated valve can cut the pipeline into sections, powered by the sun and watched by SCADA.",
   "قطعة أرض صغيرة مسيجة على طول المسار يستطيع فيها صمام كبير مشغل آليا تقسيم خط الأنابيب إلى قطاعات، تعمل بالطاقة الشمسية ويراقبها نظام SCADA."
  ],
  "p": [
   [
    "The block valve station is the pipeline's safety door. If a section ruptures, closing the valves at each end limits how much product can escape to the volume trapped between them. Wikipedia's pipeline transport article calls block valves the first line of protection and notes that on liquid lines they are usually spaced every 20 to 30 miles, though that is not a fixed rule; the facility register gives 15 to 30 km. They also let crews isolate a section for repair or tie-ins without emptying the whole line.",
    "محطة صمام القطع هي باب الأمان لخط الأنابيب. فإذا تمزق قطاع ما، يؤدي إغلاق الصمامات عند طرفيه إلى حصر كمية المنتج التي يمكن أن تتسرب في الحجم المحبوس بينها. وتسمي مقالة ويكيبيديا عن النقل بالأنابيب صمامات القطع خط الحماية الأول، وتذكر أنها توضع عادة في خطوط السوائل كل 20 إلى 30 ميلا، وإن لم تكن هذه قاعدة ثابتة، ويذكر سجل المنشأة من 15 إلى 30 كيلومترا. كما تتيح للفرق عزل قطاع للإصلاح أو الربط دون تفريغ الخط بأكمله."
   ],
   [
    "The register describes a fenced plot containing the mainline valve with its actuator, bypass valves, a remote terminal unit (RTU) and a solar panel array. The mainline valve is usually a full-bore ball valve so pigs can pass through it. Its actuator may be electric or gas-over-oil. Small bypass valves allow the two sides to be equalised before reopening. Pressure transmitters on each side tell the control centre what the line is doing, and a cathodic protection rectifier, listed in the register, often shares the plot.",
    "يصف السجل قطعة أرض مسيجة تضم الصمام الرئيسي مع مشغله، وصمامات تجاوز، ووحدة طرفية عن بعد (RTU)، ومصفوفة ألواح شمسية. والصمام الرئيسي عادة صمام كروي كامل الفتحة كي تمر الكاشطات عبره. وقد يكون مشغله كهربائيا أو يعمل بالغاز فوق الزيت. وتتيح صمامات التجاوز الصغيرة معادلة الضغط على الجانبين قبل إعادة الفتح. وتخبر مرسلات الضغط على كل جانب مركز التحكم بما يحدث في الخط، وكثيرا ما يشارك المقرَّ مقوم للحماية الكاثودية، مذكور في السجل."
   ],
   [
    "Most of the time nothing moves: the valve stays open and the RTU reports pressures to the control centre over SCADA. Wikipedia describes a system that assesses pressure and flow every 5 seconds. If the readings show a sudden pressure drop, the sign of a rupture, the valve can be closed remotely from the control centre or automatically by local logic. The solar panels charge batteries that keep the RTU, radios and actuator ready even at night, so the station can act without a power line.",
    "معظم الوقت لا يتحرك شيء: يبقى الصمام مفتوحا وترسل الوحدة الطرفية قراءات الضغط إلى مركز التحكم عبر نظام SCADA. وتصف ويكيبيديا نظاما يقيم الضغط والتدفق كل 5 ثوان. فإذا أظهرت القراءات هبوطا مفاجئا في الضغط، وهو علامة على تمزق، يمكن إغلاق الصمام عن بعد من مركز التحكم أو تلقائيا بمنطق محلي. وتشحن الألواح الشمسية بطاريات تبقي الوحدة الطرفية وأجهزة الراديو والمشغل جاهزة حتى في الليل، فتستطيع المحطة التصرف دون خط كهرباء."
   ],
   [
    "The station sits on the line between the other units: product pushed by the Pump station main line pumps or the Compressor station units passes straight through the open valve toward the next station. Pigs launched from the Pig launcher and receiver pass through the full-bore valve. Its signals travel to the SCADA equipment in the Station substation and control room and on to the control centre, while commands to close return along the same link. Nothing is added or taken out of the product here.",
    "تقع المحطة على الخط بين الوحدات الأخرى: فالمنتج الذي تدفعه مضخات الخط الرئيسي في محطة الضخ أو وحدات محطة الضغط يمر مباشرة عبر الصمام المفتوح نحو المحطة التالية. وتمر الكاشطات المقذوفة من قاذف ومستقبل الكاشطات عبر الصمام كامل الفتحة. وتنتقل إشاراتها إلى معدات SCADA في محطة المحطة الفرعية وغرفة التحكم ثم إلى مركز التحكم، بينما تعود أوامر الإغلاق عبر الوصلة نفسها. ولا يضاف شيء إلى المنتج ولا يؤخذ منه هنا."
   ],
   [
    "Every other unit relies on the block valves to contain an accident. If a valve fails to close, a rupture can drain kilometres of pipe, multiplying the spill and the fire risk, and the pump or compressor stations must shut down to stop feeding the leak. Wikipedia notes rules such as one in Washington State requiring leaks of 8% of maximum flow to be found within 15 minutes, which depends on these pressure readings. A healthy block valve station keeps an incident small and lets the rest of the line restart sooner.",
    "تعتمد كل وحدة أخرى على صمامات القطع لاحتواء الحوادث. فإذا فشل صمام في الإغلاق، قد يفرغ التمزق كيلومترات من الأنابيب، فيتضاعف الانسكاب وخطر الحريق، ويجب إيقاف محطات الضخ أو الضغط لوقف تغذية التسرب. وتذكر ويكيبيديا قواعد مثل قاعدة في ولاية واشنطن تلزم باكتشاف التسريبات البالغة 8 في المئة من أقصى تدفق خلال 15 دقيقة، وهذا يعتمد على قراءات الضغط هذه. ومحطة صمام القطع السليمة تبقي الحادث صغيرا وتتيح لبقية الخط العودة إلى التشغيل أسرع."
   ],
   [
    "The station is outdoors, alone in the desert, inside a fence for security, with road access for maintenance crews. The register classifies it Zone 2: the line is welded and closed, so gas or vapour appears only in abnormal cases such as a stem or flange leak, and wind disperses it quickly. For IIA T3, equipment needs at least EPL Gc, so Ex ec or Ex nA devices are acceptable, as are Ex d and Ex i. Unmanned sites also need sun protection, vandal-resistant enclosures and equipment rated for the real desert ambient.",
    "تقع المحطة في الهواء الطلق، وحيدة في الصحراء، داخل سياج للحماية، مع طريق لوصول فرق الصيانة. ويصنفها السجل منطقة 2: فالخط ملحوم ومغلق، لذا لا يظهر الغاز أو البخار إلا في حالات غير طبيعية مثل تسرب من ساق صمام أو شفة، وتشتته الرياح بسرعة. ولمجموعة IIA وفئة T3 تحتاج المعدات إلى مستوى الحماية Gc على الأقل، لذا تقبل أجهزة Ex ec أو Ex nA، كما تقبل Ex d وEx i. وتحتاج المواقع غير المأهولة أيضا إلى حماية من الشمس وأغلفة مقاومة للتخريب ومعدات مصنفة للحرارة المحيطة الحقيقية في الصحراء."
   ],
   [
    "The register typically lists 1 multi-function control panel for local valve operation, 1 power junction box for the actuator supply and 1 instrument junction box for the pressure transmitters and limit switches. Two Ex luminaires light the valve pit for night work. One UPS and battery system, charged by the solar array, keeps the RTU and actuator alive, and 1 cathodic protection rectifier feeds protective current to the pipe. About 30 m of cable tray and some 8 Ex cable glands complete this small but widely repeated list.",
    "يذكر السجل عادة لوحة تحكم واحدة متعددة الوظائف لتشغيل الصمام محليا، وعلبة توصيل واحدة للطاقة لتغذية المشغل، وعلبة توصيل واحدة للأجهزة لمرسلات الضغط ومفاتيح النهاية. وتضيء وحدتا إنارة Ex حفرة الصمام للعمل الليلي. ويبقي نظام إمداد غير منقطع مع بطاريات، تشحنه المصفوفة الشمسية، الوحدة الطرفية والمشغل عاملين، ويغذي مقوم واحد للحماية الكاثودية الأنبوب بتيار الحماية. وتكمل هذه القائمة الصغيرة المتكررة على نطاق واسع نحو 30 مترا من حوامل الكابلات وقرابة 8 جلبات كابل Ex."
   ]
  ],
  "ex": [
   "Each station is small, but a long pipeline has many of them, so a compact Zone 2 kit (panel, two boxes, two lights, glands) for IIA T3, built for unmanned desert sites, sells in volume.",
   "كل محطة صغيرة، لكن خط الأنابيب الطويل يضم كثيرا منها، لذا تباع بكميات كبيرة مجموعة مدمجة للمنطقة 2 (لوحة وعلبتان ووحدتا إنارة وجلبات) لمجموعة IIA وفئة T3، مصممة للمواقع الصحراوية غير المأهولة."
  ],
  "src": [],
  "srcText": "Sources: Pipeline transport (https://en.wikipedia.org/wiki/Pipeline_transport); Cathodic protection (https://en.wikipedia.org/wiki/Cathodic_protection); Academy facility register (units.json)"
 },
 {
  "id": "c-pipeline-pig",
  "fac": "pipeline",
  "unit": "pig",
  "track": "og",
  "t": [
   "The pig launcher and receiver, in depth",
   "قاذف ومستقبل الكاشطات، بتعمق"
  ],
  "lead": [
   "Barrels with quick-opening doors at each end of a pipeline section, where cleaning and inspection pigs are loaded into the flow and recovered.",
   "براميل ذات أبواب سريعة الفتح عند طرفي قطاع خط الأنابيب، تحمل فيها كاشطات التنظيف والفحص في التدفق وتسترد منه."
  ],
  "p": [
   [
    "Pipelines must be cleaned and inspected while they keep running, and the pig launcher and receiver make that possible. A pig is a device that travels inside the pipe, pushed by the product, to scrape out wax, scale, water or debris, to separate batches, or to inspect the wall. According to Wikipedia's pigging article, the name is said to come from early devices made of straw and wire that squealed as they moved. The launcher puts the pig into the line; the receiver, sometimes called the pig catcher, takes it out.",
    "يجب تنظيف خطوط الأنابيب وفحصها وهي مستمرة في العمل، وقاذف ومستقبل الكاشطات يجعلان ذلك ممكنا. والكاشطة (Pig) أداة تسير داخل الأنبوب يدفعها المنتج، لتكشط الشمع أو القشور أو الماء أو الحطام، أو لتفصل الدفعات، أو لتفحص الجدار. ووفق مقالة ويكيبيديا عن الكشط، يقال إن الاسم جاء من أدوات مبكرة مصنوعة من القش والأسلاك كانت تصدر صريرا أثناء سيرها. يدخل القاذف الكاشطة إلى الخط، ويخرجها المستقبل، الذي يسمى أحيانا ماسك الكاشطات."
   ],
   [
    "The register describes a barrel with a quick-opening closure where pigs are loaded or recovered, plus a hoist and a drain. The barrel is a section of pipe larger than the line, which narrows to the normal diameter at its outlet. Around it are a kicker line and valves that divert product behind the pig, a main isolation valve, vent and drain valves, a pressure gauge, and a pig signaller that shows when the pig has passed. Pigs range from simple foam or brush types to intelligent pigs carrying sensors.",
    "يصف السجل برميلا ذا غطاء سريع الفتح تحمل فيه الكاشطات أو تسترد، مع رافعة ومصرف. والبرميل قطعة أنبوب أكبر من الخط تضيق إلى القطر العادي عند مخرجها. وحوله خط دفع وصمامات تحول المنتج خلف الكاشطة، وصمام عزل رئيسي، وصمامات تهوية وتصريف، ومقياس ضغط، ومؤشر مرور الكاشطة الذي يبين متى مرت. وتتراوح الكاشطات من أنواع بسيطة إسفنجية أو بفرش إلى كاشطات ذكية تحمل أجهزة استشعار."
   ],
   [
    "To launch, the operator isolates and drains the barrel, vents it to zero pressure, opens the door, loads the pig and closes the door. Product is then admitted behind the pig, which is pushed into the line and travels with the flow. At the receiver the steps reverse: the pig arrives in the barrel, the barrel is isolated and depressurised, and only then is the door opened. Wikipedia notes that smart pigs inspect the wall with magnetic flux leakage or ultrasound and store their data internally, because the pipe blocks radio signals.",
    "للقذف، يعزل المشغل البرميل ويصرفه، ويفرغ ضغطه إلى الصفر، ويفتح الباب، ويحمل الكاشطة ثم يغلق الباب. بعد ذلك يدخل المنتج خلف الكاشطة فتدفع إلى الخط وتسير مع التدفق. وعند المستقبل تنعكس الخطوات: تصل الكاشطة إلى البرميل، ويعزل البرميل ويفرغ ضغطه، وعندئذ فقط يفتح الباب. وتذكر ويكيبيديا أن الكاشطات الذكية تفحص الجدار بتسرب التدفق المغناطيسي أو بالموجات فوق الصوتية وتخزن بياناتها داخليا، لأن الأنبوب يحجب إشارات الراديو."
   ],
   [
    "The launcher and receiver sit at the ends of pigging sections, usually at stations. Product flows through from the Pump station main line pumps or the Compressor station units; pigs leave the launcher, pass through each Block valve station's full-bore valve, and arrive at the next receiver. Liquid and debris pushed ahead of the pig are drained to the station's slop system. Valve controls and signals connect to the Station substation and control room, and inspection results are used to plan repairs.",
    "يقع القاذف والمستقبل عند طرفي قطاعات الكشط، وعادة في المحطات. ويمر المنتج عبرهما قادما من مضخات الخط الرئيسي في محطة الضخ أو وحدات محطة الضغط، وتغادر الكاشطات القاذف وتمر عبر الصمام كامل الفتحة في كل محطة صمام قطع، وتصل إلى المستقبل التالي. ويصرف السائل والحطام المدفوعان أمام الكاشطة إلى نظام النفايات في المحطة. وترتبط أنظمة التحكم في الصمامات والإشارات بمحطة المحطة الفرعية وغرفة التحكم، وتستخدم نتائج الفحص لتخطيط الإصلاحات."
   ],
   [
    "Pigging keeps the line efficient and safe for all the other units. Deposits and water raise friction, so the pump and compressor stations must work harder; water and debris also speed internal corrosion. Inspection pigs find thinning walls before they fail, protecting the block valve stations from ever having to contain a rupture. If the launcher or receiver is out of service, cleaning stops, throughput slowly drops and the integrity programme is delayed. Pigging also creates liquid slugs that receiving facilities must be ready to absorb.",
    "يحافظ الكشط على كفاءة الخط وسلامته لكل الوحدات الأخرى. فالرواسب والماء ترفع الاحتكاك، فتضطر محطات الضخ والضغط إلى العمل بجهد أكبر، كما يسرع الماء والحطام التآكل الداخلي. وتكشف كاشطات الفحص ترقق الجدران قبل أن تنهار، فتجنب محطات صمامات القطع الاضطرار إلى احتواء تمزق. وإذا خرج القاذف أو المستقبل من الخدمة، يتوقف التنظيف وتنخفض الإنتاجية تدريجيا ويتأخر برنامج سلامة الخط. كما يولد الكشط سدادات سائلة يجب أن تكون المنشآت المستقبلة مستعدة لامتصاصها."
   ],
   [
    "The traps stand outdoors at grade, with space in front of the door for loading pigs with the hoist and a clear zone behind it. The register classifies the area Zone 1, because opening the door releases vapour as a routine part of every pigging run. Wikipedia records injuries and deaths when barrels were opened before being fully depressurised, which is why valve interlocks are used and sour service calls for breathing apparatus. For IIA T3, all electrical equipment must reach EPL Gb, using Ex d, Ex de, Ex e or Ex i protection.",
    "تقف المصائد في الهواء الطلق على مستوى الأرض، مع مساحة أمام الباب لتحميل الكاشطات بالرافعة ومنطقة خالية خلفه. ويصنف السجل المنطقة منطقة 1، لأن فتح الباب يطلق الأبخرة كجزء روتيني من كل عملية كشط. وتسجل ويكيبيديا إصابات ووفيات عندما فتحت البراميل قبل تفريغ ضغطها بالكامل، ولهذا تستخدم أقفال تعشيق للصمامات وتتطلب الخدمة الحامضة أجهزة تنفس. ولمجموعة IIA وفئة T3 يجب أن تبلغ كل المعدات الكهربائية مستوى الحماية Gb، باستخدام حماية Ex d أو Ex de أو Ex e أو Ex i."
   ],
   [
    "The register typically lists 1 local control station for the hoist or actuated valve and 1 instrument junction box for the pig signaller and pressure transmitters. Four Ex luminaires light the door area, since pigs often arrive at night and the door must be watched closely. One Ex socket serves portable tools and lamps used during loading. About 40 m of cable tray and some 8 Ex cable glands complete the list; because the door area is Zone 1, glands must be certified and matched to each enclosure.",
    "يذكر السجل عادة محطة تحكم محلية واحدة للرافعة أو للصمام المشغل، وعلبة توصيل واحدة للأجهزة لمؤشر مرور الكاشطة ومرسلات الضغط. وتضيء 4 وحدات إنارة Ex منطقة الباب، لأن الكاشطات تصل كثيرا في الليل ويجب مراقبة الباب عن قرب. ويخدم مأخذ Ex واحد العدد والمصابيح المحمولة المستخدمة أثناء التحميل. وتكمل القائمة نحو 40 مترا من حوامل الكابلات وقرابة 8 جلبات كابل Ex، ولأن منطقة الباب منطقة 1 يجب أن تكون الجلبات معتمدة ومطابقة لكل غلاف."
   ]
  ],
  "ex": [
   "A small Zone 1 kit at each trap: lighting, a socket, an LCS and a junction box, all Gb for IIA T3, with certified glands. Pipeline owners replace these often because the door area sees heavy use.",
   "مجموعة صغيرة للمنطقة 1 عند كل مصيدة: إنارة ومأخذ ومحطة تحكم محلية وعلبة توصيل، وكلها بمستوى Gb لمجموعة IIA وفئة T3، مع جلبات معتمدة. ويستبدلها مالكو الخطوط كثيرا لأن منطقة الباب تشهد استخداما مكثفا."
  ],
  "src": [],
  "srcText": "Sources: Pigging (https://en.wikipedia.org/wiki/Pigging); Academy facility register (units.json)"
 },
 {
  "id": "c-pipeline-meterst",
  "fac": "pipeline",
  "unit": "meterst",
  "track": "og",
  "t": [
   "The metering and pressure-reducing station, in depth",
   "محطة القياس وخفض الضغط، بتعمق"
  ],
  "lead": [
   "The point where product is measured for custody transfer and gas pressure is cut down to what a city gate or industrial user can take.",
   "النقطة التي يقاس فيها المنتج لنقل الملكية ويخفض فيها ضغط الغاز إلى ما تستطيع بوابة مدينة أو مستخدم صناعي استقباله."
  ],
  "p": [
   [
    "When product changes hands, both sides need to agree exactly how much passed and what it was. The metering station provides that measurement, called custody transfer, and every unit of volume it records is money. On gas lines, the same station often reduces the high transmission pressure to the lower pressure a city gate or an industrial user needs. The facility register describes these stations as feeding city gates and industrial users, so they mark the boundary between the pipeline and its customers.",
    "عندما ينتقل المنتج من طرف إلى آخر، يحتاج الطرفان إلى الاتفاق بدقة على الكمية التي مرت وعلى ماهيتها. وتوفر محطة القياس هذا القياس، الذي يسمى نقل الملكية، وكل وحدة حجم تسجلها مال. وفي خطوط الغاز، كثيرا ما تخفض المحطة نفسها ضغط النقل العالي إلى الضغط الأدنى الذي تحتاجه بوابة مدينة أو مستخدم صناعي. ويصف سجل المنشأة هذه المحطات بأنها تغذي بوابات المدن والمستخدمين الصناعيين، فهي تحدد الحد الفاصل بين خط الأنابيب وعملائه."
   ],
   [
    "The register lists ultrasonic or turbine meter runs, a gas chromatograph, filters and pressure-reducing valves, under a canopy with an analyser shelter. A meter run is a straight length of pipe with a flow conditioner and the meter, plus pressure and temperature transmitters. The gas chromatograph in the shelter analyses the gas composition so its energy content can be calculated. Filters protect the meters and valves from dust. A flow computer combines all the readings, and an electric heater, listed in the register, can warm the gas before pressure reduction.",
    "يذكر السجل خطوط قياس بعدادات فوق صوتية أو توربينية، وجهاز كروماتوغراف غازي، ومرشحات، وصمامات خفض الضغط، تحت سقيفة مع غرفة للمحللات. وخط القياس طول مستقيم من الأنبوب مع مكيف للتدفق والعداد، إضافة إلى مرسلات الضغط والحرارة. ويحلل الكروماتوغراف الغازي في الغرفة تركيب الغاز كي يحسب محتواه من الطاقة. وتحمي المرشحات العدادات والصمامات من الغبار. ويجمع حاسوب التدفق كل القراءات، ويمكن لسخان كهربائي، مذكور في السجل، أن يدفئ الغاز قبل خفض الضغط."
   ],
   [
    "An ultrasonic meter sends sound pulses across the pipe, with and against the flow. Wikipedia explains that the difference between the two transit times gives the average gas velocity, and because there are no moving parts the meters need little upkeep. The flow computer multiplies velocity by pipe area, corrects for pressure and temperature, and uses the chromatograph's analysis to give volume and energy. Gas then passes through the pressure-reducing valves; expansion cools it, which can form hydrates or ice, so the heater raises its temperature first.",
    "يرسل العداد فوق الصوتي نبضات صوتية عبر الأنبوب، مع التدفق وعكسه. وتشرح ويكيبيديا أن الفرق بين زمني العبور يعطي متوسط سرعة الغاز، ولأنه لا توجد أجزاء متحركة تحتاج هذه العدادات إلى صيانة قليلة. ويضرب حاسوب التدفق السرعة في مساحة الأنبوب، ويصحح للضغط والحرارة، ويستخدم تحليل الكروماتوغراف ليعطي الحجم والطاقة. ثم يمر الغاز عبر صمامات خفض الضغط، ويبرده التمدد مما قد يكون هيدرات أو جليدا، لذا يرفع السخان حرارته أولا."
   ],
   [
    "Product arrives at the end of the pipeline, after the last Block valve station and, for a pigged line, through the Pig launcher and receiver, which removes the pig before the meters. Upstream, the Pump station main line pumps or Compressor station units supplied the pressure that the regulators now reduce. Measured product leaves to customers outside the facility. Flow computer data and analyser results travel to the Station substation and control room, and from there by SCADA to the control centre and the billing systems.",
    "يصل المنتج إلى نهاية خط الأنابيب، بعد آخر محطة صمام قطع، وفي الخط الذي يجري فيه الكشط عبر قاذف ومستقبل الكاشطات، الذي يزيل الكاشطة قبل العدادات. وفي الجهة السابقة، وفرت مضخات الخط الرئيسي في محطة الضخ أو وحدات محطة الضغط الضغط الذي تخفضه المنظمات الآن. ويغادر المنتج المقاس إلى العملاء خارج المنشأة. وتنتقل بيانات حاسوب التدفق ونتائج المحللات إلى محطة المحطة الفرعية وغرفة التحكم، ومنها عبر SCADA إلى مركز التحكم وأنظمة الفوترة."
   ],
   [
    "Accurate measurement keeps the whole pipeline honest. Comparing what enters with what leaves is also how leaks are detected, so the metering data supports the pump stations, compressor stations and block valves in spotting a problem. If the station fails, deliveries may continue on estimated figures, which creates commercial disputes, or must stop if the pressure regulators are lost, cutting supply to the customer. Because it is the last unit before the customer, its reliability is visible to everyone downstream.",
    "يبقي القياس الدقيق خط الأنابيب كله نزيها. فمقارنة ما يدخل بما يخرج هي أيضا طريقة اكتشاف التسريبات، لذا تساعد بيانات القياس محطات الضخ والضغط وصمامات القطع على رصد المشكلة. وإذا تعطلت المحطة، قد تستمر التسليمات بأرقام تقديرية مما يخلق نزاعات تجارية، أو يجب أن تتوقف إذا فقدت منظمات الضغط، فينقطع الإمداد عن العميل. ولأنها آخر وحدة قبل العميل، فإن موثوقيتها ظاهرة لكل من يليها."
   ],
   [
    "The meter runs and regulators sit under a canopy that keeps direct sun off the meters and electronics, while the analyser shelter beside them holds the chromatograph. The register classifies the area Zone 2, since the system is closed and only abnormal leaks at fittings and regulators release gas. For IIA T3, equipment needs at least EPL Gc. Transmitters on the meter runs are usually intrinsically safe, Ex i, so they can be worked on live, while the heater's terminal box uses Ex d or Ex e and must keep its surface within T3.",
    "تقع خطوط القياس والمنظمات تحت سقيفة تحجب أشعة الشمس المباشرة عن العدادات والإلكترونيات، بينما تضم غرفة المحللات بجانبها الكروماتوغراف. ويصنف السجل المنطقة منطقة 2، لأن النظام مغلق ولا تطلق الغاز إلا تسريبات غير طبيعية عند الوصلات والمنظمات. ولمجموعة IIA وفئة T3 تحتاج المعدات إلى مستوى الحماية Gc على الأقل. وتكون المرسلات على خطوط القياس عادة آمنة جوهريا Ex i، فيمكن العمل عليها وهي موصولة، بينما تستخدم علبة أطراف السخان حماية Ex d أو Ex e ويجب أن تبقي سطحها ضمن T3."
   ],
   [
    "The register typically lists 2 multi-function control panels for valve operation and local indication, 2 power junction boxes and 4 instrument junction boxes, the latter carrying the many measurement signals from the meter runs. Ten Ex luminaires light the canopy and analyser area, 2 Ex sockets serve calibration and maintenance, and 1 electric process heater warms the gas before pressure reduction. About 100 m of cable tray and some 30 Ex cable glands complete the installation.",
    "يذكر السجل عادة لوحتي تحكم متعددتي الوظائف لتشغيل الصمامات والبيان المحلي، وعلبتي توصيل للطاقة، و4 علب توصيل للأجهزة تحمل إشارات القياس الكثيرة من خطوط القياس. وتضيء 10 وحدات إنارة Ex السقيفة ومنطقة المحللات، ويخدم مأخذا Ex المعايرة والصيانة، ويدفئ سخان كهربائي واحد للعمليات الغاز قبل خفض الضغط. وتكمل التركيب نحو 100 متر من حوامل الكابلات وقرابة 30 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "Instrument junction boxes for Ex i loops, a certified gas heater and canopy lighting for IIA T3 Zone 2 are the main opportunities; meter upgrades in brownfield stations bring repeat orders.",
   "علب توصيل الأجهزة لحلقات Ex i، وسخان غاز معتمد، وإنارة السقيفة لمجموعة IIA وفئة T3 في المنطقة 2 هي الفرص الرئيسية، وتجلب تحديثات العدادات في المحطات القائمة طلبات متكررة."
  ],
  "src": [],
  "srcText": "Sources: Ultrasonic flow meter (https://en.wikipedia.org/wiki/Ultrasonic_flow_meter); Pipeline transport (https://en.wikipedia.org/wiki/Pipeline_transport); Academy facility register (units.json)"
 },
 {
  "id": "c-pipeline-psub",
  "fac": "pipeline",
  "unit": "psub",
  "track": "og",
  "t": [
   "The station substation and control room, in depth",
   "المحطة الفرعية للمحطة وغرفة التحكم، بتعمق"
  ],
  "lead": [
   "The safe-area building at a pipeline station that feeds the big pump motors, runs the drives and hosts the SCADA link to the control centre.",
   "المبنى في المنطقة الآمنة في محطة خط الأنابيب الذي يغذي محركات المضخات الكبيرة ويشغل المحركات متغيرة السرعة ويستضيف وصلة SCADA مع مركز التحكم."
  ],
  "p": [
   [
    "A pipeline station is often far from any town, yet it may run motors of several megawatts. The station substation and control room bring in the power, convert and distribute it, and give the station its brain and its voice. The register describes MV switchgear and variable speed drives for the mainline pumps, an LV switchboard, an MCC, a UPS and the SCADA RTU. Keeping all of this in one safe-area building lets ordinary switchgear handle large power well away from the hazardous areas outside.",
    "كثيرا ما تكون محطة خط الأنابيب بعيدة عن أي مدينة، ومع ذلك قد تشغل محركات بقدرة عدة ميغاواط. وتجلب المحطة الفرعية للمحطة وغرفة التحكم الكهرباء وتحولها وتوزعها، وتمنح المحطة عقلها وصوتها. ويصف السجل مفاتيح جهد متوسط ومحركات متغيرة السرعة لمضخات الخط الرئيسي، ولوحة توزيع جهد منخفض، ومركز تحكم في المحركات، ونظام إمداد غير منقطع، والوحدة الطرفية لنظام SCADA. ويتيح إبقاء كل ذلك في مبنى واحد في المنطقة الآمنة للمفاتيح العادية التعامل مع القدرة الكبيرة بعيدا عن المناطق الخطرة في الخارج."
   ],
   [
    "Inside are transformers that step down the incoming supply, MV switchgear that feeds the large pump motors, and variable speed drives that let those motors run at the speed the line needs. An LV switchboard and a motor control centre supply the smaller motors, valve actuators, heaters and lighting. A UPS with batteries keeps controls, communications and emergency lighting alive when power fails. The control room holds the station control system, the SCADA RTU and the communication equipment linking the station to the control centre.",
    "في الداخل محولات تخفض جهد التغذية الداخلة، ومفاتيح جهد متوسط تغذي محركات المضخات الكبيرة، ومحركات متغيرة السرعة تتيح لتلك المحركات العمل بالسرعة التي يحتاجها الخط. وتغذي لوحة توزيع جهد منخفض ومركز تحكم في المحركات المحركات الأصغر ومشغلات الصمامات والسخانات والإنارة. ويبقي نظام إمداد غير منقطع مع بطاريات أنظمة التحكم والاتصالات وإنارة الطوارئ عاملة عند انقطاع الكهرباء. وتضم غرفة التحكم نظام تحكم المحطة والوحدة الطرفية لنظام SCADA ومعدات الاتصال التي تربط المحطة بمركز التحكم."
   ],
   [
    "Power is received at medium voltage and either fed directly to the big motors through their drives or transformed down for the LV board and MCC. Each feeder has protection relays that trip on overload, short circuit or earth fault. The drives vary motor frequency to control pump speed smoothly and limit starting current. The station control system reads pressures, flows and motor states, starts and stops pumps in the right sequence, and passes data to the RTU, which reports to the control centre and receives its commands.",
    "تستقبل الكهرباء بجهد متوسط، وتغذى إما مباشرة إلى المحركات الكبيرة عبر محركاتها متغيرة السرعة أو تحول إلى جهد أدنى للوحة الجهد المنخفض ومركز التحكم في المحركات. ولكل مغذٍ مرحلات حماية تفصل عند الحمل الزائد أو القصر أو العطل الأرضي. وتغير المحركات متغيرة السرعة تردد المحرك للتحكم في سرعة المضخة بسلاسة والحد من تيار البدء. ويقرأ نظام تحكم المحطة الضغوط والتدفقات وحالات المحركات، ويشغل المضخات ويوقفها بالتسلسل الصحيح، وينقل البيانات إلى الوحدة الطرفية التي ترسل التقارير إلى مركز التحكم وتتلقى أوامره."
   ],
   [
    "The building feeds the Pump station main line pumps and the Compressor station units with motor power, and supplies the auxiliaries of the Pig launcher and receiver and the Metering and pressure-reducing station. Signals from all of these, and from remote Block valve stations reached by radio or fibre, gather here before travelling on by SCADA. Commands from the control centre arrive here and are passed to the field. Metering data is forwarded for billing, and alarms are sent on to the operators.",
    "يغذي المبنى مضخات الخط الرئيسي في محطة الضخ ووحدات محطة الضغط بقدرة المحركات، ويغذي ملحقات قاذف ومستقبل الكاشطات ومحطة القياس وخفض الضغط. وتتجمع هنا الإشارات من كل هذه الوحدات، ومن محطات صمامات القطع البعيدة التي يوصل إليها بالراديو أو الألياف، قبل أن تنتقل عبر SCADA. وتصل أوامر مركز التحكم إلى هنا وتمرر إلى الميدان. وترسل بيانات القياس للفوترة، وتحال الإنذارات إلى المشغلين."
   ],
   [
    "Without this building nothing at the station moves. A switchgear fault stops the main pumps at once, and a failed RTU cuts the station off from the control centre, so operators lose visibility of a whole stretch of pipeline. For this reason feeders and drives are often duplicated, the UPS is sized to ride through outages, and protection is coordinated so that a fault trips only the affected circuit. A well-designed substation keeps a single failure from shutting the entire line.",
    "بدون هذا المبنى لا يتحرك شيء في المحطة. فعطل في المفاتيح يوقف المضخات الرئيسية فورا، وتعطل الوحدة الطرفية يعزل المحطة عن مركز التحكم، فيفقد المشغلون رؤية امتداد كامل من خط الأنابيب. ولهذا تضاعف المغذيات والمحركات متغيرة السرعة كثيرا، ويحجم نظام الإمداد غير المنقطع لتجاوز الانقطاعات، وتنسق الحماية بحيث يفصل العطل الدائرة المتأثرة فقط. والمحطة الفرعية جيدة التصميم تمنع عطلا واحدا من إيقاف الخط بأكمله."
   ],
   [
    "The building is indoors in a safe, non-hazardous area, sited outside the classified zones around the pumps, compressors and traps, and typically pressurised with filtered air to keep out sand and any gas. The register classifies it safe, so the switchgear, drives and controls inside need no Ex protection. Its importance for Ex lies at the boundary: every cable that leaves passes into Zone 1 or Zone 2, and intrinsically safe circuits begin here at isolators or barriers in the control cabinets.",
    "المبنى في الداخل في منطقة آمنة غير خطرة، يقع خارج المناطق المصنفة حول المضخات والضواغط والمصائد، ويضغط عادة بهواء مرشح لمنع دخول الرمال وأي غاز. ويصنفه السجل آمنا، لذا لا تحتاج المفاتيح والمحركات متغيرة السرعة وأنظمة التحكم في الداخل إلى حماية Ex. وتكمن أهميته بالنسبة لمعدات Ex عند الحد الفاصل: فكل كابل يغادره يمر إلى منطقة 1 أو منطقة 2، وتبدأ الدوائر الآمنة جوهريا هنا عند العوازل أو الحواجز في خزائن التحكم."
   ],
   [
    "The register typically lists 2 motor control centres, 1 LV switchboard, 4 variable speed drives, 1 UPS and battery system and 2 transformers. Twenty luminaires and 6 emergency escape lights light the switchroom and control room, 6 socket outlets serve maintenance, and about 300 m of cable tray route the cables out to the station. The register uses the same item names for lighting and sockets as in the field; inside a safe area, standard industrial versions are normally acceptable unless the owner standardises otherwise.",
    "يذكر السجل عادة مركزين للتحكم في المحركات، ولوحة توزيع جهد منخفض واحدة، و4 محركات متغيرة السرعة، ونظام إمداد غير منقطع واحدا مع بطاريات، ومحولين. وتضيء 20 وحدة إنارة و6 وحدات إنارة طوارئ للهروب غرفة المفاتيح وغرفة التحكم، وتخدم 6 مآخذ كهرباء الصيانة، وتوجه نحو 300 متر من حوامل الكابلات الكابلات إلى المحطة. ويستخدم السجل أسماء البنود نفسها للإنارة والمآخذ كما في الميدان، وفي المنطقة الآمنة تكون النسخ الصناعية القياسية مقبولة عادة ما لم يوحد المالك غير ذلك."
   ]
  ],
  "ex": [
   "Not an Ex area itself, but the source of every field circuit: knowing which MCC drawer or drive feeds each LCS helps a supplier specify matching field stations and IS interfaces.",
   "ليست منطقة Ex بحد ذاتها، لكنها مصدر كل دائرة ميدانية: فمعرفة أي درج في مركز التحكم في المحركات أو أي محرك متغير السرعة يغذي كل محطة تحكم محلية تساعد المورد على تحديد محطات ميدانية وواجهات سلامة جوهرية مطابقة."
  ],
  "src": [],
  "srcText": "Sources: Pipeline transport (https://en.wikipedia.org/wiki/Pipeline_transport); Academy facility register (units.json)"
 },
 {
  "id": "c-tankfarm-tk",
  "fac": "tankfarm",
  "unit": "tk",
  "track": "og",
  "t": [
   "The floating-roof storage tanks, in depth",
   "خزانات التخزين ذات الأسقف العائمة، بتعمق"
  ],
  "lead": [
   "Very large steel tanks whose roofs float on the liquid, storing crude and products with almost no vapour space while they wait to be shipped.",
   "خزانات فولاذية كبيرة جدا تطفو أسقفها على السائل، تخزن الزيت الخام والمنتجات بحيز بخار يكاد يكون معدوما أثناء انتظار شحنها."
  ],
  "p": [
   [
    "The storage tanks are the reason a tank farm exists. Crude oil arrives before export or refining, and products such as gasoline, diesel and jet fuel arrive before distribution, never at exactly the rate they leave. The tanks absorb the difference, so pipelines, ships and trucks can each work to their own schedules. The register describes steel tanks 40 to 110 m in diameter. Their floating roofs cut vapour losses, and Wikipedia's floating roof article notes that such roofs are treated in many industries as both a safety measure and a pollution control.",
    "خزانات التخزين هي سبب وجود مزرعة الخزانات. فالزيت الخام يصل قبل التصدير أو التكرير، والمنتجات مثل الجازولين والديزل ووقود الطائرات تصل قبل التوزيع، ولا تصل أبدا بالمعدل نفسه الذي تغادر به. وتمتص الخزانات هذا الفرق، فتستطيع خطوط الأنابيب والسفن والشاحنات أن تعمل كل منها وفق جدولها الخاص. ويصف السجل خزانات فولاذية بقطر من 40 إلى 110 أمتار. وتخفض أسقفها العائمة فواقد الأبخرة، وتذكر مقالة ويكيبيديا عن الأسقف العائمة أن هذه الأسقف تعامل في صناعات كثيرة باعتبارها إجراء للسلامة ووسيلة لمنع التلوث معا."
   ],
   [
    "Each tank is a vertical steel cylinder on a prepared foundation. Its roof is a steel deck that rests on the liquid and rises and falls with it, sealed against the shell by a flexible rim seal. When the tank is nearly empty, the roof sits on legs. The register lists a spiral stair up the shell, a roof drain that carries rainwater away, level gauging, side-entry mixers that keep the contents uniform, and a foam system for firefighting. Inlet and outlet nozzles have motor-operated valves, and every tank sits in a bund.",
    "كل خزان أسطوانة فولاذية رأسية على أساس مجهز. وسقفه سطح فولاذي يستقر على السائل ويرتفع وينخفض معه، ويحكم إغلاقه مع جدار الخزان بحشوة حافة مرنة. وعندما يكاد الخزان يفرغ، يستقر السقف على أرجل. ويذكر السجل درجا حلزونيا على جدار الخزان، ومصرفا للسقف ينقل مياه الأمطار بعيدا، وقياسا للمستوى، وخلاطات جانبية تبقي المحتوى متجانسا، ونظام رغوة لمكافحة الحريق. ولفتحات الدخول والخروج صمامات تعمل بالمحركات، ويقع كل خزان داخل حوض احتواء."
   ],
   [
    "The floating roof works by removing the space where vapour would collect. In a fixed-roof tank, every filling pushes vapour-laden air out of the vents and every emptying draws fresh air in. With the roof floating directly on the liquid, there is almost no gap, so evaporation and emissions fall sharply. Wikipedia explains that open-top external floating roofs suit crude, diesel and kerosene, while internal floating roofs under a fixed cone roof suit more volatile fuels such as petrol and jet fuel. Mixers stop sludge settling, and gauges report level continuously.",
    "يعمل السقف العائم بإزالة الحيز الذي كانت الأبخرة ستتجمع فيه. ففي الخزان ذي السقف الثابت، يدفع كل ملء هواء محملا بالأبخرة خارج فتحات التهوية، ويسحب كل تفريغ هواء جديدا إلى الداخل. أما مع السقف الطافي مباشرة على السائل، فلا تكاد توجد فجوة، فينخفض التبخر والانبعاثات بشدة. وتشرح ويكيبيديا أن الأسقف العائمة الخارجية المفتوحة تناسب الزيت الخام والديزل والكيروسين، بينما تناسب الأسقف العائمة الداخلية تحت سقف مخروطي ثابت الأنواع الأكثر تطايرا مثل البنزين ووقود الطائرات. وتمنع الخلاطات ترسب الحمأة، وترسل المقاييس المستوى باستمرار."
   ],
   [
    "Product enters from the incoming pipeline or is moved in by the Transfer and blending pump area, which also draws product out to the jetty, to other tanks, and to the Truck loading gantry. Vapour from loading is handled by the Vapour recovery unit. Valve motors, mixers and the cathodic protection rectifier take power from the Terminal substation and control room, whose terminal automation system records levels and movements. The Area floodlight masts light the tank field at night.",
    "يدخل المنتج من خط الأنابيب القادم أو تنقله إلى الخزانات منطقة مضخات النقل والخلط، التي تسحب المنتج أيضا إلى رصيف التحميل البحري وإلى خزانات أخرى وإلى منصة تحميل الشاحنات. وتعالج وحدة استرداد الأبخرة الأبخرة الناتجة عن التحميل. وتستمد محركات الصمامات والخلاطات ومقوم الحماية الكاثودية قدرتها من المحطة الفرعية للمحطة وغرفة التحكم، التي يسجل نظام أتمتة المحطة فيها المستويات والحركات. وتضيء صواري الكشافات ميدان الخزانات ليلا."
   ],
   [
    "The tanks are the buffer that keeps every other unit working. Without free tank space, the incoming pipeline must slow down; without stock, the pumps, the loading gantry and ships have nothing to move. A tank taken out of service for cleaning or inspection reduces flexibility for the whole terminal. Because the tanks also hold the largest inventory of flammable liquid, their level alarms, valve controls and fire protection protect the neighbouring units as well as the stock itself.",
    "الخزانات هي المخزن المؤقت الذي يبقي كل الوحدات الأخرى عاملة. فبدون مساحة خزن متاحة يجب أن يتباطأ خط الأنابيب القادم، وبدون مخزون لا تجد المضخات ومنصة التحميل والسفن ما تنقله. والخزان الذي يخرج من الخدمة للتنظيف أو الفحص يقلل مرونة المحطة بأكملها. ولأن الخزانات تحمل أيضا أكبر مخزون من السوائل القابلة للاشتعال، فإن إنذارات المستوى والتحكم في الصمامات والحماية من الحريق فيها تحمي الوحدات المجاورة إلى جانب المخزون نفسه."
   ],
   [
    "The tanks stand outdoors, spaced apart from one another and from other units to limit fire spread, each inside a walled bund sized to hold its contents if it fails. The register classifies the tank area Zone 1, because vapour is present around the rim seal, roof vents and gauging hatches during normal operation, while the space above the liquid is the most hazardous region. The terminal's gas group is IIA with T3, so equipment at the tank top and roof stair must reach EPL Gb, using Ex d, Ex e or Ex i.",
    "تقف الخزانات في الهواء الطلق، متباعدة عن بعضها وعن الوحدات الأخرى للحد من انتشار الحريق، وكل منها داخل حوض احتواء مسور يتسع لمحتواه إذا انهار. ويصنف السجل منطقة الخزانات منطقة 1، لأن الأبخرة موجودة حول حشوة الحافة وفتحات تهوية السقف وفتحات القياس أثناء التشغيل العادي، بينما الحيز فوق السائل هو أخطر منطقة. ومجموعة الغاز في المحطة IIA مع فئة الحرارة T3، لذا يجب أن تبلغ المعدات في قمة الخزان وعلى درج السقف مستوى الحماية Gb، باستخدام Ex d أو Ex e أو Ex i."
   ],
   [
    "The register typically lists for each tank 3 local control stations for the mixers and valve motors, 1 multi-function control panel, 2 power junction boxes and 2 instrument junction boxes for level gauges and temperature sensors. Eight Ex luminaires light the spiral stair and roof platform, and 1 Ex socket serves maintenance. One cathodic protection rectifier protects the tank bottom from soil corrosion. About 150 m of cable tray around the bund and some 24 Ex cable glands complete the list.",
    "يذكر السجل عادة لكل خزان 3 محطات تحكم محلية للخلاطات ومحركات الصمامات، ولوحة تحكم واحدة متعددة الوظائف، وعلبتي توصيل للطاقة، وعلبتي توصيل للأجهزة لمقاييس المستوى وأجهزة استشعار الحرارة. وتضيء 8 وحدات إنارة Ex الدرج الحلزوني ومنصة السقف، ويخدم مأخذ Ex واحد الصيانة. ويحمي مقوم واحد للحماية الكاثودية قاع الخزان من تآكل التربة. وتكمل القائمة نحو 150 مترا من حوامل الكابلات حول حوض الاحتواء وقرابة 24 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "A tank farm multiplies a small per-tank kit by dozens of tanks: Zone 1 IIA T3 stations, boxes and stair lighting, all able to survive full desert sun on top of a tall steel tank.",
   "تضاعف مزرعة الخزانات مجموعة صغيرة لكل خزان بعشرات الخزانات: محطات وعلب وإنارة درج للمنطقة 1 لمجموعة IIA وفئة T3، وكلها قادرة على تحمل شمس الصحراء الكاملة فوق خزان فولاذي طويل."
  ],
  "src": [],
  "srcText": "Sources: Floating roof (https://en.wikipedia.org/wiki/Floating_roof); Cathodic protection (https://en.wikipedia.org/wiki/Cathodic_protection); Academy facility register (units.json)"
 },
 {
  "id": "c-tankfarm-tpumps",
  "fac": "tankfarm",
  "unit": "tpumps",
  "track": "og",
  "t": [
   "The transfer and blending pump area, in depth",
   "منطقة مضخات النقل والخلط، بتعمق"
  ],
  "lead": [
   "Rows of pumps under a canopy that move product between tanks and out to the jetty and loading bays, with a skid that blends grades and injects additives.",
   "صفوف من المضخات تحت سقيفة تنقل المنتج بين الخزانات وإلى رصيف التحميل وأماكن التحميل، مع وحدة تخلط الدرجات وتحقن الإضافات."
  ],
  "p": [
   [
    "Tanks hold product, but nothing moves without pumps. The transfer and blending pump area is the terminal's circulation system: it moves product from one tank to another, sends it to the jetty for ships and to the loading bays for road tankers, and returns off-grade material for reprocessing. The register also places a blending skid and additive injection here, so this is where base products are combined into finished grades and treated with additives before they leave the terminal.",
    "تحفظ الخزانات المنتج، لكن لا شيء يتحرك بدون مضخات. ومنطقة مضخات النقل والخلط هي الجهاز الدوري للمحطة: فهي تنقل المنتج من خزان إلى آخر، وترسله إلى الرصيف البحري للسفن وإلى أماكن التحميل لصهاريج الطرق، وتعيد المواد غير المطابقة لإعادة معالجتها. ويضع السجل هنا أيضا وحدة خلط وحقن إضافات، فهذا هو المكان الذي تجمع فيه المنتجات الأساسية لتصبح درجات نهائية وتعالج بالإضافات قبل أن تغادر المحطة."
   ],
   [
    "The area consists of rows of centrifugal pumps, each driven by an electric motor, with suction and discharge headers that connect them to the tank manifold and the outgoing lines. Strainers protect the pumps, and check valves and motor-operated valves direct the flow. The blending skid carries flow meters and control valves that proportion two or more streams, while the additive injection system uses small metering pumps fed from additive tanks. Pressure gauges, transmitters and seal monitoring complete each pump set.",
    "تتألف المنطقة من صفوف من المضخات الطاردة المركزية، يدير كلا منها محرك كهربائي، مع مجمعات سحب وطرد تربطها بمجمع صمامات الخزانات والخطوط الخارجة. وتحمي المصافي المضخات، وتوجه صمامات عدم الرجوع والصمامات العاملة بالمحركات التدفق. وتحمل وحدة الخلط عدادات تدفق وصمامات تحكم تضبط نسب تيارين أو أكثر، بينما يستخدم نظام حقن الإضافات مضخات قياس صغيرة تتغذى من خزانات الإضافات. وتكمل كل مجموعة مضخة مقاييس الضغط والمرسلات ومراقبة الحشوات."
   ],
   [
    "An operator, or the terminal automation system, lines up a route by opening the right tank and header valves, then starts the pump. The centrifugal pump raises pressure so the product flows to its destination, and its speed or a control valve sets the rate. During blending, meters measure each component and the control system trims valves to hold the recipe ratio as the streams combine. Additives are injected in exact proportion to the flow. When the transfer is complete, the pump stops and the valves close.",
    "يجهز المشغل، أو نظام أتمتة المحطة، مسارا بفتح صمامات الخزان والمجمع المناسبة، ثم يشغل المضخة. ترفع المضخة الطاردة المركزية الضغط فيتدفق المنتج إلى وجهته، وتحدد سرعتها أو صمام تحكم المعدل. وأثناء الخلط تقيس العدادات كل مكون، ويضبط نظام التحكم الصمامات للحفاظ على نسبة الوصفة عند اتحاد التيارات. وتحقن الإضافات بنسبة دقيقة مع التدفق. وعند اكتمال النقل تتوقف المضخة وتغلق الصمامات."
   ],
   [
    "Suction comes from the Floating-roof storage tanks through the tank manifold. Discharge goes back to other Floating-roof storage tanks for transfers and blending, to the Truck loading gantry for road tankers, and to the jetty line for ships. Pump motors are fed from the MCCs in the Terminal substation and control room, where the terminal automation system also starts and stops them. At night the canopy lighting works with the Area floodlight masts to light the approaches.",
    "يأتي السحب من خزانات التخزين ذات الأسقف العائمة عبر مجمع صمامات الخزانات. ويذهب الطرد عائدا إلى خزانات تخزين ذات أسقف عائمة أخرى لعمليات النقل والخلط، وإلى منصة تحميل الشاحنات لصهاريج الطرق، وإلى خط الرصيف للسفن. وتتغذى محركات المضخات من مراكز التحكم في المحركات في المحطة الفرعية للمحطة وغرفة التحكم، حيث يشغلها نظام أتمتة المحطة ويوقفها أيضا. وفي الليل تعمل إنارة السقيفة مع صواري الكشافات لإضاءة المداخل."
   ],
   [
    "The pump area connects every other unit. If it stops, tanks cannot be emptied or transferred, the loading gantry has no supply and the trucks queue at the gate, and ships at the jetty wait. A blending failure can also send off-specification product into tanks, which then needs reprocessing. Because many pumps share the area, a single failure is usually covered by a spare, but a fire or a power loss at the canopy can halt the whole terminal, which is why emergency stops are placed here.",
    "تربط منطقة المضخات كل الوحدات الأخرى. فإذا توقفت، لا يمكن تفريغ الخزانات أو النقل بينها، ولا تجد منصة التحميل إمدادا فتصطف الشاحنات عند البوابة، وتنتظر السفن عند الرصيف. وقد يؤدي تعطل الخلط أيضا إلى إرسال منتج غير مطابق للمواصفات إلى الخزانات، فيحتاج إلى إعادة معالجة. ولأن مضخات كثيرة تتشارك المنطقة، يغطي الاحتياطي عادة أي عطل منفرد، لكن حريقا أو انقطاعا للكهرباء عند السقيفة قد يوقف المحطة بأكملها، ولهذا توضع محطات الإيقاف الطارئ هنا."
   ],
   [
    "The pumps sit under a shelter or canopy, outside the tank bunds but close to the manifold, with roads around them for maintenance access and fire response. The register classifies the area Zone 1, because pump seals, drains, strainers and sampling points release vapour in normal operation, and the canopy reduces dispersion. For IIA T3, motors, stations and lighting must reach EPL Gb; flameproof Ex d or combined Ex de stations, Ex e terminal boxes and Ex i signal loops are typical, all housed in materials that resist sun and dust.",
    "تقع المضخات تحت مظلة أو سقيفة، خارج أحواض احتواء الخزانات لكن قريبا من مجمع الصمامات، مع طرق حولها لوصول الصيانة والاستجابة للحريق. ويصنف السجل المنطقة منطقة 1، لأن حشوات المضخات والمصارف والمصافي ونقاط أخذ العينات تطلق الأبخرة في التشغيل العادي، والسقيفة تقلل التشتت. ولمجموعة IIA وفئة T3 يجب أن تبلغ المحركات والمحطات والإنارة مستوى الحماية Gb، ومن المعتاد استخدام محطات مقاومة للهب Ex d أو مركبة Ex de، وعلب أطراف Ex e، وحلقات إشارة Ex i، وكلها في مواد تقاوم الشمس والغبار."
   ],
   [
    "The register typically lists 10 local control stations, one beside each pump motor, and 2 emergency stop stations at the canopy exits. Four power junction boxes and 4 instrument junction boxes connect motors, valves and meters. One Ex distribution board feeds the canopy lighting and sockets; 16 Ex luminaires light the pump rows, and 3 Ex sockets serve maintenance. About 250 m of cable tray and some 70 Ex cable glands complete the installation.",
    "يذكر السجل عادة 10 محطات تحكم محلية، واحدة بجانب كل محرك مضخة، ومحطتي إيقاف طوارئ عند مخارج السقيفة. وتربط 4 علب توصيل للطاقة و4 علب توصيل للأجهزة المحركات والصمامات والعدادات. وتغذي لوحة توزيع Ex واحدة إنارة السقيفة والمآخذ، وتضيء 16 وحدة إنارة Ex صفوف المضخات، وتخدم 3 مآخذ Ex الصيانة. وتكمل التركيب نحو 250 مترا من حوامل الكابلات وقرابة 70 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "Pump LCS units and emergency stops for Zone 1 IIA T3 are the core order here, plus a canopy lighting DB; terminal expansions add pumps, and each pump adds a station.",
   "محطات التحكم المحلية للمضخات ومحطات الإيقاف الطارئ للمنطقة 1 لمجموعة IIA وفئة T3 هي جوهر الطلب هنا، إضافة إلى لوحة توزيع لإنارة السقيفة، وتضيف توسعات المحطة مضخات، وكل مضخة تضيف محطة."
  ],
  "src": [],
  "srcText": "Sources: Academy facility register (units.json)"
 },
 {
  "id": "c-tankfarm-gantry",
  "fac": "tankfarm",
  "unit": "gantry",
  "track": "og",
  "t": [
   "The truck loading gantry, in depth",
   "منصة تحميل الشاحنات، بتعمق"
  ],
  "lead": [
   "Covered bays where road tankers are filled from the bottom under batch control, with earth verification, overfill protection and vapour return.",
   "أماكن مسقوفة تملأ فيها صهاريج الطرق من الأسفل بتحكم دفعي، مع التحقق من التأريض والحماية من الإفراط في الملء وإرجاع الأبخرة."
  ],
  "p": [
   [
    "The truck loading gantry is where the terminal meets its road customers. Fuel stations and industrial users are supplied by road tankers, and each must be filled quickly, accurately and safely. The facility register describes the gantry as bays where tankers are filled from the bottom, each with loading arms, a preset controller, an earthing system that proves the truck is bonded before pumping can start, and an emergency stop. A busy gantry fills trucks around the clock, so it sets the pace of the terminal's sales.",
    "منصة تحميل الشاحنات هي المكان الذي تلتقي فيه المحطة بعملائها على الطرق. فمحطات الوقود والمستخدمون الصناعيون يزودون بصهاريج الطرق، ويجب ملء كل منها بسرعة ودقة وأمان. ويصف سجل المنشأة المنصة بأنها أماكن تملأ فيها الصهاريج من الأسفل، ولكل منها أذرع تحميل، ووحدة تحكم مسبقة الضبط، ونظام تأريض يثبت أن الشاحنة موصولة قبل أن يبدأ الضخ، وزر إيقاف طارئ. والمنصة المزدحمة تملأ الشاحنات على مدار الساعة، فهي تحدد إيقاع مبيعات المحطة."
   ],
   [
    "The register lists six to twenty bays under a canopy. Each bay has bottom-loading arms that couple to the tanker's valves, a vapour recovery arm that collects displaced vapour, a batch controller that meters the exact quantity, an overfill and earth-verification system, and an emergency shutdown. Behind the arms sit flow meters, control valves and block valves on each product line. Platforms, walkways and the canopy structure carry the lighting, controls and cable routes, and a gate system identifies drivers and orders.",
    "يذكر السجل من ستة إلى عشرين مكانا تحت سقيفة. ولكل مكان أذرع تحميل سفلية تقترن بصمامات الصهريج، وذراع لاسترداد الأبخرة تجمع البخار المزاح، ووحدة تحكم دفعي تقيس الكمية الدقيقة، ونظام للحماية من الإفراط في الملء وللتحقق من التأريض، ونظام إيقاف طارئ. وخلف الأذرع عدادات تدفق وصمامات تحكم وصمامات قطع على كل خط منتج. وتحمل المنصات والممرات وهيكل السقيفة الإنارة وأنظمة التحكم ومسارات الكابلات، ويتعرف نظام البوابة على السائقين والطلبيات."
   ],
   [
    "Loading follows a fixed sequence. The driver parks, connects the earth clamp, and plugs in the overfill sensor cable; only when the system confirms both does it permit loading. The driver enters the order on the batch controller, couples the loading and vapour arms, and starts. Product flows from the bottom so it does not splash and generate static, while displaced vapour returns through the vapour arm. The controller meters the preset quantity and closes the valve automatically. Any lost earth, high level or emergency stop halts the flow instantly.",
    "يتبع التحميل تسلسلا ثابتا. يركن السائق الشاحنة، ويوصل ملقط التأريض، ويوصل كابل حساس الإفراط في الملء، ولا يسمح النظام بالتحميل إلا بعد تأكيد الأمرين. يدخل السائق الطلبية في وحدة التحكم الدفعي، ويقرن ذراعي التحميل والأبخرة، ثم يبدأ. يتدفق المنتج من الأسفل كي لا يتناثر ويولد كهرباء ساكنة، بينما يعود البخار المزاح عبر ذراع الأبخرة. وتقيس وحدة التحكم الكمية المضبوطة مسبقا وتغلق الصمام تلقائيا. وأي فقدان للتأريض أو ارتفاع في المستوى أو ضغط على الإيقاف الطارئ يوقف التدفق فورا."
   ],
   [
    "Product arrives from the Transfer and blending pump area, which draws it from the Floating-roof storage tanks. Vapour displaced from the tankers is sent through the vapour arms to the Vapour recovery unit, which returns the recovered hydrocarbon to storage. Power for the gantry's pumps, valves and lighting, and the link to the terminal automation system that authorises each load, come from the Terminal substation and control room. The Area floodlight masts light the approach roads.",
    "يصل المنتج من منطقة مضخات النقل والخلط، التي تسحبه من خزانات التخزين ذات الأسقف العائمة. ويرسل البخار المزاح من الصهاريج عبر أذرع الأبخرة إلى وحدة استرداد الأبخرة، التي تعيد الهيدروكربون المسترد إلى التخزين. وتأتي القدرة لمضخات المنصة وصماماتها وإنارتها، والوصلة مع نظام أتمتة المحطة الذي يجيز كل تحميل، من المحطة الفرعية للمحطة وغرفة التحكم. وتضيء صواري الكشافات طرق الاقتراب."
   ],
   [
    "The gantry turns stored product into delivered sales, so it gives purpose to the tanks and pumps behind it. If it stops, trucks back up, customers run short, and stock accumulates in the tanks until incoming deliveries must slow. Its vapour return also feeds the recovery unit, so without loading the unit idles. Because people and vehicles are present in large numbers, the gantry's safety interlocks protect not just the equipment but every driver and operator in the bays.",
    "تحول المنصة المنتج المخزن إلى مبيعات مسلمة، فهي تعطي الخزانات والمضخات خلفها غايتها. فإذا توقفت، تتكدس الشاحنات وينفد ما لدى العملاء، ويتراكم المخزون في الخزانات حتى يتعين إبطاء التسليمات القادمة. كما تغذي إعادة الأبخرة منها وحدة الاسترداد، فبدون التحميل تتعطل الوحدة. ولأن الأشخاص والمركبات موجودون بأعداد كبيرة، فإن أقفال السلامة في المنصة لا تحمي المعدات فحسب، بل كل سائق ومشغل في الأماكن."
   ],
   [
    "The gantry sits under a canopy near the terminal gate, away from the tank field, so trucks can enter and leave without crossing process areas. The register classifies it Zone 1: opening hatches, coupling arms and small drips release vapour as part of every load, and the canopy holds it longer than open air. For IIA T3, every item in the bay must reach EPL Gb, so batch controllers, stations and lights use Ex d, Ex de, Ex e or Ex i. Truck engines are a known ignition hazard, which is why procedures and interlocks matter.",
    "تقع المنصة تحت سقيفة قرب بوابة المحطة، بعيدا عن ميدان الخزانات، كي تدخل الشاحنات وتخرج دون عبور مناطق المعالجة. ويصنفها السجل منطقة 1: ففتح الفتحات وقرن الأذرع والقطرات الصغيرة تطلق الأبخرة كجزء من كل تحميل، والسقيفة تحبسها مدة أطول من الهواء المفتوح. ولمجموعة IIA وفئة T3 يجب أن يبلغ كل بند في المكان مستوى الحماية Gb، لذا تستخدم وحدات التحكم الدفعي والمحطات ووحدات الإنارة Ex d أو Ex de أو Ex e أو Ex i. ومحركات الشاحنات مصدر اشتعال معروف، ولهذا تهم الإجراءات وأقفال السلامة."
   ],
   [
    "The register typically lists 8 local control stations and 8 emergency stop stations, so every bay has its own stop within reach, plus 8 multi-function control panels for the bay controls. Six power junction boxes and 8 instrument junction boxes connect meters, valves and earth and overfill systems. Two Ex distribution boards feed lighting and small power; 24 Ex luminaires light the bays and 6 emergency lights mark the escape routes. Four Ex sockets, about 300 m of cable tray and some 120 Ex cable glands complete the list.",
    "يذكر السجل عادة 8 محطات تحكم محلية و8 محطات إيقاف طوارئ، كي يكون لكل مكان زر إيقاف خاص في متناول اليد، إضافة إلى 8 لوحات تحكم متعددة الوظائف لأنظمة التحكم في الأماكن. وتربط 6 علب توصيل للطاقة و8 علب توصيل للأجهزة العدادات والصمامات وأنظمة التأريض والإفراط في الملء. وتغذي لوحتا توزيع Ex الإنارة والقدرة الصغيرة، وتضيء 24 وحدة إنارة Ex الأماكن، وتحدد 6 وحدات إنارة طوارئ طرق الهروب. وتكمل القائمة 4 مآخذ Ex ونحو 300 متر من حوامل الكابلات وقرابة 120 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "The gantry is one of the densest Zone 1 IIA T3 areas in a terminal: an emergency stop and panel per bay, two lighting DBs and many glands, with repeat orders whenever bays are added.",
   "المنصة من أكثف مناطق المنطقة 1 لمجموعة IIA وفئة T3 في المحطة: محطة إيقاف طارئ ولوحة لكل مكان، ولوحتا توزيع للإنارة، وجلبات كثيرة، مع طلبات متكررة كلما أضيفت أماكن تحميل."
  ],
  "src": [],
  "srcText": "Sources: Academy facility register (units.json)"
 },
 {
  "id": "c-tankfarm-vru",
  "fac": "tankfarm",
  "unit": "vru",
  "track": "og",
  "t": [
   "The vapour recovery unit, in depth",
   "وحدة استرداد الأبخرة، بتعمق"
  ],
  "lead": [
   "A skid of carbon beds and a vacuum pump that captures the hydrocarbon vapour pushed out of tankers during loading and returns it as liquid.",
   "وحدة من طبقات الكربون ومضخة تفريغ تلتقط الأبخرة الهيدروكربونية المدفوعة من الصهاريج أثناء التحميل وتعيدها سائلا."
  ],
  "p": [
   [
    "Every litre of fuel loaded into a tanker pushes out about the same volume of vapour-laden air. Released to the atmosphere, that vapour wastes product, pollutes the air and creates a flammable cloud around the gantry. The vapour recovery unit captures it instead. Wikipedia's vapor recovery article describes the general aim of collecting fuel vapours so they do not escape, often required by law, and notes that recovered vapours are returned to the process or destroyed. At this terminal, the register describes carbon beds that recover vapour displaced from tankers.",
    "كل لتر من الوقود يحمل في صهريج يدفع إلى الخارج حجما مماثلا تقريبا من الهواء المحمل بالأبخرة. وإذا أطلق في الجو، يهدر هذا البخار المنتج ويلوث الهواء ويكون سحابة قابلة للاشتعال حول المنصة. وتلتقطه وحدة استرداد الأبخرة بدلا من ذلك. وتصف مقالة ويكيبيديا عن استرداد الأبخرة الهدف العام المتمثل في جمع أبخرة الوقود كي لا تتسرب، وهو أمر يفرضه القانون كثيرا، وتذكر أن الأبخرة المستردة تعاد إلى العملية أو تتلف. وفي هذه المحطة يصف السجل طبقات كربون تسترد البخار المزاح من الصهاريج."
   ],
   [
    "The register lists carbon beds and a vacuum pump. A typical unit has two vessels filled with activated carbon, so one can work while the other is regenerated. A vacuum pump, driven by an electric motor, pulls the captured vapour off the carbon. An absorber column then washes that rich vapour with a stream of cold liquid product, which dissolves the hydrocarbons and carries them back to storage. Switching valves, a vapour inlet header from the gantry, a vent stack and analysers that check the outlet complete the skid.",
    "يذكر السجل طبقات كربون ومضخة تفريغ. وتضم الوحدة النموذجية وعاءين مملوءين بالكربون المنشط، كي يعمل أحدهما بينما يجدد الآخر. وتسحب مضخة تفريغ، يديرها محرك كهربائي، البخار الملتقط من الكربون. ثم يغسل عمود امتصاص هذا البخار الغني بتيار من المنتج السائل البارد، فيذيب الهيدروكربونات ويعيدها إلى التخزين. وتكمل الوحدة صمامات التبديل، ومجمع دخول البخار من المنصة، ومدخنة تهوية، ومحللات تفحص المخرج."
   ],
   [
    "Vapour from the loading bays enters the working carbon bed. Hydrocarbon molecules stick to the enormous internal surface of the carbon, while clean air passes through and is vented. The vapour stays flammable only between its lower and upper limits, and handling it in a closed system keeps it out of that range in the open air. When the bed approaches saturation, valves switch the flow to the second bed. The vacuum pump then lowers the pressure on the loaded bed, releasing the hydrocarbons, which are absorbed into liquid product and returned.",
    "يدخل البخار من أماكن التحميل إلى طبقة الكربون العاملة. فتلتصق جزيئات الهيدروكربون بالسطح الداخلي الهائل للكربون، بينما يمر الهواء النظيف ويطرد. ويبقى البخار قابلا للاشتعال فقط بين حديه الأدنى والأعلى، ومعالجته في نظام مغلق تبقيه بعيدا عن هذا النطاق في الهواء المفتوح. وعندما تقترب الطبقة من التشبع، تحول الصمامات التدفق إلى الطبقة الثانية. ثم تخفض مضخة التفريغ الضغط على الطبقة المحملة، فتتحرر الهيدروكربونات، فتمتص في المنتج السائل وتعاد."
   ],
   [
    "Displaced vapour arrives from the vapour recovery arms of the Truck loading gantry. The recovered hydrocarbon, now dissolved in liquid, is returned to the Floating-roof storage tanks, and the absorbing liquid is supplied by the Transfer and blending pump area. Clean air leaves through the vent. The vacuum pump motor and valves take power and control from the Terminal substation and control room, and the outlet analyser reports to the terminal automation system there.",
    "يصل البخار المزاح من أذرع استرداد الأبخرة في منصة تحميل الشاحنات. ويعاد الهيدروكربون المسترد، المذاب الآن في السائل، إلى خزانات التخزين ذات الأسقف العائمة، وتوفر منطقة مضخات النقل والخلط السائل الماص. ويخرج الهواء النظيف عبر فتحة التهوية. وتستمد محرك مضخة التفريغ والصمامات القدرة والتحكم من المحطة الفرعية للمحطة وغرفة التحكم، ويرسل محلل المخرج بياناته إلى نظام أتمتة المحطة فيها."
   ],
   [
    "The recovery unit lets the gantry load without releasing vapour, so in many places the gantry may not operate when it is down, or must reduce the number of bays in use. It also returns product that would otherwise be lost, improving the terminal's balance between what comes in and what goes out. By keeping vapour out of the open air around the bays, it lowers the chance of a flammable cloud reaching an ignition source, protecting drivers and operators.",
    "تتيح وحدة الاسترداد للمنصة التحميل دون إطلاق الأبخرة، لذا قد لا يسمح في أماكن كثيرة بتشغيل المنصة عندما تتعطل الوحدة، أو يجب خفض عدد الأماكن المستخدمة. كما تعيد منتجا كان سيضيع لولاها، فتحسن توازن المحطة بين ما يدخل وما يخرج. وبإبقاء الأبخرة خارج الهواء المفتوح حول الأماكن، تقلل احتمال وصول سحابة قابلة للاشتعال إلى مصدر اشتعال، فتحمي السائقين والمشغلين."
   ],
   [
    "The skid sits outdoors near the gantry, to keep the vapour line short, with space around it for carbon replacement and pump maintenance. The register classifies it Zone 1: the unit handles concentrated hydrocarbon vapour, and valve switching, vents and drains release some during normal operation. For IIA T3, the vacuum pump motor, stations and analysers must reach EPL Gb. Flameproof Ex d or Ex de motors and stations, Ex e junction boxes, Ex i instruments, and an Ex p cabinet for any analyser that cannot be made flameproof are the usual choices.",
    "تقع الوحدة في الهواء الطلق قرب المنصة لإبقاء خط البخار قصيرا، مع مساحة حولها لاستبدال الكربون وصيانة المضخة. ويصنفها السجل منطقة 1: فالوحدة تتعامل مع بخار هيدروكربوني مركز، ويطلق تبديل الصمامات وفتحات التهوية والمصارف بعضه أثناء التشغيل العادي. ولمجموعة IIA وفئة T3 يجب أن يبلغ محرك مضخة التفريغ والمحطات والمحللات مستوى الحماية Gb. والخيارات المعتادة هي محركات ومحطات مقاومة للهب Ex d أو Ex de، وعلب توصيل Ex e، وأجهزة Ex i، وخزانة Ex p لأي محلل لا يمكن جعله مقاوما للهب."
   ],
   [
    "The register typically lists 3 local control stations for the vacuum pump and absorbent pump motors, 1 multi-function control panel for the skid, 2 power junction boxes and 2 instrument junction boxes for valve switches, pressure transmitters and analysers. Six Ex luminaires light the skid, and 1 Ex socket serves maintenance. About 60 m of cable tray and some 20 Ex cable glands complete the list. Because the skid arrives as a package, much of this equipment is mounted on its frame by the builder, so it must already carry the right Zone 1 marking when it reaches site.",
    "يذكر السجل عادة 3 محطات تحكم محلية لمحركي مضخة التفريغ ومضخة السائل الماص، ولوحة تحكم واحدة متعددة الوظائف للوحدة، وعلبتي توصيل للطاقة، وعلبتي توصيل للأجهزة لمفاتيح الصمامات ومرسلات الضغط والمحللات. وتضيء 6 وحدات إنارة Ex الوحدة، ويخدم مأخذ Ex واحد الصيانة. وتكمل القائمة نحو 60 مترا من حوامل الكابلات وقرابة 20 جلبة كابل Ex. ولأن الوحدة تصل كحزمة متكاملة، يثبت صانعها كثيرا من هذه المعدات على هيكلها، لذا يجب أن تحمل علامة المنطقة 1 الصحيحة عند وصولها إلى الموقع."
   ]
  ],
  "ex": [
   "A compact Zone 1 IIA T3 skid, usually bought as a package; suppliers can reach it through the skid builder, offering Gb stations, panels, boxes and lighting.",
   "وحدة مدمجة في المنطقة 1 لمجموعة IIA وفئة T3، تشترى عادة كحزمة متكاملة، ويستطيع الموردون الوصول إليها عبر صانع الوحدة بعرض محطات ولوحات وعلب وإنارة بمستوى Gb."
  ],
  "src": [],
  "srcText": "Sources: Vapor recovery (https://en.wikipedia.org/wiki/Vapor_recovery); Academy facility register (units.json)"
 },
 {
  "id": "c-tankfarm-masts",
  "fac": "tankfarm",
  "unit": "masts",
  "track": "og",
  "t": [
   "The area floodlight masts, in depth",
   "صواري الكشافات للمنطقة، بتعمق"
  ],
  "lead": [
   "High masts and poles carrying Ex floodlights that light the tank field, roads and work areas at night, fed from Ex lighting distribution boards.",
   "صواري وأعمدة عالية تحمل كشافات Ex تضيء ميدان الخزانات والطرق ومناطق العمل ليلا، وتتغذى من لوحات توزيع إنارة Ex."
  ],
  "p": [
   [
    "A terminal works through the night: tankers load, ships berth, operators patrol and emergency teams must be able to see. Individual fittings on equipment light the work points, but the open spaces between, the tank field, the bund roads and the routes between units, need broad lighting from height. The area floodlight masts provide it. The facility register notes that terminals are spread out with many floodlight masts, so this lighting is a large and distinctive part of the electrical scope.",
    "تعمل المحطة طوال الليل: تحمل الصهاريج، وترسو السفن، ويتجول المشغلون، ويجب أن تتمكن فرق الطوارئ من الرؤية. وتضيء وحدات الإنارة المثبتة على المعدات نقاط العمل، لكن المساحات المفتوحة بينها، أي ميدان الخزانات وطرق أحواض الاحتواء والممرات بين الوحدات، تحتاج إلى إنارة واسعة من ارتفاع. وتوفرها صواري الكشافات. ويذكر سجل المنشأة أن المحطات متباعدة الأطراف وفيها صوار كثيرة للكشافات، فهذه الإنارة جزء كبير ومميز من النطاق الكهربائي."
   ],
   [
    "The register describes high masts or poles carrying Ex floodlights, fed from Ex lighting distribution boards. A high mast is a tall steel column with a ring of floodlights at the top, often on a lowering carriage so the lamps can be brought to the ground for maintenance. Shorter poles serve roads and smaller areas. At the base sit a junction box and the cable entry, and nearby an Ex distribution board divides the supply into lighting circuits, usually switched by a photocell or timer.",
    "يصف السجل صواري أو أعمدة عالية تحمل كشافات Ex، تتغذى من لوحات توزيع إنارة Ex. والصاري العالي عمود فولاذي طويل في قمته حلقة من الكشافات، وكثيرا ما يكون على حامل قابل للإنزال كي تنزل المصابيح إلى الأرض للصيانة. وتخدم الأعمدة الأقصر الطرق والمناطق الأصغر. وعند القاعدة علبة توصيل ومدخل الكابل، وبالقرب منها لوحة توزيع Ex تقسم التغذية إلى دوائر إنارة، تشغل عادة بخلية ضوئية أو مؤقت."
   ],
   [
    "Each floodlight throws a concentrated beam over a wide area from a height, so a few masts can cover what would otherwise need many low fittings inside the hazardous zones. Placing the lamps high also keeps them away from the heavier-than-air vapour that collects near the ground. At dusk the photocell closes the lighting contactor in the distribution board, energising the circuits; at dawn it opens them. Modern floodlights are often LED, which reduces power and maintenance compared with older discharge lamps.",
    "يلقي كل كشاف حزمة مركزة على مساحة واسعة من ارتفاع، فتستطيع صوار قليلة تغطية ما كان سيحتاج إلى وحدات إنارة منخفضة كثيرة داخل المناطق الخطرة. كما يبقي رفع المصابيح عاليا إياها بعيدة عن الأبخرة الأثقل من الهواء التي تتجمع قرب الأرض. وعند الغسق تغلق الخلية الضوئية مفتاح تلامس الإنارة في لوحة التوزيع فتنشط الدوائر، وعند الفجر تفتحها. وكثيرا ما تكون الكشافات الحديثة من نوع LED، مما يخفض القدرة والصيانة مقارنة بمصابيح التفريغ القديمة."
   ],
   [
    "The masts carry no product; their flow is light and power. They light the Floating-roof storage tanks and their bund roads, the approaches to the Transfer and blending pump area, the routes around the Vapour recovery unit and the road to the Truck loading gantry. Their supply comes from the LV switchboard in the Terminal substation and control room to the Ex lighting distribution boards in the field, and their switching may be monitored by the terminal automation system there.",
    "لا تحمل الصواري منتجا، فتدفقها هو الضوء والقدرة. فهي تضيء خزانات التخزين ذات الأسقف العائمة وطرق أحواض احتوائها، ومداخل منطقة مضخات النقل والخلط، والممرات حول وحدة استرداد الأبخرة، والطريق إلى منصة تحميل الشاحنات. وتأتي تغذيتها من لوحة توزيع الجهد المنخفض في المحطة الفرعية للمحطة وغرفة التحكم إلى لوحات توزيع إنارة Ex في الميدان، وقد يراقب نظام أتمتة المحطة هناك تشغيلها."
   ],
   [
    "Good area lighting lets every other unit operate safely at night. Without it, tank gauging rounds, valve operations and pig or hose work become slower and riskier, trucks move in poor visibility, and fire teams struggle to find their way. A failed mast does not stop production directly, but terminals often restrict night work until it is fixed. Because masts stand in exposed positions, their reliability depends on equipment that withstands heat, sand, wind and vibration.",
    "تتيح الإنارة الجيدة للمنطقة لكل الوحدات الأخرى العمل بأمان ليلا. فبدونها تصبح جولات قياس الخزانات وتشغيل الصمامات وأعمال الخراطيم أبطأ وأخطر، وتتحرك الشاحنات في رؤية ضعيفة، وتجد فرق الإطفاء صعوبة في شق طريقها. وتعطل صار واحد لا يوقف الإنتاج مباشرة، لكن المحطات كثيرا ما تقيد العمل الليلي حتى يصلح. ولأن الصواري تقف في مواقع مكشوفة، تعتمد موثوقيتها على معدات تتحمل الحرارة والرمال والرياح والاهتزاز."
   ],
   [
    "Masts stand outdoors at the edges of the tank field and along roads, placed so their beams overlap and so they can be reached for maintenance without entering the bunds. The register classifies their locations Zone 2: they are deliberately set back from the vents and seals where vapour is normally present, so gas would reach them only in abnormal conditions. For IIA T3, floodlights and boxes need at least EPL Gc, typically Ex ec, Ex nA or Ex d, and their surface temperature must stay within T3 even in the summer sun.",
    "تقف الصواري في الهواء الطلق عند أطراف ميدان الخزانات وعلى طول الطرق، موضوعة بحيث تتداخل حزمها ويمكن الوصول إليها للصيانة دون دخول أحواض الاحتواء. ويصنف السجل مواقعها منطقة 2: فهي مبعدة عمدا عن فتحات التهوية والحشوات حيث يوجد البخار عادة، لذا لن يصلها الغاز إلا في ظروف غير طبيعية. ولمجموعة IIA وفئة T3 تحتاج الكشافات والعلب إلى مستوى الحماية Gc على الأقل، وعادة Ex ec أو Ex nA أو Ex d، ويجب أن تبقى درجة حرارة سطحها ضمن T3 حتى في شمس الصيف."
   ],
   [
    "The register typically lists for a mast group 6 Ex floodlights or high-mast units, 1 Ex distribution board for lighting with its photocell control, and 1 power junction box at the mast base. About 20 m of cable tray and some 14 Ex cable glands complete the installation. Across a whole terminal these small groups repeat many times, so the floodlights, lighting boards and glands add up to a significant quantity.",
    "يذكر السجل عادة لكل مجموعة صوار 6 كشافات Ex أو وحدات صوار عالية، ولوحة توزيع Ex واحدة للإنارة مع التحكم بالخلية الضوئية، وعلبة توصيل واحدة للطاقة عند قاعدة الصاري. وتكمل التركيب نحو 20 مترا من حوامل الكابلات وقرابة 14 جلبة كابل Ex. وعلى مستوى المحطة كلها تتكرر هذه المجموعات الصغيرة مرات كثيرة، فتصل الكشافات ولوحات الإنارة والجلبات إلى كمية كبيرة."
   ]
  ],
  "ex": [
   "Floodlights and lighting DBs for Zone 2 IIA T3 are the core here; LED retrofit of older masts is a common brownfield opportunity.",
   "الكشافات ولوحات توزيع الإنارة للمنطقة 2 لمجموعة IIA وفئة T3 هي الجوهر هنا، وتحديث الصواري القديمة بمصابيح LED فرصة شائعة في المنشآت القائمة."
  ],
  "src": [],
  "srcText": "Sources: Academy facility register (units.json)"
 },
 {
  "id": "c-tankfarm-tsub",
  "fac": "tankfarm",
  "unit": "tsub",
  "track": "og",
  "t": [
   "The terminal substation and control room, in depth",
   "المحطة الفرعية للمحطة وغرفة التحكم، بتعمق"
  ],
  "lead": [
   "The safe-area building that powers every pump, valve and light in the terminal and houses the automation system that schedules and records each movement.",
   "المبنى في المنطقة الآمنة الذي يغذي كل مضخة وصمام ووحدة إنارة في المحطة ويضم نظام الأتمتة الذي يجدول كل حركة ويسجلها."
  ],
  "p": [
   [
    "A terminal has many small electrical loads spread over a large area: dozens of motor-operated valves, mixers, pumps and lighting circuits. The terminal substation and control room gathers their power supply and control in one safe place. The register describes an LV switchboard, MCCs for all pumps and MOVs, a UPS and the terminal automation system. That system is the terminal's commercial and operational brain, scheduling transfers, authorising each truck load and keeping the stock records the owner and customers rely on.",
    "في المحطة أحمال كهربائية صغيرة كثيرة منتشرة على مساحة واسعة: عشرات الصمامات العاملة بالمحركات والخلاطات والمضخات ودوائر الإنارة. وتجمع المحطة الفرعية للمحطة وغرفة التحكم تغذيتها والتحكم بها في مكان آمن واحد. ويصف السجل لوحة توزيع جهد منخفض، ومراكز تحكم في المحركات لكل المضخات والصمامات العاملة بالمحركات، ونظام إمداد غير منقطع، ونظام أتمتة المحطة. وهذا النظام هو العقل التجاري والتشغيلي للمحطة، يجدول عمليات النقل ويجيز تحميل كل شاحنة ويحفظ سجلات المخزون التي يعتمد عليها المالك والعملاء."
   ],
   [
    "Inside are transformers that bring the incoming supply down to low voltage, an LV switchboard or power control centre, and motor control centres whose drawers each start and protect one motor or valve actuator. Variable speed drives control the motors that need flexible rates, such as some transfer pumps. A UPS with batteries keeps the automation system, fire and gas panels and emergency lighting running if power fails. The control room holds operator workstations, the terminal automation servers and the communication links to the field.",
    "في الداخل محولات تخفض التغذية الداخلة إلى جهد منخفض، ولوحة توزيع جهد منخفض أو مركز تحكم في القدرة، ومراكز تحكم في المحركات يشغل كل درج فيها محركا واحدا أو مشغل صمام ويحميه. وتتحكم المحركات متغيرة السرعة في المحركات التي تحتاج إلى معدلات مرنة، مثل بعض مضخات النقل. ويبقي نظام إمداد غير منقطع مع بطاريات نظام الأتمتة ولوحات الحريق والغاز وإنارة الطوارئ عاملة إذا انقطعت الكهرباء. وتضم غرفة التحكم محطات عمل المشغلين وخوادم أتمتة المحطة ووصلات الاتصال مع الميدان."
   ],
   [
    "Power arrives, is transformed to low voltage and divided by the switchboard into feeders, each protected by breakers. In the MCC each drawer holds a contactor and overload relay; when an operator presses start at a field station, or the automation system issues a command, the contactor closes and the motor runs. MOV drawers drive valves open or closed and report their position. The automation system ties it all together: it lines up routes, starts pumps, reads tank levels and meters, and logs every movement for stock accounting.",
    "تصل الكهرباء وتحول إلى جهد منخفض وتقسمها لوحة التوزيع إلى مغذيات، يحمي كلا منها قواطع. وفي مركز التحكم في المحركات يضم كل درج مفتاح تلامس ومرحل حمل زائد، وعندما يضغط المشغل زر التشغيل في محطة ميدانية، أو يصدر نظام الأتمتة أمرا، يغلق المفتاح ويعمل المحرك. وتحرك أدراج الصمامات الصمامات فتحا أو إغلاقا وترسل موضعها. ويربط نظام الأتمتة ذلك كله: فهو يجهز المسارات ويشغل المضخات ويقرأ مستويات الخزانات والعدادات ويسجل كل حركة لمحاسبة المخزون."
   ],
   [
    "Feeders run out to every unit: the valve motors, mixers and cathodic protection of the Floating-roof storage tanks, the motors of the Transfer and blending pump area, the controls and lighting of the Truck loading gantry, the vacuum pump of the Vapour recovery unit and the lighting boards of the Area floodlight masts. Signals from all of them return here: tank levels, valve positions, meter readings, earth and overfill status and fire alarms, so the control room sees the whole terminal at once.",
    "تمتد المغذيات إلى كل وحدة: محركات صمامات خزانات التخزين ذات الأسقف العائمة وخلاطاتها وحمايتها الكاثودية، ومحركات منطقة مضخات النقل والخلط، وأنظمة التحكم والإنارة في منصة تحميل الشاحنات، ومضخة التفريغ في وحدة استرداد الأبخرة، ولوحات إنارة صواري الكشافات. وتعود الإشارات من كل هذه الوحدات إلى هنا: مستويات الخزانات ومواضع الصمامات وقراءات العدادات وحالة التأريض والإفراط في الملء وإنذارات الحريق، فترى غرفة التحكم المحطة كلها دفعة واحدة."
   ],
   [
    "Everything in the terminal stops without this building. A switchboard fault halts pumps and valves together, and an automation failure stops loading because trucks can no longer be authorised or metered. Stock records become uncertain, which affects customers and customs. For these reasons the UPS supports controls and safety systems through outages, critical feeders are duplicated, and protection is arranged so a fault in one circuit trips only that circuit, leaving the rest of the terminal working.",
    "يتوقف كل شيء في المحطة بدون هذا المبنى. فعطل في لوحة التوزيع يوقف المضخات والصمامات معا، وتعطل نظام الأتمتة يوقف التحميل لأنه لم يعد ممكنا إجازة الشاحنات أو قياس ما تحمله. وتصبح سجلات المخزون غير مؤكدة، مما يؤثر في العملاء والجمارك. ولهذه الأسباب يدعم نظام الإمداد غير المنقطع أنظمة التحكم والسلامة أثناء الانقطاعات، وتضاعف المغذيات الحرجة، وترتب الحماية بحيث يفصل العطل في دائرة واحدة تلك الدائرة فقط، فتبقى بقية المحطة عاملة."
   ],
   [
    "The building stands indoors in a safe, non-hazardous area, outside the classified zones around tanks, pumps and the gantry, normally upwind and often pressurised with filtered, cooled air. The register classifies it safe, so the switchboards, MCCs and servers inside need no Ex protection. The Ex boundary begins at its walls: every cable leaving it enters Zone 1 or Zone 2, and intrinsically safe circuits for tank gauging and instruments start here at isolators in the control cabinets, which limit the energy sent into the field.",
    "يقف المبنى في الداخل في منطقة آمنة غير خطرة، خارج المناطق المصنفة حول الخزانات والمضخات والمنصة، وعادة في اتجاه الريح القادمة، وكثيرا ما يضغط بهواء مرشح ومبرد. ويصنفه السجل آمنا، لذا لا تحتاج لوحات التوزيع ومراكز التحكم في المحركات والخوادم في الداخل إلى حماية Ex. ويبدأ حد معدات Ex عند جدرانه: فكل كابل يغادره يدخل منطقة 1 أو منطقة 2، وتبدأ الدوائر الآمنة جوهريا لقياس الخزانات والأجهزة هنا عند العوازل في خزائن التحكم، التي تحد الطاقة المرسلة إلى الميدان."
   ],
   [
    "The register typically lists 3 motor control centres, 1 LV switchboard, 2 variable speed drives, 1 UPS and battery system and 2 transformers. Thirty luminaires and 8 emergency escape lights light the switchroom, control room and corridors, 8 socket outlets serve maintenance, and about 400 m of cable tray carry the many outgoing cables. The register uses the same item names for these lights and sockets as for field equipment; in a safe area, standard industrial versions normally suffice unless the owner specifies otherwise.",
    "يذكر السجل عادة 3 مراكز تحكم في المحركات، ولوحة توزيع جهد منخفض واحدة، ومحركين متغيري السرعة، ونظام إمداد غير منقطع واحدا مع بطاريات، ومحولين. وتضيء 30 وحدة إنارة و8 وحدات إنارة طوارئ للهروب غرفة المفاتيح وغرفة التحكم والممرات، وتخدم 8 مآخذ كهرباء الصيانة، وتحمل نحو 400 متر من حوامل الكابلات الكابلات الخارجة الكثيرة. ويستخدم السجل أسماء البنود نفسها لهذه الإنارة والمآخذ كما للمعدات الميدانية، وفي المنطقة الآمنة تكفي عادة النسخ الصناعية القياسية ما لم يحدد المالك غير ذلك."
   ]
  ],
  "ex": [
   "Not an Ex area, but every LCS, MOV and lighting DB in the terminal is fed from here; understanding the MCC and automation side helps a supplier propose field equipment that fits.",
   "ليست منطقة Ex، لكن كل محطة تحكم محلية وصمام يعمل بمحرك ولوحة توزيع إنارة في المحطة تتغذى من هنا، وفهم جانب مراكز التحكم في المحركات والأتمتة يساعد المورد على اقتراح معدات ميدانية مناسبة."
  ],
  "src": [],
  "srcText": "Sources: Academy facility register (units.json)"
 },
 {
  "id": "c-jetty-arms",
  "fac": "jetty",
  "unit": "arms",
  "track": "og",
  "t": [
   "The marine loading arms and HPU, in depth",
   "أذرع التحميل البحرية ووحدة القدرة الهيدروليكية، بتعمق"
  ],
  "lead": [
   "Hydraulically moved steel arms join the shore pipework to the tanker's manifold, follow the ship as it moves and release safely in an emergency.",
   "أذرع فولاذية تُحرَّك هيدروليكياً تربط أنابيب الشاطئ بمشعب الناقلة، وتتبع حركة السفينة، وتنفصل بأمان في حالات الطوارئ."
  ],
  "p": [
   [
    "Marine loading arms are the point where the terminal's product finally leaves land and enters a ship. Each arm is a set of articulated steel pipes that joins the jetty manifold to the tanker's manifold, so crude, refined products or LPG can be transferred without loose hoses lying on the deck. A hydraulic power unit, the HPU, supplies the oil pressure that swings the arms into place and holds them there. Without this unit the terminal could store product but never sell it by sea, and selling by sea is the reason the whole jetty exists. A typical terminal of this kind has four arm sets.",
    "أذرع التحميل البحرية هي النقطة التي يغادر عندها منتج المحطة اليابسة أخيراً ليدخل السفينة. كل ذراع مجموعة من الأنابيب الفولاذية المفصلية تربط مشعب الرصيف بمشعب الناقلة، فيُنقل الخام أو المنتجات المكررة أو غاز البترول المسال دون خراطيم سائبة على السطح. وتوفّر وحدة القدرة الهيدروليكية (HPU) ضغط الزيت الذي يحرّك الأذرع إلى موضعها ويثبّتها فيه. ومن دون هذه الوحدة تستطيع المحطة تخزين المنتج لكنها لا تستطيع بيعه بحراً، والبيع بحراً هو سبب وجود الرصيف كله. وتضم المحطة النموذجية من هذا النوع أربع مجموعات أذرع."
   ],
   [
    "An arm set is built from a vertical riser fixed to the jetty deck, an inboard arm and an outboard arm, and a coupling at the tip that clamps onto the ship's flange. Swivel joints at the elbows let the pipe turn in several directions while staying leak-tight. Near the tip sits an emergency release coupling (ERC): two valves with a quick-release collar between them. The HPU is a skid carrying electric motor-driven hydraulic pumps, an oil reservoir, filters and accumulators. A control console with push buttons, often backed by a radio remote, lets one operator move each arm.",
    "تتكوّن مجموعة الذراع من قائم رأسي مثبت على سطح الرصيف، وذراع داخلية وذراع خارجية، ووصلة عند الطرف تُشدّ على شفة السفينة. وتسمح المفاصل الدوّارة عند المرافق للأنبوب بالدوران في عدة اتجاهات مع بقائه محكماً ضد التسرب. وقرب الطرف توجد وصلة الفصل الطارئ (ERC): صمّامان بينهما طوق فصل سريع. أما وحدة القدرة الهيدروليكية فهي زلّاجة تحمل مضخات هيدروليكية تديرها محركات كهربائية، وخزان زيت، ومرشحات، ومراكم ضغط. وتتيح لوحة تحكم بأزرار ضغط، تدعمها غالباً وحدة تحكم لاسلكية، لمشغّل واحد تحريك كل ذراع."
   ],
   [
    "Before loading, the operator drives the arm from its parked position out over the ship: hydraulic cylinders slew it and raise or lower the outboard section until the coupling meets the ship's flange and is clamped. The hydraulics are then set to free-wheel, so the arm simply follows the ship as it rises with the tide or settles while it fills. Position sensors check that the tip stays inside its safe working envelope. Shore or ship pumps, not the arm, drive the product through it. If the ship drifts too far, the ERC first closes both its valves and only then separates, so very little product escapes.",
    "قبل التحميل يحرّك المشغّل الذراع من وضع الركون إلى فوق السفينة: تدير الأسطوانات الهيدروليكية الذراع وترفع الجزء الخارجي أو تخفضه حتى تلتقي الوصلة بشفة السفينة وتُشدّ عليها. بعد ذلك توضع الهيدروليكا في وضع الحركة الحرة، فتتبع الذراع السفينة وهي ترتفع مع المد أو تنخفض أثناء امتلائها. وتتحقق حساسات الموضع من بقاء الطرف داخل نطاق العمل الآمن. والمضخات على الشاطئ أو على السفينة، لا الذراع، هي التي تدفع المنتج عبرها. وإذا انجرفت السفينة أكثر من اللازم تغلق وصلة الفصل الطارئ صمّاميها أولاً ثم تنفصل، فلا يتسرب إلا قدر ضئيل جداً من المنتج."
   ],
   [
    "Product reaches the arms through the shore pipeline and the jetty manifold and leaves through the coupling into the tanker; where a vapour return line is fitted, displaced vapour travels the other way to be recovered ashore. Electrical power for the HPU motors comes from the Jetty control room and substation, which also receives the arm position and alarm signals. Water and foam cover over the arm area comes from the Fire monitor towers and foam. The Quick-release mooring hooks hold the tanker the arms are connected to, and the Jetty lighting, sockets and walkway lets crews reach the arms safely at night.",
    "يصل المنتج إلى الأذرع عبر خط الأنابيب القادم من الشاطئ ومشعب الرصيف، ويغادر عبر الوصلة إلى الناقلة؛ وحيث يوجد خط لإعادة الأبخرة تعود الأبخرة المزاحة في الاتجاه المعاكس لاستعادتها على الشاطئ. وتأتي الكهرباء لمحركات وحدة القدرة الهيدروليكية من غرفة تحكم الرصيف والمحطة الفرعية، التي تستقبل أيضاً إشارات موضع الأذرع وإنذاراتها. وتأتي تغطية الماء والرغوة فوق منطقة الأذرع من أبراج مدافع الإطفاء والرغوة. وتثبّت خطافات الإرساء سريعة الفك الناقلةَ الموصولة بالأذرع، وتتيح إنارة الرصيف ومقابسه وممشاه وصول الطواقم إلى الأذرع بأمان ليلاً."
   ],
   [
    "The arms are the reason the other jetty units exist. The mooring hooks keep the tanker still enough for the arms to stay connected, the fire monitors guard the place where product is most exposed, and the control room is there mainly to run the transfer. If the arms or their HPU stop, loading stops and the ship waits alongside, delaying the export cargo and blocking the berth for the next tanker. A ship-shore emergency shutdown link ties the arms to the ship's own valves, so a trip on either side halts pumping on both sides together.",
    "الأذرع هي سبب وجود وحدات الرصيف الأخرى. فخطافات الإرساء تبقي الناقلة ثابتة بما يكفي لبقاء الأذرع موصولة، ومدافع الإطفاء تحرس المكان الذي يكون فيه المنتج أكثر انكشافاً، وغرفة التحكم موجودة أساساً لإدارة عملية النقل. وإذا توقفت الأذرع أو وحدتها الهيدروليكية توقف التحميل وانتظرت السفينة بجوار الرصيف، فتتأخر شحنة التصدير ويُحجز المرسى عن الناقلة التالية. ويربط خط الإيقاف الطارئ بين السفينة والشاطئ الأذرعَ بصمّامات السفينة نفسها، فيوقف أي تعثر في أحد الجانبين الضخ في الجانبين معاً."
   ],
   [
    "The arms stand outdoors on the loading platform at the head of the trestle, right at the berth line so they can reach the ship's manifold. Around the coupling, flanges and swivels, product vapour is expected during normal connection and disconnection, so the area is Zone 1, gas group IIA, temperature class T3: no exposed surface may exceed 200 °C. Equipment there must be Ex d (a strong box that contains any internal ignition), Ex e (no sparking parts and extra safety margins), Ex i (energy too low to ignite gas) or Ex p (kept full of clean air). Salt spray adds 316L stainless steel or GRP and IP66/67.",
    "تقف الأذرع في الهواء الطلق على منصة التحميل عند رأس الجسر، على خط المرسى مباشرة لتصل إلى مشعب السفينة. وحول الوصلة والشفاه والمفاصل الدوّارة يُتوقع وجود أبخرة المنتج أثناء الوصل والفصل العاديين، لذا تُصنَّف المنطقة Zone 1، مجموعة الغاز IIA، فئة الحرارة T3: لا يجوز أن يتجاوز أي سطح مكشوف 200 °C. ويجب أن تكون المعدات هناك Ex d (صندوق متين يحتوي أي اشتعال داخلي)، أو Ex e (بلا أجزاء تولّد شرراً وبهوامش أمان إضافية)، أو Ex i (طاقة أقل من أن تشعل الغاز)، أو Ex p (مملوءة بهواء نظيف). ويضيف رذاذ الملح شرط الفولاذ المقاوم للصدأ 316L أو GRP ودرجة حماية IP66/67."
   ],
   [
    "The register typically gives this unit 2 local control stations (LCS), one beside each HPU pump motor so it can be started, stopped and locked off on the spot, and 2 emergency stop stations on the platform and at the gangway approach. The 2 multi-function control panels are the arm consoles. 2 power junction boxes split the motor and heater feeds, while 2 instrument junction boxes gather arm position and alarm signals. 8 Ex luminaires and 2 floodlights light the arms and the berth face. About 80 m of cable tray and 30 Ex cable glands carry the cables and seal them into each enclosure.",
    "يخصص السجل لهذه الوحدة عادةً محطتي تحكم محلي (LCS)، واحدة بجانب كل محرك مضخة في الوحدة الهيدروليكية لتشغيله وإيقافه وقفله في مكانه، ومحطتي إيقاف طارئ على المنصة وعند مدخل سلم السفينة. ولوحتا التحكم متعددتا الوظائف هما لوحتا تشغيل الأذرع. وتوزّع علبتا توصيل كهربائي تغذية المحركات والسخانات، بينما تجمع علبتا توصيل للأجهزة إشارات موضع الأذرع وإنذاراتها. وتضيء 8 وحدات إنارة Ex وكشافان الأذرعَ وواجهة المرسى. ويحمل نحو 80 m من حوامل الكابلات و30 جلبة كابلات Ex الكابلاتِ ويحكمان دخولها إلى كل غلاف."
   ]
  ],
  "ex": [
   "Every item at the arms sits in Zone 1 and salt spray, so a supplier needs Ex d or Ex de stations, consoles and luminaires in 316L or GRP with IP66/67 and matching glands, repeated for each of the typical four berth arm sets.",
   "كل بند عند الأذرع يقع في Zone 1 وفي رذاذ الملح، لذا يحتاج المورّد إلى محطات ولوحات تحكم ووحدات إنارة Ex d أو Ex de من 316L أو GRP بدرجة IP66/67 مع جلبات مطابقة، تتكرر لكل مجموعة من مجموعات الأذرع الأربع النموذجية."
  ],
  "src": [],
  "srcText": "Sources: Marine loading arm (https://en.wikipedia.org/wiki/Marine_loading_arm); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-jetty-firemon",
  "fac": "jetty",
  "unit": "firemon",
  "track": "og",
  "t": [
   "The fire monitor towers and foam, in depth",
   "أبراج مدافع الإطفاء والرغوة، بتعمق"
  ],
  "lead": [
   "Remote-controlled water and foam monitors on towers stand ready to cover the berth, the arms and the tanker's manifold if product catches fire.",
   "مدافع ماء ورغوة على أبراج تُدار عن بُعد تبقى جاهزة لتغطية المرسى والأذرع ومشعب الناقلة إذا اشتعل المنتج."
  ],
  "p": [
   [
    "A fire at a berth is among the worst events a terminal can face: burning product spreads on the water, the tanker is large and close, and the jetty is far from shore fire stations. The fire monitor towers exist so that the berth can defend itself. Each tower lifts a large nozzle, the monitor, high enough to throw water or foam over the loading arms, the deck and the ship's manifold area. Because the operator aims them from a safe distance, nobody has to stand near the fire. A typical jetty of this kind has two such towers covering its loading platform.",
    "يُعد الحريق عند المرسى من أسوأ ما قد تواجهه المحطة: فالمنتج المشتعل ينتشر على الماء، والناقلة كبيرة وقريبة، والرصيف بعيد عن محطات الإطفاء على الشاطئ. وتوجد أبراج مدافع الإطفاء كي يدافع المرسى عن نفسه. يرفع كل برج فوهة كبيرة، هي المدفع، إلى ارتفاع يكفي لقذف الماء أو الرغوة فوق أذرع التحميل والسطح ومنطقة مشعب السفينة. ولأن المشغّل يوجّهها من مسافة آمنة لا يضطر أحد إلى الوقوف قرب النار. ويضم الرصيف النموذجي من هذا النوع برجين يغطيان منصة التحميل."
   ],
   [
    "Each installation consists of a steel tower with an access ladder and platform, a monitor head at the top that can turn sideways and tilt up and down, and a nozzle that can switch between a straight jet and a wider spray. Motorised valves open the water supply, and a proportioner mixes foam concentrate from a tank into the water stream. Small electric motors drive the turning and tilting of the head. A local control panel at the tower base, and a remote panel in the control room, carry the joysticks, valve buttons and status lamps.",
    "تتكوّن كل منشأة من برج فولاذي بسلّم ومنصة للوصول، ورأس مدفع في الأعلى يدور أفقياً ويميل لأعلى ولأسفل، وفوهة يمكن تحويلها بين نفث مستقيم ورذاذ أعرض. وتفتح صمّامات تعمل بمحركات إمداد الماء، ويخلط جهاز تناسب مركّز الرغوة من خزان مع تيار الماء. وتدير محركات كهربائية صغيرة دوران الرأس وميله. وتحمل لوحة تحكم محلية عند قاعدة البرج، ولوحة أخرى عن بُعد في غرفة التحكم، عصا التوجيه وأزرار الصمّامات ومصابيح الحالة."
   ],
   [
    "When fire is detected or an operator raises the alarm, the motorised valve opens and pressurised water from the fire main rushes up the tower. The operator aims the stream with a joystick while watching the berth, either directly or by camera. For a burning liquid, foam concentrate is added: the resulting foam floats on the fuel and forms a blanket that keeps oxygen away and also cools the surface. Low-expansion foams, which swell less than twenty times in volume, travel well over distance and are suited to throwing from a monitor. Water alone is used to cool steelwork and the ship's hull.",
    "عند اكتشاف الحريق أو إطلاق المشغّل الإنذار يفتح الصمّام الآلي ويندفع الماء المضغوط من شبكة الإطفاء صاعداً في البرج. ويوجّه المشغّل التيار بعصا التوجيه وهو يراقب المرسى مباشرة أو عبر الكاميرا. ولحريق السوائل يُضاف مركّز الرغوة: تطفو الرغوة الناتجة على الوقود وتكوّن غطاءً يحجب الأكسجين ويبرّد السطح أيضاً. والرغوات منخفضة التمدد، التي يزداد حجمها أقل من عشرين مرة، تقطع مسافات جيدة وتناسب القذف من المدفع. ويُستخدم الماء وحده لتبريد الهياكل الفولاذية وبدن السفينة."
   ],
   [
    "Fire water enters from the shore fire water system along the trestle, and foam concentrate comes from a storage tank beside the tower. What leaves is the water or foam stream aimed at the Marine loading arms and HPU and the tanker beside it. Electrical power for the monitor motors and valves is fed from the Jetty control room and substation, and the remote panel there sends the operator's commands back to the tower. Detection signals and alarms flow to the same room. The Jetty lighting, sockets and walkway lights the tower ladders and platforms for inspection.",
    "يدخل ماء الإطفاء من شبكة ماء الإطفاء على الشاطئ على طول الجسر، ويأتي مركّز الرغوة من خزان تخزين بجانب البرج. وما يخرج هو تيار الماء أو الرغوة الموجَّه نحو أذرع التحميل البحرية ووحدة القدرة الهيدروليكية والناقلة بجانبها. وتُغذّى محركات المدفع وصمّاماته بالكهرباء من غرفة تحكم الرصيف والمحطة الفرعية، وترسل اللوحة البعيدة هناك أوامر المشغّل إلى البرج. وتنتقل إشارات الكشف والإنذارات إلى الغرفة نفسها. وتضيء إنارة الرصيف ومقابسه وممشاه سلالم البرج ومنصاته للفحص."
   ],
   [
    "The monitors do not move product, yet loading is normally not allowed without them, because they are the berth's main defence. They protect the loading arms where product is exposed, cool the mooring dolphins carrying the Quick-release mooring hooks, and give crews time to disconnect and leave. If a monitor is out of service, the terminal may have to restrict or suspend loading until fire cover is restored, so a fault here can stop exports as surely as a broken arm. Their motors and valves must therefore be ready to run at any moment, even after years of standing idle.",
    "لا تنقل المدافع المنتج، ومع ذلك لا يُسمح بالتحميل عادةً من دونها لأنها خط الدفاع الرئيسي للمرسى. فهي تحمي أذرع التحميل حيث يكون المنتج مكشوفاً، وتبرّد دعامات الإرساء التي تحمل خطافات الإرساء سريعة الفك، وتمنح الطواقم وقتاً للفصل والمغادرة. وإذا خرج مدفع عن الخدمة قد تضطر المحطة إلى تقييد التحميل أو تعليقه حتى تعود تغطية الإطفاء، فيمكن لعطل هنا أن يوقف التصدير تماماً كما يفعل عطل في ذراع. لذا يجب أن تكون محركاتها وصمّاماتها جاهزة للعمل في أي لحظة، حتى بعد سنوات من السكون."
   ],
   [
    "The towers stand outdoors on the loading platform or on separate dolphins, placed so their reach overlaps across the arms and manifold area while staying a little away from the leak points. Gas is expected there only after an abnormal release, and then briefly, so the location is Zone 2, gas group IIA, T3. In Zone 2 the lighter Ex nA or Ex ec technique, non-sparking equipment built to industrial quality with added care, is allowed, alongside Ex d and Ex e. The elevated position catches the full force of wind and salt spray, which calls for 316L or GRP enclosures and UV-stable materials.",
    "تقف الأبراج في الهواء الطلق على منصة التحميل أو على دعامات منفصلة، موضوعة بحيث يتداخل مداها فوق الأذرع ومنطقة المشعب مع بقائها بعيدة قليلاً عن نقاط التسرب. ولا يُتوقع الغاز هناك إلا بعد انطلاق غير طبيعي ولفترة قصيرة، لذا يُصنَّف الموقع Zone 2، مجموعة الغاز IIA، T3. وفي Zone 2 يُسمح بالتقنية الأخف Ex nA أو Ex ec، وهي معدات لا تولّد شرراً مصنوعة بجودة صناعية مع عناية إضافية، إلى جانب Ex d وEx e. ويتلقى الموقع المرتفع قوة الرياح ورذاذ الملح كاملة، مما يتطلب أغلفة من 316L أو GRP ومواد مقاومة للأشعة فوق البنفسجية."
   ],
   [
    "The register typically lists 2 multi-function control stations, one local panel at the foot of each tower carrying the joystick, valve buttons and lamps; inside, the switching parts are often Ex d blocks housed in an Ex e box. 2 power junction boxes distribute supply to the slew and tilt motors and the valve actuators, which the register counts as 2 Ex motors. 4 Ex luminaires light the tower ladders and platforms. About 60 m of cable tray runs from the trestle up each structure, and 16 Ex cable glands terminate the cables at the panels, boxes and motors.",
    "يذكر السجل عادةً محطتي تحكم متعددتي الوظائف، لوحة محلية عند قاعدة كل برج تحمل عصا التوجيه وأزرار الصمّامات والمصابيح؛ وفي داخلها تكون أجزاء التبديل غالباً كتلاً من نوع Ex d داخل صندوق Ex e. وتوزّع علبتا توصيل كهربائي التغذية على محركات الدوران والميل ومشغلات الصمّامات، التي يعدّها السجل محركين Ex. وتضيء 4 وحدات إنارة Ex سلالم البرج ومنصاته. ويمتد نحو 60 m من حوامل الكابلات من الجسر صعوداً على كل هيكل، وتنهي 16 جلبة كابلات Ex الكابلاتِ عند اللوحات والعلب والمحركات."
   ]
  ],
  "ex": [
   "Monitor panels must work after long idle periods in salt and wind, so a supplier should offer Ex de control stations, junction boxes and luminaires with high IP ratings, marine-grade materials and strong UV resistance.",
   "يجب أن تعمل لوحات المدافع بعد فترات سكون طويلة في الملح والرياح، لذا ينبغي للمورّد أن يقدّم محطات تحكم وعلب توصيل ووحدات إنارة Ex de بدرجات حماية عالية ومواد بحرية ومقاومة قوية للأشعة فوق البنفسجية."
  ],
  "src": [],
  "srcText": "Sources: Firefighting foam (https://en.wikipedia.org/wiki/Firefighting_foam); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-jetty-hooks",
  "fac": "jetty",
  "unit": "hooks",
  "track": "og",
  "t": [
   "The quick-release mooring hooks, in depth",
   "خطافات الإرساء سريعة الفك، بتعمق"
  ],
  "lead": [
   "Hooks on the mooring dolphins hold the tanker's lines, measure their tension and let them go at the press of a button.",
   "خطافات على دعامات الإرساء تمسك حبال الناقلة وتقيس شدّها وتطلقها بضغطة زر."
  ],
  "p": [
   [
    "A tanker at the berth must stay almost still while the loading arms are connected, even though wind, waves and passing ships push it about. The quick-release mooring hooks are the fixed points on the jetty that hold the ship's mooring lines. They are fitted with load cells so the crew can see how hard each line is pulling, and with a release mechanism so a line can be let go instantly without anyone standing next to a loaded rope. The oil industry's marine forum recommends this type of hook for oil and gas terminals. A typical jetty of this kind has six hook stations.",
    "يجب أن تبقى الناقلة شبه ثابتة عند المرسى ما دامت أذرع التحميل موصولة، رغم أن الرياح والأمواج والسفن المارة تدفعها. وخطافات الإرساء سريعة الفك هي النقاط الثابتة على الرصيف التي تمسك حبال إرساء السفينة. وهي مزودة بخلايا حمل ليرى الطاقم مقدار شد كل حبل، وبآلية إطلاق تتيح فك الحبل فوراً دون أن يقف أحد بجانب حبل مشدود. ويوصي المنتدى البحري لشركات النفط بهذا النوع من الخطافات لمحطات النفط والغاز. ويضم الرصيف النموذجي من هذا النوع ست محطات خطافات."
   ],
   [
    "Each station sits on a mooring dolphin, a strong pile structure separate from the loading platform. It carries two or more hooks on a swivelling base, so each hook can line up with the direction of its rope. A load pin or load cell in the hook measures line tension. The release can be triggered by a lever at the hook or remotely through a solenoid or small actuator. Many stations also carry a capstan, a powered drum that helps haul the heavy rope ashore. A small control box and a junction box gather the signals and power at the dolphin.",
    "تقع كل محطة على دعامة إرساء، وهي هيكل أوتاد متين منفصل عن منصة التحميل. وتحمل خطافين أو أكثر على قاعدة دوّارة، ليصطف كل خطاف مع اتجاه حبله. ويقيس مسمار حمل أو خلية حمل في الخطاف شد الحبل. ويمكن تفعيل الإطلاق برافعة عند الخطاف أو عن بُعد عبر ملف كهرومغناطيسي أو مشغّل صغير. وتحمل محطات كثيرة أيضاً رحوية، وهي أسطوانة تعمل بمحرك تساعد على سحب الحبل الثقيل إلى الرصيف. وتجمع علبة تحكم صغيرة وعلبة توصيل الإشارات والتغذية عند الدعامة."
   ],
   [
    "When the tanker arrives, its crew passes the eye of each mooring line to the jetty team, who drop it over a hook, often after hauling it in with the capstan. The ship then tensions its lines with its own winches. From that moment the load cells report each line's pull to a display in the control room, which raises an alarm if a line becomes slack or overloaded, so the crew can adjust before the ship moves off position. To release, a button in the control room or at the hook trips the latch: the hook tips and the rope falls free in a second.",
    "عند وصول الناقلة يمرر طاقمها عروة كل حبل إرساء إلى فريق الرصيف، الذي يلقيها فوق خطاف، غالباً بعد سحبها بالرحوية. ثم تشد السفينة حبالها برافعاتها. ومن تلك اللحظة تنقل خلايا الحمل شد كل حبل إلى شاشة في غرفة التحكم، التي تطلق إنذاراً إذا ارتخى حبل أو زاد حمله، فيعدّل الطاقم قبل أن تبتعد السفينة عن موضعها. وللإطلاق يفك زر في غرفة التحكم أو عند الخطاف المزلاج: فيميل الخطاف ويسقط الحبل حراً في ثانية."
   ],
   [
    "Nothing is processed here; what flows is force and information. The ship's mooring loads enter the dolphin through the ropes and are carried into the structure. Tension signals leave the station for the Jetty control room and substation, while power for the release solenoids and capstan motors returns from the same room. Release commands follow the same path. The tension data matter to the Marine loading arms and HPU, because a ship moving off position threatens the arm envelope, and the Jetty lighting, sockets and walkway lights each dolphin so lines can be handled at night.",
    "لا تجري هنا أي معالجة؛ ما يتدفق هو القوة والمعلومات. تدخل أحمال إرساء السفينة إلى الدعامة عبر الحبال وتنتقل إلى الهيكل. وتغادر إشارات الشد المحطة إلى غرفة تحكم الرصيف والمحطة الفرعية، بينما تعود من الغرفة نفسها تغذية ملفات الإطلاق ومحركات الرحوية. وتسلك أوامر الإطلاق المسار ذاته. وتهم بيانات الشد أذرع التحميل البحرية ووحدة القدرة الهيدروليكية، لأن ابتعاد السفينة عن موضعها يهدد نطاق عمل الأذرع، وتضيء إنارة الرصيف ومقابسه وممشاه كل دعامة ليُتعامل مع الحبال ليلاً."
   ],
   [
    "Safe loading rests on good mooring. If lines part or slacken, the tanker can surge along the berth, overstretch the loading arms and force an emergency release, so the hooks protect the arms as much as the ship. Quick release also matters during a fire: the Fire monitor towers and foam buy time, and the hooks let the ship be freed quickly to move away. If the monitoring fails, loading can usually continue only with crews checking lines by hand, and if the release fails, a dangerous manual job remains on a loaded rope. Fewer people on exposed decks is a further benefit.",
    "يقوم التحميل الآمن على إرساء جيد. فإذا انقطعت الحبال أو ارتخت قد تندفع الناقلة على طول المرسى وتشد أذرع التحميل فوق طاقتها وتفرض فصلاً طارئاً، فتحمي الخطافات الأذرعَ بقدر ما تحمي السفينة. ويهم الفك السريع أيضاً أثناء الحريق: فأبراج مدافع الإطفاء والرغوة تكسب الوقت، والخطافات تتيح تحرير السفينة بسرعة لتبتعد. وإذا تعطلت المراقبة لا يستمر التحميل عادةً إلا بتفقد الطواقم للحبال يدوياً، وإذا تعطل الإطلاق يبقى عمل يدوي خطر على حبل مشدود. ومن الفوائد الإضافية تقليل عدد الأشخاص على الأسطح المكشوفة."
   ],
   [
    "Mooring dolphins stand outdoors in the water, away from the loading platform and set at the bow and stern positions the ship's lines need. They are separated from the arm and manifold leak points, so flammable gas is expected there only abnormally and briefly: Zone 2, gas group IIA, T3. That permits Ex nA or Ex ec equipment, as well as Ex d, Ex e and intrinsically safe Ex i circuits for the load signals. Reaching a dolphin often means a narrow catwalk, so equipment should need little maintenance. Salt spray and strong sun require 316L or GRP enclosures and UV-stable cable.",
    "تقف دعامات الإرساء في الهواء الطلق داخل الماء، بعيداً عن منصة التحميل وفي مواقع المقدمة والمؤخرة التي تحتاجها حبال السفينة. وهي مفصولة عن نقاط تسرب الأذرع والمشعب، لذا لا يُتوقع الغاز القابل للاشتعال هناك إلا على نحو غير طبيعي ولفترة قصيرة: Zone 2، مجموعة الغاز IIA، T3. وهذا يسمح بمعدات Ex nA أو Ex ec، إلى جانب Ex d وEx e ودوائر Ex i ذاتية الأمان لإشارات الحمل. وكثيراً ما يكون الوصول إلى الدعامة عبر ممر ضيق، لذا يجب أن تحتاج المعدات إلى صيانة قليلة. ويتطلب رذاذ الملح والشمس القوية أغلفة من 316L أو GRP وكابلات مقاومة للأشعة فوق البنفسجية."
   ],
   [
    "The register typically gives each hook station 1 multi-function control panel at the dolphin for local release and capstan control, 1 power junction box feeding the release solenoids and capstan, and 1 instrument junction box that collects the load cell signals before they travel to the control room. Those low-energy signals are a natural fit for intrinsically safe loops, with the barrier or isolator kept in the safe area. 2 Ex luminaires light the hooks for night work. About 30 m of cable tray along the catwalk and 8 Ex cable glands complete the station.",
    "يخصص السجل عادةً لكل محطة خطافات لوحة تحكم متعددة الوظائف عند الدعامة للإطلاق المحلي والتحكم في الرحوية، وعلبة توصيل كهربائي تغذي ملفات الإطلاق والرحوية، وعلبة توصيل للأجهزة تجمع إشارات خلايا الحمل قبل انتقالها إلى غرفة التحكم. وتناسب هذه الإشارات منخفضة الطاقة دوائر الأمان الذاتي، مع إبقاء الحاجز أو العازل في المنطقة الآمنة. وتضيء وحدتا إنارة Ex الخطافاتِ للعمل الليلي. ويكمل المحطةَ نحو 30 m من حوامل الكابلات على طول الممر و8 جلبات كابلات Ex."
   ]
  ],
  "ex": [
   "Six dolphins per berth each need a small Ex panel, power and instrument boxes and lights, so a supplier can offer a repeatable dolphin kit in 316L or GRP, with IS-compatible instrument boxes.",
   "تحتاج كل دعامة من الدعامات الست في المرسى إلى لوحة Ex صغيرة وعلب توصيل للتغذية والأجهزة ووحدات إنارة، لذا يستطيع المورّد تقديم مجموعة متكررة لكل دعامة من 316L أو GRP مع علب أجهزة متوافقة مع الأمان الذاتي."
  ],
  "src": [],
  "srcText": "Sources: Mooring (watercraft) (https://en.wikipedia.org/wiki/Mooring_(watercraft)); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-jetty-jlight",
  "fac": "jetty",
  "unit": "jlight",
  "track": "og",
  "t": [
   "The jetty lighting, sockets and walkway, in depth",
   "إنارة الرصيف ومقابسه وممشاه، بتعمق"
  ],
  "lead": [
   "Hundreds of metres of lit trestle and berth, with Ex distribution boards and sockets, let people and vehicles reach the ships safely day and night.",
   "مئات الأمتار من الجسر والمرسى المضاءين، مع لوحات توزيع ومقابس Ex، تتيح للأشخاص والمركبات الوصول إلى السفن بأمان ليلاً ونهاراً."
  ],
  "p": [
   [
    "A jetty works around the clock, and much of a tanker's loading happens at night. The lighting, sockets and walkway unit makes the long trestle from shore to berth, and the berth itself, safe to walk, drive and work on in the dark. It also provides the escape lighting that guides people off the jetty in an emergency, the loudspeakers that carry alarms, and power points for maintenance tools. Unlike the other jetty units it has no single machine at its heart; it is a distributed system spread along the whole structure, which is why its cable and fitting counts are the largest on the facility.",
    "يعمل الرصيف على مدار الساعة، ويجري جزء كبير من تحميل الناقلات ليلاً. وتجعل وحدة الإنارة والمقابس والممشى الجسر الطويل من الشاطئ إلى المرسى، والمرسى نفسه، آمنين للمشي والقيادة والعمل في الظلام. وتوفّر أيضاً إنارة الهروب التي ترشد الناس إلى خارج الرصيف في الطوارئ، ومكبرات الصوت التي تنقل الإنذارات، ونقاط تغذية لأدوات الصيانة. وخلافاً لوحدات الرصيف الأخرى ليس في قلبها آلة واحدة؛ إنها منظومة موزعة على امتداد الهيكل كله، ولهذا كانت أعداد كابلاتها ووحداتها الأكبر في المنشأة."
   ],
   [
    "The unit is made of rows of luminaires on poles or handrail brackets along the trestle walkway, floodlights on masts at the jetty head aimed at the berth and the ship's side, and emergency luminaires with built-in batteries at stairs, junctions and exits. Ex distribution boards, small enclosures holding circuit breakers and earth-leakage protection, are placed along the route to feed groups of lights and sockets. Socket outlets for welding sets, pumps and tools stand at intervals, and public address loudspeakers are mounted on poles. All of it is linked by long runs of cable tray beside the pipelines.",
    "تتكوّن الوحدة من صفوف من وحدات الإنارة على أعمدة أو حوامل مثبتة على درابزين ممشى الجسر، وكشافات على صوارٍ عند رأس الرصيف موجهة نحو المرسى وجانب السفينة، ووحدات إنارة طوارئ ببطاريات مدمجة عند السلالم والتقاطعات والمخارج. وتوضع على طول المسار لوحات توزيع Ex، وهي أغلفة صغيرة تضم قواطع الدوائر وحماية التسرب الأرضي، لتغذية مجموعات من الإنارة والمقابس. وتقف مقابس لآلات اللحام والمضخات والأدوات على فترات، وتُثبت مكبرات صوت للنداء العام على الأعمدة. ويربط ذلك كله امتداداتٌ طويلة من حوامل الكابلات بجانب خطوط الأنابيب."
   ],
   [
    "Power leaves the substation on a few large feeders and reaches each Ex distribution board along the trestle. Inside the board, each outgoing circuit has its own breaker and earth-leakage protection, so a fault on one lighting row trips only that row. Photocells or the control system switch lights on at dusk and off at dawn. Emergency fittings charge their batteries continuously and light automatically if normal supply is lost, giving escape light for a rated period. Sockets are interlocked so a plug can be inserted or removed only with the circuit switched off, preventing a spark in the open air.",
    "تغادر الكهرباء المحطة الفرعية على عدد قليل من المغذيات الكبيرة وتصل إلى كل لوحة توزيع Ex على طول الجسر. وداخل اللوحة لكل دائرة خارجة قاطعها وحماية التسرب الأرضي الخاصة بها، فلا يفصل عطل في صف إنارة إلا ذلك الصف. وتشغّل الخلايا الضوئية أو نظام التحكم الإنارة عند الغسق وتطفئها عند الفجر. وتشحن وحدات الطوارئ بطارياتها باستمرار وتضيء تلقائياً عند انقطاع التغذية العادية، فتوفّر ضوء الهروب لمدة محددة. والمقابس معشّقة بحيث لا يُدخل القابس أو يُنزع إلا والدائرة مفصولة، منعاً لحدوث شرارة في الهواء الطلق."
   ],
   [
    "The unit takes in low-voltage power from the Jetty control room and substation, whose LV board and UPS feed the normal and emergency circuits, and alarm messages from the same room for the loudspeakers. It gives out light and power along the whole structure: walkway lighting used by crews going to the Marine loading arms and HPU, floodlight on the berth where the Quick-release mooring hooks handle the ship's lines, and lit ladders on the Fire monitor towers and foam. Sockets supply portable tools and equipment brought out to any of these units during maintenance.",
    "تستقبل الوحدة الجهد المنخفض من غرفة تحكم الرصيف والمحطة الفرعية، التي تغذي لوحتها للجهد المنخفض ومصدر الطاقة غير المنقطعة (UPS) الدوائرَ العادية ودوائر الطوارئ، وتستقبل من الغرفة نفسها رسائل الإنذار لمكبرات الصوت. وتعطي الضوء والتغذية على امتداد الهيكل: إنارة الممشى التي يستخدمها الطاقم المتجه إلى أذرع التحميل البحرية ووحدة القدرة الهيدروليكية، وإنارة الكشافات على المرسى حيث تتعامل خطافات الإرساء سريعة الفك مع حبال السفينة، والسلالم المضاءة على أبراج مدافع الإطفاء والرغوة. وتغذي المقابس الأدوات والمعدات المحمولة التي تُجلب إلى أي من هذه الوحدات أثناء الصيانة."
   ],
   [
    "Every other unit depends on people reaching it, and this unit is how they get there and back safely. Without lighting, night loading must stop, since crews cannot connect arms or handle lines they cannot see, and terminal rules generally demand a lit berth before a tanker is worked. Without escape lighting and loudspeakers, an emergency on the jetty head could trap people on a long structure with only one way out. A failed distribution board darkens a whole section, so the boards are spread out and the emergency fittings run from their own batteries, independent of the normal supply.",
    "تعتمد كل وحدة أخرى على وصول الناس إليها، وهذه الوحدة هي وسيلتهم للوصول والعودة بأمان. فمن دون إنارة يجب أن يتوقف التحميل الليلي، لأن الطاقم لا يستطيع وصل الأذرع أو التعامل مع حبال لا يراها، وتشترط قواعد المحطات عموماً مرسىً مضاءً قبل العمل على الناقلة. ومن دون إنارة الهروب ومكبرات الصوت قد تحتجز حالة طوارئ عند رأس الرصيف الناسَ على هيكل طويل له مخرج واحد فقط. ويُظلم عطلُ لوحة توزيع قسماً كاملاً، لذا تُوزع اللوحات على امتداد الطريق وتعمل وحدات الطوارئ ببطارياتها الخاصة مستقلة عن التغذية العادية."
   ],
   [
    "Everything is outdoors along the trestle and jetty head. Most of the length lies in Zone 2, gas group IIA, T3, because gas reaches it only if a pipeline flange or the berth area leaks abnormally; fittings close to the arms fall inside the Zone 1 of that unit and must meet it. In Zone 2, Ex nA or Ex ec luminaires and Ex e boxes are common, with Ex d where switching parts spark, such as breakers and socket switches. The structure is long, low and exposed, so 316L or GRP enclosures, IP66/67, UV-stable materials and fixings that resist vibration from wind are needed.",
    "كل شيء في الهواء الطلق على طول الجسر ورأس الرصيف. ويقع معظم الامتداد في Zone 2، مجموعة الغاز IIA، T3، لأن الغاز لا يصل إليه إلا إذا تسربت شفة خط أنابيب أو منطقة المرسى على نحو غير طبيعي؛ أما الوحدات القريبة من الأذرع فتقع داخل Zone 1 الخاصة بتلك الوحدة ويجب أن تستوفيها. وفي Zone 2 تشيع وحدات الإنارة Ex nA أو Ex ec وعلب Ex e، مع Ex d حيث تولّد أجزاء التبديل شرراً، كالقواطع ومفاتيح المقابس. والهيكل طويل ومنخفض ومكشوف، لذا يلزم استخدام أغلفة من 316L أو GRP، ودرجة IP66/67، ومواد مقاومة للأشعة فوق البنفسجية، ومثبتات تقاوم الاهتزاز الناتج عن الرياح."
   ],
   [
    "The register typically lists 2 Ex distribution boards placed along the trestle to feed the lighting and socket circuits, 6 Ex socket outlets at intervals for maintenance equipment, 40 Ex luminaires along the walkway and stairs, and 8 floodlights on masts at the jetty head. 10 emergency or escape lights mark the escape route and stay lit on battery. 4 PA/GA loudspeakers carry alarms and instructions. The long structure explains the largest cable figures on the jetty: about 600 m of cable tray beside the pipelines and 80 Ex cable glands at every fitting and board.",
    "يذكر السجل عادةً لوحتي توزيع Ex موضوعتين على طول الجسر لتغذية دوائر الإنارة والمقابس، و6 مقابس Ex على فترات لمعدات الصيانة، و40 وحدة إنارة Ex على الممشى والسلالم، و8 كشافات على صوارٍ عند رأس الرصيف. وتحدد 10 وحدات إنارة طوارئ أو هروب مسار الهروب وتبقى مضاءة على البطارية. وتنقل 4 مكبرات صوت للنداء العام والإنذار التنبيهاتِ والتعليمات. ويفسّر طول الهيكل أكبرَ أرقام الكابلات على الرصيف: نحو 600 m من حوامل الكابلات بجانب خطوط الأنابيب و80 جلبة كابلات Ex عند كل وحدة ولوحة."
   ]
  ],
  "ex": [
   "This is the jetty's volume business: dozens of Ex luminaires, floodlights, emergency fittings, boards, sockets and glands, all marine-grade, with replacements recurring as salt and sun age them.",
   "هذا هو مجال الكميات في الرصيف: عشرات من وحدات الإنارة والكشافات ووحدات الطوارئ واللوحات والمقابس والجلبات Ex، كلها بمواصفات بحرية، مع استبدال متكرر كلما أبلاها الملح والشمس."
  ],
  "src": [],
  "srcText": "Sources: Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-jetty-jcr",
  "fac": "jetty",
  "unit": "jcr",
  "track": "og",
  "t": [
   "The jetty control room and substation, in depth",
   "غرفة تحكم الرصيف والمحطة الفرعية، بتعمق"
  ],
  "lead": [
   "A pressurised room on or near the jetty houses the loading control system, the LV board, the MCC and the UPS that power and run the berth.",
   "غرفة مضغوطة على الرصيف أو بقربه تضم نظام التحكم في التحميل ولوحة الجهد المنخفض ومركز التحكم في المحركات ومصدر الطاقة غير المنقطعة التي تغذي المرسى وتديره."
  ],
  "p": [
   [
    "The jetty control room and substation is the brain and the power source of the berth. Operators there watch and command the transfer, the arms, the mooring loads and the fire systems, while the electrical room next to them distributes power to every motor, light and socket on the jetty. Putting both in one protected building close to the berth keeps cable runs and response times short. Because ordinary switchgear and computers spark in normal use, the building is kept free of gas, so people and equipment can work inside without special protection. A typical jetty has one such building.",
    "غرفة تحكم الرصيف والمحطة الفرعية هي العقل ومصدر الطاقة للمرسى. فيها يراقب المشغّلون عملية النقل والأذرع وأحمال الإرساء وأنظمة الإطفاء ويتحكمون فيها، بينما توزّع الغرفة الكهربائية المجاورة الطاقة على كل محرك ووحدة إنارة ومقبس على الرصيف. ووضع الاثنين في مبنى محمي واحد قريب من المرسى يقصّر مسارات الكابلات وأوقات الاستجابة. ولأن المفاتيح الكهربائية العادية والحواسيب تولّد شرراً في الاستخدام العادي، يُبقى المبنى خالياً من الغاز ليعمل الناس والمعدات بداخله دون حماية خاصة. ويضم الرصيف النموذجي مبنى واحداً من هذا النوع."
   ],
   [
    "Inside are an LV switchboard (power control centre) that receives the incoming supply, a motor control centre whose plug-in sections each contain a starter and protection for one motor, and a UPS with batteries that keeps control, safety and emergency lighting circuits alive during an outage. The control side holds the loading control system and safety system cabinets, the fire and gas panel, telecom equipment and operator desks. An HVAC system with pressurisation fans, filters and gas detectors at the air intake keeps the rooms cool and slightly above outside pressure.",
    "تضم الغرفة لوحة مفاتيح للجهد المنخفض (مركز التحكم في الطاقة) تستقبل التغذية الواردة، ومركز تحكم في المحركات يحتوي كل قسم قابل للسحب فيه على بادئ تشغيل وحماية لمحرك واحد، ومصدر طاقة غير منقطعة ببطاريات يبقي دوائر التحكم والسلامة وإنارة الطوارئ عاملة أثناء الانقطاع. ويضم جانب التحكم خزائن نظام التحكم في التحميل ونظام السلامة، ولوحة الحريق والغاز، ومعدات الاتصالات، ومكاتب المشغّلين. ويحافظ نظام تكييف وتهوية بمراوح ضغط ومرشحات وكاشفات غاز عند مدخل الهواء على برودة الغرف وضغط أعلى قليلاً من الخارج."
   ],
   [
    "Supply arrives from the terminal's network, enters the LV board through an incoming breaker and is shared to the MCC, the distribution boards and the UPS. When an operator presses start for an HPU pump, the command passes to that motor's drawer, which closes a contactor and sends power out along the field cable; overload and short-circuit protection in the drawer trip it if something goes wrong. Field signals arrive on instrument cables, are marshalled in terminal cabinets and enter the control and safety systems, which display them and act on them. If supply fails, the UPS batteries take over the critical loads without interruption.",
    "تصل التغذية من شبكة المحطة، وتدخل لوحة الجهد المنخفض عبر قاطع وارد، وتُوزع على مركز التحكم في المحركات ولوحات التوزيع ومصدر الطاقة غير المنقطعة. وعندما يضغط المشغّل زر التشغيل لمضخة في الوحدة الهيدروليكية ينتقل الأمر إلى درج ذلك المحرك، فيغلق موصلاً ويرسل الطاقة عبر كابل الموقع؛ وتفصل حماية الحمل الزائد وقصر الدائرة في الدرج التغذيةَ إذا حدث خلل. وتصل إشارات الموقع على كابلات الأجهزة، وتُرتب في خزائن الأطراف، وتدخل أنظمة التحكم والسلامة التي تعرضها وتتصرف بناءً عليها. وإذا انقطعت التغذية تتولى بطاريات مصدر الطاقة غير المنقطعة الأحمال الحرجة دون انقطاع."
   ],
   [
    "Power comes in from the terminal's electrical network and signals come in from the whole berth. Out go power feeders to the HPU pumps of the Marine loading arms and HPU, the monitor motors and valves of the Fire monitor towers and foam, the release and capstan circuits of the Quick-release mooring hooks, and the boards of the Jetty lighting, sockets and walkway. Coming back are arm positions, line tensions, fire and gas alarms and valve states. Commands and the ship-shore shutdown signal also leave from here, so one trip can stop pumping across the berth.",
    "تدخل الطاقة من الشبكة الكهربائية للمحطة وتدخل الإشارات من المرسى كله. وتخرج مغذيات الطاقة إلى مضخات الوحدة الهيدروليكية في أذرع التحميل البحرية ووحدة القدرة الهيدروليكية، ومحركات وصمّامات أبراج مدافع الإطفاء والرغوة، ودوائر الإطلاق والرحوية في خطافات الإرساء سريعة الفك، ولوحات إنارة الرصيف ومقابسه وممشاه. وتعود مواضع الأذرع وشد الحبال وإنذارات الحريق والغاز وحالات الصمّامات. وتغادر من هنا أيضاً الأوامر وإشارة الإيقاف بين السفينة والشاطئ، فيستطيع تعثر واحد إيقاف الضخ عبر المرسى."
   ],
   [
    "Every motor, light and control signal on the jetty passes through this building, so it is the single point that keeps the berth alive. If the substation trips, the HPU pumps, monitor drives, lighting and sockets lose normal power at once, and loading must stop; the UPS keeps the safety system, alarms and emergency lighting running so people can leave and the plant can shut down in order. If the control room becomes unusable, operators lose sight of arm envelopes and line loads. That is why the room is protected against gas entry, fire and overheating more carefully than almost anything else on the jetty.",
    "يمر كل محرك ووحدة إنارة وإشارة تحكم على الرصيف عبر هذا المبنى، فهو النقطة الوحيدة التي تبقي المرسى حياً. فإذا فصلت المحطة الفرعية تفقد مضخات الوحدة الهيدروليكية ومحركات المدافع والإنارة والمقابس التغذيةَ العادية دفعة واحدة، ويجب أن يتوقف التحميل؛ ويبقي مصدر الطاقة غير المنقطعة نظام السلامة والإنذارات وإنارة الطوارئ عاملة ليغادر الناس ويُوقف التشغيل بانتظام. وإذا تعذر استخدام غرفة التحكم يفقد المشغّلون رؤية نطاق عمل الأذرع وأحمال الحبال. لهذا تُحمى الغرفة من دخول الغاز والحريق وارتفاع الحرارة بعناية تفوق أي شيء آخر تقريباً على الرصيف."
   ],
   [
    "The building sits on the jetty platform or ashore at the root of the trestle, placed upwind and outside the hazardous zones wherever possible, with cable routes leading out along the trestle. Inside it is a safe, non-hazardous area, either because of its location or because it is pressurised: fans keep the rooms slightly above outside pressure, so gas cannot seep in. That is the same idea as Ex p, which keeps an enclosure full of clean air. Gas detectors at the air intake stop the HVAC if gas approaches. Items mounted on the outside walls facing a zone may still need Ex protection.",
    "يقع المبنى على منصة الرصيف أو على الشاطئ عند جذر الجسر، في اتجاه الريح وخارج المناطق الخطرة حيثما أمكن، مع مسارات كابلات تمتد على طول الجسر. وداخله منطقة آمنة غير خطرة، إما بسبب موقعه أو لأنه مضغوط: تحافظ المراوح على ضغط الغرف أعلى قليلاً من الخارج فلا يتسرب الغاز إلى الداخل. وهي الفكرة نفسها في Ex p التي تبقي الغلاف مملوءاً بهواء نظيف. وتوقف كاشفات الغاز عند مدخل الهواء نظام التكييف إذا اقترب الغاز. وقد تظل البنود المثبتة على الجدران الخارجية المواجهة لمنطقة خطرة بحاجة إلى حماية Ex."
   ],
   [
    "The register typically gives the building 1 LV switchboard (PCC) for the incoming supply, 1 motor control centre (MCC) with a drawer for each jetty motor, and 1 UPS and battery system for the control, safety and emergency circuits. 16 luminaires and 4 emergency or escape lights light the rooms and exits; inside a safe area these may be industrial types, while any fitted on outside walls facing a zone need Ex ratings. 6 socket outlets serve maintenance. About 150 m of cable tray, on a cable floor or in a trench, carries the cables out to the jetty.",
    "يخصص السجل للمبنى عادةً لوحة مفاتيح جهد منخفض (PCC) للتغذية الواردة، ومركز تحكم في المحركات (MCC) بدرج لكل محرك على الرصيف، ومنظومة طاقة غير منقطعة وبطاريات لدوائر التحكم والسلامة والطوارئ. وتضيء 16 وحدة إنارة و4 وحدات إنارة طوارئ أو هروب الغرفَ والمخارج؛ وداخل المنطقة الآمنة قد تكون من الأنواع الصناعية، بينما تحتاج أي وحدات مثبتة على الجدران الخارجية المواجهة لمنطقة خطرة إلى تصنيف Ex. وتخدم 6 مقابس أعمال الصيانة. ويحمل نحو 150 m من حوامل الكابلات، على أرضية كابلات أو في خندق، الكابلاتِ إلى الرصيف."
   ]
  ],
  "ex": [
   "Inside, the building is mostly industrial switchgear; the Ex opportunity is at its edges, such as gas detectors at the air intake and lights or sockets on walls facing a zone, plus the field items its feeders serve.",
   "داخل المبنى معظم المعدات مفاتيح كهربائية صناعية؛ وفرصة Ex عند أطرافه، مثل كاشفات الغاز عند مدخل الهواء ووحدات الإنارة أو المقابس على الجدران المواجهة لمنطقة خطرة، إضافة إلى بنود الموقع التي تغذيها مغذياته."
  ],
  "src": [],
  "srcText": "Sources: Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical substation (https://en.wikipedia.org/wiki/Electrical_substation); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-lng-ltreat",
  "fac": "lng",
  "unit": "ltreat",
  "track": "og",
  "t": [
   "The gas treating units (AGRU, dehydration, mercury removal), in depth",
   "وحدات معالجة الغاز (إزالة الغازات الحمضية والتجفيف وإزالة الزئبق)، بتعمق"
  ],
  "lead": [
   "Before gas can be made cold enough to liquefy, the treating units strip out acid gas, water, mercury and heavy hydrocarbons that would freeze or cause damage.",
   "قبل أن يُبرَّد الغاز بما يكفي لتسييله، تنزع وحدات المعالجة منه الغازات الحمضية والماء والزئبق والهيدروكربونات الثقيلة التي قد تتجمد أو تسبب أضراراً."
  ],
  "p": [
   [
    "An LNG train cools natural gas to about −162 °C, and at that temperature almost anything other than methane and its light companions becomes a solid. Carbon dioxide and water would freeze into ice that blocks the fine passages of the cold exchangers, hydrogen sulphide is toxic and corrosive, and mercury attacks the aluminium from which those exchangers are built. The gas treating units exist to remove these components before the gas reaches the cold section. They are the first process step of the train, so every tonne of LNG the plant ships has passed through them first.",
    "يبرّد قطار الغاز الطبيعي المسال الغازَ إلى نحو −162 °C، وعند هذه الحرارة يتحول كل شيء تقريباً عدا الميثان ورفاقه الخفيفين إلى مادة صلبة. فثاني أكسيد الكربون والماء يتجمدان جليداً يسد الممرات الدقيقة في المبادلات الباردة، وكبريتيد الهيدروجين سام وأكّال، والزئبق يهاجم الألومنيوم الذي تُصنع منه تلك المبادلات. وتوجد وحدات معالجة الغاز لإزالة هذه المكونات قبل وصول الغاز إلى القسم البارد. وهي أول خطوة معالجة في القطار، فكل طن من الغاز المسال تشحنه المحطة قد مر بها أولاً."
   ],
   [
    "The unit is really three or four plants in a row. The acid gas removal unit (AGRU) has a tall absorber column, where gas meets a circulating amine solvent, and a regenerator column with a reboiler that boils the captured acid gas back out. The dehydration unit uses beds of molecular sieve, a solid that holds water in its pores, in vessels that take turns drying gas and being regenerated with hot gas. Mercury guard beds are vessels filled with an absorbent that traps mercury. Pumps, air coolers with fans and a heavy hydrocarbon removal step complete the line-up.",
    "الوحدة في الواقع ثلاث أو أربع وحدات متتالية. فوحدة إزالة الغازات الحمضية (AGRU) فيها برج امتصاص طويل يلتقي فيه الغاز بمذيب أميني دوّار، وبرج تجديد بمرجل يغلي الغاز الحمضي الملتقط ليخرجه. وتستخدم وحدة التجفيف طبقات من المناخل الجزيئية، وهي مادة صلبة تحتجز الماء في مسامها، داخل أوعية تتناوب بين تجفيف الغاز والتجدد بالغاز الساخن. وأسرّة حماية الزئبق أوعية مملوءة بمادة ماصة تحتجز الزئبق. وتكمل التشكيلةَ مضخاتٌ ومبردات هوائية بمراوح وخطوة لإزالة الهيدروكربونات الثقيلة."
   ],
   [
    "Feed gas first rises through the absorber while lean amine trickles down over trays; the amine reacts with carbon dioxide and hydrogen sulphide and carries them away. The rich amine is pumped to the regenerator, heated until it releases the acid gas, cooled in air coolers and pumped back, in a continuous loop. The sweetened gas then flows through a molecular sieve bed that adsorbs its water down to a tiny trace; when a bed is full, valves switch the flow to a fresh bed while the spent one is heated to drive the water off. Finally the gas passes the mercury guard bed.",
    "يصعد غاز التغذية أولاً في برج الامتصاص بينما يتقاطر الأمين الفقير نزولاً فوق الصواني؛ فيتفاعل الأمين مع ثاني أكسيد الكربون وكبريتيد الهيدروجين ويحملهما بعيداً. ويُضخ الأمين الغني إلى برج التجديد، ويُسخَّن حتى يطلق الغاز الحمضي، ثم يُبرَّد في المبردات الهوائية ويُعاد ضخه، في حلقة مستمرة. ثم يتدفق الغاز المحلّى عبر طبقة مناخل جزيئية تمتز ماءه حتى أثر ضئيل جداً؛ وعندما تمتلئ الطبقة تحوّل الصمّامات التدفق إلى طبقة جديدة بينما تُسخَّن المستهلكة لطرد الماء منها. وأخيراً يمر الغاز عبر سرير حماية الزئبق."
   ],
   [
    "Raw feed gas arrives from the field pipeline at the plant fence and enters this unit first. Clean, dry, mercury-free gas leaves for the Liquefaction: main cryogenic heat exchanger, where it will be cooled into liquid. Removed acid gas goes to disposal or a sulphur recovery step, and the water goes to treatment. Recovered boil-off from the Boil-off gas compressors can be returned to the feed or used as fuel and regeneration gas. All pump and fan motors and the lighting are fed from the Train substations, which also host the control system that runs the unit.",
    "يصل غاز التغذية الخام من خط أنابيب الحقل عند سياج المحطة ويدخل هذه الوحدة أولاً. ويغادر الغاز النظيف الجاف الخالي من الزئبق إلى وحدة التسييل: المبادل الحراري المبرّد الرئيسي، حيث يُبرَّد ليصبح سائلاً. ويذهب الغاز الحمضي المزال إلى التخلص منه أو إلى خطوة استخلاص الكبريت، ويذهب الماء إلى المعالجة. ويمكن إعادة غاز التبخر المستعاد من ضواغط غاز التبخر إلى التغذية أو استخدامه وقوداً وغاز تجديد. وتُغذّى كل محركات المضخات والمراوح والإنارة من المحطات الفرعية للقطار، التي تستضيف أيضاً نظام التحكم الذي يدير الوحدة."
   ],
   [
    "The cold section can only be as reliable as the gas it receives. A small slip of carbon dioxide or water would freeze in the main cryogenic heat exchanger and force the whole train to warm up and thaw, a shutdown measured in days; mercury could damage the aluminium exchanger permanently. If the treating units trip, the liquefaction unit loses feed at once, the Refrigerant compressor strings must unload or stop, and LNG production halts while the LNG storage tanks continue to supply ships only from their stock. Steady treating is therefore the foundation of the whole train's output.",
    "لا يمكن للقسم البارد أن يكون أكثر موثوقية من الغاز الذي يستقبله. فتسرب صغير من ثاني أكسيد الكربون أو الماء قد يتجمد في المبادل الحراري المبرّد الرئيسي ويفرض تدفئة القطار كله وإذابة الجليد، وهو توقف يُقاس بالأيام؛ وقد يتلف الزئبق المبادل الألومنيومي تلفاً دائماً. وإذا فصلت وحدات المعالجة تفقد وحدة التسييل تغذيتها فوراً، ويجب أن تخفف سلاسل ضواغط التبريد حملها أو تتوقف، ويتوقف إنتاج الغاز المسال بينما تواصل خزانات تخزين الغاز المسال تزويد السفن من مخزونها فقط. لذا فالمعالجة المستقرة هي أساس إنتاج القطار كله."
   ],
   [
    "The treating units stand outdoors in the open process area at the front of the train, their columns on plinths in a line beside the pipe rack, with air coolers above and pumps at grade. Natural ventilation disperses any leak quickly, so gas is expected only abnormally and briefly: Zone 2, gas group IIA, T3, meaning surfaces stay below 200 °C. In Zone 2, Ex nA or Ex ec equipment is accepted next to Ex d, Ex e and intrinsically safe Ex i. Desert sun, sand and humid coastal air mean IP66 or better, UV-stable materials and corrosion-resistant enclosures.",
    "تقف وحدات المعالجة في الهواء الطلق في منطقة المعالجة المفتوحة عند مقدمة القطار، وأبراجها على قواعد في صف بجانب حامل الأنابيب، والمبردات الهوائية فوقها والمضخات على مستوى الأرض. وتبدد التهوية الطبيعية أي تسرب بسرعة، لذا لا يُتوقع الغاز إلا على نحو غير طبيعي ولفترة قصيرة: Zone 2، مجموعة الغاز IIA، T3، أي تبقى الأسطح دون 200 °C. وفي Zone 2 تُقبل معدات Ex nA أو Ex ec إلى جانب Ex d وEx e وEx i ذاتية الأمان. وتعني شمس الصحراء والرمال والهواء الساحلي الرطب درجة IP66 أو أعلى ومواد مقاومة للأشعة فوق البنفسجية وأغلفة مقاومة للتآكل."
   ],
   [
    "The register typically lists 20 local control stations (LCS), one at grade beside each pump and air-cooler fan motor, and the same number of Ex motors. 8 power junction boxes split motor and heat-tracing feeds, and 12 instrument junction boxes collect signals from several platform levels of the columns. 2 Ex distribution boards switch the platform lighting and feed 5 socket outlets. 50 Ex luminaires and 10 emergency or escape lights light the stairs and platforms that climb each column. About 600 m of cable tray and 150 Ex cable glands tie the unit together.",
    "يذكر السجل عادةً 20 محطة تحكم محلي (LCS)، واحدة على مستوى الأرض بجانب كل محرك مضخة ومروحة مبرد هوائي، والعدد نفسه من محركات Ex. وتوزّع 8 علب توصيل كهربائي تغذية المحركات والتسخين الكهربائي للأنابيب، وتجمع 12 علبة توصيل للأجهزة الإشارات من عدة مستويات منصات في الأبراج. وتشغّل لوحتا توزيع Ex إنارة المنصات وتغذيان 5 مقابس. وتضيء 50 وحدة إنارة Ex و10 وحدات إنارة طوارئ أو هروب السلالم والمنصات التي تصعد كل برج. ويربط نحو 600 m من حوامل الكابلات و150 جلبة كابلات Ex الوحدةَ ببعضها."
   ]
  ],
  "ex": [
   "With about twenty motors and tall structures, the treating units call for many Ex control stations, junction boxes and platform luminaires; Zone 2 lets a supplier offer Ex ec lighting alongside Ex de stations.",
   "مع نحو عشرين محركاً وهياكل عالية تتطلب وحدات المعالجة كثيراً من محطات التحكم وعلب التوصيل ووحدات إنارة المنصات Ex؛ وتسمح Zone 2 للمورّد بتقديم إنارة Ex ec إلى جانب محطات Ex de."
  ],
  "src": [],
  "srcText": "Sources: Liquefied natural gas (https://en.wikipedia.org/wiki/Liquefied_natural_gas); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-lng-mchx",
  "fac": "lng",
  "unit": "mchx",
  "track": "og",
  "t": [
   "The main cryogenic heat exchanger, in depth",
   "المبادل الحراري المبرّد الرئيسي، بتعمق"
  ],
  "lead": [
   "A 50 to 60 m tall spiral-wound exchanger, fed by propane pre-cooling and a mixed refrigerant, turns treated gas into liquid at about −162 °C.",
   "مبادل ملفوف حلزونياً بارتفاع 50 إلى 60 m، يغذيه تبريد أولي بالبروبان ومبرّد مختلط، يحوّل الغاز المعالج إلى سائل عند نحو −162 °C."
  ],
  "p": [
   [
    "The main cryogenic heat exchanger is where natural gas actually becomes LNG. Shrinking gas to a liquid cuts its volume to roughly one six-hundredth, which is what makes it worth carrying across oceans in ships where no pipeline reaches the buyer. Everything upstream in the train prepares gas for this exchanger, and everything downstream stores or ships what it produces. In the regional plants the facility register describes, it is a single, very tall vessel standing in its own structure, surrounded by the propane kettles and separators of the pre-cooling stage. A train typically has one.",
    "المبادل الحراري المبرّد الرئيسي هو المكان الذي يصبح فيه الغاز الطبيعي فعلاً غازاً مسالاً. فتحويل الغاز إلى سائل يقلص حجمه إلى نحو جزء من ستمئة، وهذا ما يجعل نقله عبر المحيطات بالسفن مجدياً حيث لا يصل خط أنابيب إلى المشتري. وكل ما قبله في القطار يجهّز الغاز لهذا المبادل، وكل ما بعده يخزّن ما ينتجه أو يشحنه. وفي المحطات الإقليمية التي يصفها سجل المنشأة هو وعاء واحد عالٍ جداً يقف في هيكله الخاص، تحيط به غلايات البروبان وفواصل مرحلة التبريد الأولي. ويضم القطار عادةً مبادلاً واحداً."
   ],
   [
    "The exchanger is a tall cylindrical shell, 50 to 60 m high, packed with many kilometres of small aluminium tubes wound in a spiral around a central core. Separate tube bundles carry the natural gas and the high-pressure refrigerant upward, while expanded cold refrigerant falls through the shell around them. Beside it stand the propane kettles, exchangers where boiling propane pre-cools the gas, and separators that split the mixed refrigerant into its liquid and vapour parts. Expansion valves or liquid turbines, steel structure, stairs and platforms at many levels complete the unit.",
    "المبادل غلاف أسطواني عالٍ بارتفاع 50 إلى 60 m، محشو بكيلومترات كثيرة من أنابيب الألومنيوم الصغيرة الملفوفة حلزونياً حول قلب مركزي. وتحمل حزم أنابيب منفصلة الغاز الطبيعي والمبرّد عالي الضغط صعوداً، بينما يسقط المبرّد البارد المتمدد عبر الغلاف حولها. وبجانبه تقف غلايات البروبان، وهي مبادلات يبرّد فيها البروبان المغلي الغاز تبريداً أولياً، وفواصل تقسم المبرّد المختلط إلى جزأيه السائل والبخاري. ويكمل الوحدةَ صمّاماتُ تمدد أو توربينات سائلة، وهيكل فولاذي، وسلالم ومنصات على مستويات عديدة."
   ],
   [
    "The principle is the one in a household refrigerator: a compressed refrigerant absorbs heat when it boils at low pressure. Treated gas is first cooled in the propane kettles. It then enters the tube bundles of the main exchanger and rises through them. The mixed refrigerant, a blend of nitrogen, methane, ethane and propane, is also pre-cooled, then let down through a valve at the top so it becomes very cold and rains down the shell, boiling as it takes heat from the tubes. By the top of the bundle the gas has condensed into liquid at about −162 °C and leaves for storage.",
    "المبدأ هو نفسه في الثلاجة المنزلية: المبرّد المضغوط يمتص الحرارة عندما يغلي عند ضغط منخفض. يُبرَّد الغاز المعالج أولاً في غلايات البروبان. ثم يدخل حزم أنابيب المبادل الرئيسي ويصعد خلالها. والمبرّد المختلط، وهو مزيج من النيتروجين والميثان والإيثان والبروبان، يُبرَّد أولياً أيضاً، ثم يُخفض ضغطه عبر صمّام في الأعلى فيصبح بارداً جداً ويهطل داخل الغلاف، ويغلي وهو يأخذ الحرارة من الأنابيب. وعند قمة الحزمة يكون الغاز قد تكثف إلى سائل عند نحو −162 °C ويغادر إلى التخزين."
   ],
   [
    "Clean, dry gas enters from the Gas treating (AGRU, dehydration, mercury) unit. Liquid LNG leaves from the top of the exchanger and flows to the LNG storage tanks. The refrigerants circulate in closed loops with the Refrigerant compressor strings: warm, low-pressure refrigerant vapour leaves the bottom of the shell to be recompressed there, and returns cooled and under high pressure to be used again. Any flash gas released when the liquid is let down to storage pressure can join the boil-off handled by the Boil-off gas compressors. Lighting and instrument power come from the Train substations.",
    "يدخل الغاز النظيف الجاف من وحدة معالجة الغاز (إزالة الغازات الحمضية والتجفيف وإزالة الزئبق). ويغادر الغاز المسال السائل من أعلى المبادل ويتدفق إلى خزانات تخزين الغاز المسال. وتدور المبرّدات في حلقات مغلقة مع سلاسل ضواغط التبريد: يغادر بخار المبرّد الدافئ منخفض الضغط أسفل الغلاف ليُعاد ضغطه هناك، ثم يعود مبرّداً وتحت ضغط عالٍ ليُستخدم مجدداً. ويمكن لأي غاز وميضي ينطلق عند خفض ضغط السائل إلى ضغط التخزين أن ينضم إلى غاز التبخر الذي تعالجه ضواغط غاز التبخر. وتأتي تغذية الإنارة والأجهزة من المحطات الفرعية للقطار."
   ],
   [
    "This exchanger is the reason for the treating units upstream and the storage tanks downstream, and the refrigerant compressors exist only to keep it cold. When it runs steadily, the train produces at full rate and the tanks fill for the next ship. If it is disturbed, by a compressor trip or by frozen impurities, production stops, the cold section must be kept cold or slowly warmed, and restarting takes time because the huge metal mass must be cooled down gradually to avoid thermal stress. Its long, careful startups explain why operators protect its feed so closely.",
    "هذا المبادل هو سبب وجود وحدات المعالجة قبله وخزانات التخزين بعده، ولا توجد ضواغط التبريد إلا لإبقائه بارداً. فعندما يعمل باستقرار ينتج القطار بكامل طاقته وتمتلئ الخزانات للسفينة التالية. وإذا اضطرب، بسبب تعثر ضاغط أو شوائب متجمدة، يتوقف الإنتاج، ويجب إبقاء القسم البارد بارداً أو تدفئته ببطء، وتستغرق إعادة التشغيل وقتاً لأن الكتلة المعدنية الضخمة يجب تبريدها تدريجياً لتجنب الإجهاد الحراري. وتفسّر عمليات بدء التشغيل الطويلة والدقيقة سبب حرص المشغّلين الشديد على حماية تغذيته."
   ],
   [
    "The exchanger stands outdoors in its own steel structure in the heart of the train, close to the compressors to keep the large refrigerant pipes short, with stairs and platforms up its full height. It is open to the wind, and flanges and valves leak only abnormally, so the area is Zone 2, gas group IIA, T3. Lighting and junction boxes there may be Ex nA or Ex ec, Ex e or Ex d. The cold matters too: equipment mounted near uninsulated cold pipework or in the cold-box area should tolerate low temperatures, and tall structures expose fittings to strong wind and sun.",
    "يقف المبادل في الهواء الطلق في هيكله الفولاذي في قلب القطار، قريباً من الضواغط لتبقى أنابيب المبرّد الكبيرة قصيرة، مع سلالم ومنصات على كامل ارتفاعه. وهو مكشوف للرياح، ولا تتسرب الشفاه والصمّامات إلا على نحو غير طبيعي، لذا تُصنَّف المنطقة Zone 2، مجموعة الغاز IIA، T3. ويمكن أن تكون الإنارة وعلب التوصيل هناك Ex nA أو Ex ec أو Ex e أو Ex d. والبرودة مهمة أيضاً: يجب أن تتحمل المعدات المثبتة قرب الأنابيب الباردة غير المعزولة أو في منطقة الصندوق البارد درجات الحرارة المنخفضة، وتعرّض الهياكل العالية الوحداتِ لرياح وشمس قويتين."
   ],
   [
    "The register shows that this unit has no large motors of its own; its needs are light and signals. It typically lists 60 Ex luminaires and 12 emergency or escape lights climbing the structure, so every platform and stair is lit for inspection and escape. 10 instrument junction boxes on several levels gather temperature and pressure readings along the exchanger. 4 power junction boxes feed lighting groups and heat tracing, and 4 socket outlets serve maintenance. About 500 m of cable tray is fixed to the structure at regular support spans, and 80 Ex cable glands terminate the cables.",
    "يبيّن السجل أن هذه الوحدة لا تملك محركات كبيرة خاصة بها؛ فاحتياجاتها إنارة وإشارات. ويذكر عادةً 60 وحدة إنارة Ex و12 وحدة إنارة طوارئ أو هروب تصعد الهيكل، فتُضاء كل منصة وسلم للفحص والهروب. وتجمع 10 علب توصيل للأجهزة على عدة مستويات قراءات الحرارة والضغط على طول المبادل. وتغذي 4 علب توصيل كهربائي مجموعات الإنارة والتسخين الكهربائي، وتخدم 4 مقابس أعمال الصيانة. ويُثبت نحو 500 m من حوامل الكابلات على الهيكل بمسافات دعم منتظمة، وتنهي 80 جلبة كابلات Ex الكابلاتِ."
   ]
  ],
  "ex": [
   "The main exchanger is a lighting and junction-box job on a very tall structure: many Ex luminaires, escape fittings and instrument boxes that must survive wind, sun and cold, sold per train.",
   "المبادل الرئيسي مشروع إنارة وعلب توصيل على هيكل عالٍ جداً: كثير من وحدات الإنارة ووحدات الهروب وعلب الأجهزة Ex التي يجب أن تتحمل الرياح والشمس والبرودة، وتُباع لكل قطار."
  ],
  "src": [],
  "srcText": "Sources: Liquefied natural gas (https://en.wikipedia.org/wiki/Liquefied_natural_gas); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-lng-refcomp",
  "fac": "lng",
  "unit": "refcomp",
  "track": "og",
  "t": [
   "The refrigerant compressor strings, in depth",
   "سلاسل ضواغط التبريد، بتعمق"
  ],
  "lead": [
   "Propane and mixed-refrigerant compressors, driven by gas turbines or electric motors of 50 MW and more, keep the liquefaction loop cold.",
   "ضواغط البروبان والمبرّد المختلط، التي تديرها توربينات غازية أو محركات كهربائية بقدرة 50 MW وأكثر، تبقي حلقة التسييل باردة."
  ],
  "p": [
   [
    "A refrigerant can only absorb heat again after it has been compressed and cooled. The refrigerant compressor strings do that job for the propane and mixed-refrigerant loops of the train, and they are the largest machines on the site. In the register's description they are driven by gas turbines or electric motors of 50 MW and more, with helper motors on the same shaft. The amount of LNG a train can make is set largely by the power these strings deliver, which is why they sit at the centre of the plant's design and of its electrical load. A train typically has two strings.",
    "لا يستطيع المبرّد امتصاص الحرارة من جديد إلا بعد ضغطه وتبريده. وتؤدي سلاسل ضواغط التبريد هذه المهمة لحلقتي البروبان والمبرّد المختلط في القطار، وهي أكبر الآلات في الموقع. ووفق وصف السجل تديرها توربينات غازية أو محركات كهربائية بقدرة 50 MW وأكثر، مع محركات مساعدة على العمود نفسه. وتتحدد كمية الغاز المسال التي يستطيع القطار إنتاجها إلى حد كبير بالقدرة التي تقدمها هذه السلاسل، ولهذا تقع في قلب تصميم المحطة وحملها الكهربائي. ويضم القطار عادةً سلسلتين."
   ],
   [
    "A string is a line of machines on one long shaft: the driver, a gas turbine or large electric motor, then one or more centrifugal compressor casings, sometimes with a gearbox between them and a helper motor that adds power or starts the train. Around the string are suction scrubbers that catch liquid droplets, large air coolers or water coolers, anti-surge valves, a lube oil console with pumps, filters and coolers, and a seal-gas panel that keeps process gas from leaking along the shaft. A unit control panel supervises the whole package, and a crane spans the machines for maintenance.",
    "السلسلة صف من الآلات على عمود طويل واحد: المحرك الدافع، توربين غازي أو محرك كهربائي كبير، ثم غلاف ضاغط طارد مركزي أو أكثر، أحياناً مع علبة تروس بينها ومحرك مساعد يضيف قدرة أو يبدأ تشغيل القطار. وحول السلسلة أوعية غسل الشفط التي تلتقط قطرات السائل، ومبردات هوائية أو مائية كبيرة، وصمّامات منع التموج، ووحدة زيت تزييت بمضخات ومرشحات ومبردات، ولوحة غاز إحكام تمنع تسرب غاز العملية على طول العمود. وتشرف لوحة تحكم الوحدة على الحزمة كلها، وتمتد رافعة فوق الآلات للصيانة."
   ],
   [
    "Warm, low-pressure refrigerant vapour returning from the cold exchangers first passes a scrubber, then enters the compressor, where spinning impellers throw it outward at high speed and the casing converts that speed into pressure. The hot, compressed gas is cooled until it condenses or nearly condenses, and goes back to the exchangers. Several stages may be stacked with coolers between them. Centrifugal machines can surge, a violent flow reversal, if flow drops too low, so an anti-surge controller opens a recycle valve to keep enough gas moving. On a trip, the loop's gas can be blown down to the flare.",
    "يمر بخار المبرّد الدافئ منخفض الضغط العائد من المبادلات الباردة أولاً بوعاء غسل، ثم يدخل الضاغط حيث تقذفه الدفاعات الدوّارة إلى الخارج بسرعة عالية ويحوّل الغلاف تلك السرعة إلى ضغط. ويُبرَّد الغاز الساخن المضغوط حتى يتكثف أو يقارب التكثف، ويعود إلى المبادلات. وقد تُرتب عدة مراحل متتالية بينها مبردات. ويمكن للآلات الطاردة المركزية أن تتموج، أي ينعكس التدفق بعنف، إذا انخفض التدفق كثيراً، لذا يفتح متحكم منع التموج صمّام إعادة تدوير ليبقي ما يكفي من الغاز متحركاً. وعند التعثر يمكن تصريف غاز الحلقة إلى الشعلة."
   ],
   [
    "Low-pressure refrigerant vapour comes in from the Liquefaction: main cryogenic heat exchanger and its propane kettles, and leaves compressed and cooled to go back to them, so the two units form one closed loop. Driver power arrives either as fuel gas for a turbine or as electricity through large variable speed drives in the Train substations, which also feed the lube, seal and cooler motors. Make-up refrigerant components can come from the heavy hydrocarbons separated in the Gas treating (AGRU, dehydration, mercury) area. Trip and vibration signals go to the control and safety systems.",
    "يدخل بخار المبرّد منخفض الضغط من وحدة التسييل: المبادل الحراري المبرّد الرئيسي وغلايات البروبان التابعة لها، ويغادر مضغوطاً ومبرّداً ليعود إليها، فتشكّل الوحدتان حلقة مغلقة واحدة. وتصل قدرة المحرك الدافع إما وقوداً غازياً للتوربين أو كهرباءً عبر محركات سرعة متغيرة كبيرة في المحطات الفرعية للقطار، التي تغذي أيضاً محركات التزييت والإحكام والمبردات. ويمكن أن تأتي مكونات المبرّد التعويضية من الهيدروكربونات الثقيلة المفصولة في منطقة معالجة الغاز (إزالة الغازات الحمضية والتجفيف وإزالة الزئبق). وتذهب إشارات التعثر والاهتزاز إلى أنظمة التحكم والسلامة."
   ],
   [
    "Without the compressors the refrigerant stops circulating and the main exchanger warms within minutes, so the train cannot produce LNG at all. A trip of one string usually forces the whole train to slow or stop, upsetting the treating units upstream, and leaves only stored LNG for ships. Their auxiliaries matter just as much: a failed lube oil pump or seal-gas supply trips a machine as surely as a driver fault, which is why these small motors usually have duty and standby units, each with its own local control station. The strings set the train's capacity and much of its reliability.",
    "من دون الضواغط يتوقف دوران المبرّد ويدفأ المبادل الرئيسي خلال دقائق، فلا يستطيع القطار إنتاج الغاز المسال إطلاقاً. وعادةً ما يفرض تعثر سلسلة واحدة إبطاء القطار كله أو إيقافه، مما يربك وحدات المعالجة قبله، ولا يبقى للسفن إلا الغاز المسال المخزّن. وأنظمتها المساعدة مهمة بالقدر نفسه: فتعطل مضخة زيت التزييت أو إمداد غاز الإحكام يوقف الآلة تماماً كعطل المحرك الدافع، ولهذا تكون لهذه المحركات الصغيرة عادةً وحدات عاملة واحتياطية، لكل منها محطة تحكم محلي خاصة. فالسلاسل تحدد طاقة القطار وجزءاً كبيراً من موثوقيته."
   ],
   [
    "The strings sit under a shelter or canopy that keeps off sun and rain and carries the maintenance crane, with open sides so wind can still clear leaks. Seals, flanges, vents and drains on compressors release gas in normal operation, and the roof limits dilution somewhat, so the area is Zone 1, gas group IIA, T3. Only equipment suitable for Zone 1 may be used: Ex d, Ex e, Ex i, Ex p or Ex m. Large drive motors are often Ex p, purged and pressurised with clean air, or Ex d. Each string sits near the substation to keep the heavy power cables short.",
    "تقع السلاسل تحت مظلة أو سقيفة تقيها الشمس والمطر وتحمل رافعة الصيانة، بجوانب مفتوحة لتظل الرياح قادرة على تبديد التسربات. وتطلق مانعات التسرب والشفاه وفتحات التنفيس والتصريف في الضواغط غازاً في التشغيل العادي، ويحد السقف من التخفيف بعض الشيء، لذا تُصنَّف المنطقة Zone 1، مجموعة الغاز IIA، T3. ولا يجوز استخدام إلا المعدات المناسبة لـ Zone 1: Ex d أو Ex e أو Ex i أو Ex p أو Ex m. وكثيراً ما تكون محركات الدفع الكبيرة Ex p، أي مطهّرة ومضغوطة بهواء نظيف، أو Ex d. وتقع كل سلسلة قرب المحطة الفرعية لتبقى كابلات القدرة الثقيلة قصيرة."
   ],
   [
    "The register typically lists 16 local control stations (LCS), one for each auxiliary motor such as lube oil pumps, seal-gas heaters and cooler fans, matching its 16 Ex motors, and 4 emergency stop stations at the exits of the shelter. 8 power junction boxes and 12 instrument junction boxes sit along the skid edges, the latter gathering vibration, bearing temperature and surge signals. 40 Ex luminaires, 4 floodlights and 8 emergency or escape lights light the machines and escape routes, and 4 socket outlets serve maintenance. About 500 m of cable tray and 150 Ex cable glands complete the list.",
    "يذكر السجل عادةً 16 محطة تحكم محلي (LCS)، واحدة لكل محرك مساعد مثل مضخات زيت التزييت وسخانات غاز الإحكام ومراوح المبردات، بما يطابق محركاته Ex الستة عشر، و4 محطات إيقاف طارئ عند مخارج المظلة. وتقع 8 علب توصيل كهربائي و12 علبة توصيل للأجهزة على حواف الزلّاجات، وتجمع الأخيرة إشارات الاهتزاز وحرارة المحامل والتموج. وتضيء 40 وحدة إنارة Ex و4 كشافات و8 وحدات إنارة طوارئ أو هروب الآلاتِ ومسارات الهروب، وتخدم 4 مقابس أعمال الصيانة. ويكمل القائمةَ نحو 500 m من حوامل الكابلات و150 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "Zone 1 under a canopy means only Ex d, Ex e, Ex i or Ex p items: control stations, emergency stops, junction boxes and luminaires in quantity, plus large Ex p or Ex d drive motors handled by specialist suppliers.",
   "تعني Zone 1 تحت مظلة أن البنود يجب أن تكون Ex d أو Ex e أو Ex i أو Ex p فقط: محطات تحكم وإيقاف طارئ وعلب توصيل ووحدات إنارة بكميات كبيرة، إضافة إلى محركات دفع كبيرة Ex p أو Ex d يتولاها موردون متخصصون."
  ],
  "src": [],
  "srcText": "Sources: Liquefied natural gas (https://en.wikipedia.org/wiki/Liquefied_natural_gas); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-lng-lngtank",
  "fac": "lng",
  "unit": "lngtank",
  "track": "og",
  "t": [
   "The LNG storage tanks, in depth",
   "خزانات تخزين الغاز المسال، بتعمق"
  ],
  "lead": [
   "Full-containment tanks hold LNG at about −162 °C and near-atmospheric pressure until a carrier arrives, with in-tank pumps sending it to the jetty.",
   "خزانات احتواء كامل تحفظ الغاز المسال عند نحو −162 °C وضغط قريب من الضغط الجوي حتى وصول الناقلة، مع مضخات داخل الخزان ترسله إلى الرصيف."
  ],
  "p": [
   [
    "An LNG train produces continuously, but carriers arrive one at a time and load a whole cargo in a day or so. The storage tanks bridge that gap, collecting the train's output between ships and releasing it quickly when a carrier is alongside. They keep the liquid at about −162 °C at very low pressure, so the tank itself must be both a cryogenic container and a strong barrier against any leak. In the register's description each tank holds 160,000 to 200,000 m³, and a typical plant of this kind has two of them beside the process trains.",
    "ينتج قطار الغاز المسال باستمرار، لكن الناقلات تصل واحدة تلو الأخرى وتحمّل شحنة كاملة في يوم تقريباً. وتسد خزانات التخزين هذه الفجوة، فتجمع إنتاج القطار بين السفن وتطلقه بسرعة عندما تكون ناقلة بجوار الرصيف. وهي تحفظ السائل عند نحو −162 °C وبضغط منخفض جداً، لذا يجب أن يكون الخزان نفسه وعاءً مبرّداً وحاجزاً متيناً ضد أي تسرب في آن واحد. ووفق وصف السجل يتسع كل خزان لـ 160,000 إلى 200,000 m³، وتضم المحطة النموذجية من هذا النوع خزانين بجانب قطارات المعالجة."
   ],
   [
    "Modern LNG tanks are full-containment designs: an inner tank of high-nickel steel that stays tough at cryogenic temperature, with thick insulation around it, inside an outer wall of prestressed concrete that could hold the liquid if the inner tank ever leaked. A domed roof covers both. Submerged pumps, lowered through pump wells from the roof, stand at the bottom of the tank in the liquid itself. On the roof are platforms, stairs, relief valves and the instrument nozzles for radar level gauges and temperature probes. At grade sit valves, a pipe manifold and the foot of the stair tower.",
    "خزانات الغاز المسال الحديثة من تصميم الاحتواء الكامل: خزان داخلي من فولاذ عالي النيكل يبقى متيناً في درجات الحرارة المبرّدة، يحيط به عزل سميك، داخل جدار خارجي من الخرسانة سابقة الإجهاد قادر على احتواء السائل إذا تسرب الخزان الداخلي يوماً. ويغطي الاثنين سقف مقبب. وتقف المضخات الغاطسة، التي تُنزل عبر آبار المضخات من السقف، في قاع الخزان داخل السائل نفسه. وعلى السقف منصات وسلالم وصمّامات تنفيس وفتحات الأجهزة لمقاييس المستوى الرادارية ومجسات الحرارة. وعلى مستوى الأرض تقع الصمّامات ومشعب الأنابيب وأسفل برج السلم."
   ],
   [
    "LNG from the train enters through a fill line at the top or bottom. Heat always leaks in through the insulation, however good, and a little liquid boils. That boiling is useful: the energy taken to vaporise the liquid keeps the rest cold, a self-cooling effect called auto-refrigeration, so the tank holds its temperature as long as the vapour is removed. The storage pressure stays below about 10 kPa above atmospheric. To load a ship, the submerged pumps start and push LNG up through the roof and along the loading line; level gauges track how much remains.",
    "يدخل الغاز المسال من القطار عبر خط تعبئة من الأعلى أو الأسفل. وتتسرب الحرارة دائماً عبر العزل مهما كان جيداً، فيغلي قليل من السائل. وهذا الغليان مفيد: فالطاقة المأخوذة لتبخير السائل تبقي الباقي بارداً، وهو أثر تبريد ذاتي يُسمى التبريد التلقائي، فيحافظ الخزان على حرارته ما دام البخار يُزال. ويبقى ضغط التخزين دون نحو 10 kPa فوق الضغط الجوي. ولتحميل سفينة تبدأ المضخات الغاطسة بالعمل وتدفع الغاز المسال صعوداً عبر السقف وعلى طول خط التحميل؛ وتتابع مقاييس المستوى الكمية المتبقية."
   ],
   [
    "LNG flows in from the Liquefaction: main cryogenic heat exchanger. It flows out through the in-tank pumps to the loading line, which leaves the plant for the Marine export terminal (jetty / SPM). The vapour that boils off goes to the Boil-off gas compressors, which also receive vapour displaced back from ships while they load. Electrical power for the in-tank pumps and the roof and grade equipment comes from the Train substations, which also receive the level, temperature and pump signals. Fire water and foam pipework from the plant's fire system protects the roof and the pump area.",
    "يتدفق الغاز المسال إلى الداخل من وحدة التسييل: المبادل الحراري المبرّد الرئيسي. ويتدفق إلى الخارج عبر المضخات داخل الخزان إلى خط التحميل الذي يغادر المحطة إلى محطة التصدير البحرية (الرصيف / عوامة الإرساء الأحادية). ويذهب البخار المتصاعد إلى ضواغط غاز التبخر، التي تستقبل أيضاً البخار المزاح العائد من السفن أثناء تحميلها. وتأتي الكهرباء لمضخات داخل الخزان ومعدات السقف والأرض من المحطات الفرعية للقطار، التي تستقبل أيضاً إشارات المستوى والحرارة والمضخات. وتحمي أنابيب ماء الإطفاء والرغوة من نظام الإطفاء في المحطة السقفَ ومنطقة المضخات."
   ],
   [
    "The tanks let the trains run steadily regardless of shipping, and let ships load quickly regardless of the trains' rate. If tank space runs out because a carrier is late, the trains must slow down; if the in-tank pumps fail, ships cannot be loaded even though the tanks are full. The tanks also depend on the boil-off compressors: without them, vapour builds up and pressure rises until relief valves vent or flare it, wasting product. Overfill protection, independent of the normal gauging, closes the inlet before the liquid reaches the roof, guarding the tank as a final barrier.",
    "تتيح الخزانات للقطارات العمل باستقرار بغض النظر عن الشحن، وتتيح للسفن التحميل بسرعة بغض النظر عن معدل إنتاج القطارات. فإذا نفد حيز الخزانات بسبب تأخر ناقلة يجب أن تبطئ القطارات؛ وإذا تعطلت المضخات داخل الخزان لا يمكن تحميل السفن رغم امتلاء الخزانات. وتعتمد الخزانات أيضاً على ضواغط غاز التبخر: فمن دونها يتراكم البخار ويرتفع الضغط حتى تنفّسه صمّامات التنفيس أو ترسله إلى الشعلة، فيُهدر المنتج. وتغلق حماية الامتلاء الزائد، المستقلة عن القياس العادي، المدخلَ قبل أن يبلغ السائل السقف، فتحرس الخزان كحاجز أخير."
   ],
   [
    "The tanks stand outdoors in their own area, separated from the trains and from each other by spacing set by fire codes, with roads around them and lighting masts at the corners. Around roof nozzles, pump wells and relief valves, vapour is expected in normal operation, so the roof is Zone 1, gas group IIA, T3, while the ground around the tank is mostly Zone 2. Inside the vapour space, where gas is always present, the classification is Zone 0. Roof items must be Ex d, Ex e, Ex i or Ex p; instruments reaching inside need Ex ia. Wind and sun on the roof call for robust, UV-stable fittings.",
    "تقف الخزانات في الهواء الطلق في منطقتها الخاصة، مفصولة عن القطارات وعن بعضها بمسافات تحددها قواعد الحريق، وحولها طرق وصوارٍ للإنارة عند الزوايا. وحول فتحات السقف وآبار المضخات وصمّامات التنفيس يُتوقع البخار في التشغيل العادي، لذا يُصنَّف السقف Zone 1، مجموعة الغاز IIA، T3، بينما تكون الأرض حول الخزان في معظمها Zone 2. وداخل حيز البخار، حيث الغاز موجود دائماً، يكون التصنيف Zone 0. ويجب أن تكون بنود السقف Ex d أو Ex e أو Ex i أو Ex p؛ وتحتاج الأجهزة التي تصل إلى الداخل إلى Ex ia. وتتطلب الرياح والشمس على السقف وحدات متينة مقاومة للأشعة فوق البنفسجية."
   ],
   [
    "The register typically lists 4 local control stations (LCS) for the in-tank pumps, matching 4 Ex motors, mounted at the roof or at grade where operators can see the pump well, plus 1 multi-function control panel for tank operations. 4 power junction boxes feed the pumps and heaters, and 6 instrument junction boxes at the roof and base collect level, temperature and leak-detection signals. 20 Ex luminaires, 4 floodlights and 6 emergency or escape lights light the stair tower, roof platforms and surroundings, and 2 socket outlets serve maintenance. About 300 m of cable tray and 60 Ex cable glands complete the tank.",
    "يذكر السجل عادةً 4 محطات تحكم محلي (LCS) للمضخات داخل الخزان، تطابق 4 محركات Ex، مثبتة على السقف أو على مستوى الأرض حيث يرى المشغّلون بئر المضخة، إضافة إلى لوحة تحكم متعددة الوظائف لعمليات الخزان. وتغذي 4 علب توصيل كهربائي المضخاتِ والسخانات، وتجمع 6 علب توصيل للأجهزة على السقف وعند القاعدة إشارات المستوى والحرارة وكشف التسرب. وتضيء 20 وحدة إنارة Ex و4 كشافات و6 وحدات إنارة طوارئ أو هروب برجَ السلم ومنصات السقف والمحيط، وتخدم مقبسان أعمال الصيانة. ويكمل الخزانَ نحو 300 m من حوامل الكابلات و60 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "Tank roofs are Zone 1 above a Zone 0 interior, so a supplier needs Ex d or Ex de stations, boxes and luminaires for the roof and IS-compatible instrument boxes, with floodlights for the tank area.",
   "أسقف الخزانات Zone 1 فوق داخلٍ Zone 0، لذا يحتاج المورّد إلى محطات وعلب ووحدات إنارة Ex d أو Ex de للسقف وعلب أجهزة متوافقة مع الأمان الذاتي، مع كشافات لمنطقة الخزانات."
  ],
  "src": [],
  "srcText": "Sources: Liquefied natural gas (https://en.wikipedia.org/wiki/Liquefied_natural_gas); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-lng-bog",
  "fac": "lng",
  "unit": "bog",
  "track": "og",
  "t": [
   "The boil-off gas compressors, in depth",
   "ضواغط غاز التبخر، بتعمق"
  ],
  "lead": [
   "Compressors collect the vapour that boils off the LNG tanks and ships and turn it back into useful fuel gas or feed.",
   "ضواغط تجمع البخار المتصاعد من خزانات الغاز المسال والسفن وتعيده غاز وقود أو تغذية مفيدة."
  ],
  "p": [
   [
    "No insulation is perfect, so a steady trickle of LNG in the storage tanks keeps boiling into vapour, and more vapour is pushed back from a carrier while it loads. If nothing removed this vapour, tank pressure would rise until relief valves opened, wasting gas and releasing it to flare or air. The boil-off gas compressors exist to catch that vapour, raise its pressure and send it where it is useful. Removing it also keeps the tanks cold, because the boiling itself carries heat away. A typical plant of this kind has one compressor unit serving its tanks and jetty.",
    "لا يوجد عزل كامل، لذا يظل قدر ضئيل ثابت من الغاز المسال في خزانات التخزين يغلي ويتحول إلى بخار، ويُدفع مزيد من البخار عائداً من الناقلة أثناء تحميلها. ولو لم يُزل شيء هذا البخار لارتفع ضغط الخزان حتى تنفتح صمّامات التنفيس، فيُهدر الغاز ويُطلق إلى الشعلة أو الهواء. وتوجد ضواغط غاز التبخر لالتقاط ذلك البخار ورفع ضغطه وإرساله إلى حيث يفيد. وإزالته تبقي الخزانات باردة أيضاً، لأن الغليان نفسه يحمل الحرارة بعيداً. وتضم المحطة النموذجية من هذا النوع وحدة ضواغط واحدة تخدم خزاناتها ورصيفها."
   ],
   [
    "The unit usually consists of two or more compressors, often one working and one standby, each with its electric driver. Because the incoming vapour is extremely cold, the compressors and their inlet pipework are built from materials that stay tough at cryogenic temperatures. Around them are a suction drum to catch any liquid, coolers after compression, recycle valves, and a lube oil and seal-gas system with small pumps and heaters. A unit control panel, often an Ex purged or Ex d panel mounted on the skid, supervises each machine, and a crane or hoist above them allows maintenance.",
    "تتكوّن الوحدة عادةً من ضاغطين أو أكثر، غالباً واحد عامل وآخر احتياطي، لكل منهما محركه الكهربائي. ولأن البخار الوارد شديد البرودة تُصنع الضواغط وأنابيب مدخلها من مواد تبقى متينة في درجات الحرارة المبرّدة. وحولها وعاء شفط يلتقط أي سائل، ومبردات بعد الضغط، وصمّامات إعادة تدوير، ونظام زيت تزييت وغاز إحكام بمضخات وسخانات صغيرة. وتشرف على كل آلة لوحة تحكم الوحدة، وغالباً ما تكون لوحة Ex مطهّرة أو Ex d مثبتة على الزلّاجة، وتتيح رافعة أو مرفاع فوقها أعمال الصيانة."
   ],
   [
    "Vapour from the tank tops and the ship vapour return line collects in a common header and reaches the suction drum, which removes any liquid droplets that could damage the machine. The compressor then raises the pressure in one or more stages, with cooling between them, until the gas is strong enough to join the plant's fuel gas system or to be fed back into the liquefaction process. The control system adjusts compressor speed or capacity to hold tank pressure steady, running harder during ship loading when vapour flow peaks. A recycle valve protects the machine when vapour flow is low.",
    "يتجمع البخار من قمم الخزانات ومن خط إعادة أبخرة السفينة في مجمّع مشترك ويصل إلى وعاء الشفط، الذي يزيل أي قطرات سائلة قد تتلف الآلة. ثم يرفع الضاغط الضغط على مرحلة واحدة أو أكثر، مع تبريد بينها، حتى يصبح الغاز قوياً بما يكفي للانضمام إلى شبكة غاز الوقود في المحطة أو لإعادته إلى عملية التسييل. ويضبط نظام التحكم سرعة الضاغط أو سعته للحفاظ على ثبات ضغط الخزان، فيعمل بجهد أكبر أثناء تحميل السفن عندما يبلغ تدفق البخار ذروته. ويحمي صمّام إعادة التدوير الآلة عندما يكون تدفق البخار منخفضاً."
   ],
   [
    "Cold vapour comes in from the LNG storage tanks and, during loading, from ships through the vapour return line. Compressed gas goes out either to the plant's fuel gas network, where it fires turbines and heaters, or back to the front of the train through the Gas treating (AGRU, dehydration, mercury) area or directly to the Liquefaction: main cryogenic heat exchanger to be liquefied again. Power for the compressor motors and auxiliaries comes from the Train substations, and trips and alarms report to the plant control and safety systems housed there.",
    "يدخل البخار البارد من خزانات تخزين الغاز المسال، ومن السفن أثناء التحميل عبر خط إعادة الأبخرة. ويخرج الغاز المضغوط إما إلى شبكة غاز الوقود في المحطة، حيث يشغّل التوربينات والسخانات، أو عائداً إلى مقدمة القطار عبر منطقة معالجة الغاز (إزالة الغازات الحمضية والتجفيف وإزالة الزئبق) أو مباشرة إلى وحدة التسييل: المبادل الحراري المبرّد الرئيسي ليُسال من جديد. وتأتي الكهرباء لمحركات الضواغط وأنظمتها المساعدة من المحطات الفرعية للقطار، وتُبلّغ حالات التعثر والإنذارات إلى أنظمة التحكم والسلامة في المحطة الموجودة هناك."
   ],
   [
    "These compressors keep the storage tanks at a safe, steady pressure and make ship loading possible at full rate, since a loading carrier pushes back large volumes of vapour. They also recover gas that would otherwise be burned, supplying fuel to other units of the plant. If they stop, tank pressure starts to climb and operators must reduce loading or send vapour to flare, which wastes product and adds emissions. That is why a standby machine is normal and why their auxiliaries, the lube pumps and heaters with their local control stations, are kept as reliable as the main drivers.",
    "تحافظ هذه الضواغط على ضغط آمن وثابت في خزانات التخزين وتجعل تحميل السفن ممكناً بكامل المعدل، لأن الناقلة أثناء التحميل تدفع عائدةً كميات كبيرة من البخار. وهي تستعيد أيضاً غازاً كان سيُحرق لولاها، فتزوّد وحدات أخرى في المحطة بالوقود. وإذا توقفت يبدأ ضغط الخزان بالارتفاع، ويجب على المشغّلين تقليل التحميل أو إرسال البخار إلى الشعلة، مما يهدر المنتج ويزيد الانبعاثات. ولهذا يكون وجود آلة احتياطية أمراً معتاداً، وتُبقى أنظمتها المساعدة، مضخات التزييت والسخانات مع محطات تحكمها المحلية، موثوقة بقدر المحركات الرئيسية."
   ],
   [
    "The compressors sit under a shelter or canopy near the tanks, which keeps the cold suction lines short and protects the machines from sun and rain while leaving the sides open for ventilation. Compressor seals, vents and drains release gas in normal operation, so the area is Zone 1, gas group IIA, T3. Motors, stations, junction boxes and lights there must be Ex d, Ex e, Ex i, Ex p or Ex m, with Ex nA or Ex ec not allowed. Cold surfaces nearby mean some equipment must also tolerate low ambient temperatures, and coastal air calls for corrosion-resistant enclosures.",
    "تقع الضواغط تحت مظلة أو سقيفة قرب الخزانات، مما يبقي خطوط الشفط الباردة قصيرة ويحمي الآلات من الشمس والمطر مع ترك الجوانب مفتوحة للتهوية. وتطلق مانعات تسرب الضواغط وفتحات التنفيس والتصريف غازاً في التشغيل العادي، لذا تُصنَّف المنطقة Zone 1، مجموعة الغاز IIA، T3. ويجب أن تكون المحركات والمحطات وعلب التوصيل والإنارة هناك Ex d أو Ex e أو Ex i أو Ex p أو Ex m، ولا يُسمح بـ Ex nA أو Ex ec. وتعني الأسطح الباردة القريبة أن بعض المعدات يجب أن تتحمل أيضاً حرارة محيطة منخفضة، ويتطلب الهواء الساحلي أغلفة مقاومة للتآكل."
   ],
   [
    "The register typically lists 4 local control stations (LCS), one for each compressor and auxiliary motor, matching 4 Ex motors, and 2 emergency stop stations at the exits from the shelter. 2 power junction boxes feed heaters and small motors, and 4 instrument junction boxes collect vibration, temperature and pressure signals from the skid edge. 12 Ex luminaires light the machines and walkways, and 2 socket outlets serve maintenance tools. About 120 m of cable tray and 40 Ex cable glands complete the electrical scope of the unit.",
    "يذكر السجل عادةً 4 محطات تحكم محلي (LCS)، واحدة لكل ضاغط ومحرك مساعد، تطابق 4 محركات Ex، ومحطتي إيقاف طارئ عند مخارج المظلة. وتغذي علبتا توصيل كهربائي السخاناتِ والمحركات الصغيرة، وتجمع 4 علب توصيل للأجهزة إشارات الاهتزاز والحرارة والضغط من حافة الزلّاجة. وتضيء 12 وحدة إنارة Ex الآلاتِ والممرات، ويخدم مقبسان أدوات الصيانة. ويكمل النطاقَ الكهربائي للوحدة نحو 120 m من حوامل الكابلات و40 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "A compact Zone 1 package: Ex d or Ex de control and emergency stations, junction boxes and luminaires, often supplied through the compressor packager, so a supplier should reach both the packager and the plant owner.",
   "حزمة مدمجة في Zone 1: محطات تحكم وإيقاف طارئ وعلب توصيل ووحدات إنارة Ex d أو Ex de، تُورَّد غالباً عبر مُجمّع حزمة الضاغط، لذا ينبغي للمورّد الوصول إلى مُجمّع الحزمة ومالك المحطة معاً."
  ],
  "src": [],
  "srcText": "Sources: Liquefied natural gas (https://en.wikipedia.org/wiki/Liquefied_natural_gas); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-lng-lsub",
  "fac": "lng",
  "unit": "lsub",
  "track": "og",
  "t": [
   "The train substations, in depth",
   "المحطات الفرعية للقطار، بتعمق"
  ],
  "lead": [
   "Several substations per train hold the MV and LV switchgear, MCCs and large variable speed drives that power every motor in the LNG plant.",
   "عدة محطات فرعية لكل قطار تضم مفاتيح الجهد المتوسط والمنخفض ومراكز التحكم في المحركات ومحركات السرعة المتغيرة الكبيرة التي تغذي كل محرك في محطة الغاز المسال."
  ],
  "p": [
   [
    "An LNG train is one of the most power-hungry plants in the oil and gas chain, especially where its refrigerant compressors are driven by electric motors of 50 MW and more. The train substations receive that power and share it out at the right voltage to every motor, heater and light in the train, and they also house the control and safety systems. Each train has several substations, typically three, so that each one sits close to the equipment it feeds. Inside, ordinary industrial switchgear is used, because the buildings are kept free of flammable gas.",
    "قطار الغاز المسال من أكثر المحطات استهلاكاً للطاقة في سلسلة النفط والغاز، خاصة حيث تُدار ضواغط التبريد فيه بمحركات كهربائية بقدرة 50 MW وأكثر. وتستقبل المحطات الفرعية للقطار هذه الطاقة وتوزعها بالجهد المناسب على كل محرك وسخان ووحدة إنارة في القطار، وتضم أيضاً أنظمة التحكم والسلامة. ولكل قطار عدة محطات فرعية، ثلاث عادةً، لتقع كل منها قرب المعدات التي تغذيها. وتُستخدم في داخلها مفاتيح كهربائية صناعية عادية، لأن المباني تُبقى خالية من الغاز القابل للاشتعال."
   ],
   [
    "A train substation holds power transformers, often outside in bunded bays with fire walls, that step the incoming voltage down; MV switchgear for the large motors; LV switchboards (PCCs) with air circuit breakers; motor control centres with plug-in sections for each small motor; and variable speed drives that control the speed of large motors. A UPS with battery banks protects control, safety and emergency circuits. The building is often a prefabricated e-house with a raised cable floor, HVAC and pressurisation fans, fire and gas detection, and the DCS and safety system cabinets.",
    "تضم المحطة الفرعية للقطار محولات قدرة، غالباً في الخارج داخل حجرات محاطة بسدود وجدران حريق، تخفض الجهد الوارد؛ ومفاتيح جهد متوسط للمحركات الكبيرة؛ ولوحات مفاتيح جهد منخفض (PCC) بقواطع هوائية؛ ومراكز تحكم في المحركات بأقسام قابلة للسحب لكل محرك صغير؛ ومحركات سرعة متغيرة تتحكم في سرعة المحركات الكبيرة. ويحمي مصدر طاقة غير منقطعة ببنوك بطاريات دوائر التحكم والسلامة والطوارئ. وكثيراً ما يكون المبنى غرفة كهربائية جاهزة (e-house) بأرضية كابلات مرتفعة وتكييف ومراوح ضغط وكشف حريق وغاز وخزائن نظام التحكم الموزع ونظام السلامة."
   ],
   [
    "Power arrives from the site's main network at high or medium voltage and passes through the transformers, which reduce it to the levels the equipment uses. MV switchgear sends it directly to the big motors, sometimes through a variable speed drive that changes the frequency, and therefore the speed, to match the process load. The LV boards feed the MCCs, where each drawer starts and protects one motor, and the distribution boards for lighting and sockets. Protection relays watch currents and trip only the faulty circuit. Field signals travel back on instrument cables to marshalling cabinets and into the control and safety systems.",
    "تصل الطاقة من الشبكة الرئيسية للموقع بجهد عالٍ أو متوسط وتمر عبر المحولات التي تخفضها إلى المستويات التي تستخدمها المعدات. وترسلها مفاتيح الجهد المتوسط مباشرة إلى المحركات الكبيرة، أحياناً عبر محرك سرعة متغيرة يغيّر التردد، ومن ثم السرعة، لتناسب حمل العملية. وتغذي لوحات الجهد المنخفض مراكز التحكم في المحركات، حيث يشغّل كل درج محركاً واحداً ويحميه، ولوحات التوزيع للإنارة والمقابس. وتراقب مرحلات الحماية التيارات وتفصل الدائرة المعطلة فقط. وتعود إشارات الموقع على كابلات الأجهزة إلى خزائن الترتيب ثم إلى أنظمة التحكم والسلامة."
   ],
   [
    "Power enters from the plant's main intake or generating station. Out go feeders to every unit of the train: the pump and fan motors of the Gas treating (AGRU, dehydration, mercury) area, the lighting and heat tracing on the Liquefaction: main cryogenic heat exchanger, the drive motors and auxiliaries of the Refrigerant compressor strings, the in-tank pumps of the LNG storage tanks, and the motors of the Boil-off gas compressors. In return come thousands of field signals, from levels and temperatures to vibration and gas detection, which the control and safety systems in these buildings use to run the train.",
    "تدخل الطاقة من محطة الاستلام الرئيسية أو محطة التوليد في المحطة. وتخرج المغذيات إلى كل وحدة في القطار: محركات المضخات والمراوح في منطقة معالجة الغاز (إزالة الغازات الحمضية والتجفيف وإزالة الزئبق)، والإنارة والتسخين الكهربائي على وحدة التسييل: المبادل الحراري المبرّد الرئيسي، ومحركات الدفع والأنظمة المساعدة لسلاسل ضواغط التبريد، والمضخات داخل خزانات تخزين الغاز المسال، ومحركات ضواغط غاز التبخر. وفي المقابل تعود آلاف الإشارات من الموقع، من المستويات والحرارة إلى الاهتزاز وكشف الغاز، تستخدمها أنظمة التحكم والسلامة في هذه المباني لتشغيل القطار."
   ],
   [
    "Every motor and every control signal in the train depends on these buildings. If a substation trips, the units it feeds stop at once: losing the one that supplies the refrigerant compressors halts LNG production immediately, while losing one feeding the tank pumps stops ship loading. The UPS keeps the safety systems, alarms and emergency lighting alive so the train can be brought to a safe state. Spreading the load over several substations means a single fault does not black out the whole train, and keeps cable runs to each unit shorter and cheaper.",
    "يعتمد كل محرك وكل إشارة تحكم في القطار على هذه المباني. فإذا فصلت محطة فرعية تتوقف الوحدات التي تغذيها فوراً: ففقدان المحطة التي تغذي ضواغط التبريد يوقف إنتاج الغاز المسال على الفور، وفقدان محطة تغذي مضخات الخزانات يوقف تحميل السفن. ويبقي مصدر الطاقة غير المنقطعة أنظمة السلامة والإنذارات وإنارة الطوارئ عاملة ليُوصل القطار إلى حالة آمنة. وتوزيع الحمل على عدة محطات فرعية يعني أن عطلاً واحداً لا يُظلم القطار كله، ويبقي مسارات الكابلات إلى كل وحدة أقصر وأرخص."
   ],
   [
    "The substations stand at the edge of the process area, upwind of the main leak sources and outside the hazardous zones, with cable racks or trenches leading to the units they feed. Inside, they are safe, non-hazardous areas, kept that way by location and by pressurisation: fans hold the rooms slightly above outside pressure, the same principle as Ex p, so gas cannot enter. Gas detectors at the HVAC intake shut the air inlets if gas is detected. Lights, sockets and detectors mounted outside, on walls or doors facing a zone, may still need Ex protection.",
    "تقف المحطات الفرعية عند حافة منطقة المعالجة، في اتجاه الريح بعيداً عن مصادر التسرب الرئيسية وخارج المناطق الخطرة، مع حوامل كابلات أو خنادق تمتد إلى الوحدات التي تغذيها. وداخلها مناطق آمنة غير خطرة، تبقى كذلك بفضل الموقع والضغط: تحافظ المراوح على ضغط الغرف أعلى قليلاً من الخارج، وهو مبدأ Ex p نفسه، فلا يدخل الغاز. وتغلق كاشفات الغاز عند مدخل التكييف مداخل الهواء إذا اكتُشف غاز. وقد تظل الإنارة والمقابس والكاشفات المثبتة في الخارج، على جدران أو أبواب مواجهة لمنطقة خطرة، بحاجة إلى حماية Ex."
   ],
   [
    "The register typically lists 4 transformers, 2 LV switchboards (PCCs), 6 motor control centres (MCCs), 4 variable speed drives for the large motors and 2 UPS and battery systems per substation. These are mostly industrial, safe-area equipment. The building itself needs 40 luminaires and 10 emergency or escape lights for rooms, corridors and exits, and 10 socket outlets; Ex ratings apply to those mounted outside or at doors facing a zone. The largest cable figure on the plant starts here: about 800 m of cable tray running from the cable floor out to the units.",
    "يذكر السجل عادةً 4 محولات، ولوحتي مفاتيح جهد منخفض (PCC)، و6 مراكز تحكم في المحركات (MCC)، و4 محركات سرعة متغيرة للمحركات الكبيرة، ومنظومتي طاقة غير منقطعة وبطاريات لكل محطة فرعية. ومعظم هذه معدات صناعية للمناطق الآمنة. ويحتاج المبنى نفسه إلى 40 وحدة إنارة و10 وحدات إنارة طوارئ أو هروب للغرف والممرات والمخارج، و10 مقابس؛ وتنطبق تصنيفات Ex على تلك المثبتة في الخارج أو عند الأبواب المواجهة لمنطقة خطرة. ويبدأ هنا أكبر رقم كابلات في المحطة: نحو 800 m من حوامل الكابلات تمتد من أرضية الكابلات إلى الوحدات."
   ]
  ],
  "ex": [
   "The switchgear itself is non-Ex, but each substation drives the Ex scope of the whole train through its feeders; at the building, Ex demand is limited to items on walls facing a zone and gas detection at the intake.",
   "المفاتيح الكهربائية نفسها ليست Ex، لكن كل محطة فرعية تحدد نطاق Ex للقطار كله عبر مغذياتها؛ وفي المبنى يقتصر الطلب على Ex على البنود المثبتة على الجدران المواجهة لمنطقة خطرة وكشف الغاز عند المدخل."
  ],
  "src": [],
  "srcText": "Sources: Electrical substation (https://en.wikipedia.org/wiki/Electrical_substation); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-refinery-cdu",
  "fac": "refinery",
  "unit": "cdu",
  "track": "og",
  "t": [
   "Crude and vacuum distillation (CDU/VDU), in depth",
   "وحدتا التقطير الجوي والتقطير الفراغي (CDU/VDU) بالتفصيل"
  ],
  "lead": [
   "The CDU/VDU is the front door of the refinery: it splits every barrel of crude by boiling point into the cuts that all the other units upgrade.",
   "وحدة CDU/VDU هي البوابة الأمامية للمصفاة: فهي تفصل كل برميل من النفط الخام حسب درجة الغليان إلى قطفات تتولى الوحدات الأخرى كلها تحسينها."
  ],
  "p": [
   [
    "Crude and vacuum distillation is the first processing step in the refinery and the unit through which every barrel of crude oil passes. Crude arrives as a mixture of thousands of hydrocarbons, from dissolved gas to heavy asphalt, and in that form it cannot be sold as fuel. The CDU separates it into fractions such as gas, naphtha, kerosene, diesel and an atmospheric residue, and the VDU then splits that residue further into heavy gas oils and a vacuum residue. The refinery is built around this unit because every downstream unit, from the hydrotreaters to the cracker, is designed to treat one of the cuts it produces.",
    "التقطير الجوي والتقطير الفراغي هما أول خطوة معالجة في المصفاة، والوحدة التي يمر عبرها كل برميل من النفط الخام. يصل الخام خليطًا من آلاف الهيدروكربونات، من الغاز المذاب إلى الأسفلت الثقيل، ولا يمكن بيعه وقودًا على هذه الحال. تفصله وحدة CDU إلى قطفات مثل الغاز والنافثا والكيروسين والديزل والمتبقي الجوي، ثم تقسم وحدة VDU هذا المتبقي إلى زيوت غازية ثقيلة ومتبقٍّ فراغي. وتُبنى المصفاة حول هذه الوحدة لأن كل وحدة لاحقة، من وحدات المعالجة الهيدروجينية إلى وحدة التكسير، مصممة لمعالجة إحدى القطفات التي تنتجها."
   ],
   [
    "Its main equipment begins with long preheat exchanger trains, where the cold crude picks up heat from hot products leaving the columns. A desalter, an electrostatic vessel, washes out the salty water that would otherwise corrode the equipment downstream. Fired heaters then raise the crude temperature before it enters the atmospheric column, which the academy register puts at typically 50 to 60 m tall with side strippers along its height. A second heater and a vacuum column follow for the residue, and typically 40 to 80 pumps move the feed, the reflux and the products between all these items.",
    "تبدأ معداتها الرئيسية بسلاسل طويلة من مبادلات التسخين المسبق، حيث يكتسب الخام البارد الحرارة من المنتجات الساخنة الخارجة من الأعمدة. ثم يغسل جهاز نزع الأملاح، وهو وعاء كهروستاتيكي، الماء المالح الذي كان سيسبب تآكل المعدات اللاحقة. بعد ذلك ترفع الأفران النارية حرارة الخام قبل دخوله العمود الجوي، الذي يحدد سجل الأكاديمية ارتفاعه عادةً بين 50 و60 مترًا مع أعمدة تجريد جانبية على امتداده. ويلي ذلك فرن ثانٍ وعمود فراغي للمتبقي، وتنقل عادةً 40 إلى 80 مضخة اللقيم والارتجاع والمنتجات بين هذه المعدات كلها."
   ],
   [
    "Distillation separates liquids by boiling point. The heated crude, at about 350 °C according to the academy register, enters the lower part of the atmospheric column partly as vapour. The vapour rises through trays, cools as it climbs and condenses at the level where its boiling range matches the tray temperature, so light naphtha and gas leave at the top, kerosene and diesel are drawn from the sides and the residue collects at the bottom. Heavy molecules would crack if heated much further, so the VDU lowers the pressure to roughly 10 to 40 mmHg with steam ejectors, which lets the residue boil below about 370 to 380 °C.",
    "يفصل التقطير السوائل حسب درجة غليانها. يدخل الخام المسخّن، عند نحو 350 °C وفق سجل الأكاديمية، إلى الجزء السفلي من العمود الجوي وقد تبخر جزء منه. يصعد البخار عبر الصواني ويبرد أثناء صعوده ويتكثف عند المستوى الذي يتوافق فيه مدى غليانه مع حرارة الصينية، فتخرج النافثا الخفيفة والغاز من القمة، ويُسحب الكيروسين والديزل من الجوانب، ويتجمع المتبقي في القاع. وبما أن الجزيئات الثقيلة تتكسر إذا سُخنت أكثر بكثير، تخفض وحدة VDU الضغط إلى نحو 10 إلى 40 mmHg باستخدام قاذفات بخارية، فيغلي المتبقي دون نحو 370 إلى 380 °C."
   ],
   [
    "Raw crude enters from the crude tanks in Offsites: tankage, blending and loading, and the heat to boil it comes from the Fired heaters. Naphtha, kerosene and diesel leave for the Hydrotreaters (naphtha, kerosene, diesel); the treated heavy naphtha later feeds the Catalytic reformer (CCR). Vacuum gas oil goes to the Hydrocracker or the Fluid catalytic cracker (FCC). Light gases and sour water travel to the Sulfur complex (amine, SWS, SRU), cooling duty is shared with the Main pipe racks and air coolers and the Cooling tower and utilities, and any relief is sent to the Flare network.",
    "يدخل الخام من خزانات الخام في المرافق الخارجية: الخزانات والخلط والتحميل، وتأتي حرارة غليانه من الأفران النارية. وتخرج النافثا والكيروسين والديزل إلى وحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل)، ثم تغذي النافثا الثقيلة المعالجة لاحقًا وحدة التهذيب الحفزي (CCR). ويذهب زيت الغاز الفراغي إلى وحدة التكسير الهيدروجيني أو وحدة التكسير الحفزي المائع (FCC). وتنتقل الغازات الخفيفة والمياه الحامضة إلى مجمع الكبريت (الأمين، SWS، SRU)، ويُتقاسم التبريد مع حوامل الأنابيب الرئيسية والمبردات الهوائية ومع برج التبريد والمرافق، ويُرسل أي تنفيس إلى شبكة الشعلة."
   ],
   [
    "Because it is the only unit that receives crude directly, the CDU/VDU sets the throughput of the whole refinery. The hydrotreaters, the cracking units and the reformer cannot run faster than the cuts it supplies, and the blending area cannot make finished products without them. If the distillation unit stops, the conversion units soon lose their feed and must either run down on intermediate tank stocks or shut down as well. Only areas that hold product in storage, such as the offsite tanks and loading, can keep working for a time, so a CDU trip is in practice a refinery-wide event.",
    "لأنها الوحدة الوحيدة التي تستقبل الخام مباشرة، تحدد وحدة CDU/VDU طاقة المصفاة بأكملها. فلا تستطيع وحدات المعالجة الهيدروجينية ووحدات التكسير ووحدة التهذيب أن تعمل أسرع مما توفره لها من قطفات، ولا تستطيع منطقة الخلط صنع المنتجات النهائية من دونها. وإذا توقفت وحدة التقطير، تفقد وحدات التحويل لقيمها قريبًا، فإما أن تعمل على مخزون الخزانات الوسيطة حتى ينفد أو تتوقف هي أيضًا. ولا تستطيع مواصلة العمل لفترة إلا المناطق التي تحتفظ بمنتجات مخزنة، مثل الخزانات الخارجية والتحميل، ولذلك فإن توقف CDU هو عمليًا حدث يشمل المصفاة كلها."
   ],
   [
    "The unit stands outdoors in the open process area, its columns on concrete plinths in a structure line beside the main pipe rack, with ladders and platforms rising to the top, while its heaters stay at the edge of the unit away from leak sources. Open air disperses small leaks quickly, which is why the register classifies the area as Zone 2: gas appears only in abnormal conditions and briefly. The register gives gas group IIA and temperature class T3, so equipment must be at least EPL Gc with no surface above 200 °C. Non-sparking Ex ec or Ex nA designs are accepted in Zone 2, although many refineries specify IIC for all new equipment.",
    "تقع الوحدة في الهواء الطلق ضمن منطقة المعالجة المفتوحة، وأعمدتها على قواعد خرسانية في صف من الهياكل بجوار حامل الأنابيب الرئيسي، مع سلالم ومنصات ترتفع حتى القمة، بينما تبقى أفرانها على طرف الوحدة بعيدًا عن مصادر التسرب. يشتت الهواء الطلق التسربات الصغيرة بسرعة، ولهذا يصنف السجل المنطقة Zone 2: لا يظهر الغاز إلا في الظروف غير الطبيعية ولفترة قصيرة. ويحدد السجل مجموعة الغاز IIA وفئة الحرارة T3، فيجب أن تكون المعدات بمستوى EPL Gc على الأقل وألا يتجاوز أي سطح 200 °C. وتُقبل في Zone 2 التصاميم غير المولدة للشرر Ex ec أو Ex nA، مع أن كثيرًا من المصافي تشترط IIC لكل المعدات الجديدة."
   ],
   [
    "The register typically lists 70 local control stations, one beside each pump and air-cooler fan motor at grade so an operator can start and stop it within sight, plus 6 emergency stop stations at the column base and stair heads. Twenty power and 30 instrument junction boxes collect motor and signal cables on several platform levels. Six Ex distribution boards feed about 250 platform luminaires, 6 floodlights and 40 emergency escape lights, along with 20 socket outlets for maintenance tools. Some 3000 m of cable tray and 500 Ex cable glands carry and seal the cables, and 12 manual call points let anyone raise a fire alarm.",
    "يذكر السجل عادةً 70 محطة تحكم محلية، واحدة بجانب كل محرك مضخة ومروحة مبرد هوائي على مستوى الأرض ليتمكن المشغل من تشغيله وإيقافه وهو يراه، إضافة إلى 6 محطات إيقاف طارئ عند قاعدة العمود ورؤوس السلالم. وتجمع 20 علبة توصيل للقدرة و30 علبة توصيل للأجهزة كابلات المحركات والإشارات على عدة مستويات من المنصات. وتغذي 6 لوحات توزيع Ex نحو 250 كشاف إنارة للمنصات و6 كشافات غامرة و40 إنارة طوارئ وهروب، إضافة إلى 20 مقبسًا لأدوات الصيانة. وتحمل نحو 3000 متر من حوامل الكابلات و500 جلبة كابل Ex الكابلات وتحكم إغلاقها، وتتيح 12 نقطة إنذار يدوية لأي شخص إطلاق إنذار الحريق."
   ]
  ],
  "ex": [
   "For a supplier, the CDU/VDU is one of the largest single orders in the refinery: high counts of LCS, luminaires and glands, all for outdoor coastal service on tall structures. Offering IIC, T3-or-cooler items in corrosion-resistant enclosures lets one product range fit this unit and its hydrogen-service neighbours.",
   "بالنسبة للمورد، تعد وحدة CDU/VDU من أكبر الطلبيات المفردة في المصفاة: أعداد كبيرة من محطات LCS وكشافات الإنارة والجلبات، كلها للخدمة الخارجية الساحلية على هياكل مرتفعة. وتقديم بنود IIC بفئة T3 أو أبرد في أغلفة مقاومة للتآكل يجعل مجموعة منتجات واحدة تناسب هذه الوحدة والوحدات المجاورة العاملة بالهيدروجين."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-heater",
  "fac": "refinery",
  "unit": "heater",
  "track": "og",
  "t": [
   "The fired heaters, in depth",
   "الأفران النارية بالتفصيل"
  ],
  "lead": [
   "Fired heaters are the refinery's furnaces: they burn fuel gas or oil to bring process streams to the temperature that distillation and reactions need.",
   "الأفران النارية هي أفران المصفاة: تحرق غاز الوقود أو زيت الوقود لرفع تيارات المعالجة إلى الحرارة التي يحتاجها التقطير والتفاعلات."
  ],
  "p": [
   [
    "Fired heaters exist because most refinery processes need heat at temperatures that steam cannot reach. The crude column, the vacuum column and the reactors of the hydrotreating, cracking and reforming units all take a feed that must be hot, often partly vaporised, before it can be separated or reacted. A fired heater supplies that heat by burning fuel in a firebox and passing the process stream through steel tubes inside it. The register counts typically 4 of these heaters in a refinery, and each one sits at the head of the unit it serves, which makes it the energy source of the process area.",
    "توجد الأفران النارية لأن معظم عمليات المصفاة تحتاج حرارة بدرجات لا يستطيع البخار بلوغها. فعمود الخام والعمود الفراغي ومفاعلات وحدات المعالجة الهيدروجينية والتكسير والتهذيب كلها تستقبل لقيمًا يجب أن يكون ساخنًا، ومتبخرًا جزئيًا في الغالب، قبل فصله أو تفاعله. ويوفر الفرن الناري هذه الحرارة بحرق الوقود في حجرة احتراق وتمرير تيار المعالجة في أنابيب فولاذية داخلها. ويحصي السجل عادةً 4 أفران من هذا النوع في المصفاة، ويقع كل منها في مقدمة الوحدة التي يخدمها، مما يجعله مصدر الطاقة لمنطقة المعالجة."
   ],
   [
    "A heater is a steel box or vertical cylinder lined with refractory. The lower part, the radiant section, holds the burners and the tube coils that see the flame directly; above it, the convection section has more coils that pick up heat from the rising flue gas. Pilots and igniters light the burners, dampers set the draught, and forced and induced draft fans push combustion air in and pull flue gas out. An air preheater may recover heat from the flue gas before a stack carries it away. At grade, a burner management panel supervises the flames.",
    "الفرن صندوق فولاذي أو أسطوانة رأسية مبطنة بمادة حرارية. يضم الجزء السفلي، وهو قسم الإشعاع، الحوارق وملفات الأنابيب التي تواجه اللهب مباشرة، وفوقه قسم الحمل الحراري الذي يضم ملفات إضافية تلتقط الحرارة من غاز المداخن الصاعد. وتشعل الشعلات الدليلية والمشعلات الحوارق، وتضبط الخوانق السحب، وتدفع مراوح السحب القسري هواء الاحتراق إلى الداخل بينما تسحب مراوح السحب المستحث غاز المداخن إلى الخارج. وقد يستعيد مسخن الهواء المسبق الحرارة من غاز المداخن قبل أن تحمله المدخنة بعيدًا. وعلى مستوى الأرض تشرف لوحة إدارة الحوارق على اللهب."
   ],
   [
    "The heater works by radiation and convection. Fuel gas or fuel oil burns at the burners with air delivered by the forced draft fan, and the flame and hot refractory radiate heat to the tubes, where most of the duty is transferred. The flue gas then rises past the convection coils, giving up more heat, and leaves through the stack, drawn by the induced draft fan or by natural draught. Light-off follows a strict sequence: purge the firebox, prove the pilot, then open the main fuel. The burner management system closes the fuel valves at once if the flame scanners lose the flame.",
    "يعمل الفرن بالإشعاع والحمل الحراري. يحترق غاز الوقود أو زيت الوقود عند الحوارق بهواء تدفعه مروحة السحب القسري، ويشع اللهب والمادة الحرارية الساخنة الحرارة إلى الأنابيب، وهناك ينتقل معظم الحمل الحراري. ثم يصعد غاز المداخن مارًّا بملفات الحمل الحراري فيعطيها مزيدًا من الحرارة، ويخرج من المدخنة بسحب مروحة السحب المستحث أو بالسحب الطبيعي. ويتبع الإشعال تسلسلًا صارمًا: تطهير حجرة الاحتراق، ثم التحقق من الشعلة الدليلية، ثم فتح الوقود الرئيسي. ويغلق نظام إدارة الحوارق صمامات الوقود فورًا إذا فقدت كاشفات اللهب الشعلة."
   ],
   [
    "Process feed enters the coils from the unit each heater serves: crude from the preheat train of the Crude and vacuum distillation (CDU/VDU), and reactor feed from the Hydrotreaters (naphtha, kerosene, diesel), the Hydrocracker and the Catalytic reformer (CCR), where interheaters sit between the reactors. The heated stream returns to the same unit. Fuel gas comes from the refinery fuel gas system, combustion air is drawn from the atmosphere, and the flue gas leaves through the stack. Electrical power for the fans and the burner panel arrives from the Substations, control room and analyser houses.",
    "يدخل لقيم المعالجة إلى الملفات من الوحدة التي يخدمها كل فرن: الخام من سلسلة التسخين المسبق في وحدتي التقطير الجوي والفراغي (CDU/VDU)، ولقيم المفاعلات من وحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل) ووحدة التكسير الهيدروجيني ووحدة التهذيب الحفزي (CCR)، حيث توجد أفران بينية بين المفاعلات. ويعود التيار المسخّن إلى الوحدة نفسها. ويأتي غاز الوقود من شبكة غاز الوقود في المصفاة، ويُسحب هواء الاحتراق من الجو، ويخرج غاز المداخن عبر المدخنة. وتصل الكهرباء للمراوح ولوحة الحوارق من المحطات الفرعية وغرفة التحكم وبيوت أجهزة التحليل."
   ],
   [
    "Every distillation column and reactor depends on its heater to reach operating temperature, so a heater trip immediately stops the separation or reaction downstream of it. When the crude heater shuts down, the column cools, the cuts go off specification and the units behind the CDU lose feed. A reactor heater trip cuts the reaction and can force the unit into a controlled shutdown with hydrogen still circulating. Fuel efficiency also matters to the whole facility: the heaters burn refinery fuel, so how well they recover heat affects the plant's energy balance and emissions.",
    "يعتمد كل عمود تقطير وكل مفاعل على فرنه لبلوغ حرارة التشغيل، فيؤدي توقف الفرن فورًا إلى توقف الفصل أو التفاعل الذي يليه. فعندما يتوقف فرن الخام يبرد العمود وتخرج القطفات عن المواصفات وتفقد الوحدات التي تلي CDU لقيمها. ويوقف تعطل فرن المفاعل التفاعل وقد يجبر الوحدة على إيقاف مضبوط والهيدروجين لا يزال يدور فيها. وتهم كفاءة الوقود المنشأة كلها أيضًا: فالأفران تحرق وقود المصفاة، ومدى جودة استعادتها للحرارة يؤثر في ميزان الطاقة والانبعاثات."
   ],
   [
    "Heaters are placed at the edge of their unit, upwind and separated from leak sources such as pumps and flanges, because the open flame is itself an ignition source. For that reason, area classification is drawn around the firebox rather than through it, and the register classifies the surroundings as Zone 2, gas group IIA, T3. The forced and induced draft fans and the burner panel sit at grade in the open, so each item must at least meet EPL Gc. A flameproof Ex d enclosure, which contains any internal explosion and cools the escaping gas through its flame paths, is common for the burner panel.",
    "توضع الأفران على طرف وحدتها، في اتجاه الريح وبعيدًا عن مصادر التسرب مثل المضخات والشفاه، لأن اللهب المكشوف نفسه مصدر اشتعال. ولهذا يُرسم تصنيف المنطقة حول حجرة الاحتراق لا عبرها، ويصنف السجل المحيط Zone 2، ومجموعة الغاز IIA، وفئة الحرارة T3. وتقع مراوح السحب القسري والمستحث ولوحة الحوارق على مستوى الأرض في الهواء الطلق، فيجب أن يحقق كل بند مستوى EPL Gc على الأقل. ويشيع استخدام الغلاف المقاوم للهب Ex d للوحة الحوارق، وهو غلاف يحتوي أي انفجار داخلي ويبرّد الغاز المتسرب عبر مسارات اللهب فيه."
   ],
   [
    "The register typically gives 4 local control stations, one for each draft fan motor, and 2 multi-function control panels, such as the local burner panel with push buttons and lamps used for light-off. Two power junction boxes connect the fan motors and igniters, while 6 instrument junction boxes collect the flame scanners, tube skin thermocouples, oxygen analysers and draft transmitters. Twenty platform luminaires and 4 emergency escape lights light the burner floor and the stairs to the upper platforms, 2 socket outlets serve maintenance, and about 200 m of cable tray with 50 Ex cable glands complete the installation.",
    "يذكر السجل عادةً 4 محطات تحكم محلية، واحدة لكل محرك مروحة سحب، ولوحتي تحكم متعددتي الوظائف، مثل لوحة الحوارق المحلية بأزرار ومصابيح تُستخدم للإشعال. وتوصل علبتا توصيل للقدرة محركات المراوح والمشعلات، بينما تجمع 6 علب توصيل للأجهزة كاشفات اللهب والمزدوجات الحرارية على جدران الأنابيب ومحللات الأكسجين ومرسلات السحب. وتضيء 20 وحدة إنارة للمنصات و4 إنارات طوارئ وهروب أرضية الحوارق والسلالم المؤدية إلى المنصات العليا، ويخدم مقبسان أعمال الصيانة، وتكمل التركيب نحو 200 متر من حوامل الكابلات و50 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "Heater packages bring small but demanding orders: Ex d control panels with push buttons and lamps, fan LCS and instrument JBs that must cope with radiant heat near the firebox. A supplier who can confirm the T-class and the ambient temperature rating of each item has the advantage here.",
   "تأتي حزم الأفران بطلبيات صغيرة لكنها متطلبة: لوحات تحكم Ex d بأزرار ومصابيح، ومحطات LCS للمراوح، وعلب توصيل للأجهزة يجب أن تتحمل الحرارة المشعة قرب حجرة الاحتراق. والمورد القادر على تأكيد فئة الحرارة وتصنيف الحرارة المحيطة لكل بند يملك الأفضلية هنا."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-hdt",
  "fac": "refinery",
  "unit": "hdt",
  "track": "og",
  "t": [
   "The hydrotreaters, in depth",
   "وحدات المعالجة الهيدروجينية بالتفصيل"
  ],
  "lead": [
   "Hydrotreaters use hydrogen over a catalyst to strip sulfur from naphtha, kerosene and diesel, turning raw distillation cuts into clean fuels and protected reformer feed.",
   "تستخدم وحدات المعالجة الهيدروجينية الهيدروجين فوق محفز لنزع الكبريت من النافثا والكيروسين والديزل، فتحول قطفات التقطير الخام إلى وقود نظيف ولقيم آمن لوحدة التهذيب."
  ],
  "p": [
   [
    "Hydrotreaters are there because the naphtha, kerosene and diesel from the crude column still contain sulfur and nitrogen compounds. Burnt in engines, sulfur becomes sulfur oxides, and fuel standards therefore limit it strictly. Sulfur also poisons the platinum catalyst of the reformer, which is why the naphtha must be cleaned before it is reformed. The register counts typically 3 hydrotreaters in a refinery, one for each main cut. Each removes sulfur and nitrogen by reacting them with hydrogen, and together they form the core of the refinery's clean-fuel chain.",
    "توجد وحدات المعالجة الهيدروجينية لأن النافثا والكيروسين والديزل الخارجة من عمود الخام لا تزال تحتوي على مركبات الكبريت والنيتروجين. فعند احتراقه في المحركات يتحول الكبريت إلى أكاسيد الكبريت، ولذلك تحدّه مواصفات الوقود بصرامة. كما يسمم الكبريت محفز البلاتين في وحدة التهذيب، ولهذا يجب تنظيف النافثا قبل تهذيبها. ويحصي السجل عادةً 3 وحدات معالجة هيدروجينية في المصفاة، واحدة لكل قطفة رئيسية. وتزيل كل منها الكبريت والنيتروجين بتفاعلهما مع الهيدروجين، وتشكل معًا قلب سلسلة الوقود النظيف في المصفاة."
   ],
   [
    "Each hydrotreater is built around one or more fixed-bed reactors filled with catalyst. A feed heater brings the oil and hydrogen to reaction temperature, and feed/effluent exchangers recover heat from the hot reactor outlet. After the reactor, high-pressure separators split the hydrogen-rich gas from the liquid, a recycle gas compressor sends that gas back to the reactor, and make-up hydrogen compressors replace what is consumed. A stripper column at the end removes the dissolved hydrogen sulfide and light ends, and pumps, reflux drums and air coolers complete the unit.",
    "تُبنى كل وحدة معالجة هيدروجينية حول مفاعل أو أكثر ذي طبقة ثابتة مملوءة بالمحفز. يرفع فرن اللقيم الزيت والهيدروجين إلى حرارة التفاعل، وتستعيد مبادلات اللقيم والخارج الحرارة من مخرج المفاعل الساخن. وبعد المفاعل تفصل فواصل الضغط العالي الغاز الغني بالهيدروجين عن السائل، ويعيد ضاغط غاز التدوير هذا الغاز إلى المفاعل، وتعوض ضواغط الهيدروجين التكميلي ما يُستهلك. وفي النهاية يزيل عمود التجريد كبريتيد الهيدروجين المذاب والمكونات الخفيفة، وتكمل الوحدةَ المضخاتُ وأوعية الارتجاع والمبردات الهوائية."
   ],
   [
    "Hydrodesulfurization takes place in the reactor at about 300 to 400 °C and at roughly 30 to 130 atmospheres. Over a catalyst of cobalt and molybdenum on alumina, or nickel and molybdenum for difficult feeds, hydrogen breaks the sulfur out of the oil molecules and releases it as hydrogen sulfide gas. The effluent is cooled and separated, and the recycle gas passes through an amine contactor that removes hydrogen sulfide before the gas returns to the reactor. In the stripper, heat drives off the remaining light gases, and the clean product leaves from the bottom.",
    "تجري إزالة الكبريت بالهيدروجين في المفاعل عند نحو 300 إلى 400 °C وضغط يقارب 30 إلى 130 ضغطًا جويًا. فوق محفز من الكوبالت والموليبدنوم على الألومينا، أو النيكل والموليبدنوم للقيم الصعب، يفصل الهيدروجين الكبريت عن جزيئات الزيت ويطلقه غازَ كبريتيد الهيدروجين. ثم يُبرّد الخارج ويُفصل، ويمر غاز التدوير عبر برج تلامس بالأمين يزيل كبريتيد الهيدروجين قبل عودة الغاز إلى المفاعل. وفي عمود التجريد تطرد الحرارة ما تبقى من الغازات الخفيفة، ويخرج المنتج النظيف من القاع."
   ],
   [
    "Raw naphtha, kerosene and diesel arrive from the Crude and vacuum distillation (CDU/VDU), and the reaction heat comes from the Fired heaters. Hydrogen is supplied by the Catalytic reformer (CCR) and the Hydrogen plant (SMR). Treated naphtha goes to the Catalytic reformer (CCR), while treated kerosene and diesel go to Offsites: tankage, blending and loading for blending into jet fuel and road diesel. Sour gas and sour water are sent to the Sulfur complex (amine, SWS, SRU), cooling is done in the Main pipe racks and air coolers, and relief valves discharge to the Flare network.",
    "تصل النافثا والكيروسين والديزل الخام من وحدتي التقطير الجوي والفراغي (CDU/VDU)، وتأتي حرارة التفاعل من الأفران النارية. ويوفر الهيدروجينَ كلٌّ من وحدة التهذيب الحفزي (CCR) ومصنع الهيدروجين (SMR). وتذهب النافثا المعالجة إلى وحدة التهذيب الحفزي (CCR)، بينما يذهب الكيروسين والديزل المعالجان إلى المرافق الخارجية: الخزانات والخلط والتحميل لخلطهما في وقود الطائرات وديزل السيارات. ويُرسل الغاز الحامض والمياه الحامضة إلى مجمع الكبريت (الأمين، SWS، SRU)، ويجري التبريد في حوامل الأنابيب الرئيسية والمبردات الهوائية، وتصرف صمامات التنفيس إلى شبكة الشعلة."
   ],
   [
    "The hydrotreaters decide whether the refinery can sell its middle distillates at all, since untreated kerosene and diesel would fail sulfur limits. They also protect the reformer: without clean naphtha its platinum catalyst would be poisoned. If a hydrotreater stops, its raw cut must go to tank, the reformer loses feed or the blending area loses a component, and the refinery may have to cut crude rate. The unit in turn sends hydrogen sulfide to the sulfur complex, which is how the sulfur removed from the fuels ends up as elemental sulfur instead of in the air.",
    "تقرر وحدات المعالجة الهيدروجينية ما إذا كانت المصفاة تستطيع بيع مقطراتها الوسطى أصلًا، لأن الكيروسين والديزل غير المعالجين سيخالفان حدود الكبريت. كما تحمي وحدة التهذيب: فمن دون نافثا نظيفة سيتسمم محفز البلاتين فيها. وإذا توقفت إحدى هذه الوحدات، يجب إرسال قطفتها الخام إلى الخزان، فتفقد وحدة التهذيب لقيمها أو تفقد منطقة الخلط أحد مكوناتها، وقد تضطر المصفاة إلى خفض معدل الخام. وترسل الوحدة بدورها كبريتيد الهيدروجين إلى مجمع الكبريت، وهكذا ينتهي الكبريت المنزوع من الوقود كبريتًا عنصريًا بدل أن ينطلق في الهواء."
   ],
   [
    "The hydrotreaters stand outdoors in the process area, their reactors and columns on plinths along the pipe rack with platforms at several levels and the compressors under a shelter or in the open. The register classifies the area as Zone 2 but gives gas group IIC because of hydrogen, which belongs to IIC, the most severe gas group; a flameproof enclosure for IIC needs tighter flame paths than one for IIA. With T3, no surface may exceed 200 °C. Equipment must be at least EPL Gc and marked IIC: an increased-safety Ex e enclosure, built so that no sparks or hot spots form, or an Ex d enclosure designed for IIC, is typical.",
    "تقع وحدات المعالجة الهيدروجينية في الهواء الطلق ضمن منطقة المعالجة، ومفاعلاتها وأعمدتها على قواعد بمحاذاة حامل الأنابيب مع منصات على عدة مستويات، والضواغط تحت مظلة أو في العراء. ويصنف السجل المنطقة Zone 2 لكنه يحدد مجموعة الغاز IIC بسبب الهيدروجين الذي ينتمي إلى IIC، أشد مجموعات الغاز خطورة؛ فالغلاف المقاوم للهب المصمم لـ IIC يحتاج مسارات لهب أضيق من المصمم لـ IIA. ومع T3 لا يجوز أن يتجاوز أي سطح 200 °C. ويجب أن تكون المعدات بمستوى EPL Gc على الأقل وموسومة IIC: والمعتاد غلاف السلامة المعززة Ex e المصنوع بحيث لا تتكون شرارات أو نقاط ساخنة، أو غلاف Ex d مصمم لـ IIC."
   ],
   [
    "The register typically lists 30 local control stations at the pump and fan motors and 4 emergency stop stations at the base of the structure and the stair heads. Ten power junction boxes feed the motors, and 16 instrument junction boxes on the platforms gather the reactor bed thermocouples, pressure transmitters and level signals. Three Ex distribution boards serve about 120 platform luminaires, 20 emergency escape lights and 10 socket outlets used during catalyst changes. Roughly 1500 m of cable tray and 250 Ex cable glands complete the list, all of it marked IIC because of the hydrogen.",
    "يذكر السجل عادةً 30 محطة تحكم محلية عند محركات المضخات والمراوح و4 محطات إيقاف طارئ عند قاعدة الهيكل ورؤوس السلالم. وتغذي 10 علب توصيل للقدرة المحركات، وتجمع 16 علبة توصيل للأجهزة على المنصات إشارات المزدوجات الحرارية لطبقات المفاعل ومرسلات الضغط والمستوى. وتخدم 3 لوحات توزيع Ex نحو 120 وحدة إنارة للمنصات و20 إنارة طوارئ وهروب و10 مقابس تُستخدم أثناء تغيير المحفز. وتكمل القائمةَ نحو 1500 متر من حوامل الكابلات و250 جلبة كابل Ex، وكلها موسومة IIC بسبب الهيدروجين."
   ]
  ],
  "ex": [
   "Every item sold into a hydrotreater must be marked IIC, which rules out IIA and IIB ranges at once. A supplier with a full IIC catalogue of stations, junction boxes and luminaires can quote the whole unit and also the other hydrogen units of the same refinery.",
   "يجب أن يكون كل بند يُباع لوحدة معالجة هيدروجينية موسومًا IIC، مما يستبعد مجموعات IIA وIIB فورًا. والمورد الذي يملك كتالوجًا كاملًا من محطات وعلب توصيل وكشافات إنارة بتصنيف IIC يستطيع تقديم عرض للوحدة كلها وللوحدات الهيدروجينية الأخرى في المصفاة نفسها."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-hcu",
  "fac": "refinery",
  "unit": "hcu",
  "track": "og",
  "t": [
   "The hydrocracker, in depth",
   "وحدة التكسير الهيدروجيني بالتفصيل"
  ],
  "lead": [
   "The hydrocracker breaks heavy gas oil into diesel and jet fuel under hydrogen at very high pressure, making it the refinery's main producer of clean middle distillates.",
   "تكسر وحدة التكسير الهيدروجيني زيت الغاز الثقيل إلى ديزل ووقود طائرات تحت الهيدروجين وبضغط عالٍ جدًا، مما يجعلها المنتج الرئيسي للمقطرات الوسطى النظيفة في المصفاة."
  ],
  "p": [
   [
    "The hydrocracker is there to turn heavy vacuum gas oil, which has little value on its own, into light, clean products. Its main outputs are jet fuel and diesel, together with low-sulfur naphtha and LPG, so it suits markets where demand for middle distillates is high. Because hydrogen saturates the molecules as they crack, the products come out very low in sulfur, with a target of 10 ppm or lower, and they are chemically stable. The register counts typically 1 hydrocracker in a refinery, and it is one of the largest users of hydrogen on site.",
    "توجد وحدة التكسير الهيدروجيني لتحويل زيت الغاز الفراغي الثقيل، القليل القيمة بذاته، إلى منتجات خفيفة ونظيفة. ومخرجاتها الرئيسية وقود الطائرات والديزل، مع نافثا منخفضة الكبريت وغاز البترول المسال، فهي تناسب الأسواق التي يرتفع فيها الطلب على المقطرات الوسطى. ولأن الهيدروجين يشبع الجزيئات أثناء تكسرها، تخرج المنتجات منخفضة الكبريت جدًا، بهدف 10 ppm أو أقل، ومستقرة كيميائيًا. ويحصي السجل عادةً وحدة تكسير هيدروجيني واحدة في المصفاة، وهي من أكبر مستهلكي الهيدروجين في الموقع."
   ],
   [
    "The heart of the unit is a set of thick-walled reactors which the register says run at 150 to 200 bar. A feed heater and large feed/effluent exchangers bring the oil and hydrogen to temperature, and high-pressure and low-pressure separators recover the hydrogen after the reactors. Recycle and make-up compressors, which the register places in a compressor house, keep hydrogen circulating at reactor pressure. A fractionation section with its own columns, reboilers, condensers and pumps then splits the reactor product into gas, naphtha, kerosene and diesel.",
    "قلب الوحدة مجموعة من المفاعلات سميكة الجدران يذكر السجل أنها تعمل بضغط 150 إلى 200 bar. يرفع فرن اللقيم ومبادلات كبيرة بين اللقيم والخارج حرارةَ الزيت والهيدروجين، وتستعيد فواصل الضغط العالي والمنخفض الهيدروجين بعد المفاعلات. وتُبقي ضواغط التدوير والضواغط التكميلية، التي يضعها السجل في بيت للضواغط، الهيدروجين في دوران عند ضغط المفاعل. ثم يقسم قسم التجزئة، بأعمدته وغلاياته ومكثفاته ومضخاته، ناتج المفاعل إلى غاز ونافثا وكيروسين وديزل."
   ],
   [
    "Hydrocracking combines two jobs on a bifunctional catalyst. The feed is first hydrotreated to remove sulfur and nitrogen that would harm the cracking catalyst. In the cracking beds, the catalyst breaks long chains into shorter ones while hydrogen is added to the broken ends and to aromatics, so the products are saturated rather than unstable. The reactions release heat, so cold hydrogen is injected between catalyst beds to hold the temperature in check. After the reactors the effluent is cooled, the hydrogen is separated and recycled, and the liquid goes to the fractionator to be cut into products.",
    "يجمع التكسير الهيدروجيني مهمتين على محفز ثنائي الوظيفة. يُعالج اللقيم هيدروجينيًا أولًا لإزالة الكبريت والنيتروجين اللذين يضران بمحفز التكسير. وفي طبقات التكسير يكسر المحفز السلاسل الطويلة إلى أقصر بينما يُضاف الهيدروجين إلى الأطراف المكسورة وإلى المركبات العطرية، فتخرج المنتجات مشبعة لا غير مستقرة. وتطلق التفاعلات حرارة، ولذلك يُحقن هيدروجين بارد بين طبقات المحفز لضبط الحرارة. وبعد المفاعلات يُبرّد الخارج ويُفصل الهيدروجين ويُعاد تدويره، ويذهب السائل إلى عمود التجزئة ليُقسم إلى منتجات."
   ],
   [
    "Vacuum gas oil arrives from the Crude and vacuum distillation (CDU/VDU), and the feed heaters among the Fired heaters supply the reaction heat. Make-up hydrogen comes from the Hydrogen plant (SMR) and the Catalytic reformer (CCR). Diesel, jet fuel and naphtha leave for Offsites: tankage, blending and loading. Gas rich in hydrogen sulfide and sour water go to the Sulfur complex (amine, SWS, SRU). Cooling is done by the Main pipe racks and air coolers and by cooling water from the Cooling tower and utilities, and depressuring and relief go to the Flare network.",
    "يصل زيت الغاز الفراغي من وحدتي التقطير الجوي والفراغي (CDU/VDU)، وتوفر أفران اللقيم ضمن الأفران النارية حرارة التفاعل. ويأتي الهيدروجين التكميلي من مصنع الهيدروجين (SMR) ووحدة التهذيب الحفزي (CCR). ويخرج الديزل ووقود الطائرات والنافثا إلى المرافق الخارجية: الخزانات والخلط والتحميل. ويذهب الغاز الغني بكبريتيد الهيدروجين والمياه الحامضة إلى مجمع الكبريت (الأمين، SWS، SRU). ويجري التبريد بحوامل الأنابيب الرئيسية والمبردات الهوائية وبمياه التبريد من برج التبريد والمرافق، ويذهب تخفيض الضغط والتنفيس إلى شبكة الشعلة."
   ],
   [
    "As the main source of high-quality diesel and jet fuel, the hydrocracker strongly shapes the refinery's product slate and margins. It also draws on hydrogen produced elsewhere, which ties it closely to the hydrogen plant and the reformer: if hydrogen falls short, the hydrocracker must slow down. When the unit stops, vacuum gas oil backs up into tankage or must be diverted to the FCC, middle distillate production falls and the blending area loses its cleanest components. A sudden trip also means emergency depressuring of a high-pressure hydrogen system to the flare.",
    "بصفتها المصدر الرئيسي للديزل ووقود الطائرات عالي الجودة، تؤثر وحدة التكسير الهيدروجيني بقوة في تشكيلة منتجات المصفاة وهوامش ربحها. وهي تعتمد أيضًا على هيدروجين يُنتج في مكان آخر، مما يربطها ارتباطًا وثيقًا بمصنع الهيدروجين ووحدة التهذيب: فإذا نقص الهيدروجين وجب عليها أن تبطئ. وعندما تتوقف الوحدة، يتراكم زيت الغاز الفراغي في الخزانات أو يجب تحويله إلى FCC، فينخفض إنتاج المقطرات الوسطى وتفقد منطقة الخلط أنظف مكوناتها. ويعني التوقف المفاجئ أيضًا تخفيضًا طارئًا لضغط منظومة هيدروجين عالية الضغط نحو الشعلة."
   ],
   [
    "The hydrocracker sits outdoors in the process area, with its reactors on heavy foundations, the fractionation columns along the pipe rack and the compressors in their compressor house. The register gives Zone 2, gas group IIC and T3: hydrogen at very high pressure is present throughout, and although open air dilutes small leaks quickly, every electrical item must still be at least EPL Gc and suited to IIC. Hydrogen is lighter than air, so ventilation under the compressor house roof matters. Non-sparking Ex ec or Ex nA items are acceptable in Zone 2, while Ex d and Ex e equipment is chosen where a higher level of protection is preferred.",
    "تقع وحدة التكسير الهيدروجيني في الهواء الطلق ضمن منطقة المعالجة، ومفاعلاتها على أساسات ثقيلة وأعمدة التجزئة بمحاذاة حامل الأنابيب والضواغط في بيتها. ويحدد السجل Zone 2 ومجموعة الغاز IIC وفئة الحرارة T3: فالهيدروجين بضغط عالٍ جدًا موجود في كل أرجائها، ومع أن الهواء الطلق يخفف التسربات الصغيرة بسرعة، يجب أن يكون كل بند كهربائي بمستوى EPL Gc على الأقل ومناسبًا لـ IIC. والهيدروجين أخف من الهواء، لذا تهم التهوية تحت سقف بيت الضواغط. وتُقبل في Zone 2 البنود غير المولدة للشرر Ex ec أو Ex nA، بينما تُختار معدات Ex d وEx e حيث يُفضَّل مستوى حماية أعلى."
   ],
   [
    "The register typically lists 50 local control stations, one at each pump, fan and auxiliary motor, and 6 emergency stop stations at the unit edges and stair heads. Sixteen power junction boxes and 24 instrument junction boxes connect motors, reactor thermocouples and pressure instruments on many platform levels. Five Ex distribution boards feed about 200 luminaires, 30 emergency escape lights and 16 socket outlets. Cable runs are long on a unit of this size, so the list includes about 2500 m of cable tray and 400 Ex cable glands, all for IIC service.",
    "يذكر السجل عادةً 50 محطة تحكم محلية، واحدة عند كل محرك مضخة ومروحة ومحرك مساعد، و6 محطات إيقاف طارئ عند أطراف الوحدة ورؤوس السلالم. وتوصل 16 علبة توصيل للقدرة و24 علبة توصيل للأجهزة المحركات والمزدوجات الحرارية للمفاعلات وأجهزة الضغط على مستويات كثيرة من المنصات. وتغذي 5 لوحات توزيع Ex نحو 200 وحدة إنارة و30 إنارة طوارئ وهروب و16 مقبسًا. ومسارات الكابلات طويلة في وحدة بهذا الحجم، لذا تشمل القائمة نحو 2500 متر من حوامل الكابلات و400 جلبة كابل Ex، كلها لخدمة IIC."
   ]
  ],
  "ex": [
   "The hydrocracker is a large IIC order on a single unit, and its high-pressure hydrogen makes buyers cautious about certification and documentation. Complete certificates and IIC marking on every station, box and fitting are what get a supplier onto the vendor list.",
   "وحدة التكسير الهيدروجيني طلبية IIC كبيرة في وحدة واحدة، ويجعل الهيدروجين عالي الضغط فيها المشترين حذرين بشأن الشهادات والوثائق. والشهادات الكاملة ووسم IIC على كل محطة وعلبة وتجهيزة هي ما يُدخل المورد قائمة الموردين المعتمدين."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-fcc",
  "fac": "refinery",
  "unit": "fcc",
  "track": "og",
  "t": [
   "The fluid catalytic cracker (FCC), in depth",
   "وحدة التكسير الحفزي المائع (FCC) بالتفصيل"
  ],
  "lead": [
   "The FCC cracks heavy gas oil over a circulating hot catalyst into gasoline and propylene-rich LPG, on one of the tallest structures in the refinery and with one of its largest motors.",
   "تكسر وحدة FCC زيت الغاز الثقيل فوق محفز ساخن دائر لتنتج البنزين وغاز البترول المسال الغني بالبروبيلين، على أحد أعلى الهياكل في المصفاة ومع أحد أكبر محركاتها."
  ],
  "p": [
   [
    "The fluid catalytic cracker turns heavy gas oil, a cut with little direct value, into high-octane gasoline blendstock and light olefins. Its gas concentration section produces propylene-rich LPG, which a petrochemical complex can use as feedstock. Unlike the hydrocracker it needs no hydrogen; instead it breaks molecules on a hot, powdered catalyst and burns off the coke that forms. The register counts typically 1 FCC per refinery. In a refinery aimed at gasoline it is the main conversion unit and the reason the heavy end of the barrel can be sold as light products.",
    "تحول وحدة التكسير الحفزي المائع زيت الغاز الثقيل، وهو قطفة قليلة القيمة المباشرة، إلى مكون خلط للبنزين عالي الأوكتان وأوليفينات خفيفة. وينتج قسم تركيز الغاز فيها غاز بترول مسالًا غنيًا بالبروبيلين يمكن لمجمع بتروكيماويات استخدامه لقيمًا. وعلى عكس وحدة التكسير الهيدروجيني لا تحتاج إلى هيدروجين، بل تكسر الجزيئات على محفز ساخن على شكل مسحوق وتحرق فحم الكوك المتكون عليه. ويحصي السجل عادةً وحدة FCC واحدة في المصفاة. وفي مصفاة موجهة لإنتاج البنزين تكون وحدة التحويل الرئيسية والسبب في إمكان بيع الطرف الثقيل من البرميل منتجاتٍ خفيفة."
   ],
   [
    "The FCC is built around a reactor-regenerator structure that the register gives as 60 to 80 m high. The riser, a vertical pipe where oil and catalyst meet, leads to the reactor vessel with its cyclones and stripper, and the regenerator beside it burns coke off the spent catalyst. A main air blower, often over 20 MW according to the register, supplies the regenerator air. Downstream stand the main fractionator, a wet gas compressor and a gas concentration unit, together with flue gas equipment such as cyclones, a CO boiler and an electrostatic precipitator.",
    "تُبنى وحدة FCC حول هيكل المفاعل والمجدد الذي يحدد السجل ارتفاعه بين 60 و80 مترًا. يقود الصاعد، وهو أنبوب رأسي يلتقي فيه الزيت والمحفز، إلى وعاء المفاعل بإعصارياته وقسم التجريد، ويحرق المجدد المجاور الكوك عن المحفز المستهلك. وتوفر نافخة الهواء الرئيسية، التي تتجاوز قدرتها غالبًا 20 MW وفق السجل، هواء المجدد. وبعد ذلك يأتي عمود التجزئة الرئيسي وضاغط الغاز الرطب ووحدة تركيز الغاز، إلى جانب معدات غاز المداخن مثل الإعصاريات وغلاية CO والمرسب الكهروستاتيكي."
   ],
   [
    "Hot regenerated catalyst, a fine zeolite powder, meets preheated feed at the bottom of the riser. The oil vaporises and cracks as the mixture rushes upward, with a contact time of only 2 to 4 seconds, and the reactor outlet runs at about 535 °C. Cyclones separate the catalyst from the cracked vapour, which goes to the main fractionator. The spent catalyst, coated with coke, flows to the regenerator, where air burns the coke at about 715 °C. That combustion reheats the catalyst, which returns to the riser carrying the heat needed for the next pass.",
    "يلتقي المحفز المجدد الساخن، وهو مسحوق زيوليت ناعم، باللقيم المسخّن مسبقًا عند أسفل الصاعد. يتبخر الزيت ويتكسر بينما يندفع الخليط إلى الأعلى، بزمن تلامس لا يتجاوز 2 إلى 4 ثوانٍ، ويعمل مخرج المفاعل عند نحو 535 °C. وتفصل الإعصاريات المحفز عن البخار المتكسر الذي يذهب إلى عمود التجزئة الرئيسي. ويتدفق المحفز المستهلك المغطى بالكوك إلى المجدد، حيث يحرق الهواء الكوك عند نحو 715 °C. ويعيد هذا الاحتراق تسخين المحفز، فيعود إلى الصاعد حاملًا الحرارة اللازمة للدورة التالية."
   ],
   [
    "Gas oil feed comes from the Crude and vacuum distillation (CDU/VDU), and the unit can also take streams diverted from the Hydrocracker. Cracked naphtha goes to Offsites: tankage, blending and loading for gasoline blending, and light cycle oil may go to the Hydrotreaters (naphtha, kerosene, diesel). The gas concentration unit sends LPG rich in propylene toward tankage and the petrochemical market. Sour gas and sour water go to the Sulfur complex (amine, SWS, SRU), cooling is done by the Main pipe racks and air coolers and the Cooling tower and utilities, and relief is routed to the Flare network.",
    "يأتي لقيم زيت الغاز من وحدتي التقطير الجوي والفراغي (CDU/VDU)، ويمكن للوحدة أيضًا استقبال تيارات محولة من وحدة التكسير الهيدروجيني. وتذهب النافثا المتكسرة إلى المرافق الخارجية: الخزانات والخلط والتحميل لخلط البنزين، وقد يذهب زيت الدورة الخفيف إلى وحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل). وترسل وحدة تركيز الغاز غاز البترول المسال الغني بالبروبيلين نحو الخزانات وسوق البتروكيماويات. ويذهب الغاز الحامض والمياه الحامضة إلى مجمع الكبريت (الأمين، SWS، SRU)، ويجري التبريد بحوامل الأنابيب الرئيسية والمبردات الهوائية وبرج التبريد والمرافق، ويوجَّه التنفيس إلى شبكة الشعلة."
   ],
   [
    "The FCC is often the largest gasoline source in the refinery, so its availability directly sets how much gasoline the blending area can make. Its LPG and propylene feed downstream customers, and its flue gas heat can raise steam for the utilities through the CO boiler. If the FCC stops, gas oil has to be stored or sent to the hydrocracker if capacity allows, gasoline output drops and the gas plant behind it falls idle. A trip of the main air blower is especially serious, because without air the regenerator cannot burn coke and the whole unit must shut down.",
    "كثيرًا ما تكون وحدة FCC أكبر مصدر للبنزين في المصفاة، فتحدد جاهزيتها مباشرة كمية البنزين التي تستطيع منطقة الخلط إنتاجها. ويغذي غاز البترول المسال والبروبيلين منها العملاء في المراحل اللاحقة، ويمكن لحرارة غاز مداخنها توليد البخار للمرافق عبر غلاية CO. وإذا توقفت FCC وجب تخزين زيت الغاز أو إرساله إلى وحدة التكسير الهيدروجيني إن سمحت طاقتها، فينخفض إنتاج البنزين وتتعطل وحدة الغاز التي تليها. ويعد توقف نافخة الهواء الرئيسية خطيرًا بشكل خاص، لأن المجدد لا يستطيع حرق الكوك من دون هواء فيجب إيقاف الوحدة كلها."
   ],
   [
    "The unit stands outdoors in the process area, its tall structure carrying platforms at many levels, with the blower and compressors at grade. The register classifies it as Zone 2, gas group IIB and T3. Cracked gases contain olefins such as ethylene, the representative IIB gas, which helps explain why the group is higher than for straight-run units. Equipment must reach at least EPL Gc and be IIB or IIC, and T3 keeps surfaces below 200 °C; many refineries simply apply IIC to avoid mixing ranges. Instruments often use intrinsically safe Ex i circuits, which limit electrical energy so that no spark can ignite gas.",
    "تقع الوحدة في الهواء الطلق ضمن منطقة المعالجة، ويحمل هيكلها المرتفع منصات على مستويات كثيرة، بينما تقع النافخة والضواغط على مستوى الأرض. ويصنفها السجل Zone 2، ومجموعة الغاز IIB، وفئة الحرارة T3. فالغازات المتكسرة تحتوي على أوليفينات مثل الإيثيلين، وهو الغاز الممثل لمجموعة IIB، وهذا يساعد على تفسير ارتفاع المجموعة مقارنة بوحدات التقطير المباشر. ويجب أن تبلغ المعدات مستوى EPL Gc على الأقل وأن تكون IIB أو IIC، وتُبقي T3 الأسطح دون 200 °C، وكثير من المصافي تطبق IIC ببساطة لتجنب خلط المجموعات. وتستخدم الأجهزة غالبًا دوائر آمنة ذاتيًا Ex i تحد الطاقة الكهربائية بحيث لا تستطيع أي شرارة إشعال الغاز."
   ],
   [
    "The register typically lists 60 local control stations for pumps and fans and 6 emergency stop stations placed at grade and on the stair heads of the structure. Eighteen power junction boxes and 28 instrument junction boxes serve motors and the many temperature, pressure and catalyst-level instruments spread over the structure. Six Ex distribution boards feed around 260 platform luminaires and 40 emergency escape lights, which are vital for leaving a tall structure in a blackout, plus 18 socket outlets. The cable list is long: about 3000 m of cable tray and 450 Ex cable glands.",
    "يذكر السجل عادةً 60 محطة تحكم محلية للمضخات والمراوح و6 محطات إيقاف طارئ على مستوى الأرض وعند رؤوس سلالم الهيكل. وتخدم 18 علبة توصيل للقدرة و28 علبة توصيل للأجهزة المحركاتِ وأجهزة الحرارة والضغط ومستوى المحفز الكثيرة الموزعة على الهيكل. وتغذي 6 لوحات توزيع Ex نحو 260 وحدة إنارة للمنصات و40 إنارة طوارئ وهروب، وهي حيوية لمغادرة هيكل مرتفع أثناء انقطاع الكهرباء، إضافة إلى 18 مقبسًا. وقائمة الكابلات طويلة: نحو 3000 متر من حوامل الكابلات و450 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "The FCC is a lighting and climbing job as much as a motor job: hundreds of platform luminaires and escape lights on a structure of 60 to 80 m. Products that are easy to mount and maintain at height, and rated at least IIB T3, suit this unit.",
   "وحدة FCC عمل إنارة وتسلق بقدر ما هي عمل محركات: مئات من وحدات إنارة المنصات وإنارات الهروب على هيكل ارتفاعه 60 إلى 80 مترًا. والمنتجات السهلة التركيب والصيانة على الارتفاع، والمصنفة IIB T3 على الأقل، تناسب هذه الوحدة."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-ccr",
  "fac": "refinery",
  "unit": "ccr",
  "track": "og",
  "t": [
   "The catalytic reformer (CCR), in depth",
   "وحدة التهذيب الحفزي (CCR) بالتفصيل"
  ],
  "lead": [
   "The catalytic reformer upgrades heavy naphtha into high-octane reformate and, as a by-product, supplies hydrogen to the refinery's hydroprocessing units.",
   "ترفع وحدة التهذيب الحفزي جودة النافثا الثقيلة إلى مُهذَّب عالي الأوكتان، وتوفر كمنتج ثانوي الهيدروجين لوحدات المعالجة الهيدروجينية في المصفاة."
  ],
  "p": [
   [
    "The catalytic reformer exists because straight-run heavy naphtha has too low an octane number to be blended into gasoline. By reshaping its molecules into aromatics and other high-octane forms, the reformer makes reformate, a high-octane gasoline component. The same reactions release hydrogen, which the refinery uses in its hydrotreaters and hydrocracker. The register counts typically 1 reformer per refinery, of the continuous catalyst regeneration (CCR) type, which can run for long periods without stopping to regenerate its catalyst.",
    "توجد وحدة التهذيب الحفزي لأن النافثا الثقيلة الناتجة من التقطير المباشر ذات رقم أوكتان منخفض جدًا لا يسمح بخلطها في البنزين. وبإعادة تشكيل جزيئاتها إلى مركبات عطرية وأشكال أخرى عالية الأوكتان، تنتج الوحدة المُهذَّب، وهو مكون بنزين عالي الأوكتان. وتطلق التفاعلات نفسها الهيدروجين الذي تستخدمه المصفاة في وحدات المعالجة الهيدروجينية ووحدة التكسير الهيدروجيني. ويحصي السجل عادةً وحدة تهذيب واحدة في المصفاة، من نوع التجديد المستمر للمحفز (CCR)، الذي يمكنه العمل فترات طويلة دون توقف لتجديد المحفز."
   ],
   [
    "The register describes stacked reactors with interheaters between them, a continuous catalyst regeneration section and a net-gas compressor that exports hydrogen. The catalyst moves slowly down through the stacked reactors and is lifted to a separate regenerator and back. Because the reactions absorb heat, a fired interheater reheats the stream before each reactor. After the last reactor come a feed/effluent exchanger, a separator, a recycle compressor, the net-gas compressor and a stabiliser column that removes light gases from the reformate.",
    "يصف السجل مفاعلات متراصة فوق بعضها مع أفران بينية بينها، وقسمًا للتجديد المستمر للمحفز، وضاغط الغاز الصافي الذي يصدّر الهيدروجين. يتحرك المحفز ببطء نزولًا عبر المفاعلات المتراصة ثم يُرفع إلى مجدد منفصل ويعود. ولأن التفاعلات تمتص الحرارة، يعيد فرن بيني ناري تسخين التيار قبل كل مفاعل. وبعد المفاعل الأخير يأتي مبادل اللقيم والخارج، ثم الفاصل، وضاغط التدوير، وضاغط الغاز الصافي، وعمود التثبيت الذي يزيل الغازات الخفيفة من المُهذَّب."
   ],
   [
    "Reforming takes place over a platinum-based catalyst, often with rhenium, at about 495 to 525 °C and 5 to 45 atmospheres. Naphthenes lose hydrogen and become aromatics, and paraffins are rearranged or closed into rings, which raises the octane number. These reactions absorb heat, so the temperature drops across each reactor and the interheaters restore it. Coke slowly builds up on the catalyst; in a CCR unit part of the catalyst is withdrawn continuously, the coke is burnt off and the catalyst is returned, so the unit never has to stop for regeneration.",
    "يجري التهذيب فوق محفز أساسه البلاتين، غالبًا مع الرينيوم، عند نحو 495 إلى 525 °C وضغط 5 إلى 45 ضغطًا جويًا. تفقد النفثينات الهيدروجين وتتحول إلى مركبات عطرية، وتُعاد ترتيب البارافينات أو تُغلق في حلقات، فيرتفع رقم الأوكتان. وهذه التفاعلات ماصة للحرارة، فتنخفض الحرارة عبر كل مفاعل وتعيدها الأفران البينية. ويتراكم الكوك ببطء على المحفز، وفي وحدة CCR يُسحب جزء من المحفز باستمرار ويُحرق الكوك عنه ثم يُعاد، فلا تحتاج الوحدة إلى التوقف للتجديد."
   ],
   [
    "Feed is hydrotreated heavy naphtha from the Hydrotreaters (naphtha, kerosene, diesel); the raw naphtha originally comes from the Crude and vacuum distillation (CDU/VDU). The interheaters belong to the Fired heaters. Reformate leaves for Offsites: tankage, blending and loading, where it is blended into gasoline, and the net hydrogen goes back to the Hydrotreaters (naphtha, kerosene, diesel) and on to the Hydrocracker. Light gases go to gas processing and fuel gas, cooling is shared with the Main pipe racks and air coolers, and relief goes to the Flare network.",
    "اللقيم نافثا ثقيلة معالجة هيدروجينيًا من وحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل)، وأصل النافثا الخام وحدتا التقطير الجوي والفراغي (CDU/VDU). وتنتمي الأفران البينية إلى الأفران النارية. ويخرج المُهذَّب إلى المرافق الخارجية: الخزانات والخلط والتحميل حيث يُخلط في البنزين، ويعود الهيدروجين الصافي إلى وحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل) ويذهب أيضًا إلى وحدة التكسير الهيدروجيني. وتذهب الغازات الخفيفة إلى معالجة الغاز وغاز الوقود، ويُتقاسم التبريد مع حوامل الأنابيب الرئيسية والمبردات الهوائية، ويذهب التنفيس إلى شبكة الشعلة."
   ],
   [
    "The reformer supports two chains at once. In the gasoline chain it provides the octane that lets lower-octane streams be blended into saleable fuel. In the hydrogen chain it feeds the hydrotreaters and the hydrocracker, while the hydrogen plant makes the rest of the hydrogen needed. If the reformer stops, gasoline octane falls and the hydrogen balance tightens, so the hydrogen plant must work harder or hydrogen-consuming units must slow down. Its feed, the treated naphtha, would also have to go to storage until the unit restarts.",
    "تدعم وحدة التهذيب سلسلتين في آن واحد. ففي سلسلة البنزين توفر الأوكتان الذي يسمح بخلط تيارات أقل أوكتانًا في وقود قابل للبيع. وفي سلسلة الهيدروجين تغذي وحدات المعالجة الهيدروجينية ووحدة التكسير الهيدروجيني، بينما ينتج مصنع الهيدروجين بقية الهيدروجين المطلوب. وإذا توقفت وحدة التهذيب ينخفض أوكتان البنزين ويضيق ميزان الهيدروجين، فيجب على مصنع الهيدروجين أن يعمل أكثر أو على الوحدات المستهلكة للهيدروجين أن تبطئ. كما يجب إرسال لقيمها، النافثا المعالجة، إلى التخزين حتى تعود الوحدة للعمل."
   ],
   [
    "The reformer sits outdoors in the process area, the tall stacked reactors and the regenerator in a structure line beside the pipe rack and the interheater at the edge of the unit. The register classifies it as Zone 2, gas group IIC and T3, because the recycle and net gas are rich in hydrogen. Equipment must be at least EPL Gc and marked IIC, with surfaces below 200 °C. The regeneration section and the interheaters add hot surfaces, so the T-class of nearby items deserves care. Junction boxes and stations in Ex e or IIC Ex d, with intrinsically safe Ex i loops for instruments, are typical choices.",
    "تقع وحدة التهذيب في الهواء الطلق ضمن منطقة المعالجة، والمفاعلات المتراصة المرتفعة والمجدد في صف من الهياكل بجوار حامل الأنابيب، والفرن البيني على طرف الوحدة. ويصنفها السجل Zone 2، ومجموعة الغاز IIC، وفئة الحرارة T3، لأن غاز التدوير والغاز الصافي غنيان بالهيدروجين. ويجب أن تكون المعدات بمستوى EPL Gc على الأقل وموسومة IIC، مع أسطح دون 200 °C. ويضيف قسم التجديد والأفران البينية أسطحًا ساخنة، فتستحق فئة حرارة البنود القريبة عناية خاصة. والخيارات المعتادة علب توصيل ومحطات بحماية Ex e أو Ex d لـ IIC، مع حلقات آمنة ذاتيًا Ex i للأجهزة."
   ],
   [
    "The register typically lists 30 local control stations at the pump, fan and compressor auxiliary motors, and 3 emergency stop stations. Ten power junction boxes and 16 instrument junction boxes connect the motors and the reactor temperature and catalyst-flow instruments. Three Ex distribution boards feed about 140 platform luminaires, 20 emergency escape lights and 10 socket outlets, the last useful during catalyst handling. Around 1500 m of cable tray and 250 Ex cable glands carry and terminate the cables, all suited to IIC.",
    "يذكر السجل عادةً 30 محطة تحكم محلية عند محركات المضخات والمراوح والمحركات المساعدة للضواغط، و3 محطات إيقاف طارئ. وتوصل 10 علب توصيل للقدرة و16 علبة توصيل للأجهزة المحركاتِ وأجهزة حرارة المفاعلات وتدفق المحفز. وتغذي 3 لوحات توزيع Ex نحو 140 وحدة إنارة للمنصات و20 إنارة طوارئ وهروب و10 مقابس، وهذه الأخيرة مفيدة أثناء مناولة المحفز. وتحمل نحو 1500 متر من حوامل الكابلات و250 جلبة كابل Ex الكابلات وتنهيها، وكلها مناسبة لـ IIC."
   ]
  ],
  "ex": [
   "Like every hydrogen unit, the reformer accepts only IIC equipment, and its stacked structure adds platform lighting at height. A supplier offering a matched IIC set of stations, boxes, luminaires and glands can treat the reformer and the hydrotreaters as one package.",
   "مثل كل وحدة هيدروجينية، لا تقبل وحدة التهذيب إلا معدات IIC، ويضيف هيكلها المتراص إنارة منصات على الارتفاع. والمورد الذي يقدم مجموعة IIC متناسقة من المحطات والعلب وكشافات الإنارة والجلبات يستطيع معاملة وحدة التهذيب ووحدات المعالجة الهيدروجينية حزمةً واحدة."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-h2",
  "fac": "refinery",
  "unit": "h2",
  "track": "og",
  "t": [
   "The hydrogen plant (SMR), in depth",
   "مصنع الهيدروجين (SMR) بالتفصيل"
  ],
  "lead": [
   "The hydrogen plant makes hydrogen from light hydrocarbons and steam, filling the gap between what the reformer supplies and what the hydroprocessing units consume.",
   "ينتج مصنع الهيدروجين الهيدروجين من الهيدروكربونات الخفيفة والبخار، فيسد الفجوة بين ما توفره وحدة التهذيب وما تستهلكه وحدات المعالجة الهيدروجينية."
  ],
  "p": [
   [
    "Refineries with deep desulfurization and a hydrocracker need more hydrogen than the catalytic reformer produces, and the hydrogen plant, a steam methane reformer (SMR), makes up the difference. It converts methane or other light hydrocarbons and steam into a hydrogen-rich gas and purifies it, according to the register, to 99.9 %. The register counts typically 1 hydrogen plant per refinery. Together with the hydrotreaters, the hydrocracker and the reformer, it is one of the units that make the refinery a hydrogen-handling site, with all that means for Ex equipment.",
    "تحتاج المصافي التي تجري إزالة عميقة للكبريت وتملك وحدة تكسير هيدروجيني إلى هيدروجين أكثر مما تنتجه وحدة التهذيب الحفزي، ويسد مصنع الهيدروجين، وهو وحدة تهذيب الميثان بالبخار (SMR)، هذا الفرق. فهو يحول الميثان أو الهيدروكربونات الخفيفة الأخرى مع البخار إلى غاز غني بالهيدروجين وينقيه إلى 99.9 % وفق السجل. ويحصي السجل عادةً مصنع هيدروجين واحدًا في المصفاة. وهو، مع وحدات المعالجة الهيدروجينية ووحدة التكسير الهيدروجيني ووحدة التهذيب، من الوحدات التي تجعل المصفاة موقعًا يتعامل مع الهيدروجين، بكل ما يعنيه ذلك لمعدات Ex."
   ],
   [
    "The largest item is the reformer furnace, a fired box holding rows of vertical tubes packed with catalyst. Ahead of it stand a feed desulphurisation step and sometimes a pre-reformer, and after it a waste heat boiler that cools the gas and raises steam. Shift reactors convert carbon monoxide into more hydrogen, and a pressure-swing adsorption (PSA) unit, a group of adsorbent vessels, removes the remaining impurities. Forced and induced draft fans, a stack, feed compressors, pumps and a steam drum complete the plant.",
    "أكبر بنوده فرن التهذيب، وهو صندوق ناري يضم صفوفًا من الأنابيب الرأسية المعبأة بالمحفز. ويسبقه قسم لإزالة الكبريت من اللقيم وأحيانًا وحدة تهذيب أولي، ويليه غلاية استرجاع حرارة تبرّد الغاز وتولد البخار. وتحول مفاعلات الإزاحة أول أكسيد الكربون إلى مزيد من الهيدروجين، وتزيل وحدة الامتزاز بتأرجح الضغط (PSA)، وهي مجموعة من أوعية المواد المازة، الشوائب المتبقية. وتكمل المصنعَ مراوحُ السحب القسري والمستحث والمدخنة وضواغط اللقيم والمضخات وأسطوانة البخار."
   ],
   [
    "The process starts by removing sulfur from the feed gas, because sulfur would poison the nickel catalyst in the reformer tubes. The gas is mixed with excess steam, typically 2.5 to 3 parts steam per part carbon, and passed through the tubes at about 800 to 900 °C and some 20 to 30 bar. Methane and steam react to form hydrogen and carbon monoxide, a reaction that absorbs heat supplied by the furnace burners. In the shift reactors carbon monoxide reacts with steam to give extra hydrogen and carbon dioxide. Finally the PSA beds adsorb impurities at high pressure and release them at low pressure, delivering pure hydrogen.",
    "تبدأ العملية بإزالة الكبريت من غاز اللقيم، لأن الكبريت يسمم محفز النيكل في أنابيب فرن التهذيب. ثم يُخلط الغاز ببخار زائد، عادةً 2.5 إلى 3 أجزاء بخار لكل جزء كربون، ويمر عبر الأنابيب عند نحو 800 إلى 900 °C وضغط يقارب 20 إلى 30 bar. ويتفاعل الميثان والبخار لتكوين الهيدروجين وأول أكسيد الكربون، وهو تفاعل يمتص الحرارة التي توفرها حوارق الفرن. وفي مفاعلات الإزاحة يتفاعل أول أكسيد الكربون مع البخار ليعطي هيدروجينًا إضافيًا وثاني أكسيد الكربون. وأخيرًا تمتز طبقات PSA الشوائب عند ضغط عالٍ وتطلقها عند ضغط منخفض، فتسلّم هيدروجينًا نقيًا."
   ],
   [
    "Feed gas and fuel arrive through the refinery fuel gas and gas supply headers, and boiler feed water and steam come from the Cooling tower and utilities. Purified hydrogen goes to the Hydrotreaters (naphtha, kerosene, diesel) and the Hydrocracker. The PSA tail gas returns as fuel to the furnace burners. Excess steam from the waste heat boiler is exported to the utility system, cooling is done by the Main pipe racks and air coolers, and any relief is sent to the Flare network. Power for the fans and compressors arrives from the Substations, control room and analyser houses.",
    "يصل غاز اللقيم والوقود عبر مجمعات غاز الوقود وإمداد الغاز في المصفاة، ويأتي ماء تغذية الغلايات والبخار من برج التبريد والمرافق. ويذهب الهيدروجين المنقى إلى وحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل) ووحدة التكسير الهيدروجيني. ويعود الغاز المتبقي من PSA وقودًا لحوارق الفرن. ويُصدَّر البخار الفائض من غلاية استرجاع الحرارة إلى منظومة المرافق، ويجري التبريد بحوامل الأنابيب الرئيسية والمبردات الهوائية، ويُرسل أي تنفيس إلى شبكة الشعلة. وتصل الكهرباء للمراوح والضواغط من المحطات الفرعية وغرفة التحكم وبيوت أجهزة التحليل."
   ],
   [
    "Without the hydrogen plant, the hydroprocessing units would depend only on reformer hydrogen, which is rarely enough. If the SMR trips, the hydrogen header pressure falls and the hydrocracker and hydrotreaters must cut throughput, which reduces diesel and jet production and puts sulfur specifications at risk. The plant also exports steam, so a trip disturbs the utility balance as well. For these reasons the hydrogen plant is treated as a critical unit, with careful protection of its burners and its compressors and close attention to the reliability of its electrical supply.",
    "من دون مصنع الهيدروجين ستعتمد وحدات المعالجة الهيدروجينية على هيدروجين وحدة التهذيب وحده، وهو نادرًا ما يكفي. وإذا توقف SMR ينخفض ضغط مجمع الهيدروجين، فيجب على وحدة التكسير الهيدروجيني ووحدات المعالجة الهيدروجينية خفض طاقتها، مما يقلل إنتاج الديزل ووقود الطائرات ويعرّض مواصفات الكبريت للخطر. ويصدّر المصنع البخار أيضًا، فيخل توقفه بميزان المرافق كذلك. ولهذه الأسباب يُعامل مصنع الهيدروجين وحدةً حرجة، مع حماية دقيقة لحوارقه وضواغطه واهتمام وثيق بموثوقية تغذيته الكهربائية."
   ],
   [
    "The plant stands outdoors at the edge of the process area, with the reformer furnace upwind and apart from leak sources because its burners are an open flame, and the PSA and compressors set back from the firebox. The register gives Zone 2, gas group IIC and T3: hydrogen is the product, and leaks from flanges and valves must be expected under abnormal conditions. Equipment must be at least EPL Gc, marked IIC, with surfaces below 200 °C. Ex d panels for the burner area and Ex e or Ex ec junction boxes are common, and instruments often use Ex i loops.",
    "يقع المصنع في الهواء الطلق على طرف منطقة المعالجة، وفرن التهذيب في اتجاه الريح وبعيدًا عن مصادر التسرب لأن حوارقه لهب مكشوف، ووحدة PSA والضواغط على مسافة من حجرة الاحتراق. ويحدد السجل Zone 2، ومجموعة الغاز IIC، وفئة الحرارة T3: فالهيدروجين هو المنتج، ويجب توقع تسربات من الشفاه والصمامات في الظروف غير الطبيعية. ويجب أن تكون المعدات بمستوى EPL Gc على الأقل وموسومة IIC، مع أسطح دون 200 °C. وتشيع لوحات Ex d لمنطقة الحوارق وعلب توصيل Ex e أو Ex ec، وتستخدم الأجهزة غالبًا حلقات Ex i."
   ],
   [
    "The register typically lists 16 local control stations, mainly for the draft fans, pumps and compressor auxiliaries, and 2 emergency stop stations. Six power junction boxes and 10 instrument junction boxes serve the motors and the flame scanners, tube skin thermocouples and analysers. Two Ex distribution boards feed about 80 luminaires on the furnace platforms and around the PSA, 10 emergency escape lights and 6 socket outlets. Some 800 m of cable tray and 140 Ex cable glands complete the list.",
    "يذكر السجل عادةً 16 محطة تحكم محلية، معظمها لمراوح السحب والمضخات والمحركات المساعدة للضواغط، ومحطتي إيقاف طارئ. وتخدم 6 علب توصيل للقدرة و10 علب توصيل للأجهزة المحركاتِ وكاشفات اللهب والمزدوجات الحرارية على جدران الأنابيب والمحللات. وتغذي لوحتا توزيع Ex نحو 80 وحدة إنارة على منصات الفرن وحول وحدة PSA، و10 إنارات طوارئ وهروب، و6 مقابس. وتكمل القائمةَ نحو 800 متر من حوامل الكابلات و140 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "The hydrogen plant combines furnace-type controls with IIC requirements, so it needs IIC panels and stations that also tolerate heat near the reformer furnace. Being able to show IIC marking and a T3-or-cooler rating together answers the buyer's first question.",
   "يجمع مصنع الهيدروجين بين أدوات تحكم من نوع الأفران ومتطلبات IIC، فيحتاج لوحات ومحطات IIC تتحمل أيضًا الحرارة قرب فرن التهذيب. والقدرة على إظهار وسم IIC وتصنيف T3 أو أبرد معًا تجيب عن أول ما يسأل عنه المشتري."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-sulfur",
  "fac": "refinery",
  "unit": "sulfur",
  "track": "og",
  "t": [
   "The sulfur complex (amine, SWS, SRU), in depth",
   "مجمع الكبريت (الأمين، SWS، SRU) بالتفصيل"
  ],
  "lead": [
   "The sulfur complex regenerates the amine, strips the sour water and converts the hydrogen sulfide removed from the fuels into liquid elemental sulfur.",
   "يجدد مجمع الكبريت الأمين، ويجرد المياه الحامضة، ويحول كبريتيد الهيدروجين المنزوع من الوقود إلى كبريت عنصري سائل."
  ],
  "p": [
   [
    "Every unit that removes sulfur from oil produces hydrogen sulfide, a toxic gas that cannot be released or simply burnt. The sulfur complex exists to capture it and turn it into elemental sulfur, a saleable product. It combines three plants: amine regeneration, which recovers the solvent that absorbs hydrogen sulfide in the units; sour water stripping, which cleans water contaminated in the process; and Claus sulfur recovery, which makes the sulfur. The register counts typically 1 sulfur complex per refinery, and it is what allows the refinery to meet its emission limits.",
    "تنتج كل وحدة تزيل الكبريت من الزيت كبريتيد الهيدروجين، وهو غاز سام لا يمكن إطلاقه أو حرقه ببساطة. ويوجد مجمع الكبريت لالتقاطه وتحويله إلى كبريت عنصري، وهو منتج قابل للبيع. ويجمع ثلاثة مصانع: تجديد الأمين الذي يستعيد المذيب الذي يمتص كبريتيد الهيدروجين في الوحدات، وتجريد المياه الحامضة الذي ينظف المياه الملوثة في العملية، واسترجاع الكبريت بطريقة كلاوس الذي ينتج الكبريت. ويحصي السجل عادةً مجمع كبريت واحدًا في المصفاة، وهو ما يتيح لها الالتزام بحدود الانبعاثات."
   ],
   [
    "The amine regenerator is a stripping column with a steam reboiler that boils the absorbed gases out of the rich amine. Sour water strippers are similar columns that use steam to drive hydrogen sulfide and ammonia out of process water. The Claus unit begins with a reaction furnace and waste heat boiler, followed by two or three catalytic converters, each with a sulfur condenser. The register adds heated sulfur pits, where the liquid sulfur collects, and a loading point. Air blowers, pumps, reheaters and a tail gas section complete the complex.",
    "مجدد الأمين عمود تجريد بغلاية بخارية تُغلي الغازات الممتصة لتخرجها من الأمين الغني. وأعمدة تجريد المياه الحامضة أعمدة مماثلة تستخدم البخار لطرد كبريتيد الهيدروجين والأمونيا من مياه العملية. وتبدأ وحدة كلاوس بفرن تفاعل وغلاية استرجاع حرارة، يليهما محولان أو ثلاثة محولات حفزية، لكل منها مكثف كبريت. ويضيف السجل أحواض كبريت مسخنة يتجمع فيها الكبريت السائل، ونقطة تحميل. وتكمل المجمعَ نافخاتُ الهواء والمضخات وأجهزة إعادة التسخين وقسم الغاز المتبقي."
   ],
   [
    "Rich amine from the units is heated in the regenerator, which releases a concentrated acid gas and returns lean amine for reuse. In the Claus furnace, burning at above 850 °C, only about one third of the hydrogen sulfide is converted to sulfur dioxide; the rest then reacts with it to form elemental sulfur, and roughly 60 to 70 % of the sulfur forms in this thermal step. The gas next passes through catalytic beds of activated alumina or titanium dioxide, and after each pass it is cooled to about 130 to 150 °C so that liquid sulfur condenses out and drains to the pit.",
    "يُسخَّن الأمين الغني القادم من الوحدات في المجدد، فيطلق غازًا حمضيًا مركزًا ويعيد الأمين الفقير لإعادة استخدامه. وفي فرن كلاوس، الذي يحترق عند أكثر من 850 °C، لا يتحول إلى ثاني أكسيد الكبريت إلا نحو ثلث كبريتيد الهيدروجين، ثم يتفاعل الباقي معه لتكوين الكبريت العنصري، ويتكون نحو 60 إلى 70 % من الكبريت في هذه المرحلة الحرارية. بعد ذلك يمر الغاز عبر طبقات حفزية من الألومينا المنشطة أو ثاني أكسيد التيتانيوم، ويُبرَّد بعد كل مرور إلى نحو 130 إلى 150 °C ليتكثف الكبريت السائل وينساب إلى الحوض."
   ],
   [
    "Rich amine and acid gas come from the Hydrotreaters (naphtha, kerosene, diesel), the Hydrocracker and the Fluid catalytic cracker (FCC), and sour water arrives from those units and from the Crude and vacuum distillation (CDU/VDU). Lean amine returns to the same units, and stripped water goes back to process use. Liquid sulfur leaves from the heated pits by truck loading. Steam from the waste heat boilers is shared with the Cooling tower and utilities, tail gas is treated and sent to a stack, and relief is sent to the Flare network.",
    "يأتي الأمين الغني والغاز الحمضي من وحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل) ووحدة التكسير الهيدروجيني ووحدة التكسير الحفزي المائع (FCC)، وتصل المياه الحامضة من هذه الوحدات ومن وحدتي التقطير الجوي والفراغي (CDU/VDU). ويعود الأمين الفقير إلى الوحدات نفسها، وتعود المياه المجردة لاستخدامات العملية. ويخرج الكبريت السائل من الأحواض المسخنة بالتحميل في الشاحنات. ويُتقاسم البخار من غلايات استرجاع الحرارة مع برج التبريد والمرافق، ويُعالج الغاز المتبقي ويُرسل إلى مدخنة، ويُرسل التنفيس إلى شبكة الشعلة."
   ],
   [
    "The sulfur complex is the end of the refinery's clean-fuel chain: the hydrotreaters can only keep removing sulfur if their hydrogen sulfide and rich amine are taken away and processed. If the complex stops, amine cannot be regenerated, acid gas may have to be flared, which raises emissions and is restricted, and the sulfur-removing units soon have to cut throughput. In practice a failure in the sulfur plant can limit the whole refinery. The complex also returns stripped water and steam, so it supports the utility system as well.",
    "مجمع الكبريت نهاية سلسلة الوقود النظيف في المصفاة: فوحدات المعالجة الهيدروجينية لا تستطيع مواصلة إزالة الكبريت إلا إذا سُحب كبريتيد الهيدروجين والأمين الغني منها وعولجا. وإذا توقف المجمع لا يمكن تجديد الأمين، وقد يلزم حرق الغاز الحمضي في الشعلة، مما يرفع الانبعاثات وهو أمر مقيد، وسرعان ما تضطر الوحدات المزيلة للكبريت إلى خفض طاقتها. وعمليًا قد يحد تعطل مصنع الكبريت من المصفاة كلها. ويعيد المجمع أيضًا المياه المجردة والبخار، فيدعم منظومة المرافق كذلك."
   ],
   [
    "The complex stands outdoors at the edge of the process area, with the Claus furnace placed like a fired unit away from other leak sources, and the sulfur pits and loading reachable by road. The register gives Zone 1, gas likely in normal operation, with gas group IIB and T3; in this refinery register only the sulfur complex and the offsite tankage are Zone 1. Acid gas service and the vents of the pits and loading point help explain the stricter zone. Equipment must be at least EPL Gb: Ex d, Ex e, Ex ib or Ex p types qualify, whereas Zone 2-only Ex ec or Ex nA equipment does not.",
    "يقع المجمع في الهواء الطلق على طرف منطقة المعالجة، وفرن كلاوس موضوع كوحدة نارية بعيدًا عن مصادر التسرب الأخرى، والأحواض ونقطة التحميل في متناول الطريق. ويحدد السجل Zone 1، أي احتمال وجود الغاز في التشغيل العادي، مع مجموعة الغاز IIB وفئة الحرارة T3، وفي سجل هذه المصفاة لا يُصنف Zone 1 إلا مجمع الكبريت والخزانات الخارجية. وتساعد خدمة الغاز الحمضي وفتحات تنفيس الأحواض ونقطة التحميل على تفسير هذه المنطقة الأشد. ويجب أن تكون المعدات بمستوى EPL Gb على الأقل: فأنواع Ex d وEx e وEx ib وEx p مؤهلة، بينما لا تكفي معدات Ex ec أو Ex nA المخصصة لـ Zone 2 وحدها."
   ],
   [
    "The register typically lists 30 local control stations for pumps and blowers and 3 emergency stop stations. Twelve power junction boxes connect the motors, while 16 instrument junction boxes collect flame, temperature, level and analyser signals from the furnace, converters and pits. Three Ex distribution boards feed about 120 luminaires, 16 emergency escape lights and 10 socket outlets. About 1500 m of cable tray and 260 Ex cable glands complete the list. Every item here must be suitable for Zone 1, and the corrosive air calls for stainless steel or GRP enclosures.",
    "يذكر السجل عادةً 30 محطة تحكم محلية للمضخات والنافخات و3 محطات إيقاف طارئ. وتوصل 12 علبة توصيل للقدرة المحركات، بينما تجمع 16 علبة توصيل للأجهزة إشارات اللهب والحرارة والمستوى والمحللات من الفرن والمحولات والأحواض. وتغذي 3 لوحات توزيع Ex نحو 120 وحدة إنارة و16 إنارة طوارئ وهروب و10 مقابس. وتكمل القائمةَ نحو 1500 متر من حوامل الكابلات و260 جلبة كابل Ex. ويجب أن يناسب كل بند هنا Zone 1، ويتطلب الهواء المسبب للتآكل أغلفة من الفولاذ المقاوم للصدأ أو GRP."
   ]
  ],
  "ex": [
   "The sulfur complex is one of the two refinery areas where the register requires Zone 1 equipment, and its air carries hydrogen sulfide and sulfur dioxide that attack metals. Ex d or Ex e items in stainless steel or GRP, rated at least IIB T3, fit this unit.",
   "مجمع الكبريت واحد من منطقتين في المصفاة يشترط فيهما السجل معدات Zone 1، ويحمل هواؤه كبريتيد الهيدروجين وثاني أكسيد الكبريت اللذين يهاجمان المعادن. والبنود بحماية Ex d أو Ex e من الفولاذ المقاوم للصدأ أو GRP، بتصنيف IIB T3 على الأقل، تناسب هذه الوحدة."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-rack",
  "fac": "refinery",
  "unit": "rack",
  "track": "og",
  "t": [
   "The main pipe racks and air coolers, in depth",
   "حوامل الأنابيب الرئيسية والمبردات الهوائية بالتفصيل"
  ],
  "lead": [
   "The pipe racks are the refinery's arteries for pipes and cables, and the air coolers on top of them reject process heat to the atmosphere with rows of fans.",
   "حوامل الأنابيب هي شرايين المصفاة للأنابيب والكابلات، والمبردات الهوائية فوقها تطرد حرارة العمليات إلى الجو بصفوف من المراوح."
  ],
  "p": [
   [
    "A refinery's units are spread over a large plot, yet they exchange streams continuously, and every cable from the substations has to reach them. The main pipe racks are the steel structures that carry all those pipes and cables between units in an orderly, accessible way. On top of them stand air-cooled heat exchangers, banks of finned tubes with fans that cool and condense process streams using ambient air instead of water. The register counts typically 6 of these rack and air-cooler areas in a refinery, a sign of how much of the plot they occupy.",
    "تنتشر وحدات المصفاة على مساحة كبيرة، ومع ذلك تتبادل التيارات باستمرار، ويجب أن يصل إليها كل كابل قادم من المحطات الفرعية. وحوامل الأنابيب الرئيسية هي الهياكل الفولاذية التي تحمل كل تلك الأنابيب والكابلات بين الوحدات بطريقة منظمة يسهل الوصول إليها. وفوقها تقف المبادلات الحرارية المبردة بالهواء، وهي مجموعات من الأنابيب المزعنفة مع مراوح تبرد تيارات العمليات وتكثفها بالهواء المحيط بدل الماء. ويحصي السجل عادةً 6 مناطق من الحوامل والمبردات الهوائية في المصفاة، وهذا دليل على حجم المساحة التي تشغلها."
   ],
   [
    "The rack is a multi-level steel structure: according to the register, pipes run on the lower tiers and cable tray on the upper tiers, with walkways for access. The air coolers on top consist of finned tube bundles, headers, fans with their motors and drives, and louvres that adjust the airflow. The register notes that an air cooler bay has 2 to 4 fans of 15 to 55 kW each, and that a large unit has dozens of fan motors. Supports, expansion loops and cable ladders branch off from the rack into each unit.",
    "الحامل هيكل فولاذي متعدد المستويات: وفق السجل، تمتد الأنابيب على الطبقات السفلى وحوامل الكابلات على الطبقات العليا، مع ممرات للوصول. وتتكون المبردات الهوائية في الأعلى من حزم أنابيب مزعنفة ومجمعات ومراوح بمحركاتها ونواقل حركتها، وفتحات توجيه تضبط تدفق الهواء. ويذكر السجل أن خلية المبرد الهوائي تضم 2 إلى 4 مراوح قدرة كل منها 15 إلى 55 kW، وأن الوحدة الكبيرة تضم عشرات من محركات المراوح. وتتفرع من الحامل الدعامات وحلقات التمدد وسلالم الكابلات إلى كل وحدة."
   ],
   [
    "An air cooler works by forced or induced convection. The hot process stream flows inside the finned tubes, and the fans move ambient air across the fins, which carry heat away far faster than bare tubes could. In a forced-draft bay the fans sit below the bundle and push air up; in an induced-draft bay they sit above and pull air through. Louvres and variable fan speed control the outlet temperature. The rack itself has no process function: it supports pipes and cables, allows for thermal expansion and gives safe routes for maintenance.",
    "يعمل المبرد الهوائي بالحمل القسري أو المستحث. يتدفق تيار العملية الساخن داخل الأنابيب المزعنفة، وتحرك المراوح الهواء المحيط عبر الزعانف التي تنقل الحرارة أسرع بكثير مما تستطيعه الأنابيب الملساء. وفي الخلية ذات السحب القسري تقع المراوح أسفل الحزمة وتدفع الهواء إلى الأعلى، وفي الخلية ذات السحب المستحث تقع فوقها وتسحب الهواء عبرها. وتضبط فتحات التوجيه وسرعة المروحة المتغيرة حرارة المخرج. أما الحامل نفسه فلا وظيفة معالجة له: فهو يدعم الأنابيب والكابلات ويستوعب التمدد الحراري ويوفر مسارات آمنة للصيانة."
   ],
   [
    "Hot overhead vapours and product streams come to the air coolers from the Crude and vacuum distillation (CDU/VDU), the Hydrotreaters (naphtha, kerosene, diesel), the Hydrocracker, the Fluid catalytic cracker (FCC) and the Catalytic reformer (CCR), and the cooled or condensed streams return to the same units. Through the pipes on the rack, crude and products travel to and from Offsites: tankage, blending and loading, relief headers lead to the Flare network, and cooling water and steam lines come from the Cooling tower and utilities. Power and control cables run out along the rack from the Substations, control room and analyser houses.",
    "تصل الأبخرة العلوية الساخنة وتيارات المنتجات إلى المبردات الهوائية من وحدتي التقطير الجوي والفراغي (CDU/VDU) ووحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل) ووحدة التكسير الهيدروجيني ووحدة التكسير الحفزي المائع (FCC) ووحدة التهذيب الحفزي (CCR)، وتعود التيارات المبردة أو المكثفة إلى الوحدات نفسها. وعبر الأنابيب على الحامل ينتقل الخام والمنتجات من وإلى المرافق الخارجية: الخزانات والخلط والتحميل، وتقود مجمعات التنفيس إلى شبكة الشعلة، وتأتي خطوط مياه التبريد والبخار من برج التبريد والمرافق. وتمتد كابلات القدرة والتحكم على طول الحامل من المحطات الفرعية وغرفة التحكم وبيوت أجهزة التحليل."
   ],
   [
    "The rack is the backbone of the plant: if it is damaged, for example by fire, the units on both sides lose their connections, their cables and often their power at once. The air coolers act as the condensers and coolers of many columns and reactors, so a fan failure raises temperatures and pressures in the unit it serves. Loss of several fans in hot weather can force a unit to cut its feed rate or relieve to the flare. Their reliability, and that of the motors and stations that drive them, is therefore part of the reliability of the whole refinery.",
    "الحامل هو العمود الفقري للمصنع: فإذا تضرر، بحريق مثلًا، تفقد الوحدات على جانبيه اتصالاتها وكابلاتها وغالبًا تغذيتها الكهربائية دفعة واحدة. وتعمل المبردات الهوائية مكثفات ومبردات لكثير من الأعمدة والمفاعلات، فيرفع تعطل مروحة الحرارة والضغط في الوحدة التي تخدمها. وقد يجبر فقدان عدة مراوح في الطقس الحار وحدةً على خفض معدل لقيمها أو التنفيس إلى الشعلة. ولذلك فإن موثوقيتها، وموثوقية المحركات والمحطات التي تشغلها، جزء من موثوقية المصفاة كلها."
   ],
   [
    "Racks run outdoors through the process area, linking the units, with the air coolers raised on top so that hot air is released high above working areas. The register classifies them as Zone 2, gas group IIC and T3: flanges and valves on the pipes are possible leak sources in abnormal conditions, and a rack passes through hydrogen units, so one IIC classification suits its whole length. Fan motors and stations must be at least EPL Gc. Non-sparking Ex ec or Ex nA motors are common in Zone 2, while Ex e or Ex d stations provide the local control.",
    "تمتد الحوامل في الهواء الطلق عبر منطقة المعالجة رابطةً الوحدات، والمبردات الهوائية مرفوعة فوقها ليُطلق الهواء الساخن عاليًا فوق مناطق العمل. ويصنفها السجل Zone 2، ومجموعة الغاز IIC، وفئة الحرارة T3: فالشفاه والصمامات على الأنابيب مصادر تسرب محتملة في الظروف غير الطبيعية، والحامل يمر عبر الوحدات الهيدروجينية، فيناسب تصنيف IIC واحد طوله كله. ويجب أن تكون محركات المراوح والمحطات بمستوى EPL Gc على الأقل. وتشيع في Zone 2 المحركات غير المولدة للشرر Ex ec أو Ex nA، بينما توفر محطات Ex e أو Ex d التحكم المحلي."
   ],
   [
    "The register typically lists 24 local control stations, one for each fan motor, mounted at grade under the bay or on the rack walkway with a lockable stop, because fan maintenance is done on top of the rack and the motor must be secured first. Ten power junction boxes distribute supply to the fan motors, and about 40 luminaires light the walkways and stairs. This register entry includes about 2000 m of cable tray, with 100 Ex cable glands at the motors and boxes. Signals for outlet temperature, fan vibration and louvre position pass through junction boxes on the walkway.",
    "يذكر السجل عادةً 24 محطة تحكم محلية، واحدة لكل محرك مروحة، مركبة على مستوى الأرض تحت الخلية أو على ممر الحامل مع زر إيقاف قابل للقفل، لأن صيانة المراوح تجري فوق الحامل ويجب تأمين المحرك أولًا. وتوزع 10 علب توصيل للقدرة التغذية على محركات المراوح، وتضيء نحو 40 وحدة إنارة الممرات والسلالم. ويشمل هذا البند من السجل نحو 2000 متر من حوامل الكابلات، مع 100 جلبة كابل Ex عند المحركات والعلب. وتمر إشارات حرارة المخرج واهتزاز المراوح وموضع فتحات التوجيه عبر علب توصيل على الممر."
   ]
  ],
  "ex": [
   "Air-cooler fans make the pipe racks a steady market for IIC motor control stations with lockable stops, and the racks themselves for cable tray and glands. Because the same station repeats dozens of times, reliability and ease of maintenance weigh heavily in selection.",
   "تجعل مراوح المبردات الهوائية حوامل الأنابيب سوقًا ثابتة لمحطات التحكم بالمحركات IIC ذات أزرار الإيقاف القابلة للقفل، وتجعل الحوامل نفسها سوقًا لحوامل الكابلات والجلبات. ولأن المحطة نفسها تتكرر عشرات المرات، تزن الموثوقية وسهولة الصيانة كثيرًا في الاختيار."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-blend",
  "fac": "refinery",
  "unit": "blend",
  "track": "og",
  "t": [
   "Offsites: tankage, blending and loading, in depth",
   "المرافق الخارجية: الخزانات والخلط والتحميل بالتفصيل"
  ],
  "lead": [
   "The offsites hold intermediate and finished products in tanks, blend them into saleable fuels and load them out by truck and rail.",
   "تحتفظ المرافق الخارجية بالمنتجات الوسيطة والنهائية في الخزانات، وتخلطها في وقود قابل للبيع، وتحمّلها في الشاحنات وعربات القطارات."
  ],
  "p": [
   [
    "A refinery's process units run continuously, while customers take product in batches, by truck, rail, pipeline or ship. The offsites absorb that difference: intermediate tanks buffer streams between units, product tanks hold finished fuels, in-line blenders mix components to specification, and loading racks hand product to trucks and rail cars. Blending matters because no single unit makes finished gasoline or diesel; fuels are mixed from several streams to meet octane, vapour pressure and other limits. The register counts typically 6 of these tank and loading areas in a refinery.",
    "تعمل وحدات المعالجة في المصفاة باستمرار، بينما يأخذ العملاء المنتجات على دفعات بالشاحنات أو القطارات أو خطوط الأنابيب أو السفن. وتستوعب المرافق الخارجية هذا الفرق: فالخزانات الوسيطة توازن التيارات بين الوحدات، وخزانات المنتجات تحفظ الوقود النهائي، والخلاطات المباشرة على الخط تمزج المكونات وفق المواصفات، ومنصات التحميل تسلّم المنتج للشاحنات وعربات القطارات. ويهم الخلط لأنه لا توجد وحدة واحدة تنتج البنزين أو الديزل النهائي، فالوقود يُمزج من عدة تيارات لاستيفاء حدود الأوكتان وضغط البخار وغيرها. ويحصي السجل عادةً 6 مناطق خزانات وتحميل في المصفاة."
   ],
   [
    "The area consists of intermediate and product tanks, fixed-roof or floating-roof, with seals, roof drains, mixers and motor-operated valves (MOVs) on their inlets and outlets, plus foam pourers and cooling rings for fire protection. Transfer and product pumps sit in a manifold area outside the bunds. In-line blenders, with analysers and flow meters, combine streams on the way to the product tanks. Truck and rail loading racks with loading arms and metering complete the offsites, and roads surround each group of tanks.",
    "تتكون المنطقة من خزانات وسيطة وخزانات منتجات، بسقف ثابت أو عائم، مع مانعات تسرب ومصارف للسقف وخلاطات وصمامات تعمل بالمحركات (MOVs) على مداخلها ومخارجها، إضافة إلى صابّات الرغوة وحلقات التبريد للحماية من الحريق. وتقع مضخات النقل والمنتجات في منطقة المشعب خارج السدود الترابية. وتجمع الخلاطات المباشرة، بمحللاتها وعدادات تدفقها، التيارات في طريقها إلى خزانات المنتجات. وتكمل المرافقَ الخارجية منصاتُ تحميل الشاحنات والقطارات بأذرع التحميل والقياس، وتحيط الطرق بكل مجموعة خزانات."
   ],
   [
    "Products arrive by pipeline from the units and are routed to a tank chosen by the operators; mixers keep the contents uniform, and level gauges and temperature probes track the inventory. For blending, components are pumped from their tanks through an in-line blender, where flow controllers adjust the proportions while on-line analysers check the result, so the blend reaches the product tank already on specification. At the loading racks, pumps send product through meters and loading arms into trucks or rail cars, while displaced vapours go to a recovery unit or the flare.",
    "تصل المنتجات بخطوط الأنابيب من الوحدات وتُوجَّه إلى خزان يختاره المشغلون، وتحافظ الخلاطات على تجانس المحتوى، وتتابع مقاييس المستوى ومجسات الحرارة المخزون. وللخلط تُضخ المكونات من خزاناتها عبر خلاط مباشر، حيث تضبط أجهزة التحكم بالتدفق النسب بينما تتحقق المحللات المباشرة من النتيجة، فيصل الخليط إلى خزان المنتج مطابقًا للمواصفات. وعند منصات التحميل ترسل المضخات المنتج عبر العدادات وأذرع التحميل إلى الشاحنات أو عربات القطارات، بينما تذهب الأبخرة المزاحة إلى وحدة استرجاع أو إلى الشعلة."
   ],
   [
    "Treated kerosene and diesel come from the Hydrotreaters (naphtha, kerosene, diesel), reformate from the Catalytic reformer (CCR), cracked naphtha and LPG from the Fluid catalytic cracker (FCC), and diesel and jet from the Hydrocracker. Crude for the Crude and vacuum distillation (CDU/VDU) is also stored here before processing. Finished products leave by truck and rail loading or by pipeline toward the facilities the refinery serves, such as the tank farm and product terminal, the petrochemical complex and the marine export terminal. Tank vapours go to recovery or to the Flare network.",
    "يأتي الكيروسين والديزل المعالجان من وحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل)، والمُهذَّب من وحدة التهذيب الحفزي (CCR)، والنافثا المتكسرة وغاز البترول المسال من وحدة التكسير الحفزي المائع (FCC)، والديزل ووقود الطائرات من وحدة التكسير الهيدروجيني. ويُخزَّن هنا أيضًا الخام المخصص لوحدتي التقطير الجوي والفراغي (CDU/VDU) قبل معالجته. وتخرج المنتجات النهائية بالتحميل في الشاحنات والقطارات أو بخطوط الأنابيب نحو المنشآت التي تخدمها المصفاة، مثل مستودع الخزانات ومحطة المنتجات، ومجمع البتروكيماويات، ومحطة التصدير البحرية. وتذهب أبخرة الخزانات إلى الاسترجاع أو إلى شبكة الشعلة."
   ],
   [
    "The offsites decouple the units from each other and from the market. Intermediate tanks let one unit continue for a time when its neighbour stops, and product tanks let the refinery keep running when loading or export is interrupted. Blending turns the separate streams into products that can actually be sold. If the offsites cannot receive product, for example when tanks are full or a pump area is shut, the units upstream must slow down; if loading stops, revenue stops even though the plant is still running.",
    "تفصل المرافق الخارجية الوحدات بعضها عن بعض وعن السوق. فالخزانات الوسيطة تتيح لوحدة أن تواصل العمل فترة عندما تتوقف جارتها، وخزانات المنتجات تتيح للمصفاة الاستمرار عندما يتوقف التحميل أو التصدير. ويحول الخلط التيارات المنفصلة إلى منتجات يمكن بيعها فعلًا. وإذا لم تستطع المرافق الخارجية استقبال المنتجات، كأن تمتلئ الخزانات أو تُغلق منطقة مضخات، يجب على الوحدات السابقة أن تبطئ، وإذا توقف التحميل توقفت الإيرادات رغم أن المصنع لا يزال يعمل."
   ],
   [
    "Tanks stand outdoors in bunded groups, with spacing set by fire codes, pumps in a manifold area outside the bunds, roads around each group and lighting masts at the bund corners. The register classifies the area as Zone 1, gas likely in normal operation, with gas group IIA and T3, since tank vents, loading arms and sampling points release vapour during routine work. Around a tank the zones step outward: Zone 0 inside above the liquid, Zone 1 around the vents, Zone 2 farther out. Equipment must be at least EPL Gb, using Ex d, Ex e, Ex ib or Ex p types rated IIA or higher.",
    "تقف الخزانات في الهواء الطلق في مجموعات محاطة بسدود ترابية، بمسافات تحددها أنظمة الحريق، والمضخات في منطقة المشعب خارج السدود، والطرق حول كل مجموعة، وأبراج الإنارة عند زوايا السدود. ويصنف السجل المنطقة Zone 1، أي احتمال وجود الغاز في التشغيل العادي، مع مجموعة الغاز IIA وفئة الحرارة T3، لأن فتحات تنفيس الخزانات وأذرع التحميل ونقاط أخذ العينات تطلق الأبخرة أثناء العمل الروتيني. وحول الخزان تتدرج المناطق إلى الخارج: Zone 0 في الداخل فوق السائل، وZone 1 حول فتحات التنفيس، وZone 2 أبعد من ذلك. ويجب أن تكون المعدات بمستوى EPL Gb على الأقل، باستخدام أنواع Ex d أو Ex e أو Ex ib أو Ex p بتصنيف IIA أو أعلى."
   ],
   [
    "The register typically lists 20 local control stations at mixers and pumps, 6 emergency stop stations at bund exits and the manifold, and 6 multi-function control panels, such as MOV local stations and loading controls. Eight power junction boxes and 10 instrument junction boxes connect motors and the radar level gauges, high-high level switches and gas detectors at each tank. Four Ex distribution boards feed about 80 luminaires and 10 floodlights or high masts that light the tank field at night, plus 10 socket outlets. Long runs across the site need about 2000 m of cable tray and 200 Ex cable glands.",
    "يذكر السجل عادةً 20 محطة تحكم محلية عند الخلاطات والمضخات، و6 محطات إيقاف طارئ عند مخارج السدود والمشعب، و6 لوحات تحكم متعددة الوظائف، مثل محطات MOV المحلية وأدوات تحكم التحميل. وتوصل 8 علب توصيل للقدرة و10 علب توصيل للأجهزة المحركاتِ ومقاييس المستوى الرادارية ومفاتيح المستوى العالي جدًا وكاشفات الغاز عند كل خزان. وتغذي 4 لوحات توزيع Ex نحو 80 وحدة إنارة و10 كشافات غامرة أو أبراج إنارة عالية تضيء حقل الخزانات ليلًا، إضافة إلى 10 مقابس. وتحتاج المسارات الطويلة عبر الموقع إلى نحو 2000 متر من حوامل الكابلات و200 جلبة كابل Ex."
   ]
  ],
  "ex": [
   "Offsites are a Zone 1 market for floodlights, loading controls and ESD stations spread over a large area. Equipment certified for Zone 1 (EPL Gb) and robust against sun and salt suits the tank field.",
   "المرافق الخارجية سوق Zone 1 للكشافات الغامرة وأدوات تحكم التحميل ومحطات الإيقاف الطارئ الموزعة على مساحة واسعة. والمعدات المعتمدة لـ Zone 1 (EPL Gb) والمتينة في مواجهة الشمس والملح تناسب حقل الخزانات."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-cooling",
  "fac": "refinery",
  "unit": "cooling",
  "track": "og",
  "t": [
   "The cooling tower and utilities, in depth",
   "برج التبريد والمرافق بالتفصيل"
  ],
  "lead": [
   "The cooling tower and utilities supply the cooling water, steam, treated water, air and nitrogen without which no process unit can run.",
   "يوفر برج التبريد والمرافق مياه التبريد والبخار والمياه المعالجة والهواء والنيتروجين، التي لا تستطيع أي وحدة معالجة العمل من دونها."
  ],
  "p": [
   [
    "Process units need services they do not make themselves: cooling water to remove heat, steam for strippers, reboilers and turbines, demineralised water for boilers, instrument air for control valves and nitrogen for purging. The cooling tower and utilities area produces all of these. Cooling towers are standard in refineries, and the scale is large: a refinery handling 40,000 tonnes of crude a day circulates about 80,000 m³ of water an hour through its cooling system. The register counts typically 1 such utility area in a refinery.",
    "تحتاج وحدات المعالجة إلى خدمات لا تنتجها بنفسها: مياه التبريد لإزالة الحرارة، والبخار لأعمدة التجريد والغلايات والتوربينات، والمياه منزوعة المعادن للغلايات، وهواء الأجهزة لصمامات التحكم، والنيتروجين للتطهير. وتنتج منطقة برج التبريد والمرافق كل ذلك. وأبراج التبريد معيارية في المصافي، وحجمها كبير: فالمصفاة التي تعالج 40,000 طن من الخام يوميًا تدوّر نحو 80,000 م³ من المياه في الساعة عبر منظومة التبريد. ويحصي السجل عادةً منطقة مرافق واحدة من هذا النوع في المصفاة."
   ],
   [
    "The register describes cooling water towers with large fans and circulation pumps, boilers, a demineralised water plant, and air and nitrogen plants. A cooling tower contains fill, sheets or splash bars that spread the water, drift eliminators that catch droplets, a basin, fans with their motors and gearboxes, and the circulation pumps that send water to the units. The boiler house raises steam, water treatment prepares boiler feed, compressors and dryers make instrument air, and a nitrogen generator supplies inert gas.",
    "يصف السجل أبراج مياه تبريد بمراوح كبيرة ومضخات تدوير، وغلايات، ومصنعًا للمياه منزوعة المعادن، ومصانع للهواء والنيتروجين. ويحتوي برج التبريد على الحشوة، وهي ألواح أو قضبان رش تنشر الماء، ومانعات الرذاذ التي تلتقط القطرات، وحوض، ومراوح بمحركاتها وعلب تروسها، ومضخات التدوير التي ترسل الماء إلى الوحدات. ويولد بيت الغلايات البخار، وتجهز معالجة المياه ماء تغذية الغلايات، وتنتج الضواغط والمجففات هواء الأجهزة، ويوفر مولد النيتروجين الغاز الخامل."
   ],
   [
    "A wet cooling tower cools water mainly by evaporation. Warm water returning from the units is spread over the fill while fans move air through it; a small fraction evaporates and takes heat from the rest, which falls cooled into the basin. In an induced-draft tower the fans sit at the top and pull air through, while in a forced-draft tower they push air in at the bottom. Fresh make-up water replaces what is lost to evaporation, drift and blowdown, and the blowdown keeps dissolved solids in check. Boilers, air compressors and nitrogen units run on familiar industrial principles.",
    "يبرد برج التبريد الرطب الماء أساسًا بالتبخر. يُنشر الماء الدافئ العائد من الوحدات فوق الحشوة بينما تحرك المراوح الهواء عبرها، فيتبخر جزء صغير منه ويأخذ الحرارة من الباقي الذي يسقط مبردًا في الحوض. وفي البرج ذي السحب المستحث تقع المراوح في الأعلى وتسحب الهواء عبره، بينما تدفع المراوح في البرج ذي السحب القسري الهواء من الأسفل. ويعوض ماء التعويض العذب ما يُفقد بالتبخر والرذاذ والتصريف، ويحد التصريف من تراكم الأملاح الذائبة. وتعمل الغلايات وضواغط الهواء ووحدات النيتروجين وفق مبادئ صناعية مألوفة."
   ],
   [
    "Cooling water flows to the exchangers of the Crude and vacuum distillation (CDU/VDU), the Hydrotreaters (naphtha, kerosene, diesel), the Hydrocracker, the Fluid catalytic cracker (FCC) and other units, and returns warm. Steam goes to the process units, while the Hydrogen plant (SMR) and the Sulfur complex (amine, SWS, SRU) send steam back from their waste heat boilers. Instrument air and nitrogen reach every unit and the Substations, control room and analyser houses through lines on the Main pipe racks and air coolers, and the electrical supply for the utility motors comes from those substations.",
    "تتدفق مياه التبريد إلى مبادلات وحدتي التقطير الجوي والفراغي (CDU/VDU) ووحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل) ووحدة التكسير الهيدروجيني ووحدة التكسير الحفزي المائع (FCC) وغيرها، وتعود دافئة. ويذهب البخار إلى وحدات المعالجة، بينما يعيد مصنع الهيدروجين (SMR) ومجمع الكبريت (الأمين، SWS، SRU) البخار من غلايات استرجاع الحرارة لديهما. ويصل هواء الأجهزة والنيتروجين إلى كل وحدة وإلى المحطات الفرعية وغرفة التحكم وبيوت أجهزة التحليل عبر خطوط على حوامل الأنابيب الرئيسية والمبردات الهوائية، وتأتي التغذية الكهربائية لمحركات المرافق من تلك المحطات الفرعية."
   ],
   [
    "Utilities are a common dependency: every process unit relies on them at once. Loss of cooling water quickly raises column pressures and can force several units to relieve to the flare or shut down together; loss of instrument air sends control valves to their fail position; loss of steam stops strippers and turbines. For this reason utility systems are usually built with spare pumps, fans and compressors. Their electrical equipment is mostly ordinary industrial kit, but its availability is as critical as any Ex item in the process units.",
    "المرافق اعتماد مشترك: فكل وحدات المعالجة تعتمد عليها في وقت واحد. ففقدان مياه التبريد يرفع ضغوط الأعمدة بسرعة وقد يجبر عدة وحدات على التنفيس إلى الشعلة أو التوقف معًا، وفقدان هواء الأجهزة يدفع صمامات التحكم إلى وضع الفشل الآمن، وفقدان البخار يوقف أعمدة التجريد والتوربينات. ولهذا تُبنى منظومات المرافق عادةً بمضخات ومراوح وضواغط احتياطية. ومعداتها الكهربائية في معظمها معدات صناعية عادية، لكن جاهزيتها حرجة بقدر أي بند Ex في وحدات المعالجة."
   ],
   [
    "The utility area is outdoors, set apart from the process blocks, and the register classifies it as a safe, non-hazardous area by design, because water, steam and air are not flammable. The exception is cooling water: if hydrocarbon leaks into it through a failed exchanger, gas can be released at the tower, and the register notes that the safe status then no longer holds. Items mounted where they face a classified area must match that zone, and in such places non-sparking Ex ec or increased-safety Ex e items are used. Outdoor equipment still needs IP66-class protection against sun, dust and humidity.",
    "تقع منطقة المرافق في الهواء الطلق بعيدًا عن كتل المعالجة، ويصنفها السجل منطقة آمنة غير خطرة بالتصميم، لأن الماء والبخار والهواء غير قابلة للاشتعال. والاستثناء هو مياه التبريد: فإذا تسرب إليها هيدروكربون عبر مبادل معطوب يمكن أن ينطلق الغاز عند البرج، ويشير السجل إلى أن صفة الأمان لا تبقى قائمة حينئذ. ويجب أن تطابق البنود المركبة في مواجهة منطقة مصنفة تلك المنطقة، وتُستخدم في هذه المواضع بنود Ex ec غير المولدة للشرر أو بنود السلامة المعززة Ex e. وتظل المعدات الخارجية بحاجة إلى حماية من فئة IP66 ضد الشمس والغبار والرطوبة."
   ],
   [
    "The register typically lists 20 local control stations for the cooling tower fans and circulation pumps, 6 power junction boxes, 8 socket outlets, about 40 luminaires and 800 m of cable tray. It names them as Ex items even though the area is classed as safe, a choice that covers the leak risk at the tower and keeps one standard range across the site. Stations stand beside each pump and at the fan deck access so a motor can be stopped within sight, luminaires light the basin, pump area and stairs, and sockets serve maintenance.",
    "يذكر السجل عادةً 20 محطة تحكم محلية لمراوح برج التبريد ومضخات التدوير، و6 علب توصيل للقدرة، و8 مقابس، ونحو 40 وحدة إنارة، و800 متر من حوامل الكابلات. ويسميها بنود Ex رغم أن المنطقة مصنفة آمنة، وهو خيار يغطي خطر التسرب عند البرج ويحافظ على مجموعة معيارية واحدة في الموقع كله. وتقف المحطات بجانب كل مضخة وعند مدخل سطح المراوح ليمكن إيقاف المحرك على مرأى من المشغل، وتضيء وحدات الإنارة الحوض ومنطقة المضخات والسلالم، وتخدم المقابس أعمال الصيانة."
   ]
  ],
  "ex": [
   "The utility area is mostly safe area, but the register still lists Ex stations, sockets and luminaires, so a supplier can offer the same range used in the process units. Weather protection and corrosion resistance matter as much as the Ex marking here.",
   "منطقة المرافق آمنة في معظمها، لكن السجل لا يزال يذكر محطات ومقابس ووحدات إنارة Ex، فيستطيع المورد تقديم المجموعة نفسها المستخدمة في وحدات المعالجة. وتهم الحماية من الطقس ومقاومة التآكل هنا بقدر وسم Ex."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-rsub",
  "fac": "refinery",
  "unit": "rsub",
  "track": "og",
  "t": [
   "Substations, control room and analyser houses, in depth",
   "المحطات الفرعية وغرفة التحكم وبيوت أجهزة التحليل بالتفصيل"
  ],
  "lead": [
   "The substations distribute power to every motor and light in the refinery, the control room runs the plant, and analyser houses keep sensitive instruments safe beside the units.",
   "توزع المحطات الفرعية الكهرباء على كل محرك ووحدة إنارة في المصفاة، وتدير غرفة التحكم المصنع، وتحمي بيوت أجهزة التحليل الأجهزة الحساسة بجوار الوحدات."
  ],
  "p": [
   [
    "A refinery needs a controlled place for everything electrical that cannot sit in a hazardous area. The substations receive power from the grid or generators and distribute it to every motor, heater and light; the central control room houses the operators and the control and safety systems; and analyser houses shelter the instruments that check product quality beside each unit. The register counts typically 8 of these buildings in a refinery, with one substation per unit or group of units, which shows how widely the electrical system is spread.",
    "تحتاج المصفاة إلى مكان مضبوط لكل ما هو كهربائي ولا يمكن وضعه في منطقة خطرة. فالمحطات الفرعية تستقبل الكهرباء من الشبكة أو المولدات وتوزعها على كل محرك وسخان ووحدة إنارة، وغرفة التحكم المركزية تضم المشغلين وأنظمة التحكم والسلامة، وبيوت أجهزة التحليل تؤوي الأجهزة التي تفحص جودة المنتجات بجوار كل وحدة. ويحصي السجل عادةً 8 مبانٍ من هذا النوع في المصفاة، مع محطة فرعية لكل وحدة أو مجموعة وحدات، مما يبين مدى انتشار المنظومة الكهربائية."
   ],
   [
    "According to the register, each substation holds MV switchgear, transformers, power control centres (PCCs), motor control centres (MCCs), variable speed drives (VSDs), UPS systems and distribution boards. An MCC is a line-up of drawers, each one a starter for a field motor. The central control room is blast-proof and contains the DCS and safety system cabinets and the operator consoles. Analyser houses are small pressurised buildings next to the units. HVAC units, pressurisation fans and battery rooms serve all of them.",
    "وفق السجل، تضم كل محطة فرعية مفاتيح الجهد المتوسط والمحولات ومراكز التحكم بالقدرة (PCC) ومراكز التحكم بالمحركات (MCC) ومحركات السرعة المتغيرة (VSD) وأنظمة UPS ولوحات التوزيع. ومركز MCC صف من الأدراج، كل منها بادئ تشغيل لمحرك في الموقع. وغرفة التحكم المركزية مقاومة للانفجار وتحتوي خزائن نظام DCS ونظام السلامة ومنصات المشغلين. وبيوت أجهزة التحليل مبانٍ صغيرة مضغوطة بجوار الوحدات. وتخدمها كلها وحدات التكييف ومراوح الضغط وغرف البطاريات."
   ],
   [
    "Power arrives at medium voltage, is switched by the MV switchgear and stepped down by transformers. The PCC distributes low-voltage power to the MCCs, whose starters or VSDs feed each pump, fan and compressor motor through cables that run out along the racks; the LCS in the field tells the starter to run or stop. The UPS and batteries keep control systems, emergency lighting and critical loads alive if supply fails. The buildings stay safe by being outside the zones or by pressurisation: HVAC fans hold the inside above outside pressure so gas cannot enter.",
    "تصل الكهرباء بالجهد المتوسط، فتُفتح وتُغلق بمفاتيح الجهد المتوسط وتخفض المحولات جهدها. ويوزع مركز PCC الكهرباء منخفضة الجهد على مراكز MCC، التي تغذي بواديها أو محركات VSD فيها كل محرك مضخة ومروحة وضاغط عبر كابلات تمتد على الحوامل، وتعطي محطة LCS في الموقع أمر التشغيل أو الإيقاف للبادئ. وتُبقي أنظمة UPS والبطاريات أنظمة التحكم وإنارة الطوارئ والأحمال الحرجة عاملة إذا انقطعت التغذية. وتبقى المباني آمنة بوجودها خارج المناطق الخطرة أو بالضغط: إذ تحافظ مراوح التكييف على ضغط داخلي أعلى من الخارج فلا يدخل الغاز."
   ],
   [
    "Power enters from the grid or on-site generators and flows out to every unit: the Crude and vacuum distillation (CDU/VDU), the Fired heaters, the Hydrotreaters (naphtha, kerosene, diesel), the Hydrocracker, the Fluid catalytic cracker (FCC), the Catalytic reformer (CCR), the Hydrogen plant (SMR), the Sulfur complex (amine, SWS, SRU), the Main pipe racks and air coolers, Offsites: tankage, blending and loading, the Cooling tower and utilities and the Flare network. Signals flow back from field instruments and stations. The cables leave through trenches or a cable floor and run along the Main pipe racks and air coolers.",
    "تدخل الكهرباء من الشبكة أو من مولدات الموقع وتخرج إلى كل وحدة: وحدتي التقطير الجوي والفراغي (CDU/VDU)، والأفران النارية، ووحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل)، ووحدة التكسير الهيدروجيني، ووحدة التكسير الحفزي المائع (FCC)، ووحدة التهذيب الحفزي (CCR)، ومصنع الهيدروجين (SMR)، ومجمع الكبريت (الأمين، SWS، SRU)، وحوامل الأنابيب الرئيسية والمبردات الهوائية، والمرافق الخارجية: الخزانات والخلط والتحميل، وبرج التبريد والمرافق، وشبكة الشعلة. وتعود الإشارات من الأجهزة والمحطات الميدانية. وتخرج الكابلات عبر الخنادق أو أرضية الكابلات وتمتد على حوامل الأنابيب الرئيسية والمبردات الهوائية."
   ],
   [
    "No motor in the refinery runs without its substation, and no unit is controlled without the control room. A substation failure stops all the motors of the units it feeds at once, which is one reason substations are split by unit, so that a single fault does not black out the whole refinery. The UPS protects the control and safety systems so the plant can still be shut down safely during an outage. Loss of building pressurisation can expose the equipment inside to gas, so it is alarmed and acted on.",
    "لا يعمل أي محرك في المصفاة من دون محطته الفرعية، ولا يُتحكم في أي وحدة من دون غرفة التحكم. ويوقف تعطل محطة فرعية جميع محركات الوحدات التي تغذيها دفعة واحدة، وهذا أحد أسباب تقسيم المحطات حسب الوحدات، حتى لا يُطفئ عطل واحد المصفاة كلها. ويحمي نظام UPS أنظمة التحكم والسلامة لكي يمكن إيقاف المصنع بأمان أثناء الانقطاع. وقد يعرّض فقدانُ ضغط المبنى المعداتِ الداخلية للغاز، فيُطلق له إنذار ويُتخذ إجراء."
   ],
   [
    "Substations, control rooms and E-houses sit at the edge of the process area, upwind, with cable trenches or a cable floor leading out to the units. The register classifies them as safe areas, either because they are outside the zones or because they are pressurised, so ordinary industrial switchgear is used inside. The boundary is what needs Ex attention: items at the HVAC intake or on walls and doors facing the process must match the outside zone. Analyser houses rely on the pressurisation principle known as Ex p, in which clean air keeps the inside above outside pressure.",
    "تقع المحطات الفرعية وغرف التحكم والبيوت الكهربائية الجاهزة على طرف منطقة المعالجة، في اتجاه الريح، مع خنادق كابلات أو أرضية كابلات تقود إلى الوحدات. ويصنفها السجل مناطق آمنة، إما لوجودها خارج المناطق الخطرة أو لأنها مضغوطة، فتُستخدم بداخلها مفاتيح صناعية عادية. والحدود هي ما يحتاج إلى عناية Ex: فالبنود عند مدخل هواء التكييف أو على الجدران والأبواب المواجهة للعمليات يجب أن تطابق المنطقة الخارجية. وتعتمد بيوت أجهزة التحليل على مبدأ الضغط المعروف بـ Ex p، حيث يُبقي الهواء النظيف الضغط الداخلي أعلى من الخارجي."
   ],
   [
    "The register typically lists 8 motor control centres, 2 LV switchboards or PCCs, 6 variable speed drives, 2 UPS and battery systems and 4 transformers, all safe-area equipment mounted inside. It also lists 16 Ex socket outlets, about 60 luminaires, 14 emergency escape lights and 1500 m of cable tray. The Ex items belong outside, on walls and at doors facing the process where the neighbouring unit's zone applies; the emergency lights mark the exits, and the cable tray leads out of the buildings toward the racks.",
    "يذكر السجل عادةً 8 مراكز تحكم بالمحركات، ولوحتي مفاتيح جهد منخفض أو PCC، و6 محركات سرعة متغيرة، ونظامي UPS وبطاريات، و4 محولات، وكلها معدات منطقة آمنة مركبة في الداخل. ويذكر أيضًا 16 مقبس Ex، ونحو 60 وحدة إنارة، و14 إنارة طوارئ وهروب، و1500 متر من حوامل الكابلات. ومكان بنود Ex في الخارج، على الجدران وعند الأبواب المواجهة للعمليات حيث تنطبق منطقة الوحدة المجاورة، وتحدد إنارات الطوارئ المخارج، وتقود حوامل الكابلات من المباني نحو الحوامل الرئيسية."
   ]
  ],
  "ex": [
   "Substations are where the safe-area side of the business sits (MCCs, PCCs, VSDs and UPS), while the walls facing the process still need Ex luminaires and sockets. A supplier covering both sides can follow every cable from the switchgear to the field.",
   "المحطات الفرعية هي موضع جانب المنطقة الآمنة من العمل (مراكز MCC وPCC ومحركات VSD وأنظمة UPS)، بينما لا تزال الجدران المواجهة للعمليات تحتاج إلى وحدات إنارة ومقابس Ex. والمورد الذي يغطي الجانبين يستطيع متابعة كل كابل من المفاتيح إلى الموقع."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-refinery-rflare",
  "fac": "refinery",
  "unit": "rflare",
  "track": "og",
  "t": [
   "The flare network, in depth",
   "شبكة الشعلة بالتفصيل"
  ],
  "lead": [
   "The flare network collects gas released by relief valves and blowdown across the refinery and burns it safely at a stack away from the units.",
   "تجمع شبكة الشعلة الغاز المنطلق من صمامات التنفيس والتصريف في أنحاء المصفاة وتحرقه بأمان في مدخنة بعيدة عن الوحدات."
  ],
  "p": [
   [
    "A refinery must be able to get rid of large amounts of gas quickly and safely when pressure rises too high, during upsets, power failures and fires, and during start-up and shutdown. The flare network is that safety outlet: it collects gas from relief valves and depressuring systems across the plant and burns it at a remote stack instead of releasing it near people. The register counts typically 2 flares in a refinery, elevated and ground types. Because it protects every unit, it must work even when everything else has failed.",
    "يجب أن تكون المصفاة قادرة على التخلص من كميات كبيرة من الغاز بسرعة وأمان عندما يرتفع الضغط أكثر من اللازم، أثناء الاضطرابات وانقطاع الكهرباء والحرائق، وأثناء بدء التشغيل والإيقاف. وشبكة الشعلة هي منفذ الأمان هذا: فهي تجمع الغاز من صمامات التنفيس ومنظومات تخفيض الضغط في أنحاء المصنع وتحرقه في مدخنة بعيدة بدل إطلاقه قرب الناس. ويحصي السجل عادةً شعلتين في المصفاة، من النوعين المرتفع والأرضي. ولأنها تحمي كل وحدة، يجب أن تعمل حتى عندما يتعطل كل شيء آخر."
   ],
   [
    "The network starts with relief headers, large pipes that run along the racks from every unit. At the foot of each flare stands a knock-out drum that catches oil and water carried with the gas, with pumps to return that liquid, and a liquid seal drum that stops flame from travelling back into the headers. The stack, self-supported, guyed or on a derrick, carries the flare tip with its pilots and ignition system. The register also lists flare gas recovery compressors, which take small routine flows for use as fuel.",
    "تبدأ الشبكة بمجمعات التنفيس، وهي أنابيب كبيرة تمتد على الحوامل من كل وحدة. وعند قاعدة كل شعلة يقف وعاء فصل السوائل الذي يلتقط الزيت والماء المحمولين مع الغاز، مع مضخات لإعادة هذا السائل، ووعاء السدادة السائلة الذي يمنع اللهب من الارتداد إلى المجمعات. وتحمل المدخنة، ذاتية الدعم أو المشدودة بكابلات أو المحمولة على برج، رأس الشعلة بشعلاته الدليلية ونظام إشعاله. ويذكر السجل أيضًا ضواغط استرجاع غاز الشعلة التي تأخذ التدفقات الروتينية الصغيرة لاستخدامها وقودًا."
   ],
   [
    "When a relief valve opens or a unit depressures, gas flows through the headers to the knock-out drum, where liquid droplets fall out. The gas then bubbles through the seal drum and rises up the stack to the tip, where pilot flames that burn continuously ignite it. Steam can be injected at the tip to mix air into the flame and reduce black smoke. In normal operation, small flows are taken by the flare gas recovery compressors and sent to the fuel gas system, so the flare burns mainly during real releases, start-up and shutdown.",
    "عندما يفتح صمام تنفيس أو تُخفّض وحدة ضغطها، يتدفق الغاز عبر المجمعات إلى وعاء فصل السوائل حيث تسقط القطرات السائلة. ثم يمر الغاز فقاعاتٍ عبر وعاء السدادة ويصعد في المدخنة إلى الرأس، حيث تشعله الشعلات الدليلية المشتعلة باستمرار. ويمكن حقن البخار عند الرأس لخلط الهواء باللهب وتقليل الدخان الأسود. وفي التشغيل العادي تأخذ ضواغط استرجاع غاز الشعلة التدفقات الصغيرة وترسلها إلى منظومة غاز الوقود، فلا تشتعل الشعلة أساسًا إلا أثناء الانطلاقات الفعلية وبدء التشغيل والإيقاف."
   ],
   [
    "Relief, blowdown and purge gas arrive from the process units: the Crude and vacuum distillation (CDU/VDU), the Hydrotreaters (naphtha, kerosene, diesel), the Hydrocracker, the Fluid catalytic cracker (FCC), the Catalytic reformer (CCR), the Hydrogen plant (SMR), the Sulfur complex (amine, SWS, SRU) and Offsites: tankage, blending and loading. The headers run on the Main pipe racks and air coolers. Liquid caught in the knock-out drum is pumped back, recovered gas returns as fuel, and combustion products leave to air. Steam comes from the Cooling tower and utilities, and power from the Substations, control room and analyser houses.",
    "يصل غاز التنفيس والتصريف والتطهير من وحدات المعالجة: وحدتي التقطير الجوي والفراغي (CDU/VDU)، ووحدات المعالجة الهيدروجينية (النافثا والكيروسين والديزل)، ووحدة التكسير الهيدروجيني، ووحدة التكسير الحفزي المائع (FCC)، ووحدة التهذيب الحفزي (CCR)، ومصنع الهيدروجين (SMR)، ومجمع الكبريت (الأمين، SWS، SRU)، والمرافق الخارجية: الخزانات والخلط والتحميل. وتمتد المجمعات على حوامل الأنابيب الرئيسية والمبردات الهوائية. ويُضخ السائل الملتقط في وعاء فصل السوائل عائدًا، ويعود الغاز المسترجع وقودًا، وتخرج نواتج الاحتراق إلى الجو. ويأتي البخار من برج التبريد والمرافق، والكهرباء من المحطات الفرعية وغرفة التحكم وبيوت أجهزة التحليل."
   ],
   [
    "The flare is the last line of protection for the pressure equipment of every unit: relief valves are only useful if their gas has somewhere safe to go. If the flare network is out of service, the units cannot be operated safely, so work that takes it out of service has to be planned with the units shut down. A failure of the pilots, or a knock-out drum overfilling with liquid, could send unburnt gas or burning liquid from the stack. The flare gas recovery system also reduces emissions and saves fuel for the heaters.",
    "الشعلة هي خط الحماية الأخير لمعدات الضغط في كل وحدة: فصمامات التنفيس لا تفيد إلا إذا وجد غازها مكانًا آمنًا يذهب إليه. وإذا خرجت شبكة الشعلة من الخدمة لا يمكن تشغيل الوحدات بأمان، ولذلك يجب التخطيط لأي عمل يخرجها من الخدمة مع إيقاف الوحدات. وقد يؤدي تعطل الشعلات الدليلية، أو امتلاء وعاء فصل السوائل بالسائل، إلى خروج غاز غير محترق أو سائل مشتعل من المدخنة. كما تقلل منظومة استرجاع غاز الشعلة الانبعاثات وتوفر الوقود للأفران."
   ],
   [
    "The flare stands at the edge of the site, at a distance set by heat radiation and noise, with the knock-out drum and pumps at its foot and a sterile area around the stack that is entered only with permits during flaring. The register classifies the area around the drums and pumps as Zone 2, gas group IIC and T3, since gas collected from the hydrogen units can include hydrogen. Equipment must be at least EPL Gc and IIC. Ex d enclosures suit the ignition panel, and Ex e or Ex ec boxes and motors suit the knock-out drum pumps.",
    "تقف الشعلة على طرف الموقع، على مسافة يحددها الإشعاع الحراري والضوضاء، ووعاء فصل السوائل والمضخات عند قاعدتها، مع منطقة معقمة حول المدخنة لا يُدخل إليها أثناء الإشعال إلا بتصاريح. ويصنف السجل المنطقة حول الأوعية والمضخات Zone 2، ومجموعة الغاز IIC، وفئة الحرارة T3، لأن الغاز المجمّع من الوحدات الهيدروجينية قد يحتوي على الهيدروجين. ويجب أن تكون المعدات بمستوى EPL Gc على الأقل وبتصنيف IIC. وتناسب أغلفة Ex d لوحة الإشعال، وتناسب علب ومحركات Ex e أو Ex ec مضخات وعاء فصل السوائل."
   ],
   [
    "The register typically lists 6 local control stations for the knock-out drum pumps and 2 multi-function control panels, including the local Ex ignition panel at grade. Three power junction boxes and 4 instrument junction boxes connect the pumps, the pilot thermocouples or flame monitors, the header flow meter and the drum level instruments. About 16 luminaires light the drum area, 2 socket outlets serve maintenance, and around 400 m of cable tray and 40 Ex cable glands carry the cables. The register also notes aviation obstruction lights on the stack and heat tracing on drains.",
    "يذكر السجل عادةً 6 محطات تحكم محلية لمضخات وعاء فصل السوائل ولوحتي تحكم متعددتي الوظائف، منها لوحة الإشعال المحلية Ex على مستوى الأرض. وتوصل 3 علب توصيل للقدرة و4 علب توصيل للأجهزة المضخاتِ والمزدوجات الحرارية للشعلات الدليلية أو مراقبات اللهب وعداد تدفق المجمع وأجهزة مستوى الوعاء. وتضيء نحو 16 وحدة إنارة منطقة الأوعية، ويخدم مقبسان الصيانة، وتحمل نحو 400 متر من حوامل الكابلات و40 جلبة كابل Ex الكابلات. ويذكر السجل أيضًا أضواء التحذير الجوي على المدخنة والتتبع الحراري على المصارف."
   ]
  ],
  "ex": [
   "Flare packages are small but safety-critical: an IIC ignition panel, pump stations and luminaires that must work during an emergency. Reliability and clear IIC certification count for more than the price per item in this unit.",
   "حزم الشعلة صغيرة لكنها حرجة للسلامة: لوحة إشعال IIC، ومحطات للمضخات، ووحدات إنارة يجب أن تعمل أثناء الطوارئ. وتحسب الموثوقية ووضوح شهادة IIC أكثر من سعر البند في هذه الوحدة."
  ],
  "src": [],
  "srcText": "Sources: Fluid catalytic cracking - Wikipedia (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking); Hydrodesulfurization - Wikipedia (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming - Wikipedia (https://en.wikipedia.org/wiki/Catalytic_reforming); Steam reforming - Wikipedia (https://en.wikipedia.org/wiki/Steam_reforming); Claus process - Wikipedia (https://en.wikipedia.org/wiki/Claus_process); Cracking (chemistry) - Wikipedia (https://en.wikipedia.org/wiki/Hydrocracking); Oil refinery - Wikipedia (https://en.wikipedia.org/wiki/Oil_refinery); Vacuum distillation - Wikipedia (https://en.wikipedia.org/wiki/Vacuum_distillation); Amine gas treating - Wikipedia (https://en.wikipedia.org/wiki/Amine_gas_treating); Gas flare - Wikipedia (https://en.wikipedia.org/wiki/Gas_flare); Cooling tower - Wikipedia (https://en.wikipedia.org/wiki/Cooling_tower); Pressure swing adsorption - Wikipedia (https://en.wikipedia.org/wiki/Pressure_swing_adsorption); Electrical equipment in hazardous areas - Wikipedia (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register"
 },
 {
  "id": "c-petchem-furn",
  "fac": "petchem",
  "unit": "furn",
  "track": "og",
  "t": [
   "The cracking furnaces, in depth",
   "أفران التكسير، بتعمق"
  ],
  "lead": [
   "A row of tall furnaces heats ethane or naphtha with steam to about 850 °C for milliseconds, breaking it into ethylene, propylene and other building blocks.",
   "صف من الأفران العالية يسخّن الإيثان أو النافثا مع البخار إلى نحو 850 °C لأجزاء من الثانية، فيكسرها إلى إيثيلين وبروبيلين ولبنات بناء أخرى."
  ],
  "p": [
   [
    "The steam cracker is the heart of a petrochemical complex, and the cracking furnaces are where its chemistry happens. Their job is to break the larger molecules of ethane, propane, butane or naphtha into the small, reactive molecules the rest of the complex needs, mainly ethylene and propylene, the raw materials of plastics. That breaking requires intense heat applied for a very short time, which only a fired furnace can deliver at this scale. In the register's description a complex has a row of 8 to 15 tall furnaces, each one a separate unit that can be taken offline while the others keep running.",
    "وحدة التكسير بالبخار هي قلب مجمّع البتروكيماويات، وأفران التكسير هي المكان الذي تحدث فيه كيمياؤها. ومهمتها كسر الجزيئات الأكبر من الإيثان أو البروبان أو البيوتان أو النافثا إلى الجزيئات الصغيرة النشطة التي يحتاجها باقي المجمّع، وأهمها الإيثيلين والبروبيلين، وهما المادتان الخام للبلاستيك. ويتطلب هذا الكسر حرارة شديدة تُطبق لوقت قصير جداً، ولا يستطيع تقديمها بهذا الحجم إلا فرن يعمل بالحرق. ووفق وصف السجل يضم المجمّع صفاً من 8 إلى 15 فرناً عالياً، كل منها وحدة مستقلة يمكن إخراجها من الخدمة بينما تواصل الأخرى العمل."
   ],
   [
    "Each furnace has a firebox, the radiant section, lined with refractory and lit by rows of burners on the floor and walls, through which hang long alloy tubes called coils. Above it, the convection section recovers heat from the flue gas to preheat feed and raise steam. At the outlet, transfer-line exchangers cool the cracked gas sharply. Fans supply combustion air or draw flue gas up the stack, which on many designs is an induced-draft fan driven by a large motor. A burner management system with flame scanners, igniters and fuel valves supervises firing, and a decoking system cleans the coils.",
    "لكل فرن حجرة احتراق، هي القسم الإشعاعي، مبطنة بمواد حرارية وتُشعلها صفوف من الحارقات على الأرضية والجدران، وتتدلى خلالها أنابيب طويلة من السبائك تسمى الملفات. وفوقها يستعيد قسم الحمل الحرارةَ من غاز المداخن لتسخين التغذية مسبقاً وتوليد البخار. وعند المخرج تبرّد مبادلات خط النقل الغازَ المكسَّر تبريداً حاداً. وتوفّر المراوح هواء الاحتراق أو تسحب غاز المداخن صعوداً في المدخنة، وفي تصاميم كثيرة تكون مروحة سحب مستحث يديرها محرك كبير. ويشرف نظام إدارة الحارقات بمجسات اللهب والمشعلات وصمّامات الوقود على الإشعال، وينظّف نظام إزالة الفحم الملفات."
   ],
   [
    "Feed is mixed with steam and preheated in the convection section, then enters the radiant coils, where flame heat raises it to around 850 °C in the absence of oxygen. The gas spends only milliseconds in the hot zone, moving close to the speed of sound, long enough for molecules to split but short enough to limit unwanted reactions. At the outlet it is quenched at once to freeze the product mix. Over time, carbon builds up inside the coils, so every few months a furnace is isolated and steam mixed with air is blown through to burn the coke away.",
    "تُخلط التغذية بالبخار وتُسخّن مسبقاً في قسم الحمل، ثم تدخل الملفات الإشعاعية حيث ترفع حرارة اللهب درجتها إلى نحو 850 °C في غياب الأكسجين. ولا يقضي الغاز في المنطقة الساخنة إلا أجزاء من الألف من الثانية، متحركاً بسرعة تقارب سرعة الصوت، وهي مدة تكفي لانقسام الجزيئات وتقصر بما يحد من التفاعلات غير المرغوبة. وعند المخرج يُبرَّد فوراً لتثبيت مزيج المنتجات. ومع الوقت يتراكم الكربون داخل الملفات، لذا يُعزل الفرن كل بضعة أشهر ويُنفخ فيه بخار ممزوج بالهواء لحرق الفحم."
   ],
   [
    "Fresh feed of ethane or naphtha arrives from outside the complex, joined by ethane and propane recycled from the Cold box and fractionation, where they are separated from the products and sent back to be cracked again. Hot cracked gas leaves the furnaces, passes the quench and goes to the Cracked-gas, propylene and ethylene compressors. Fuel for the burners is largely the methane and hydrogen-rich tail gas from the cold section. Fan motors, igniters and the burner panels draw power from the Substations and control, where the burner management and control systems also report.",
    "تصل التغذية الجديدة من الإيثان أو النافثا من خارج المجمّع، وينضم إليها الإيثان والبروبان المعادان من الصندوق البارد والتجزئة، حيث يُفصلان عن المنتجات ويُرسلان لتكسيرهما من جديد. ويغادر الغاز المكسَّر الساخن الأفران، ويمر بالتبريد السريع، ويذهب إلى ضواغط الغاز المكسَّر والبروبيلين والإيثيلين. ووقود الحارقات في معظمه الغاز المتبقي الغني بالميثان والهيدروجين القادم من القسم البارد. وتستمد محركات المراوح والمشعلات ولوحات الحارقات الكهرباءَ من المحطات الفرعية والتحكم، حيث تُبلّغ أيضاً أنظمة إدارة الحارقات والتحكم."
   ],
   [
    "Every downstream unit in the complex lives on what the furnaces make. Cracked gas feeds the compressors and cold section, which in turn feed the polymer plant, the silos and finally the customers. Because the furnaces work in parallel, one furnace down for decoking only trims output, but a loss of several, or of the fuel or fan supply, cuts ethylene production directly. A furnace trip also upsets the compressors downstream by changing gas flow suddenly. Their burner management system is therefore critical: it keeps flames stable and safe and shuts fuel off instantly if a flame is lost.",
    "تعيش كل وحدة لاحقة في المجمّع على ما تنتجه الأفران. فالغاز المكسَّر يغذي الضواغط والقسم البارد، اللذين يغذيان بدورهما مصنع البوليمر والصوامع وأخيراً العملاء. ولأن الأفران تعمل على التوازي فإن توقف فرن واحد لإزالة الفحم لا يقلص الإنتاج إلا قليلاً، لكن فقدان عدة أفران، أو فقدان الوقود أو المراوح، يقلص إنتاج الإيثيلين مباشرة. ويربك تعثر الفرن أيضاً الضواغط اللاحقة بتغيير تدفق الغاز فجأة. لذا فنظام إدارة الحارقات حرج: فهو يبقي اللهب مستقراً وآمناً ويقطع الوقود فوراً إذا انطفأ اللهب."
   ],
   [
    "The furnaces stand outdoors at the edge of the unit, upwind and separated from the hydrocarbon equipment, because an open flame is itself an ignition source and must not meet a leak. Around them, gas from fuel lines, feed flanges and valves is expected only abnormally, so the area is Zone 2. Ethylene places the complex in gas group IIB, and the facility's temperature class is T2, which allows surfaces up to 300 °C. Equipment near the furnaces may be Ex nA or Ex ec, Ex e or Ex d, and must also withstand radiant heat from the firebox.",
    "تقف الأفران في الهواء الطلق عند حافة الوحدة، في اتجاه الريح ومفصولة عن معدات الهيدروكربونات، لأن اللهب المكشوف هو نفسه مصدر اشتعال ويجب ألا يلتقي بتسرب. وحولها لا يُتوقع الغاز من خطوط الوقود وشفاه التغذية والصمّامات إلا على نحو غير طبيعي، لذا تُصنَّف المنطقة Zone 2. ويضع الإيثيلين المجمّعَ في مجموعة الغاز IIB، وفئة الحرارة للمنشأة T2 التي تسمح بأسطح تصل إلى 300 °C. ويمكن أن تكون المعدات قرب الأفران Ex nA أو Ex ec أو Ex e أو Ex d، ويجب أن تتحمل أيضاً الحرارة المشعة من حجرة الاحتراق."
   ],
   [
    "The register typically lists 4 local control stations (LCS) per furnace, one beside each draft fan motor, matching 4 Ex motors, and 2 multi-function control panels, the local burner panels, often Ex d with push buttons and lamps, used for light-off. 2 power junction boxes feed the fans and igniters, while 6 instrument junction boxes collect flame scanner, tube thermocouple and draft signals. 30 Ex luminaires and 6 emergency or escape lights light the burner floor and platforms, and 2 socket outlets serve maintenance. About 250 m of cable tray and 50 Ex cable glands complete each furnace.",
    "يذكر السجل عادةً 4 محطات تحكم محلي (LCS) لكل فرن، واحدة بجانب كل محرك مروحة سحب، تطابق 4 محركات Ex، ولوحتي تحكم متعددتي الوظائف هما لوحتا الحارقات المحليتان، وغالباً ما تكونان Ex d بأزرار ضغط ومصابيح، وتُستخدمان للإشعال. وتغذي علبتا توصيل كهربائي المراوحَ والمشعلات، بينما تجمع 6 علب توصيل للأجهزة إشارات مجسات اللهب والمزدوجات الحرارية للأنابيب والسحب. وتضيء 30 وحدة إنارة Ex و6 وحدات إنارة طوارئ أو هروب أرضيةَ الحارقات والمنصات، ويخدم مقبسان أعمال الصيانة. ويكمل كل فرن نحو 250 m من حوامل الكابلات و50 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "With 8 to 15 furnaces, every item repeats many times: burner panels, fan stations, junction boxes and luminaires rated for IIB and able to stand radiant heat near the firebox.",
   "مع 8 إلى 15 فرناً يتكرر كل بند مرات كثيرة: لوحات الحارقات ومحطات المراوح وعلب التوصيل ووحدات الإنارة المصنفة لـ IIB والقادرة على تحمل الحرارة المشعة قرب حجرة الاحتراق."
  ],
  "src": [],
  "srcText": "Sources: Steam cracking (https://en.wikipedia.org/wiki/Steam_cracking); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-petchem-cgc",
  "fac": "petchem",
  "unit": "cgc",
  "track": "og",
  "t": [
   "The cracked-gas, propylene and ethylene compressors, in depth",
   "ضواغط الغاز المكسَّر والبروبيلين والإيثيلين، بتعمق"
  ],
  "lead": [
   "Compressors of 30 to 80 MW raise the cracked gas to separation pressure and drive the propylene and ethylene refrigeration loops of the cold section.",
   "ضواغط بقدرة 30 إلى 80 MW ترفع الغاز المكسَّر إلى ضغط الفصل وتدير حلقتي تبريد البروبيلين والإيثيلين في القسم البارد."
  ],
  "p": [
   [
    "Cracked gas leaves the furnaces at low pressure, but the cold section can only separate it efficiently at high pressure and very low temperature. The compressor house provides both: the cracked-gas compressor raises the pressure of the process gas, and the propylene and ethylene compressors drive the refrigeration loops that chill the cold section. Together they are the largest machines in the complex. In the register they are 30 to 80 MW machines driven by steam turbines or motors, and a typical complex has three of them, one for each service.",
    "يغادر الغاز المكسَّر الأفران بضغط منخفض، لكن القسم البارد لا يستطيع فصله بكفاءة إلا عند ضغط عالٍ وحرارة منخفضة جداً. ويوفّر بيت الضواغط الأمرين: فضاغط الغاز المكسَّر يرفع ضغط غاز العملية، وضاغطا البروبيلين والإيثيلين يديران حلقات التبريد التي تبرّد القسم البارد. وهي معاً أكبر الآلات في المجمّع. وفي السجل هي آلات بقدرة 30 إلى 80 MW تديرها توربينات بخارية أو محركات، ويضم المجمّع النموذجي ثلاثاً منها، واحدة لكل خدمة."
   ],
   [
    "Each machine is a centrifugal compressor with several casings on one shaft, driven by a steam turbine or a large electric motor, sometimes through a gearbox. The cracked-gas compressor has stages with intercoolers and knock-out drums between them, plus a caustic wash tower part-way along to remove acid gases. Each train carries a lube oil console, a seal-gas system, anti-surge valves and a unit control panel. The compressor house is a large building with an overhead crane, ventilation fans, gas detectors and fire protection, with auxiliary skids lined up beside the machines.",
    "كل آلة ضاغط طارد مركزي بعدة أغلفة على عمود واحد، يديره توربين بخاري أو محرك كهربائي كبير، أحياناً عبر علبة تروس. ولضاغط الغاز المكسَّر مراحل بينها مبردات بينية وأوعية فصل السوائل، إضافة إلى برج غسل كاوي في منتصف المسار لإزالة الغازات الحمضية. وتحمل كل سلسلة وحدة زيت تزييت ونظام غاز إحكام وصمّامات منع التموج ولوحة تحكم الوحدة. وبيت الضواغط مبنى كبير برافعة علوية ومراوح تهوية وكاشفات غاز وحماية من الحريق، مع زلّاجات مساعدة مصفوفة بجانب الآلات."
   ],
   [
    "The cracked-gas compressor works in stages: three in a primary section and one or two more in a secondary section. After each stage the gas is cooled, which condenses water and heavier hydrocarbons that are drained off in the knock-out drums, and the caustic tower strips out carbon dioxide and hydrogen sulphide. The refrigeration compressors work like a household refrigerator on an industrial scale: they compress propylene or ethylene vapour, which then condenses, is let down in pressure, and boils in the cold section's exchangers, taking heat from the process. Anti-surge control protects every machine.",
    "يعمل ضاغط الغاز المكسَّر على مراحل: ثلاث في قسم أولي وواحدة أو اثنتان أخريان في قسم ثانوي. وبعد كل مرحلة يُبرَّد الغاز، فيتكثف الماء والهيدروكربونات الأثقل وتُصرّف في أوعية فصل السوائل، ويزيل البرج الكاوي ثاني أكسيد الكربون وكبريتيد الهيدروجين. وتعمل ضواغط التبريد كثلاجة منزلية على نطاق صناعي: فهي تضغط بخار البروبيلين أو الإيثيلين الذي يتكثف بعد ذلك، ثم يُخفض ضغطه، ويغلي في مبادلات القسم البارد آخذاً الحرارة من العملية. ويحمي التحكم في منع التموج كل آلة."
   ],
   [
    "Quenched cracked gas arrives from the Cracking furnaces. After compression and cleaning it goes to the Cold box and fractionation for separation. The propylene and ethylene refrigerants circulate in closed loops between this house and the cold section's exchangers. Liquids knocked out between stages are sent to recovery. Motor drivers and auxiliaries are fed from the Substations and control, and where steam turbines drive the machines, steam raised partly from furnace waste heat supplies them. Vibration, temperature and trip signals report to the control and safety systems.",
    "يصل الغاز المكسَّر المبرَّد من أفران التكسير. وبعد ضغطه وتنظيفه يذهب إلى الصندوق البارد والتجزئة للفصل. ويدور مبرّدا البروبيلين والإيثيلين في حلقات مغلقة بين هذا البيت ومبادلات القسم البارد. وتُرسل السوائل المفصولة بين المراحل إلى الاستعادة. وتُغذّى المحركات الدافعة والأنظمة المساعدة من المحطات الفرعية والتحكم، وحيث تدير التوربينات البخارية الآلات يغذيها بخار يُولَّد جزئياً من الحرارة المهدرة للأفران. وتُبلّغ إشارات الاهتزاز والحرارة والتعثر إلى أنظمة التحكم والسلامة."
   ],
   [
    "Nothing beyond the furnaces can work without this house. If the cracked-gas compressor trips, gas from the furnaces has nowhere to go and must be flared while the furnaces cut back, and the cold section and polymer plant lose feed. If a refrigeration compressor trips, the cold section warms and stops separating, so ethylene and propylene go off specification. Because one machine stops so much of the complex, its auxiliaries, the lube and seal systems with their pumps and heaters, are duplicated and each motor has its own local control station.",
    "لا يمكن لأي شيء بعد الأفران أن يعمل من دون هذا البيت. فإذا تعثر ضاغط الغاز المكسَّر لا يجد غاز الأفران مكاناً يذهب إليه ويجب حرقه في الشعلة بينما تخفض الأفران إنتاجها، ويفقد القسم البارد ومصنع البوليمر تغذيتهما. وإذا تعثر ضاغط تبريد يدفأ القسم البارد ويتوقف عن الفصل، فيخرج الإيثيلين والبروبيلين عن المواصفات. ولأن آلة واحدة توقف جزءاً كبيراً من المجمّع تكون أنظمتها المساعدة، أنظمة التزييت والإحكام بمضخاتها وسخاناتها، مزدوجة، ولكل محرك محطة تحكم محلي خاصة به."
   ],
   [
    "The machines sit inside a compressor house, built for noise control, weather protection and maintenance under a crane. Compressor seals, vents and drains release gas in normal operation, and the building limits natural dilution, so the inside is Zone 1. Ethylene, a IIB gas, sets the gas group, and the facility's temperature class is T2; where hydrogen-rich streams are present some areas move to IIC. Only Zone 1 protection is acceptable: Ex d, Ex e, Ex i, Ex p or Ex m. Forced ventilation and gas detectors that trip equipment and raise alarms are part of the building design.",
    "تقع الآلات داخل بيت ضواغط مبني للحد من الضوضاء والحماية من الطقس والصيانة تحت رافعة. وتطلق مانعات تسرب الضواغط وفتحات التنفيس والتصريف غازاً في التشغيل العادي، ويحد المبنى من التخفيف الطبيعي، لذا يُصنَّف الداخل Zone 1. ويحدد الإيثيلين، وهو غاز من IIB، مجموعة الغاز، وفئة الحرارة للمنشأة T2؛ وحيث توجد تيارات غنية بالهيدروجين تنتقل بعض المناطق إلى IIC. ولا تُقبل إلا حماية Zone 1: Ex d أو Ex e أو Ex i أو Ex p أو Ex m. والتهوية القسرية وكاشفات الغاز التي تفصل المعدات وتطلق الإنذارات جزء من تصميم المبنى."
   ],
   [
    "The register typically lists 10 local control stations (LCS), one for each auxiliary motor such as lube pumps, seal-gas heaters and cooler fans, matching 10 Ex motors, and 4 emergency stop stations at the exits of the house. 6 power junction boxes and 10 instrument junction boxes sit along the skid edges, the latter carrying vibration, bearing temperature and surge signals. An Ex distribution board feeds 40 Ex luminaires, 8 emergency or escape lights and 4 socket outlets inside the house. About 400 m of cable tray and 100 Ex cable glands complete the list.",
    "يذكر السجل عادةً 10 محطات تحكم محلي (LCS)، واحدة لكل محرك مساعد مثل مضخات التزييت وسخانات غاز الإحكام ومراوح المبردات، تطابق 10 محركات Ex، و4 محطات إيقاف طارئ عند مخارج البيت. وتقع 6 علب توصيل كهربائي و10 علب توصيل للأجهزة على حواف الزلّاجات، وتحمل الأخيرة إشارات الاهتزاز وحرارة المحامل والتموج. وتغذي لوحة توزيع Ex واحدة 40 وحدة إنارة Ex و8 وحدات إنارة طوارئ أو هروب و4 مقابس داخل البيت. ويكمل القائمةَ نحو 400 m من حوامل الكابلات و100 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "An indoor Zone 1 in a IIB plant, with IIC pockets: a supplier should offer Ex d or Ex de stations, boxes, boards and luminaires marked at least IIB, preferably IIC, and T2 or cooler.",
   "منطقة Zone 1 داخلية في مصنع IIB مع جيوب IIC: ينبغي للمورّد تقديم محطات وعلب ولوحات ووحدات إنارة Ex d أو Ex de موسومة IIB على الأقل، ويفضَّل IIC، وT2 أو أبرد."
  ],
  "src": [],
  "srcText": "Sources: Steam cracking (https://en.wikipedia.org/wiki/Steam_cracking); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-petchem-cold",
  "fac": "petchem",
  "unit": "cold",
  "track": "og",
  "t": [
   "The cold box and fractionation, in depth",
   "الصندوق البارد والتجزئة، بتعمق"
  ],
  "lead": [
   "A chain of chilled columns, the tallest on site, separates cracked gas into hydrogen, methane, ethylene, propylene and heavier cuts.",
   "سلسلة من الأبراج المبرّدة، الأعلى في الموقع، تفصل الغاز المكسَّر إلى هيدروجين وميثان وإيثيلين وبروبيلين وأجزاء أثقل."
  ],
  "p": [
   [
    "Cracked gas is a mixture of hydrogen, methane, ethylene, ethane, propylene, propane and heavier molecules, and the polymer plant needs ethylene and propylene of very high purity. The cold box and fractionation unit performs that separation. It chills the gas until most components condense, then distils them apart one by one in a train of columns. In the register's description these include the demethaniser, the deethaniser and the C2 and C3 splitters, the tallest columns on the site, rising up to 90 m. A complex has one such unit, and its output is the main product of the cracker.",
    "الغاز المكسَّر مزيج من الهيدروجين والميثان والإيثيلين والإيثان والبروبيلين والبروبان وجزيئات أثقل، ومصنع البوليمر يحتاج إلى إيثيلين وبروبيلين بنقاوة عالية جداً. وتؤدي وحدة الصندوق البارد والتجزئة هذا الفصل. فهي تبرّد الغاز حتى يتكثف معظم مكوناته، ثم تفصلها بالتقطير واحداً تلو الآخر في سلسلة من الأبراج. ووفق وصف السجل تشمل هذه برج إزالة الميثان، وبرج إزالة الإيثان، وبرجي فصل C2 وC3، وهي أعلى الأبراج في الموقع إذ تصل إلى 90 m. ويضم المجمّع وحدة واحدة كهذه، وإنتاجها هو المنتج الرئيسي لوحدة التكسير."
   ],
   [
    "The cold box is an insulated steel casing packed with plate-fin heat exchangers, made of thin aluminium plates, where outgoing cold streams chill incoming gas. Beyond it stand the columns, tall vessels full of trays or packing, each with a reboiler at the bottom to add heat, a condenser at the top to remove it, a reflux drum and reflux pumps. Product and bottoms pumps move liquids between columns, and air coolers with fans reject heat. A reactor that converts traces of acetylene is part of the line-up. Ladders and platforms climb every column to its top.",
    "الصندوق البارد غلاف فولاذي معزول محشو بمبادلات حرارية من الصفائح والزعانف، مصنوعة من صفائح ألومنيوم رقيقة، تبرّد فيها التيارات الباردة الخارجة الغازَ الداخل. وبعده تقف الأبراج، وهي أوعية عالية مملوءة بالصواني أو الحشوات، لكل منها مرجل في الأسفل لإضافة الحرارة، ومكثف في الأعلى لإزالتها، ووعاء ارتجاع ومضخات ارتجاع. وتنقل مضخات المنتجات والقيعان السوائل بين الأبراج، وتطرد المبردات الهوائية بمراوحها الحرارة. ومفاعل يحوّل آثار الأسيتيلين جزء من التشكيلة. وتصعد السلالم والمنصات كل برج حتى قمته."
   ],
   [
    "Distillation separates by boiling point: in each column vapour rises and liquid falls across the trays, the light components collecting at the top and heavier ones at the bottom. The cold, compressed gas first reaches the demethaniser, whose overhead of hydrogen and methane is chilled further, to about −157 °C, to split hydrogen from methane. The bottoms pass to the deethaniser, then to the C2 splitter, which takes ethylene overhead and returns ethane. A depropaniser and C3 splitter do the same for propylene and propane, and a debutaniser separates the C4 cut from heavier pyrolysis gasoline. Acetylene is hydrogenated along the way.",
    "يفصل التقطير حسب درجة الغليان: ففي كل برج يصعد البخار وينزل السائل عبر الصواني، فتتجمع المكونات الخفيفة في الأعلى والأثقل في الأسفل. ويصل الغاز البارد المضغوط أولاً إلى برج إزالة الميثان، الذي يُبرَّد ناتجه العلوي من الهيدروجين والميثان أكثر، إلى نحو −157 °C، لفصل الهيدروجين عن الميثان. وتنتقل القيعان إلى برج إزالة الإيثان، ثم إلى برج فصل C2 الذي يأخذ الإيثيلين من الأعلى ويعيد الإيثان. ويفعل برج إزالة البروبان وبرج فصل C3 الشيء نفسه للبروبيلين والبروبان، ويفصل برج إزالة البيوتان جزء C4 عن بنزين التحلل الحراري الأثقل. ويُهدرج الأسيتيلين على طول الطريق."
   ],
   [
    "Compressed, cleaned cracked gas arrives from the Cracked-gas, propylene and ethylene compressors, which also supply the propylene and ethylene refrigerants circulating through the cold box. Polymer-grade ethylene and propylene leave for the Polymer plant (PE / PP). Ethane and propane go back to the Cracking furnaces to be cracked again, and methane and hydrogen become fuel for the furnaces or a hydrogen product. The C4 cut and pyrolysis gasoline leave the complex as by-products. Every pump and fan motor and all platform lighting is fed from the Substations and control.",
    "يصل الغاز المكسَّر المضغوط والمنظف من ضواغط الغاز المكسَّر والبروبيلين والإيثيلين، التي توفّر أيضاً مبرّدي البروبيلين والإيثيلين اللذين يدوران عبر الصندوق البارد. ويغادر الإيثيلين والبروبيلين بدرجة البوليمر إلى مصنع البوليمر (PE / PP). ويعود الإيثان والبروبان إلى أفران التكسير لتكسيرهما من جديد، ويصبح الميثان والهيدروجين وقوداً للأفران أو منتجاً هيدروجينياً. ويغادر جزء C4 وبنزين التحلل الحراري المجمّعَ كمنتجات ثانوية. وتُغذّى كل محركات المضخات والمراوح وكل إنارة المنصات من المحطات الفرعية والتحكم."
   ],
   [
    "This unit turns cracked gas into sellable products, so its purity decides whether the polymer plant can run: polyethylene catalysts are so sensitive that polymer-grade ethylene must hold impurities below about 5 parts per million. Its recycle of ethane and propane also feeds the furnaces. If a column upsets, ethylene goes off specification and must be held back or flared; if the unit stops, the compressors and furnaces must cut back because the gas has nowhere to go. The many pump motors are therefore duplicated, and each has a local control station at grade for safe isolation.",
    "تحوّل هذه الوحدة الغاز المكسَّر إلى منتجات قابلة للبيع، لذا تقرر نقاوتها ما إذا كان مصنع البوليمر قادراً على العمل: فمحفزات البولي إيثيلين حساسة إلى حد أن الإيثيلين بدرجة البوليمر يجب أن تبقى شوائبه دون نحو 5 أجزاء في المليون. ويغذي ما تعيده من إيثان وبروبان الأفرانَ أيضاً. وإذا اضطرب برج يخرج الإيثيلين عن المواصفات ويجب حجزه أو حرقه في الشعلة؛ وإذا توقفت الوحدة يجب أن تخفض الضواغط والأفران إنتاجها لأن الغاز لا يجد مكاناً يذهب إليه. لذا تكون محركات المضخات الكثيرة مزدوجة، ولكل منها محطة تحكم محلي على مستوى الأرض للعزل الآمن."
   ],
   [
    "The columns stand outdoors in a line beside the pipe rack on concrete plinths, where wind disperses leaks and the heights can be reached by stairs and platforms. Flanges, valves and pump seals release gas only abnormally in the open air, so the area is Zone 2, gas group IIB because of ethylene, T2; the hydrogen-rich overhead of the demethaniser can raise local equipment to IIC. Ex nA or Ex ec lights and boxes are acceptable here alongside Ex d and Ex e, and instruments often use Ex i. Cold equipment and tall, exposed structures add low-temperature, wind and UV demands.",
    "تقف الأبراج في الهواء الطلق في صف بجانب حامل الأنابيب على قواعد خرسانية، حيث تبدد الرياح التسربات ويمكن بلوغ الارتفاعات عبر السلالم والمنصات. ولا تطلق الشفاه والصمّامات ومانعات تسرب المضخات غازاً إلا على نحو غير طبيعي في الهواء الطلق، لذا تُصنَّف المنطقة Zone 2، مجموعة الغاز IIB بسبب الإيثيلين، T2؛ وقد يرفع الناتج العلوي الغني بالهيدروجين لبرج إزالة الميثان المعداتِ المحلية إلى IIC. وتُقبل هنا الإنارة والعلب Ex nA أو Ex ec إلى جانب Ex d وEx e، وكثيراً ما تستخدم الأجهزة Ex i. وتضيف المعدات الباردة والهياكل العالية المكشوفة متطلبات الحرارة المنخفضة والرياح والأشعة فوق البنفسجية."
   ],
   [
    "The register gives this unit the largest counts in the complex: typically 30 local control stations (LCS) at grade, one per pump and fan motor, matching 30 Ex motors, and 3 emergency stop stations at column bases and stair heads. 10 power junction boxes and 20 instrument junction boxes sit on several platform levels; the intrinsically safe instrument cables are run separately from power cables. 4 Ex distribution boards switch the platform lighting and feed 12 socket outlets. 200 Ex luminaires and 30 emergency or escape lights climb the columns, served by about 2,000 m of cable tray and 300 Ex cable glands.",
    "يمنح السجل هذه الوحدة أكبر الأعداد في المجمّع: عادةً 30 محطة تحكم محلي (LCS) على مستوى الأرض، واحدة لكل محرك مضخة ومروحة، تطابق 30 محرك Ex، و3 محطات إيقاف طارئ عند قواعد الأبراج ورؤوس السلالم. وتقع 10 علب توصيل كهربائي و20 علبة توصيل للأجهزة على عدة مستويات منصات؛ وتُمدّ كابلات الأجهزة ذاتية الأمان منفصلة عن كابلات القدرة. وتشغّل 4 لوحات توزيع Ex إنارة المنصات وتغذي 12 مقبساً. وتصعد 200 وحدة إنارة Ex و30 وحدة إنارة طوارئ أو هروب الأبراجَ، يخدمها نحو 2,000 m من حوامل الكابلات و300 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "This is the complex's largest single Ex lighting and control package: hundreds of luminaires and dozens of stations, boards and boxes marked at least IIB and T2, with IIC items near hydrogen-rich streams.",
   "هذه أكبر حزمة إنارة وتحكم Ex منفردة في المجمّع: مئات من وحدات الإنارة وعشرات المحطات واللوحات والعلب الموسومة IIB وT2 على الأقل، مع بنود IIC قرب التيارات الغنية بالهيدروجين."
  ],
  "src": [],
  "srcText": "Sources: Steam cracking (https://en.wikipedia.org/wiki/Steam_cracking); Polyethylene (https://en.wikipedia.org/wiki/Polyethylene); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-petchem-poly",
  "fac": "petchem",
  "unit": "poly",
  "track": "og",
  "t": [
   "The polymer plant (PE / PP), in depth",
   "مصنع البوليمر (PE / PP)، بتعمق"
  ],
  "lead": [
   "Reactors join ethylene or propylene molecules into long chains, and extruders turn the resulting powder into pellets, inside large buildings full of small motors.",
   "مفاعلات تربط جزيئات الإيثيلين أو البروبيلين في سلاسل طويلة، وتحوّل البثّاقات المسحوق الناتج إلى حبيبات، داخل مبانٍ كبيرة مليئة بالمحركات الصغيرة."
  ],
  "p": [
   [
    "Ethylene and propylene are gases that few customers can use directly; the market wants plastic. The polymer plant converts them into polyethylene (PE) and polypropylene (PP), the two most common plastics, and delivers them as pellets that factories melt and mould into film, pipes, containers and parts. It is where the complex adds most of its value. In the register's description the plant is a series of reactors, degassing vessels, extruders and pelletisers housed in large buildings, with many small motors for conveyors, rotary valves and blowers. A typical complex has two such plants, one for each polymer.",
    "الإيثيلين والبروبيلين غازان لا يستطيع إلا قليل من العملاء استخدامهما مباشرة؛ فالسوق يريد البلاستيك. ويحوّلهما مصنع البوليمر إلى البولي إيثيلين (PE) والبولي بروبيلين (PP)، أكثر نوعين شيوعاً من البلاستيك، ويسلّمهما حبيباتٍ تصهرها المصانع وتشكّلها أغشيةً وأنابيب وحاويات وقطعاً. وهو المكان الذي يضيف فيه المجمّع معظم قيمته. ووفق وصف السجل المصنع سلسلة من المفاعلات وأوعية إزالة الغاز والبثّاقات وآلات التحبيب داخل مبانٍ كبيرة، مع محركات صغيرة كثيرة للنواقل والصمّامات الدوّارة والنافخات. ويضم المجمّع النموذجي مصنعين كهذين، واحداً لكل بوليمر."
   ],
   [
    "The main parts are the polymerisation reactors, vessels where monomer meets a catalyst; purge or degassing vessels that remove unreacted gas from the polymer powder; an extruder, a long heated barrel with a screw driven by a big motor, which melts and mixes the powder with additives; and a pelletiser that cuts the molten strands into pellets under water. Around them are catalyst preparation, recycle gas compressors, dryers, and pneumatic conveying lines with blowers and rotary valves that move powder and pellets. Control rooms and motor rooms sit inside or beside the process buildings.",
    "الأجزاء الرئيسية هي مفاعلات البلمرة، وهي أوعية يلتقي فيها المونومر بالمحفز؛ وأوعية التطهير أو إزالة الغاز التي تزيل الغاز غير المتفاعل من مسحوق البوليمر؛ والبثّاقة، وهي أسطوانة طويلة مسخّنة فيها لولب يديره محرك كبير، تصهر المسحوق وتخلطه بالإضافات؛ وآلة التحبيب التي تقطع الخيوط المنصهرة حبيباتٍ تحت الماء. وحولها تحضير المحفز وضواغط إعادة تدوير الغاز والمجففات وخطوط النقل الهوائي بنافخاتها وصمّاماتها الدوّارة التي تنقل المسحوق والحبيبات. وتقع غرف التحكم وغرف المحركات داخل مباني المعالجة أو بجانبها."
   ],
   [
    "In the reactor, the catalyst opens the double bond of each ethylene or propylene molecule and links thousands of them into long chains, releasing heat that cooling systems must remove. Most grades use low-pressure processes with Ziegler–Natta, chromium-based or metallocene catalysts; low-density polyethylene instead uses free-radical polymerisation at very high pressure, 1,000 to 3,000 bar. The polymer leaves as powder or granules, is purged of residual gas with nitrogen, and is conveyed to the extruder. There it melts, takes in stabilisers and colour, and is pushed through a die plate to be cut into uniform pellets, then dried.",
    "في المفاعل يفتح المحفز الرابطة المزدوجة لكل جزيء إيثيلين أو بروبيلين ويربط آلافاً منها في سلاسل طويلة، مطلقاً حرارة يجب أن تزيلها أنظمة التبريد. وتستخدم معظم الدرجات عمليات منخفضة الضغط بمحفزات زيغلر–ناتا أو محفزات قائمة على الكروم أو محفزات الميتالوسين؛ أما البولي إيثيلين منخفض الكثافة فيستخدم البلمرة بالجذور الحرة عند ضغط عالٍ جداً، من 1,000 إلى 3,000 bar. ويغادر البوليمر مسحوقاً أو حبيبات، ويُطهَّر من الغاز المتبقي بالنيتروجين، ويُنقل إلى البثّاقة. وهناك ينصهر ويُضاف إليه المثبتات واللون، ويُدفع عبر صفيحة قالب ليُقطع حبيبات متجانسة، ثم يُجفف."
   ],
   [
    "Polymer-grade ethylene and propylene arrive from the Cold box and fractionation. Unreacted monomer recovered from the purge vessels is compressed and recycled, while vent streams can return to the cracker as fuel or feed. Finished pellets leave by pneumatic conveying to the Silos, bagging and warehouse for blending and storage. Power for the reactor agitators, compressors, extruder motors, blowers and the many small conveying motors comes from the Substations and control, which also run the plant's control and safety systems. Nitrogen, cooling water and steam come from the site utilities.",
    "يصل الإيثيلين والبروبيلين بدرجة البوليمر من الصندوق البارد والتجزئة. ويُضغط المونومر غير المتفاعل المستعاد من أوعية التطهير ويُعاد تدويره، بينما يمكن أن تعود تيارات التنفيس إلى وحدة التكسير وقوداً أو تغذية. وتغادر الحبيبات النهائية بالنقل الهوائي إلى الصوامع والتعبئة والمستودع للخلط والتخزين. وتأتي الكهرباء لخلاطات المفاعلات والضواغط ومحركات البثّاقات والنافخات ومحركات النقل الصغيرة الكثيرة من المحطات الفرعية والتحكم، التي تشغّل أيضاً أنظمة التحكم والسلامة في المصنع. ويأتي النيتروجين وماء التبريد والبخار من مرافق الموقع."
   ],
   [
    "The polymer plant is the main customer of the cracker: the furnaces, compressors and cold section exist largely to feed it. If it stops, ethylene and propylene must be stored, sold as gas or the cracker must slow down, which is costly. Downstream, the silos and bagging lines have nothing to blend or ship. Inside the plant, the extruder is the bottleneck: its single large motor and gearbox carry the whole production rate, while dozens of small motors on conveyors and rotary valves can each stop the line, which is why each motor has its own local control station for safe isolation.",
    "مصنع البوليمر هو العميل الرئيسي لوحدة التكسير: فالأفران والضواغط والقسم البارد موجودة إلى حد كبير لتغذيته. وإذا توقف يجب تخزين الإيثيلين والبروبيلين أو بيعهما غازاً أو إبطاء وحدة التكسير، وهو أمر مكلف. وبعده لا تجد الصوامع وخطوط التعبئة ما تخلطه أو تشحنه. وداخل المصنع تمثل البثّاقة عنق الزجاجة: فمحركها الكبير الوحيد وعلبة تروسها يحملان معدل الإنتاج كله، بينما يستطيع كل محرك من عشرات المحركات الصغيرة على النواقل والصمّامات الدوّارة إيقاف الخط، ولهذا لكل محرك محطة تحكم محلي خاصة للعزل الآمن."
   ],
   [
    "The process sits inside large buildings that protect powder handling and extrusion from sun, sand and rain. Gas is expected only abnormally, so the register classifies the area as Zone 2, gas group IIB, T2. Polymer powder adds a second hazard: fine combustible dust that can explode if it is dispersed in air, ignited and confined, and that can settle on surfaces and feed a larger secondary explosion. Areas around powder handling therefore carry dust zones, Zone 21 or 22, group IIIB, needing equipment marked for dust, such as Ex tb with EPL Db. Good housekeeping and dust-tight enclosures limit build-up.",
    "تقع العملية داخل مبانٍ كبيرة تحمي مناولة المسحوق والبثق من الشمس والرمال والمطر. ولا يُتوقع الغاز إلا على نحو غير طبيعي، لذا يصنّف السجل المنطقة Zone 2، مجموعة الغاز IIB، T2. ويضيف مسحوق البوليمر خطراً ثانياً: غبار دقيق قابل للاحتراق قد ينفجر إذا تشتت في الهواء واشتعل وكان محصوراً، ويمكن أن يستقر على الأسطح ويغذي انفجاراً ثانوياً أكبر. لذا تحمل المناطق المحيطة بمناولة المسحوق مناطق غبار، Zone 21 أو 22، مجموعة IIIB، وتحتاج إلى معدات موسومة للغبار، مثل Ex tb بمستوى حماية المعدات Db. وتحد النظافة الجيدة والأغلفة المحكمة ضد الغبار من تراكمه."
   ],
   [
    "The register typically lists 60 local control stations (LCS), one beside each motor on conveyors, rotary valves, blowers and pumps, matching 60 Ex motors, and 6 emergency stop stations at exits and along the lines. 14 power junction boxes and 20 instrument junction boxes are spread through the buildings. 6 Ex distribution boards feed 200 Ex luminaires, 30 emergency or escape lights and 20 socket outlets on the many floors. About 2,500 m of cable tray, the longest in the complex, and 400 Ex cable glands complete the list; items near powder must carry both gas and dust markings.",
    "يذكر السجل عادةً 60 محطة تحكم محلي (LCS)، واحدة بجانب كل محرك على النواقل والصمّامات الدوّارة والنافخات والمضخات، تطابق 60 محرك Ex، و6 محطات إيقاف طارئ عند المخارج وعلى طول الخطوط. وتنتشر 14 علبة توصيل كهربائي و20 علبة توصيل للأجهزة في أنحاء المباني. وتغذي 6 لوحات توزيع Ex عدد 200 وحدة إنارة Ex و30 وحدة إنارة طوارئ أو هروب و20 مقبساً على الطوابق الكثيرة. ويكمل القائمةَ نحو 2,500 m من حوامل الكابلات، وهي الأطول في المجمّع، و400 جلبة كابلات Ex؛ ويجب أن تحمل البنود القريبة من المسحوق وسم الغاز والغبار معاً."
   ]
  ],
  "ex": [
   "The polymer plant combines volume with a dual rating: many stations, boards and luminaires that must be marked for IIB gas and IIIB dust, a clear point of difference for a supplier with dual-certified ranges.",
   "يجمع مصنع البوليمر بين الكمية والتصنيف المزدوج: محطات ولوحات ووحدات إنارة كثيرة يجب أن تُوسم لغاز IIB وغبار IIIB، وهي نقطة تميّز واضحة للمورّد الذي يملك تشكيلات مزدوجة الشهادة."
  ],
  "src": [],
  "srcText": "Sources: Polyethylene (https://en.wikipedia.org/wiki/Polyethylene); Dust explosion (https://en.wikipedia.org/wiki/Dust_explosion); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-petchem-silo",
  "fac": "petchem",
  "unit": "silo",
  "track": "og",
  "t": [
   "The silos, bagging and warehouse, in depth",
   "الصوامع والتعبئة والمستودع، بتعمق"
  ],
  "lead": [
   "Pellets are blended and stored in tall silos, then bagged, palletised and kept in the warehouse until shipped, in an area governed by dust hazards.",
   "تُخلط الحبيبات وتُخزّن في صوامع عالية، ثم تُعبأ في أكياس وتوضع على منصات نقالة وتُحفظ في المستودع حتى الشحن، في منطقة تحكمها مخاطر الغبار."
  ],
  "p": [
   [
    "Pellets leave the extruders continuously, but customers buy them in fixed grades, by the bag, the big bag or the bulk truck. The silos, bagging and warehouse unit bridges that gap. It blends pellets from different hours of production so each lot has consistent properties, stores them until the product has been tested, and packs and holds them for dispatch. It is the last unit of the complex before the product leaves for its customers. The register describes blending and storage silos, pneumatic conveying, bagging lines and palletising, and a typical complex has six silo groups.",
    "تغادر الحبيبات البثّاقات باستمرار، لكن العملاء يشترونها بدرجات محددة، بالكيس أو الكيس الكبير أو شاحنة السائب. وتسد وحدة الصوامع والتعبئة والمستودع هذه الفجوة. فهي تخلط حبيبات من ساعات إنتاج مختلفة لتكون لكل دفعة خصائص متسقة، وتخزنها حتى يُختبر المنتج، وتعبئها وتحفظها للإرسال. وهي آخر وحدة في المجمّع قبل أن يغادر المنتج إلى عملائه. ويصف السجل صوامع للخلط والتخزين ونقلاً هوائياً وخطوط تعبئة ورصّاً على المنصات، ويضم المجمّع النموذجي ست مجموعات صوامع."
   ],
   [
    "The unit is made of tall aluminium or steel silos, often with internal blending tubes; pneumatic conveying lines with blowers, rotary valves and diverter valves that move pellets in a stream of air; and elutriators that separate dust and fines from the pellets. Bagging lines weigh, fill and seal bags, then robots or palletisers stack them and stretch-wrap the pallets. Bulk loading spouts fill trucks or containers. The warehouse is a large building where forklifts store and retrieve pallets. Dust filters on silo vents, level sensors and many small motors complete the equipment.",
    "تتكوّن الوحدة من صوامع عالية من الألومنيوم أو الفولاذ، غالباً بأنابيب خلط داخلية؛ وخطوط نقل هوائي بنافخات وصمّامات دوّارة وصمّامات تحويل تنقل الحبيبات في تيار من الهواء؛ وفواصل تزيل الغبار والدقائق من الحبيبات. وتزن خطوط التعبئة الأكياس وتملؤها وتغلقها، ثم ترصّها الروبوتات أو آلات الرص وتلف المنصات بالغشاء المطاطي. وتملأ مزاريب التحميل السائب الشاحنات أو الحاويات. والمستودع مبنى كبير تخزّن فيه الرافعات الشوكية المنصات وتسترجعها. وتكمل المعداتِ مرشحاتُ الغبار على فتحات الصوامع وحساسات المستوى ومحركات صغيرة كثيرة."
   ],
   [
    "Pellets arrive by pneumatic conveying: a blower pushes air through a pipe, and a rotary valve feeds pellets into the stream at a steady rate. Diverter valves route each batch to an empty silo. Blending circulates pellets from several heights in the silo so that variations even out. After laboratory approval, pellets are drawn from the silo bottom through rotary valves, pass an elutriator where an air flow lifts away dust and fines, and go to the bagging line or bulk spout. Each motor runs in sequence under the control system, with local stations allowing safe stopping for maintenance or jams.",
    "تصل الحبيبات بالنقل الهوائي: تدفع نافخة الهواء عبر أنبوب، ويغذي صمّام دوّار الحبيبات إلى التيار بمعدل ثابت. وتوجّه صمّامات التحويل كل دفعة إلى صومعة فارغة. ويُدوّر الخلطُ الحبيباتِ من عدة ارتفاعات في الصومعة لتتساوى الفروق. وبعد موافقة المختبر تُسحب الحبيبات من أسفل الصومعة عبر صمّامات دوّارة، وتمر بفاصل يرفع فيه تيار هوائي الغبار والدقائق، وتذهب إلى خط التعبئة أو مزراب السائب. ويعمل كل محرك بالتسلسل تحت نظام التحكم، مع محطات محلية تتيح الإيقاف الآمن للصيانة أو عند الانسداد."
   ],
   [
    "Pellets come in from the Polymer plant (PE / PP) through pneumatic conveying lines. Out go bagged and palletised product, big bags and bulk trucks or containers, which leave the complex for customers and export. Dust and fines removed from the product are collected for disposal or reprocessing. Power for the blowers, rotary valves, bagging machines and lighting comes from the Substations and control, where the conveying sequences are also controlled. The unit has no direct link to the Cracking furnaces or the compressors, but it depends on their steady output for its own flow.",
    "تدخل الحبيبات من مصنع البوليمر (PE / PP) عبر خطوط النقل الهوائي. ويخرج المنتج المعبأ في أكياس والمرصوص على منصات، والأكياس الكبيرة، وشاحنات أو حاويات السائب، التي تغادر المجمّع إلى العملاء والتصدير. ويُجمع الغبار والدقائق المزالة من المنتج للتخلص منها أو إعادة معالجتها. وتأتي الكهرباء للنافخات والصمّامات الدوّارة وآلات التعبئة والإنارة من المحطات الفرعية والتحكم، حيث يُتحكم أيضاً في تسلسلات النقل. ولا ترتبط الوحدة مباشرة بأفران التكسير أو الضواغط، لكنها تعتمد على إنتاجها المستقر من أجل تدفقها هي."
   ],
   [
    "This unit turns production into deliveries. Silo capacity gives the polymer plant room to keep running when shipping is slow, and blending gives customers the consistent product they pay for. If conveying or silos stop, the polymer plant has nowhere to send its pellets and must slow down within hours, which in turn pushes back on the whole cracker. If bagging stops, sales and exports wait. Dust control matters to all units nearby: a dust explosion in a silo or conveying line could damage neighbouring plant, which is why filters, earthing and housekeeping are taken seriously.",
    "تحوّل هذه الوحدة الإنتاج إلى تسليمات. فسعة الصوامع تمنح مصنع البوليمر مجالاً لمواصلة العمل عندما يتباطأ الشحن، والخلط يمنح العملاء المنتج المتسق الذي يدفعون ثمنه. وإذا توقف النقل أو الصوامع لا يجد مصنع البوليمر مكاناً يرسل إليه حبيباته ويجب أن يبطئ خلال ساعات، وهذا بدوره يضغط على وحدة التكسير كلها. وإذا توقفت التعبئة تنتظر المبيعات والصادرات. ويهم التحكم في الغبار كل الوحدات القريبة: فانفجار غبار في صومعة أو خط نقل قد يتلف المصنع المجاور، ولهذا تؤخذ المرشحات والتأريض والنظافة بجدية."
   ],
   [
    "The silos stand outdoors, with bagging and the warehouse in buildings beside them, at a distance from the gas-processing units. The hazard here is dust rather than gas. Inside silos and conveying equipment, dust clouds may form in normal operation, which is Zone 21; around them, dust appears only abnormally, giving the register's Zone 22. Polymer dust is non-conductive combustible dust, group IIIB. A dust explosion needs fuel, air, dispersion, confinement and ignition, so equipment is chosen to stay dust-tight and cool: Ex tb enclosures with EPL Db or better and a marked maximum surface temperature.",
    "تقف الصوامع في الهواء الطلق، والتعبئة والمستودع في مبانٍ بجانبها، على مسافة من وحدات معالجة الغاز. والخطر هنا الغبار لا الغاز. فداخل الصوامع ومعدات النقل قد تتكوّن سحب غبار في التشغيل العادي، وهذه Zone 21؛ وحولها لا يظهر الغبار إلا على نحو غير طبيعي، فتنتج Zone 22 الواردة في السجل. وغبار البوليمر غبار قابل للاحتراق غير موصل، مجموعة IIIB. ويحتاج انفجار الغبار إلى وقود وهواء وتشتت وحصر واشتعال، لذا تُختار المعدات لتبقى محكمة ضد الغبار وباردة: أغلفة Ex tb بمستوى حماية Db أو أعلى ودرجة حرارة سطح قصوى موسومة."
   ],
   [
    "The register typically lists 8 local control stations (LCS), one beside each blower, rotary valve and conveyor motor, matching 8 Ex motors, so each can be stopped and locked off for maintenance or to clear a jam. 3 power junction boxes split the motor feeds. 1 Ex distribution board feeds 20 Ex luminaires on the silo tops, conveyor routes and bagging hall, plus 2 socket outlets. About 300 m of cable tray and 40 Ex cable glands complete the list. In this area each item must carry a dust marking, with glands that keep the enclosure dust-tight.",
    "يذكر السجل عادةً 8 محطات تحكم محلي (LCS)، واحدة بجانب كل محرك نافخة وصمّام دوّار وناقل، تطابق 8 محركات Ex، ليُوقف كل منها ويُقفل للصيانة أو لإزالة انسداد. وتوزّع 3 علب توصيل كهربائي تغذية المحركات. وتغذي لوحة توزيع Ex واحدة 20 وحدة إنارة Ex على قمم الصوامع ومسارات النواقل وقاعة التعبئة، إضافة إلى مقبسين. ويكمل القائمةَ نحو 300 m من حوامل الكابلات و40 جلبة كابلات Ex. وفي هذه المنطقة يجب أن يحمل كل بند وسم الغبار، مع جلبات تبقي الغلاف محكماً ضد الغبار."
   ]
  ],
  "ex": [
   "The silo area is a dust-zone market: control stations, boards and luminaires marked for IIIB with EPL Db and a surface temperature rating, often sold with the same range as the gas-zone items.",
   "منطقة الصوامع سوق لمناطق الغبار: محطات تحكم ولوحات ووحدات إنارة موسومة لـ IIIB بمستوى حماية Db وتصنيف لحرارة السطح، وتُباع غالباً من التشكيلة نفسها لبنود مناطق الغاز."
  ],
  "src": [],
  "srcText": "Sources: Dust explosion (https://en.wikipedia.org/wiki/Dust_explosion); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-petchem-psub",
  "fac": "petchem",
  "unit": "psub",
  "track": "og",
  "t": [
   "The substations and control, in depth",
   "المحطات الفرعية والتحكم، بتعمق"
  ],
  "lead": [
   "Unit substations with MV and LV switchgear, large MCCs and variable speed drives power the petrochemical complex, alongside the control systems that run it.",
   "محطات فرعية للوحدات بمفاتيح جهد متوسط ومنخفض ومراكز تحكم كبيرة في المحركات ومحركات سرعة متغيرة تغذي مجمّع البتروكيماويات، إلى جانب أنظمة التحكم التي تديره."
  ],
  "p": [
   [
    "A petrochemical complex runs hundreds of motors, from the furnace fans and compressor auxiliaries to the dozens of small conveying motors in the polymer and silo areas. The substations and control unit receives the site's power and distributes it to every one of them at the correct voltage, while the control rooms house the systems that operate and protect the process. The register shows six such substations in a typical complex, one per unit or area, so that each sits close to the loads it feeds. Inside, standard industrial switchgear is used, because the buildings are kept gas-free.",
    "يشغّل مجمّع البتروكيماويات مئات المحركات، من مراوح الأفران والأنظمة المساعدة للضواغط إلى عشرات محركات النقل الصغيرة في منطقتي البوليمر والصوامع. وتستقبل وحدة المحطات الفرعية والتحكم طاقة الموقع وتوزعها على كل منها بالجهد الصحيح، بينما تضم غرف التحكم الأنظمة التي تشغّل العملية وتحميها. ويبيّن السجل ست محطات فرعية كهذه في المجمّع النموذجي، واحدة لكل وحدة أو منطقة، لتقع كل منها قرب الأحمال التي تغذيها. وتُستخدم في داخلها مفاتيح كهربائية صناعية قياسية، لأن المباني تُبقى خالية من الغاز."
   ],
   [
    "Each substation contains transformers that step the voltage down, MV switchgear with vacuum or gas-insulated breakers for the large motors, LV switchboards (PCCs) with air circuit breakers, and motor control centres whose plug-in units each hold a starter and protection for one motor. Variable speed drives control fans, compressors and pumps whose speed must follow the process. UPS units with batteries protect control, safety and emergency circuits. The control side holds DCS and safety system cabinets, marshalling racks and operator consoles, and the building has HVAC, pressurisation, a cable floor and fire and gas detection.",
    "تحتوي كل محطة فرعية على محولات تخفض الجهد، ومفاتيح جهد متوسط بقواطع فراغية أو معزولة بالغاز للمحركات الكبيرة، ولوحات مفاتيح جهد منخفض (PCC) بقواطع هوائية، ومراكز تحكم في المحركات تحمل كل وحدة قابلة للسحب فيها بادئ تشغيل وحماية لمحرك واحد. وتتحكم محركات السرعة المتغيرة في المراوح والضواغط والمضخات التي يجب أن تتبع سرعتها العملية. وتحمي وحدات الطاقة غير المنقطعة ببطارياتها دوائر التحكم والسلامة والطوارئ. ويضم جانب التحكم خزائن نظام التحكم الموزع ونظام السلامة وحوامل الترتيب ومنصات المشغّلين، وفي المبنى تكييف وضغط وأرضية كابلات وكشف حريق وغاز."
   ],
   [
    "Power arrives from the site's main intake or generating plant at medium voltage. Transformers reduce it where needed, and MV switchgear sends it to the largest motors, some through drives that vary frequency to set speed. LV switchboards feed the MCCs, where each drawer closes a contactor to start its motor and opens it on a stop command or a protection trip, and the distribution boards for lighting and sockets. Protection relays detect faults and isolate only the affected circuit. Thousands of field signals come back to marshalling cabinets and into the DCS and safety systems, which operators use to run the plant.",
    "تصل الطاقة من محطة الاستلام الرئيسية أو محطة التوليد في الموقع بجهد متوسط. وتخفضها المحولات حيث يلزم، وترسلها مفاتيح الجهد المتوسط إلى أكبر المحركات، بعضها عبر محركات تغيّر التردد لضبط السرعة. وتغذي لوحات الجهد المنخفض مراكز التحكم في المحركات، حيث يغلق كل درج موصلاً لتشغيل محركه ويفتحه عند أمر إيقاف أو فصل بالحماية، وتغذي لوحات التوزيع للإنارة والمقابس. وتكتشف مرحلات الحماية الأعطال وتعزل الدائرة المتأثرة فقط. وتعود آلاف الإشارات من الموقع إلى خزائن الترتيب ثم إلى نظام التحكم الموزع وأنظمة السلامة التي يستخدمها المشغّلون لإدارة المصنع."
   ],
   [
    "Power enters from the site intake. Feeders leave for the fan motors and burner panels of the Cracking furnaces, the auxiliaries and any motor drivers of the Cracked-gas, propylene and ethylene compressors, the pumps, fans and platform lighting of the Cold box and fractionation, the extruders, blowers and conveyors of the Polymer plant (PE / PP), and the conveying and bagging motors of the Silos, bagging and warehouse. Back come process measurements, motor status, vibration, fire and gas alarms and emergency shutdown signals from every unit, which the control and safety systems act on.",
    "تدخل الطاقة من محطة استلام الموقع. وتغادر المغذيات إلى محركات المراوح ولوحات الحارقات في أفران التكسير، والأنظمة المساعدة وأي محركات دافعة في ضواغط الغاز المكسَّر والبروبيلين والإيثيلين، والمضخات والمراوح وإنارة المنصات في الصندوق البارد والتجزئة، والبثّاقات والنافخات والنواقل في مصنع البوليمر (PE / PP)، ومحركات النقل والتعبئة في الصوامع والتعبئة والمستودع. وتعود قياسات العملية وحالة المحركات والاهتزاز وإنذارات الحريق والغاز وإشارات الإيقاف الطارئ من كل وحدة، فتتصرف بناءً عليها أنظمة التحكم والسلامة."
   ],
   [
    "Every unit of the complex depends on these buildings for power and control. A substation trip stops all the motors it feeds at once: losing the one that serves the cracked-gas compressor auxiliaries can force the whole cracker to flare and cut back, while losing the polymer substation halts pellet production. The UPS keeps safety systems, alarms and emergency lighting running so units can be shut down safely. Splitting the site into several substations limits the effect of a single fault and keeps cable runs short, and duplicate supplies to important boards let one transformer carry the load if another fails.",
    "تعتمد كل وحدة في المجمّع على هذه المباني في الطاقة والتحكم. ففصل محطة فرعية يوقف كل المحركات التي تغذيها دفعة واحدة: ففقدان المحطة التي تخدم الأنظمة المساعدة لضاغط الغاز المكسَّر قد يجبر وحدة التكسير كلها على الحرق في الشعلة وخفض الإنتاج، بينما يوقف فقدان محطة البوليمر إنتاج الحبيبات. ويبقي مصدر الطاقة غير المنقطعة أنظمة السلامة والإنذارات وإنارة الطوارئ عاملة لتُوقف الوحدات بأمان. ويحد تقسيم الموقع إلى عدة محطات فرعية من أثر العطل الواحد ويبقي مسارات الكابلات قصيرة، وتتيح التغذية المزدوجة للوحات المهمة لمحول واحد حمل الحمل إذا تعطل آخر."
   ],
   [
    "The substations stand at the edges of their units, upwind of the main leak sources and outside the hazardous zones, with cable racks or trenches leading to the plant. Inside they are safe, non-hazardous areas, kept that way by location and, where needed, by pressurisation that holds the rooms slightly above outside pressure, the principle also used in Ex p enclosures. Gas detectors at the HVAC air intake close the dampers if gas approaches. Outdoor transformers sit in bunded bays with fire walls. Items mounted outside, on walls or doors that face a IIB zone, may still require Ex protection.",
    "تقف المحطات الفرعية عند حواف وحداتها، في اتجاه الريح بعيداً عن مصادر التسرب الرئيسية وخارج المناطق الخطرة، مع حوامل كابلات أو خنادق تمتد إلى المصنع. وداخلها مناطق آمنة غير خطرة، تبقى كذلك بفضل الموقع، وعند الحاجة بفضل الضغط الذي يبقي الغرف أعلى قليلاً من الضغط الخارجي، وهو المبدأ المستخدم أيضاً في أغلفة Ex p. وتغلق كاشفات الغاز عند مدخل هواء التكييف البوابات إذا اقترب الغاز. وتقع المحولات الخارجية في حجرات محاطة بسدود وجدران حريق. وقد تظل البنود المثبتة في الخارج، على جدران أو أبواب تواجه منطقة IIB، بحاجة إلى حماية Ex."
   ],
   [
    "The register typically lists 4 transformers, 2 LV switchboards (PCCs), 8 motor control centres (MCCs), 8 variable speed drives and 2 UPS and battery systems per substation; these are industrial, safe-area equipment. The building needs 60 luminaires and 12 emergency or escape lights for switch rooms, control rooms and exits, and 14 socket outlets; Ex-rated versions are needed only for items mounted outside facing a zone. About 1,500 m of cable tray leaves each substation for the units, the start of the feeders that end at the Ex motors, stations and lights in the field.",
    "يذكر السجل عادةً 4 محولات، ولوحتي مفاتيح جهد منخفض (PCC)، و8 مراكز تحكم في المحركات (MCC)، و8 محركات سرعة متغيرة، ومنظومتي طاقة غير منقطعة وبطاريات لكل محطة فرعية؛ وهذه معدات صناعية للمناطق الآمنة. ويحتاج المبنى إلى 60 وحدة إنارة و12 وحدة إنارة طوارئ أو هروب لغرف المفاتيح وغرف التحكم والمخارج، و14 مقبساً؛ ولا تلزم النسخ المصنفة Ex إلا للبنود المثبتة في الخارج والمواجهة لمنطقة خطرة. ويغادر نحو 1,500 m من حوامل الكابلات كل محطة فرعية إلى الوحدات، وهي بداية المغذيات التي تنتهي عند محركات ومحطات ووحدات إنارة Ex في الموقع."
   ]
  ],
  "ex": [
   "The switchgear is non-Ex, but each substation's feeder list is the map of the Ex items in the field, and the building edges still need Ex lights, sockets and gas detection facing IIB zones.",
   "المفاتيح الكهربائية ليست Ex، لكن قائمة مغذيات كل محطة فرعية هي خريطة بنود Ex في الموقع، وما زالت أطراف المبنى تحتاج إلى إنارة ومقابس وكشف غاز Ex تواجه مناطق IIB."
  ],
  "src": [],
  "srcText": "Sources: Electrical substation (https://en.wikipedia.org/wiki/Electrical_substation); Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-power-gtgs",
  "fac": "power",
  "unit": "gtgs",
  "track": "og",
  "t": [
   "The gas turbine power plant, in depth",
   "محطة التوليد بالتوربينات الغازية، بتعمق"
  ],
  "lead": [
   "Turbine generator packages burn the site's own fuel gas to make electricity where the grid is absent or not enough, with fuel skids that create Zone 2 areas.",
   "حزم من التوربينات والمولدات تحرق غاز الوقود الخاص بالموقع لتوليد الكهرباء حيث تغيب الشبكة أو لا تكفي، مع زلّاجات وقود تُنشئ مناطق Zone 2."
  ],
  "p": [
   [
    "Many oil and gas sites are far from a strong public grid, yet they need tens of megawatts around the clock. The gas turbine power plant solves this by burning gas the site already has to generate its own electricity. In the register's description each turbine generator delivers 20 to 40 MW, and a typical site runs three, so that one can be out for maintenance while the others carry the load. Even where a grid connection exists, on-site generation gives independence and backup. The plant is the starting point of the whole electrical system described in this facility.",
    "كثير من مواقع النفط والغاز بعيدة عن شبكة عامة قوية، ومع ذلك تحتاج إلى عشرات الميغاواط على مدار الساعة. وتحل محطة التوليد بالتوربينات الغازية هذه المشكلة بحرق غاز متوفر أصلاً في الموقع لتوليد كهربائه الخاصة. ووفق وصف السجل يقدم كل توربين ومولد 20 إلى 40 MW، ويشغّل الموقع النموذجي ثلاثة، ليخرج أحدها للصيانة بينما يحمل الآخران الحمل. وحتى حيث يوجد اتصال بالشبكة يمنح التوليد في الموقع استقلالية واحتياطاً. والمحطة هي نقطة البداية للمنظومة الكهربائية كلها الموصوفة في هذه المنشأة."
   ],
   [
    "Each set is a package: an industrial gas turbine and an electrical generator on a common base, inside an acoustic enclosure that reduces noise and contains any fire. Air intake filters sit above or beside it, and an exhaust stack, sometimes with a heat recovery boiler, carries away hot gas. Auxiliary systems include a lube oil system with pumps and coolers, a fuel gas skid with filters, heaters and shut-off valves, enclosure ventilation fans, fire and gas detection with a suppression system, and a starter. A unit control panel supervises the set, and a step-up transformer and switchyard connect it to the network.",
    "كل مجموعة حزمة: توربين غازي صناعي ومولد كهربائي على قاعدة مشتركة، داخل غلاف صوتي يخفف الضوضاء ويحتوي أي حريق. وتقع مرشحات مدخل الهواء فوقها أو بجانبها، وتحمل مدخنة العادم، أحياناً مع غلاية لاستعادة الحرارة، الغاز الساخن بعيداً. وتشمل الأنظمة المساعدة نظام زيت تزييت بمضخات ومبردات، وزلّاجة غاز وقود بمرشحات وسخانات وصمّامات إغلاق، ومراوح تهوية الغلاف، وكشف حريق وغاز مع نظام إخماد، وبادئ تشغيل. وتشرف لوحة تحكم الوحدة على المجموعة، ويربطها محول رفع وساحة مفاتيح بالشبكة."
   ],
   [
    "A gas turbine follows the Brayton cycle. Its compressor draws in filtered air and squeezes it; fuel gas burns in the combustor at constant pressure; and the hot, high-pressure gas expands through the turbine, which spins the compressor and the generator on the same shaft. The generator converts that rotation into electricity, which a breaker connects to the site's switchboard once speed, voltage and phase are matched. Used alone, such turbines turn roughly a third of the fuel's energy into power; a heat recovery steam generator can use the hot exhaust to raise steam and improve the overall efficiency.",
    "يتبع التوربين الغازي دورة برايتون. فضاغطه يسحب الهواء المرشح ويضغطه؛ ويحترق غاز الوقود في غرفة الاحتراق بضغط ثابت؛ ويتمدد الغاز الساخن عالي الضغط عبر التوربين الذي يدير الضاغط والمولد على العمود نفسه. ويحوّل المولد هذا الدوران إلى كهرباء، يوصلها قاطع بلوحة مفاتيح الموقع بعد مطابقة السرعة والجهد والطور. وحين تعمل هذه التوربينات وحدها تحوّل نحو ثلث طاقة الوقود إلى قدرة؛ ويمكن لمولد بخار باستعادة الحرارة استخدام العادم الساخن لتوليد البخار وتحسين الكفاءة الإجمالية."
   ],
   [
    "Fuel gas comes in from the site's fuel gas system, and air from the intake filters. Electricity goes out from each generator to the Main intake substation, where the MV switchboards collect the output of all sets and distribute it across the site. The plant's own auxiliaries, the lube pumps, enclosure fans and heaters, are fed back from an essential board supported by an emergency generator. Spare parts and tools are kept in the Workshops, warehouse, laboratory, where fuel and oil samples are also tested. Hot exhaust leaves through the stack or to a heat recovery boiler.",
    "يدخل غاز الوقود من شبكة غاز الوقود في الموقع، والهواء من مرشحات المدخل. وتخرج الكهرباء من كل مولد إلى محطة الاستلام الرئيسية، حيث تجمع لوحات مفاتيح الجهد المتوسط إنتاج كل المجموعات وتوزعه على الموقع. وتُغذّى الأنظمة المساعدة للمحطة نفسها، مضخات التزييت ومراوح الغلاف والسخانات، من لوحة أساسية تدعمها مولدة طوارئ. وتُحفظ قطع الغيار والأدوات في الورش والمستودع والمختبر، حيث تُختبر أيضاً عينات الوقود والزيت. ويغادر العادم الساخن عبر المدخنة أو إلى غلاية استعادة الحرارة."
   ],
   [
    "On a site without a grid, this plant is the power station: every motor, light, control system and building depends on it. If one set trips, the remaining sets must pick up its load quickly, and load shedding may disconnect less important consumers to keep the essential ones running. If all sets stop, the site blacks out, and only the UPS and emergency generators keep safety systems and escape lighting alive. Restarting then needs the auxiliaries of at least one set powered first. That is why the auxiliaries are fed from an essential board, and their motors have local control stations.",
    "في موقع بلا شبكة تكون هذه المحطة محطة الكهرباء: فكل محرك ووحدة إنارة ونظام تحكم ومبنى يعتمد عليها. وإذا تعثرت مجموعة يجب أن تتولى المجموعات المتبقية حملها بسرعة، وقد يفصل تخفيف الأحمال المستهلكين الأقل أهمية ليبقى الأساسيون عاملين. وإذا توقفت كل المجموعات يُظلم الموقع، ولا يبقي أنظمة السلامة وإنارة الهروب عاملة إلا مصدر الطاقة غير المنقطعة ومولدات الطوارئ. وتتطلب إعادة التشغيل حينها تغذية الأنظمة المساعدة لمجموعة واحدة على الأقل أولاً. ولهذا تُغذّى الأنظمة المساعدة من لوحة أساسية، ولمحركاتها محطات تحكم محلي."
   ],
   [
    "The sets stand in a building or in individual enclosures at the edge of the site, away from process leak sources, with their air intakes placed where gas is unlikely. Inside each enclosure, however, fuel gas pipework, valves and flanges could leak abnormally, so the enclosure and fuel skid areas are classified Zone 2 because of the fuel gas; natural gas falls in gas group IIA, and T3 covers it. Ventilation dilutes any leak, and gas detectors in the enclosure and air intake trip the fuel. Equipment inside may be Ex nA or Ex ec, Ex e or Ex d, and must tolerate heat from the turbine casing.",
    "تقف المجموعات في مبنى أو في أغلفة منفردة عند حافة الموقع، بعيداً عن مصادر تسرب العملية، مع وضع مداخل هوائها حيث يُستبعد وجود الغاز. لكن داخل كل غلاف قد تتسرب أنابيب غاز الوقود وصمّاماته وشفاهه على نحو غير طبيعي، لذا تُصنَّف مناطق الغلاف وزلّاجة الوقود Zone 2 بسبب غاز الوقود؛ ويقع الغاز الطبيعي في مجموعة الغاز IIA، وتغطيه T3. وتخفف التهوية أي تسرب، وتقطع كاشفات الغاز في الغلاف ومدخل الهواء الوقود. ويمكن أن تكون المعدات في الداخل Ex nA أو Ex ec أو Ex e أو Ex d، ويجب أن تتحمل الحرارة القادمة من غلاف التوربين."
   ],
   [
    "The register typically lists 8 local control stations (LCS) per set, one beside each auxiliary motor such as lube oil pumps and enclosure fans, matching 8 Ex motors, so each can be isolated for maintenance. 4 power junction boxes feed motors and heaters inside the enclosure, and 6 instrument junction boxes collect vibration, temperature, flame and gas detector signals. 20 Ex luminaires light the inside of the enclosure and the fuel skid, and 3 socket outlets serve maintenance. About 200 m of cable tray and 40 Ex cable glands complete the list.",
    "يذكر السجل عادةً 8 محطات تحكم محلي (LCS) لكل مجموعة، واحدة بجانب كل محرك مساعد مثل مضخات زيت التزييت ومراوح الغلاف، تطابق 8 محركات Ex، ليُعزل كل منها للصيانة. وتغذي 4 علب توصيل كهربائي المحركاتِ والسخانات داخل الغلاف، وتجمع 6 علب توصيل للأجهزة إشارات الاهتزاز والحرارة واللهب وكاشفات الغاز. وتضيء 20 وحدة إنارة Ex داخل الغلاف وزلّاجة الوقود، وتخدم 3 مقابس أعمال الصيانة. ويكمل القائمةَ نحو 200 m من حوامل الكابلات و40 جلبة كابلات Ex."
   ]
  ],
  "ex": [
   "Inside each turbine enclosure is a compact Zone 2 market: control stations, junction boxes and luminaires that must tolerate heat and vibration, often supplied through the turbine packager.",
   "داخل كل غلاف توربين سوق مدمجة في Zone 2: محطات تحكم وعلب توصيل ووحدات إنارة يجب أن تتحمل الحرارة والاهتزاز، وتُورَّد غالباً عبر مُجمّع حزمة التوربين."
  ],
  "src": [],
  "srcText": "Sources: Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-power-intake",
  "fac": "power",
  "unit": "intake",
  "track": "og",
  "t": [
   "The main intake substation, in depth",
   "محطة الاستلام الرئيسية، بتعمق"
  ],
  "lead": [
   "The HV switchyard, power transformers and main MV switchboards receive power from the grid or the generators and send it out to the area substations.",
   "ساحة مفاتيح الجهد العالي ومحولات القدرة ولوحات مفاتيح الجهد المتوسط الرئيسية تستقبل الطاقة من الشبكة أو المولدات وترسلها إلى المحطات الفرعية للمناطق."
  ],
  "p": [
   [
    "Power enters an oil and gas site at a single strong point: the main intake substation. In the register's description it receives the grid supply at 132 kV or 33 kV, or the output of the site's own gas turbine generators, and steps it down to 11 or 6.6 kV for distribution. From there, feeders run to the area substations that serve each unit. It also protects the site from faults on the grid and the grid from faults on the site. A typical site has one such substation, which makes it the most important electrical building of all.",
    "تدخل الطاقة موقع النفط والغاز عند نقطة قوية واحدة: محطة الاستلام الرئيسية. ووفق وصف السجل تستقبل تغذية الشبكة بجهد 132 kV أو 33 kV، أو إنتاج المولدات التوربينية الغازية الخاصة بالموقع، وتخفضه إلى 11 أو 6.6 kV للتوزيع. ومنها تمتد المغذيات إلى المحطات الفرعية للمناطق التي تخدم كل وحدة. وهي تحمي أيضاً الموقع من أعطال الشبكة والشبكة من أعطال الموقع. ويضم الموقع النموذجي محطة واحدة كهذه، مما يجعلها أهم مبنى كهربائي على الإطلاق."
   ],
   [
    "The substation has an HV switchyard with circuit breakers, disconnectors and busbars, built either as air-insulated switchgear (AIS) in the open or as compact gas-insulated switchgear (GIS) indoors. GIS needs only about a tenth to a fifth of the land of AIS and is protected from salt and dust, which suits coastal and desert sites. Large power transformers, each in a bunded bay with fire walls to contain oil leaks, step the voltage down. Indoors are the main MV switchboards, protection relay panels, LV switchboards for the building, batteries and UPS, and a control room.",
    "تضم المحطة ساحة مفاتيح جهد عالٍ بقواطع دوائر وفواصل وقضبان توزيع، مبنية إما مفاتيحَ معزولة بالهواء (AIS) في العراء أو مفاتيحَ مدمجة معزولة بالغاز (GIS) في الداخل. ولا تحتاج GIS إلا إلى نحو عُشر إلى خُمس مساحة AIS، وهي محمية من الملح والغبار، مما يناسب المواقع الساحلية والصحراوية. وتخفض محولات قدرة كبيرة الجهد، كل منها في حجرة محاطة بسد وجدران حريق لاحتواء تسرب الزيت. وفي الداخل لوحات مفاتيح الجهد المتوسط الرئيسية، ولوحات مرحلات الحماية، ولوحات الجهد المنخفض للمبنى، والبطاريات ومصدر الطاقة غير المنقطعة، وغرفة تحكم."
   ],
   [
    "Incoming lines or generator feeders connect to the HV busbars through circuit breakers. The transformers take power from those busbars and reduce its voltage, feeding the main MV switchboards. From each MV switchboard, outgoing breakers send power along cables to the area substations and to the very largest motors. Current transformers on every circuit measure the current, and protection relays compare it with settings: if a short circuit or overload appears, the relay trips the nearest breaker, isolating only the faulty part. Most actions can be performed remotely through the site's SCADA or control system.",
    "تتصل الخطوط الواردة أو مغذيات المولدات بقضبان الجهد العالي عبر قواطع الدوائر. وتأخذ المحولات الطاقة من تلك القضبان وتخفض جهدها لتغذي لوحات مفاتيح الجهد المتوسط الرئيسية. ومن كل لوحة جهد متوسط ترسل القواطع الخارجة الطاقةَ عبر الكابلات إلى المحطات الفرعية للمناطق وإلى أكبر المحركات. وتقيس محولات التيار على كل دائرة التيارَ، وتقارنه مرحلات الحماية بالإعدادات: فإذا ظهر قصر دائرة أو حمل زائد يفصل المرحل أقرب قاطع، فيعزل الجزء المعطل فقط. ويمكن تنفيذ معظم العمليات عن بُعد عبر نظام الإشراف والتحكم (SCADA) أو نظام التحكم في الموقع."
   ],
   [
    "Power comes in from the external grid lines or from the generators of the Gas turbine power plant. It goes out on MV feeders to every Area substation / e-house on the site, and to the Workshops, warehouse, laboratory either directly or through a nearby area substation. Protection and metering signals, breaker positions and alarms leave for the site control system, and commands come back. Auxiliary power for the building's own lights, HVAC and battery chargers is taken from its LV switchboards, which are fed from small station transformers inside the substation.",
    "تدخل الطاقة من خطوط الشبكة الخارجية أو من مولدات محطة التوليد بالتوربينات الغازية. وتخرج على مغذيات الجهد المتوسط إلى كل محطة فرعية للمنطقة / غرفة كهربائية جاهزة في الموقع، وإلى الورش والمستودع والمختبر إما مباشرة أو عبر محطة فرعية قريبة للمنطقة. وتغادر إشارات الحماية والقياس ومواضع القواطع والإنذارات إلى نظام التحكم في الموقع، وتعود الأوامر. وتؤخذ الطاقة المساعدة لإنارة المبنى نفسه وتكييفه وشواحن بطارياته من لوحات الجهد المنخفض فيه، التي تُغذّى من محولات محطة صغيرة داخل المحطة الفرعية."
   ],
   [
    "All the site's electrical power passes through this one building, so its reliability sets the reliability of everything else. A fault inside it can black out the whole site, which is why its main boards are usually split into sections with a bus-section breaker, transformers are installed in duplicate, and each area substation receives two feeders. When the generators and grid both feed it, it also decides how load is shared and which consumers are shed in an emergency. Its batteries and UPS keep the protection and control running even when the main supply is lost.",
    "تمر كل الطاقة الكهربائية في الموقع عبر هذا المبنى الواحد، لذا تحدد موثوقيته موثوقية كل شيء آخر. فقد يُظلم عطلٌ داخله الموقعَ كله، ولهذا تُقسّم لوحاته الرئيسية عادةً إلى أقسام بقاطع فصل بين الأقسام، وتُركّب المحولات مزدوجة، وتستقبل كل محطة فرعية للمنطقة مغذيين. وعندما تغذيه المولدات والشبكة معاً يقرر أيضاً كيفية توزيع الحمل وأي المستهلكين يُفصلون في الطوارئ. وتبقي بطارياته ومصدر الطاقة غير المنقطعة الحماية والتحكم عاملين حتى عند فقدان التغذية الرئيسية."
   ],
   [
    "The intake substation sits at the edge of the site, close to where the grid lines arrive and well away from the process units, upwind where possible. It is a safe, non-hazardous area by location, and the building is often pressurised as an extra safeguard against gas, sand and dust, following the same principle as an Ex p enclosure. Outdoor transformers are spaced and walled against fire. Because it is outside the hazardous zones, its own equipment is industrial; Ex protection is only relevant for any detectors or fittings at the boundary of a zone or at the HVAC intake.",
    "تقع محطة الاستلام عند حافة الموقع، قرب مكان وصول خطوط الشبكة وبعيداً عن وحدات المعالجة، في اتجاه الريح حيثما أمكن. وهي منطقة آمنة غير خطرة بحكم موقعها، وكثيراً ما يُضغط المبنى كإجراء احترازي إضافي ضد الغاز والرمال والغبار، وفق المبدأ نفسه في غلاف Ex p. وتُباعد المحولات الخارجية وتُحاط بالجدران ضد الحريق. ولأنها خارج المناطق الخطرة تكون معداتها صناعية؛ ولا تكون حماية Ex ذات صلة إلا لأي كاشفات أو وحدات عند حدود منطقة خطرة أو عند مدخل التكييف."
   ],
   [
    "The register typically lists 4 transformers, the large power transformers and station transformers, 2 LV switchboards (PCCs) for the building's own supplies, and 2 UPS and battery systems for protection and control. 40 luminaires and 10 emergency or escape lights light the switch rooms, transformer bays and exits; outdoor fittings in the switchyard face weather rather than gas. 8 socket outlets serve maintenance. About 400 m of cable tray carries cables from the cable floor out to the trenches. None of this needs Ex protection unless mounted where a zone reaches the building.",
    "يذكر السجل عادةً 4 محولات، هي محولات القدرة الكبيرة ومحولات المحطة، ولوحتي مفاتيح جهد منخفض (PCC) لتغذيات المبنى نفسه، ومنظومتي طاقة غير منقطعة وبطاريات للحماية والتحكم. وتضيء 40 وحدة إنارة و10 وحدات إنارة طوارئ أو هروب غرفَ المفاتيح وحجرات المحولات والمخارج؛ وتواجه الوحدات الخارجية في ساحة المفاتيح الطقسَ لا الغاز. وتخدم 8 مقابس أعمال الصيانة. ويحمل نحو 400 m من حوامل الكابلات الكابلاتِ من أرضية الكابلات إلى الخنادق. ولا يحتاج أي من ذلك إلى حماية Ex إلا إذا رُكّب حيث تصل منطقة خطرة إلى المبنى."
   ]
  ],
  "ex": [
   "The intake substation itself is rarely an Ex sale; it matters to a supplier as the start of the network, where knowing feeder lists and voltages helps estimate the Ex scope of the units it supplies.",
   "نادراً ما تكون محطة الاستلام نفسها مجال بيع لمعدات Ex؛ وتهم المورّد بوصفها بداية الشبكة، حيث تساعد معرفة قوائم المغذيات والجهود على تقدير نطاق Ex في الوحدات التي تغذيها."
  ],
  "src": [],
  "srcText": "Sources: Electrical substation (https://en.wikipedia.org/wiki/Electrical_substation); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-power-ehouse",
  "fac": "power",
  "unit": "ehouse",
  "track": "og",
  "t": [
   "The area substation and e-house, in depth",
   "المحطة الفرعية للمنطقة والغرفة الكهربائية الجاهزة، بتعمق"
  ],
  "lead": [
   "Prefabricated e-houses, built and tested in the factory, bring switchgear, MCCs, drives and UPS close to each process unit.",
   "غرف كهربائية جاهزة، مبنية ومختبرة في المصنع، تقرّب المفاتيح ومراكز التحكم في المحركات ومحركات السرعة المتغيرة ومصادر الطاقة غير المنقطعة من كل وحدة معالجة."
  ],
  "p": [
   [
    "Medium-voltage power from the main intake cannot run a pump motor or a light directly; it has to be transformed and divided into many small circuits close to where it is used. The area substation does that for one unit or area of the site. The register notes that on remote sites it is often an e-house, a prefabricated building in which switchgear, motor control centres, drives and UPS are installed, wired and tested in the factory and then shipped to site on a skid. A typical site has four area substations, one for each major area.",
    "لا تستطيع طاقة الجهد المتوسط القادمة من محطة الاستلام تشغيل محرك مضخة أو وحدة إنارة مباشرة؛ بل يجب تحويلها وتقسيمها إلى دوائر صغيرة كثيرة قريبة من مكان استخدامها. وتقوم المحطة الفرعية للمنطقة بذلك لوحدة أو منطقة واحدة في الموقع. ويذكر السجل أنها في المواقع النائية كثيراً ما تكون غرفة كهربائية جاهزة (e-house)، وهي مبنى مسبق الصنع تُركّب فيه المفاتيح ومراكز التحكم في المحركات ومحركات السرعة المتغيرة ومصادر الطاقة غير المنقطعة وتُوصل وتُختبر في المصنع، ثم تُشحن إلى الموقع على زلّاجة. ويضم الموقع النموذجي أربع محطات فرعية للمناطق، واحدة لكل منطقة رئيسية."
   ],
   [
    "Inside are one or more transformers that reduce medium voltage to low voltage, an LV switchboard (PCC) with air circuit breakers, motor control centres made of vertical cabinets in which plug-in units each hold a starter and protection for one motor, variable speed drives for motors whose speed must vary, a UPS with batteries, and distribution boards for lighting and small power. The e-house body is a steel structure with insulated walls, a raised floor or cable cellar for the many cables, HVAC units with pressurisation fans, fire detection and suppression, and emergency lighting.",
    "تضم في داخلها محولاً أو أكثر يخفض الجهد المتوسط إلى جهد منخفض، ولوحة مفاتيح جهد منخفض (PCC) بقواطع هوائية، ومراكز تحكم في المحركات مكوّنة من خزائن رأسية تحمل كل وحدة قابلة للسحب فيها بادئ تشغيل وحماية لمحرك واحد، ومحركات سرعة متغيرة للمحركات التي يجب أن تتغير سرعتها، ومصدر طاقة غير منقطعة ببطاريات، ولوحات توزيع للإنارة والقدرة الصغيرة. وجسم الغرفة الجاهزة هيكل فولاذي بجدران معزولة، وأرضية مرتفعة أو قبو كابلات للكابلات الكثيرة، ووحدات تكييف بمراوح ضغط، وكشف وإخماد للحريق، وإنارة طوارئ."
   ],
   [
    "An MV feeder from the main intake enters the transformer, which reduces the voltage to the low level used by most motors, typically a few hundred volts. The LV switchboard receives it through an incoming breaker and shares it among the MCCs, drives and distribution boards. Each MCC drawer starts its motor by closing a contactor when it receives a command, from the control system or the motor's local control station, and protects the motor from overload. Drives change the frequency to adjust motor speed. The UPS charges its batteries continuously and supplies control and safety loads without a break if power fails.",
    "يدخل مغذٍ للجهد المتوسط من محطة الاستلام إلى المحول، الذي يخفض الجهد إلى المستوى المنخفض الذي تستخدمه معظم المحركات، وهو عادةً بضع مئات من الفولتات. وتستقبله لوحة الجهد المنخفض عبر قاطع وارد وتوزعه على مراكز التحكم في المحركات ومحركات السرعة المتغيرة ولوحات التوزيع. ويشغّل كل درج في مركز التحكم محركه بإغلاق موصل عندما يتلقى أمراً، من نظام التحكم أو من محطة التحكم المحلي للمحرك، ويحمي المحرك من الحمل الزائد. وتغيّر محركات السرعة المتغيرة التردد لضبط سرعة المحرك. ويشحن مصدر الطاقة غير المنقطعة بطارياته باستمرار ويغذي أحمال التحكم والسلامة دون انقطاع إذا انقطعت الطاقة."
   ],
   [
    "Medium-voltage power comes in from the Main intake substation, which on many sites is itself supplied by the Gas turbine power plant. Out go LV and sometimes MV cables to every motor, light, socket and heater in the area the e-house serves, and to the Workshops, warehouse, laboratory where one sits nearby. Field cables leave along cable trays in trenches or on the pipe rack. In the opposite direction come start and stop commands from local control stations, motor status signals and alarms, which pass through to the site control system.",
    "تدخل طاقة الجهد المتوسط من محطة الاستلام الرئيسية، التي تُغذّى هي نفسها في مواقع كثيرة من محطة التوليد بالتوربينات الغازية. وتخرج كابلات الجهد المنخفض، وأحياناً المتوسط، إلى كل محرك ووحدة إنارة ومقبس وسخان في المنطقة التي تخدمها الغرفة الجاهزة، وإلى الورش والمستودع والمختبر حيث تقع إحداها بالقرب. وتغادر كابلات الموقع على حوامل الكابلات في الخنادق أو على حامل الأنابيب. وفي الاتجاه المعاكس تأتي أوامر التشغيل والإيقاف من محطات التحكم المحلي، وإشارات حالة المحركات والإنذارات، التي تمر إلى نظام التحكم في الموقع."
   ],
   [
    "Each area substation is the last electrical link before the field, so every Ex motor, control station and luminaire in its area depends on it. If it fails, that whole area stops while the rest of the site keeps running, which is why sites spread their load across several e-houses. Building them in a factory shortens site construction, improves quality and lets testing happen before shipment, a strong advantage on remote desert or offshore-supported sites. Their UPS keeps the local control and safety systems alive during outages, allowing an orderly shutdown of the area.",
    "كل محطة فرعية للمنطقة هي آخر حلقة كهربائية قبل الموقع، لذا يعتمد عليها كل محرك ومحطة تحكم ووحدة إنارة Ex في منطقتها. وإذا تعطلت تتوقف تلك المنطقة كلها بينما يواصل باقي الموقع العمل، ولهذا توزع المواقع حملها على عدة غرف جاهزة. وبناؤها في المصنع يقصر أعمال الإنشاء في الموقع ويحسّن الجودة ويتيح الاختبار قبل الشحن، وهي ميزة قوية في المواقع الصحراوية النائية. ويبقي مصدر الطاقة غير المنقطعة فيها أنظمة التحكم والسلامة المحلية عاملة أثناء الانقطاع، مما يتيح إيقافاً منظماً للمنطقة."
   ],
   [
    "An e-house is placed at the edge of its process area, as close as safely possible to the loads to shorten cables, but outside the hazardous zones and upwind of leak sources. Inside it is a safe, non-hazardous area. Where it must stand nearer a zone, it is pressurised: HVAC fans keep the inside slightly above outside pressure so gas cannot enter, which is the building-scale version of Ex p. Gas detectors at the air intake stop the fans or close dampers if gas is detected. Outdoor lights, sockets and push buttons on its walls facing a zone must be Ex rated.",
    "توضع الغرفة الجاهزة عند حافة منطقة المعالجة الخاصة بها، أقرب ما يمكن بأمان إلى الأحمال لتقصير الكابلات، لكن خارج المناطق الخطرة وفي اتجاه الريح بعيداً عن مصادر التسرب. وداخلها منطقة آمنة غير خطرة. وحيث يجب أن تقف أقرب إلى منطقة خطرة تُضغط: تحافظ مراوح التكييف على الداخل أعلى قليلاً من الضغط الخارجي فلا يدخل الغاز، وهذه نسخة على مستوى المبنى من Ex p. وتوقف كاشفات الغاز عند مدخل الهواء المراوح أو تغلق البوابات إذا اكتُشف غاز. ويجب أن تكون الإنارة والمقابس وأزرار الضغط الخارجية على جدرانها المواجهة لمنطقة خطرة مصنفة Ex."
   ],
   [
    "The register typically lists 2 transformers, 1 LV switchboard (PCC), 3 motor control centres (MCCs), 2 variable speed drives and 1 UPS and battery system per e-house, all industrial safe-area equipment. The building itself needs 20 luminaires and 6 emergency or escape lights for its rooms and exits, and 6 socket outlets for maintenance; any of these mounted outside on walls facing a zone must be Ex rated. About 300 m of cable tray carries the outgoing cables from the cable cellar to the field, where the Ex items they feed are installed.",
    "يذكر السجل عادةً محولين، ولوحة مفاتيح جهد منخفض (PCC)، و3 مراكز تحكم في المحركات (MCC)، ومحركي سرعة متغيرة، ومنظومة طاقة غير منقطعة وبطاريات لكل غرفة جاهزة، وكلها معدات صناعية للمناطق الآمنة. ويحتاج المبنى نفسه إلى 20 وحدة إنارة و6 وحدات إنارة طوارئ أو هروب لغرفه ومخارجه، و6 مقابس للصيانة؛ ويجب أن يكون أي منها مثبت في الخارج على جدران مواجهة لمنطقة خطرة مصنفاً Ex. ويحمل نحو 300 m من حوامل الكابلات الكابلاتِ الخارجة من قبو الكابلات إلى الموقع، حيث تُركّب بنود Ex التي تغذيها."
   ]
  ],
  "ex": [
   "E-houses are mostly non-Ex, but they are built by packagers who also buy the Ex lights, sockets, push buttons and gas detection for their outside walls, a channel worth reaching early.",
   "الغرف الجاهزة في معظمها ليست Ex، لكن يبنيها مُجمّعون يشترون أيضاً الإنارة والمقابس وأزرار الضغط وكشف الغاز Ex لجدرانها الخارجية، وهي قناة تستحق الوصول إليها مبكراً."
  ],
  "src": [],
  "srcText": "Sources: Motor control center (https://en.wikipedia.org/wiki/Motor_control_center); Electrical substation (https://en.wikipedia.org/wiki/Electrical_substation); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 },
 {
  "id": "c-power-ws",
  "fac": "power",
  "unit": "ws",
  "track": "og",
  "t": [
   "The workshops, warehouse and laboratory, in depth",
   "الورش والمستودع والمختبر، بتعمق"
  ],
  "lead": [
   "Industrial buildings where the site maintains its equipment, stores spares and tests samples, mostly safe areas with a few small classified spots.",
   "مبانٍ صناعية يصون فيها الموقع معداته ويخزّن قطع الغيار ويختبر العينات، معظمها مناطق آمنة مع بضع بقع صغيرة مصنفة."
  ],
  "p": [
   [
    "A site that runs for decades must repair its own equipment, hold spare parts and check the quality of what it produces. The workshops, warehouse and laboratory are the buildings that make this possible. Mechanical and electrical workshops overhaul pumps, motors and valves; the warehouse stores spares, consumables and new equipment until it is installed; and the laboratory tests samples of product, fuel, oil and water. These are support buildings rather than process units, but without them every breakdown would wait for outside help. The register gives a typical site three such buildings.",
    "يجب على الموقع الذي يعمل لعقود أن يصلح معداته بنفسه ويحتفظ بقطع الغيار ويتحقق من جودة ما ينتجه. والورش والمستودع والمختبر هي المباني التي تجعل ذلك ممكناً. فالورش الميكانيكية والكهربائية تُجري العَمرة للمضخات والمحركات والصمّامات؛ ويخزّن المستودع قطع الغيار والمواد الاستهلاكية والمعدات الجديدة حتى تركيبها؛ ويختبر المختبر عينات المنتج والوقود والزيت والماء. وهذه مبانٍ مساندة لا وحدات معالجة، لكن من دونها سينتظر كل عطل مساعدة من الخارج. ويمنح السجل الموقع النموذجي ثلاثة مبانٍ كهذه."
   ],
   [
    "The workshops are high industrial halls with overhead cranes, workbenches, machine tools, welding bays and test benches for motors and instruments. The warehouse is a large shed with racks, a high-bay lighting system and forklifts, sometimes with a separate, ventilated store for flammable liquids and gas cylinders. The laboratory has benches, fume cupboards, analysers and sample stores. All three need welding and power sockets, crane controls, normal and emergency lighting, fire alarm systems and ventilation. They are built like ordinary industrial buildings, with steel frames and cladding suited to the desert climate.",
    "الورش قاعات صناعية عالية برافعات علوية ومناضد عمل وآلات تشغيل وأقسام لحام ومناضد اختبار للمحركات والأجهزة. والمستودع حظيرة كبيرة برفوف ونظام إنارة للأسقف العالية ورافعات شوكية، أحياناً مع مخزن منفصل جيد التهوية للسوائل القابلة للاشتعال وأسطوانات الغاز. وفي المختبر مناضد وخزائن شفط الأبخرة ومحللات ومخازن عينات. وتحتاج المباني الثلاثة إلى مقابس للحام والقدرة، وأدوات تحكم في الرافعات، وإنارة عادية وطوارئ، وأنظمة إنذار حريق، وتهوية. وهي مبنية كالمباني الصناعية العادية، بهياكل فولاذية وكسوة تناسب المناخ الصحراوي."
   ],
   [
    "Equipment removed from the plant comes into the workshop, where it is cleaned, dismantled, repaired and tested, then returned to the field or stored as a ready spare. Electrical workshops test motors and check that Ex equipment is reassembled correctly, with intact flamepaths and seals. The warehouse receives deliveries, records them and issues parts against work orders. In the laboratory, samples taken from process points are analysed to confirm specifications, and fuel and lubricating oil samples are checked for condition. Power for tools and equipment comes from sockets and distribution boards fed by the site network.",
    "تدخل المعدات المنزوعة من المصنع إلى الورشة، حيث تُنظّف وتُفكّك وتُصلح وتُختبر، ثم تُعاد إلى الموقع أو تُخزّن قطعةَ غيار جاهزة. وتختبر الورش الكهربائية المحركات وتتحقق من إعادة تجميع معدات Ex على نحو صحيح، مع سلامة مسارات اللهب ومانعات التسرب. ويستقبل المستودع التوريدات ويسجّلها ويصرف القطع بموجب أوامر العمل. وفي المختبر تُحلّل العينات المأخوذة من نقاط العملية لتأكيد المواصفات، وتُفحص عينات الوقود وزيت التزييت لمعرفة حالتها. وتأتي الطاقة للأدوات والمعدات من مقابس ولوحات توزيع تغذيها شبكة الموقع."
   ],
   [
    "Power comes in from the nearest Area substation / e-house or directly from the Main intake substation. What these buildings return to the site is service rather than product: repaired motors and pumps, issued spares and test results. The Gas turbine power plant relies on the workshops for overhaul of its auxiliaries and on the laboratory for checks on fuel and lube oil, and the warehouse holds the spare breakers and parts for the substations. Waste oils, used chemicals and scrap leave for proper disposal.",
    "تدخل الطاقة من أقرب محطة فرعية للمنطقة / غرفة كهربائية جاهزة أو مباشرة من محطة الاستلام الرئيسية. وما تعيده هذه المباني إلى الموقع خدمةٌ لا منتج: محركات ومضخات مصلحة، وقطع غيار مصروفة، ونتائج اختبارات. وتعتمد محطة التوليد بالتوربينات الغازية على الورش في عَمرة أنظمتها المساعدة وعلى المختبر في فحص الوقود وزيت التزييت، ويحفظ المستودع القواطع وقطع الغيار الاحتياطية للمحطات الفرعية. وتغادر الزيوت المستعملة والمواد الكيميائية المستهلكة والخردة للتخلص منها على نحو سليم."
   ],
   [
    "These buildings shorten every outage on the site. A failed pump motor can be swapped from the warehouse and repaired in the workshop within days, rather than waiting weeks for a new one, and a laboratory result can release a product batch or warn of contamination. Without them, availability of every unit would fall. They are also where maintenance quality is decided: an Ex motor or enclosure reassembled with a damaged flamepath or a wrong gland loses its protection, so good workshop practice and correct spare parts directly affect safety in the hazardous areas.",
    "تقصّر هذه المباني كل توقف في الموقع. فمحرك المضخة المعطل يمكن استبداله من المستودع وإصلاحه في الورشة خلال أيام بدلاً من انتظار محرك جديد لأسابيع، ويمكن لنتيجة مختبرية أن تُجيز دفعة منتج أو تنبه إلى تلوث. ومن دونها ستنخفض جاهزية كل وحدة. وفيها تتحدد أيضاً جودة الصيانة: فمحرك أو غلاف Ex يُعاد تجميعه بمسار لهب تالف أو بجلبة خاطئة يفقد حمايته، لذا تؤثر ممارسات الورشة الجيدة وقطع الغيار الصحيحة مباشرة في السلامة داخل المناطق الخطرة."
   ],
   [
    "The workshops, warehouse and laboratory stand in the non-process part of the site, away from the hazardous zones and usually near the main gate for deliveries. They are safe, non-hazardous areas, so ordinary industrial equipment is used throughout. The register notes one exception: laboratories may have small classified areas around sample stores, where flammable samples and solvents are kept; flammable stores in the warehouse can be similar. There, local Ex luminaires, switches and extraction fan motors are fitted, chosen for the gas group of the samples, while the rest of the building remains industrial.",
    "تقف الورش والمستودع والمختبر في الجزء غير المخصص للمعالجة من الموقع، بعيداً عن المناطق الخطرة وعادةً قرب البوابة الرئيسية لتسهيل التوريدات. وهي مناطق آمنة غير خطرة، لذا تُستخدم فيها المعدات الصناعية العادية. ويذكر السجل استثناءً واحداً: قد تكون في المختبرات مناطق صغيرة مصنفة حول مخازن العينات، حيث تُحفظ العينات والمذيبات القابلة للاشتعال؛ وقد تكون مخازن المواد القابلة للاشتعال في المستودع مشابهة. وهناك تُركّب وحدات إنارة ومفاتيح ومحركات مراوح شفط Ex محلية، تُختار حسب مجموعة الغاز للعينات، بينما يبقى باقي المبنى صناعياً."
   ],
   [
    "The register typically lists 20 socket outlets, for welding sets, test benches and portable tools across the workshops, 60 luminaires, mostly high-bay fittings over the workshop floor and warehouse racks, and 10 emergency or escape lights at exits and along escape routes. About 200 m of cable tray carries the circuits from distribution boards to the halls and benches. Most of these items are industrial types; the few placed inside the classified spots around sample or flammable stores must be Ex rated, with a distribution board feeding separate lighting and socket circuits for each building.",
    "يذكر السجل عادةً 20 مقبساً، لآلات اللحام ومناضد الاختبار والأدوات المحمولة في أنحاء الورش، و60 وحدة إنارة، معظمها للأسقف العالية فوق أرضية الورشة ورفوف المستودع، و10 وحدات إنارة طوارئ أو هروب عند المخارج وعلى طول مسارات الهروب. ويحمل نحو 200 m من حوامل الكابلات الدوائرَ من لوحات التوزيع إلى القاعات والمناضد. ومعظم هذه البنود من الأنواع الصناعية؛ أما القليل الموضوع داخل البقع المصنفة حول مخازن العينات أو المواد القابلة للاشتعال فيجب أن يكون مصنفاً Ex، مع لوحة توزيع تغذي دوائر إنارة ومقابس منفصلة لكل مبنى."
   ]
  ],
  "ex": [
   "Mostly industrial, these buildings still buy Ex fittings for sample and flammable stores, and the workshop is where Ex equipment is repaired, so spare glands, seals and certified parts are a steady need.",
   "هذه المباني صناعية في معظمها، لكنها تشتري وحدات Ex لمخازن العينات والمواد القابلة للاشتعال، والورشة هي مكان إصلاح معدات Ex، لذا تمثل الجلبات ومانعات التسرب وقطع الغيار المعتمدة حاجة ثابتة."
  ],
  "src": [],
  "srcText": "Sources: Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas); Academy facility register (units.json)"
 }
]
export const compOf = (fac: string, unit: string) => COMP.find(c => c.fac === fac && c.unit === unit)
