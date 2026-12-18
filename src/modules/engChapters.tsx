// In depth for one product, built on its ordering code: Part 1 decodes the part number and opens one chapter
// per characteristic the code encodes (the gateway into its engineering); Part 2 covers the characteristics
// the code does not carry (datasheet and certificate); Part 3 is the engineering overview of the product type
// and the catalogue chapters. The teaching text is ours (content/eng); options, values and pages come from
// the owner's private catalogue register at run time.
import type { ReactNode } from 'react'
import type { DeepChapter, Track, Tx } from '../content/deep'
import { charOf, CHARS, type EChar, type EType } from '../content/eng'
import type { OKey, OSeg } from '../lib/okeys'

const L = (ar: boolean, x: Tx) => (ar ? x[1] : x[0])
const pre = (a: Tx, b: Tx): Tx => [`${a[0]}: ${b[0]}`, `${a[1]}: ${b[1]}`]
const EXSRC: DeepChapter['src'] = ['principles', 'exbasic', 'chdigest']

// a characteristic's options compared, and the codes this product's catalogue gives it
function OptTable({ c, segs, ar }: { c: EChar; segs: OSeg[]; ar: boolean }) {
  return <div className="eng-opts">
    {segs.filter(s => s.o.length).map((s, i) => <div key={i} className="scroll-x"><p className="eng-cap">{ar ? 'في رقم القطعة' : 'In the part number'}: {s.t}{s.cf ? ` (${ar ? 'للتأكيد' : 'confirm'})` : ''}</p><table className="deep-facts">
      <thead><tr><th>{ar ? 'الرمز' : 'Code'}</th><th>{ar ? 'المعنى' : 'Meaning'}</th></tr></thead>
      <tbody>{s.o.map(o => <tr key={o[0]}><td dir="ltr"><code>{o[0]}</code></td><td>{o[1]}{o[2] ? <small className="note"> · {o[2]}</small> : null}</td></tr>)}</tbody></table></div>)}
    {c.opts.length > 0 && <div className="scroll-x"><p className="eng-cap">{ar ? 'الخيارات: المزايا والحدود ومتى تختار كلًّا منها' : 'The options: advantages, limits and when to choose each'}</p><table className="deep-facts eng-cmp">
      <thead><tr><th>{ar ? 'الخيار' : 'Option'}</th><th>{ar ? 'المزايا' : 'Advantages'}</th><th>{ar ? 'الحدود' : 'Limits'}</th><th>{ar ? 'متى' : 'When'}</th></tr></thead>
      <tbody>{c.opts.map((o, i) => <tr key={i}><th>{L(ar, o.o)}</th><td data-l={ar ? 'المزايا' : 'Advantages'}>{L(ar, o.pro)}</td><td data-l={ar ? 'الحدود' : 'Limits'}>{L(ar, o.con)}</td><td data-l={ar ? 'متى' : 'When'}>{L(ar, o.when)}</td></tr>)}</tbody></table></div>}
  </div>
}

function charChapter(part: 1 | 2 | 3, c: EChar, track: Track, ar: boolean, segs: OSeg[], data: [string, string][], src: string | undefined): DeepChapter {
  const tray = track === 'tray'
  return {
    id: `e${part}-${c.id}`, track, t: c.n, lead: c.mean,
    p: [pre(['The challenge', 'التحدي'], c.chall), pre(['The science', 'العلم'], c.sci), pre(['How the product answers it', 'كيف يجيب المنتج'], c.sol),
      pre(['What the choice changes', 'ما يغيّره الاختيار'], c.affects), pre(['How to choose', 'كيف تختار'], c.crit), pre(['Ask the inquiry', 'اسأل في الطلب'], c.ask)],
    ...(data.length ? { facts: { h: [['From the datasheet and certificate', 'من ورقة البيانات والشهادة'], ['Value', 'القيمة']], rows: data.map(([l, v]) => [[l, l], [v, v]] as [Tx, Tx]) } } : {}),
    fig: c.fig, confirm: c.cf, ex: c.code, exHead: ['Where it shows: ordering code, datasheet, certificate', 'أين يظهر: رمز الطلب وورقة البيانات والشهادة'],
    src: tray ? ['tray'] : EXSRC,
    ...(src && segs.length ? { cite: `${src} (${ar ? 'الخيارات' : 'options'}); ${ar ? 'الشرح الهندسي بأسلوبنا' : 'engineering explanation in our own words'}` } : {}),
    node: segs.some(s => s.o.length) || c.opts.length ? <OptTable c={c} segs={segs} ar={ar} /> : undefined,
  }
}

export type EngBuild = {
  ar: boolean; track: Track; type: EType | null; key: OKey | null
  code: (k: OKey) => ReactNode          // the live ordering-code tool
  noKey: Tx                             // what to say when the range has no configurable key
  only?: string[] | null                // the characteristics that apply to this product (else the type's)
  models?: string[]                     // catalogue order numbers, shown when there is no key
}
// characteristics of protection and rating (Part 2) vs construction and installation (Part 3)
const RATE = new Set(['prot', 'epl', 'gas', 'tclass', 'amb', 'ip', 'ik', 'cert', 'rated', 'curve', 'bcap', 'rcd', 'volt', 'lum', 'eff', 'cct', 'beam', 'emerg', 'tseries', 'tsupp'])

function ModelTable({ models, ar }: { models: string[]; ar: boolean }) {
  return <div className="scroll-x"><p className="eng-cap">{ar ? 'أرقام الطلب في الكتالوج' : 'Order numbers in the catalogue'} ({models.length})</p>
    <table className="deep-facts"><thead><tr><th>{ar ? 'رقم الطلب' : 'Order no.'}</th><th>{ar ? 'الوصف' : 'Description'}</th></tr></thead>
      <tbody>{models.slice(0, 40).map((m, i) => { const [c, ...d] = m.split(': '); return <tr key={i}><td dir="ltr"><code>{c}</code></td><td>{d.join(': ') || '—'}</td></tr> })}</tbody></table>
    {models.length > 40 && <p className="note">+{models.length - 40}</p>}</div>
}
// Part 1 and Part 2 chapters, and the engineering overview for Part 3
export function engChapters(b: EngBuild): { p1: DeepChapter[]; p2: DeepChapter[]; p3: DeepChapter[]; ov: DeepChapter | null } {
  const { ar, track, type, key } = b
  const segsOf: Record<string, OSeg[]> = {}
  const order: string[] = []
  for (const s of key?.segs ?? []) {
    if (!s.o.length) continue
    const c = charOf(s, type)
    if (!c) continue
    if (!segsOf[c.id]) { segsOf[c.id] = []; order.push(c.id) }
    segsOf[c.id].push(s)
  }
  const dataOf = (id: string) => (key?.data ?? []).filter(d => d[2] === id).map(d => [d[0], d[1]] as [string, string])
  const code: DeepChapter = key ? {
    id: 'e-code', track, t: ['Decode the part number', 'فك رقم القطعة'],
    lead: [`${key.ex}: every segment is a choice the application makes. Tap a segment to see its options and open the engineering behind it.`, `${key.ex}: كل مقطع اختيار يفرضه التطبيق. اضغط على مقطع لترى خياراته وتفتح الهندسة وراءه.`],
    p: [['Read it both ways: from the application to the number (pick each option from what the site needs), and from a number back to the application (type it and see what each segment says).', 'اقرأه في الاتجاهين: من التطبيق إلى الرقم (اختر كل خيار مما يحتاجه الموقع)، ومن الرقم إلى التطبيق (اكتبه وانظر ماذا يقول كل مقطع).'],
      ['What the code does not carry (voltage range, marking, ambient, certificate) is on the datasheet and the certificate: it is listed under the tool and in Part 2.', 'ما لا يحمله الرمز (مدى الجهد والعلامة وحرارة المحيط والشهادة) موجود في ورقة البيانات والشهادة: يظهر تحت الأداة وفي الجزء 2.']],
    ex: ['', ''], src: [], cite: key.src, node: b.code(key), nodeFirst: true,
  } : {
    id: 'e-code', track, t: ['The part number', 'رقم القطعة'], lead: b.noKey,
    p: [['Each catalogue number is a fixed build: find the row that matches the application in the table, then check its protection, rating and construction in Parts 2 and 3. The pages provided do not explain the number segment by segment, so do not build a number by hand: copy it from the table and confirm it.', 'كل رقم في الكتالوج تركيبة ثابتة: ابحث عن الصف المطابق للتطبيق في الجدول، ثم تحقق من حمايته وتقنينه وتركيبه في الجزأين 2 و3. الصفحات المتوفرة لا تشرح الرقم مقطعًا مقطعًا، فلا تبنِ رقمًا يدويًا: انسخه من الجدول وأكّده.']],
    ex: ['', ''], src: [], cite: ar ? 'سجل الكتالوج الخاص' : 'the private catalogue register',
    node: b.models?.length ? <ModelTable models={b.models} ar={ar} /> : undefined, nodeFirst: true,
  }
  const p1 = [code, ...order.map(id => charChapter(1, CHARS[id], track, ar, segsOf[id], dataOf(id), key?.src))]
  const rest = [...(b.only ?? type?.chars ?? []), ...(key?.data ?? []).map(d => d[2]).filter((x): x is string => !!x)]
    .filter((id, i, a) => a.indexOf(id) === i && CHARS[id] && !segsOf[id])
  const p2 = rest.filter(id => RATE.has(id)).map(id => charChapter(2, CHARS[id], track, ar, [], dataOf(id), key?.src))
  const p3 = rest.filter(id => !RATE.has(id)).map(id => charChapter(3, CHARS[id], track, ar, [], dataOf(id), key?.src))
  const ov: DeepChapter | null = type ? {
    id: 'e-ov', track, t: ['Engineering overview', 'نظرة هندسية عامة'], lead: pre(['Purpose', 'الغرض'], type.purpose),
    p: [pre(['The problem it solves', 'المشكلة التي يحلها'], type.problem), pre(['Application', 'التطبيق'], type.application), pre(['Construction', 'التركيب'], type.construction),
      pre(['Working principle', 'مبدأ العمل'], type.principle), pre(['In the system', 'في المنظومة'], type.integration), pre(['Variations', 'التنويعات'], type.variations)],
    ex: type.exreq, exHead: track === 'tray' ? ['Site and installation requirements', 'متطلبات الموقع والتركيب'] : ['Hazardous-area requirements', 'متطلبات المناطق الخطرة'],
    src: track === 'tray' ? ['tray'] : EXSRC, confirm: true,
  } : null
  return { p1, p2, p3, ov }
}

// The documents behind a product and what each one is for
export function docsChapter(track: Track, rows: [string, string][], cite: string): DeepChapter {
  return {
    id: 'e-docs', track, t: ['The documents behind it', 'الوثائق وراءه'],
    lead: ['Each document answers a different question; read them together before quoting.', 'كل وثيقة تجيب عن سؤال مختلف؛ اقرأها معًا قبل التسعير.'],
    p: [['The catalogue ordering table builds the part number; the datasheet gives what the code does not carry (electrical data, weights, ambient); the certificate is the legal basis of the marking.', 'جدول الطلب في الكتالوج يبني رقم القطعة؛ وورقة البيانات تعطي ما لا يحمله الرمز (البيانات الكهربائية والأوزان وحرارة المحيط)؛ والشهادة هي الأساس القانوني للعلامة.'],
      ['On an IECEx or ATEX certificate, read the schedule (the equipment and its variants), the marking, and the specific conditions of use: a number that ends in X has such conditions, and the installer must meet them.', 'في شهادة IECEx أو ATEX اقرأ الجدول (المعدة وتنويعاتها) والعلامة وشروط الاستخدام الخاصة: الرقم المنتهي بـ X له شروط كهذه، وعلى المركّب الالتزام بها.'],
      ['The installation manual gives torques, entry rules, cable and gland requirements and maintenance; dimension drawings fix the mounting and the space.', 'دليل التركيب يعطي عزوم الشد وقواعد المداخل ومتطلبات الكابل والجلند والصيانة؛ ورسومات الأبعاد تحدد التثبيت والمساحة.']],
    facts: rows.length ? { h: [['Document', 'الوثيقة'], ['In the register', 'في السجل']], rows: rows.map(([a, v]) => [[a, a], [v, v]] as [Tx, Tx]) } : undefined,
    ex: ['Quote from the ordering table, check the datasheet against the inquiry, and send the certificate with the offer when the inquiry asks for it.', 'سعّر من جدول الطلب، وطابق ورقة البيانات مع الطلب، وأرسل الشهادة مع العرض عندما يطلبها الطلب.'],
    exHead: ['In practice', 'في العمل'], src: track === 'tray' ? ['tray'] : EXSRC, cite: cite || undefined, confirm: true,
  }
}
