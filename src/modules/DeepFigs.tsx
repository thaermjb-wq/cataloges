import type { ReactNode } from 'react'
import type { Fig } from '../content/deep'
import { useLang } from '../i18n'

// Our own schematic teaching diagrams for the in-depth library (drawn here, not copied from any book).
// Each is a simplified sketch: proportions are illustrative, not to scale.
type L = (en: string, ar: string) => string
const ACC = 'var(--acc)', INK = 'var(--ink)', MUT = 'var(--mut)', LINE = 'var(--line)', CARD = 'var(--card)', S1 = 'var(--s1)'
const GAS = '#e8b04a', OIL = '#7a5530', WAT = '#3d86c6', HOT = '#d9472b'

function T({ x, y, c, s = 12, a = 'middle', w = 600 }: { x: number; y: number; c: string; s?: number; a?: 'start' | 'middle' | 'end'; w?: number }) {
  return <text x={x} y={y} fontSize={s} fontWeight={w} textAnchor={a} fill={INK} style={{ fontFamily: 'Barlow,system-ui,sans-serif' }}>{c}</text>
}
function B({ x, y, w, h, c, f = CARD, s = INK, r = 6, tc }: { x: number; y: number; w: number; h: number; c?: string; f?: string; s?: string; r?: number; tc?: string }) {
  return <g><rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={s} strokeWidth={1.5} />{c && <text x={x + w / 2} y={y + h / 2 + 4} fontSize={11.5} fontWeight={600} textAnchor="middle" fill={tc ?? INK} style={{ fontFamily: 'Barlow,system-ui,sans-serif' }}>{c}</text>}</g>
}
const Ar = ({ x1, y1, x2, y2, c = INK, d }: { x1: number; y1: number; x2: number; y2: number; c?: string; d?: boolean }) =>
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={2} markerEnd="url(#dfa)" strokeDasharray={d ? '5 4' : undefined} />

export function draw(f: Fig, L: L): ReactNode {
  switch (f) {
    case 'tree': return <g>
      <rect x={60} y={226} width={400} height={8} fill={MUT} opacity={.4} />
      <B x={200} y={196} w={120} h={30} c={L('Casing head', 'رأس التغليف')} f={S1} />
      <B x={210} y={166} w={100} h={30} c={L('Tubing head', 'رأس الأنابيب')} f={S1} />
      <B x={240} y={136} w={40} h={30} c="" f={HOT} /><T x={290} y={156} c={L('Lower master valve', 'الصمام الرئيسي السفلي')} a="start" />
      <B x={240} y={106} w={40} h={30} c="" f={HOT} /><T x={290} y={126} c={L('Upper master valve (actuated)', 'الصمام الرئيسي العلوي (مشغّل)')} a="start" />
      <B x={240} y={76} w={40} h={30} c="" f={S1} /><B x={280} y={80} w={70} h={22} c="" f={S1} /><B x={350} y={76} w={26} h={30} c="" f={HOT} />
      <B x={376} y={82} w={60} h={18} c={L('Choke', 'الخانق')} f={CARD} /><Ar x1={436} y1={91} x2={480} y2={91} c={OIL} />
      <T x={360} y={68} c={L('Wing valve', 'صمام الجناح')} />
      <B x={240} y={46} w={40} h={30} c="" f={S1} /><T x={232} y={66} c={L('Swab valve', 'صمام المسح')} a="end" />
      <B x={244} y={24} w={32} h={22} c="" f={MUT} /><T x={232} y={38} c={L('Tree cap / gauge', 'غطاء الشجرة / مقياس')} a="end" />
      <rect x={254} y={234} width={12} height={20} fill={OIL} /><T x={200} y={252} c={L('Tubing to reservoir', 'الأنابيب إلى المكمن')} a="end" s={11} />
      <T x={120} y={190} c={L('Wellhead', 'رأس البئر')} a="end" /><T x={120} y={120} c={L('Christmas tree', 'شجرة الإنتاج')} a="end" />
      <line x1={128} y1={170} x2={128} y2={226} stroke={ACC} strokeWidth={3} /><line x1={128} y1={30} x2={128} y2={164} stroke={INK} strokeWidth={3} />
    </g>
    case 'sep3': return <g>
      <rect x={70} y={70} width={360} height={120} rx={60} fill={S1} stroke={INK} strokeWidth={2} />
      <path d="M130 70 H370 A60 60 0 0 1 400 82 V110 H100 V82 A60 60 0 0 1 130 70Z" fill={GAS} opacity={.35} />
      <rect x={100} y={110} width={300} height={34} fill={OIL} opacity={.55} /><path d="M88 144 H412 V160 A60 60 0 0 1 380 190 H120 A60 60 0 0 1 88 160Z" fill={WAT} opacity={.5} />
      <line x1={330} y1={100} x2={330} y2={190} stroke={INK} strokeWidth={3} /><T x={330} y={210} c={L('Weir', 'الهدار')} />
      <rect x={120} y={84} width={20} height={70} fill={CARD} stroke={INK} /><T x={130} y={60} c={L('Inlet device', 'جهاز المدخل')} />
      <rect x={360} y={74} width={30} height={16} fill={CARD} stroke={INK} /><T x={390} y={60} c={L('Mist extractor', 'مزيل الرذاذ')} />
      <Ar x1={20} y1={110} x2={70} y2={110} /><T x={30} y={100} c={L('Well fluid', 'مائع البئر')} a="start" s={11} />
      <Ar x1={420} y1={78} x2={500} y2={50} c={GAS} /><T x={500} y={42} c={L('Gas', 'الغاز')} a="end" />
      <Ar x1={360} y1={190} x2={360} y2={240} c={OIL} /><T x={372} y={240} c={L('Oil', 'الزيت')} a="start" />
      <Ar x1={200} y1={190} x2={200} y2={240} c={WAT} /><T x={212} y={240} c={L('Water', 'الماء')} a="start" />
      <T x={250} y={104} c={L('gas', 'غاز')} w={400} /><T x={220} y={132} c={L('oil', 'زيت')} w={400} /><T x={220} y={170} c={L('water', 'ماء')} w={400} />
    </g>
    case 'stages': return <g>
      {[[L('HP separator', 'فاصل الضغط العالي'), L('~30–50 bar', '~30–50 بار')], [L('MP separator', 'فاصل الضغط المتوسط'), L('~10 bar', '~10 بار')], [L('LP / flash drum', 'الضغط المنخفض / الوميض'), L('~1–2 bar', '~1–2 بار')], [L('Electrostatic coalescer', 'المُجمّع الكهروستاتيكي'), L('water to ~0.1 %', 'الماء إلى ~0.1 %')]].map(([a, b], i) => <g key={i}>
        <rect x={20 + i * 125} y={90} width={100} height={60} rx={28} fill={S1} stroke={INK} strokeWidth={1.5} />
        <T x={70 + i * 125} y={78} c={a} s={11} /><T x={70 + i * 125} y={125} c={b} s={11} w={500} />
        {i < 3 && <Ar x1={120 + i * 125} y1={130} x2={143 + i * 125} y2={130} c={OIL} />}
        {i < 3 && <Ar x1={70 + i * 125} y1={90} x2={70 + i * 125} y2={40} c={GAS} />}
      </g>)}
      <line x1={70} y1={36} x2={320} y2={36} stroke={GAS} strokeWidth={2} /><T x={195} y={26} c={L('Gas to compression / gas plant', 'الغاز إلى الضغط / معمل الغاز')} />
      <Ar x1={445} y1={150} x2={445} y2={200} c={OIL} /><T x={445} y={218} c={L('Stabilised crude to storage', 'خام مستقر إلى التخزين')} />
      <T x={260} y={250} c={L('Pressure drops step by step; each step flashes off more gas', 'ينخفض الضغط خطوة بخطوة؛ كل خطوة تطلق مزيدًا من الغاز')} s={11} w={500} />
    </g>
    case 'gasplant': return <g>
      {[L('Inlet / slug catcher', 'المدخل / ماسك الدفعات'), L('Acid gas removal (amine)', 'إزالة الغاز الحمضي (أمين)'), L('Dehydration (TEG / sieve)', 'التجفيف (TEG / المناخل)'), L('NGL recovery (cold)', 'استخلاص سوائل الغاز (تبريد)'), L('Fractionation', 'التجزئة'), L('Sales gas compression', 'ضغط غاز البيع')].map((s, i) => {
        const x = 12 + (i % 3) * 170, y = i < 3 ? 50 : 160
        return <g key={i}><B x={x} y={y} w={150} h={44} c={s} f={i === 1 ? '#f2d6cf' : i === 3 ? '#d6e6f4' : S1} tc="#15181b" />
          {i % 3 < 2 && <Ar x1={x + 150} y1={y + 22} x2={x + 168} y2={y + 22} />}</g>
      })}
      <path d="M432 94 V128 H87 V158" fill="none" stroke={INK} strokeWidth={2} markerEnd="url(#dfa)" />
      <T x={87} y={34} c={L('Raw gas', 'الغاز الخام')} /><T x={257} y={34} c={L('→ H2S, CO2 to sulphur unit', '← H2S وCO2 إلى وحدة الكبريت')} s={11} w={500} />
      <T x={257} y={222} c={L('ethane · propane · butane · condensate', 'إيثان · بروبان · بيوتان · مكثفات')} s={11} w={500} /><T x={432} y={222} c={L('to pipeline', 'إلى الأنبوب')} s={11} w={500} />
    </g>
    case 'tanks': return <g>
      {[[L('Fixed cone roof', 'سقف مخروطي ثابت'), 'cone'], [L('External floating roof', 'سقف عائم خارجي'), 'efr'], [L('Internal floating roof', 'سقف عائم داخلي'), 'ifr'], [L('Pressure sphere', 'كرة ضغط'), 'sph']].map(([n, k], i) => {
        const x = 20 + i * 125
        return <g key={i}>
          {k === 'sph' ? <><circle cx={x + 50} cy={130} r={50} fill={S1} stroke={INK} strokeWidth={1.5} />{[x + 18, x + 50, x + 82].map(l => <line key={l} x1={l} y1={160} x2={l} y2={205} stroke={INK} strokeWidth={2} />)}</>
            : <><rect x={x} y={100} width={100} height={105} fill={S1} stroke={INK} strokeWidth={1.5} />
              <rect x={x + 1} y={145} width={98} height={59} fill={OIL} opacity={.4} />
              {k === 'cone' && <path d={`M${x} 100 L${x + 50} 82 L${x + 100} 100`} fill={S1} stroke={INK} strokeWidth={1.5} />}
              {k === 'efr' && <rect x={x + 4} y={139} width={92} height={7} fill={ACC} />}
              {k === 'ifr' && <><path d={`M${x} 100 Q${x + 50} 76 ${x + 100} 100`} fill={S1} stroke={INK} strokeWidth={1.5} /><rect x={x + 4} y={139} width={92} height={6} fill={ACC} /></>}</>}
          <T x={x + 50} y={226} c={n} s={11} />
        </g>
      })}
      <rect x={10} y={205} width={500} height={4} fill={MUT} /><T x={260} y={40} c={L('Floating roofs ride on the liquid and cut vapour losses; spheres hold LPG under pressure', 'الأسقف العائمة تطفو على السائل وتقلل فقد البخار؛ الكرات تحفظ غاز البترول المسال تحت الضغط')} s={11} w={500} />
      <T x={260} y={252} c={L('All sit inside a bund wall sized for the largest tank', 'كلها داخل جدار حاجز مُحجّم لأكبر خزان')} s={11} w={500} />
    </g>
    case 'refinery': return <g>
      <B x={14} y={110} w={70} h={40} c={L('Crude', 'الخام')} f={OIL} tc="#fff" /><Ar x1={84} y1={130} x2={104} y2={130} />
      <rect x={106} y={40} width={40} height={180} rx={18} fill={S1} stroke={INK} strokeWidth={1.5} /><T x={126} y={234} c={L('CDU', 'التقطير الجوي')} s={11} />
      {[[L('LPG / gas', 'غاز البترول / غاز'), 52], [L('Naphtha', 'النافثا'), 82], [L('Kerosene / jet', 'الكيروسين / الطائرات'), 112], [L('Diesel', 'الديزل'), 142], [L('Residue', 'المتبقي'), 200]].map(([n, y]) => <g key={n as string}><Ar x1={146} y1={y as number} x2={180} y2={y as number} /><T x={184} y={(y as number) + 4} c={n as string} a="start" s={11} /></g>)}
      {[[L('Reformer / isomerisation', 'المُصلح / الأزمرة'), 70, L('gasoline', 'البنزين')], [L('Hydrotreaters', 'المعالجة بالهيدروجين'), 120, L('low-S fuels', 'منخفض الكبريت')], [L('Vacuum + cracking / coking', 'التفريغ + التكسير / التفحيم'), 188, L('more light', 'خفيف أكثر')]].map(([n, y, o]) => <g key={n as string}>
        <B x={270} y={(y as number) - 16} w={160} h={34} c={n as string} f={S1} /><Ar x1={430} y1={y as number} x2={450} y2={y as number} /><T x={454} y={(y as number) + 4} c={o as string} a="start" s={10} w={500} /></g>)}
      <T x={160} y={22} c={L('Separation → conversion → treating → blending', 'الفصل ← التحويل ← المعالجة ← الخلط')} s={12} />
    </g>
    case 'offshore': return <g>
      <rect x={0} y={150} width={520} height={110} fill={WAT} opacity={.25} /><line x1={0} y1={150} x2={520} y2={150} stroke={WAT} strokeWidth={2} />
      <rect x={0} y={245} width={520} height={15} fill={MUT} opacity={.4} />
      {[[L('Fixed jacket', 'منصة ثابتة'), 40, 'j'], [L('Jack-up', 'منصة رافعة'), 140, 'ju'], [L('Semi-sub', 'شبه غاطسة'), 250, 's'], [L('FPSO', 'وحدة FPSO'), 380, 'f']].map(([n, x, k]) => {
        const X = x as number
        return <g key={n as string}>
          {k === 'j' && <><path d={`M${X + 10} 245 L${X + 22} 120 M${X + 70} 245 L${X + 58} 120 M${X + 14} 200 L${X + 66} 160 M${X + 66} 200 L${X + 14} 160`} stroke={INK} strokeWidth={2} fill="none" /><B x={X} y={96} w={80} h={24} f={S1} /></>}
          {k === 'ju' && <>{[X + 8, X + 70].map(l => <line key={l} x1={l} y1={60} x2={l} y2={245} stroke={INK} strokeWidth={3} />)}<B x={X} y={100} w={80} h={22} f={S1} /></>}
          {k === 's' && <><B x={X} y={160} w={90} h={18} f={S1} /><line x1={X + 15} y1={160} x2={X + 15} y2={110} stroke={INK} strokeWidth={4} /><line x1={X + 75} y1={160} x2={X + 75} y2={110} stroke={INK} strokeWidth={4} /><B x={X} y={92} w={90} h={20} f={S1} /><path d={`M${X} 178 L${X - 30} 245 M${X + 90} 178 L${X + 120} 245`} stroke={MUT} strokeDasharray="4 3" /></>}
          {k === 'f' && <><path d={`M${X} 140 H${X + 130} L${X + 120} 162 H${X + 8}Z`} fill={S1} stroke={INK} strokeWidth={1.5} /><B x={X + 20} y={124} w={40} h={16} f={CARD} /><B x={X + 66} y={124} w={40} h={16} f={CARD} /><line x1={X + 20} y1={162} x2={X + 20} y2={245} stroke={MUT} strokeDasharray="4 3" /></>}
          <T x={X + 45 + (k === 'f' ? 20 : 0)} y={50} c={n as string} s={12} />
        </g>
      })}
      <T x={60} y={268} c={L('shallow', 'ضحل')} s={10} w={500} /><T x={460} y={268} c={L('deep water →', 'مياه عميقة ←')} s={10} w={500} />
    </g>
    case 'triangle': return <g>
      <path d="M260 30 L420 220 L100 220Z" fill={S1} stroke={INK} strokeWidth={2} />
      <T x={260} y={140} c={L('Explosion', 'الانفجار')} s={14} /><T x={260} y={158} c={L('needs all three', 'يحتاج الثلاثة')} s={11} w={500} />
      <T x={150} y={110} c={L('Fuel', 'الوقود')} a="end" s={13} /><T x={150} y={126} c={L('gas · vapour · dust', 'غاز · بخار · غبار')} a="end" s={10} w={500} />
      <T x={370} y={110} c={L('Oxygen', 'الأكسجين')} a="start" s={13} /><T x={370} y={126} c={L('air ~21 %', 'الهواء ~21 %')} a="start" s={10} w={500} />
      <rect x={160} y={214} width={200} height={14} fill={ACC} /><T x={260} y={248} c={L('Ignition source: Ex equipment removes this side', 'مصدر الاشتعال: معدات Ex تزيل هذا الضلع')} s={12} />
      <rect x={40} y={20} width={14} height={60} fill="none" stroke={INK} /><rect x={41} y={46} width={12} height={8} fill={HOT} /><T x={60} y={32} c="UEL" a="start" s={10} /><T x={60} y={58} c={L('burns', 'يحترق')} a="start" s={10} /><T x={60} y={84} c="LEL" a="start" s={10} />
    </g>
    case 'zones': return <g>
      <rect x={120} y={80} width={140} height={150} fill={S1} stroke={INK} strokeWidth={1.5} /><T x={190} y={250} c={L('Fixed-roof tank', 'خزان بسقف ثابت')} s={11} />
      <rect x={121} y={81} width={138} height={60} fill="#d9472b" opacity={.55} /><T x={190} y={115} c={L('Zone 0', 'المنطقة 0')} />
      <path d="M190 80 V60" stroke={INK} strokeWidth={3} /><circle cx={190} cy={58} r={40} fill="#e8892b" opacity={.45} /><T x={190} y={52} c={L('Zone 1', 'المنطقة 1')} />
      <path d="M60 230 V40 Q60 10 100 10 H300 Q340 10 340 40 V230Z" fill="#e8c34a" opacity={.25} stroke="#c9a12a" strokeDasharray="6 4" /><T x={320} y={200} c={L('Zone 2', 'المنطقة 2')} a="end" />
      <T x={430} y={60} c={L('Vent: primary release', 'فتحة: انطلاق أولي')} s={11} /><T x={430} y={110} c={L('Vapour space: continuous', 'الحيز البخاري: مستمر')} s={11} />
      <T x={430} y={160} c={L('Around it: secondary', 'حوله: ثانوي')} s={11} /><T x={430} y={210} c={L('Extents come from the study', 'الامتدادات من الدراسة')} s={11} w={500} />
    </g>
    case 'groups': return <g>
      {[['IIA', L('methane, propane', 'ميثان، بروبان'), '~0.9+ mm', 60], ['IIB', L('ethylene, H2S', 'إيثيلين، H2S'), '0.5–0.9 mm', 40], ['IIC', L('hydrogen, acetylene', 'هيدروجين، أسيتيلين'), '<0.5 mm', 18]].map(([g, e, m, gap], i) => <g key={g as string}>
        <B x={20} y={30 + i * 72} w={60} h={50} c={g as string} f={i === 2 ? HOT : S1} tc={i === 2 ? '#fff' : undefined} />
        <rect x={100} y={40 + i * 72} width={80} height={30} fill={MUT} /><rect x={100 + 80 + (gap as number) / 3} y={40 + i * 72} width={100 - (gap as number) / 3} height={30} fill={MUT} />
        <T x={300} y={60 + i * 72} c={`MESG ${m}`} a="start" s={11} /><T x={400} y={60 + i * 72} c={e as string} a="start" s={11} w={500} />
      </g>)}
      <T x={260} y={250} c={L('Narrower safe gap = more sensitive gas; IIC equipment also covers IIB and IIA', 'فجوة آمنة أضيق = غاز أكثر حساسية؛ معدات IIC تغطي IIB وIIA أيضًا')} s={11} w={500} />
    </g>
    case 'marking': return <g>
      {[['Ex', L('protected', 'محمي')], ['db eb', L('type + level', 'النوع + المستوى')], ['IIC', L('gas group', 'مجموعة الغاز')], ['T6', L('temp. class', 'فئة الحرارة')], ['Gb', L('EPL → Zone 1', 'المستوى ← المنطقة 1')]].map(([a, b], i) => <g key={a as string}>
        <B x={20 + i * 98} y={70} w={88} h={50} c={a as string} f={i % 2 ? S1 : CARD} /><line x1={64 + i * 98} y1={120} x2={64 + i * 98} y2={146} stroke={ACC} strokeWidth={2} /><T x={64 + i * 98} y={164} c={b as string} s={11} />
      </g>)}
      <T x={260} y={40} c={L('Reading an IECEx marking, left to right', 'قراءة تعليم IECEx من اليسار إلى اليمين')} s={13} />
      <T x={260} y={214} c={L('Certificate … X = conditions of use · … U = component only', 'الشهادة … X = شروط استخدام · … U = مكوّن فقط')} s={11} w={500} />
      <T x={260} y={236} c={L('T1 450 · T2 300 · T3 200 · T4 135 · T5 100 · T6 85 °C', 'T1 ‏450 · T2 ‏300 · T3 ‏200 · T4 ‏135 · T5 ‏100 · T6 ‏85 °م')} s={11} w={500} />
    </g>
    case 'flamepath': return <g>
      <rect x={80} y={60} width={240} height={150} fill={S1} stroke={INK} strokeWidth={6} /><rect x={74} y={52} width={252} height={14} fill={MUT} />
      <circle cx={200} cy={140} r={36} fill={HOT} opacity={.6} /><T x={200} y={144} c={L('internal explosion', 'انفجار داخلي')} s={11} />
      <path d="M326 59 H380" stroke={HOT} strokeWidth={2} markerEnd="url(#dfa)" /><T x={392} y={52} c={L('cooled gas', 'غاز مُبرّد')} a="start" s={11} />
      <T x={200} y={40} c={L('Flamepath: long, narrow machined gap (cover joint)', 'مسار اللهب: فجوة طويلة ضيقة مشغولة (وصلة الغطاء)')} s={11} />
      <rect x={300} y={210} width={20} height={30} fill={MUT} /><T x={340} y={232} c={L('certified Ex d gland / stopper', 'جلبة Ex d معتمدة / سدادة')} a="start" s={11} />
      <T x={260} y={262} c={L('Holds the pressure (routine test ~1.5 × reference); never paint or drill on site', 'يتحمل الضغط (الاختبار الروتيني ~1.5 × المرجع)؛ لا طلاء ولا ثقب في الموقع')} s={11} w={500} />
    </g>
    case 'isloop': return <g>
      <line x1={250} y1={20} x2={250} y2={240} stroke={ACC} strokeWidth={2} strokeDasharray="6 4" />
      <T x={130} y={30} c={L('Safe area', 'المنطقة الآمنة')} s={13} /><T x={380} y={30} c={L('Hazardous area', 'المنطقة الخطرة')} s={13} />
      <B x={30} y={100} w={80} h={50} c={L('DCS / PLC', 'نظام التحكم')} f={S1} /><B x={140} y={95} w={90} h={60} c={L('Isolator [Ex ia]', 'عازل [Ex ia]')} f="#d6e6f4" tc="#15181b" />
      <Ar x1={110} y1={125} x2={138} y2={125} />
      <path d="M230 115 H400 M230 135 H400" stroke={WAT} strokeWidth={3} /><T x={320} y={105} c={L('IS cable (Ccable, Lcable)', 'كابل أمان ذاتي (Ccable، Lcable)')} s={11} />
      <B x={400} y={95} w={90} h={60} c={L('Transmitter Ex ia', 'مرسل Ex ia')} f={S1} />
      <T x={260} y={200} c="Uo ≤ Ui · Io ≤ Ii · Po ≤ Pi" s={12} /><T x={260} y={222} c="Co ≥ Ci + Ccable · Lo ≥ Li + Lcable" s={12} />
    </g>
    case 'protect': return <g>
      {[['Ex d', L('contain', 'احتواء'), HOT], ['Ex e', L('no sparks', 'لا شرر'), ACC], ['Ex i', L('low energy', 'طاقة منخفضة'), WAT], ['Ex p', L('keep gas out', 'منع الغاز'), '#4a9a5b'], ['Ex m', L('encapsulate', 'تغليف'), MUT], ['Ex t', L('dust-tight', 'مانع للغبار'), OIL]].map(([a, b, c], i) => {
        const x = 20 + (i % 3) * 165, y = i < 3 ? 40 : 140
        return <g key={a as string}><rect x={x} y={y} width={150} height={80} rx={10} fill={CARD} stroke={c as string} strokeWidth={3} /><T x={x + 75} y={y + 34} c={a as string} s={18} /><T x={x + 75} y={y + 58} c={b as string} s={12} w={500} /></g>
      })}
      <T x={260} y={248} c={L('Ex de = sparking parts in small Ex d chambers inside an Ex e box', 'Ex de = الأجزاء المُشرّرة في حجرات Ex d صغيرة داخل صندوق Ex e')} s={11} w={500} />
    </g>
    case 'gland': return <g>
      <rect x={20} y={60} width={120} height={140} fill={S1} stroke={INK} strokeWidth={4} /><T x={80} y={52} c={L('Enclosure wall', 'جدار الغلاف')} s={11} />
      <rect x={140} y={110} width={30} height={40} fill={MUT} /><rect x={170} y={100} width={80} height={60} fill="#c9a96a" stroke={INK} /><rect x={250} y={106} width={60} height={48} fill="#c9a96a" stroke={INK} />
      <rect x={190} y={112} width={40} height={36} fill={HOT} opacity={.55} /><T x={210} y={186} c={L('compound around cores', 'مادة حول القلوب')} s={10} w={500} />
      <rect x={310} y={116} width={190} height={28} fill="#333" /><rect x={310} y={113} width={60} height={4} fill="#b88a3a" /><T x={400} y={104} c={L('armoured cable', 'كابل مسلح')} s={11} />
      <path d="M150 112 V60" stroke={INK} /><T x={160} y={56} c={L('thread', 'اللولب')} a="start" s={10} />
      <T x={280} y={90} c={L('armour clamp + earth tag', 'مشبك التسليح + نتوء التأريض')} s={10} w={500} />
      <T x={260} y={232} c={L('Ex d barrier gland: the seal is poured, not just squeezed', 'جلبة Ex d حاجزة: السد مصبوب لا مضغوط فقط')} s={12} />
    </g>
    case 'inspect': return <g>
      {[['V', L('Visual', 'بصري'), L('no tools · live', 'دون أدوات · يعمل')], ['C', L('Close', 'قريب'), L('access + simple tools', 'وصول + أدوات بسيطة')], ['D', L('Detailed', 'تفصيلي'), L('opened · isolated', 'مفتوح · معزول')]].map(([a, b, c], i) => <g key={a as string}>
        <circle cx={90 + i * 170} cy={100} r={44} fill={CARD} stroke={[ACC, '#e8892b', HOT][i]} strokeWidth={4} /><T x={90 + i * 170} y={108} c={a as string} s={26} />
        <T x={90 + i * 170} y={168} c={b as string} s={13} /><T x={90 + i * 170} y={188} c={c as string} s={11} w={500} />
        {i < 2 && <Ar x1={136 + i * 170} y1={100} x2={212 + i * 170} y2={100} />}
      </g>)}
      <T x={260} y={238} c={L('Initial (always detailed) · periodic (≤ 3 yr typical) · sample', 'أولي (تفصيلي دائمًا) · دوري (≤ 3 سنوات عادة) · عيني')} s={11} w={500} />
    </g>
    case 'divzone': return <g>
      <T x={130} y={30} c="IEC / ATEX" s={14} /><T x={390} y={30} c="NEC / CEC" s={14} />
      <B x={40} y={50} w={180} h={40} c={L('Zone 0', 'المنطقة 0')} f="#f2c3b8" tc="#15181b" /><B x={40} y={95} w={180} h={40} c={L('Zone 1', 'المنطقة 1')} f="#f6d7b3" tc="#15181b" /><B x={40} y={140} w={180} h={40} c={L('Zone 2', 'المنطقة 2')} f="#f6ebc0" tc="#15181b" />
      <B x={300} y={50} w={180} h={85} c={L('Class I, Division 1', 'الفئة I، القسم 1')} f="#f4cdb6" tc="#15181b" /><B x={300} y={140} w={180} h={40} c={L('Class I, Division 2', 'الفئة I، القسم 2')} f="#f6ebc0" tc="#15181b" />
      <Ar x1={220} y1={92} x2={298} y2={92} /><Ar x1={220} y1={160} x2={298} y2={160} />
      <T x={260} y={214} c="IIC ≈ A + B · IIB ≈ C · IIA ≈ D" s={13} /><T x={260} y={238} c={L('Seal within 18 in of arcing enclosures (conduit)', 'مانع ضمن 18 بوصة من الأغلفة المُقوِّسة (الأنابيب)')} s={11} w={500} />
    </g>
    case 'trayspan': return <g>
      {[60, 220, 380].map(x => <g key={x}><rect x={x - 4} y={60} width={8} height={160} fill={MUT} /><rect x={x - 30} y={120} width={60} height={8} fill={INK} /></g>)}
      <rect x={20} y={104} width={480} height={16} fill={S1} stroke={INK} /><path d="M20 112 Q140 128 220 112 Q300 128 380 112 Q440 124 500 112" stroke={ACC} strokeWidth={2} fill="none" strokeDasharray="5 4" />
      <rect x={256} y={100} width={10} height={24} fill={HOT} /><T x={261} y={92} c={L('joint ≈ ¼ span', 'وصلة ≈ ربع البحر')} s={11} />
      <path d="M60 150 H220" stroke={INK} markerEnd="url(#dfa)" markerStart="url(#dfa)" /><T x={140} y={168} c={L('support span', 'بحر الدعم')} s={11} />
      <rect x={440} y={100} width={14} height={24} fill="none" stroke={ACC} strokeWidth={2} /><T x={447} y={92} c={L('expansion joint + bond', 'وصلة تمدد + ربط')} s={10} />
      <T x={260} y={246} c={L('Load ≤ SWL for that span · tray is not a walkway', 'الحمل ≤ الحمل الآمن لذلك البحر · الصينية ليست ممرًا')} s={12} />
    </g>
    case 'traytest': return <g>
      {[[L('Single span, no joint', 'بحر واحد بلا وصلة'), []], [L('Joints at supports', 'وصلات عند الدعامات'), [0, 1]], [L('Joints in the span (worst case)', 'وصلات داخل البحر (الأسوأ)'), [0.5, 1.5]]].map(([n, j], i) => {
        const y = 40 + i * 72, sup = i === 0 ? [40, 240] : [40, 160, 280]
        return <g key={i}><rect x={30} y={y} width={i === 0 ? 220 : 260} height={10} fill={S1} stroke={INK} />
          {sup.map(x => <path key={x} d={`M${x} ${y + 10} l-8 14 h16z`} fill={MUT} />)}
          {(j as number[]).map(k => <rect key={k} x={40 + k * 120 - 4} y={y - 4} width={8} height={18} fill={HOT} />)}
          {[60, 90, 120, 150, 180, 210].map(x => <path key={x} d={`M${x} ${y - 20} V${y - 2}`} stroke={WAT} markerEnd="url(#dfa)" />)}
          <T x={310} y={y + 9} c={n as string} a="start" s={12} /></g>
      })}
      <T x={260} y={258} c={L('IEC 61537: compare SWL figures tested the same way', 'IEC 61537: قارن أرقام الحمل الآمن المختبرة بالطريقة نفسها')} s={11} w={500} />
    </g>
    case 'traytypes': return <g>
      {[[L('Ladder', 'سلم'), 'lad'], [L('Ventilated trough', 'حوض مهوّى'), 'vt'], [L('Solid trough + cover', 'حوض مصمت + غطاء'), 'sol'], [L('Wire basket', 'سلة شبكية'), 'wb'], [L('Centre rail', 'قضيب مركزي'), 'cr'], [L('I-beam ladder', 'سلم بمقطع I'), 'ib'], [L('Channel', 'قناة'), 'ch'], [L('GRP ladder', 'سلم ألياف زجاجية'), 'grp']].map(([n, k], i) => {
        const x = 18 + (i % 4) * 126, y = i < 4 ? 40 : 150, c = k === 'grp' ? '#e8c34a' : '#b7c0c7'
        return <g key={k as string}>
          {k === 'lad' || k === 'grp' ? <><path d={`M${x} ${y + 50} l20 -14 h72 l-20 14z`} fill="none" />{[0, 1, 2, 3, 4].map(r => <line key={r} x1={x + 8 + r * 16} y1={y + 50 - 2} x2={x + 26 + r * 16} y2={y + 36 + 2} stroke={c} strokeWidth={4} />)}<line x1={x} y1={y + 50} x2={x + 72} y2={y + 50} stroke={INK} strokeWidth={3} /><line x1={x + 20} y1={y + 36} x2={x + 92} y2={y + 36} stroke={INK} strokeWidth={3} /><line x1={x} y1={y + 50} x2={x} y2={y + 40} stroke={INK} strokeWidth={3} /></>
          : k === 'ib' ? <><path d={`M${x} ${y + 30} h72 M${x + 36 - 36} ${y + 54} h72 M${x} ${y + 30} v24 M${x + 72} ${y + 30} v24`} stroke={INK} strokeWidth={2} />{[0, 1, 2, 3].map(r => <line key={r} x1={x + 8 + r * 18} y1={y + 40} x2={x + 20 + r * 18} y2={y + 40} stroke={c} strokeWidth={5} />)}<path d={`M${x + 80} ${y + 28} h16 M${x + 88} ${y + 28} v26 M${x + 80} ${y + 54} h16`} stroke={ACC} strokeWidth={3} /></>
          : k === 'wb' ? <>{[0, 1, 2, 3, 4, 5].map(r => <line key={r} x1={x + r * 14} y1={y + 24} x2={x + r * 14 + 14} y2={y + 60} stroke={INK} />)}<path d={`M${x} ${y + 24} L${x + 14} ${y + 60} H${x + 84} L${x + 70} ${y + 24}`} fill="none" stroke={INK} strokeWidth={1.5} /><line x1={x + 7} y1={y + 42} x2={x + 77} y2={y + 42} stroke={INK} /></>
          : k === 'cr' ? <><line x1={x + 46} y1={y + 20} x2={x + 46} y2={y + 64} stroke={INK} strokeWidth={4} />{[0, 1, 2].map(r => <path key={r} d={`M${x + 10} ${y + 30 + r * 12} H${x + 82}`} stroke={c} strokeWidth={4} />)}</>
          : k === 'ch' ? <path d={`M${x + 20} ${y + 30} v22 h50 v-22`} fill="none" stroke={INK} strokeWidth={4} />
          : <><path d={`M${x} ${y + 22} v36 h90 v-36`} fill={k === 'sol' ? S1 : 'none'} stroke={INK} strokeWidth={3} />{k === 'vt' && [0, 1, 2, 3, 4].map(r => <rect key={r} x={x + 8 + r * 16} y={y + 52} width={8} height={4} fill={INK} />)}{k === 'sol' && <path d={`M${x - 4} ${y + 22} L${x + 45} ${y + 10} L${x + 94} ${y + 22}`} fill="none" stroke={ACC} strokeWidth={2.5} />}</>}
          <T x={x + 46} y={y + 84} c={n as string} s={11} />
        </g>
      })}
      <T x={260} y={22} c={L('Cross-sections and shapes, simplified', 'المقاطع والأشكال، مبسّطة')} s={12} />
    </g>
    case 'trayparts': return <g>
      <path d="M20 200 H160 A60 60 0 0 0 220 140 V60" fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" opacity={.25} />
      <path d="M20 200 H160 A60 60 0 0 0 220 140 V60" fill="none" stroke={INK} strokeWidth={2} />
      <T x={150} y={176} c={L('90° bend: radius ≥ cable bend radius', 'كوع 90°: نصف القطر ≥ انحناء الكابل')} s={10} w={500} />
      <rect x={86} y={190} width={14} height={20} fill={ACC} /><T x={93} y={228} c={L('splice', 'وصلة')} s={11} />
      <path d="M220 60 H360 M300 60 V110" stroke={INK} strokeWidth={14} opacity={.25} /><T x={312} y={126} c={L('tee', 'تفرع')} a="start" s={11} />
      <path d="M360 60 L420 60 L440 70 L500 70" stroke={INK} strokeWidth={14} opacity={.25} fill="none" /><T x={450} y={56} c={L('reducer', 'مخفض')} s={11} />
      <line x1={250} y1={200} x2={330} y2={200} stroke={INK} strokeWidth={4} /><line x1={258} y1={140} x2={258} y2={200} stroke={MUT} strokeWidth={3} /><line x1={322} y1={140} x2={322} y2={200} stroke={MUT} strokeWidth={3} />
      <rect x={262} y={186} width={56} height={10} fill={S1} stroke={INK} /><T x={290} y={222} c={L('trapeze hanger + hold-down', 'علاّقة أرجوحة + مشبك تثبيت')} s={11} />
      <path d="M380 140 v80 M380 160 h80 l-80 40" stroke={INK} strokeWidth={3} fill="none" /><rect x={392} y={146} width={60} height={12} fill={S1} stroke={INK} /><T x={440} y={236} c={L('wall bracket', 'كابولي جداري')} s={11} />
      <path d="M380 112 L430 100 L480 112" fill="none" stroke={ACC} strokeWidth={2.5} /><T x={430} y={94} c={L('peaked cover', 'غطاء مسنّم')} s={10} />
      <rect x={30} y={60} width={120} height={60} fill="none" stroke={INK} /><line x1={90} y1={62} x2={90} y2={118} stroke={ACC} strokeWidth={3} /><T x={90} y={52} c={L('separator (barrier strip)', 'فاصل (شريط حاجز)')} s={10} /><T x={60} y={94} c={L('power', 'قدرة')} s={10} w={500} /><T x={120} y={94} c={L('instr.', 'أجهزة')} s={10} w={500} />
    </g>
    case 'nema': return <g>
      <T x={260} y={30} c={L('NEMA class = span (ft) + load letter', 'فئة NEMA = البحر (قدم) + حرف الحمل')} s={13} />
      <B x={150} y={50} w={90} h={50} c="12" f={S1} /><B x={250} y={50} w={90} h={50} c="C" f={HOT} tc="#fff" />
      <T x={195} y={122} c={L('span ≈ 3.7 m', 'البحر ≈ 3.7 م')} s={12} w={500} /><T x={295} y={122} c={L('≈ 149 kg/m', '≈ 149 كغ/م')} s={12} w={500} />
      {[['AA', '≈ 37'], ['A', '≈ 74'], ['B', '≈ 112'], ['C', '≈ 149']].map(([a, b], i) => <g key={a}><rect x={60 + i * 105} y={150} width={80} height={28} rx={4} fill={CARD} stroke={INK} /><T x={100 + i * 105} y={169} c={`${a}: ${b}`} s={12} /></g>)}
      <T x={260} y={198} c={L('kg/m by letter', 'كغ/م حسب الحرف')} s={11} w={500} />
      <T x={260} y={230} c={L('Sag ≈ span/200 · aluminium sags ≈ 3 × steel · never extrapolate to longer spans', 'التدلي ≈ البحر/200 · الألمنيوم يتدلى ≈ 3 × الفولاذ · لا استقراء لبحور أطول')} s={11} w={500} />
    </g>
    case 'trayfill': return <g>
      <path d="M30 60 v90 h220 v-90" fill="none" stroke={INK} strokeWidth={3} />
      {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={52 + i * 44} cy={128} r={20} fill="#333" />)}
      <T x={140} y={44} c={L('Large power cables: one layer', 'كابلات القدرة الكبيرة: طبقة واحدة')} s={12} />
      <T x={140} y={176} c={L('Σ diameters ≤ inside width', 'Σ الأقطار ≤ العرض الداخلي')} s={12} w={500} />
      <path d="M290 60 v90 h200 v-90" fill="none" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={304 + (i % 12) * 15.5} cy={140 - Math.floor(i / 12) * 15} r={7} fill={i % 3 ? WAT : MUT} />)}
      <line x1={292} y1={112} x2={488} y2={112} stroke={ACC} strokeDasharray="5 4" /><T x={390} y={44} c={L('Small control cables: stacked', 'كابلات التحكم الصغيرة: مكدسة')} s={12} />
      <T x={390} y={176} c={L('Σ areas ≤ allowed share of the section', 'Σ المساحات ≤ النسبة المسموحة من المقطع')} s={12} w={500} />
      <T x={260} y={222} c={L('~50 % (ladder / ventilated) · ~40 % (solid) for control cables in shallow trays', '~50 % (سلم / مهوّى) · ~40 % (مصمت) لكابلات التحكم في الصواني الضحلة')} s={11} w={500} />
      <T x={260} y={244} c={L('NEC-style logic; IEC projects use the client\'s fill limit and rating study', 'منطق على طريقة NEC؛ مشاريع IEC تستخدم حد الملء لدى العميل ودراسة التقدير')} s={11} w={500} />
    </g>
    case 'emi': return <g>
      <rect x={140} y={70} width={240} height={110} fill={S1} stroke={INK} strokeWidth={5} /><rect x={132} y={60} width={256} height={12} fill={MUT} />
      {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={175 + i * 34} cy={150} r={12} fill={WAT} />)}
      <line x1={150} y1={170} x2={370} y2={170} stroke="#b87333" strokeWidth={3} /><T x={260} y={200} c={L('bare bonding conductor inside', 'موصل ربط عارٍ في الداخل')} s={11} />
      {[150, 210, 270, 330, 380].map(x => <circle key={x} cx={x} cy={66} r={3.5} fill={ACC} />)}<T x={260} y={46} c={L('Cover fastened at close intervals', 'الغطاء مثبت على فترات متقاربة')} s={11} />
      {[0, 1, 2].map(i => <path key={i} d={`M${40 + i * 10} ${90 + i * 22} q20 -10 40 0 t40 0`} stroke={HOT} strokeWidth={2} fill="none" />)}<T x={70} y={170} c={L('E and H fields', 'مجالات E وH')} s={11} />
      <T x={455} y={110} c={L('signal cables', 'كابلات الإشارة')} s={11} /><Ar x1={420} y1={118} x2={385} y2={140} />
      <T x={260} y={238} c={L('Metal all round + bonded joints = screening; GRP gives none', 'معدن من كل الجهات + وصلات مربوطة = حجب؛ الألياف الزجاجية لا تحجب')} s={12} />
    </g>
    case 'traycorr': return <g>
      {[[L('Pre-galv', 'مجلفن مسبقًا'), L('indoor', 'داخلي'), '#cfd5da'], [L('Hot-dip galv', 'مجلفن بالغمس'), L('outdoor plant', 'منشأة خارجية'), '#b7c0c7'], [L('Stainless 316L', 'فولاذ 316L'), L('coastal, offshore', 'ساحلي، بحري'), '#e4e7ea'], ['GRP', L('chemical, offshore', 'كيميائي، بحري'), '#e8c34a']].map(([a, b, c], i) => <g key={i}>
        <rect x={20 + i * 125} y={60} width={110} height={70} rx={6} fill={c as string} stroke={INK} /><T x={75 + i * 125} y={92} c={a as string} s={12} /><T x={75 + i * 125} y={150} c={b as string} s={11} w={500} />
      </g>)}
      <path d="M20 40 H500" stroke={ACC} strokeWidth={2} markerEnd="url(#dfa)" /><T x={260} y={30} c={L('rising corrosion resistance (and cost)', 'مقاومة تآكل (وتكلفة) متزايدة')} s={11} />
      <T x={260} y={200} c={L('Store off the ground, covered, sloped, with spacers: no wet storage stain', 'خزّن بعيدًا عن الأرض، مغطى، مائلًا، مع فواصل: لا بقع تخزين رطب')} s={11} w={500} />
      <T x={260} y={224} c={L('Match fixings to the tray metal; isolate dissimilar metals', 'طابق المثبتات مع معدن الصينية؛ اعزل المعادن المختلفة')} s={11} w={500} />
    </g>
  }
}

export default function DeepFig({ f }: { f: Fig }) {
  const { lang } = useLang()
  const L: L = (en, ar) => (lang === 'ar' ? ar : en)
  return <figure className="deepfig">
    <svg viewBox="0 0 520 270" role="img" aria-label={L('Teaching diagram', 'مخطط تعليمي')}>
      <defs><marker id="dfa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={INK} /></marker></defs>
      <rect width={520} height={270} fill="none" stroke={LINE} />
      {draw(f, L)}
    </svg>
    <figcaption>{L('Our own schematic, simplified and not to scale.', 'مخطط من إعدادنا، مبسّط وليس بمقياس رسم.')}</figcaption>
  </figure>
}
