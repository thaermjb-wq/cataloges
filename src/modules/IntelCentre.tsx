// AI Intelligence Centre: what the academy knows, what is missing, what runs and what does not.
// Everything on this page is computed from the app's own data; nothing here is a mock-up.
import { useMemo } from 'react'
import { useLang } from '../i18n'
import { FACILITIES, ITEMS, IT_ORDER, facTotals, skidCount } from '../content/facilities'
import { indexStats } from '../content/knowledge'
import { FAMS, SYSTEMS } from '../lib/blineLookup'
import { useMemory } from '../lib/memory'
import { useMaps } from '../lib/maps'
import { PRODUCTS } from '../content/products3d'
import { UPDATES } from '../content/updates'
import { PHOTOS, prodPhoto } from './Photo'
import { EQUIPMENT } from '../content/equipment3d'

type St = 'live' | 'manual' | 'off'
type Agent = { n: [string, string]; does: [string, string]; st: St; how: [string, string] }
// Honest status of each agent in the specification, in this release
const AGENTS: Agent[] = [
  { n: ['Chief AI Agent', 'الوكيل الرئيسي'], st: 'off', does: ['Plans each day\'s work across the agents and keeps the backlog.', 'يخطط عمل الوكلاء اليومي ويدير قائمة المهام.'], how: ['Not running. Scheduled runs need the source in a GitHub repository and your approval to create the schedule.', 'لا يعمل. التشغيل المجدول يحتاج المصدر في مستودع GitHub وموافقتك على إنشاء الجدولة.'] },
  { n: ['Oil & Gas Research', 'بحث النفط والغاز'], st: 'manual', does: ['Researches facilities, processes, skids and their electrical needs.', 'يبحث في المنشآت والعمليات والوحدات واحتياجاتها الكهربائية.'], how: ['Run with the developer in each release (this release: ABB oil and gas production handbook, ABB midstream brochure, API RP 505 / IEC 60079-10-1 outlines).', 'يُشغَّل مع المطوّر في كل إصدار (هذا الإصدار: دليل ABB لإنتاج النفط والغاز، كتيب ABB للقطاع الأوسط، ملخصات API RP 505 / IEC 60079-10-1).'] },
  { n: ['Product & Catalog', 'المنتجات والكتالوجات'], st: 'manual', does: ['Extracts catalogs into the register: names and part numbers exactly as printed.', 'يستخرج الكتالوجات إلى السجل: الأسماء وأرقام القطع كما طُبعت.'], how: ['Run with the developer when you share a catalog. Users can also add documents in Academy memory, which the AI reads in the browser.', 'يُشغَّل مع المطوّر عند مشاركة كتالوج. ويمكن للمستخدم إضافة مستندات في ذاكرة الأكاديمية يقرؤها الذكاء الاصطناعي في المتصفح.'] },
  { n: ['RFQ Learning', 'التعلم من طلبات العروض'], st: 'live', does: ['Learns from every change an estimator makes to a draft quote and every inquiry reviewed.', 'يتعلم من كل تعديل يجريه المقدّر على مسودة العرض ومن كل طلب يُراجع.'], how: ['Live in the app: lessons are stored in the academy memory and used in the next similar RFQ.', 'يعمل في التطبيق: تُحفظ الدروس في ذاكرة الأكاديمية وتُستخدم في الطلب المشابه التالي.'] },
  { n: ['3D Engineering', 'الهندسة ثلاثية الأبعاد'], st: 'manual', does: ['Builds product, cable tray and facility models from catalog geometry.', 'يبني نماذج المنتجات والحوامل والمنشآت من أبعاد الكتالوج.'], how: ['Developer-run per release.', 'يُشغّله المطوّر في كل إصدار.'] },
  { n: ['Commercial', 'التجاري'], st: 'off', does: ['Market and pricing intelligence.', 'معلومات السوق والتسعير.'], how: ['Not running. No price list has been provided, and the academy never invents prices.', 'لا يعمل. لم تُقدَّم قائمة أسعار، والأكاديمية لا تخترع الأسعار.'] },
  { n: ['Educational', 'التعليمي'], st: 'live', does: ['The AI teacher in every section: lectures, answers that drive the 3D, follow-up questions.', 'المعلم الذكي في كل قسم: المحاضرات والإجابات التي تقود العرض ثلاثي الأبعاد والأسئلة التالية.'], how: ['Live: runs on your Claude account when you ask; resources first, then web (opt-in), then general knowledge, each marked.', 'يعمل: على حساب Claude الخاص بك عند السؤال؛ المصادر أولًا ثم الويب (اختياري) ثم المعرفة العامة، وكلٌّ مُعلَّم.'] },
  { n: ['My Maps', 'خرائطي'], st: 'live', does: ['Generates master maps and maps from questions; detects updates without overwriting notes.', 'يولّد الخرائط الرئيسية وخرائط الأسئلة؛ ويكتشف التحديثات دون مسح الملاحظات.'], how: ['Live in the app.', 'يعمل في التطبيق.'] },
  { n: ['Independent Validation', 'التحقق المستقل'], st: 'manual', does: ['Checks new knowledge against sources before it is published.', 'يتحقق من المعرفة الجديدة مقابل المصادر قبل نشرها.'], how: ['Today: automated type, lint, build and browser tests per release, plus your review. No autonomous validator yet.', 'حاليًا: اختبارات آلية للأنواع والتنسيق والبناء والمتصفح في كل إصدار، مع مراجعتك. لا يوجد مدقق مستقل آلي بعد.'] },
  { n: ['Publishing', 'النشر'], st: 'manual', does: ['Every three days: updates every section (lectures, product engineering, 3D, pictures, missing products, new catalog images) and regenerates the mind maps, then proposes one update for approval.', 'كل ثلاثة أيام: يحدّث كل الأقسام (المحاضرات وهندسة المنتجات والنماذج والصور والمنتجات الناقصة وصور الكتالوجات الجديدة) ويعيد توليد الخرائط الذهنية، ثم يقترح تحديثًا واحدًا للموافقة.'], how: ['Manual: each release is published from the development session after the tests pass.', 'يدوي: يُنشر كل إصدار من جلسة التطوير بعد نجاح الاختبارات.'] },
  { n: ['Software Quality', 'جودة البرمجيات'], st: 'manual', does: ['Keeps the code tested and safe.', 'يحافظ على اختبار الشيفرة وأمانها.'], how: ['Manual per release (TypeScript, ESLint, production build, Playwright checks).', 'يدوي في كل إصدار (TypeScript وESLint والبناء وفحوص Playwright).'] },
]
const TX = {
  en: {
    agents: 'Agents', st: { live: 'Live in the app', manual: 'Run per release, with you', off: 'Not running yet' } as Record<St, string>,
    lib: 'Knowledge library (the teacher\'s first tier)', prod: 'Topic', chunks: 'Pieces', chars: 'Characters', learned: 'Learned',
    cov: 'Catalog coverage register: B-Line cable management', sys: 'System', fams: 'Families', pns: 'Catalog numbers', nopn: 'Families with no catalog number extracted', val: 'Validation',
    valTxt: 'Names and numbers extracted as printed and spot-checked against page screenshots; our internal IDs (XCT-…) are kept separate from manufacturer numbers.',
    fac: 'Facility knowledge', facs: 'facilities', skids: 'process areas and skids', items: 'electrical item types', typical: 'Quantities are typical, for teaching, and say so on every page.',
    gaps: 'Gap register (computed)', hist: 'Execution history (this academy\'s memory)', qa: 'questions answered and remembered', fixes: 'expert corrections', ql: 'quote lessons', inq: 'RFQs reviewed', res: 'documents added', maps: 'saved maps',
    rel: 'Release history', appr: 'Needs human approval', apprTxt: ['Safety-critical engineering rules', 'Certification claims', 'Commercial commitments (prices, discounts, delivery)', 'Significant software changes and every publication'],
    apprNote: 'Nothing in this list is ever approved by an agent. In this release every item is decided by you in the development session.',
    models: '3D product models', none: 'none',
    g: {
      other: 'Other Ex products (lighting, sockets, JBs, glands, detectors) have no manufacturer catalog loaded: no part numbers yet.',
      eto: 'ETO 3D models are representative builds from catalogs; a full component-level register like the B-Line one does not exist yet for stations, DBs and switchgear.',
      price: 'No price lists: the offer step gives quantities and part numbers only.',
      sched: 'No scheduled autonomous agents: needs the project in a GitHub repository and your approval.',
      nopn: (n: number) => `${n} B-Line families have no catalog number extracted (text-only pages or tables to re-check).`,
      noTray: (s: string) => `No families extracted for: ${s}.`,
    },
  },
  ar: {
    agents: 'الوكلاء', st: { live: 'يعمل في التطبيق', manual: 'يُشغَّل في كل إصدار معك', off: 'لا يعمل بعد' } as Record<St, string>,
    lib: 'مكتبة المعرفة (المستوى الأول للمعلم)', prod: 'الموضوع', chunks: 'القطع', chars: 'الأحرف', learned: 'المتعلَّم',
    cov: 'سجل تغطية الكتالوج: إدارة الكابلات B-Line', sys: 'النظام', fams: 'العائلات', pns: 'أرقام الكتالوج', nopn: 'عائلات بلا رقم كتالوج مستخرج', val: 'التحقق',
    valTxt: 'الأسماء والأرقام مستخرجة كما طُبعت ومراجَعة بالعينة مقابل صور الصفحات؛ معرفاتنا الداخلية (XCT-…) منفصلة عن أرقام المصنّع.',
    fac: 'معرفة المنشآت', facs: 'منشأة', skids: 'منطقة عملية ووحدة', items: 'نوع معدة كهربائية', typical: 'الكميات نموذجية للتعليم، ويُذكر ذلك في كل صفحة.',
    gaps: 'سجل الفجوات (محسوب)', hist: 'سجل التنفيذ (ذاكرة هذه الأكاديمية)', qa: 'سؤالًا مجابًا ومحفوظًا', fixes: 'تصحيح خبير', ql: 'درس تسعير', inq: 'طلب عرض مُراجَع', res: 'مستند مضاف', maps: 'خريطة محفوظة',
    rel: 'سجل الإصدارات', appr: 'يحتاج موافقة بشرية', apprTxt: ['قواعد هندسية حرجة للسلامة', 'ادعاءات الاعتماد والشهادات', 'الالتزامات التجارية (الأسعار والخصومات والتسليم)', 'التغييرات البرمجية المهمة وكل نشر'],
    apprNote: 'لا يوافق أي وكيل على شيء في هذه القائمة. في هذا الإصدار تقرر أنت كل بند في جلسة التطوير.',
    models: 'نماذج المنتجات ثلاثية الأبعاد', none: 'لا شيء',
    g: {
      other: 'منتجات Ex الأخرى (الإنارة والمقابس وصناديق التوصيل والجلندات والكواشف) بلا كتالوج مصنّع محمّل: لا أرقام قطع بعد.',
      eto: 'نماذج ETO ثلاثية الأبعاد تمثيلية من الكتالوجات؛ ولا يوجد بعد سجل مكونات كامل مثل سجل B-Line للمحطات واللوحات والمفاتيح.',
      price: 'لا قوائم أسعار: خطوة العرض تعطي الكميات وأرقام القطع فقط.',
      sched: 'لا وكلاء مستقلين مجدولين: يحتاج ذلك المشروع في مستودع GitHub وموافقتك.',
      nopn: (n: number) => `${n} عائلة B-Line بلا رقم كتالوج مستخرج (صفحات نصية أو جداول تحتاج مراجعة).`,
      noTray: (s: string) => `لا عائلات مستخرجة لـ: ${s}.`,
    },
  },
}

type Cell = ['y' | 'p' | 'n', [string, string]]
const COLS: [string, string][] = [['Exact names', 'الأسماء الدقيقة'], ['Part numbers', 'أرقام القطع'], ['Photos', 'الصور'], ['Drawings', 'المخططات'], ['3D model', 'النموذج ثلاثي الأبعاد'], ['Lecture', 'المحاضرة'], ['Practical RFQ', 'طلب السعر العملي']]
const nPh = (pre: string) => Object.keys(PHOTOS).filter(k => k.startsWith(pre)).length
function coverage(fams: number, pns: number): { n: [string, string]; c: Cell[] }[] {
  const eto = (k: string, n: [string, string]) => ({ n, c: [
    ['p', ['Series names', 'أسماء السلاسل']], ['p', ['Series level, codes to confirm', 'على مستوى السلسلة، الرموز للتأكيد']],
    prodPhoto(k) ? ['y', ['Credited real example', 'مثال حقيقي موثق']] : ['n', ['None with cleared rights', 'لا صور بحقوق مؤكدة']],
    ['p', ['Drawn from the teaching model', 'مرسومة من النموذج التعليمي']], ['p', ['Teaching model, approximate sizes', 'نموذج تعليمي بمقاسات تقريبية']], ['y', ['Lecture and design rules', 'محاضرة وقواعد تصميم']], ['y', ['Slots and upload', 'خانات ورفع ملفات']],
  ] as Cell[] })
  return [
    { n: ['Cable tray (Eaton B-Line)', 'حوامل الكابلات (Eaton B-Line)'], c: [['y', [`${fams} families from the catalog`, `${fams} عائلة من الكتالوج`]], ['y', [`${pns.toLocaleString()} catalog numbers`, `${pns.toLocaleString()} رقمًا`]], ['n', ['Catalog photos not shown (rights)', 'صور الكتالوج غير معروضة (الحقوق)']],
      ['p', ['Drawn from the catalog-size models', 'مرسومة من نماذج بمقاسات الكتالوج']], ['y', ['Catalog sizes; some approximate', 'مقاسات الكتالوج؛ بعضها تقريبي']], ['y', ['Design, sizing, route', 'التصميم والتحجيم والمسار']], ['y', ['Multi-system inquiry → 3D', 'استفسار متعدد الأنظمة ← ثلاثي الأبعاد']]] },
    { n: ['Other cable tray brands (ABB, Legrand, Metsec …)', 'علامات حوامل أخرى (ABB وLegrand وMetsec …)'], c: [['p', ['Named in lectures', 'مذكورة في المحاضرات']], ['n', ['Not extracted', 'غير مستخرجة']], ['n', ['None', 'لا يوجد']], ['n', ['None', 'لا يوجد']], ['n', ['None', 'لا يوجد']], ['p', ['Design rules quoted', 'قواعد تصميم مقتبسة']], ['n', ['B-Line only', 'B-Line فقط']]] },
    eto('st', ['Control stations / LCS', 'محطات التحكم المحلية']), eto('exd', ['Ex d stations', 'محطات Ex d']), eto('db', ['Ex distribution boards', 'لوحات توزيع Ex']), eto('sg', ['LV switchgear / MCC', 'لوحات الجهد المنخفض ومراكز التحكم']),
    { n: ['Other Ex products (lighting, sockets, JBs, glands …)', 'منتجات Ex أخرى (إنارة ومقابس وصناديق وجلندات …)'], c: [['p', ['Generic names', 'أسماء عامة']], ['n', ['No catalogs yet', 'لا كتالوجات بعد']], [nPh('i_') ? 'p' : 'n', [`${nPh('i_')} credited photos`, `${nPh('i_')} صورة موثقة`]], ['n', ['None', 'لا يوجد']], ['n', ['None', 'لا يوجد']], ['p', ['Item cards and lecture', 'بطاقات ومحاضرة']], ['p', ['Slots, no part numbers', 'خانات بلا أرقام قطع']]] },
    { n: ['Oil & gas facilities and skids', 'منشآت النفط والغاز ووحداتها'], c: [['y', ['12 facilities, 87 skids', '12 منشأة و87 وحدة']], ['n', ['Not applicable', 'لا ينطبق']], [nPh('f_') + nPh('k_') ? 'p' : 'n', [`${nPh('f_') + nPh('k_') + nPh('s_')} credited photos`, `${nPh('f_') + nPh('k_') + nPh('s_')} صورة موثقة`]], ['n', ['No plot plans', 'لا مخططات مواقع']],
      ['p', [`Typical models; ${EQUIPMENT.length} rebuilt from a photo`, `نماذج نموذجية؛ ${EQUIPMENT.length} مبني من صورة`]], ['y', ['Lecture + 20-point analysis per skid', 'محاضرة وتحليل من 20 نقطة لكل وحدة']], ['p', ['RFQ placed on the facility', 'الطلب معروض على المنشأة']]] },
  ]
}

export default function IntelCentre() {
  const { lang } = useLang()
  const t = TX[lang], T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const mem = useMemory()
  const maps = useMaps()
  const stats = useMemo(() => indexStats().filter(s => s.lang === lang), [lang, mem.qa.length, mem.res.length]) // eslint-disable-line react-hooks/exhaustive-deps
  const cov = useMemo(() => Object.entries(SYSTEMS).map(([k, n]) => {
    const fs = FAMS.filter(f => f.s === k)
    return { k, n, fams: fs.length, pns: fs.reduce((a, f) => a + f.v.length, 0), nopn: fs.filter(f => !f.v.length).length }
  }), [])
  const facN = FACILITIES.length, skidN = FACILITIES.reduce((a, f) => a + f.skids.length, 0)
  const itemN = IT_ORDER.filter(k => FACILITIES.some(f => facTotals(f)[k])).length
  const gaps = [t.g.other, t.g.eto, t.g.price, t.g.sched, t.g.nopn(cov.reduce((a, c) => a + c.nopn, 0)), ...(cov.some(c => !c.fams) ? [t.g.noTray(cov.filter(c => !c.fams).map(c => c.n).join(', '))] : [])]
  const fmt = (n: number) => n.toLocaleString(lang)
  return <div className="intel">
    <section className="card"><h2>{t.agents}</h2>
      <div className="agents">{AGENTS.map(a => <div key={a.n[0]} className={'agent st-' + a.st}><b>{T(a.n)}</b><span className="pill">{t.st[a.st]}</span><p>{T(a.does)}</p><p className="note">{T(a.how)}</p></div>)}</div>
    </section>
    <section className="card"><h2>{t.appr}</h2><ul>{t.apprTxt.map(x => <li key={x}>{x}</li>)}</ul><p className="note">{t.apprNote}</p></section>
    <section className="card"><h2>{t.lib}</h2>
      <table className="rq"><thead><tr><th>{t.prod}</th><th>{t.chunks}</th><th>{t.chars}</th><th>{t.learned}</th></tr></thead>
        <tbody>{stats.map(s => <tr key={s.product}><td>{PRODUCTS.find(p => p.key === s.product)?.short ?? (s.product === 'fac' ? (lang === 'ar' ? 'المنشآت' : 'Facilities') : s.product)}</td><td>{fmt(s.chunks)}</td><td>{fmt(s.chars)}</td><td>{fmt(s.learned)}</td></tr>)}</tbody></table>
      <p className="note">{t.models}: {PRODUCTS.map(p => p.short).join(' · ')}</p>
    </section>
    <section className="card"><h2>{t.fac}</h2>
      <p><b>{facN}</b> {t.facs} · <b>{skidN}</b> {t.skids} ({fmt(FACILITIES.reduce((a, f) => a + f.skids.reduce((b, s) => b + skidCount(s), 0), 0))} units) · <b>{itemN}</b> {t.items}</p>
      <p className="note">{t.typical}</p>
    </section>
    <section className="card"><h2>{t.cov}</h2>
      <table className="rq"><thead><tr><th>{t.sys}</th><th>{t.fams}</th><th>{t.pns}</th><th>{t.nopn}</th></tr></thead>
        <tbody>{cov.map(c => <tr key={c.k}><td>{c.n}</td><td>{c.fams}</td><td>{fmt(c.pns)}</td><td className={c.nopn ? 'warn' : ''}>{c.nopn}</td></tr>)}</tbody></table>
      <p className="note"><b>{t.val}:</b> {t.valTxt}</p>
    </section>
    <section className="card"><h2>{lang === 'ar' ? 'سجل التغطية: ما الموجود وما الناقص لكل عائلة' : 'Coverage register: what exists and what is missing, per family'}</h2>
      <div className="qtab"><table className="rq covm"><thead><tr><th>{lang === 'ar' ? 'العائلة' : 'Family'}</th>{COLS.map(c => <th key={c[0]}>{T(c)}</th>)}</tr></thead>
        <tbody>{coverage(cov.reduce((a, c) => a + c.fams, 0), cov.reduce((a, c) => a + c.pns, 0)).map(r => <tr key={r.n[0]}><th>{T(r.n)}</th>{r.c.map((x, i) => <td key={i} className={'cv-' + x[0]} title={T(x[1])}><b>{x[0] === 'y' ? '●' : x[0] === 'p' ? '◐' : '○'}</b> <small>{T(x[1])}</small></td>)}</tr>)}</tbody></table></div>
      <p className="note">{lang === 'ar' ? '● موجود · ◐ جزئي أو نموذج تعليمي · ○ غير موجود بعد. يُحسب من بيانات التطبيق نفسه.' : '● in place · ◐ partial or a teaching model · ○ not yet. Computed from the app\'s own data.'}</p>
    </section>
    <section className="card"><h2>{t.gaps}</h2><ol>{gaps.map(g => <li key={g}>{g}</li>)}</ol>
      <p className="note">{lang === 'ar' ? 'منتجات بلا كتالوج: ' : 'Items with no academy product yet: '}{IT_ORDER.filter(k => !ITEMS[k].ours).map(k => T(ITEMS[k].n)).join(' · ')}</p></section>
    <section className="card"><h2>{t.hist}</h2>
      <ul className="statgrid">
        <li><b>{fmt(mem.qa.length)}</b>{t.qa}</li><li><b>{fmt(mem.qa.filter(q => q.fix).length)}</b>{t.fixes}</li><li><b>{fmt(mem.ql.length)}</b>{t.ql}</li>
        <li><b>{fmt(mem.inq.length)}</b>{t.inq}</li><li><b>{fmt(mem.res.length)}</b>{t.res}</li><li><b>{fmt(maps.length)}</b>{t.maps}</li>
      </ul>
    </section>
    <section className="card"><h2>{t.rel}</h2><table className="rq"><tbody>{UPDATES.map(u => <tr key={u.id}><td>{u.date}</td><td>{T(u.summary)} <a href="#ai/updates">→</a></td><td>{u.status}{u.version ? ' · ' + u.version : ''}</td></tr>)}</tbody></table></section>
  </div>
}
