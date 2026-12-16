import type { It, Tx } from './types'

// The electrical items, what they are, how they are protected in a hazardous area, and which of the
// academy's products they are (st = control station / LCS, exd = Ex d station, db = Ex DB, sg = LV switchgear, ct = cable tray).
export type ItemInfo = { n: Tx; d: Tx; ex: string; prod?: 'st' | 'exd' | 'db' | 'sg' | 'ct'; c: string; ours: boolean }
export const ITEMS: Record<It, ItemInfo> = {
  lcs: { n: ['Local control station (LCS)', 'محطة التحكم المحلية (LCS)'], c: '#e8590c', prod: 'st', ours: true, ex: 'Ex de IIC T6 Gb (GRP or 316L)',
    d: ['One beside every motor in the field: start, stop, often an ammeter, a Local/Remote or Hand-Off-Auto selector and a lock-off stop, so the operator can run and isolate the machine while looking at it.', 'واحدة بجانب كل محرك في الموقع: تشغيل وإيقاف، وغالبًا أميتر ومفتاح محلي/بعيد أو يدوي-إيقاف-آلي وإيقاف قابل للقفل، ليشغّل المشغّل الآلة ويعزلها وهو يراها.'] },
  esd: { n: ['Emergency stop station', 'محطة الإيقاف الطارئ'], c: '#d23b2f', prod: 'st', ours: true, ex: 'Ex de IIC T6 Gb, red, latching mushroom',
    d: ['Red mushroom-head stations at escape routes, platform edges, loading bays and compressor houses. They trip the process or the area through the ESD system.', 'محطات حمراء برأس فطري عند مخارج الهروب وحواف المنصات وأرصفة التحميل وبيوت الضواغط، تفصل العملية أو المنطقة عبر نظام الإيقاف الطارئ.'] },
  cs: { n: ['Control station / panel (multi-function)', 'محطة / لوحة تحكم متعددة الوظائف'], c: '#f08c00', prod: 'exd', ours: true, ex: 'Ex d IIB/IIC enclosure with Ex d components, or Ex de',
    d: ['Bigger stations with many operators, displays or a small PLC: loading-bay control, crane control, MOV local panels, wellhead and skid control panels.', 'محطات أكبر بعدة مشغّلات أو شاشات أو PLC صغير: تحكم أرصفة التحميل والرافعات ولوحات الصمامات الكهربائية ولوحات رؤوس الآبار والوحدات.'] },
  jb: { n: ['Power junction box', 'صندوق توصيل قدرة'], c: '#7048e8', prod: 'db', ours: true, ex: 'Ex e IIC T6 Gb (or Ex db eb)',
    d: ['Joins or splits power cables in the field: motor terminations away from the motor, lighting circuit loop boxes, heat-tracing power connections.', 'يوصل كابلات القدرة أو يفرّعها في الموقع: نهايات المحركات بعيدًا عنها، وصناديق دوائر الإنارة، وتوصيلات قدرة التتبع الحراري.'] },
  ijb: { n: ['Instrument junction box', 'صندوق توصيل الأجهزة'], c: '#9775fa', prod: 'db', ours: true, ex: 'Ex e or Ex i (blue terminals for IS circuits)',
    d: ['Collects the cables of many transmitters and valves on a skid into one multicore back to the control room. Every skid has several.', 'يجمع كابلات العديد من المرسلات والصمامات على الوحدة في كابل متعدد الأسلاك إلى غرفة التحكم. لكل وحدة عدة صناديق.'] },
  light: { n: ['Ex luminaire (area / platform)', 'وحدة إنارة Ex (منطقة / منصة)'], c: '#fab005', ours: false, ex: 'Ex db eb or Ex eb LED, IIC T4–T6',
    d: ['Lighting on platforms, ladders, stairways, pipe-rack walkways and around every skid. Roughly one fitting every 6 to 10 metres of walkway.', 'إنارة على المنصات والسلالم والممرات وحول كل وحدة، تقريبًا وحدة كل 6 إلى 10 أمتار من الممر.'] },
  flood: { n: ['Ex floodlight / high mast', 'كشاف Ex / عمود عالٍ'], c: '#f59f00', ours: false, ex: 'Ex db LED floodlight; masts often outside the zone',
    d: ['Floodlights on poles or masts for process areas, tank farms, jetties and loading bays.', 'كشافات على أعمدة أو صوارٍ لمناطق العمليات ومزارع الخزانات والأرصفة وأرصفة التحميل.'] },
  emlt: { n: ['Emergency / escape light', 'إنارة الطوارئ والهروب'], c: '#ffd43b', ours: false, ex: 'Ex luminaire with Ex battery pack, 90–180 min',
    d: ['Battery-backed fittings that keep escape routes, stairs and muster points lit when power is lost.', 'وحدات بالبطاريات تبقي طرق الهروب والسلالم ونقاط التجمع مضاءة عند انقطاع الكهرباء.'] },
  sock: { n: ['Ex socket outlet (230 V / 400 V)', 'مقبس Ex ‏(230/400 فولت)'], c: '#1e8e4a', prod: 'db', ours: true, ex: 'Ex de interlocked socket, IIC T6, 16–125 A',
    d: ['Maintenance sockets for welding sets, lamps and power tools, interlocked so the plug cannot be pulled live. Placed so any point in a unit is within one extension lead (typically 30–50 m).', 'مقابس صيانة لآلات اللحام والمصابيح والعدد الكهربائية، معشّقة كي لا يُسحب القابس وهو مكهرب. توزع بحيث تصل أي نقطة في الوحدة بسلك تمديد واحد (عادة 30 إلى 50 م).'] },
  db: { n: ['Ex distribution board (lighting / small power)', 'لوحة توزيع Ex (إنارة / قدرة صغيرة)'], c: '#0c8599', prod: 'db', ours: true, ex: 'Ex de, IIC T6 Gb, MCB/RCBO with Ex d breakers',
    d: ['Feeds the lighting and socket circuits of an area from inside the hazardous zone, so long final circuits are not run from the substation.', 'تغذي دوائر الإنارة والمقابس في منطقة من داخل المنطقة الخطرة، فلا تمتد الدوائر النهائية الطويلة من المحطة الفرعية.'] },
  ldb: { n: ['Lighting / small power DB (safe area)', 'لوحة إنارة وقدرة صغيرة (منطقة آمنة)'], c: '#15aabf', prod: 'sg', ours: true, ex: 'Industrial, IP54, in the substation or building',
    d: ['Normal distribution boards inside substations, control rooms and workshops.', 'لوحات توزيع عادية داخل المحطات الفرعية وغرف التحكم والورش.'] },
  htp: { n: ['Heat-tracing distribution panel', 'لوحة توزيع التتبع الحراري'], c: '#e64980', prod: 'db', ours: true, ex: 'Ex de or safe-area panel with RCD per circuit',
    d: ['Feeds and controls the electric heat-tracing circuits that keep waxy crude, sulfur, water lines and instruments from freezing or setting.', 'تغذي وتتحكم بدوائر التتبع الحراري الكهربائي التي تمنع الخام الشمعي والكبريت وخطوط الماء والأجهزة من التجمد أو التصلب.'] },
  ht: { n: ['Heat-tracing junction / end kit', 'صندوق توصيل التتبع الحراري'], c: '#f06595', prod: 'db', ours: true, ex: 'Ex e power connection and end-seal kits',
    d: ['Power connection, splice, tee and end boxes along every traced line.', 'صناديق التوصيل والوصل والتفرع والنهاية على كل خط متتبع حراريًا.'] },
  motor: { n: ['Ex motor', 'محرك Ex'], c: '#495057', ours: false, ex: 'Ex db or Ex eb (Zone 1) / Ex ec (Zone 2)',
    d: ['Pumps, fans, compressors, mixers and air-cooler fans are driven by Ex motors. Each one needs a feeder in the MCC, an LCS, glands and cable tray.', 'المضخات والمراوح والضواغط والخلاطات ومراوح المبردات الهوائية تُدار بمحركات Ex. يحتاج كل منها مغذيًا في مركز التحكم بالمحركات ومحطة تحكم محلية وجلندات ومجرى كابلات.'] },
  heater: { n: ['Electric process heater / space heater', 'سخان كهربائي للعملية / للمكان'], c: '#c2255c', ours: false, ex: 'Ex d terminal box, T-class by sheath temperature',
    d: ['Electric heaters on skids, tank heaters and anti-condensation heaters, each with a thyristor or contactor panel.', 'سخانات كهربائية على الوحدات وسخانات الخزانات وسخانات منع التكاثف، لكل منها لوحة ثايرستور أو كونتاكتور.'] },
  mcc: { n: ['Motor control centre (MCC)', 'مركز التحكم بالمحركات (MCC)'], c: '#1971c2', prod: 'sg', ours: true, ex: 'Safe area (substation), IEC 61439, form 3b/4',
    d: ['One starter or feeder per motor, in the substation. A process unit with 40 motors needs an MCC of about 40 to 50 drawers.', 'مُشغّل أو مغذٍّ لكل محرك داخل المحطة الفرعية. وحدة عمليات بها 40 محركًا تحتاج مركز تحكم بنحو 40 إلى 50 درجًا.'] },
  swg: { n: ['LV switchboard / PCC', 'لوحة الجهد المنخفض الرئيسية (PCC)'], c: '#1864ab', prod: 'sg', ours: true, ex: 'Safe area, IEC 61439-2, ACB incomers and bus coupler',
    d: ['The main 400/690 V board fed from the transformers, feeding the MCCs, DBs and large consumers.', 'اللوحة الرئيسية 400/690 فولت المغذاة من المحولات، وتغذي مراكز التحكم واللوحات والأحمال الكبيرة.'] },
  vsd: { n: ['Variable speed drive', 'محوّل السرعة'], c: '#364fc7', prod: 'sg', ours: true, ex: 'Safe area, beside the MCC',
    d: ['For pumps and compressors that must change speed: ESP wells, crude export pumps, compressors.', 'للمضخات والضواغط التي يتغير فيها السرعة: آبار المضخات الغاطسة، مضخات تصدير الخام، الضواغط.'] },
  ups: { n: ['UPS and battery system', 'نظام UPS والبطاريات'], c: '#5c7cfa', prod: 'sg', ours: true, ex: 'Safe area; ventilated battery room',
    d: ['Keeps the control system, ESD, fire and gas and telecom running for hours when power fails.', 'يبقي نظام التحكم والإيقاف الطارئ والحريق والغاز والاتصالات عاملًا لساعات عند انقطاع الكهرباء.'] },
  tray: { n: ['Cable tray / ladder (metres)', 'مجرى / سلم الكابلات (متر)'], c: '#868e96', prod: 'ct', ours: true, ex: 'HDG steel, 316L offshore, GRP in corrosive areas',
    d: ['Carries every cable from the substation along the pipe racks to each skid. Quantities here are metres on the skid or building; the main rack runs are counted on the facility.', 'تحمل كل كابل من المحطة الفرعية على حوامل الأنابيب إلى كل وحدة. الكميات هنا أمتار على الوحدة أو المبنى، ومسارات الحامل الرئيسية محسوبة على المنشأة.'] },
  gland: { n: ['Ex cable glands', 'جلندات كابلات Ex'], c: '#adb5bd', ours: false, ex: 'Ex db eb, armoured, barrier type where required',
    d: ['Every cable entry into an Ex enclosure needs a certified gland. Count about two per motor, LCS, luminaire and socket.', 'كل مدخل كابل إلى غلاف Ex يحتاج جلندًا معتمدًا: تقريبًا اثنان لكل محرك ومحطة تحكم ووحدة إنارة ومقبس.'] },
  mac: { n: ['Manual fire alarm call point', 'نقطة إنذار حريق يدوية'], c: '#fa5252', ours: false, ex: 'Ex d or Ex i',
    d: ['Break-glass call points along escape routes, part of the fire and gas system.', 'نقاط إنذار بكسر الزجاج على طرق الهروب، جزء من نظام الحريق والغاز.'] },
  beacon: { n: ['Beacon / sounder', 'منارة / صفارة إنذار'], c: '#ff8787', ours: false, ex: 'Ex d / Ex de',
    d: ['Flashing beacons and sounders that warn of gas, fire or CO₂ release.', 'منارات وامضة وصفارات تنبه إلى الغاز أو الحريق أو إطلاق ثاني أكسيد الكربون.'] },
  pa: { n: ['PA/GA loudspeaker', 'سماعة النداء العام'], c: '#a9e34b', ours: false, ex: 'Ex d horn speaker', d: ['Public address and general alarm speakers.', 'سماعات النداء العام والإنذار العام.'] },
  cctv: { n: ['Ex CCTV camera', 'كاميرا Ex'], c: '#82c91e', ours: false, ex: 'Ex d housing', d: ['Cameras over loading bays, jetties, flare and remote stations.', 'كاميرات فوق أرصفة التحميل والأرصفة البحرية والشعلة والمحطات البعيدة.'] },
  fgd: { n: ['Fire and gas detector', 'كاشف حريق وغاز'], c: '#ff6b6b', ours: false, ex: 'Ex d / Ex i',
    d: ['Gas detectors (point and open-path), flame and heat detectors around every source of release.', 'كواشف الغاز (نقطية ومسار مفتوح) واللهب والحرارة حول كل مصدر تسرب.'] },
  tr: { n: ['Transformer', 'محول'], c: '#343a40', ours: false, ex: 'Outdoor bay at the substation (safe area)', d: ['MV/LV transformers feeding each substation.', 'محولات الجهد المتوسط/المنخفض المغذية لكل محطة فرعية.'] },
  cp: { n: ['Cathodic protection rectifier', 'مقوّم الحماية الكاثودية'], c: '#66a80f', ours: false, ex: 'Ex d or safe area',
    d: ['Transformer-rectifiers that protect buried pipelines and tank bottoms from corrosion.', 'مقومات تحمي خطوط الأنابيب المدفونة وقيعان الخزانات من التآكل.'] },
}
// Items the portal does not cover (no products for them here): kept in the facility data for the load narrative only
export const SKIP: It[] = ['beacon', 'fgd', 'cctv', 'motor', 'ht', 'htp']
const ALL_ORDER: It[] = ['lcs', 'esd', 'cs', 'jb', 'ijb', 'db', 'sock', 'htp', 'ht', 'light', 'flood', 'emlt', 'tray', 'mcc', 'swg', 'vsd', 'ups', 'motor', 'heater', 'gland', 'fgd', 'mac', 'beacon', 'pa', 'cctv', 'tr', 'cp']
export const IT_ORDER: It[] = ALL_ORDER.filter(k => !SKIP.includes(k))

export const ZONE_TX: Record<string, Tx> = {
  '0': ['Zone 0: inside tanks and vessels (gas present continuously)', 'المنطقة 0: داخل الخزانات والأوعية (الغاز موجود باستمرار)'],
  '1': ['Zone 1: gas likely in normal operation', 'المنطقة 1: الغاز محتمل في التشغيل العادي'],
  '2': ['Zone 2: gas only in abnormal conditions, briefly', 'المنطقة 2: الغاز فقط في ظروف غير طبيعية ولفترة قصيرة'],
  '21': ['Zone 21: combustible dust likely in normal operation', 'المنطقة 21: الغبار القابل للاشتعال محتمل في التشغيل العادي'],
  '22': ['Zone 22: combustible dust only abnormally', 'المنطقة 22: الغبار القابل للاشتعال في ظروف غير طبيعية فقط'],
  safe: ['Safe (non-hazardous) area', 'منطقة آمنة (غير خطرة)'],
}
export const LOC_TX: Record<string, Tx> = {
  out: ['Outdoor', 'في الخارج'], in: ['Indoor (building)', 'في الداخل (مبنى)'], shelter: ['Under a shelter / canopy', 'تحت مظلة'],
}
