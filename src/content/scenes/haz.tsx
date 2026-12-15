import type { SceneDef, Topic } from './types'
import { Ar, Card, Defs, Gland, Ground, P, Pill, T } from './kit'

const VB: [number, number, number, number] = [0, 0, 960, 540]

export const HAZ_SCENES: SceneDef[] = [
  {
    id: 'triangle', en: 'Fire triangle and ignition sources', ar: 'مثلث الاشتعال ومصادر الإشعال', vb: VB,
    parts: { fuel: ['Fuel: flammable gas or vapour', 'الوقود: غاز أو بخار قابل للاشتعال'], oxy: ['Oxygen in air', 'الأكسجين في الهواء'], ign: ['Ignition source', 'مصدر الإشعال'], spark: ['Sparks and arcs', 'الشرر والأقواس'], hot: ['Hot surfaces', 'الأسطح الساخنة'], static: ['Static discharge', 'التفريغ الساكن'], range: ['Flammable range LEL to UEL', 'نطاق الاشتعال بين الحدين الأدنى والأعلى'], ex: ['Ex equipment removes the ignition source', 'معدات Ex تزيل مصدر الإشعال'] },
    draw: s => <>
      <Defs />
      <P id="fuel"><path d="M170 460 L380 80" stroke="#e8590c" strokeWidth="16" strokeLinecap="round" /><Pill x={20} y={240} w={170} fill="f-or" tc="w">{s('FUEL', 'الوقود')}</Pill><T x={105} y={300} s={13} c="m">{s('methane, propane,\nhydrogen, H₂S', 'ميثان، بروبان،\nهيدروجين، H₂S')}</T></P>
      <P id="oxy"><path d="M380 80 L590 460" stroke="#2b7bd8" strokeWidth="16" strokeLinecap="round" /><Pill x={560} y={240} w={150} fill="f-bl" tc="w">{s('OXYGEN', 'الأكسجين')}</Pill><T x={635} y={300} s={13} c="m">{s('21% in air', '21% في الهواء')}</T></P>
      <P id="ign"><path d="M170 460 L590 460" stroke="#d23b2f" strokeWidth="16" strokeLinecap="round" /><Pill x={290} y={478} w={180} fill="f-rd" tc="w">{s('IGNITION', 'الإشعال')}</Pill></P>
      <g transform="translate(380 330)"><path d="M0 -90 C40 -40 60 -10 45 30 C35 60 -35 60 -45 30 C-60 -10 -30 -40 0 -90Z" fill="#ff8a3d" /><path d="M0 -40 C20 -10 28 10 20 30 C12 45 -12 45 -20 30 C-28 10 -15 -10 0 -40Z" fill="#ffd166" /></g>
      <P id="spark"><Card x={740} y={40} w={200} h={80} title={s('Sparks, arcs', 'الشرر والأقواس')} body={s('switch contacts, relays', 'نقاط التلامس والمرحلات')} acc="#d23b2f" /><path d="M900 58 l-12 18 h10 l-12 20" stroke="#d23b2f" strokeWidth="3" fill="none" /></P>
      <P id="hot"><Card x={740} y={134} w={200} h={80} title={s('Hot surfaces', 'الأسطح الساخنة')} body={s('lamps, motors, resistors', 'المصابيح والمحركات والمقاومات')} acc="#d23b2f" /></P>
      <P id="static"><Card x={740} y={228} w={200} h={80} title={s('Static', 'الكهرباء الساكنة')} body={s('plastics, flowing fluids', 'البلاستيك والسوائل المتدفقة')} acc="#d23b2f" /></P>
      <P id="range"><T x={840} y={346} s={14} c="m">{s('Methane in air, % by volume', 'الميثان في الهواء، % حجماً')}</T>
        <rect x={740} y={356} width={200} height={22} rx={6} className="st" /><rect x={750} y={356} width={50} height={22} fill="#ff6a13" />
        <T x={750} y={398} s={13}>5%</T><T x={800} y={398} s={13}>15%</T><T x={775} y={418} s={12} c="m">{s('burns', 'يشتعل')}</T><T x={880} y={398} s={12} c="m">{s('too rich', 'غني جداً')}</T></P>
      <P id="ex"><rect x={740} y={440} width={200} height={70} rx={12} fill="#ff6a13" /><T x={840} y={468} s={18} w={800} c="w">Ex</T><T x={840} y={492} s={13} c="w">{s('removes ignition', 'يزيل مصدر الإشعال')}</T></P>
    </>,
  },
  {
    id: 'zones', en: 'Hazardous area zones around a tank and pump', ar: 'المناطق الخطرة حول خزان ومضخة', vb: VB,
    parts: { z0: ['Zone 0: inside the tank', 'المنطقة 0: داخل الخزان'], z1: ['Zone 1: around the vent', 'المنطقة 1: حول فتحة التنفيس'], z2: ['Zone 2: the outer envelope', 'المنطقة 2: الغلاف الخارجي'], pump: ['Pump and motor', 'المضخة والمحرك'], lcs: ['Ex local control station', 'محطة تحكم محلية Ex'], tray: ['Cable tray', 'مجرى الكابلات'], swg: ['LV switchgear', 'لوحة الجهد المنخفض'], safe: ['Safe area substation', 'محطة فرعية في منطقة آمنة'], legend: ['How often gas is present', 'كم مرة يوجد الغاز'] },
    draw: s => <>
      <Defs />
      <Ground y={440} />
      <P id="z2"><path d="M40 440 L40 150 Q40 70 120 70 L330 70 Q400 70 400 150 L400 440Z" fill="url(#hz)" stroke="#ffb27a" strokeWidth="2" strokeDasharray="8 6" /><path d="M430 440 Q430 300 560 300 Q690 300 690 440Z" fill="url(#hz)" stroke="#ffb27a" strokeWidth="2" strokeDasharray="8 6" /><T x={60} y={100} s={14} a="start" c="acc">{s('Zone 2', 'المنطقة 2')}</T><T x={560} y={325} s={14} c="acc">{s('Zone 2', 'المنطقة 2')}</T></P>
      <g><rect x={110} y={220} width={210} height={220} rx={6} fill="url(#stl)" stroke="#8b949c" strokeWidth="2" /><path d="M110 220 Q215 190 320 220" fill="#dfe4e8" stroke="#8b949c" strokeWidth="2" /><rect x={208} y={160} width={14} height={50} fill="#9aa3ab" /></g>
      <P id="z0"><rect x={118} y={260} width={194} height={172} fill="#d9480f" opacity=".55" /><T x={215} y={352} s={17} w={800} c="w">{s('Zone 0', 'المنطقة 0')}</T></P>
      <P id="z1"><circle cx={215} cy={160} r={60} fill="#ff6a13" opacity=".4" /><T x={215} y={120} s={15} w={700}>{s('Zone 1', 'المنطقة 1')}</T></P>
      <P id="pump"><rect x={500} y={395} width={60} height={45} rx={6} fill="#4a6fa5" /><rect x={565} y={400} width={70} height={36} rx={8} fill="#5b646d" /><circle cx={530} cy={417} r={14} fill="#36567f" /><ellipse cx={560} cy={418} rx={36} ry={26} fill="#ff6a13" opacity=".35" /></P>
      <P id="lcs"><rect x={706} y={360} width={6} height={80} className="st" /><rect x={690} y={330} width={38} height={46} rx={4} fill="#9fb0a0" stroke="#5b6b5c" strokeWidth="2" /><circle cx={702} cy={346} r={5} fill="#1e8e4a" /><circle cx={716} cy={346} r={5} fill="#d23b2f" /><rect x={697} y={358} width={24} height={8} fill="#fff" /></P>
      <P id="tray"><path d="M728 300 L790 300" className="trayl" /><path d="M709 330 L709 300 L790 300" className="cablel" /><T x={760} y={290} s={12} c="m">{s('tray', 'مجرى')}</T></P>
      <P id="safe"><rect x={790} y={240} width={150} height={200} rx={4} className="c" /><path d="M780 244 L865 200 L950 244" className="o2" /><T x={865} y={272} s={14} w={700}>{s('Substation', 'محطة فرعية')}</T><T x={865} y={292} s={12} c="m">{s('safe area', 'منطقة آمنة')}</T></P>
      <P id="swg"><g>{[0, 1, 2, 3].map(i => <rect key={i} x={808 + i * 30} y={310} width={26} height={120} rx={2} fill="#c7cfd6" stroke="#7a848c" strokeWidth="1.5" />)}<rect x={812} y={322} width={18} height={8} fill="#1e8e4a" /></g></P>
      <P id="legend"><g transform="translate(450 30)">
        <rect width={300} height={210} rx={12} className="c" />
        <T x={18} y={30} s={16} w={700} a="start">{s('Gas present…', 'يوجد الغاز…')}</T>
        <rect x={18} y={48} width={26} height={26} fill="#d9480f" opacity=".7" /><T x={54} y={67} s={14} a="start">{s('Zone 0: continuously, > 1000 h/yr', 'المنطقة 0: باستمرار، > 1000 ساعة/سنة')}</T>
        <rect x={18} y={90} width={26} height={26} fill="#ff6a13" opacity=".5" /><T x={54} y={109} s={14} a="start">{s('Zone 1: in normal operation, 10–1000 h', 'المنطقة 1: في التشغيل العادي، 10–1000 ساعة')}</T>
        <rect x={18} y={132} width={26} height={26} fill="url(#hz)" stroke="#ffb27a" /><T x={54} y={151} s={14} a="start">{s('Zone 2: rarely and briefly, < 10 h', 'المنطقة 2: نادراً ولفترة قصيرة، < 10 ساعات')}</T>
        <T x={18} y={190} s={13} a="start" c="m">{s('IEC 60079-10-1 area classification', 'تصنيف المناطق وفق IEC 60079-10-1')}</T></g></P>
    </>,
  },
  {
    id: 'groups', en: 'Gas groups and temperature classes', ar: 'مجموعات الغاز وفئات الحرارة', vb: VB,
    parts: { iia: ['IIA: propane, methane', 'IIA: البروبان والميثان'], iib: ['IIB: ethylene', 'IIB: الإيثيلين'], iic: ['IIC: hydrogen, acetylene', 'IIC: الهيدروجين والأسيتيلين'], cover: ['A higher group covers the lower ones', 'المجموعة الأعلى تغطي الأدنى'], thermo: ['Maximum surface temperature', 'أقصى حرارة للسطح'], t1: ['T1 450 °C', 'T1 ‏450 °م'], t3: ['T3 200 °C', 'T3 ‏200 °م'], t4: ['T4 135 °C', 'T4 ‏135 °م'], t6: ['T6 85 °C', 'T6 ‏85 °م'], rule: ['The T-class must be below the gas autoignition temperature', 'يجب أن تكون فئة الحرارة أقل من حرارة الاشتعال الذاتي للغاز'] },
    draw: s => <>
      <Defs />
      <T x={250} y={44} s={20} w={700}>{s('Gas group: how easily the flame passes a gap', 'مجموعة الغاز: مدى سهولة مرور اللهب عبر فجوة')}</T>
      <P id="iia"><rect x={40} y={330} width={420} height={80} rx={10} fill="#ffd8a8" /><T x={60} y={366} s={24} w={800} a="start">IIA</T><T x={140} y={362} s={15} a="start">{s('propane, methane, diesel vapour', 'البروبان، الميثان، بخار الديزل')}</T><T x={140} y={386} s={13} a="start" c="m">{s('MESG above 0.9 mm', 'MESG أكبر من 0.9 مم')}</T></P>
      <P id="iib"><rect x={40} y={230} width={420} height={80} rx={10} fill="#ffa94d" /><T x={60} y={266} s={24} w={800} a="start">IIB</T><T x={140} y={262} s={15} a="start">{s('ethylene, town gas, H₂S', 'الإيثيلين، غاز المدن، H₂S')}</T><T x={140} y={286} s={13} a="start" c="m">{s('MESG 0.5 to 0.9 mm', 'MESG بين 0.5 و0.9 مم')}</T></P>
      <P id="iic"><rect x={40} y={130} width={420} height={80} rx={10} fill="#e8590c" /><T x={60} y={166} s={24} w={800} a="start" c="w">IIC</T><T x={140} y={162} s={15} a="start" c="w">{s('hydrogen, acetylene', 'الهيدروجين، الأسيتيلين')}</T><T x={140} y={186} s={13} a="start" c="w">{s('MESG below 0.5 mm: the hardest', 'MESG أقل من 0.5 مم: الأصعب')}</T></P>
      <P id="cover"><Ar d="M480 400 L480 140" c="a" w={4} /><T x={250} y={450} s={14} c="m">{s('IIC equipment may be used for IIB and IIA,\nnever the other way round', 'معدات IIC تصلح لـ IIB وIIA،\nوليس العكس')}</T></P>
      <P id="thermo"><rect x={640} y={80} width={36} height={360} rx={18} className="st" /><circle cx={658} cy={460} r={34} fill="#d23b2f" /><rect x={650} y={120} width={16} height={340} fill="#d23b2f" /><T x={658} y={56} s={18} w={700}>{s('T-class', 'فئة الحرارة')}</T></P>
      {([['t1', 'T1', 450, 100], ['t2', 'T2', 300, 160], ['t3', 'T3', 200, 220], ['t4', 'T4', 135, 280], ['t5', 'T5', 100, 340], ['t6', 'T6', 85, 400]] as const).map(([id, n, c, y]) => {
        const el = <g key={id}><line x1={680} y1={y} x2={720} y2={y} className="o" /><T x={730} y={y + 6} s={18} w={800} a="start">{n}</T><T x={780} y={y + 6} s={16} a="start" c="m">{`≤ ${c} °C`}</T></g>
        return id === 't2' || id === 't5' ? el : <P key={id} id={id}>{el}</P>
      })}
      <P id="rule"><rect x={560} y={490} width={390} height={40} rx={10} className="c" /><T x={755} y={516} s={14}>{s('Diesel ignites at ~210 °C → T3 (200 °C) is enough', 'الديزل يشتعل عند ~210 °م ← T3 ‏(200 °م) كافية')}</T></P>
    </>,
  },
  {
    id: 'concepts', en: 'Protection concepts: Ex d, Ex e, Ex i, Ex p', ar: 'مفاهيم الحماية: Ex d وEx e وEx i وEx p', vb: VB,
    parts: { d: ['Ex d flameproof', 'Ex d مقاوم للهب'], flamepath: ['Flamepath: the narrow, long gap', 'مسار اللهب: الفجوة الضيقة الطويلة'], e: ['Ex e increased safety', 'Ex e أمان مُعزز'], terms: ['Ex e terminals with set clearances', 'أطراف Ex e بمسافات محددة'], i: ['Ex i intrinsic safety', 'Ex i أمان ذاتي'], barrier: ['Barrier or isolator in the safe area', 'حاجز أو عازل في المنطقة الآمنة'], p: ['Ex p pressurisation', 'Ex p الضغط الموجب'], purge: ['Purge controller and air supply', 'وحدة التطهير وإمداد الهواء'] },
    draw: s => <>
      <Defs />
      <P id="d"><rect x={20} y={20} width={450} height={240} rx={14} className="c" /><T x={40} y={52} s={20} w={800} a="start">Ex d</T><T x={40} y={74} s={13} a="start" c="m">{s('contains the explosion inside', 'يحتوي الانفجار في الداخل')}</T>
        <rect x={120} y={96} width={200} height={140} rx={6} fill="#8d969d" /><rect x={136} y={112} width={168} height={108} fill="#e9ecee" />
        <path d="M220 140 l12 22 24 -8 -14 20 20 14 -26 2 4 26 -20 -16 -20 16 4 -26 -26 -2 20 -14 -14 -20 24 8z" fill="#ff6a13" /></P>
      <P id="flamepath"><rect x={318} y={150} width={10} height={44} fill="#ffd166" stroke="#e8590c" strokeWidth="2" /><Ar d="M332 172 L420 172" c="a" /><T x={420} y={200} s={13} c="m">{s('cooled gas', 'غاز مُبرَّد')}</T></P>
      <P id="e"><rect x={490} y={20} width={450} height={240} rx={14} className="c" /><T x={510} y={52} s={20} w={800} a="start">Ex e</T><T x={510} y={74} s={13} a="start" c="m">{s('no arcs, no sparks, no hot spots', 'لا أقواس ولا شرر ولا نقاط ساخنة')}</T>
        <rect x={590} y={96} width={250} height={140} rx={10} fill="#9fb0a0" /><rect x={606} y={112} width={218} height={108} rx={6} fill="#eef1ec" /></P>
      <P id="terms"><g>{[0, 1, 2, 3, 4, 5].map(i => <g key={i}><rect x={622 + i * 32} y={140} width={24} height={50} rx={3} fill="#4f7fbf" /><circle cx={634 + i * 32} cy={152} r={5} fill="#d8dde1" /></g>)}<Ar d="M646 205 L670 205" w={2} /><Ar d="M670 205 L646 205" w={2} /><T x={700} y={212} s={12} a="start" c="m">{s('creepage', 'مسافة الزحف')}</T></g></P>
      <P id="i"><rect x={20} y={280} width={450} height={240} rx={14} className="c" /><T x={40} y={312} s={20} w={800} a="start">Ex i</T><T x={40} y={334} s={13} a="start" c="m">{s('energy too low to ignite', 'طاقة أقل من أن تُشعل')}</T>
        <line x1={250} y1={350} x2={250} y2={505} stroke="#ff6a13" strokeWidth="3" strokeDasharray="8 6" /><T x={140} y={500} s={12} c="m">{s('safe area', 'منطقة آمنة')}</T><T x={360} y={500} s={12} c="acc">{s('hazardous area', 'منطقة خطرة')}</T>
        <path d="M200 395 L340 395 L340 420 M200 445 L340 445 L340 435" stroke="#2b7bd8" strokeWidth="3" fill="none" /><circle cx={360} cy={428} r={26} fill="#2b7bd8" /><T x={360} y={433} s={12} c="w">{s('sensor', 'حساس')}</T></P>
      <P id="barrier"><rect x={120} y={380} width={80} height={80} rx={8} fill="#2b7bd8" /><T x={160} y={418} s={13} c="w">{s('barrier', 'حاجز')}</T><T x={160} y={436} s={11} c="w">U·I·P</T></P>
      <P id="p"><rect x={490} y={280} width={450} height={240} rx={14} className="c" /><T x={510} y={312} s={20} w={800} a="start">Ex p</T><T x={510} y={334} s={13} a="start" c="m">{s('clean air at overpressure keeps gas out', 'هواء نظيف بضغط أعلى يمنع دخول الغاز')}</T>
        <rect x={640} y={356} width={200} height={140} rx={6} fill="#8d969d" /><rect x={656} y={372} width={168} height={108} fill="#e7f1fb" /><T x={740} y={430} s={22} w={800} c="b">+ Pa</T></P>
      <P id="purge"><rect x={530} y={400} width={70} height={60} rx={6} fill="#2b7bd8" /><T x={565} y={435} s={12} c="w">{s('purge', 'تطهير')}</T><Ar d="M600 430 L652 430" c="b" w={4} /><Ar d="M830 380 L900 350" c="b" /><T x={895} y={340} s={12} c="m">{s('outflow', 'خروج')}</T></P>
    </>,
  },
  {
    id: 'marking', en: 'Reading an Ex marking', ar: 'قراءة علامة Ex', vb: VB,
    parts: { ex: ['Ex: explosion protected', 'Ex: محمي من الانفجار'], db: ['db: flameproof, level b', 'db: مقاوم للهب، المستوى b'], eb: ['eb: increased safety, level b', 'eb: أمان معزز، المستوى b'], iic: ['IIC: gas group', 'IIC: مجموعة الغاز'], t6: ['T6: 85 °C maximum surface', 'T6: أقصى سطح 85 °م'], gb: ['Gb: EPL, suits Zone 1 and 2', 'Gb: مستوى الحماية، للمنطقتين 1 و2'], cert: ['Certificate number', 'رقم الشهادة'], ta: ['Ambient range', 'نطاق الحرارة المحيطة'], ip: ['IP66 ingress', 'IP66 الحماية من الدخول'] },
    draw: s => {
      const seg = [['ex', 'Ex', 118, '#ff6a13', s('explosion\nprotected', 'محمي من\nالانفجار')], ['db', 'db', 110, '#e8590c', s('flameproof\noperators', 'مشغلات\nمقاومة للهب')], ['eb', 'eb', 110, '#f08c00', s('increased safety\nenclosure', 'غلاف\nأمان معزز')], ['iic', 'IIC', 130, '#2b7bd8', s('gas group:\nhydrogen', 'مجموعة الغاز:\nالهيدروجين')], ['t6', 'T6', 110, '#d23b2f', s('85 °C max\nsurface', 'سطح أقصى\n85 °م')], ['gb', 'Gb', 110, '#1e8e4a', s('EPL: Zone 1\nand Zone 2', 'مستوى الحماية:\nالمنطقة 1 و2')]] as const
      let x = 70
      return <>
        <Defs />
        <rect x={40} y={60} width={880} height={330} rx={18} fill="#cfd5da" stroke="#8b949c" strokeWidth="3" /><rect x={56} y={76} width={848} height={298} rx={10} fill="#eef1f3" />
        {[70, 890].map(cx => <g key={cx}><circle cx={cx} cy={90} r={7} fill="#8b949c" /><circle cx={cx} cy={360} r={7} fill="#8b949c" /></g>)}
        <T x={480} y={112} s={18} w={700} c="k">{s('EXAMPLE STATION · NAMEPLATE', 'مثال لوحة اسم محطة')}</T>
        {seg.map(([id, txt, w, col, mean]) => { const x0 = x; x += w + 14; return <P key={id} id={id}><rect x={x0} y={140} width={w} height={74} rx={10} fill={col} /><T x={x0 + w / 2} y={190} s={36} w={800} c="w">{txt}</T><T x={x0 + w / 2} y={240} s={13} c="k">{mean}</T></P> })}
        <P id="cert"><rect x={80} y={300} width={330} height={46} rx={8} fill="#fff" stroke="#c9cfd4" /><T x={245} y={330} s={17} w={700} c="k">IECEx XXX 00.0000X</T></P>
        <P id="ta"><rect x={430} y={300} width={260} height={46} rx={8} fill="#fff" stroke="#c9cfd4" /><T x={560} y={330} s={17} w={700} c="k">Ta −20 °C … +55 °C</T></P>
        <P id="ip"><rect x={710} y={300} width={170} height={46} rx={8} fill="#fff" stroke="#c9cfd4" /><T x={795} y={330} s={17} w={700} c="k">IP66 · IK08</T></P>
        <T x={480} y={440} s={15} c="m">{s('Read left to right: protection, gas group, temperature, protection level.', 'اقرأ من اليسار إلى اليمين: الحماية، مجموعة الغاز، الحرارة، مستوى الحماية.')}</T>
        <T x={480} y={466} s={13} c="m">{s('Certificate number shown as a placeholder: always read it from the real certificate.', 'رقم الشهادة هنا مثال: اقرأه دائماً من الشهادة الحقيقية.')}</T>
        <Gland x={480} y={392} />
      </>
    },
  },
]

export const HAZ: Topic = {
  id: 'haz', en: 'Hazardous areas', ar: 'المناطق الخطرة', scenes: ['triangle', 'zones', 'groups', 'concepts', 'marking'],
  suggest: {
    en: ['Why is Zone 1 equipment allowed in Zone 2?', 'How do I pick the T-class for a hydrogen unit?', 'What is the difference between Ex d and Ex e?'],
    ar: ['لماذا يُسمح بمعدات المنطقة 1 في المنطقة 2؟', 'كيف أختار فئة الحرارة لوحدة هيدروجين؟', 'ما الفرق بين Ex d وEx e؟'],
  },
  slides: [
    { s: 'triangle', f: [], en: 'An explosion needs three things at the same moment: a flammable gas or vapour, oxygen from the air, and something to ignite the mixture. Take any one away and nothing happens. In an oil and gas plant we cannot remove the gas, because the gas is the product, and we cannot remove the air. So hazardous-area engineering is about the third side: making sure the electrical equipment can never be the ignition source.',
      ar: 'يحتاج الانفجار إلى ثلاثة أشياء في اللحظة نفسها: غاز أو بخار قابل للاشتعال، وأكسجين من الهواء، وشيء يُشعل الخليط. أزل أياً منها فلا يحدث شيء. في منشأة النفط والغاز لا يمكننا إزالة الغاز لأنه هو المنتج، ولا يمكننا إزالة الهواء. لذلك تدور هندسة المناطق الخطرة حول الضلع الثالث: ضمان ألا تكون المعدات الكهربائية مصدر إشعال أبداً.' },
    { s: 'triangle', f: ['range'], n: { range: ['Methane burns between 5% and 15%', 'الميثان يشتعل بين 5% و15%'] }, en: 'Gas only burns inside its flammable range. Methane, the main part of natural gas, burns between about 5% and 15% in air. Below the lower explosive limit the mix is too lean; above the upper limit it is too rich. A leak always passes through the flammable range as it spreads, so we design as if the mixture will be there.',
      ar: 'لا يشتعل الغاز إلا داخل نطاق اشتعاله. الميثان، المكون الرئيس للغاز الطبيعي، يشتعل بين نحو 5% و15% في الهواء. تحت الحد الأدنى يكون الخليط فقيراً جداً، وفوق الحد الأعلى غنياً جداً. التسرب يمر دائماً بنطاق الاشتعال أثناء انتشاره، لذا نصمم على افتراض وجود الخليط.' },
    { s: 'triangle', f: ['spark', 'hot', 'static'], en: 'Electrical equipment ignites gas in three ways. Contacts and relays make sparks and arcs when they open. Lamps, motors and resistors get hot, and a surface hotter than the gas autoignition temperature ignites it without any spark. Plastics and flowing fluids build up static charge. Each Ex protection concept blocks one or more of these paths.',
      ar: 'تُشعل المعدات الكهربائية الغاز بثلاث طرق. نقاط التلامس والمرحلات تُحدث شرراً وأقواساً عند فتحها. المصابيح والمحركات والمقاومات تسخن، والسطح الأسخن من حرارة الاشتعال الذاتي للغاز يُشعله دون أي شرارة. والبلاستيك والسوائل المتدفقة تتراكم عليها شحنات ساكنة. كل مفهوم حماية Ex يسد طريقاً أو أكثر من هذه الطرق.' },
    { s: 'zones', f: ['legend'], en: 'Area classification maps how often gas is likely to be present. The process safety team draws it to IEC 60079-10-1 from the leak sources: vents, flanges, pump seals, sample points. The result is a drawing with three zones, and every piece of electrical equipment must be rated for the zone where it is installed.',
      ar: 'يرسم تصنيف المناطق خريطة لمدى تكرار وجود الغاز. يعدّه فريق سلامة العمليات وفق IEC 60079-10-1 انطلاقاً من مصادر التسرب: فتحات التنفيس، والشفاه، وموانع تسرب المضخات، ونقاط أخذ العينات. والنتيجة مخطط بثلاث مناطق، ويجب أن تكون كل معدة كهربائية مصنفة للمنطقة التي تُركّب فيها.' },
    { s: 'zones', f: ['z0', 'z1'], n: { z0: ['Zone 0: Ga equipment only', 'المنطقة 0: معدات Ga فقط'], z1: ['Zone 1: Gb or Ga', 'المنطقة 1: Gb أو Ga'] }, en: 'Inside the tank, above the liquid, vapour is there all the time: that is Zone 0, and only Ga equipment such as Ex ia instruments may go there. Around the vent, gas escapes every time the tank breathes, which is normal operation: that is Zone 1. Most of our control stations, LCSs and Ex DBs are certified Gb so they can go in Zone 1.',
      ar: 'داخل الخزان فوق السائل يوجد البخار طوال الوقت: هذه المنطقة 0، ولا يُسمح فيها إلا بمعدات Ga مثل أجهزة Ex ia. حول فتحة التنفيس يخرج الغاز كلما "تنفس" الخزان، وهذا تشغيل عادي: إنها المنطقة 1. ومعظم محطات التحكم والمحطات المحلية ولوحات Ex لدينا معتمدة بمستوى Gb لتُركّب في المنطقة 1.' },
    { s: 'zones', f: ['z2', 'pump', 'lcs'], n: { lcs: ['LCS rated Gb or Gc', 'محطة محلية بمستوى Gb أو Gc'] }, en: 'Zone 2 is the outer envelope, where gas appears only after a fault, such as a failed pump seal, and not for long. The motor\'s local control station sits beside the pump, inside the zone, so the operator can start and stop it while watching it. That is why every LCS is an Ex product.',
      ar: 'المنطقة 2 هي الغلاف الخارجي، حيث لا يظهر الغاز إلا بعد عطل، مثل تلف مانع تسرب المضخة، ولفترة قصيرة. تقف محطة التحكم المحلية للمحرك بجانب المضخة داخل المنطقة، ليشغلها المشغل ويوقفها وهو يراقبها. لهذا كل محطة تحكم محلية منتج Ex.' },
    { s: 'zones', f: ['safe', 'swg', 'tray'], en: 'The LV switchgear and MCC are not Ex-certified. They live in a substation in the safe area, or in a pressurised room, and feed the field equipment through cables on trays. When a client asks for "switchgear in Zone 2", the answer is usually a safe-area building, not an Ex switchboard.',
      ar: 'لوحات الجهد المنخفض ومراكز التحكم بالمحركات غير معتمدة Ex. مكانها محطة فرعية في المنطقة الآمنة أو غرفة مضغوطة، وتغذي المعدات الميدانية عبر كابلات على المجاري. وعندما يطلب العميل "لوحة في المنطقة 2" فالجواب عادة مبنى في منطقة آمنة، لا لوحة Ex.' },
    { s: 'groups', f: ['iia', 'iib', 'iic'], en: 'Gases differ in how easily a flame squeezes through a narrow gap, measured as the maximum experimental safe gap. Propane and methane are group IIA, ethylene is IIB, hydrogen and acetylene are IIC, the hardest. A flameproof enclosure for IIC needs tighter, longer flamepaths than one for IIA.',
      ar: 'تختلف الغازات في مدى سهولة مرور اللهب عبر فجوة ضيقة، ويُقاس ذلك بأقصى فجوة آمنة تجريبية. البروبان والميثان في المجموعة IIA، والإيثيلين في IIB، والهيدروجين والأسيتيلين في IIC وهي الأصعب. الغلاف المقاوم للهب لمجموعة IIC يحتاج مسارات لهب أضيق وأطول من غلاف IIA.' },
    { s: 'groups', f: ['cover'], en: 'Groups nest: IIC equipment may be used in IIB and IIA areas, but IIA equipment may not be used where hydrogen is present. Hydrogen units in refineries, and new hydrogen and ammonia projects in the Gulf, are where IIC becomes mandatory.',
      ar: 'المجموعات متداخلة: معدات IIC تصلح لمناطق IIB وIIA، لكن معدات IIA لا تصلح حيث يوجد الهيدروجين. وحدات الهيدروجين في المصافي، ومشاريع الهيدروجين والأمونيا الجديدة في الخليج، هي حيث يصبح IIC إلزامياً.' },
    { s: 'groups', f: ['thermo', 't3', 't4', 't6'], n: { t4: ['T4 = 135 °C', 'T4 = 135 °م'] }, en: 'The temperature class limits the hottest surface of the equipment at its maximum ambient. T1 allows 450 °C, T6 only 85 °C. The rule is simple: the T-class temperature must be below the autoignition temperature of every gas in the area. Many specifications ask for T4 or better as a safe default.',
      ar: 'تحدد فئة الحرارة أسخن سطح في المعدة عند أعلى حرارة محيطة. T1 تسمح بـ 450 °م، وT6 بـ 85 °م فقط. القاعدة بسيطة: يجب أن تكون حرارة الفئة أقل من حرارة الاشتعال الذاتي لكل غاز في المنطقة. وكثير من المواصفات تطلب T4 أو أفضل كخيار آمن.' },
    { s: 'groups', f: ['rule'], en: 'Example: diesel vapour ignites at about 210 °C, so T3 (200 °C) is enough. Carbon disulphide ignites near 90 °C and needs T6. Adding a lamp or a heater inside a station adds heat, and can push it out of its T-class, which is why every change needs a new heat check.',
      ar: 'مثال: بخار الديزل يشتعل عند نحو 210 °م، لذا تكفي T3 ‏(200 °م). أما ثاني كبريتيد الكربون فيشتعل قرب 90 °م ويحتاج T6. إضافة مصباح أو سخان داخل المحطة تضيف حرارة وقد تُخرجها من فئتها، ولهذا يحتاج كل تعديل إلى فحص حراري جديد.' },
    { s: 'concepts', f: ['d', 'flamepath'], en: 'Ex d, flameproof, accepts that gas gets inside. If it ignites, the heavy enclosure contains the explosion, and hot gas escapes only through long, narrow flamepaths that cool it below ignition. Never paint, gasket or damage a flamepath, and never leave a cover bolt out.',
      ar: 'Ex d، المقاوم للهب، يقبل دخول الغاز. فإذا اشتعل احتوى الغلاف الثقيل الانفجار، ولا يخرج الغاز الساخن إلا عبر مسارات لهب طويلة وضيقة تبرّده دون حرارة الاشتعال. لا تطلِ مسار اللهب ولا تضع فيه حشية ولا تخدشه، ولا تترك أي مسمار غطاء.' },
    { s: 'concepts', f: ['e', 'terms'], en: 'Ex e, increased safety, does not allow sparks at all. It uses only non-sparking parts such as terminals, with extra creepage and clearance distances and limited temperatures. An Ex de station combines both: an Ex e enclosure with small Ex d modules for the switch contacts.',
      ar: 'Ex e، الأمان المعزز، لا يسمح بالشرر أصلاً. يستخدم أجزاء لا تُحدث شرراً فقط مثل الأطراف، مع مسافات زحف وخلوص إضافية وحرارة محدودة. ومحطة Ex de تجمع الاثنين: غلاف Ex e مع وحدات Ex d صغيرة لنقاط التلامس.' },
    { s: 'concepts', f: ['i', 'barrier'], en: 'Ex i, intrinsic safety, limits voltage, current and power so that even a short circuit cannot ignite the gas. The barrier or isolator sits in the safe area; the field loop is wired in light blue. This is the only concept allowed for instruments in Zone 0.',
      ar: 'Ex i، الأمان الذاتي، يحد الجهد والتيار والقدرة بحيث لا تستطيع حتى دائرة القصر إشعال الغاز. الحاجز أو العازل في المنطقة الآمنة، وتُمدّ الدائرة الميدانية بكابلات زرقاء فاتحة. وهو المفهوم الوحيد المسموح للأجهزة في المنطقة 0.' },
    { s: 'concepts', f: ['p', 'purge'], en: 'Ex p, pressurisation, first purges the enclosure with clean air and then keeps it above outside pressure, so gas cannot enter. A purge controller switches off power if pressure is lost. It suits large panels, VFDs and analyser houses that cannot be made flameproof.',
      ar: 'Ex p، الضغط الموجب، يطهّر الغلاف أولاً بهواء نظيف ثم يبقيه أعلى من ضغط الخارج، فلا يدخل الغاز. وتفصل وحدة التطهير الكهرباء إذا فُقد الضغط. يناسب اللوحات الكبيرة ومغيرات السرعة وغرف المحللات التي لا يمكن جعلها مقاومة للهب.' },
    { s: 'marking', f: ['ex', 'db', 'eb'], en: 'Every certified product carries a marking. Read it left to right. "Ex" says it is explosion protected. "db eb" lists the concepts and their level: flameproof operators inside an increased-safety enclosure, both at level b.',
      ar: 'كل منتج معتمد يحمل علامة. اقرأها من اليسار إلى اليمين. "Ex" تعني أنه محمي من الانفجار. و"db eb" تسرد المفاهيم ومستواها: مشغلات مقاومة للهب داخل غلاف أمان معزز، وكلاهما بالمستوى b.' },
    { s: 'marking', f: ['iic', 't6', 'gb'], en: 'IIC is the gas group, so it suits hydrogen and therefore every other gas. T6 means no surface above 85 °C. Gb is the equipment protection level: high, suitable for Zone 1 and Zone 2. When you check an RFQ, compare each of these against the area classification of each tag.',
      ar: 'IIC هي مجموعة الغاز، فتناسب الهيدروجين وبالتالي كل غاز آخر. T6 تعني لا سطح أعلى من 85 °م. وGb مستوى حماية المعدة: عالٍ، مناسب للمنطقتين 1 و2. عند مراجعة طلب عرض سعر قارن كلاً منها مع تصنيف منطقة كل رقم وسم.' },
    { s: 'marking', f: ['cert', 'ta', 'ip'], en: 'Below the marking: the certificate number, which you must check on the IECEx website or the ATEX certificate; the ambient range, where Gulf projects often need +55 °C or +60 °C; and the IP rating against dust and water jets. A product that matches everything but Ta is still non-compliant.',
      ar: 'تحت العلامة: رقم الشهادة، ويجب التحقق منه على موقع IECEx أو في شهادة ATEX؛ ونطاق الحرارة المحيطة، وكثيراً ما تحتاج مشاريع الخليج +55 °م أو +60 °م؛ وتصنيف IP ضد الغبار ونفثات الماء. المنتج الذي يطابق كل شيء عدا Ta يبقى غير مطابق.' },
  ],
}
