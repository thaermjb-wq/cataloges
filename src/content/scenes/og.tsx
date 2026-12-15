import sceneSvg from '../scene.svg?raw'
import { SCENE_AR } from '../../i18n'
import type { SceneDef, Topic } from './types'
import { Ar, Defs, P, T } from './kit'

const VB: [number, number, number, number] = [0, 0, 960, 540]
const inner = (lang: 'en' | 'ar') => {
  let s = sceneSvg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
  s = s.replace(/<animate[^>]*\/>/g, m => m) // keep the gentle motion
  s = s.replace('<g id="exm" opacity="0"', '<g id="exm" data-p="exzones" data-layer="1"')
  if (lang === 'ar') s = SCENE_AR.reduce((x, [a, b]) => x.split(`>${a}<`).join(`>${b}<`), s)
  return s
}

const Valve = ({ x, y, c = '#d23b2f' }: { x: number; y: number; c?: string }) => <g><rect x={x - 16} y={y - 11} width={32} height={22} rx={3} fill="#8d969d" /><line x1={x} y1={y - 11} x2={x} y2={y - 24} stroke="#5b646d" strokeWidth="3" /><ellipse cx={x} cy={y - 26} rx={13} ry={4} fill={c} /></g>
const Vessel = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="url(#stl)" stroke="#7a848c" strokeWidth="2" />
const Motor = ({ x, y }: { x: number; y: number }) => <g><rect x={x} y={y} width={46} height={30} rx={6} fill="#5b646d" /><rect x={x + 46} y={y + 6} width={34} height={20} rx={4} fill="#4a6fa5" /><circle cx={x + 63} cy={y + 16} r={8} fill="#36567f" /></g>
const Lcs = ({ x, y }: { x: number; y: number }) => <g><rect x={x + 12} y={y + 30} width={5} height={36} className="st" /><rect x={x} y={y} width={30} height={36} rx={3} fill="#9fb0a0" stroke="#5b6b5c" strokeWidth="1.5" /><circle cx={x + 9} cy={y + 12} r={4} fill="#1e8e4a" /><circle cx={x + 21} cy={y + 12} r={4} fill="#d23b2f" /></g>

export const OG_SCENES: SceneDef[] = [
  {
    id: 'chain', en: 'The value chain from field to export', ar: 'سلسلة القيمة من الحقل إلى التصدير', vb: [0, 0, 3600, 600], raw: inner, sky: 'linear-gradient(#bfe0f0, #fbeed5 51%, #735534 51%)',
    parts: { seismic: ['Seismic survey', 'المسح الزلزالي'], trap: ['Reservoir trap', 'المصيدة النفطية'], rig: ['Drilling rig', 'منصة الحفر'], pumpjack: ['Pumpjack (artificial lift)', 'مضخة رافعة'], wellhead: ['Wellhead and christmas tree', 'رأس البئر وشجرة الميلاد'], gosp: ['GOSP separators', 'فواصل معمل فصل الغاز عن الزيت'], rack: ['Pipe rack with cable tray', 'حامل الأنابيب ومجاري الكابلات'], flare: ['Flare', 'الشعلة'], substation: ['Substation (safe area)', 'المحطة الفرعية (منطقة آمنة)'], tanks: ['Crude storage tanks', 'خزانات الخام'], pipeline: ['Pipeline', 'خط الأنابيب'], refinery: ['Refinery', 'المصفاة'], tanker: ['Export tanker', 'ناقلة التصدير'], exzones: ['Hazardous zones and Ex equipment', 'المناطق الخطرة ومعدات Ex'] },
    boxes: { seismic: [80, 190, 360, 270], trap: [450, 400, 1220, 200], rig: [760, 40, 180, 300], pumpjack: [1030, 170, 240, 165], wellhead: [1290, 215, 130, 120], gosp: [1560, 170, 400, 165], rack: [1950, 180, 230, 155], flare: [2200, 30, 140, 300], substation: [2310, 220, 160, 115], tanks: [2490, 190, 280, 145], pipeline: [2760, 270, 170, 70], refinery: [2880, 70, 280, 265], tanker: [3200, 200, 380, 140] },
  },
  {
    id: 'trap', en: 'How oil and gas are formed and trapped', ar: 'كيف يتكوّن النفط والغاز ويُحتجز', vb: VB,
    parts: { seismic: ['Seismic truck and echoes', 'شاحنة المسح الزلزالي والأصداء'], source: ['Source rock', 'صخر المصدر'], migrate: ['Migration upwards', 'الهجرة إلى الأعلى'], cap: ['Cap rock (seal)', 'الصخر الغطائي (العازل)'], reservoir: ['Reservoir rock: porous sandstone or limestone', 'صخر الخزان: حجر رملي أو جيري مسامي'], gas: ['Gas cap', 'قبعة الغاز'], oil: ['Oil leg', 'طبقة النفط'], water: ['Water below', 'الماء في الأسفل'], well: ['Exploration well', 'بئر استكشافية'], fault: ['Fault', 'الصدع'] },
    draw: s => <>
      <Defs><clipPath id="resv"><path d="M0 340 Q480 160 960 340 L960 420 Q480 240 0 420Z" /></clipPath></Defs>
      <rect x={0} y={0} width={960} height={110} fill="#cfe6f2" />
      <rect x={0} y={110} width={960} height={430} fill="#c9a877" />
      <path d="M0 150 L960 150 L960 230 Q480 120 0 230Z" fill="#d8bb8c" />
      <P id="cap"><path d="M0 300 Q480 120 960 300 L960 340 Q480 160 0 340Z" fill="#6b6f73" /><T x={820} y={300} s={15} c="w">{s('cap rock', 'الصخر الغطائي')}</T></P>
      <P id="reservoir"><path d="M0 340 Q480 160 960 340 L960 420 Q480 240 0 420Z" fill="#e9d3a4" /></P>
      <g clipPath="url(#resv)">
        <P id="water"><rect x={0} y={312} width={960} height={120} fill="#5ea7d1" opacity=".85" /></P>
        <P id="oil"><rect x={150} y={274} width={660} height={38} fill="#3a2a1a" /></P>
        <P id="gas"><rect x={300} y={240} width={360} height={34} fill="#f6e39a" /></P>
      </g>
      <T x={480} y={265} s={14} w={700} c="k">{s('gas', 'غاز')}</T><T x={480} y={299} s={14} w={700} c="w">{s('oil', 'نفط')}</T><T x={130} y={392} s={14} c="w">{s('water', 'ماء')}</T>
      <P id="source"><rect x={0} y={460} width={960} height={80} fill="#3f3a34" />{[60, 170, 290, 420, 560, 690, 820].map(x => <circle key={x} cx={x} cy={500} r={4} fill="#a3763a" />)}<T x={480} y={512} s={15} c="w">{s('source rock: organic shale, cooked over millions of years', 'صخر المصدر: طفل عضوي نضج عبر ملايين السنين')}</T></P>
      <P id="migrate"><Ar d="M250 455 L300 390" c="a" w={3} /><Ar d="M700 455 L650 390" c="a" w={3} /><Ar d="M480 455 L480 345" c="a" w={3} /></P>
      <P id="fault"><path d="M850 110 L780 540" stroke="#3a2a1a" strokeWidth="4" strokeDasharray="10 6" /></P>
      <P id="well"><rect x={470} y={60} width={20} height={50} fill="#5b646d" /><path d="M455 110 L480 30 L505 110" className="o" /><line x1={480} y1={110} x2={480} y2={290} stroke="#1d2125" strokeWidth="5" /></P>
      <P id="seismic"><rect x={90} y={80} width={70} height={30} rx={4} fill="#f08c00" /><circle cx={105} cy={112} r={7} fill="#333" /><circle cx={145} cy={112} r={7} fill="#333" />
        {[60, 100, 140].map(r => <path key={r} d={`M${125 - r} ${110 + r * 0.6} Q125 ${110 + r * 1.3} ${125 + r} ${110 + r * 0.6}`} stroke="#fff" strokeWidth="2" fill="none" opacity=".8" />)}
        <path d="M125 110 L230 300 L330 110" stroke="#fff" strokeWidth="2" strokeDasharray="5 5" fill="none" /></P>
    </>,
  },
  {
    id: 'well', en: 'Inside a producing well', ar: 'داخل بئر منتجة', vb: VB,
    parts: { tree: ['Christmas tree valves', 'صمامات شجرة الميلاد'], wellhead: ['Wellhead', 'رأس البئر'], choke: ['Choke', 'الخانق'], flowline: ['Flowline to the GOSP', 'خط التدفق إلى معمل الفصل'], conductor: ['Conductor and surface casing', 'الأنبوب الموصّل والتغليف السطحي'], casing: ['Production casing, cemented', 'تغليف الإنتاج المُسمنت'], tubing: ['Production tubing', 'أنبوب الإنتاج'], esp: ['ESP: electric submersible pump', 'مضخة غاطسة كهربائية'], perf: ['Perforations', 'الثقوب'], jb: ['Ex junction box at the wellhead', 'صندوق توصيل Ex عند رأس البئر'], vsd: ['VSD in the safe-area building', 'مغيّر السرعة في مبنى المنطقة الآمنة'] },
    draw: s => <>
      <Defs />
      <rect x={0} y={0} width={960} height={230} fill="#dcecf4" /><rect x={0} y={230} width={960} height={310} fill="#c9a877" /><line x1={0} y1={230} x2={960} y2={230} stroke="#8a6d3b" strokeWidth="3" />
      <rect x={0} y={470} width={960} height={70} fill="#9a7a4a" /><T x={760} y={512} s={14} c="w">{s('reservoir', 'الخزان')}</T>
      <P id="conductor"><path d="M250 230 L250 300 M350 230 L350 300" stroke="#5b646d" strokeWidth="6" /><path d="M262 230 L262 380 M338 230 L338 380" stroke="#6f7880" strokeWidth="5" /></P>
      <P id="casing"><rect x={268} y={230} width={64} height={270} fill="#cfd3d6" opacity=".7" /><path d="M274 230 L274 500 M326 230 L326 500" stroke="#7a848c" strokeWidth="5" /></P>
      <P id="tubing"><path d="M293 200 L293 432 M307 200 L307 432" stroke="#4a5158" strokeWidth="4" /></P>
      <P id="esp"><rect x={286} y={432} width={28} height={50} rx={4} fill="#2b7bd8" /><line x1={316} y1={240} x2={316} y2={440} stroke="#1d2125" strokeWidth="2.5" /><T x={360} y={462} s={13} a="start">{s('ESP pump + motor', 'مضخة ومحرك غاطس')}</T></P>
      <P id="perf">{[480, 492].map(y => <g key={y}><line x1={262} y1={y} x2={274} y2={y} stroke="#e8590c" strokeWidth="4" /><line x1={326} y1={y} x2={338} y2={y} stroke="#e8590c" strokeWidth="4" /></g>)}<Ar d="M220 486 L262 486" c="a" /><Ar d="M380 486 L338 486" c="a" /></P>
      <P id="wellhead"><rect x={262} y={196} width={76} height={34} rx={3} fill="#8d969d" /></P>
      <P id="tree"><rect x={288} y={70} width={24} height={126} fill="#a9b2b9" /><Valve x={300} y={170} /><Valve x={300} y={110} c="#f2c230" /><rect x={282} y={128} width={36} height={22} fill="#8d969d" /><T x={230} y={114} s={12} a="end" c="m">{s('swab', 'صمام علوي')}</T><T x={230} y={174} s={12} a="end" c="m">{s('master', 'رئيسي')}</T></P>
      <P id="flowline"><path d="M318 139 L620 139 L620 230" stroke="#6f7880" strokeWidth="9" fill="none" /><Ar d="M620 160 L620 220" c="i" /><T x={560} y={126} s={13} c="m">{s('flowline → GOSP', 'خط التدفق ← معمل الفصل')}</T></P>
      <P id="choke"><rect x={420} y={127} width={40} height={24} rx={4} fill="#5b646d" /><line x1={440} y1={127} x2={440} y2={108} stroke="#5b646d" strokeWidth="3" /><circle cx={440} cy={104} r={7} fill="#d23b2f" /></P>
      <P id="jb"><rect x={694} y={150} width={6} height={80} className="st" /><rect x={676} y={112} width={44} height={44} rx={4} fill="#9fb0a0" stroke="#5b6b5c" strokeWidth="2" /><T x={698} y={139} s={12} w={800} c="k">Ex e</T><path d="M316 240 Q500 260 676 150" stroke="#1d2125" strokeWidth="2.5" fill="none" strokeDasharray="6 4" /></P>
      <P id="vsd"><rect x={790} y={100} width={150} height={130} rx={4} className="c" /><rect x={812} y={128} width={44} height={88} rx={3} fill="#c7cfd6" stroke="#7a848c" /><rect x={866} y={128} width={44} height={88} rx={3} fill="#c7cfd6" stroke="#7a848c" /><rect x={818} y={138} width={30} height={12} fill="#1e8e4a" /><T x={865} y={92} s={13} w={700}>{s('VSD · safe area', 'مغير السرعة · منطقة آمنة')}</T><path d="M720 130 L790 130" stroke="#1d2125" strokeWidth="2.5" /></P>
    </>,
  },
  {
    id: 'gosp', en: 'A gas-oil separation plant (GOSP)', ar: 'معمل فصل الغاز عن الزيت', vb: VB,
    parts: { manifold: ['Inlet manifold', 'مجمّع المدخل'], hp: ['HP three-phase separator', 'فاصل ثلاثي الأطوار عالي الضغط'], lp: ['LP separator', 'فاصل منخفض الضغط'], pump: ['Crude pumps and motors', 'مضخات الخام ومحركاتها'], lcs: ['Motor LCS beside each pump', 'محطة تحكم محلية بجانب كل مضخة'], comp: ['Gas compressor', 'ضاغط الغاز'], flare: ['Flare stack', 'مدخنة الشعلة'], water: ['Produced water treatment', 'معالجة المياه المصاحبة'], zone: ['Hazardous area (Zone 1 and 2)', 'منطقة خطرة (المنطقة 1 و2)'], mcc: ['MCC and control room, safe area', 'مركز التحكم بالمحركات وغرفة التحكم، منطقة آمنة'] },
    draw: s => <>
      <Defs />
      <P id="zone"><rect x={20} y={110} width={760} height={410} rx={24} fill="url(#hz)" stroke="#ffb27a" strokeWidth="2" strokeDasharray="10 7" /><T x={40} y={140} s={14} a="start" c="acc">{s('hazardous area', 'منطقة خطرة')}</T></P>
      <P id="manifold"><rect x={40} y={250} width={80} height={80} rx={6} className="st" />{[262, 290, 318].map(y => <Ar key={y} d={`M0 ${y} L40 ${y}`} w={4} />)}<T x={80} y={350} s={13}>{s('wells in', 'دخول الآبار')}</T></P>
      <Ar d="M120 290 L170 290" w={6} />
      <P id="hp"><Vessel x={170} y={240} w={230} h={100} /><rect x={190} y={300} width={190} height={30} fill="#5ea7d1" opacity=".8" /><rect x={190} y={282} width={190} height={18} fill="#3a2a1a" opacity=".85" /><T x={285} y={270} s={14} w={700} c="k">{s('HP separator', 'فاصل عالي الضغط')}</T></P>
      <Ar d="M400 300 L450 330" w={4} />
      <P id="lp"><Vessel x={450} y={300} w={150} h={70} /><rect x={466} y={336} width={118} height={22} fill="#3a2a1a" opacity=".85" /><T x={525} y={326} s={13} w={700} c="k">{s('LP separator', 'فاصل منخفض الضغط')}</T></P>
      <Ar d="M600 345 L640 410" w={4} />
      <P id="pump"><Motor x={620} y={410} /><Motor x={620} y={460} /></P>
      <P id="lcs"><Lcs x={720} y={394} /><Lcs x={720} y={448} /></P>
      <Ar d="M700 440 L790 440" c="i" w={4} /><T x={870} y={445} s={13}>{s('to tank farm', 'إلى الخزانات')}</T>
      <path d="M285 240 L285 175 L560 175" stroke="#9aa3ab" strokeWidth="6" fill="none" />
      <P id="comp"><rect x={560} y={150} width={110} height={56} rx={8} fill="#4a6fa5" /><Motor x={672} y={162} /><T x={615} y={183} s={13} c="w">{s('compressor', 'ضاغط')}</T><Ar d="M752 178 L800 178" w={4} /><T x={870} y={183} s={13}>{s('to gas plant', 'إلى معمل الغاز')}</T></P>
      <P id="flare"><path d="M350 175 L350 70 L880 70 L880 100" stroke="#9aa3ab" strokeWidth="4" fill="none" /><rect x={872} y={100} width={16} height={60} fill="#8d969d" /><path d="M880 100 C898 76 890 60 880 36 C870 60 862 76 880 100Z" fill="#ff8a3d" /><T x={880} y={180} s={13}>{s('flare', 'الشعلة')}</T></P>
      <P id="water"><path d="M300 340 L300 470 L430 470" stroke="#5ea7d1" strokeWidth="5" fill="none" /><rect x={430} y={445} width={130} height={50} rx={8} fill="#5ea7d1" /><T x={495} y={475} s={13} c="w">{s('water treatment', 'معالجة المياه')}</T></P>
      <P id="mcc"><rect x={810} y={250} width={130} height={110} rx={4} className="c" />{[0, 1, 2].map(i => <rect key={i} x={826 + i * 36} y={280} width={30} height={66} rx={2} fill="#c7cfd6" stroke="#7a848c" />)}<T x={875} y={240} s={13} w={700}>{s('MCC · safe area', 'مركز المحركات · آمنة')}</T><path d="M810 330 L760 420" stroke="#1d2125" strokeWidth="2" strokeDasharray="5 4" /></P>
    </>,
  },
  {
    id: 'refine', en: 'Refining, LNG and export', ar: 'التكرير والغاز المسال والتصدير', vb: VB,
    parts: { furnace: ['Crude heater', 'فرن تسخين الخام'], column: ['Distillation column', 'برج التقطير'], lpg: ['LPG (top)', 'غاز البترول المسال (أعلى)'], naphtha: ['Naphtha and gasoline', 'النافثا والبنزين'], kero: ['Kerosene and jet fuel', 'الكيروسين ووقود الطائرات'], diesel: ['Diesel', 'الديزل'], resid: ['Residue (bottom)', 'المتبقي (أسفل)'], hydro: ['Hydrotreater: hydrogen, IIC', 'وحدة المعالجة بالهيدروجين: IIC'], lng: ['LNG train', 'قطار تسييل الغاز'], petchem: ['Petrochemical cracker', 'وحدة التكسير البتروكيماوية'], jetty: ['Export jetty and tanker', 'رصيف التصدير والناقلة'] },
    draw: s => {
      const cuts = [['lpg', 95, s('LPG', 'غاز مسال'), '#9ad0f5'], ['naphtha', 170, s('naphtha', 'نافثا'), '#f6e39a'], ['kero', 245, s('kerosene', 'كيروسين'), '#f2c230'], ['diesel', 320, s('diesel', 'ديزل'), '#e8a33d'], ['resid', 445, s('residue', 'متبقٍ'), '#5a4632']] as const
      return <>
        <Defs />
        <rect x={0} y={500} width={960} height={40} className="soil" />
        <P id="furnace"><rect x={60} y={330} width={110} height={170} rx={6} fill="#8d969d" /><path d="M85 480 q10 -30 20 0 q10 -30 20 0 q10 -30 20 0" fill="#ff8a3d" /><T x={115} y={320} s={13}>{s('heater', 'فرن')}</T><Ar d="M0 420 L60 420" w={4} /><T x={30} y={408} s={12} c="m">{s('crude', 'خام')}</T></P>
        <Ar d="M170 400 L280 400" c="a" w={5} />
        <P id="column"><rect x={280} y={60} width={80} height={440} rx={40} fill="url(#stl)" stroke="#7a848c" strokeWidth="2" />{[100, 140, 180, 220, 260, 300, 340, 380, 420].map(y => <line key={y} x1={290} y1={y} x2={350} y2={y} stroke="#9aa3ab" strokeWidth="2" />)}<T x={320} y={50} s={14} w={700}>{s('column', 'برج')}</T></P>
        {cuts.map(([id, y, lbl, col]) => <P key={id} id={id}><Ar d={`M360 ${y} L470 ${y}`} w={4} /><rect x={470} y={y - 16} width={100} height={32} rx={8} fill={col} /><T x={520} y={y + 5} s={13} w={700} c="k">{lbl}</T></P>)}
        <P id="hydro"><rect x={590} y={300} width={90} height={44} rx={8} fill="#e8590c" /><T x={635} y={320} s={12} w={700} c="w">{s('hydrotreater', 'معالجة H₂')}</T><T x={635} y={336} s={11} c="w">H₂ · IIC</T><Ar d="M570 320 L590 320" w={3} /></P>
        <P id="lng"><rect x={700} y={110} width={60} height={150} rx={6} fill="#c7cfd6" stroke="#7a848c" /><rect x={770} y={180} width={70} height={60} rx={8} fill="#4a6fa5" /><path d="M850 260 L850 200 Q890 160 930 200 L930 260Z" fill="#eef1f3" stroke="#7a848c" strokeWidth="2" /><T x={800} y={100} s={14} w={700}>{s('LNG train −162 °C', 'تسييل الغاز −162 °م')}</T></P>
        <P id="petchem"><rect x={600} y={390} width={110} height={70} rx={6} fill="#9aa3ab" /><path d="M620 390 L620 340 M690 390 L690 350" stroke="#7a848c" strokeWidth="8" /><T x={655} y={430} s={12} w={700} c="k">{s('cracker', 'وحدة تكسير')}</T></P>
        <P id="jetty"><rect x={740} y={440} width={220} height={60} fill="#3f8fb8" /><rect x={740} y={420} width={60} height={20} fill="#8d969d" /><path d="M800 440 L940 440 L925 470 L815 470Z" fill="#d23b2f" /><rect x={880} y={420} width={30} height={20} fill="#eef1f3" /><T x={870} y={410} s={13} w={700}>{s('export tanker', 'ناقلة تصدير')}</T></P>
      </>
    },
  },
]

export const OG: Topic = {
  id: 'og101', en: 'Oil and gas 101', ar: 'أساسيات النفط والغاز', scenes: ['chain', 'trap', 'well', 'gosp', 'refine'],
  suggest: {
    en: ['Why does a GOSP need so many motor LCSs?', 'What is the difference between upstream and downstream?', 'Where on this chain does a hydrogen IIC area appear?'],
    ar: ['لماذا يحتاج معمل الفصل إلى هذا العدد من محطات التحكم المحلية؟', 'ما الفرق بين قطاع المنبع والمصب؟', 'أين تظهر منطقة هيدروجين IIC في هذه السلسلة؟'],
  },
  slides: [
    { s: 'chain', f: [], en: 'This is the whole industry on one drawing, from the field on the left to the export tanker on the right. Upstream finds and produces oil and gas. Midstream stores and moves it. Downstream turns it into fuels, plastics and LNG. Every step uses electricity, and much of it runs inside hazardous areas, which is why it matters to Ex products.',
      ar: 'هذه الصناعة كاملة في رسم واحد، من الحقل على اليسار إلى ناقلة التصدير على اليمين. قطاع المنبع يكتشف النفط والغاز وينتجهما. والقطاع الأوسط يخزّنهما وينقلهما. وقطاع المصب يحوّلهما إلى وقود وبلاستيك وغاز مسال. كل خطوة تستخدم الكهرباء، وكثير منها داخل مناطق خطرة، ولهذا تهم منتجات Ex.' },
    { s: 'trap', f: ['source', 'migrate'], en: 'Oil and gas start as tiny marine organisms buried in mud. Over millions of years heat and pressure cook this organic shale, the source rock, into hydrocarbons. Being lighter than water, they slowly migrate upwards through cracks and porous rock.',
      ar: 'يبدأ النفط والغاز كائنات بحرية دقيقة دُفنت في الطين. وعلى مدى ملايين السنين تُنضج الحرارة والضغط هذا الطفل العضوي، صخر المصدر، فيتحول إلى هيدروكربونات. ولأنها أخف من الماء تهاجر ببطء إلى الأعلى عبر الشقوق والصخور المسامية.' },
    { s: 'trap', f: ['cap', 'reservoir'], en: 'They stop where a dense cap rock seals them in, often in a dome-shaped fold called an anticline. Below the seal, porous sandstone or limestone, the reservoir rock, holds the oil and gas in its pores like a sponge. The great Gulf fields are giant traps of this kind.',
      ar: 'تتوقف حيث يحبسها صخر غطائي كثيف، وغالباً في طية على شكل قبة تسمى طية محدبة. وتحت العازل يحتفظ الحجر الرملي أو الجيري المسامي، صخر الخزان، بالنفط والغاز في مسامه كالإسفنجة. وحقول الخليج الكبرى مصائد عملاقة من هذا النوع.' },
    { s: 'trap', f: ['gas', 'oil', 'water'], en: 'Inside the trap the fluids separate by weight: a gas cap on top, the oil leg in the middle, and water underneath. Wells are placed to drain the oil leg while the gas cap and the water push the oil towards them.',
      ar: 'داخل المصيدة تنفصل الموائع بحسب الوزن: قبعة غاز في الأعلى، وطبقة النفط في الوسط، والماء في الأسفل. توضع الآبار لتصريف طبقة النفط بينما تدفع قبعة الغاز والماء النفطَ نحوها.' },
    { s: 'trap', f: ['seismic', 'well'], en: 'To find a trap, a seismic crew sends sound into the ground and records the echoes from each rock layer. Geologists turn them into a 3D picture, choose the crest of the structure and drill an exploration well to prove what is there.',
      ar: 'للعثور على مصيدة يرسل فريق المسح الزلزالي الصوت إلى باطن الأرض ويسجل الأصداء من كل طبقة صخرية. يحوّلها الجيولوجيون إلى صورة ثلاثية الأبعاد، ويختارون قمة البنية، ويحفرون بئراً استكشافية لإثبات ما فيها.' },
    { s: 'well', f: ['conductor', 'casing'], en: 'A well is a telescope of steel pipes. The conductor and surface casing protect shallow water layers; the production casing goes down to the reservoir and is cemented to the rock. Each string is smaller than the one before.',
      ar: 'البئر تلسكوب من أنابيب الصلب. يحمي الأنبوب الموصّل والتغليف السطحي طبقات المياه الضحلة، ويصل تغليف الإنتاج إلى الخزان ويُسمنت مع الصخر. وكل أنبوب أصغر من الذي قبله.' },
    { s: 'well', f: ['perf', 'tubing', 'esp'], n: { esp: ['ESP: power cable down the well', 'مضخة غاطسة: كابل كهرباء داخل البئر'] }, en: 'Charges perforate the casing so oil can flow in, and it rises through the production tubing. When reservoir pressure falls, an electric submersible pump at the bottom of the tubing lifts it. That pump is a motor kilometres underground, fed by a power cable from the surface.',
      ar: 'تثقب شحنات التغليف ليتدفق النفط إلى الداخل، ثم يصعد عبر أنبوب الإنتاج. وعندما ينخفض ضغط الخزان ترفعه مضخة غاطسة كهربائية في أسفل الأنبوب. تلك المضخة محرك على عمق كيلومترات، يغذيه كابل كهرباء من السطح.' },
    { s: 'well', f: ['tree', 'choke', 'flowline'], en: 'At the surface the wellhead holds the casings, and the christmas tree of valves controls the flow: master valve, swab valve on top, wing valve to the side, and a choke that sets the rate into the flowline.',
      ar: 'على السطح يحمل رأس البئر أنابيب التغليف، وتتحكم شجرة الميلاد المكوّنة من صمامات في التدفق: الصمام الرئيسي، وصمام علوي، وصمام جانبي، وخانق يضبط المعدل في خط التدفق.' },
    { s: 'well', f: ['jb', 'vsd'], n: { jb: ['Zone 1 or 2: Ex e box', 'المنطقة 1 أو 2: صندوق Ex e'], vsd: ['Safe area', 'منطقة آمنة'] }, en: 'Here is the first Ex product. The wellhead area is hazardous, so the ESP cable terminates in an Ex e junction box there, while the variable speed drive that runs the pump sits in a safe-area building. The same pattern repeats across the plant: field devices Ex, drives and switchgear safe.',
      ar: 'هنا أول منتج Ex. منطقة رأس البئر خطرة، لذا ينتهي كابل المضخة الغاطسة في صندوق توصيل Ex e هناك، بينما يقف مغيّر السرعة الذي يدير المضخة في مبنى بمنطقة آمنة. والنمط نفسه يتكرر في المنشأة: الأجهزة الميدانية Ex، والمشغلات واللوحات في المنطقة الآمنة.' },
    { s: 'gosp', f: ['manifold', 'hp', 'lp'], en: 'Flowlines from many wells meet at the inlet manifold of a gas-oil separation plant. In the high-pressure separator the stream splits by weight into gas, oil and water. A low-pressure stage releases more gas so the crude is stable for storage.',
      ar: 'تلتقي خطوط التدفق من آبار كثيرة عند مجمّع مدخل معمل فصل الغاز عن الزيت. في الفاصل عالي الضغط ينقسم التيار بحسب الوزن إلى غاز ونفط وماء. وتُطلق مرحلة الضغط المنخفض مزيداً من الغاز ليصبح الخام مستقراً للتخزين.' },
    { s: 'gosp', f: ['pump', 'lcs'], n: { lcs: ['One LCS per motor', 'محطة محلية لكل محرك'] }, en: 'Crude pumps send oil to the tank farm. Every motor has a local control station beside it in the hazardous area, with Start, lockable Stop and often an ammeter. A large GOSP has dozens of motors, so an RFQ can list dozens of LCSs.',
      ar: 'ترسل مضخات الخام النفط إلى الخزانات. لكل محرك محطة تحكم محلية بجانبه في المنطقة الخطرة، فيها تشغيل وإيقاف قابل للقفل وغالباً مقياس تيار. ومعمل الفصل الكبير فيه عشرات المحركات، لذا قد يضم طلب عرض السعر عشرات المحطات المحلية.' },
    { s: 'gosp', f: ['comp', 'flare', 'water'], en: 'Gas is compressed and sent to a gas plant; excess gas goes safely to the flare. Produced water is treated and reinjected. Compressors, pumps and their lighting and heat tracing all need Ex distribution boards and junction boxes.',
      ar: 'يُضغط الغاز ويُرسل إلى معمل الغاز، ويذهب الفائض بأمان إلى الشعلة. وتُعالج المياه المصاحبة وتُعاد حقنها. الضواغط والمضخات وإنارتها وتسخينها الكهربائي كلها تحتاج لوحات توزيع Ex وصناديق توصيل.' },
    { s: 'gosp', f: ['zone', 'mcc'], en: 'The whole process area is classified Zone 1 and Zone 2. The MCC and control room stay outside it in the safe area, and cables cross the boundary on trays. When you read an RFQ, the area classification drawing tells you which tags need Ex equipment.',
      ar: 'تُصنَّف منطقة العمليات كلها منطقة 1 ومنطقة 2. ويبقى مركز التحكم بالمحركات وغرفة التحكم خارجها في المنطقة الآمنة، وتعبر الكابلات الحد على المجاري. عند قراءة طلب عرض سعر يخبرك مخطط تصنيف المناطق بالأرقام التي تحتاج معدات Ex.' },
    { s: 'chain', f: ['tanks', 'pipeline', 'substation'], en: 'Midstream: crude is stored in floating-roof tanks, where the space inside is Zone 0, then moved by pipeline with pump stations along the way. Each station has a substation feeding its motors, and Ex equipment around the pumps.',
      ar: 'القطاع الأوسط: يُخزَّن الخام في خزانات ذات أسقف عائمة، والفراغ داخلها منطقة 0، ثم يُنقل بخطوط الأنابيب مع محطات ضخ على الطريق. لكل محطة محطة فرعية تغذي محركاتها، ومعدات Ex حول المضخات.' },
    { s: 'refine', f: ['furnace', 'column'], en: 'Downstream, a refinery heats crude in a furnace and feeds it into a distillation column. Vapours rise and condense on trays at different heights according to their boiling points.',
      ar: 'في قطاع المصب تسخّن المصفاة الخام في فرن وتدفعه إلى برج التقطير. تصعد الأبخرة وتتكثف على صوانٍ على ارتفاعات مختلفة بحسب درجات غليانها.' },
    { s: 'refine', f: ['lpg', 'naphtha', 'kero', 'diesel', 'resid'], en: 'Light products leave at the top: LPG and naphtha for gasoline. Kerosene and jet fuel come out in the middle, diesel lower, and heavy residue at the bottom goes to further conversion units.',
      ar: 'تخرج المنتجات الخفيفة من الأعلى: غاز البترول المسال والنافثا للبنزين. ويخرج الكيروسين ووقود الطائرات من الوسط، والديزل أسفل منه، والمتبقي الثقيل من القاع إلى وحدات تحويل أخرى.' },
    { s: 'refine', f: ['hydro'], n: { hydro: ['Hydrogen → IIC equipment', 'هيدروجين ← معدات IIC'] }, en: 'Hydrotreaters remove sulphur using hydrogen. Hydrogen is gas group IIC, so stations, DBs and junction boxes in these units must be IIC rated. This is one of the most common reasons an RFQ asks for IIC.',
      ar: 'تزيل وحدات المعالجة بالهيدروجين الكبريت باستخدام الهيدروجين. والهيدروجين من مجموعة الغاز IIC، لذا يجب أن تكون المحطات واللوحات وصناديق التوصيل في هذه الوحدات مصنفة IIC. وهذا من أكثر أسباب طلب IIC في طلبات عروض الأسعار.' },
    { s: 'refine', f: ['lng', 'petchem', 'jetty'], en: 'Gas is liquefied at −162 °C in LNG trains for export, or cracked into ethylene for plastics. Ethylene is IIB. Products leave by tanker from export jetties, which are hazardous areas exposed to salt air: 316L and GRP equipment territory.',
      ar: 'يُسال الغاز عند −162 °م في قطارات التسييل للتصدير، أو يُكسَّر إلى إيثيلين للبلاستيك. والإيثيلين من مجموعة IIB. وتغادر المنتجات بالناقلات من أرصفة التصدير، وهي مناطق خطرة معرضة لهواء مالح: موطن معدات 316L وGRP.' },
    { s: 'chain', f: ['exzones'], en: 'Here is where Ex equipment lives along the chain: LCSs and Ex d boxes at the wells, control stations and Ex de DBs at the GOSP, cable tray on every pipe rack, Zone 0 inside the tanks, Ex DBs and LCSs at refinery pumps, and the LV switchgear in the safe-area substation feeding them all.',
      ar: 'هنا مكان معدات Ex على طول السلسلة: محطات تحكم محلية وصناديق Ex d عند الآبار، ومحطات تحكم ولوحات Ex de في معمل الفصل، ومجاري كابلات على كل حامل أنابيب، والمنطقة 0 داخل الخزانات، ولوحات Ex ومحطات محلية عند مضخات المصفاة، ولوحات الجهد المنخفض في المحطة الفرعية الآمنة تغذيها جميعاً.' },
  ],
}
