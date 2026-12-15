import type { SceneDef, Topic } from './types'
import { Ar, Defs, P, Pill, T } from './kit'

const VB: [number, number, number, number] = [0, 0, 960, 540]

// Schematic tile map: each country is a tile placed roughly where it lies, shaded by output.
// It is a teaching diagram, not a geographic map.
const C = [
  ['iq', 230, 30, 210, 110, 'Iraq', 'العراق', '4.3', 'Basra Oil Co.', 'شركة نفط البصرة'],
  ['ir', 520, 30, 330, 130, 'Iran', 'إيران', '3.3', 'NIOC', 'الشركة الوطنية الإيرانية'],
  ['kw', 330, 156, 110, 64, 'Kuwait', 'الكويت', '2.4', 'KOC · KNPC', 'نفط الكويت'],
  ['bh', 470, 236, 60, 40, 'Bahrain', 'البحرين', '0.2', 'Bapco', 'بابكو'],
  ['qa', 540, 262, 74, 78, 'Qatar', 'قطر', '0.6', 'QatarEnergy', 'قطر للطاقة'],
  ['ae', 600, 352, 190, 84, 'UAE', 'الإمارات', '3.2', 'ADNOC', 'أدنوك'],
  ['om', 800, 300, 140, 200, 'Oman', 'عُمان', '1.0', 'PDO · OQ', 'تنمية نفط عمان'],
  ['sa', 90, 236, 370, 270, 'Saudi Arabia', 'السعودية', '9.0', 'Saudi Aramco', 'أرامكو السعودية'],
] as const
const shade = (v: number) => (v > 5 ? '#e8590c' : v > 2.5 ? '#f08c00' : v > 0.8 ? '#ffa94d' : '#ffd8a8')

export const ME_SCENES: SceneDef[] = [
  {
    id: 'gulfmap', en: 'The Gulf producers (schematic)', ar: 'منتجو الخليج (مخطط)', vb: VB,
    parts: { ...Object.fromEntries(C.map(c => [c[0], [`${c[5]}: about ${c[7]} million b/d`, `${c[6]}: نحو ${c[7]} مليون برميل/يوم`] as [string, string]])), hormuz: ['Strait of Hormuz', 'مضيق هرمز'], gulf: ['The Gulf: offshore fields', 'الخليج: الحقول البحرية'] },
    draw: s => <>
      <Defs />
      <P id="gulf"><path d="M440 150 C520 170 560 200 600 240 C660 300 720 320 790 300 L800 340 C720 350 640 340 600 340 C560 330 520 300 470 280 C440 250 430 200 440 150Z" fill="#9ccbe6" /><T x={560} y={225} s={14} w={600} c="b">{s('The Gulf', 'الخليج')}</T></P>
      <P id="hormuz"><circle cx={792} cy={316} r={14} fill="none" stroke="#2b7bd8" strokeWidth="3" /><T x={792} y={290} s={12} c="b">{s('Hormuz', 'هرمز')}</T></P>
      {C.map(([id, x, y, w, h, en, ar, v, noc, nocAr]) => <P key={id} id={id}>
        <rect x={x} y={y} width={w} height={h} rx={12} fill={shade(+v)} stroke="#fff" strokeWidth="3" />
        <T x={x + w / 2} y={y + h / 2 - (h > 60 ? 8 : 2)} s={h > 60 ? 17 : 13} w={800} c="k">{s(en, ar)}</T>
        {h > 60 && <T x={x + w / 2} y={y + h / 2 + 14} s={13} c="k">{s(`${v} mb/d · ${noc}`, `${v} م ب/ي · ${nocAr}`)}</T>}
      </P>)}
      <g transform="translate(40 30)"><T x={0} y={0} s={12} a="start" c="m">{s('crude output, million b/d (approx.)', 'إنتاج الخام، مليون برميل يومياً (تقريبي)')}</T>
        {[['> 5', '#e8590c'], ['2.5–5', '#f08c00'], ['0.8–2.5', '#ffa94d'], ['< 0.8', '#ffd8a8']].map(([l, c], i) => <g key={l}><rect x={i * 70} y={10} width={18} height={14} rx={3} fill={c} /><T x={i * 70 + 24} y={22} s={12} a="start" c="m">{l}</T></g>)}</g>
    </>,
  },
  {
    id: 'prodbars', en: 'Production compared', ar: 'مقارنة الإنتاج', vb: VB,
    parts: Object.fromEntries(C.map(c => ['p' + c[0], [`${c[5]} ${c[7]} mb/d`, `${c[6]} ${c[7]} م ب/ي`] as [string, string]])),
    draw: s => {
      const rows = [...C].sort((a, b) => +b[7] - +a[7])
      return <>
        <T x={480} y={44} s={20} w={700}>{s('Crude oil output, million barrels a day (approx.)', 'إنتاج النفط الخام، مليون برميل يومياً (تقريبي)')}</T>
        {rows.map(([id, , , , , en, ar, v], i) => <P key={id} id={'p' + id}>
          <T x={200} y={98 + i * 54} s={16} a="end">{s(en, ar)}</T>
          <rect x={215} y={78 + i * 54} width={(+v / 9) * 640} height={30} rx={6} fill={shade(+v)} />
          <T x={225 + (+v / 9) * 640} y={98 + i * 54} s={16} w={800} a="start">{v}</T></P>)}
      </>
    },
  },
  {
    id: 'projchain', en: 'How a project buys Ex equipment', ar: 'كيف يشتري المشروع معدات Ex', vb: VB,
    parts: { noc: ['Owner: the national oil company', 'المالك: شركة النفط الوطنية'], feed: ['FEED and PMC consultant', 'استشاري التصميم الأولي وإدارة المشروع'], epc: ['EPC contractor', 'مقاول الهندسة والتوريد والإنشاء'], vendor: ['You: the Ex vendor', 'أنت: مورّد معدات Ex'], sub: ['Sub-suppliers', 'الموردون من الباطن'], avl: ['Approved vendor list', 'قائمة الموردين المعتمدين'], specs: ['Specs and datasheets', 'المواصفات وصحائف البيانات'], rfq: ['Requisition / RFQ', 'طلب الشراء / طلب عرض السعر'], tbe: ['Technical bid evaluation and clarifications', 'التقييم الفني والتوضيحات'], po: ['Purchase order', 'أمر الشراء'], vdrl: ['Vendor documents back for approval', 'وثائق المورد للاعتماد'], lc: ['Local content score', 'نقاط المحتوى المحلي'] },
    draw: s => {
      const box = (id: string, x: number, label: string, sub: string, col: string) => <P id={id}><rect x={x} y={150} width={150} height={96} rx={14} fill={col} /><T x={x + 75} y={192} s={17} w={800} c="w">{label}</T><T x={x + 75} y={216} s={12} c="w">{sub}</T></P>
      return <>
        <Defs />
        {box('noc', 20, s('Owner', 'المالك'), s('Aramco, ADNOC…', 'أرامكو، أدنوك…'), '#1d2125')}
        {box('feed', 210, s('FEED / PMC', 'التصميم الأولي'), s('writes the specs', 'يكتب المواصفات'), '#5b646d')}
        {box('epc', 400, s('EPC', 'المقاول العام'), s('buys and builds', 'يشتري ويبني'), '#2b7bd8')}
        {box('vendor', 590, s('Ex vendor', 'مورّد Ex'), s('you: quote, build, test', 'أنت: تسعير وتصنيع واختبار'), '#e8590c')}
        {box('sub', 780, s('Sub-suppliers', 'موردون فرعيون'), s('components, enclosures', 'مكونات وأغلفة'), '#8d969d')}
        {[170, 360, 550, 740].map(x => <Ar key={x} d={`M${x} 198 L${x + 40} 198`} w={3} />)}
        <P id="specs"><Pill x={150} y={70} w={150} h={34} fill="c" s={13}>{s('specs, datasheets', 'مواصفات وصحائف')}</Pill><Ar d="M225 104 L225 146" w={2} /></P>
        <P id="avl"><rect x={575} y={260} width={180} height={40} rx={8} fill="#1e8e4a" /><T x={665} y={285} s={13} w={700} c="w">{s('approved vendor list', 'قائمة الموردين المعتمدين')}</T></P>
        <P id="rfq"><Pill x={430} y={70} w={150} h={34} fill="c" s={13}>{s('requisition / RFQ', 'طلب عرض السعر')}</Pill><Ar d="M580 87 L640 146" w={2} /></P>
        <P id="tbe"><path d="M640 340 C640 400 470 400 470 340" fill="none" className="ar-b" strokeWidth="3" markerEnd="url(#ah-b)" /><path d="M500 330 C500 380 610 380 610 330" fill="none" className="ar-a" strokeWidth="3" markerEnd="url(#ah-a)" /><T x={555} y={425} s={13} w={700}>{s('TBE: clarifications and deviations', 'التقييم الفني: توضيحات وانحرافات')}</T></P>
        <P id="po"><Pill x={430} y={450} w={120} h={34} fill="f-gn" tc="w" s={13}>{s('purchase order', 'أمر شراء')}</Pill></P>
        <P id="vdrl"><Pill x={600} y={450} w={220} h={34} fill="c" s={13}>{s('drawings, certificates → approval', 'رسومات وشهادات ← اعتماد')}</Pill></P>
        <P id="lc"><circle cx={880} cy={80} r={50} fill="#1e8e4a" /><T x={880} y={76} s={14} w={800} c="w">IKTVA</T><T x={880} y={96} s={12} c="w">ICV · TAWTEEN</T></P>
      </>
    },
  },
  {
    id: 'buyer', en: 'What Gulf buyers check', ar: 'ما يتحقق منه مشترو الخليج', vb: VB,
    parts: { cert: ['IECEx + ATEX, ECAS-Ex for UAE', 'IECEx وATEX، وECAS-Ex للإمارات'], ta: ['Ta +55 °C or +60 °C', 'Ta ‏+55 أو +60 °م'], ip: ['IP66 / IP67', 'IP66 / IP67'], salt: ['Salt mist, C5 coastal', 'رذاذ الملح، ساحلي C5'], uv: ['UV and sunshade', 'الأشعة فوق البنفسجية والمظلة'], labels: ['English and Arabic labels', 'لوحات بالإنجليزية والعربية'], stock: ['Local stock and service', 'مخزون وخدمة محلية'], dev: ['A clean deviation list', 'قائمة انحرافات واضحة'], product: ['The product', 'المنتج'] },
    draw: s => {
      const items = [['cert', s('Certificates', 'الشهادات'), 'IECEx · ATEX · ECAS-Ex', -150, -170], ['ta', s('Hot ambient', 'حرارة عالية'), 'Ta +55 / +60 °C', 150, -170], ['ip', s('Ingress', 'الحماية من الدخول'), 'IP66 · IP67', 300, -40], ['salt', s('Corrosion', 'التآكل'), s('salt mist · 316L · C5', 'رذاذ ملح · 316L · C5'), 300, 110], ['uv', s('Sun', 'الشمس'), s('UV-stable · sunshade', 'مقاوم للأشعة · مظلة'), 150, 200], ['labels', s('Labels', 'اللوحات'), s('English + Arabic', 'إنجليزي + عربي'), -150, 200], ['stock', s('Service', 'الخدمة'), s('local stock · partner', 'مخزون محلي · شريك'), -300, 110], ['dev', s('Deviations', 'الانحرافات'), s('listed, not hidden', 'مُعلنة لا مخفية'), -300, -40]] as const
      return <>
        {items.map(([id, , , dx, dy]) => <line key={'l' + id} x1={480} y1={280} x2={480 + dx} y2={280 + dy} className="o2" />)}
        <P id="product"><rect x={430} y={210} width={100} height={130} rx={8} fill="#9fb0a0" stroke="#5b6b5c" strokeWidth="3" /><circle cx={458} cy={245} r={11} fill="#1e8e4a" /><circle cx={502} cy={245} r={11} fill="#d23b2f" /><rect x={448} y={275} width={64} height={30} rx={3} fill="#fff" /><rect x={420} y={196} width={120} height={14} rx={3} fill="#c7cfd6" /></P>
        {items.map(([id, title, body, dx, dy]) => <P key={id} id={id}><rect x={480 + dx - 95} y={280 + dy - 30} width={190} height={60} rx={12} className="c" /><T x={480 + dx} y={280 + dy - 6} s={15} w={800}>{title}</T><T x={480 + dx} y={280 + dy + 16} s={12} c="m">{body}</T></P>)}
      </>
    },
  },
]

export const ME: Topic = {
  id: 'me', en: 'Middle East business', ar: 'أعمال الشرق الأوسط', scenes: ['gulfmap', 'prodbars', 'projchain', 'buyer'],
  suggest: {
    en: ['How does IKTVA affect my quotation?', 'What does an EPC check in a technical bid evaluation?', 'Why do UAE projects ask for ECAS-Ex?'],
    ar: ['كيف يؤثر برنامج اكتفاء على عرض السعر؟', 'ماذا يتحقق المقاول في التقييم الفني للعطاء؟', 'لماذا تطلب مشاريع الإمارات شهادة ECAS-Ex؟'],
  },
  slides: [
    { s: 'gulfmap', f: [], en: 'The Gulf holds roughly half of the world\'s proven oil reserves and about 40% of its gas. This schematic places each producer roughly where it sits, shaded by crude output. It is the busiest market in the world for hazardous-area equipment, because almost every project is oil, gas, refining or petrochemicals.',
      ar: 'يضم الخليج نحو نصف احتياطيات النفط المؤكدة في العالم ونحو 40% من غازه. يضع هذا المخطط كل منتج في موقعه التقريبي، مظللاً بحسب إنتاج الخام. إنه أنشط سوق في العالم لمعدات المناطق الخطرة، لأن كل مشروع تقريباً نفط أو غاز أو تكرير أو بتروكيماويات.' },
    { s: 'gulfmap', f: ['sa'], n: { sa: ['~9 mb/d · Aramco · 60 Hz', '~9 م ب/ي · أرامكو · 60 هرتز'] }, en: 'Saudi Arabia is the largest producer, with Saudi Aramco as owner and SABIC in chemicals. Two things make it different: the grid runs at 60 Hz, not 50, and Aramco\'s own SAES and SAMSS standards add requirements on top of IEC. The IKTVA programme scores every bidder on in-kingdom value.',
      ar: 'السعودية أكبر منتج، وأرامكو السعودية هي المالك وسابك في الكيماويات. أمران يميزانها: الشبكة تعمل بتردد 60 هرتز لا 50، ومعايير أرامكو SAES وSAMSS تضيف متطلبات فوق IEC. وبرنامج اكتفاء يقيّم كل مورد على القيمة المضافة داخل المملكة.' },
    { s: 'gulfmap', f: ['ae', 'qa'], n: { ae: ['ADNOC · ICV · ECAS-Ex', 'أدنوك · القيمة المحلية · ECAS-Ex'], qa: ['North Field LNG', 'غاز حقل الشمال'] }, en: 'In the UAE, ADNOC\'s group companies run onshore, offshore, gas and refining. The In-Country Value certificate is mandatory and Ex products need ECAS-Ex conformity. Qatar is the LNG giant: the North Field expansion is the world\'s largest LNG build, with demanding coastal sites that favour 316L and GRP.',
      ar: 'في الإمارات تدير شركات مجموعة أدنوك العمليات البرية والبحرية والغاز والتكرير. شهادة القيمة المحلية المضافة إلزامية، وتحتاج منتجات Ex مطابقة ECAS-Ex. وقطر عملاق الغاز المسال: توسعة حقل الشمال أكبر مشروع تسييل في العالم، ومواقعها الساحلية الصعبة تفضّل 316L وGRP.' },
    { s: 'gulfmap', f: ['kw', 'om', 'bh', 'iq'], en: 'Kuwait (KOC, KNPC, KIPIC), Oman (PDO, OQ) and Bahrain (Bapco Energies) each keep their own vendor registration. PDO specifications build on Shell DEPs. Iraq has huge brownfield rehabilitation and gas-capture work, mostly through international EPCs.',
      ar: 'لكل من الكويت (نفط الكويت، البترول الوطنية، كيبك) وعُمان (تنمية نفط عمان، أوكيو) والبحرين (بابكو للطاقة) تسجيل موردين خاص بها. ومواصفات تنمية نفط عمان مبنية على معايير شل. وفي العراق أعمال إعادة تأهيل ضخمة لحقول قائمة ومشاريع لاستثمار الغاز، أغلبها عبر مقاولين دوليين.' },
    { s: 'prodbars', f: ['psa', 'piq', 'pir', 'pae'], en: 'Compared side by side, Saudi Arabia produces about as much as Iraq and the UAE together. Production volume drives the number of wells, GOSPs and pump stations, and that drives demand for LCSs, Ex DBs and cable tray.',
      ar: 'عند المقارنة جنباً إلى جنب تنتج السعودية تقريباً ما ينتجه العراق والإمارات معاً. حجم الإنتاج يحدد عدد الآبار ومعامل الفصل ومحطات الضخ، وهذا يحدد الطلب على المحطات المحلية ولوحات Ex ومجاري الكابلات.' },
    { s: 'projchain', f: ['noc', 'feed'], en: 'Who buys your product? The owner, a national oil company, rarely buys it directly. A FEED or PMC consultant writes the specifications and datasheets during front-end design, and those documents decide what is compliant.',
      ar: 'من يشتري منتجك؟ نادراً ما يشتريه المالك، أي شركة النفط الوطنية، مباشرة. يكتب استشاري التصميم الأولي أو إدارة المشروع المواصفات وصحائف البيانات، وهذه الوثائق تحدد ما هو مطابق.' },
    { s: 'projchain', f: ['epc', 'rfq', 'avl'], en: 'The EPC contractor issues the requisition and sends RFQs, but only to vendors on the owner\'s approved vendor list. Getting on that list, through prequalification and factory audits, often takes longer than any single bid.',
      ar: 'يصدر المقاول العام طلب الشراء ويرسل طلبات عروض الأسعار، لكن فقط إلى الموردين المدرجين في قائمة المالك المعتمدة. والدخول إلى تلك القائمة عبر التأهيل المسبق وتدقيق المصانع يستغرق غالباً وقتاً أطول من أي عطاء منفرد.' },
    { s: 'projchain', f: ['tbe', 'vendor'], en: 'Your offer goes through a technical bid evaluation. The EPC compares it line by line against the datasheets and sends clarifications. A clear deviation list, written up front, wins more often than a perfect-looking offer that hides exceptions.',
      ar: 'يمر عرضك بتقييم فني. يقارنه المقاول بنداً ببند مع صحائف البيانات ويرسل استفسارات. وقائمة الانحرافات الواضحة المكتوبة مسبقاً تفوز أكثر من عرض يبدو مثالياً ويخفي الاستثناءات.' },
    { s: 'projchain', f: ['po', 'vdrl', 'lc'], en: 'After the purchase order, the work is documents: drawings, certificates and test procedures go back for approval before manufacture. Local content scoring, IKTVA in Saudi, ICV in the UAE, TAWTEEN in Qatar, can decide the award between technically equal bids.',
      ar: 'بعد أمر الشراء يصبح العمل وثائق: الرسومات والشهادات وإجراءات الاختبار تعود للاعتماد قبل التصنيع. ونقاط المحتوى المحلي، اكتفاء في السعودية والقيمة المحلية في الإمارات وتوطين في قطر، قد تحسم الترسية بين عطاءات متساوية فنياً.' },
    { s: 'buyer', f: ['cert', 'ta', 'ip'], en: 'Across the region the checklist is similar. Certificates: IECEx plus ATEX, and ECAS-Ex in the UAE. Ambient: Ta up to +55 °C or +60 °C, because a dark enclosure in the sun gets very hot. Ingress: IP66 at least, often IP67 for wash-down and sandstorms.',
      ar: 'في أنحاء المنطقة القائمة متشابهة. الشهادات: IECEx وATEX، وECAS-Ex في الإمارات. الحرارة المحيطة: Ta حتى +55 °م أو +60 °م، لأن الغلاف الداكن في الشمس يسخن كثيراً. الحماية من الدخول: IP66 على الأقل، وغالباً IP67 للغسيل والعواصف الرملية.' },
    { s: 'buyer', f: ['salt', 'uv', 'labels'], en: 'Environment: salt mist on the coast and offshore, so 316L stainless or GRP and C5 coatings; UV-stable materials and a sunshade for direct sun. Labels in English and Arabic with stainless or traffolyte tag plates.',
      ar: 'البيئة: رذاذ الملح على الساحل وفي البحر، لذا فولاذ 316L أو GRP وطلاءات C5، ومواد مقاومة للأشعة فوق البنفسجية ومظلة للشمس المباشرة. ولوحات بالإنجليزية والعربية مع لوحات وسم من الفولاذ أو البلاستيك المحفور.' },
    { s: 'buyer', f: ['stock', 'dev'], en: 'Finally, the commercial side: a local stock or service partner for spares and site support, and a deviation list that is honest. Buyers remember vendors whose offers matched what was delivered.',
      ar: 'وأخيراً الجانب التجاري: مخزون محلي أو شريك خدمة لقطع الغيار ودعم الموقع، وقائمة انحرافات صادقة. فالمشترون يتذكرون الموردين الذين طابقت عروضهم ما سلّموه.' },
  ],
}
