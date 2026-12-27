// The pictures the Overview places beside the explanation they illustrate, chosen from what each drawing really shows.
type Tx = [string, string]
export type OvPic = { fig: string; parts?: string[]; look: Tx }
// where each facility is drawn on the value-chain picture (only those the drawing shows)
export const ON_CHAIN: Record<string, string[]> = { wellpad: ['wellhead', 'pumpjack'], manifold: ['wellhead', 'gosp'], gosp: ['gosp'], pipeline: ['pipeline'], tankfarm: ['tanks'], jetty: ['tanker'], refinery: ['refinery'], power: ['substation'] }
// the drawing that shows the facility's own equipment
export const FAC_OWN: Record<string, OvPic> = {
  wellpad: { fig: 's.well', parts: ['tree', 'wellhead', 'choke', 'esp', 'jb', 'vsd'], look: ['The well from the tree down to the pump: the junction box sits at the wellhead, the VSD in the safe-area building.', 'البئر من الشجرة حتى المضخة: صندوق التوصيل عند رأس البئر، والـ VSD في مبنى المنطقة الآمنة.'] },
  gosp: { fig: 's.gosp', parts: ['manifold', 'hp', 'lp', 'pump', 'lcs', 'comp', 'flare', 'mcc'], look: ['The skids in process order: manifold, separators, pumps with their LCS, compressor and flare; the MCC stays in the safe area.', 'الوحدات بترتيب العملية: المجمّع، الفواصل، المضخات مع محطاتها، الضاغط والشعلة؛ ويبقى الـ MCC في المنطقة الآمنة.'] },
  refinery: { fig: 's.refine', parts: ['furnace', 'column', 'hydro'], look: ['The heater and the distillation column split the crude; the hydrotreater uses hydrogen, which makes its area IIC.', 'الفرن وعمود التقطير يفصلان الخام؛ ووحدة المعالجة الهيدروجينية تستخدم الهيدروجين فتصبح منطقتها IIC.'] },
  lng: { fig: 's.refine', parts: ['lng', 'jetty'], look: ['The LNG train and the export jetty where the tanker loads.', 'قطار الغاز المسال ورصيف التصدير حيث تُحمَّل الناقلة.'] },
  petchem: { fig: 's.refine', parts: ['petchem'], look: ['The petrochemical cracker takes refinery and gas-plant feed.', 'وحدة التكسير البتروكيماوية تأخذ لقيمها من المصفاة ومعمل الغاز.'] },
  jetty: { fig: 's.refine', parts: ['jetty'], look: ['The export jetty at the end of the chain, where the tanker loads.', 'رصيف التصدير في نهاية السلسلة، حيث تُحمَّل الناقلة.'] },
  offshore: { fig: 'd.offshore', look: ['Which platform type suits which water depth.', 'أي نوع من المنصات يناسب أي عمق للمياه.'] },
  gasplant: { fig: 'd.gasplant', look: ['The path from raw gas to sales gas and NGL, unit by unit.', 'المسار من الغاز الخام إلى غاز البيع وسوائل الغاز، وحدة بعد وحدة.'] },
  tankfarm: { fig: 'd.tanks', look: ['The tank types, the bunds around them and what is stored where.', 'أنواع الخزانات والحواجز حولها وما يُخزَّن في كل منها.'] },
}
export const ZONES_PIC: OvPic = { fig: 's.zones', parts: ['z1', 'z2', 'lcs'], look: ['How zones form around release sources such as vents and pumps: the same logic sets the zones of this facility.', 'كيف تتشكل المناطق حول مصادر التسرب كالفتحات والمضخات: المنطق نفسه يحدد مناطق هذه المنشأة.'] }
// the drawing that shows each kind of B-Line part
export const TRAY_KIND: Record<string, OvPic> = {
  STR: { fig: 's.traytypes', look: ['The straight-section types side by side: ladder, ventilated, solid bottom, wire mesh and GRP.', 'أنواع المقاطع المستقيمة جنبًا إلى جنب: سلمي، مهوّى، قاع مصمت، شبكي وGRP.'] },
  FIT: { fig: 's.bend', parts: ['radius', 'sup1', 'sup45', 'splice'], look: ['A 90° bend: its radius, the supports near its ends and at 45°, and its splice plates.', 'كوع 90°: نصف قطره، والدعامات قرب طرفيه وعند 45°، وألواح الوصل.'] },
  SPL: { fig: 's.span', parts: ['splice', 'span'], look: ['Where the splice sits in the span between supports.', 'موقع الوصلة في البحر بين الدعامات.'] },
  SUP: { fig: 's.span', parts: ['supports', 'span', 'load'], look: ['The supports carry the cable load over the span.', 'الدعامات تحمل حمل الكابلات على طول البحر.'] },
  GND: { fig: 's.expand', parts: ['jumper', 'earth'], look: ['Bonding jumpers across splices and the connection to the earth grid.', 'وصلات الربط عبر الوصلات والتوصيل بشبكة التأريض.'] },
  HDG: { fig: 's.expand', parts: ['guide'], look: ['Expansion guides at the supports let the run move.', 'أدلة التمدد عند الدعامات تسمح للخط بالحركة.'] },
  BAR: { fig: 's.fill', parts: ['divider', 'is'], look: ['A divider barrier keeps circuit types apart in one tray.', 'الحاجز الفاصل يفصل أنواع الدوائر في حامل واحد.'] },
  COV: { fig: 's.fill', parts: ['cover'], look: ['A cover on the top tier protects the cables.', 'غطاء على الطبقة العليا يحمي الكابلات.'] },
}
// the protection concepts and marking parts a product's marking names
export const conceptParts = (m: string) => [/\bd[bc]?\b|Ex\s?d/.test(m) && ['d', 'flamepath'], /\be[bc]?\b|Ex\s?e/.test(m) && ['e', 'terms'], /\bi[abc]\b|Ex\s?i/.test(m) && ['i', 'barrier'], /\bp[xyz]?b?\b|Ex\s?p/.test(m) && ['p', 'purge']].filter(Boolean).flat() as string[]
export const markParts = (m: string) => ['ex', /\bdb\b/.test(m) && 'db', /\beb\b/.test(m) && 'eb', /IIC/.test(m) && 'iic', /\bT6\b/.test(m) && 't6', /\bGb\b/.test(m) && 'gb'].filter(Boolean) as string[]
