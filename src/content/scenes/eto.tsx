import type { SceneDef, Topic } from './types'
import { Ar, Defs, Gland, P, T } from './kit'

const VB: [number, number, number, number] = [0, 0, 960, 540]
const Op = ({ x, y, c, r = 26, ring = '#3a3f44' }: { x: number; y: number; c: string; r?: number; ring?: string }) => <g><circle cx={x} cy={y} r={r + 7} fill={ring} /><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.3} fill="#fff" opacity=".25" /></g>

export const ETO_SCENES: SceneDef[] = [
  {
    id: 'station', en: 'An Ex de motor control station (LCS)', ar: 'محطة تحكم بالمحرك Ex de', vb: VB,
    parts: { encl: ['GRP enclosure, Ex e', 'غلاف GRP بحماية Ex e'], start: ['Start pushbutton', 'زر التشغيل'], stop: ['Lockable Stop', 'زر الإيقاف القابل للقفل'], estop: ['Emergency stop', 'إيقاف الطوارئ'], amm: ['Ammeter with red line at FLC', 'مقياس تيار بخط أحمر عند تيار الحمل الكامل'], sel: ['Local / Remote selector', 'مفتاح محلي / عن بعد'], label: ['Tag plate, English and Arabic', 'لوحة الوسم بالعربية والإنجليزية'], gland: ['Cable glands and entries', 'جلب ومداخل الكابلات'], earth: ['External earth stud', 'مسمار التأريض الخارجي'], shade: ['Sunshade canopy', 'مظلة الشمس'], plate: ['Ex marking nameplate', 'لوحة علامة Ex'] },
    draw: s => <>
      <Defs />
      <P id="shade"><path d="M290 70 L670 70 L640 110 L320 110Z" fill="#c7cfd6" stroke="#8b949c" strokeWidth="2" /><T x={480} y={60} s={13} c="m">{s('sunshade', 'مظلة')}</T></P>
      <P id="encl"><rect x={330} y={110} width={300} height={360} rx={16} fill="#9fb0a0" stroke="#5b6b5c" strokeWidth="3" />{[[344, 124], [616, 124], [344, 456], [616, 456]].map(([x, y]) => <circle key={x + '' + y} cx={x} cy={y} r={6} fill="#5b6b5c" />)}</P>
      <P id="label"><rect x={380} y={130} width={200} height={40} rx={4} fill="#eef1f3" stroke="#8b949c" /><T x={480} y={148} s={13} w={800} c="k">P-1101A · CRUDE PUMP</T><T x={480} y={164} s={12} c="k">مضخة الخام</T></P>
      <P id="amm"><rect x={420} y={186} width={120} height={86} rx={6} fill="#fff" stroke="#5b646d" strokeWidth="2" /><path d="M436 256 A50 50 0 0 1 524 256" fill="none" stroke="#1d2125" strokeWidth="2" /><line x1={505} y1={214} x2={512} y2={206} stroke="#d23b2f" strokeWidth="4" /><line x1={480} y1={256} x2={455} y2={220} stroke="#1d2125" strokeWidth="2.5" /><T x={480} y={268} s={11} c="k">0–50 A</T></P>
      <P id="start"><Op x={400} y={320} c="#1e8e4a" /><T x={400} y={370} s={12} w={700} c="k">START</T></P>
      <P id="stop"><Op x={480} y={320} c="#d23b2f" /><rect x={466} y={346} width={28} height={10} rx={3} fill="#f2c230" /><T x={480} y={378} s={12} w={700} c="k">STOP</T></P>
      <P id="sel"><circle cx={560} cy={320} r={30} fill="#3a3f44" /><rect x={552} y={296} width={16} height={48} rx={6} fill="#1d2125" transform="rotate(-30 560 320)" /><T x={560} y={370} s={11} w={700} c="k">LOC · REM</T></P>
      <P id="estop"><circle cx={480} cy={420} r={34} fill="#f2c230" /><Op x={480} y={420} c="#d23b2f" r={22} ring="#b02a20" /></P>
      <P id="plate"><rect x={640} y={150} width={180} height={70} rx={6} fill="#eef1f3" stroke="#8b949c" /><T x={730} y={178} s={13} w={800} c="k">Ex db eb IIC T6 Gb</T><T x={730} y={200} s={11} c="k">Ta −20…+55 °C · IP66</T><path d="M640 185 L630 200" className="o2" /></P>
      <P id="gland"><Gland x={410} y={470} /><Gland x={480} y={470} /><Gland x={550} y={470} /></P>
      <P id="earth"><circle cx={640} cy={420} r={9} fill="#c9a227" stroke="#8a6d12" /><path d="M649 420 L700 420 L700 470" stroke="#1e8e4a" strokeWidth="4" fill="none" /><path d="M686 470 L714 470 M690 478 L710 478 M695 486 L705 486" stroke="#1e8e4a" strokeWidth="3" /></P>
    </>,
  },
  {
    id: 'inside', en: 'Inside the station: Ex d modules, Ex e terminals', ar: 'داخل المحطة: وحدات Ex d وأطراف Ex e', vb: VB,
    parts: { blocks: ['Ex d contact blocks behind each operator', 'وحدات تلامس Ex d خلف كل مشغّل'], terms: ['Ex e terminals on DIN rail', 'أطراف Ex e على قضيب DIN'], spare: ['20% spare terminals', '20% أطراف احتياطية'], ebar: ['Internal earth bar', 'قضيب التأريض الداخلي'], wiring: ['Internal wiring, sized and numbered', 'الأسلاك الداخلية بمقاسات وأرقام'], ct: ['CT circuit to the ammeter', 'دائرة محول التيار إلى المقياس'], heat: ['Heat budget against the T-class', 'ميزانية الحرارة مقابل فئة الحرارة'], entry: ['Entries: M20 / M25 threads', 'المداخل: أسنان M20 / M25'] },
    draw: s => <>
      <Defs />
      <rect x={120} y={40} width={720} height={460} rx={18} fill="#9fb0a0" stroke="#5b6b5c" strokeWidth="3" /><rect x={140} y={60} width={680} height={420} rx={10} fill="#eef1ec" />
      <P id="blocks">{[230, 330, 430].map((x, i) => <g key={x}><rect x={x - 40} y={90} width={80} height={110} rx={8} fill="#5b646d" /><rect x={x - 30} y={100} width={60} height={30} rx={4} fill="#8d969d" /><T x={x} y={170} s={14} w={800} c="w">Ex d</T><circle cx={x} cy={115} r={9} fill={['#1e8e4a', '#d23b2f', '#f2c230'][i]} /></g>)}</P>
      <P id="ct"><rect x={540} y={90} width={110} height={110} rx={8} fill="#fff" stroke="#5b646d" /><T x={595} y={150} s={14} w={700} c="k">A</T><path d="M595 200 L595 240" stroke="#d23b2f" strokeWidth="3" /><T x={690} y={150} s={12} a="start" c="m">{s('5 A from CT', '5 أمبير من المحول')}</T></P>
      <P id="wiring"><path d="M230 200 C230 250 260 270 260 300 M330 200 C330 250 300 270 300 300 M430 200 C430 250 340 270 340 300 M595 240 C595 270 380 280 380 300" stroke="#2b7bd8" strokeWidth="3" fill="none" /></P>
      <P id="terms"><rect x={200} y={300} width={460} height={14} fill="#a9b2b9" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={210 + i * 30} y={290} width={22} height={60} rx={3} fill={i < 10 ? '#4f7fbf' : '#8fb2e0'} />)}<T x={380} y={372} s={13} c="m">{s('Ex e terminals, 2.5–6 mm²', 'أطراف Ex e، ‏2.5–6 مم²')}</T></P>
      <P id="spare"><rect x={506} y={282} width={56} height={76} rx={6} fill="none" stroke="#1e8e4a" strokeWidth="3" strokeDasharray="6 4" /><T x={534} y={392} s={12} w={700}>{s('spares', 'احتياطي')}</T></P>
      <P id="ebar"><rect x={600} y={300} width={160} height={20} rx={4} fill="#c9a227" />{[620, 650, 680, 710, 740].map(x => <circle key={x} cx={x} cy={310} r={5} fill="#8a6d12" />)}<T x={680} y={345} s={13} w={700} c="m">{s('PE bar', 'قضيب التأريض')}</T></P>
      <P id="entry">{[260, 400, 540, 680].map(x => <g key={x}><rect x={x - 22} y={470} width={44} height={20} fill="#c9a227" /><T x={x} y={520} s={12} c="m">M25</T></g>)}</P>
      <P id="heat"><rect x={160} y={400} width={300} height={64} rx={10} fill="#fff" stroke="#d23b2f" strokeWidth="2" /><T x={310} y={424} s={13} w={800} c="k">{s('Σ watts ≤ certified limit at Ta', 'مجموع الواط ≤ الحد المعتمد عند Ta')}</T><rect x={178} y={436} width={200} height={14} rx={4} fill="#ffd8a8" /><rect x={178} y={436} width={150} height={14} rx={4} fill="#e8590c" /><T x={420} y={448} s={12} w={700} c="k">75%</T></P>
    </>,
  },
  {
    id: 'dbsld', en: 'An Ex distribution board, as a single-line diagram', ar: 'لوحة توزيع Ex كمخطط أحادي الخط', vb: VB,
    parts: { inc: ['Incomer: isolator or MCCB, lockable', 'المدخل: عازل أو قاطع قابل للقفل'], bus: ['Busbar: rated current and fault level', 'قضبان التوزيع: التيار ومستوى العطل'], light: ['Lighting circuits (MCB, C curve)', 'دوائر الإنارة (قاطع منحنى C)'], socket: ['Socket circuits, 30 mA RCBO', 'دوائر المقابس، RCBO ‏30 مللي أمبير'], ht: ['Heat-tracing circuits, 30–300 mA', 'دوائر التسخين، 30–300 مللي أمبير'], spare: ['Spare ways (20%)', 'منافذ احتياطية (20%)'], encl: ['Ex e enclosure with Ex d breaker modules', 'غلاف Ex e مع وحدات قواطع Ex d'], photo: ['Photocell and contactor', 'خلية ضوئية وكونتاكتور'] },
    draw: s => {
      const way = (x: number, lbl: string, c = '#1d2125') => <g><line x1={x} y1={250} x2={x} y2={290} stroke={c} strokeWidth="3" /><rect x={x - 16} y={290} width={32} height={46} rx={4} fill="#fff" stroke={c} strokeWidth="2.5" /><path d={`M${x - 8} 328 L${x + 8} 300`} stroke={c} strokeWidth="2.5" /><line x1={x} y1={336} x2={x} y2={400} stroke={c} strokeWidth="3" /><T x={x} y={420} s={12} c="m">{lbl}</T></g>
      return <>
        <Defs />
        <P id="encl"><rect x={60} y={120} width={840} height={330} rx={20} fill="none" stroke="#5b6b5c" strokeWidth="3" strokeDasharray="12 8" /><T x={80} y={146} s={14} a="start" c="m">{s('Ex e enclosure · Ex d breaker modules inside', 'غلاف Ex e · وحدات قواطع Ex d داخله')}</T></P>
        <P id="inc"><line x1={150} y1={30} x2={150} y2={170} stroke="#1d2125" strokeWidth="4" /><rect x={128} y={170} width={44} height={56} rx={6} fill="#fff" stroke="#1d2125" strokeWidth="3" /><path d="M140 216 L162 180" stroke="#1d2125" strokeWidth="3" /><line x1={150} y1={226} x2={150} y2={250} stroke="#1d2125" strokeWidth="4" /><T x={190} y={60} s={13} a="start">{s('supply 400/230 V · from LV switchboard', 'التغذية 400/230 ف · من لوحة الجهد المنخفض')}</T><T x={190} y={202} s={13} a="start" w={700}>{s('incomer 63 A', 'المدخل 63 أمبير')}</T></P>
        <P id="bus"><line x1={150} y1={250} x2={860} y2={250} stroke="#e8590c" strokeWidth="9" strokeLinecap="round" /><T x={860} y={236} s={12} a="end" c="acc">{s('busbar 100 A · Icw', 'قضبان 100 أمبير · Icw')}</T></P>
        <P id="light">{way(230, 'L1 16A')}{way(290, 'L2 16A')}</P>
        <P id="photo"><rect x={200} y={170} width={120} height={36} rx={6} fill="#fff" stroke="#5b646d" /><T x={260} y={193} s={12} c="m">{s('photocell + contactor', 'خلية ضوئية + كونتاكتور')}</T></P>
        <P id="socket">{way(390, s('S1 RCBO 30mA', 'م1 ‏30 مللي'), '#2b7bd8')}{way(450, s('S2 RCBO 30mA', 'م2 ‏30 مللي'), '#2b7bd8')}</P>
        <P id="ht">{way(560, 'HT1 30mA', '#d23b2f')}{way(620, 'HT2 30mA', '#d23b2f')}{way(680, 'HT3 30mA', '#d23b2f')}</P>
        <P id="spare">{[780, 840].map(x => <g key={x}><line x1={x} y1={250} x2={x} y2={290} stroke="#9aa3ab" strokeWidth="3" strokeDasharray="5 4" /><rect x={x - 16} y={290} width={32} height={46} rx={4} fill="none" stroke="#9aa3ab" strokeWidth="2.5" strokeDasharray="5 4" /><T x={x} y={420} s={12} c="m">{s('spare', 'احتياطي')}</T></g>)}</P>
        <T x={480} y={490} s={14} c="m">{s('Every way, rating and RCD must match the outgoing schedule and the heat calculation.', 'يجب أن يطابق كل منفذ وتصنيف وجهاز تسرب جدول المخارج وحساب الحرارة.')}</T>
      </>
    },
  },
  {
    id: 'mcc', en: 'LV switchgear and MCC (safe area)', ar: 'لوحات الجهد المنخفض ومركز المحركات (منطقة آمنة)', vb: VB,
    parts: { acb: ['ACB incomers', 'قواطع هوائية للمدخل'], coupler: ['Bus coupler', 'رابط القضبان'], drawers: ['Withdrawable motor starters (DOL, star-delta)', 'بادئات محركات قابلة للسحب'], vfd: ['VFD section', 'قسم مغيرات السرعة'], busbar: ['Main busbar chamber', 'حجرة القضبان الرئيسية'], cable: ['Cable chamber', 'حجرة الكابلات'], arc: ['Arc-flaps for internal arc', 'فتحات تنفيس القوس الداخلي'], form: ['Form 4b separation', 'فصل من الشكل 4b'], relay: ['Motor protection relay, Modbus to DCS', 'مرحل حماية المحرك، Modbus إلى نظام التحكم'] },
    draw: s => {
      const sec = (x: number, w: number) => <rect x={x} y={110} width={w} height={360} rx={4} fill="#d5dbe0" stroke="#7a848c" strokeWidth="2" />
      return <>
        <Defs />
        <P id="arc"><rect x={60} y={86} width={840} height={24} rx={4} fill="#b7c0c7" />{[100, 200, 300, 400, 500, 600, 700, 800].map(x => <rect key={x} x={x} y={90} width={60} height={14} rx={3} fill="#8d969d" />)}</P>
        <P id="busbar"><rect x={60} y={110} width={840} height={30} fill="#e8590c" opacity=".25" /><line x1={60} y1={125} x2={900} y2={125} stroke="#e8590c" strokeWidth="6" /></P>
        <P id="acb">{sec(60, 140)}{sec(320, 140)}<rect x={80} y={170} width={100} height={110} rx={6} fill="#3a3f44" /><rect x={340} y={170} width={100} height={110} rx={6} fill="#3a3f44" /><T x={130} y={230} s={13} w={700} c="w">ACB</T><T x={390} y={230} s={13} w={700} c="w">ACB</T><T x={130} y={320} s={12} c="m">{s('incomer 1', 'مدخل 1')}</T><T x={390} y={320} s={12} c="m">{s('incomer 2', 'مدخل 2')}</T></P>
        <P id="coupler">{sec(200, 120)}<rect x={215} y={170} width={90} height={100} rx={6} fill="#5b646d" /><T x={260} y={225} s={12} w={700} c="w">{s('coupler', 'رابط')}</T></P>
        <P id="drawers">{sec(460, 200)}{[150, 205, 260, 315, 370].map((y, i) => <g key={y}><rect x={470} y={y} width={180} height={48} rx={4} fill="#eef1f3" stroke="#7a848c" /><circle cx={490} cy={y + 24} r={6} fill={i % 2 ? '#d23b2f' : '#1e8e4a'} /><rect x={505} y={y + 12} width={40} height={24} rx={3} fill="#1d2125" /><T x={600} y={y + 29} s={11} c="k">{['DOL 11 kW', 'DOL 30 kW', 'S/D 55 kW', 'DOL 7.5 kW', 'spare'][i]}</T></g>)}</P>
        <P id="relay"><rect x={505} y={162} width={40} height={24} rx={3} fill="#2b7bd8" /></P>
        <P id="vfd">{sec(660, 140)}<rect x={680} y={160} width={100} height={170} rx={6} fill="#3a3f44" /><rect x={695} y={180} width={70} height={36} rx={3} fill="#1e8e4a" /><T x={730} y={300} s={13} w={700} c="w">VFD</T></P>
        <P id="cable">{sec(800, 100)}<rect x={815} y={150} width={70} height={300} rx={4} fill="#c7cfd6" />{[830, 850, 870].map(x => <line key={x} x1={x} y1={470} x2={x} y2={180} stroke="#2f3439" strokeWidth="5" />)}</P>
        <P id="form"><rect x={60} y={480} width={300} height={40} rx={10} className="c" /><T x={210} y={506} s={14} w={700}>{s('Form 4b · IAC 65 kA 0.3 s', 'الشكل 4b · قوس داخلي 65 ك.أ 0.3 ث')}</T></P>
        <T x={640} y={506} s={14} c="m">{s('IEC 61439-1/-2 · installed in the safe-area substation', 'IEC 61439-1/-2 · تُركّب في محطة المنطقة الآمنة')}</T>
      </>
    },
  },
  {
    id: 'heat', en: 'The heat check that protects the T-class', ar: 'فحص الحرارة الذي يحمي فئة الحرارة', vb: VB,
    parts: { comps: ['Each component\'s dissipation', 'تبديد كل مكوّن'], total: ['Total watts', 'مجموع الواط'], limit: ['Certified maximum at Ta', 'الحد المعتمد عند Ta'], margin: ['Margin', 'الهامش'], sun: ['Solar gain', 'الكسب الشمسي'], add: ['A late change: one more lamp', 'تعديل متأخر: مصباح إضافي'] },
    draw: s => {
      const rows = [[s('contact blocks ×6', 'وحدات تلامس ×6'), 3], [s('ammeter', 'مقياس تيار'), 1.5], [s('terminals and wiring', 'أطراف وأسلاك'), 4], [s('LED indicator ×2', 'مؤشر LED ×2'), 2]] as const
      let y = 120
      return <>
        <Defs />
        <T x={250} y={70} s={18} w={700}>{s('Dissipation inside the enclosure', 'الحرارة المتبددة داخل الغلاف')}</T>
        <P id="comps">{rows.map(([l, w]) => { const yy = y; y += 56; return <g key={l}><T x={210} y={yy + 24} s={15} a="end">{l}</T><rect x={230} y={yy} width={w * 34} height={34} rx={6} fill="#ffa94d" /><T x={240 + w * 34} y={yy + 24} s={14} w={700} a="start">{`${w} W`}</T></g> })}</P>
        <P id="total"><line x1={60} y1={350} x2={600} y2={350} className="o2" /><T x={210} y={390} s={17} w={800} a="end">{s('total', 'المجموع')}</T><rect x={230} y={366} width={10.5 * 34} height={38} rx={6} fill="#e8590c" /><T x={245 + 10.5 * 34} y={392} s={16} w={800} a="start">10.5 W</T></P>
        <P id="limit"><line x1={230 + 14 * 34} y1={100} x2={230 + 14 * 34} y2={430} stroke="#d23b2f" strokeWidth="4" strokeDasharray="10 6" /><T x={230 + 14 * 34} y={92} s={14} w={800} c="acc">{s('certified max 14 W @ 55 °C (example)', 'الحد المعتمد 14 واط عند 55 °م (مثال)')}</T></P>
        <P id="margin"><Ar d={`M${230 + 10.5 * 34} 420 L${230 + 14 * 34} 420`} c="g" /><T x={230 + 12.2 * 34} y={448} s={13} w={700} c="m">{s('3.5 W margin', 'هامش 3.5 واط')}</T></P>
        <P id="add"><rect x={720} y={140} width={210} height={120} rx={12} className="c" /><T x={825} y={172} s={15} w={800}>{s('+ 1 lamp, 4 W', '+ مصباح، 4 واط')}</T><T x={825} y={200} s={13} c="m">{s('total 14.5 W > 14 W', 'المجموع 14.5 > 14 واط')}</T><T x={825} y={228} s={14} w={800} c="acc">{s('T-class no longer valid', 'فئة الحرارة لم تعد صالحة')}</T></P>
        <P id="sun"><circle cx={830} cy={360} r={34} fill="#f2c230" />{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <line key={a} x1={830 + Math.cos(a * Math.PI / 180) * 44} y1={360 + Math.sin(a * Math.PI / 180) * 44} x2={830 + Math.cos(a * Math.PI / 180) * 58} y2={360 + Math.sin(a * Math.PI / 180) * 58} stroke="#f2c230" strokeWidth="4" />)}<T x={830} y={440} s={13} c="m">{s('sun adds heat: use a sunshade', 'الشمس تضيف حرارة: استخدم مظلة')}</T></P>
      </>
    },
  },
]

export const ETO: Topic = {
  id: 'eto', en: 'ETO products', ar: 'منتجات التصميم حسب الطلب', scenes: ['station', 'inside', 'dbsld', 'mcc', 'heat'],
  suggest: {
    en: ['What should I check on an LCS datasheet?', 'Why does adding a lamp change the T-class?', 'How do I choose between Ex d and Ex de for a DB?'],
    ar: ['ماذا أتحقق في صحيفة بيانات المحطة المحلية؟', 'لماذا تغيّر إضافة مصباح فئة الحرارة؟', 'كيف أختار بين Ex d وEx de للوحة توزيع؟'],
  },
  slides: [
    { s: 'station', f: [], en: 'Engineered-to-order products are built for one project\'s datasheet. The classic example is the motor local control station. It looks simple, but every detail on it comes from a line in the datasheet, and every detail must also be covered by its certificate.',
      ar: 'منتجات التصميم حسب الطلب تُبنى لصحيفة بيانات مشروع واحد. والمثال الكلاسيكي محطة التحكم المحلية بالمحرك. تبدو بسيطة، لكن كل تفصيلة فيها تأتي من سطر في صحيفة البيانات، ويجب أن تغطيها الشهادة أيضاً.' },
    { s: 'station', f: ['encl', 'plate'], n: { plate: ['Matches zone, group, T-class?', 'هل تطابق المنطقة والمجموعة والفئة؟'] }, en: 'The enclosure is increased safety, Ex e, in GRP for most onshore sites or 316L stainless offshore. The nameplate carries the marking. The first check on any RFQ is that this marking covers the zone, gas group and temperature class of the tag.',
      ar: 'الغلاف أمان معزز Ex e، من GRP لمعظم المواقع البرية أو فولاذ 316L في البحر. وتحمل لوحة الاسم العلامة. وأول فحص في أي طلب عرض سعر أن تغطي هذه العلامة منطقة الرقم ومجموعة الغاز وفئة الحرارة.' },
    { s: 'station', f: ['start', 'stop', 'sel'], en: 'The operators follow the control philosophy: Start, a Stop that can be padlocked for isolation, and often a Local / Remote or Hand-Off-Auto selector. Colours, legends and contact arrangements, how many normally open and normally closed, all come from the datasheet.',
      ar: 'تتبع المشغلات فلسفة التحكم: تشغيل، وإيقاف يمكن قفله للعزل، وغالباً مفتاح محلي / عن بعد أو يدوي-إيقاف-آلي. الألوان والعبارات وترتيب نقاط التلامس، كم منها مفتوح وكم مغلق، كلها من صحيفة البيانات.' },
    { s: 'station', f: ['amm', 'estop'], n: { amm: ['CT ratio, scale, red line', 'نسبة المحول والمقياس والخط الأحمر'] }, en: 'An ammeter shows motor current through a CT, for example 0–50 A with a 5 A secondary and a red line at full-load current. An emergency stop is a latching red mushroom on a yellow background, to ISO 13850.',
      ar: 'يعرض مقياس التيار تيار المحرك عبر محول تيار، مثلاً 0–50 أمبير بثانوي 5 أمبير وخط أحمر عند تيار الحمل الكامل. وإيقاف الطوارئ زر فطري أحمر ماسك على خلفية صفراء وفق ISO 13850.' },
    { s: 'station', f: ['gland', 'earth', 'label', 'shade'], en: 'Cable entries must match the cable schedule in number, thread and gland size for the real cable diameter. Add the external earth stud, a bilingual tag plate and, for direct Gulf sun, a sunshade, because solar gain pushes the inside temperature up.',
      ar: 'يجب أن تطابق مداخل الكابلات جدول الكابلات عدداً وسناً ومقاس جلبة لقطر الكابل الحقيقي. أضف مسمار التأريض الخارجي، ولوحة وسم بلغتين، ومظلة لشمس الخليج المباشرة لأن الكسب الشمسي يرفع حرارة الداخل.' },
    { s: 'inside', f: ['blocks', 'terms'], en: 'Open the station: behind each operator is a small flameproof Ex d contact block, where the sparking happens. Everything else is Ex e: terminals on a DIN rail with set clearances. That combination is what the marking "db eb" describes.',
      ar: 'افتح المحطة: خلف كل مشغّل وحدة تلامس صغيرة مقاومة للهب Ex d، حيث يحدث الشرر. وكل ما عداها Ex e: أطراف على قضيب DIN بمسافات محددة. وهذا المزيج هو ما تصفه العلامة "db eb".' },
    { s: 'inside', f: ['spare', 'ebar', 'entry'], en: 'Specifications usually ask for 20% spare terminals, an internal earth bar for cable armour and screens, and entries in M20 or M25 threads. The certificate limits how many terminals and what current the box may carry, so spares must fit within it.',
      ar: 'تطلب المواصفات عادة 20% أطرافاً احتياطية، وقضيب تأريض داخلياً لدروع الكابلات وحواجبها، ومداخل بأسنان M20 أو M25. وتحدد الشهادة عدد الأطراف والتيار المسموح، لذا يجب أن تتسع للاحتياطي.' },
    { s: 'heat', f: ['comps', 'total', 'limit', 'margin'], en: 'The most important calculation in an Ex box is heat. Add the dissipation of every component and compare it with the maximum the certificate allows at the rated ambient. If it fits, the T-class on the nameplate is true.',
      ar: 'أهم حساب في صندوق Ex هو الحرارة. اجمع تبديد كل مكوّن وقارنه بالحد الأقصى الذي تسمح به الشهادة عند الحرارة المحيطة المقننة. إن اتسع، فالفئة على لوحة الاسم صحيحة.' },
    { s: 'heat', f: ['add', 'sun'], en: 'Now a late change: the client adds a lamp. Four more watts take the total over the limit, and the T-class is no longer valid. Every change after approval needs the heat calculation redone, and direct sun needs a sunshade.',
      ar: 'والآن تعديل متأخر: العميل يضيف مصباحاً. أربعة واط إضافية تتجاوز الحد، فلم تعد الفئة صالحة. كل تعديل بعد الاعتماد يحتاج إعادة حساب الحرارة، والشمس المباشرة تحتاج مظلة.' },
    { s: 'dbsld', f: ['inc', 'bus'], en: 'An Ex distribution board, drawn as a single-line diagram. Power arrives from the LV switchboard to a lockable incomer, then a busbar rated for the current and the fault level from the short-circuit study.',
      ar: 'لوحة توزيع Ex مرسومة كمخطط أحادي الخط. تصل الكهرباء من لوحة الجهد المنخفض إلى مدخل قابل للقفل، ثم قضبان مقننة للتيار ولمستوى العطل من دراسة القصر.' },
    { s: 'dbsld', f: ['light', 'photo', 'socket'], en: 'Outgoing ways feed the loads: lighting circuits, often switched by a photocell and contactor, and socket circuits protected by 30 mA RCBOs for personnel safety.',
      ar: 'تغذي المنافذ الخارجة الأحمال: دوائر الإنارة، غالباً عبر خلية ضوئية وكونتاكتور، ودوائر المقابس المحمية بقواطع تسرب 30 مللي أمبير لسلامة الأفراد.' },
    { s: 'dbsld', f: ['ht', 'spare', 'encl'], en: 'Heat-tracing circuits need earth-leakage protection sized for long cable runs, typically 30 to 300 mA. Specs ask for about 20% spare ways. Physically, a modern Ex de board is an Ex e enclosure with Ex d breaker modules, lighter than an all-Ex d cast box.',
      ar: 'تحتاج دوائر التسخين حماية تسرب أرضي تناسب الكابلات الطويلة، عادة 30 إلى 300 مللي أمبير. وتطلب المواصفات نحو 20% منافذ احتياطية. وفعلياً لوحة Ex de الحديثة غلاف Ex e بوحدات قواطع Ex d، أخف من صندوق Ex d مصبوب بالكامل.' },
    { s: 'mcc', f: ['acb', 'coupler'], en: 'Upstream of all of this is the LV switchgear in the safe-area substation. Two ACB incomers from two transformers with a bus coupler between them keep the plant running if one supply is lost.',
      ar: 'قبل كل ذلك لوحات الجهد المنخفض في محطة المنطقة الآمنة. مدخلان بقواطع هوائية من محولين مع رابط قضبان بينهما يبقيان المنشأة تعمل إذا فُقدت إحدى التغذيتين.' },
    { s: 'mcc', f: ['drawers', 'relay', 'vfd'], en: 'The MCC feeds each motor from a withdrawable starter: direct-on-line, star-delta or soft starter, with a motor protection relay talking Modbus to the DCS. Large or variable-speed motors get VFDs. Each motor also has its LCS out in the field.',
      ar: 'يغذي مركز المحركات كل محرك من بادئ قابل للسحب: مباشر أو نجمة-دلتا أو بادئ ناعم، مع مرحل حماية يتواصل بـ Modbus مع نظام التحكم. والمحركات الكبيرة أو متغيرة السرعة تأخذ مغيرات سرعة. ولكل محرك محطته المحلية في الميدان.' },
    { s: 'mcc', f: ['form', 'arc', 'busbar', 'cable'], en: 'Specifications set the form of separation, usually 4b, and an internal arc classification such as 65 kA for 0.3 s, with arc-flaps on the roof. Design is verified to IEC 61439-1 and -2. Remember to derate busbars for a hot room if the HVAC fails.',
      ar: 'تحدد المواصفات شكل الفصل، عادة 4b، وتصنيف القوس الداخلي مثل 65 كيلو أمبير لمدة 0.3 ثانية، مع فتحات تنفيس على السقف. ويُتحقق من التصميم وفق IEC 61439-1 و-2. وتذكر تخفيض تقنين القضبان لغرفة حارة إذا تعطل التكييف.' },
  ],
}
