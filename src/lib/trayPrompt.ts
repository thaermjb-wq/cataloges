// The teacher for the full 3D cable tray system: a guided walk along the route, and the prompt
// that lets the AI answer while driving the model (open a part, a sub-part, or point at several).
import { retrieve } from '../content/knowledge'
import type { Quote } from '../content/quoteCatalog'
import type { System, Tx } from '../content/traySystem'
import { sourceBlock, type Turn } from './teacher'
import type { Project } from './trayLayout'

type Step = { f: string[]; n?: Record<string, Tx>; x?: number; en: string; ar: string }
export const TOUR: Step[] = [
  { f: [], en: 'This is a complete cable ladder route as it is built on a plant. Power cables come up from the substation trench, climb a riser, run along the power tier of the pipe rack, split at a tee to feed a motor, and turn under a platform. Above them, the instrument tier carries signal cables under a cover. Every part has a catalog number, and every one can be opened.',
    ar: 'هذا مسار سلّم كابلات كامل كما يُبنى في المصنع. تصعد كابلات القوى من خندق المحطة الفرعية عبر صاعد، وتمتد على طابق القوى في حامل الأنابيب، وتتفرع عند وصلة T لتغذية محرك، ثم تنعطف تحت منصة. وفوقها يحمل طابق الأجهزة كابلات الإشارة تحت غطاء. لكل جزء رقم كتالوج، ويمكن فتح كل جزء.' },
  { f: ['rack', 'secsteel'], n: { rack: ['3 m between beams', 'بحر 3 م بين العوارض'], secsteel: ['added for the tray', 'مضاف للحامل'] }, en: 'Start with the structure. The rack gives the tray a support every 3 metres, and that span decides the tray series: the load table is read at the span. Where the rules need a support and the rack has none, the tray designer asks for secondary steel, here at the expansion joint and under the tee branch.',
    ar: 'ابدأ بالهيكل. يعطي الحامل دعامة كل 3 أمتار، وهذا البحر يحدد سلسلة الحامل: يُقرأ جدول الأحمال عند البحر. وحيث تتطلب القواعد دعامة ولا توجد في الهيكل، يطلب المصمم فولاذاً ثانوياً، هنا عند وصلة التمدد وتحت فرع الوصلة T.' },
  { f: ['riser', 'vo', 'riserpost'], n: { vo: ['radius ≥ 12 × cable OD', 'نصف القطر ≥ 12 × قطر الكابل'], riser: ['cables strapped', 'الكابلات مربوطة'] }, en: 'The cables rise on a vertical ladder fixed to a post, strapped to the rungs so their weight does not hang on the bend. At the top, a vertical outside bend lays them onto the rack. Its radius is chosen from the largest cable: 12 times a 57 mm cable is 684 mm, so a 36 inch radius is used.',
    ar: 'تصعد الكابلات على سلّم عمودي مثبت إلى عمود، مربوطة بالدرجات حتى لا يتعلق وزنها بالانحناء. في الأعلى يضعها انحناء رأسي خارجي على الحامل. يُختار نصف قطره من أكبر كابل: 12 ضعف كابل 57 مم يساوي 684 مم، فيُستخدم نصف قطر 36 بوصة.' },
  { f: ['s1'], n: { s1: ['series from the load table', 'السلسلة من جدول الأحمال'] }, en: 'Each straight section is two I-beam side rails joined by rungs. The part number reads like a sentence: series, finish, rung spacing, width and length. Hot-dip galvanized after fabrication is the choice for outdoor plant in the Gulf.',
    ar: 'كل مقطع مستقيم قضيبان جانبيان بمقطع I تربطهما درجات. يُقرأ رقم القطعة كجملة: السلسلة، التشطيب، تباعد الدرجات، العرض، الطول. الجلفنة بالغمس الساخن بعد التصنيع هي الخيار للمواقع الخارجية في الخليج.' },
  { f: ['splice'], n: { splice: ['¼ span: low bending', 'ربع البحر: عزم منخفض'] }, en: 'Sections are joined by splice plates bolted outside the rails. This joint sits a quarter of the span from the beam, where the bending moment is small. The plates are also the earth path, so a standard splice needs no jumper.',
    ar: 'تُربط المقاطع بألواح وصل مثبتة خارج القضبان. تقع هذه الوصلة على ربع البحر من العارضة حيث عزم الانحناء صغير. والألواح هي مسار التأريض أيضاً، فلا تحتاج الوصلة القياسية إلى وصلة ربط.' },
  { f: ['exp', 'jumper', 'guide', 'holddown'], n: { exp: ['25 mm movement', 'حركة 25 مم'], jumper: ['keeps earth continuity', 'يحافظ على استمرارية التأريض'], guide: ['slides', 'ينزلق'], holddown: ['anchor', 'تثبيت'] }, en: 'In Gulf sun the steel reaches 70 to 85 degrees, so the run must be free to grow. The expansion splice has slotted holes and a gap, bonding jumpers carry earth current across it, guides let the tray slide, and a hold-down anchors one support per segment.',
    ar: 'تحت شمس الخليج يصل الفولاذ إلى 70–85 درجة، فيجب أن يتمدد المسار بحرية. لوصلة التمدد ثقوب مستطيلة وفجوة، وتنقل وصلات الربط تيار التأريض عبرها، وتسمح الموجّهات بانزلاق الحامل، ويثبّت مشبك التثبيت دعامة واحدة في كل قطعة.' },
  { f: ['tee', 'brc'], n: { tee: ['support each end ≤ 600 mm', 'دعامة لكل طرف ≤ 600 مم'], brc: ['ride on the branch side', 'على جهة الفرع'] }, en: 'The tee splits the run. Cables for the motor travel on the branch side of the tray, so they turn into the branch without crossing the through cables. Each of the tee\'s three ends needs a support within 600 millimetres.',
    ar: 'تقسم الوصلة T المسار. تسير كابلات المحرك على جهة الفرع في الحامل لتنعطف إليه دون أن تتقاطع مع الكابلات المستمرة. يحتاج كل طرف من أطراف الوصلة الثلاثة دعامة ضمن 600 مم.' },
  { f: ['red', 'branch', 'vo2'], n: { red: ['one rail stays straight', 'يبقى قضيب مستقيماً'], vo2: ['24 in radius is enough', 'نصف قطر 24 بوصة يكفي'] }, en: 'Only two cables continue, so an offset reducer narrows the branch to 12 inches, keeping one rail straight. The branch crosses the rack girder and a smaller vertical bend drops it beside the equipment.',
    ar: 'يستمر كابلان فقط، فيضيّق مصغّر جانبي الفرع إلى 12 بوصة مع إبقاء قضيب مستقيماً. يعبر الفرع العارضة الطولية، ثم ينزله انحناء رأسي أصغر بجانب المعدات.' },
  { f: ['motor', 'lcs', 'gland'], n: { gland: ['same Ex type as the box', 'نفس نوع Ex للصندوق'], lcs: ['Ex de', 'Ex de'], motor: ['Ex eb', 'Ex eb'] }, en: 'Here the tray meets the hazardous-area equipment: an Ex eb motor and an Ex de local control station. The cable enters each through a certified Ex gland that matches the enclosure\'s protection, seals the sheath and earths the armour.',
    ar: 'هنا يلتقي الحامل بمعدات المنطقة الخطرة: محرك Ex eb ومحطة تحكم محلية Ex de. يدخل الكابل كلاً منهما عبر جلاند Ex معتمد يطابق حماية الغلاف، ويحكم الغلاف، ويؤرض التسليح.' },
  { f: ['hb', 'trapeze', 'platform'], n: { trapeze: ['support at 45°', 'دعامة عند 45°'], hb: ['≤ 600 mm to supports', '≤ 600 مم إلى الدعامات'] }, en: 'At the end of the rack the run turns under a platform. With no beam below, it hangs on trapezes from beam clamps. A horizontal bend needs supports near both ends and one at its 45 degree point; that trapeze crosses diagonally, so it is longer.',
    ar: 'في نهاية الحامل ينعطف المسار تحت منصة. ولعدم وجود عارضة تحته يُعلَّق على أراجيح بمشابك عوارض. يحتاج الانحناء الأفقي دعامات قرب طرفيه وواحدة عند نقطة 45 درجة؛ وتلك الأرجوحة تعبره قطرياً فهي أطول.' },
  { f: ['earth'], n: { earth: ['bonded to the rack', 'مربوط بالهيكل'] }, en: 'B-Line steel tray is a listed equipment grounding conductor, but IEC projects usually also run a bare copper conductor along it, clamped to the rail and bonded to the rack at each bent.',
    ar: 'حوامل B-Line الفولاذية معتمدة كموصّل تأريض للمعدات، لكن مشاريع IEC تمد عادةً موصّلاً نحاسياً عارياً بجانبها، مثبتاً بالقضيب ومربوطاً بالهيكل عند كل إطار.' },
  { f: ['tier2', 'barrier', 'instr', 'cover2'], x: 0.6, n: { barrier: ['IS separated', 'فصل IS'], cover2: ['solid cover', 'غطاء مصمت'] }, en: 'Lift the layers to see the instrument tier. A barrier strip separates the blue intrinsically safe cables from other control cables, as IEC 60079-14 requires, and a solid cover with heavy-duty clamps shields them from the sun.',
    ar: 'ارفع الطبقات لترى طابق الأجهزة. يفصل شريط حاجز كابلات الأمان الذاتي الزرقاء عن كابلات التحكم الأخرى كما تتطلب IEC 60079-14، ويحميها غطاء مصمت بمشابك ثقيلة من الشمس.' },
  { f: ['pwr.arm'], en: 'Finally, open one power cable. Copper cores, XLPE insulation, bedding, steel wire armour and the outer sheath: the armour is what the gland clamps and earths, and the outside diameter is what sets the fill and the bending radius of every fitting on this route.',
    ar: 'وأخيراً افتح كابل قوى. قلوب نحاسية، عزل XLPE، حشوة، تسليح أسلاك فولاذية، والغلاف الخارجي: التسليح هو ما يمسكه الجلاند ويؤرضه، والقطر الخارجي هو ما يحدد الامتلاء ونصف قطر انحناء كل قطعة في هذا المسار.' },
]

const isArabic = (s: string) => /[؀-ۿ]/.test(s)
export function sysTurns(o: { sys: System; lang: 'en' | 'ar'; q: string; step: 'local' | 'web'; web: boolean; history: Turn[]; extra?: string; drill: string | null; kid: string | null; quote: Quote | null }) {
  const { sys, q } = o
  const ar = o.lang === 'ar' || isArabic(q)
  const chunks = retrieve(q + ' ' + o.history.slice(-1).map(h => h.q).join(' ') + ' cable tray ladder B-Line', { product: 'ct', variant: -1, lang: o.lang, budget: 14000 })
  const sp = sys.spec
  const catalog = sys.parts.map(p => `- ${p.id}: ${p.n[0]}${p.pn ? ` [${p.pn}]` : ''}. Sub-parts: ${p.kids.map(k => `${p.id}.${k.id}=${k.n[0]}`).join('; ')}`).join('\n')
  const facts = sys.parts.map(p => `${p.id}: ${p.d[0]}${p.facts ? ' Facts: ' + p.facts.map(f => `${f[0]} ${f[2]}`).join('; ') + '.' : ''}${p.rules ? ' Rules: ' + p.rules.map(r => r[0]).join(' ') : ''}`).join('\n')
  const checks = sys.checks.map(c => `${c.t[0]}: ${c.ok === false ? 'FAILS' : c.ok ? 'passes' : 'info'}`).join('; ')
  const rules = `You are the lecturer for an interactive 3D model of a complete Eaton B-Line steel cable ladder route on a pipe rack in an oil and gas plant. The learner sees the model and you control it, like an instructor walking a trainee along a real installation and opening parts to show them.

${sourceBlock(o.step, o.web)}

THE ROUTE AS BUILT NOW: ${sp.w} in wide, series ${sp.series} (${sp.rail} in rail), ${sp.rung} in rungs, ${sp.finish === 'G' ? 'hot-dip galvanized after fabrication (G)' : 'pre-galvanized (P)'}, ${sp.cover} cover on the power tier, fittings ${sp.rad} in radius.${o.drill ? ` The learner has opened "${o.drill}"${o.kid ? `, sub-part "${o.kid}"` : ''}.` : ''}
Rule checks on this layout: ${checks}.
${o.quote ? `A quote is loaded on the model: ${o.quote.title}. Lines: ${o.quote.lines.map(l => `${l.qty} ${l.unit} ${l.pn}`).join('; ')}.` : ''}

PARTS OF THE MODEL (id: name [part number]. Sub-parts id=name):
${catalog}

WHAT EACH PART IS (course notes for this model; treat as resources):
${facts}

OUTPUT FORMAT (plain text; no Markdown headings, tables or bullet symbols):
Line 1: @@TIER followed by the sources you actually used, in order, from: resources, web, training.
Then 2 to 5 short paragraphs (2 to 4 sentences each), like spoken explanation. Before EACH paragraph write one line that sets the 3D view for it:
@@VIEW {"focus":["splice"],"notes":{"splice":"short callout"}}
"focus" = ONE part id to open that part (the camera flies in, the part comes apart into its sub-parts and the rest fades), or "part.sub" to open a sub-part (for example "pwr.arm"), or SEVERAL part ids to point at them together on the whole route, or [] for the whole route. "notes" = {"part id": "callout under 40 characters"} written on the parts when several are shown. Optional "explode": 0 to 1 lifts the covers and cables off the route to show what is under them.
Move the view from paragraph to paragraph so the model follows what you say. Use only the ids listed above.
After the last paragraph write one line: @@NEXT followed by 3 short follow-up questions, separated by " | " (in the answer language).
Write in ${ar ? 'Arabic (Modern Standard). Keep catalog numbers, standards and Ex markings in Latin script' : 'English, plain and short'}.

COURSE RESOURCES:
${chunks.map((c, i) => `[S${i + 1}] ${c.title}\n${c.text}`).join('\n\n')}`
  const turns: { role: 'user' | 'assistant'; content: string }[] = [{ role: 'user', content: rules + (o.extra ? `\n\nCONTEXT THE LEARNER BROUGHT:\n${o.extra}` : '') }]
  for (const h of o.history.slice(-4)) turns.push({ role: 'user', content: h.q }, { role: 'assistant', content: h.a })
  turns.push({ role: 'user', content: q })
  return turns
}

/* ---------- the project built from an inquiry ---------- */
type PTx = [string, string]
const KN: Record<string, PTx> = { str: ['straight sections', 'المقاطع المستقيمة'], fit: ['fittings', 'القطع الخاصة'], spl: ['splice plates', 'ألواح الوصل'], exp: ['expansion splices', 'وصلات التمدد'], jmp: ['bonding jumpers', 'وصلات الربط'], hd: ['hold-down clamps', 'مشابك التثبيت'], gd: ['guides', 'الأدلة'], trap: ['trapeze kits', 'أطقم الترابيز'], rod: ['hanger rods', 'قضبان التعليق'], post: ['vertical supports', 'الدعامات الرأسية'], cov: ['covers', 'الأغطية'], fcov: ['fitting covers', 'أغطية القطع'], cclamp: ['cover clamps', 'مشابك الأغطية'], gclamp: ['ground clamps', 'مشابك التأريض'], drop: ['drop-outs', 'مخارج الكابلات'], rack: ['pipe rack steel', 'حديد حامل الأنابيب'], equip: ['equipment', 'المعدات'], cond: ['earth conductor', 'موصل التأريض'] }
export function projCounts(p: Project) {
  const c: Record<string, number> = {}
  for (const i of p.insts) { const k = p.items.get(i.item)!.kind; c[k] = (c[k] ?? 0) + 1 }
  let bolts = 0
  for (const i of p.insts) for (const pc of p.items.get(i.item)!.pieces) if (pc.ident === 'rncb' || pc.ident === 'sfhn') bolts += pc.q
  return { c, bolts }
}
export function projLecture(p: Project, lang: 'en' | 'ar') {
  const { c, bolts } = projCounts(p)
  const ar = lang === 'ar', n = (k: string) => c[k] ?? 0
  const s: { f: string[]; en: string; ar: string }[] = [
    { f: [], en: `This is your inquiry built as a whole project: ${p.quote.title}, ${n('str')} straight sections and ${n('fit')} fittings laid out as one route, with everything a real installation needs added by the rules. Every part you see is an instance of a catalog item, and every one can be clicked.`, ar: `هذا استفسارك مبنيًا كمشروع كامل: ${p.quote.title}، ${n('str')} مقطعًا مستقيمًا و${n('fit')} قطعة خاصة في مسار واحد، مع كل ما يحتاجه التركيب الحقيقي حسب القواعد. كل جزء تراه نسخة من صنف كتالوج ويمكن النقر عليه.` },
    { f: ['kind:str'], en: `The ladder sections carry the cables. They come in fixed catalog lengths, so the riser, the drops and the short pieces are cut on site: the route shows those as field cuts.`, ar: 'المقاطع السلمية تحمل الكابلات. تأتي بأطوال ثابتة، لذا يقص الصاعد والنزلات والقطع القصيرة في الموقع، ويظهرها المسار كقطع ميدانية.' },
    { f: ['kind:fit'], en: `The fittings change direction, level and width: horizontal bends at the rack corners, tees and crosses for branches, vertical bends where the run climbs or drops, a reducer where the run narrows. Each has 3 inch tangents for splicing.`, ar: 'القطع الخاصة تغير الاتجاه والمستوى والعرض: أكواع أفقية عند زوايا الحامل، وتفريعات وتقاطعات للفروع، وأكواع رأسية للصعود والنزول، ومخفض حيث يضيق المسار.' },
    { f: ['kind:spl'], en: `There is a splice at every joint: ${n('spl')} pairs on this route. They also carry the earth path, which is why standard splices need no jumper.`, ar: `عند كل وصلة ألواح وصل: ${n('spl')} زوجًا في هذا المسار. وهي تحمل مسار التأريض، لذلك لا تحتاج الوصلات العادية إلى وصلة ربط.` },
    { f: ['id:rncb'], en: `Look at the hardware: ${bolts} carriage bolts and flange nuts hold this route together. The domed bolt heads sit inside the tray so cables slide over them.`, ar: `انظر إلى العتاد: ${bolts} مسمارًا وصامولة تمسك هذا المسار. رؤوس المسامير المقببة داخل الحامل لتنزلق الكابلات فوقها.` },
    { f: ['kind:exp', 'kind:jmp'], en: `Steel grows in the sun, so the run has ${n('exp')} expansion splices, each with a bonding jumper on both rails because a sliding joint cannot be trusted to carry fault current.`, ar: `الحديد يتمدد في الشمس، لذلك في المسار ${n('exp')} وصلة تمدد، ولكل منها وصلتا ربط لأن الوصلة المنزلقة لا يعتمد عليها في تيار العطل.` },
    { f: ['kind:hd', 'kind:gd'], en: `On the rack, the tray is anchored with hold-down clamps at one support in the middle of each expansion segment and guided at others, so it expands both ways instead of pushing the rack.`, ar: 'على الحامل يثبت الحامل بمشابك عند دعامة في منتصف كل جزء تمدد ويوجه عند الأخرى، فيتمدد في الاتجاهين بدل دفع الهيكل.' },
    { f: ['kind:trap', 'kind:rod'], en: `The branches hang on ${n('trap')} catalog trapeze kits: a pre-cut channel, two clamp-guides, channel nuts, square washers and nuts in one box, on two threaded rods each.`, ar: `الفروع معلقة على ${n('trap')} طقم ترابيز: قناة مقطوعة، ومشبكان، وصواميل قناة، ووردات مربعة وصواميل في علبة واحدة، على قضيبين ملولبين.` },
    ...(n('cov') ? [{ f: ['kind:cov', 'kind:cclamp'], en: `Covers keep sun and falling objects off the cables; outdoors the heavy-duty clamps wrap around the tray so wind cannot lift them.`, ar: 'الأغطية تحمي الكابلات من الشمس والأجسام الساقطة؛ وفي الخارج تلتف المشابك الثقيلة حول الحامل حتى لا ترفعها الرياح.' }] : []),
    { f: ['kind:gclamp', 'kind:cond'], en: `Finally the earth: a separate conductor runs along the main tray, clamped to every section. Then check the quote against the route in the side panel: anything the route needs that the quote misses is listed there.`, ar: 'وأخيرًا التأريض: موصل منفصل بطول الحامل الرئيسي مربوط بكل مقطع. ثم قارن العرض بالمسار في اللوحة الجانبية: كل ما يحتاجه المسار وينقص العرض مذكور هناك.' },
  ]
  return s.map(x => ({ text: ar ? x.ar : x.en, view: { focus: x.f } }))
}
export function projTurns(o: { p: Project; lang: 'en' | 'ar'; q: string; step: 'local' | 'web'; web: boolean; history: Turn[]; extra?: string; sel: string }) {
  const { p, q } = o
  const ar = o.lang === 'ar' || isArabic(q)
  const { c, bolts } = projCounts(p)
  const chunks = retrieve(q + ' cable tray ladder B-Line installation supports splice', { product: 'ct', variant: -1, lang: o.lang, budget: 12000 })
  const pns = [...new Set([...p.items.values()].map(d => `${d.pn} = ${d.n[0]} (${d.kind})`))].slice(0, 60).join('\n')
  const rules = `You are the lecturer for an interactive 3D model of a whole cable tray PROJECT built from the learner's inquiry: ${p.quote.title}. Every placed part is an instance of an Eaton B-Line catalog item; the learner can click any one and see all of that kind.

${sourceBlock(o.step, o.web)}

PROJECT: ${p.ks.w} in wide, series ${p.ks.series}, ${p.ks.rung} in rungs, finish ${p.ks.fin}, fitting radius ${p.ks.rad} in, ${p.spec.levels} tier(s), span ${p.spec.spanM} m, cover ${p.spec.cover}.
Counts on the model: ${Object.entries(c).map(([k, v]) => `${v} ${KN[k]?.[0] ?? k}`).join(', ')}; ${bolts} bolts and nuts.
Quote vs model: ${p.recon.map(r => `${r.pn}: quoted ${r.quoted ?? '-'}, model ${r.built}`).join('; ')}.
${o.sel ? `The learner is looking at: ${o.sel}.` : ''}
CATALOG ITEMS ON THE MODEL (catalog no. = name (kind)):
${pns}

OUTPUT FORMAT (plain text; no Markdown):
Line 1: @@TIER followed by the sources you used, in order, from: resources, web, training.
Then 2 to 5 short paragraphs. Before EACH paragraph write one line that sets the 3D view:
@@VIEW {"focus":["kind:fit"]}
focus items: "kind:<kind>" for all of a kind (kinds: str, fit, spl, exp, jmp, hd, gd, trap, rod, post, cov, fcov, cclamp, gclamp, drop, rack, equip, cond), "pn:<catalog no.>" for one catalog item from the list above, "id:rncb" or "id:sfhn" for the splice bolts or nuts, or [] for the whole project.
After the last paragraph: @@NEXT followed by 3 short follow-up questions separated by " | ".
Write in ${ar ? 'Arabic (Modern Standard); keep catalog numbers in Latin script' : 'English, plain and short'}.

COURSE RESOURCES:
${chunks.map((x, i) => `[S${i + 1}] ${x.title}\n${x.text}`).join('\n\n')}`
  const turns: { role: 'user' | 'assistant'; content: string }[] = [{ role: 'user', content: rules + (o.extra ? `\n\nCONTEXT THE LEARNER BROUGHT:\n${o.extra}` : '') }]
  for (const h of o.history.slice(-4)) turns.push({ role: 'user', content: h.q }, { role: 'assistant', content: h.a })
  turns.push({ role: 'user', content: q })
  return turns
}
export const KIND_NAMES = KN
