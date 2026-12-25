import type { DeepChapter } from '../types'

// Marine export terminal (jetty / SPM) in depth, in the three parts of the subject template.
// Our own words from the reference shelf; typical teaching values; sizing numbers are stated assumptions.
const S: DeepChapter['src'] = ['dalvi', 'warren', 'devold']
const X: DeepChapter['src'] = [...S, 'singh', 'exbasic']
export const JETTY: DeepChapter[] = [
  // ── Part 1
  {
    id: 'jt-why', confirm: true, track: 'og', src: S,
    t: ['Why marine terminals exist and their types', 'لماذا توجد المحطات البحرية وأنواعها'],
    lead: ['Most internationally traded crude and products travel by ship. The marine terminal is where shore tanks and pipelines meet the tanker, safely and fast.', 'معظم الخام والمنتجات المتداولة دوليًا تنتقل بالسفن. والمحطة البحرية هي حيث تلتقي خزانات البر وأنابيبه بالناقلة، بأمان وسرعة.'],
    p: [
      ['Jetties: a trestle runs from shore to a loading platform (jetty head) in water deep enough for the tankers; berthing and mooring dolphins take the ship\'s forces. Single point moorings (SPMs): a buoy offshore, connected to shore by a subsea pipeline; the tanker moors to it and swings with the weather, loading through floating hoses. Very large crude carriers often load at SPMs or deep-water island berths.',
        'الأرصفة: يمتد جسر من الشاطئ إلى منصة تحميل (رأس الرصيف) في مياه عميقة بما يكفي للناقلات، وتتحمل دعامات الرسو والربط قوى السفينة. ونقاط الربط الأحادية: عوامة في البحر موصولة بالبر بأنبوب تحت البحر، ترسو بها الناقلة وتدور مع الطقس وتحمّل عبر خراطيم عائمة. وكثيرًا ما تحمّل ناقلات الخام العملاقة عند هذه النقاط أو عند أرصفة جزرية في المياه العميقة.'],
      ['Functions: loading (export) or unloading (import), vapour return or recovery for volatile cargoes, ballast and slops handling, bunkering, and in LPG and LNG terminals refrigerated or pressurised cargo handling with special arms.',
        'الوظائف: التحميل (التصدير) أو التفريغ (الاستيراد)، وإعادة الأبخرة أو استرجاعها للحمولات المتطايرة، ومناولة مياه الصابورة والنفايات الزيتية، والتزويد بالوقود، وفي محطات الغاز المسال مناولة الحمولة المبردة أو المضغوطة بأذرع خاصة.'],
      ['History: early tankers loaded by hose from small wharves. Larger ships from the 1950s–70s pushed terminals into deep water with long trestles, SPMs and hydraulic marine loading arms. Quick-release mooring hooks with load monitoring, emergency release couplings and ship-shore safety links came with lessons learned from fires and spills.',
        'التاريخ: حمّلت الناقلات المبكرة بالخراطيم من أرصفة صغيرة، ودفعت السفن الأكبر بين الخمسينيات والسبعينيات المحطات إلى المياه العميقة بجسور طويلة ونقاط ربط أحادية وأذرع تحميل هيدروليكية. وجاءت خطافات الربط سريعة الفك مع مراقبة الأحمال ووصلات الفك الطارئ وروابط السلامة بين السفينة والشاطئ من دروس الحرائق والانسكابات.'],
    ],
    ex: ['A jetty is long, exposed and marine: lots of lighting along the trestle, Zone 1 equipment around the arms, and the most corrosive environment after offshore platforms.', 'الرصيف طويل ومكشوف وبحري: إنارة كثيرة على طول الجسر، ومعدات منطقة 1 حول الأذرع، وأشد بيئة تآكلًا بعد المنصات البحرية.'],
  },
  {
    id: 'jt-arms', track: 'og', src: S, confirm: true,
    t: ['Marine loading arms and the emergency release system', 'أذرع التحميل البحرية ونظام الفك الطارئ'],
    lead: ['Articulated steel arms driven by hydraulics connect to the ship\'s manifold; if the ship drifts too far, they disconnect in seconds without spilling.', 'أذرع فولاذية مفصلية تديرها الهيدروليكا تتصل بمجمع السفينة، وإذا انجرفت السفينة أكثر من اللازم تنفصل في ثوانٍ دون انسكاب.'],
    p: [
      ['Each arm has an inboard and outboard pipe joined by swivels, counterweights, a hydraulic coupler at the end, and an emergency release coupling (ERC) between two valves. A hydraulic power unit (HPU) with electric pump motors drives the arms; a control console or a radio remote lets the operator manoeuvre them.',
        'لكل ذراع أنبوب داخلي وخارجي يربطهما مفاصل دوارة، وأثقال موازنة، ووصلة هيدروليكية في النهاية، ووصلة فك طارئ بين صمامين. وتدير وحدة قدرة هيدروليكية بمحركات مضخات كهربائية الأذرع، ويحركها المشغل من لوحة تحكم أو جهاز تحكم لاسلكي.'],
      ['A position monitoring system watches the arm envelope. At the first alarm, loading pumps stop and valves close (ESD1); at the second, the ERC opens with both valves already shut (ESD2), so the arm separates from the ship with minimal spill.',
        'ويراقب نظام مراقبة الموضع غلاف حركة الذراع. وعند الإنذار الأول تتوقف مضخات التحميل وتُغلق الصمامات (ESD1)، وعند الثاني تنفتح وصلة الفك الطارئ والصمامان مغلقان مسبقًا (ESD2)، فتنفصل الذراع عن السفينة بأقل انسكاب.'],
      ['Ship-shore link: an electrical or fibre link between ship and shore lets either side trigger the other\'s ESD. Insulating flanges in the arms stop stray currents between ship and shore that could spark when the connection is made or broken.',
        'رابط السفينة والشاطئ: رابط كهربائي أو بالألياف بين السفينة والشاطئ يسمح لأي طرف بإطلاق إيقاف الطرف الآخر. وتمنع الشفاه العازلة في الأذرع التيارات الشاردة بين السفينة والشاطئ التي قد تُحدث شرارة عند الوصل أو الفصل.'],
    ],
    ex: ['Around the arms: HPU motor control stations, ESD stations at the jetty head, junction boxes for arm limit and position sensors, and Zone 1 lighting at the manifold. Confirm what comes with the arm package and what the electrical contractor supplies.', 'حول الأذرع: محطات تحكم لمحركات وحدة القدرة الهيدروليكية، ومحطات إيقاف عند رأس الرصيف، وصناديق توصيل لحساسات حدود الذراع وموضعها، وإنارة منطقة 1 عند المجمع. أكّد ما يأتي مع حزمة الذراع وما يورده مقاول الكهرباء.'],
  },
  {
    id: 'jt-moor', track: 'og', src: S,
    t: ['Mooring, berthing aids and fire protection', 'الربط ومساعدات الرسو والحماية من الحريق'],
    lead: ['Quick-release hooks hold the ship, berthing aids guide it in, and fire monitors protect the jetty head.', 'تمسك الخطافات سريعة الفك السفينة، وتوجهها مساعدات الرسو، وتحمي مدافع الإطفاء رأس الرصيف.'],
    p: [
      ['Quick-release mooring hooks on the dolphins have load cells that report line tension to the jetty control room, a local release lever, remote release, and an electric capstan to haul in the line. Each hook unit has a small motor and control station.',
        'لخطافات الربط سريعة الفك على الدعامات خلايا حمل ترسل شد الحبال إلى غرفة تحكم الرصيف، وذراع فك محلية، وفك عن بعد، وونش كهربائي لسحب الحبل. ولكل وحدة خطاف محرك صغير ومحطة تحكم.'],
      ['Berthing aid systems measure approach speed and distance with lasers and show them on large displays for the pilot. Environmental monitoring (wind, current, waves) supports safe operating limits.',
        'وتقيس أنظمة مساعدة الرسو سرعة الاقتراب والمسافة بالليزر وتعرضها على شاشات كبيرة للمرشد. وتدعم مراقبة البيئة (الرياح والتيار والأمواج) حدود التشغيل الآمن.'],
      ['Fire protection: elevated fire monitor towers with water and foam, remotely aimed; water curtains between ship and jetty; fire pumps on shore or on the jetty. Monitors have electric or hydraulic drives and local or remote controls.',
        'الحماية من الحريق: أبراج مدافع إطفاء مرتفعة بالماء والرغوة تُوجه عن بعد، وستائر مائية بين السفينة والرصيف، ومضخات حريق على الشاطئ أو على الرصيف. وللمدافع محركات كهربائية أو هيدروليكية وتحكم محلي أو عن بعد.'],
    ],
    ex: ['Per mooring hook unit: a control station and a JB; per fire monitor tower: control station and JB plus tower lighting. Multiply by the number of dolphins and towers.', 'لكل وحدة خطاف ربط: محطة تحكم وصندوق، ولكل برج مدفع إطفاء: محطة تحكم وصندوق مع إنارة البرج. اضرب في عدد الدعامات والأبراج.'],
  },
  {
    id: 'jt-safe', track: 'og', src: S, confirm: true,
    t: ['Safety at the berth: vapour, static and stray currents', 'السلامة عند المرسى: البخار والكهرباء الساكنة والتيارات الشاردة'],
    lead: ['Loading pushes vapour out of the ship\'s tanks; flowing oil generates static; ship and shore are at different potentials. Each is controlled.', 'يدفع التحميل البخار من خزانات السفينة، ويولد النفط المتدفق كهرباء ساكنة، والسفينة والشاطئ عند جهدين مختلفين، وكل ذلك يُضبط.'],
    p: [
      ['Vapour: displaced vapour exits the ship\'s vent masts or is returned to shore through a vapour arm to a recovery or combustion unit. Zones around the ship\'s manifold and vents extend over the jetty head.',
        'البخار: يخرج البخار المزاح من صواري تنفيس السفينة أو يُعاد إلى الشاطئ عبر ذراع أبخرة إلى وحدة استرجاع أو حرق. وتمتد المناطق حول مجمع السفينة وفتحاتها فوق رأس الرصيف.'],
      ['Static and stray currents: flow rates are limited at the start of loading; insulating flanges isolate ship and shore; ship-shore bonding cables are not used in many current practices because they can spark, so check the terminal\'s rules. Cathodic protection of the jetty structure adds another current source to manage.',
        'الكهرباء الساكنة والتيارات الشاردة: تُحدد معدلات التدفق في بداية التحميل، وتعزل الشفاه العازلة السفينة عن الشاطئ، ولا تُستخدم كابلات ربط السفينة بالشاطئ في كثير من الممارسات الحالية لأنها قد تُحدث شرارة، فتحقق من قواعد المحطة. وتضيف الحماية الكاثودية لهيكل الرصيف مصدر تيار آخر يجب إدارته.'],
    ],
    ex: ['ESD stations at the jetty head, on the trestle at intervals and at the shore end; emergency lighting along the escape route on the trestle to shore. Confirm spacing with the owner.', 'محطات إيقاف عند رأس الرصيف وعلى الجسر على فترات وعند طرفه البري، وإنارة طوارئ على طريق الهروب على الجسر إلى الشاطئ. أكّد التباعد مع المالك.'],
  },
  // ── Part 2
  {
    id: 'jt-areas', track: 'og', src: S,
    t: ['What sits where on a jetty, indoors and outdoors, and why', 'ما الذي يقع أين على الرصيف، داخلًا وخارجًا، ولماذا'],
    lead: ['Arms, mooring and fire monitors outdoors at the jetty head; the control room on the jetty or at the shore end, pressurised; substation on shore.', 'الأذرع والربط ومدافع الإطفاء في الخارج عند رأس الرصيف، وغرفة التحكم على الرصيف أو عند طرفه البري ومضغوطة، والمحطة الفرعية على الشاطئ.'],
    p: [
      ['Jetty head (outdoors): loading arms, the HPU (sometimes in a small enclosure), metering skid or ESD valves, vapour arm, fire monitor towers, gangway tower, and walkways to mooring and berthing dolphins. All in hazardous areas around the ship\'s manifold.',
        'رأس الرصيف (في الخارج): أذرع التحميل، ووحدة القدرة الهيدروليكية (أحيانًا في حاوية صغيرة)، ووحدة القياس أو صمامات الإيقاف، وذراع الأبخرة، وأبراج مدافع الإطفاء، وبرج الممر، وممرات إلى دعامات الربط والرسو. وكلها في مناطق خطرة حول مجمع السفينة.'],
      ['Trestle (outdoors): pipelines, cable trays, roadway or walkway, and lighting along its length, often a kilometre or more. Jetty control room: at the jetty head or the shore end, pressurised and raised, with a view of the ship; the electrical substation for the jetty usually stays on shore.',
        'الجسر (في الخارج): الأنابيب وحوامل الكابلات والطريق أو الممشى والإنارة على طوله، غالبًا كيلومتر أو أكثر. وغرفة تحكم الرصيف: عند رأسه أو طرفه البري، مضغوطة ومرتفعة مع رؤية للسفينة، والمحطة الفرعية الكهربائية للرصيف تبقى عادة على الشاطئ.'],
    ],
    ex: ['The trestle is where cable tray and lighting quantities explode: long runs, fittings every 20 to 30 m, and marine-grade everything.', 'الجسر هو حيث تتضاعف كميات حوامل الكابلات والإنارة: مسارات طويلة ومصابيح كل 20 إلى 30 م وكل شيء بدرجة بحرية.'],
  },
  {
    id: 'jt-serve', track: 'og', src: S,
    t: ['How the jetty connects to the terminal and the field', 'كيف يرتبط الرصيف بالمحطة والحقل'],
    lead: ['Shore tanks and booster pumps feed the jetty; the jetty empties the tanks into ships; the field keeps producing as long as ships keep coming.', 'تغذي خزانات البر ومضخات التعزيز الرصيف، ويفرغ الرصيف الخزانات في السفن، ويستمر الحقل في الإنتاج ما دامت السفن تأتي.'],
    p: [
      ['Export: crude or products from the tank farm are pumped by loading pumps through metering to the jetty; a large crude terminal can load tens of thousands of cubic metres per hour across several berths. Import terminals reverse the flow, using the ship\'s own pumps.',
        'التصدير: يُضخ الخام أو المنتجات من مزرعة الخزانات بمضخات التحميل عبر القياس إلى الرصيف، ويمكن لمحطة خام كبيرة أن تحمّل عشرات آلاف الأمتار المكعبة في الساعة عبر عدة مراسٍ. ومحطات الاستيراد تعكس التدفق مستخدمة مضخات السفينة نفسها.'],
      ['Supporting services: tugs and pilots, port control, bunkering, slops reception, and in LNG and LPG terminals cryogenic or pressurised storage on shore.',
        'الخدمات الداعمة: القاطرات والمرشدون ومراقبة الميناء والتزويد بالوقود واستقبال النفايات الزيتية، وفي محطات الغاز المسال تخزين مبرد أو مضغوط على الشاطئ.'],
    ],
    ex: ['A new berth is a self-contained project: arms, mooring, fire, lighting and controls. Expansions of export capacity are announced years ahead.', 'المرسى الجديد مشروع مستقل: الأذرع والربط والحريق والإنارة والتحكم. وتُعلن توسعات سعة التصدير قبل سنوات.'],
  },
  // ── Part 3
  {
    id: 'jt-zones', track: 'ex', src: X, confirm: true, fig: 'zones',
    t: ['Hazardous areas at the berth', 'المناطق الخطرة عند المرسى'],
    lead: ['Zone 1 around the arm connections and the ship\'s manifold and vents, Zone 2 over the jetty head; the trestle mostly safe or Zone 2 near flanges.', 'منطقة 1 حول وصلات الأذرع ومجمع السفينة وفتحاتها، ومنطقة 2 فوق رأس الرصيف، والجسر آمن غالبًا أو منطقة 2 قرب الشفاه.'],
    p: [
      ['Typical: Zone 1 within a few metres of arm couplings and the ship\'s manifold, Zone 2 extending over the jetty head and vertically above it; the ship\'s vent masts create their own zones that can overlap the jetty. Crude and gasoline vapours IIA T3; LPG berths IIA but heavier vapours spread further at deck level.',
        'النموذجي: منطقة 1 ضمن بضعة أمتار من وصلات الأذرع ومجمع السفينة، ومنطقة 2 تمتد فوق رأس الرصيف وعموديًا فوقه، وتصنع صواري تنفيس السفينة مناطقها الخاصة التي قد تتداخل مع الرصيف. وأبخرة الخام والجازولين IIA وT3، ومراسي الغاز المسال IIA لكن الأبخرة الأثقل تنتشر أبعد على مستوى السطح.'],
      ['Codes used include IEC 60079-10-1, API RP 505 and the industry\'s marine terminal guidance; the terminal\'s drawings decide.',
        'ومن الأكواد المستخدمة IEC 60079-10-1 وAPI RP 505 وإرشادات الصناعة للمحطات البحرية، ومخططات المحطة هي الحاكمة.'],
    ],
    ex: ['Jetty default without data: Zone 1, IIB T4, 316L or GRP, IP66/67 for the jetty head; Zone 2 marine-grade lighting for the trestle.', 'الافتراض للرصيف بلا بيانات: منطقة 1 وIIB T4 و316L أو بوليستر مقوى وIP66/67 لرأس الرصيف، وإنارة منطقة 2 بدرجة بحرية للجسر.'],
  },
  {
    id: 'jt-ex', track: 'ex', src: X,
    t: ['Ex products at the jetty: what, why and where', 'منتجات Ex على الرصيف: ماذا ولماذا وأين'],
    lead: ['Floodlights for the berth and the ship\'s deck, fittings along the trestle, controls for arms, hooks and monitors, ESD at the head and along the escape route.', 'كشافات للمرسى وسطح السفينة، ومصابيح على طول الجسر، وتحكمات للأذرع والخطافات والمدافع، وإيقاف عند الرأس وعلى طريق الهروب.'],
    p: [
      ['Lighting: floodlights on towers to light the ship\'s manifold area and mooring operations; fittings along walkways to every dolphin; trestle lighting every 20 to 30 m; emergency fittings along the escape route. Why: night berthing, mooring and loading.',
        'الإنارة: كشافات على أبراج لإضاءة منطقة مجمع السفينة وعمليات الربط، ومصابيح على الممرات إلى كل دعامة، وإنارة الجسر كل 20 إلى 30 م، ومصابيح طوارئ على طريق الهروب. والسبب: الرسو والربط والتحميل الليلي.'],
      ['Controls: control stations for HPU motors, mooring hook capstans, fire monitors and jetty pumps; ESD stations; junction boxes for hooks, arms and sensors; Ex sockets on the jetty head; lighting DBs on the jetty head. Glands on every cable, in marine-grade material.',
        'التحكمات: محطات تحكم لمحركات وحدة القدرة الهيدروليكية ونوشات خطافات الربط ومدافع الإطفاء ومضخات الرصيف، ومحطات إيقاف، وصناديق توصيل للخطافات والأذرع والحساسات، ومقابس Ex على رأس الرصيف، ولوحات إنارة على رأس الرصيف. وجلندات لكل كابل بمادة بدرجة بحرية.'],
    ],
    facts: { h: [['Item (representative 2-berth jetty on this page)', 'البند (رصيف نموذجي بمرسيين في هذه الصفحة)'], ['Approximate count', 'العدد التقريبي']], rows: [
      [['Fittings / floodlights', 'المصابيح / الكشافات'], ['about 90 / 16', 'نحو 90 / 16']],
      [['Emergency fittings', 'مصابيح الطوارئ'], ['about 14', 'نحو 14']],
      [['Control stations', 'محطات التحكم'], ['about 25', 'نحو 25']],
      [['ESD stations, sockets, lighting DBs', 'محطات الإيقاف والمقابس ولوحات الإنارة'], ['about 8, 12, 4', 'نحو 8 و12 و4']],
      [['JBs / instrument JBs', 'الصناديق / صناديق الأجهزة'], ['about 20 / 14', 'نحو 20 / 14']],
      [['Cable glands', 'الجلندات'], ['about 330', 'نحو 330']],
    ] },
    ex: ['Counts from the representative model on this page; a real jetty is counted from its lighting layout (trestle length matters most), equipment list and dolphin count.', 'الأعداد من النموذج في هذه الصفحة، ويُعد الرصيف الحقيقي من مخطط إنارته (طول الجسر أهم عامل) وقائمة معداته وعدد دعاماته.'],
  },
  {
    id: 'jt-spec', track: 'ex', src: X, confirm: true,
    t: ['Specifications that decide selection at a jetty', 'المواصفات التي تحدد الاختيار على الرصيف'],
    lead: ['Marine corrosion, wind and vibration, glare towards ships, and emergency duration.', 'التآكل البحري والرياح والاهتزاز والوهج نحو السفن ومدة الطوارئ.'],
    p: [
      ['Material and ingress: 316L or GRP, IP66/67, stainless fixings and gland plates, UV-stable gaskets. Floodlights: optics that avoid glare into ships\' bridges and pilots\' eyes; mounting on towers rated for wind and vibration.',
        'المادة والحماية: 316L أو بوليستر مقوى وIP66/67 وتثبيتات وألواح جلندات من الفولاذ المقاوم وحشوات مستقرة تحت الأشعة. والكشافات: بصريات تتجنب الوهج نحو جسور السفن وعيون المرشدين، وتركيب على أبراج مصنفة للرياح والاهتزاز.'],
      ['Navigation and aviation rules may also restrict light colour and direction near the berth; check port authority requirements. Emergency fittings: duration and self-test as per owner.',
        'وقد تقيد قواعد الملاحة والطيران أيضًا لون الضوء واتجاهه قرب المرسى، فتحقق من متطلبات سلطة الميناء. ومصابيح الطوارئ: المدة والاختبار الذاتي بحسب المالك.'],
    ],
    ex: ['Ask for the port\'s lighting restrictions early; they can rule out standard floodlight optics.', 'اطلب قيود الإنارة لدى الميناء مبكرًا، فقد تستبعد بصريات الكشافات القياسية.'],
  },
  {
    id: 'jt-new', confirm: true, track: 'og', src: [...S, 'newtech'],
    t: ['New technology at marine terminals and the needs it creates', 'التقنيات الجديدة في المحطات البحرية والاحتياجات التي تولدها'],
    lead: ['Shore power for ships, vapour recovery at the berth, automated mooring and new cargoes (ammonia, hydrogen carriers, CO₂).', 'كهرباء الشاطئ للسفن واسترجاع الأبخرة عند المرسى والربط الآلي وحمولات جديدة (الأمونيا وناقلات الهيدروجين وثاني أكسيد الكربون).'],
    p: [
      ['Shore power lets berthed ships switch off engines: new HV connection points on the jetty, cable management systems and, where in hazardous areas, special equipment. Berth vapour recovery adds vapour arms, blowers and combustors. Automated mooring (vacuum pads) replaces lines and hooks in some ports.',
        'تسمح كهرباء الشاطئ للسفن الراسية بإطفاء محركاتها: نقاط وصل جهد عالٍ جديدة على الرصيف وأنظمة إدارة الكابلات، ومعدات خاصة حيث تقع في مناطق خطرة. ويضيف استرجاع الأبخرة عند المرسى أذرع أبخرة ومنافخ ومحارق. ويستبدل الربط الآلي (وسائد التفريغ) الحبال والخطافات في بعض الموانئ.'],
      ['New cargoes: ammonia (toxic, IIA), liquefied CO₂ and hydrogen carriers bring new hazard logic and in some cases IIC requirements at new export terminals.',
        'والحمولات الجديدة: الأمونيا (سامة، IIA) وثاني أكسيد الكربون المسال وناقلات الهيدروجين تجلب منطق خطر جديدًا، وفي بعض الحالات متطلبات IIC في محطات التصدير الجديدة.'],
    ],
    ex: ['Energy-transition export terminals (ammonia, hydrogen) are being planned near existing oil terminals: early engagement on gas group and toxic-gas requirements pays off.', 'تُخطط محطات تصدير التحول في الطاقة (الأمونيا والهيدروجين) قرب محطات النفط القائمة، والتواصل المبكر بشأن مجموعة الغاز ومتطلبات الغاز السام مجزٍ.'],
  },
  {
    id: 'jt-size', track: 'ex', src: S,
    t: ['Sizing the jetty opportunity: method and worked example', 'تقدير فرصة الرصيف: الطريقة ومثال محسوب'],
    lead: ['Trestle length gives lighting; berths give arms, mooring and fire kits. Numbers are stated assumptions.', 'طول الجسر يعطي الإنارة، والمراسي تعطي أطقم الأذرع والربط والحريق. الأرقام افتراضات مذكورة.'],
    p: [
      ['Step 1, drivers: new berths and trestle length from port and export projects; marine replacement cycles (marine fittings often last fewer years than onshore ones).',
        'الخطوة 1، المحركات: المراسي الجديدة وطول الجسر من مشاريع الموانئ والتصدير، ودورات الاستبدال البحرية (المصابيح البحرية تدوم غالبًا سنوات أقل من البرية).'],
      ['Worked example with stated assumptions: a 1.2 km trestle with fittings every 25 m on one side → 48 fittings plus 10 % emergency ≈ 53; two berths, each with 4 arms (1 HPU, 2 control stations), 6 mooring hook units (6 stations, 6 JBs), 2 fire monitor towers (2 stations, 2 JBs, 4 fittings), 8 floodlights, 30 jetty head fittings, 4 ESD, 6 sockets, 2 lighting DBs.',
        'مثال محسوب بافتراضات مذكورة: جسر بطول 1.2 كم ومصابيح كل 25 م على جانب واحد ← 48 مصباحًا مع 10٪ طوارئ ≈ 53، ومرسيان لكل منهما 4 أذرع (وحدة هيدروليكية ومحطتا تحكم) و6 وحدات خطاف (6 محطات و6 صناديق) وبرجا مدافع (محطتان وصندوقان و4 مصابيح) و8 كشافات و30 مصباحًا لرأس الرصيف و4 إيقاف و6 مقابس ولوحتا إنارة.'],
      ['Totals for two berths: about 53 + 2 × 34 = 121 fittings, 16 floodlights, 20 control stations, 16 JBs, 8 ESD, 12 sockets, 4 lighting DBs, and about 2.5 glands per item ≈ 500 glands. Validate with the berth\'s equipment list and lighting design. No money values are given: apply your own price list to the counts.',
        'المجموع للمرسيين: نحو 53 + 2 × 34 = 121 مصباحًا و16 كشافًا و20 محطة تحكم و16 صندوقًا و8 إيقاف و12 مقبسًا و4 لوحات إنارة، ونحو 2.5 جلند لكل بند ≈ 500 جلند. تحقق بقائمة معدات المرسى وتصميم إنارته. ولا تُذكر قيم مالية: طبّق قائمة أسعارك على الأعداد.'],
    ],
    ex: ['For jetties, the trestle is the big number and the berth is the complex one. Quote them separately so the customer sees both.', 'في الأرصفة الجسر هو الرقم الكبير والمرسى هو المعقد. سعّرهما منفصلين ليرى العميل الاثنين.'],
  },
]
