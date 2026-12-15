import type { SceneDef, Topic } from './types'
import { Ar, Defs, P, T } from './kit'

const VB: [number, number, number, number] = [0, 0, 960, 540]
const Cab = ({ x, y, r, c = '#2f3439' }: { x: number; y: number; r: number; c?: string }) => <circle cx={x} cy={y} r={r} fill={c} stroke="#111" strokeWidth="1" />

export const TRAY_SCENES: SceneDef[] = [
  {
    id: 'traytypes', en: 'Tray types in cross-section', ar: 'أنواع المجاري في المقطع', vb: VB,
    parts: { ladder: ['Ladder: power cables, long spans', 'سلّمي: كابلات القدرة والبحور الطويلة'], perf: ['Perforated / ventilated trough', 'مثقب / مهوّى'], solid: ['Solid bottom: EMC, spills', 'قاع مصمت: توافق كهرومغناطيسي وتسربات'], mesh: ['Wire mesh: light duty', 'شبكي: خدمة خفيفة'], grp: ['GRP (fibreglass): corrosive and offshore', 'ألياف زجاجية: بيئات أكّالة وبحرية'] },
    draw: s => {
      const items = [['ladder', 30, s('Ladder', 'سلّمي'), s('rungs every 9–12 in', 'درجات كل 9–12 بوصة')], ['perf', 215, s('Perforated', 'مثقب'), s('control, instrument', 'تحكم وأجهزة')], ['solid', 400, s('Solid bottom', 'قاع مصمت'), s('EMC, protection', 'حماية وتوافق')], ['mesh', 585, s('Wire mesh', 'شبكي'), s('buildings, light', 'مبانٍ، خفيف')], ['grp', 770, s('GRP', 'ألياف زجاجية'), s('salt, chemicals', 'ملح وكيماويات')]] as const
      return <>
        <T x={480} y={50} s={20} w={700}>{s('Same job, different bottoms', 'الوظيفة نفسها، قيعان مختلفة')}</T>
        {items.map(([id, x, t, sub], i) => <P key={id} id={id}>
          <rect x={x} y={90} width={160} height={380} rx={14} className="c" />
          <T x={x + 80} y={124} s={18} w={800}>{t}</T>
          {/* plan view strip */}
          <g transform={`translate(${x + 20} 150)`}>
            <rect x={0} y={0} width={120} height={150} fill={i === 4 ? '#e9e2b8' : '#dfe4e8'} stroke={i === 4 ? '#b5a656' : '#8b949c'} strokeWidth="2" />
            <rect x={0} y={0} width={10} height={150} fill={i === 4 ? '#c9b85c' : '#a9b2b9'} /><rect x={110} y={0} width={10} height={150} fill={i === 4 ? '#c9b85c' : '#a9b2b9'} />
            {i === 0 && [15, 50, 85, 120].map(y => <rect key={y} x={10} y={y} width={100} height={10} fill="#a9b2b9" />)}
            {i === 0 && <rect x={10} y={0} width={100} height={150} fill="#fbfaf7" opacity=".0" />}
            {i === 1 && Array.from({ length: 24 }, (_, k) => <rect key={k} x={22 + (k % 4) * 22} y={12 + Math.floor(k / 4) * 22} width={10} height={14} rx={3} fill="#9aa3ab" />)}
            {i === 3 && Array.from({ length: 6 }, (_, k) => <line key={'a' + k} x1={10 + k * 20} y1={0} x2={10 + k * 20} y2={150} stroke="#8b949c" strokeWidth="2" />)}
            {i === 3 && Array.from({ length: 8 }, (_, k) => <line key={'b' + k} x1={0} y1={k * 20} x2={120} y2={k * 20} stroke="#8b949c" strokeWidth="2" />)}
            {i === 4 && [15, 50, 85, 120].map(y => <rect key={y} x={10} y={y} width={100} height={10} fill="#c9b85c" />)}
          </g>
          {/* section */}
          <g transform={`translate(${x + 20} 330)`}>
            <path d={i === 3 ? 'M0 0 L0 60 L120 60 L120 0' : 'M0 0 L0 60 L120 60 L120 0'} fill="none" stroke={i === 4 ? '#b5a656' : '#7a848c'} strokeWidth={i === 3 ? 3 : 6} strokeDasharray={i === 3 ? '4 4' : undefined} />
            {[20, 42, 64, 86].map(cx => <Cab key={cx} x={cx + 6} y={46} r={10} />)}
          </g>
          <T x={x + 80} y={430} s={13} c="m">{sub}</T>
        </P>)}
      </>
    },
  },
  {
    id: 'span', en: 'Span, supports and splices', ar: 'البحر والدعامات والوصلات', vb: VB,
    parts: { supports: ['Supports (trapeze or bracket)', 'الدعامات (أرجوحة أو كتيفة)'], span: ['Support span', 'بحر الدعم'], load: ['Uniform cable load', 'حمل الكابلات المنتظم'], deflect: ['Deflection', 'الانحناء'], splice: ['Splice at about a quarter span', 'الوصلة عند ربع البحر تقريباً'], rating: ['Load rating at this span', 'تقنين الحمل عند هذا البحر'] },
    draw: s => <>
      <Defs />
      <P id="supports">{[120, 480, 840].map(x => <g key={x}><rect x={x - 6} y={60} width={12} height={250} fill="#8b949c" /><rect x={x - 60} y={300} width={120} height={14} fill="#8b949c" /></g>)}</P>
      <P id="deflect"><path d="M120 300 Q300 345 480 300 Q660 345 840 300" fill="none" stroke="#d23b2f" strokeWidth="3" strokeDasharray="8 6" /><T x={300} y={350} s={13} c="r">{s('deflection (exaggerated)', 'الانحناء (مبالغ فيه)')}</T></P>
      <rect x={60} y={284} width={840} height={16} rx={3} fill="#a9b2b9" />
      <P id="load">{Array.from({ length: 15 }, (_, i) => <Ar key={i} d={`M${140 + i * 50} 190 L${140 + i * 50} 278`} w={2} />)}<rect x={120} y={170} width={720} height={20} rx={4} fill="#2f3439" /><T x={480} y={160} s={14} w={700}>{s('cable weight, kg/m (+ ice, wind, concentrated loads)', 'وزن الكابلات كغ/م (+ جليد، رياح، أحمال مركزة)')}</T></P>
      <P id="span"><Ar d="M130 400 L470 400" /><Ar d="M470 400 L130 400" /><T x={300} y={390} s={15} w={800}>{s('span L, e.g. 6 m (20 ft)', 'البحر L، مثلاً 6 م (20 قدم)')}</T></P>
      <P id="splice"><rect x={555} y={278} width={50} height={28} rx={3} fill="#e8590c" /><Ar d="M480 440 L578 440" c="a" /><T x={578} y={470} s={14} w={700} c="acc">{s('splice ≈ L/4 from support', 'الوصلة ≈ L/4 من الدعامة')}</T></P>
      <P id="rating"><rect x={600} y={40} width={330} height={96} rx={12} className="c" /><T x={765} y={70} s={15} w={800}>{s('NEMA VE 1 / IEC 61537 class', 'فئة NEMA VE 1 / IEC 61537')}</T><T x={765} y={96} s={13} c="m">{s('safe working load at the chosen span', 'حمل العمل الآمن عند البحر المختار')}</T><T x={765} y={118} s={13} c="m">{s('check with the calculator below', 'تحقق بالحاسبة أدناه')}</T></P>
    </>,
  },
  {
    id: 'fill', en: 'Cable fill and segregation', ar: 'امتلاء الكابلات والفصل', vb: VB,
    parts: { power: ['Power cables, single layer', 'كابلات القدرة، طبقة واحدة'], control: ['Control cables', 'كابلات التحكم'], divider: ['Divider barrier', 'حاجز فاصل'], is: ['Intrinsically safe (blue) cables, segregated', 'كابلات الأمان الذاتي (زرقاء) منفصلة'], spare: ['Spare capacity', 'سعة احتياطية'], cover: ['Cover on the top tier', 'غطاء على الطبقة العليا'], fillpct: ['Fill about 40–50%', 'امتلاء نحو 40–50%'] },
    draw: s => <>
      <Defs />
      <P id="cover"><path d="M70 120 L480 80 L890 120" fill="none" stroke="#7a848c" strokeWidth="8" /><T x={480} y={70} s={14} c="m">{s('peaked cover: sun, sand, dropped objects', 'غطاء مسنّم: شمس ورمل وأجسام ساقطة')}</T></P>
      <path d="M80 140 L80 420 L880 420 L880 140" fill="none" stroke="#7a848c" strokeWidth="10" />
      <P id="power">{[140, 210, 280].map(x => <g key={x}><Cab x={x} y={390} r={26} /><Cab x={x + 24} y={350} r={0} /></g>)}<T x={210} y={320} s={14} w={700}>{s('power: one layer, spaced', 'قدرة: طبقة واحدة بتباعد')}</T></P>
      <P id="control">{Array.from({ length: 12 }, (_, i) => <Cab key={i} x={380 + (i % 6) * 24} y={404 - Math.floor(i / 6) * 22} r={10} c="#5b646d" />)}<T x={440} y={340} s={14} w={700}>{s('control', 'تحكم')}</T></P>
      <P id="divider"><rect x={556} y={200} width={8} height={220} fill="#e8590c" /></P>
      <P id="is">{Array.from({ length: 8 }, (_, i) => <Cab key={i} x={600 + (i % 4) * 22} y={406 - Math.floor(i / 4) * 20} r={9} c="#4dabf7" />)}<T x={635} y={350} s={14} w={700} c="b">{s('IS', 'أمان ذاتي')}</T></P>
      <P id="spare"><rect x={720} y={300} width={140} height={110} rx={10} fill="none" stroke="#1e8e4a" strokeWidth="3" strokeDasharray="8 6" /><T x={790} y={360} s={14} w={700}>{s('spare 20%+', 'احتياطي 20%+')}</T></P>
      <P id="fillpct"><rect x={80} y={460} width={800} height={24} rx={6} className="st" /><rect x={80} y={460} width={360} height={24} rx={6} fill="#ffa94d" /><T x={260} y={478} s={13} w={800} c="k">{s('≈ 45% fill', 'امتلاء ≈ 45%')}</T><T x={660} y={478} s={13} c="m">{s('room for future cables', 'مساحة لكابلات مستقبلية')}</T></P>
    </>,
  },
  {
    id: 'bend', en: 'Fittings: a 90° horizontal bend', ar: 'الملحقات: انحناء أفقي 90°', vb: VB,
    parts: { radius: ['Fitting radius (12, 24, 36 in)', 'نصف قطر الملحق (12، 24، 36 بوصة)'], cable: ['Largest cable: min. bending radius', 'أكبر كابل: أدنى نصف قطر انحناء'], sup1: ['Support within 2 ft of the fitting end', 'دعامة خلال قدمين من طرف الملحق'], sup45: ['Support at the 45° point', 'دعامة عند نقطة 45°'], splice: ['Splice plates (1 pair included)', 'ألواح الوصل (زوج مرفق)'], pn: ['Part number pattern', 'نمط رقم القطعة'] },
    draw: s => <>
      <Defs />
      <P id="radius"><path d="M140 480 L140 260 A220 220 0 0 1 360 40 L620 40" fill="none" stroke="#a9b2b9" strokeWidth="70" /><path d="M140 260 A220 220 0 0 1 360 40" fill="none" stroke="#8b949c" strokeWidth="4" strokeDasharray="10 7" /><Ar d="M360 260 L205 105" c="a" /><circle cx={360} cy={260} r={6} fill="#e8590c" /><T x={330} y={200} s={16} w={800} c="acc">R</T></P>
      <P id="cable"><path d="M140 480 L140 260 A220 220 0 0 1 360 40 L620 40" fill="none" stroke="#2f3439" strokeWidth="6" /><rect x={500} y={150} width={330} height={70} rx={12} className="c" /><T x={665} y={180} s={14} w={800}>{s('R ≥ 12 × cable OD', 'R ≥ 12 × قطر الكابل')}</T><T x={665} y={204} s={13} c="m">{s('60 mm cable → 720 mm → 36 in fitting', 'كابل 60 مم ← 720 مم ← ملحق 36 بوصة')}</T></P>
      <P id="sup1"><rect x={90} y={420} width={100} height={12} fill="#e8590c" /><rect x={560} y={-10} width={12} height={100} fill="#e8590c" /><T x={210} y={440} s={13} a="start" c="acc">{s('≤ 2 ft (0.6 m)', '≤ قدمين (0.6 م)')}</T></P>
      <P id="sup45"><rect x={200} y={80} width={12} height={110} fill="#e8590c" transform="rotate(-45 206 135)" /><T x={260} y={140} s={13} a="start" c="acc">45°</T></P>
      <P id="splice"><rect x={125} y={470} width={30} height={22} fill="#5b646d" /><rect x={605} y={25} width={22} height={30} fill="#5b646d" /></P>
      <P id="pn"><rect x={560} y={330} width={370} height={120} rx={12} fill="#1d2125" /><T x={745} y={370} s={22} w={800} c="w">4G-24-90HB36</T><T x={745} y={400} s={13} c="w">{s('rail 4 in · galv. · 24 in wide · 90° bend · R 36', 'جانب 4 · مجلفن · عرض 24 · انحناء 90° · R 36')}</T><T x={745} y={426} s={12} c="w">NEMA VE 2 · B-Line</T></P>
    </>,
  },
  {
    id: 'expand', en: 'Expansion and bonding on long runs', ar: 'التمدد والربط الكهربائي في المسارات الطويلة', vb: VB,
    parts: { run: ['Long straight run in the sun', 'مسار مستقيم طويل في الشمس'], exp: ['Expansion splice with a gap', 'وصلة تمدد بفجوة'], jumper: ['Bonding jumper across each expansion splice', 'وصلة ربط عبر كل وصلة تمدد'], earth: ['Connection to the earth grid', 'التوصيل بشبكة التأريض'], guide: ['Expansion guides, not fixed clamps, at supports', 'موجّهات تمدد بدل المشابك الثابتة'], grp: ['GRP: run a separate earth conductor', 'الألياف الزجاجية: مدّ موصل تأريض منفصل'] },
    draw: s => <>
      <Defs />
      <P id="run"><rect x={30} y={200} width={900} height={22} rx={3} fill="#a9b2b9" /><circle cx={880} cy={80} r={30} fill="#f2c230" /><T x={480} y={180} s={14} c="m">{s('ΔT in Gulf sun: metal 5 °C to 85 °C', 'فرق الحرارة في شمس الخليج: المعدن من 5 إلى 85 °م')}</T></P>
      <P id="exp">{[330, 660].map(x => <g key={x}><rect x={x - 6} y={196} width={12} height={30} fill="#fbfaf7" /><rect x={x - 30} y={194} width={60} height={34} rx={3} fill="none" stroke="#e8590c" strokeWidth="3" /><Ar d={`M${x - 20} 260 L${x - 50} 260`} c="a" /><Ar d={`M${x + 20} 260 L${x + 50} 260`} c="a" /></g>)}<T x={495} y={300} s={14} w={700} c="acc">{s('expansion splices: spacing from the ΔT table', 'وصلات التمدد: التباعد من جدول فرق الحرارة')}</T></P>
      <P id="jumper">{[330, 660].map(x => <path key={x} d={`M${x - 40} 196 Q${x} 140 ${x + 40} 196`} fill="none" stroke="#1e8e4a" strokeWidth="4" />)}<T x={495} y={130} s={13} w={700} c="m">{s('bonding jumper (e.g. B-Line 99-N1)', 'وصلة ربط (مثل B-Line 99-N1)')}</T></P>
      <P id="guide">{[160, 500, 820].map(x => <g key={x}><rect x={x - 5} y={222} width={10} height={120} fill="#8b949c" /><rect x={x - 18} y={222} width={36} height={8} fill="#2b7bd8" /></g>)}</P>
      <P id="earth"><path d="M80 222 L80 400 L200 400" stroke="#1e8e4a" strokeWidth="4" fill="none" /><path d="M200 390 L200 410 M210 394 L210 406 M220 398 L220 402" stroke="#1e8e4a" strokeWidth="3" /><T x={150} y={430} s={13} c="m">{s('earth grid', 'شبكة التأريض')}</T></P>
      <P id="grp"><rect x={560} y={380} width={370} height={110} rx={12} className="c" /><T x={745} y={412} s={15} w={800}>{s('GRP tray does not conduct', 'مجاري الألياف لا توصل الكهرباء')}</T><T x={745} y={438} s={13} c="m">{s('run a dedicated earth conductor,', 'مدّ موصل تأريض مخصص،')}</T><T x={745} y={460} s={13} c="m">{s('bond every metal part to it', 'واربط كل جزء معدني به')}</T></P>
    </>,
  },
  {
    id: 'material', en: 'Choosing the material for the environment', ar: 'اختيار المادة حسب البيئة', vb: VB,
    parts: { hdg: ['Hot-dip galvanised steel', 'فولاذ مجلفن بالغمس الساخن'], ss: ['316L stainless steel', 'فولاذ مقاوم للصدأ 316L'], al: ['Aluminium 6063-T6', 'ألومنيوم 6063-T6'], grp: ['GRP / fibreglass', 'ألياف زجاجية GRP'], derate: ['GRP derating in heat', 'تخفيض تقنين الألياف في الحرارة'], mix: ['Never mix metals', 'لا تخلط المعادن'] },
    draw: s => {
      const rows = [['hdg', s('HDG steel', 'فولاذ مجلفن'), ['✓', '✓', '✗', '✗'], '#a9b2b9'], ['al', s('Aluminium', 'ألومنيوم'), ['✓', '✓', '✓', '~'], '#cfd6dc'], ['ss', '316L', ['✓', '✓', '✓', '✓'], '#dfe4e8'], ['grp', 'GRP', ['✓', '✓', '✓', '✓'], '#e9e2b8']] as const
      const cols = [s('indoor C2', 'داخلي C2'), s('inland C3', 'داخلي بري C3'), s('coastal C5', 'ساحلي C5'), s('offshore', 'بحري')]
      return <>
        {cols.map((c, j) => <T key={c} x={400 + j * 140} y={80} s={14} w={700}>{c}</T>)}
        {rows.map(([id, name, marks, col], i) => <P key={id} id={id}><rect x={60} y={100 + i * 70} width={840} height={58} rx={10} fill={col} /><T x={80} y={136 + i * 70} s={17} w={800} a="start" c="k">{name}</T>
          {marks.map((m, j) => <T key={j} x={400 + j * 140} y={138 + i * 70} s={22} w={800} c={m === '✓' ? 'k' : 'acc'}>{m}</T>)}</P>)}
        <P id="derate"><rect x={60} y={400} width={400} height={100} rx={12} className="c" /><T x={260} y={430} s={15} w={800}>{s('GRP strength falls with heat', 'تنخفض قوة الألياف مع الحرارة')}</T><T x={260} y={458} s={13} c="m">{s('38 °C: 90% · 52 °C: 78% · 66 °C: 68%', '38 °م: 90% · 52 °م: 78% · 66 °م: 68%')}</T><T x={260} y={482} s={12} c="m">{s('NEMA factors in the Eaton catalog', 'معاملات NEMA في كتالوج Eaton')}</T></P>
        <P id="mix"><rect x={500} y={400} width={400} height={100} rx={12} className="c" /><T x={700} y={432} s={15} w={800}>{s('Galvanised + stainless = corrosion', 'مجلفن + مقاوم للصدأ = تآكل')}</T><T x={700} y={460} s={13} c="m">{s('keep fixings, splices and supports', 'اجعل المثبتات والوصلات والدعامات')}</T><T x={700} y={482} s={13} c="m">{s('in the same material', 'من المادة نفسها')}</T></P>
      </>
    },
  },
]

export const TRAYT: Topic = {
  id: 'tray', en: 'Cable tray design', ar: 'تصميم حوامل الكابلات', scenes: ['traytypes', 'span', 'fill', 'bend', 'expand', 'material'],
  suggest: {
    en: ['Which B-Line series carries 75 kg/m at a 6 m span?', 'How do I pick the bend radius for a 60 mm cable?', 'Where do I need bonding jumpers?'],
    ar: ['أي سلسلة B-Line تحمل 75 كغ/م على بحر 6 م؟', 'كيف أختار نصف قطر الانحناء لكابل 60 مم؟', 'أين أحتاج وصلات الربط؟'],
  },
  slides: [
    { s: 'traytypes', f: [], en: 'Cable tray is a support system, not an enclosure: it carries cables along pipe racks and through plants. Its type depends on the cables and the place. Unlike LCSs and DBs it is not Ex-certified, but IEC 60079-14 governs how cables are protected and bonded in hazardous areas.',
      ar: 'حامل الكابلات نظام دعم وليس غلافاً: يحمل الكابلات على حوامل الأنابيب وعبر المنشآت. يعتمد نوعه على الكابلات والمكان. وعلى خلاف المحطات واللوحات فهو غير معتمد Ex، لكن IEC 60079-14 يحكم حماية الكابلات وربطها في المناطق الخطرة.' },
    { s: 'traytypes', f: ['ladder', 'perf'], en: 'Ladder tray, two side rails joined by rungs, is the workhorse for heavy power cables and long spans: air flows around the cables and they can leave the tray anywhere. Perforated trough gives continuous support to smaller control and instrument cables.',
      ar: 'المجرى السلّمي، جانبان تربطهما درجات، هو الأساس لكابلات القدرة الثقيلة والبحور الطويلة: يمر الهواء حول الكابلات ويمكنها الخروج من أي مكان. والمجرى المثقب يعطي دعماً متصلاً لكابلات التحكم والأجهزة الأصغر.' },
    { s: 'traytypes', f: ['solid', 'mesh', 'grp'], en: 'Solid-bottom trough shields sensitive circuits and protects from spills. Wire mesh suits buildings and light loads. GRP fibreglass resists salt and chemicals and is chosen for offshore and coastal plants.',
      ar: 'المجرى ذو القاع المصمت يحجب الدوائر الحساسة ويحمي من التسربات. والشبكي يناسب المباني والأحمال الخفيفة. وألياف GRP تقاوم الملح والكيماويات وتُختار للمنشآت البحرية والساحلية.' },
    { s: 'span', f: ['load', 'supports', 'span'], en: 'Sizing starts with load. Add the weight of the cables per metre, plus ice, wind or concentrated loads where relevant, and choose the support span, typically 6 m (20 ft) on pipe racks.',
      ar: 'يبدأ التحجيم بالحمل. اجمع وزن الكابلات لكل متر، مع الجليد أو الرياح أو الأحمال المركزة إن وجدت، واختر بحر الدعم، عادة 6 م (20 قدماً) على حوامل الأنابيب.' },
    { s: 'span', f: ['rating', 'deflect'], en: 'Then pick a tray series whose rated working load at that span is at least the design load: the NEMA class or the IEC 61537 test data from the catalog. Deflection matters too. The calculator below this lesson does this check against the B-Line tables.',
      ar: 'ثم اختر سلسلة مجرى حمل عملها المقنن عند ذلك البحر لا يقل عن حمل التصميم: فئة NEMA أو بيانات اختبار IEC 61537 من الكتالوج. والانحناء مهم أيضاً. والحاسبة أسفل هذا الدرس تجري هذا الفحص على جداول B-Line.' },
    { s: 'span', f: ['splice'], n: { splice: ['L/4: lowest stress', 'L/4: أقل إجهاد'] }, en: 'Where to put the joints? NEMA guidance places splices about a quarter of the span from a support, where the bending moment is close to zero. Some makers prefer couplers over the support for their systems, so follow the manufacturer of the tray you install.',
      ar: 'أين نضع الوصلات؟ توجيهات NEMA تضعها على نحو ربع البحر من الدعامة، حيث عزم الانحناء قريب من الصفر. وبعض المصنعين يفضلون الوصلات فوق الدعامة لأنظمتهم، فاتبع مصنّع المجرى الذي تركّبه.' },
    { s: 'fill', f: ['power', 'control', 'fillpct'], en: 'Width comes from the cable schedule. Large power cables usually lie in a single layer so they can shed heat; control cables can be stacked. Aim for about 40 to 50% fill so there is room for the cables added during commissioning.',
      ar: 'يأتي العرض من جدول الكابلات. كابلات القدرة الكبيرة توضع عادة في طبقة واحدة لتتخلص من الحرارة، ويمكن تكديس كابلات التحكم. استهدف امتلاء 40 إلى 50% لتبقى مساحة للكابلات المضافة أثناء التشغيل.' },
    { s: 'fill', f: ['divider', 'is', 'cover'], en: 'Segregate: power, control, instrument and intrinsically safe circuits run on separate trays or behind a divider. IS cables are light blue. Covers on the top tier protect from sun, sand and dropped objects.',
      ar: 'افصل: دوائر القدرة والتحكم والأجهزة والأمان الذاتي تمر على مجاري منفصلة أو خلف حاجز. كابلات الأمان الذاتي زرقاء فاتحة. والأغطية على الطبقة العليا تحمي من الشمس والرمل والأجسام الساقطة.' },
    { s: 'bend', f: ['radius', 'cable'], n: { cable: ['12 × 60 mm = 720 mm', '12 × 60 مم = 720 مم'] }, en: 'Every change of direction needs a fitting. Its radius must be at least the minimum bending radius of the largest cable; a common rule is 12 times the cable diameter. For a 60 mm cable that is 720 mm, so the 24 inch fitting is too tight and you choose 36 inch.',
      ar: 'كل تغيير اتجاه يحتاج ملحقاً. يجب ألا يقل نصف قطره عن أدنى نصف قطر انحناء لأكبر كابل، والقاعدة الشائعة 12 ضعف قطر الكابل. لكابل 60 مم يكون 720 مم، فملحق 24 بوصة ضيق جداً ونختار 36 بوصة.' },
    { s: 'bend', f: ['sup1', 'sup45', 'splice'], en: 'NEMA VE 2 asks for a support within 2 ft (0.6 m) of each end of a fitting, plus one at the 45° point of a horizontal bend. B-Line bends come with one pair of splice plates; tees with two, crosses with three.',
      ar: 'تطلب NEMA VE 2 دعامة خلال قدمين (0.6 م) من كل طرف للملحق، وأخرى عند نقطة 45° في الانحناء الأفقي. تأتي انحناءات B-Line مع زوج من ألواح الوصل، والتفرعات بزوجين، والتقاطعات بثلاثة.' },
    { s: 'bend', f: ['pn'], en: 'The part number tells the whole story: 4G-24-90HB36 is a 4 inch rail, hot-dip galvanised, 24 inches wide, 90° horizontal bend, 36 inch radius. The quote engine in the 3D lab builds these numbers for you.',
      ar: 'رقم القطعة يحكي القصة كلها: 4G-24-90HB36 جانب 4 بوصات، مجلفن بالغمس الساخن، عرض 24 بوصة، انحناء أفقي 90°، نصف قطر 36 بوصة. ومحرك التسعير في المختبر ثلاثي الأبعاد يبني هذه الأرقام لك.' },
    { s: 'expand', f: ['run', 'exp', 'guide'], en: 'A long run in the Gulf sun grows and shrinks every day. Expansion splices with a set gap absorb the movement, at spacings taken from the temperature-range table, and the supports near them use guides that let the tray slide.',
      ar: 'المسار الطويل في شمس الخليج يتمدد وينكمش كل يوم. تمتص وصلات التمدد ذات الفجوة المحددة الحركة، بتباعد مأخوذ من جدول مدى الحرارة، وتستخدم الدعامات القريبة منها موجّهات تسمح للمجرى بالانزلاق.' },
    { s: 'expand', f: ['jumper', 'earth', 'grp'], en: 'Standard steel splice plates keep electrical continuity, but an expansion splice slides, so it needs a bonding jumper on each rail. Connect the tray to the earth grid. GRP does not conduct at all, so run a separate earth conductor and bond every metal part to it.',
      ar: 'ألواح الوصل الفولاذية العادية تحافظ على الاستمرارية الكهربائية، لكن وصلة التمدد تنزلق فتحتاج وصلة ربط على كل جانب. وصِل المجرى بشبكة التأريض. والألياف الزجاجية لا توصل أبداً، فمدّ موصل تأريض منفصلاً واربط به كل جزء معدني.' },
    { s: 'material', f: ['hdg', 'ss', 'al', 'grp'], en: 'Finally, the material follows the corrosivity of the site. Hot-dip galvanised steel is fine inland but not in saline air. On the coast and offshore choose aluminium, 316L stainless or GRP.',
      ar: 'وأخيراً تتبع المادة درجة تآكلية الموقع. الفولاذ المجلفن بالغمس الساخن مناسب داخلياً لا في الهواء المالح. وعلى الساحل وفي البحر اختر الألومنيوم أو 316L أو الألياف الزجاجية.' },
    { s: 'material', f: ['derate', 'mix'], en: 'Two traps: GRP loses strength in heat, so a tray at 52 °C carries only about 78% of its catalog load. And mixing galvanised and stainless parts creates galvanic corrosion, so keep the whole system in one material.',
      ar: 'فخّان: الألياف الزجاجية تفقد قوتها مع الحرارة، فالمجرى عند 52 °م يحمل نحو 78% فقط من حمل الكتالوج. وخلط أجزاء مجلفنة ومقاومة للصدأ يسبب تآكلاً جلفانياً، فاجعل النظام كله من مادة واحدة.' },
  ],
}
