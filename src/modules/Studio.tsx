// Output & Presentation Studio: the academy's output side.
// Learn → understand → summarise (My Maps) → select and organise (Brainstorm) → generate (Presentation Studio)
// → save and reuse (Library). Everything is kept in this browser and saved as you work.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '../i18n'
import { getCapability, type SampleFn } from '../lib/teacher'
import { discuss } from '../lib/agents'
import { AUDIENCES, OUTPUTS, activeProject, defaults, download, duplicate, fileName, fork, getImage, importFile, newProject, projectFile, remove, setActive, startStudio, uid, update, useStudio, type Deck, type Item, type Kind, type Layout, type Project, type Settings, type Slide, type Status } from '../lib/studio'
import { addToDeck, audName, buildAI, buildLocal, check, designTheme, improveSlide, localAnswer, localDesign, localOptimise, optimise, usable } from '../lib/studioAgent'
import { ILLUS } from '../lib/illus'
import { THEMES, fmtOf, sampleSvg, slideSvg, statusColor, statusLabel, themeOf, toHtml, toPdf, toPptx } from '../lib/deck'
import { saveMsg } from '../lib/save'
import { AskMaps, CheatSheets, MasterMaps } from './MyMaps'
import AddBS from './AddBS'

type L = 'en' | 'ar'
export type Card = 'maps' | 'brainstorm' | 'studio' | 'library'
const TX = {
  en: {
    cards: { maps: ['My Maps', 'Cascading maps of the whole academy: open a branch, then add a point or a branch to the board.'], brainstorm: ['Brainstorm', 'Collect, discuss and organise what goes into the output.'], studio: ['AI Presentation Studio', 'Generate, review, edit and export the presentation or document.'], library: ['Presentation Library', 'Every project with its board, versions and exports.'] },
    flow: ['Learn', 'Understand', 'Summarise', 'Select', 'Brainstorm', 'Organise', 'Generate', 'Save', 'Reuse'],
    project: 'Project', newP: '＋ New project', untitled: 'New project', rename: 'Project name', saved: (t: string) => `Saved in this browser ${t}`, saving: 'Saving…', err: 'Could not save: ',
    mapsTabs: ['Academy maps', 'My saved maps', 'Map from a question'],
    kinds: { map: 'Map', lecture: 'Lecture', deep: 'In-depth', ai: 'AI answer', product: 'Product', pn: 'Part number', calc: 'Calculation', rfq: 'RFQ', drawing: 'Drawing', model: '3D model', ref: 'Reference', text: 'Text', heading: 'Heading', note: 'Instruction' } as Record<Kind, string>,
    status: { verified: 'Verified', assumption: 'Assumption', ai: 'AI-generated' } as Record<Status, string>,
    empty: 'The board is empty. Add from My Maps, select any text in a lecture or answer and tap “Add selection to Brainstorm”, or use the ＋ Brainstorm buttons on product, tray and RFQ pages.',
    addH: '＋ Heading', addN: '＋ Instruction', addT: '＋ My text', incAll: 'Include all', incNone: 'Exclude all', counts: (a: number, b: number, c: number) => `${a} items · ${b} included · ${c} confidential`,
    edit: 'Edit', done: 'Done', dup: 'Duplicate', del: 'Remove', up: 'Move up', down: 'Move down', sub: 'Subsection', src: '↩ Source', inc: 'Include', conf: 'Confidential', note: 'Note to the agent', notePh: 'e.g. keep this short, compare with the steel option…', collapse: 'Collapse', expand: 'Expand', title: 'Title', text: 'Text', drag: 'Drag to reorder',
    discuss: 'Discuss with an AI agent', agents: { og: 'Oil & gas agent', ex: 'Ex products agent', tray: 'Cable tray agent' }, askPh: 'Ask anything about this topic…', send: 'Ask', thinking: 'The agent is thinking…', noAI: 'Outside Claude the answers are quotes from the academy\'s own text. Open the academy in Claude for the agents.', fromLib: 'From the academy text (outside Claude)', addAns: '＋ Add answer', agentErr: 'The agent could not answer. Try again.',
    set: 'Settings', ptitle: 'Title', obj: 'Objective', objPh: 'What should the audience understand or decide?', aud: 'Audience', depth: 'Depth', depths: ['Overview', 'Standard', 'In-depth technical'], nsl: 'Slides', mins: 'Minutes', brand: 'Branding (name on every slide)', color: 'Accent colour', lang: 'Language', out: 'Output', style: 'Style', styles: { clean: 'Clean', bold: 'Bold', technical: 'Technical' },
    outs: { deck: 'Presentation (16:9)', solution: 'Solution presentation (16:9)', proposal: 'Technical proposal (A4)', training: 'Training material (A4)', customer: 'Customer document (A4)' },
    hideConf: 'Leave out confidential items (customer data, prices, RFQ details)', use: (a: number, b: number) => `${a} board items will be used${b ? ` · ${b} confidential left out` : ''}`,
    gen: '✦ Generate presentation', genL: 'Build from the board as it stands', genning: 'The presentation agent is reading the board and checking it against the library…', genFail: 'The agent could not finish. You can build from the board as it stands instead.', noAIgen: 'Outside Claude the deck is built from your board as it stands (your order and words, no rewriting). Open the academy in Claude to use the presentation agent.',
    byAI: 'Built by the presentation agent', byLocal: 'Built from the board as it stands', changes: 'What the agent changed', gaps: 'Gaps to fill',
    slides: 'Slides', layout: 'Layout', layouts: { title: 'Title', section: 'Section', bullets: 'Bullets', two: 'Two columns', table: 'Table', flow: 'Process flow', map: 'Mind map', image: 'Picture', compare: 'Comparison', cards: 'Cards', stats: 'Key figures', chart: 'Chart', closing: 'Closing' } as Record<Layout, string>,
    stitle: 'Title', ssub: 'Subtitle', sb: 'Points (one per line)', sr: 'Second column (one per line)', st: 'Table (one row per line, cells separated by |)', sf: 'Steps (separated by →)', sc: 'Key message', sn: 'Speaker notes', sst: 'Status', visual: 'Picture or map', none: 'None',
    addS: '＋ Slide after', improve: '✦ Improve this slide', howPh: 'How? e.g. simpler, add a comparison table, for operators', regen: (n: number) => `✦ Regenerate selected (${n})`, selRe: 'Select to regenerate', improving: 'Improving…',
    warn: 'To check', present: '▶ Present', exit: 'Exit', prev: 'Previous', next: 'Next', back: '← Back to Brainstorm',
    exp: 'Export', pptx: 'PowerPoint (.pptx, editable)', pdf: 'PDF (contents page with links)', html: 'Interactive HTML', exporting: 'Preparing…', saveV: 'Save version', vlabel: 'Version',
    pdfNote: 'PDF pages are pictures of the slides (text is not selectable); the PowerPoint has the editable text.', copyNote: 'Only the academy\'s own drawings, maps, 3D captures and your text go into exports: no catalogue photographs.',
    lib: 'Projects', open: 'Open', dupl: 'Duplicate', delete: 'Delete', sure: 'Tap again to delete', file: '⤓ Save as file', imp: '⤒ Open a project file', created: 'Created', updated: 'Updated', items: 'items', nslides: 'slides', versions: 'Versions', restore: 'Restore', exports: 'Exports', copy: ' (copy)', none2: 'No projects yet.', active: 'Active',
    nodeck: 'No presentation yet: generate it at the end of the Brainstorm card.', impErr: 'That file is not a studio project.',
    genH: 'Generate the presentation', setupSum: (o: string, a: string, dp: string, n: number, tp: string, c: boolean) => `${o} · ${a} · ${dp} · about ${n} slides · template “${tp}”${c ? ' · confidential left out' : ''}`, toSetup: 'Change the setup in AI Studio →', toGen: '✦ Generate ↓', opened: 'Done: the presentation is open in AI Studio.',
    setupH: 'Setup', tplH: 'Templates', tplNote: 'Tap a template: every slide and every export changes. You can also ask the agent below for a look.', chatH: 'Improve with the presentation agent', chatPh: 'e.g. make it fit 12 slides for senior management, use the Executive template, add a comparison of steel and GRP…', chatSend: 'Send', chatBusy: 'The agent is revising the deck…', chatNoAI: 'Outside Claude this chat can only switch templates by name. Open the academy in Claude for the agent to rework the slides.', changedN: (n: number) => `${n} slide(s) changed`, rebuild: '↻ Rebuild the whole deck with this setup', goGen: '← Go to Brainstorm to generate', saveFail: 'Not saved: ',
  },
  ar: {
    cards: { maps: ['خرائطي', 'خرائط متدرجة للأكاديمية كلها: افتح فرعًا ثم أضف نقطة أو فرعًا إلى اللوحة.'], brainstorm: ['العصف الذهني', 'اجمع وناقش ونظّم ما يدخل في المخرج.'], studio: ['استوديو العروض بالذكاء الاصطناعي', 'أنشئ العرض أو المستند وراجعه وعدّله وصدّره.'], library: ['مكتبة العروض', 'كل مشروع مع لوحته ونسخه وتصديراته.'] },
    flow: ['تعلّم', 'افهم', 'لخّص', 'اختر', 'اعصف', 'نظّم', 'أنشئ', 'احفظ', 'أعد الاستخدام'],
    project: 'المشروع', newP: '＋ مشروع جديد', untitled: 'مشروع جديد', rename: 'اسم المشروع', saved: (t: string) => `محفوظ في هذا المتصفح ${t}`, saving: 'جارٍ الحفظ…', err: 'تعذّر الحفظ: ',
    mapsTabs: ['خرائط الأكاديمية', 'خرائطي المحفوظة', 'خريطة من سؤال'],
    kinds: { map: 'خريطة', lecture: 'محاضرة', deep: 'تعمّق', ai: 'جواب ذكاء اصطناعي', product: 'منتج', pn: 'رقم قطعة', calc: 'حساب', rfq: 'طلب عرض', drawing: 'رسم', model: 'مجسم', ref: 'مرجع', text: 'نص', heading: 'عنوان', note: 'تعليمات' } as Record<Kind, string>,
    status: { verified: 'موثّق', assumption: 'افتراض', ai: 'مولَّد بالذكاء الاصطناعي' } as Record<Status, string>,
    empty: 'اللوحة فارغة. أضف من خرائطي، أو حدّد أي نص في محاضرة أو جواب واضغط «أضف التحديد إلى العصف الذهني»، أو استخدم أزرار ＋ العصف الذهني في صفحات المنتجات والحوامل وطلبات العروض.',
    addH: '＋ عنوان', addN: '＋ تعليمات', addT: '＋ نصّي', incAll: 'تضمين الكل', incNone: 'استبعاد الكل', counts: (a: number, b: number, c: number) => `${a} عناصر · ${b} مضمّنة · ${c} سرية`,
    edit: 'تعديل', done: 'تم', dup: 'تكرار', del: 'حذف', up: 'إلى الأعلى', down: 'إلى الأسفل', sub: 'قسم فرعي', src: '↩ المصدر', inc: 'تضمين', conf: 'سري', note: 'ملاحظة للوكيل', notePh: 'مثلًا: اجعلها قصيرة، قارن مع خيار الفولاذ…', collapse: 'طي', expand: 'فتح', title: 'العنوان', text: 'النص', drag: 'اسحب لإعادة الترتيب',
    discuss: 'ناقش مع وكيل ذكاء اصطناعي', agents: { og: 'وكيل النفط والغاز', ex: 'وكيل منتجات Ex', tray: 'وكيل حوامل الكابلات' }, askPh: 'اسأل أي شيء عن هذا الموضوع…', send: 'اسأل', thinking: 'الوكيل يفكر…', noAI: 'خارج Claude تكون الأجوبة اقتباسات من نص الأكاديمية. افتح الأكاديمية في Claude لاستخدام الوكلاء.', fromLib: 'من نص الأكاديمية (خارج Claude)', addAns: '＋ أضف الجواب', agentErr: 'تعذّر على الوكيل الإجابة. حاول مرة أخرى.',
    set: 'الإعدادات', ptitle: 'العنوان', obj: 'الهدف', objPh: 'ماذا يجب أن يفهم الجمهور أو يقرر؟', aud: 'الجمهور', depth: 'العمق', depths: ['نظرة عامة', 'قياسي', 'تقني متعمق'], nsl: 'الشرائح', mins: 'الدقائق', brand: 'العلامة (الاسم على كل شريحة)', color: 'لون التمييز', lang: 'اللغة', out: 'المخرج', style: 'النمط', styles: { clean: 'بسيط', bold: 'جريء', technical: 'تقني' },
    outs: { deck: 'عرض تقديمي (16:9)', solution: 'عرض حلول (16:9)', proposal: 'عرض فني (A4)', training: 'مادة تدريبية (A4)', customer: 'مستند للعميل (A4)' },
    hideConf: 'استبعد العناصر السرية (بيانات العملاء والأسعار وتفاصيل طلبات العروض)', use: (a: number, b: number) => `سيُستخدم ${a} من عناصر اللوحة${b ? ` · استُبعد ${b} سري` : ''}`,
    gen: '✦ أنشئ العرض', genL: 'ابنِ من اللوحة كما هي', genning: 'وكيل العروض يقرأ اللوحة ويتحقق منها مقابل المكتبة…', genFail: 'لم يكمل الوكيل. يمكنك البناء من اللوحة كما هي بدلًا من ذلك.', noAIgen: 'خارج Claude يُبنى العرض من لوحتك كما هي (ترتيبك وكلماتك دون إعادة صياغة). افتح الأكاديمية في Claude لاستخدام وكيل العروض.',
    byAI: 'بناه وكيل العروض', byLocal: 'بُني من اللوحة كما هي', changes: 'ما غيّره الوكيل', gaps: 'فجوات يجب ملؤها',
    slides: 'الشرائح', layout: 'التخطيط', layouts: { title: 'عنوان', section: 'قسم', bullets: 'نقاط', two: 'عمودان', table: 'جدول', flow: 'تسلسل عملية', map: 'خريطة ذهنية', image: 'صورة', compare: 'مقارنة', cards: 'بطاقات', stats: 'أرقام رئيسية', chart: 'مخطط', closing: 'خاتمة' } as Record<Layout, string>,
    stitle: 'العنوان', ssub: 'عنوان فرعي', sb: 'النقاط (سطر لكل نقطة)', sr: 'العمود الثاني (سطر لكل نقطة)', st: 'الجدول (صف لكل سطر، والخلايا مفصولة بـ |)', sf: 'الخطوات (مفصولة بـ →)', sc: 'الرسالة الرئيسية', sn: 'ملاحظات المتحدث', sst: 'الحالة', visual: 'صورة أو خريطة', none: 'لا شيء',
    addS: '＋ شريحة بعدها', improve: '✦ حسّن هذه الشريحة', howPh: 'كيف؟ مثلًا: أبسط، أضف جدول مقارنة، للمشغّلين', regen: (n: number) => `✦ أعد إنشاء المحدد (${n})`, selRe: 'حدّد لإعادة الإنشاء', improving: 'جارٍ التحسين…',
    warn: 'للتحقق', present: '▶ اعرض', exit: 'خروج', prev: 'السابق', next: 'التالي', back: 'العودة إلى العصف الذهني →',
    exp: 'تصدير', pptx: 'باوربوينت (.pptx قابل للتعديل)', pdf: 'PDF (صفحة محتويات بروابط)', html: 'HTML تفاعلي', exporting: 'جارٍ التحضير…', saveV: 'احفظ نسخة', vlabel: 'نسخة',
    pdfNote: 'صفحات PDF صور للشرائح (النص غير قابل للتحديد)؛ النص القابل للتعديل في ملف باوربوينت.', copyNote: 'لا يدخل في التصدير إلا رسومات الأكاديمية وخرائطها ولقطات مجسماتها ونصك: بلا صور الكتالوجات.',
    lib: 'المشاريع', open: 'افتح', dupl: 'تكرار', delete: 'حذف', sure: 'اضغط مرة أخرى للحذف', file: '⤓ احفظ كملف', imp: '⤒ افتح ملف مشروع', created: 'أنشئ', updated: 'حُدّث', items: 'عناصر', nslides: 'شرائح', versions: 'النسخ', restore: 'استعادة', exports: 'التصديرات', copy: ' (نسخة)', none2: 'لا مشاريع بعد.', active: 'النشط',
    nodeck: 'لا عرض بعد: أنشئه في آخر بطاقة العصف الذهني.', impErr: 'هذا الملف ليس مشروع استوديو.',
    genH: 'إنشاء العرض', setupSum: (o: string, a: string, dp: string, n: number, tp: string, c: boolean) => `${o} · ${a} · ${dp} · نحو ${n} شريحة · قالب «${tp}»${c ? ' · العناصر السرية مستبعدة' : ''}`, toSetup: 'غيّر الإعدادات في الاستوديو ←', toGen: '✦ أنشئ ↓', opened: 'تم: العرض مفتوح في الاستوديو.',
    setupH: 'الإعدادات', tplH: 'القوالب', tplNote: 'اضغط قالبًا: تتغير كل الشرائح وكل التصديرات. ويمكنك أيضًا أن تطلب من الوكيل أدناه مظهرًا معينًا.', chatH: 'حسّن مع وكيل العروض', chatPh: 'مثلًا: اجعله 12 شريحة للإدارة العليا، استخدم القالب التنفيذي، أضف مقارنة بين الفولاذ وGRP…', chatSend: 'أرسل', chatBusy: 'الوكيل يراجع العرض…', chatNoAI: 'خارج Claude يستطيع هذا الحوار تبديل القالب بالاسم فقط. افتح الأكاديمية في Claude ليعيد الوكيل صياغة الشرائح.', changedN: (n: number) => `تغيّرت ${n} شريحة`, rebuild: '↻ أعد بناء العرض كله بهذه الإعدادات', goGen: 'اذهب إلى العصف الذهني لإنشائه →', saveFail: 'لم يُحفظ: ',
  },
}
type T = typeof TX.en
const NX = {
  en: {
    ready: 'Your presentation is ready', readyN: (n: number, by: string) => `${n} slides · ${by}`, improveIn: 'Improve it in AI Studio →', regenAll: '↻ Generate again',
    cmH: '💬 Your comments', cmNote: 'Write what you want changed or added. They go to the agent when you generate, or press “Apply comments” to revise the presentation you already have.',
    cmPh: 'e.g. add a slide comparing Ex d and Ex e, explain the T-class with an example gas, end with an installation checklist…', cmOn: 'About', cmAll: 'The whole presentation', cmAdd: 'Add comment',
    cmApply: (n: number) => `✦ Apply ${n} comment${n === 1 ? '' : 's'} to the presentation`, cmGen: (n: number) => `${n} comment${n === 1 ? '' : 's'} will go to the agent`, cmDone: 'applied', cmOpen: 'open', cmReopen: 'Reopen', cmBusy: 'The agent is applying your comments…', cmNoAI: 'Outside Claude comments cannot be applied automatically: edit the slides in AI Studio, or open the academy in Claude.', cmBtn: 'Comment',
    stH: 'Design your own style', stNote: 'Describe the look you want (colours, mood, fonts, corners, headings) and the agent designs a template. It appears as “Your style” above.', stPh: 'e.g. dark navy with a teal accent, elegant serif titles, round cards, heading band…', stSend: 'Design', stBusy: 'Designing…', yours: 'Your style', stReset: 'Remove my style',
    clear: '🧹 Clear and start fresh', clearSure: 'Tap again: the board, the comments and the presentation are cleared and the settings go back to default (a saved copy is kept in the Library)', cleared: 'Cleared before starting fresh',
    cmItem: (t: string) => `Comment on: ${t}`, cmPh2: 'Write your comment or added information here…',
    addNew: (n: number) => `✦ Add ${n} new item${n === 1 ? '' : 's'} to the presentation`, adding: 'The agent is writing slides for the new items…', added: (n: number) => `✓ ${n} slide${n === 1 ? '' : 's'} added`,
    save: '💾 Save presentation', savedOk: '✓ Saved in the Presentation Library', savedL: 'Saved',
    fork: 'Open as a new version', forkNote: 'Opens the board, settings and slides as they were saved, in a new project: the saved one is kept unchanged.', cont: 'Continue this one', fromV: (n: string) => `New version of “${n}”: the original is kept unchanged.`,
    propose: 'Proposed style', keep: '✓ Save this style', discard: 'Discard', again: 'Describe what to change and press Design again.', mine: 'My saved styles', delStyle: 'Delete this style',
    fig: 'Illustration', figNone: 'No illustration', chartEd: 'Chart: first line labels | …, then one line per series: name | values…', chartT: 'Chart type',
  },
  ar: {
    ready: 'العرض جاهز', readyN: (n: number, by: string) => `${n} شريحة · ${by}`, improveIn: 'حسّنه في الاستوديو ←', regenAll: '↻ أنشئه من جديد',
    cmH: '💬 تعليقاتك', cmNote: 'اكتب ما تريد تغييره أو إضافته. تذهب إلى الوكيل عند الإنشاء، أو اضغط «طبّق التعليقات» لتعديل العرض الموجود.',
    cmPh: 'مثلًا: أضف شريحة تقارن Ex d وEx e، اشرح فئة الحرارة بمثال غاز، اختم بقائمة فحص للتركيب…', cmOn: 'عن', cmAll: 'العرض كله', cmAdd: 'أضف تعليقًا',
    cmApply: (n: number) => `✦ طبّق ${n} تعليق على العرض`, cmGen: (n: number) => `${n} تعليق سيذهب إلى الوكيل`, cmDone: 'طُبّق', cmOpen: 'مفتوح', cmReopen: 'أعد فتحه', cmBusy: 'الوكيل يطبّق تعليقاتك…', cmNoAI: 'خارج Claude لا تُطبّق التعليقات تلقائيًا: عدّل الشرائح في الاستوديو، أو افتح الأكاديمية في Claude.', cmBtn: 'تعليق',
    stH: 'صمّم نمطك الخاص', stNote: 'صِف المظهر الذي تريده (الألوان، الطابع، الخطوط، الزوايا، العناوين) ويصمّم الوكيل قالبًا. يظهر باسم «نمطك» أعلاه.', stPh: 'مثلًا: كحلي داكن مع أزرق مخضر، عناوين مذيّلة أنيقة، بطاقات دائرية، شريط عنوان…', stSend: 'صمّم', stBusy: 'جارٍ التصميم…', yours: 'نمطك', stReset: 'احذف نمطي',
    clear: '🧹 امسح وابدأ من جديد', clearSure: 'اضغط مرة أخرى: تُمسح اللوحة والتعليقات والعرض وتعود الإعدادات إلى الافتراضي (تُحفظ نسخة في المكتبة)', cleared: 'قبل المسح والبدء من جديد',
    cmItem: (t: string) => `تعليق على: ${t}`, cmPh2: 'اكتب تعليقك أو المعلومة المضافة هنا…',
    addNew: (n: number) => `✦ أضف ${n} عنصرًا جديدًا إلى العرض`, adding: 'الوكيل يكتب شرائح للعناصر الجديدة…', added: (n: number) => `✓ أُضيفت ${n} شريحة`,
    save: '💾 احفظ العرض', savedOk: '✓ حُفظ في مكتبة العروض', savedL: 'محفوظ',
    fork: 'افتحه كنسخة جديدة', forkNote: 'يفتح اللوحة والإعدادات والشرائح كما حُفظت في مشروع جديد: يبقى المحفوظ كما هو.', cont: 'تابع هذا المشروع', fromV: (n: string) => `نسخة جديدة من «${n}»: يبقى الأصل كما هو.`,
    propose: 'النمط المقترح', keep: '✓ احفظ هذا النمط', discard: 'تجاهل', again: 'صِف ما تريد تغييره واضغط «صمّم» مرة أخرى.', mine: 'أنماطي المحفوظة', delStyle: 'احذف هذا النمط',
    fig: 'رسم توضيحي', figNone: 'بلا رسم', chartEd: 'المخطط: السطر الأول التسميات | …، ثم سطر لكل سلسلة: الاسم | القيم…', chartT: 'نوع المخطط',
  },
}
/** what went wrong, in words, so a failed call is never a mystery */
const errWhy = (e: unknown, l: L) => {
  const c = (e as { code?: string })?.code, ar = l === 'ar'
  if ((e as Error)?.name === 'AbortError') return ar ? ' (أُوقف)' : ' (stopped)'
  if (c === 'rate_limited') return ar ? ' (تجاوزت حد الاستخدام مؤقتًا: انتظر دقيقة ثم أعد المحاولة)' : ' (usage limit reached for now: wait a minute and try again)'
  if (c === 'not_granted') return ar ? ' (لم يُسمح للأكاديمية باستخدام Claude)' : ' (the academy was not allowed to use Claude)'
  const m = String((e as Error)?.message ?? '').slice(0, 140)
  return m ? ` (${m})` : ''
}
const when = (t: number, l: L) => new Date(t).toLocaleString(l === 'ar' ? 'ar' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' })

function useSample() {
  const [s, set] = useState<SampleFn | null | undefined>(undefined)
  useEffect(() => { let on = true; getCapability<SampleFn>('sample').then(x => { if (on) set(() => x) }); return () => { on = false } }, [])
  return s
}
function useImgs(keys: string[]) {
  const [m, setM] = useState<Record<string, string>>({})
  const k = keys.filter(Boolean).sort().join(',')
  useEffect(() => {
    let on = true
    Promise.all(k.split(',').filter(Boolean).map(async x => [x, await getImage(x)] as const)).then(r => { if (on) setM(Object.fromEntries(r.filter(([, v]) => v) as [string, string][])) })
    return () => { on = false }
  }, [k])
  return m
}

function useExport(p: Project, lang: L) {
  const d = p.deck
  const keys = useMemo(() => [...p.items.map(i => i.img ?? ''), ...(d?.slides.map(x => x.img ?? '') ?? [])], [p.items, d])
  const imgs = useImgs(keys)
  const [xb, setXb] = useState(''); const [xerr, setXerr] = useState('')
  const exp = async (fmt: 'pptx' | 'pdf' | 'html') => {
    if (!d) return
    setXb(fmt); setXerr('')
    try {
      const name = fileName(d.title) + '.' + fmt, s = p.set
      const b = fmt === 'pptx' ? await toPptx(d, s, imgs) : fmt === 'pdf' ? await toPdf(d, s, imgs) : toHtml(d, s, imgs)
      const r = await download(b, name)
      if (r.ok) update(p.id, q => ({ ...q, exports: [{ at: Date.now(), fmt, file: name }, ...q.exports].slice(0, 40) }))
      else { const m = saveMsg(r.code, lang === 'ar'); if (m) setXerr(TX[lang].saveFail + m) }
    } catch (e) { setXerr(String((e as Error)?.message ?? e)) }
    setXb('')
  }
  return { imgs, xb, xerr, exp }
}
function ExportButtons({ t, X }: { t: T; X: ReturnType<typeof useExport> }) {
  return <><div className="vtools">
    <button className="on" disabled={!!X.xb} onClick={() => X.exp('pptx')}>{X.xb === 'pptx' ? t.exporting : '⤓ ' + t.pptx}</button>
    <button disabled={!!X.xb} onClick={() => X.exp('pdf')}>{X.xb === 'pdf' ? t.exporting : '⤓ ' + t.pdf}</button>
    <button disabled={!!X.xb} onClick={() => X.exp('html')}>{X.xb === 'html' ? t.exporting : '⤓ ' + t.html}</button>
  </div>{X.xerr && <p className="err">{X.xerr}</p>}</>
}

export default function Studio({ card }: { card: Card }) {
  const { lang } = useLang(); const t = TX[lang]
  const S = useStudio()
  useEffect(() => { startStudio() }, [])
  const p = S.projects.find(x => x.id === S.active)
  const go = (c: Card) => { location.hash = 'studio/' + c }
  return <div className="studio">
    <ol className="st-flow" aria-label="workflow">{t.flow.map((f, i) => <li key={i}>{f}</li>)}</ol>
    <div className="st-cards" role="tablist">
      {(['maps', 'brainstorm', 'studio', 'library'] as Card[]).map((c, i) => <a key={c} role="tab" aria-selected={c === card} href={'#studio/' + c} className={'st-card' + (c === card ? ' on' : '')}>
        <span className="st-n">{i + 1}</span><b>{t.cards[c][0]}</b><small>{t.cards[c][1]}</small>
        <em>{c === 'brainstorm' && p ? `${p.items.length} ${t.items}` : c === 'studio' && p?.deck ? `${p.deck.slides.length} ${t.nslides}` : c === 'library' ? `${S.projects.length}` : ''}</em></a>)}
    </div>
    <ProjectBar t={t} lang={lang} />
    {card === 'maps' && <MapsCard t={t} />}
    {card === 'brainstorm' && (p ? <Board p={p} t={t} lang={lang} /> : <p className="note">{t.empty}</p>)}
    {card === 'studio' && (p ? <StudioCard p={p} t={t} lang={lang} go={go} /> : <p className="note">{t.nodeck}</p>)}
    {card === 'library' && <Library t={t} lang={lang} go={go} />}
  </div>
}

function ProjectBar({ t, lang }: { t: T; lang: L }) {
  const S = useStudio(); const p = activeProject()
  return <div className="st-bar bsx">
    <label className="st-pick"><span>{t.project}</span>
      <select value={S.active} onChange={e => setActive(e.target.value)}>{!p && <option value="">—</option>}{S.projects.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
    {p && <label className="st-name"><span>{t.rename}</span><input value={p.name} onChange={e => update(p.id, q => ({ ...q, name: e.target.value }))} /></label>}
    <button onClick={() => newProject(t.untitled + ' ' + (S.projects.length + 1), lang)}>{t.newP}</button>
    <span className={'note st-save' + (S.err ? ' err' : '')}>{S.err ? t.err + S.err : S.saved ? t.saved(new Date(S.saved).toLocaleTimeString()) : ''}</span>
  </div>
}

function MapsCard({ t }: { t: T }) {
  const [k, setK] = useState(0)
  return <section className="st-sec">
    <div className="kids">{t.mapsTabs.map((x, i) => <button key={i} className={k === i ? 'on' : ''} aria-pressed={k === i} onClick={() => setK(i)}>{x}</button>)}</div>
    {k === 0 ? <MasterMaps /> : k === 1 ? <CheatSheets /> : <AskMaps />}
  </section>
}

/* ---------- generating (used by the Brainstorm card, and to rebuild in AI Studio) ---------- */
const snap = (q: Project, label: string): Project => (q.deck ? { ...q, versions: [{ id: 'v' + uid(), at: Date.now(), label, deck: q.deck, items: q.items, set: q.set, saved: true }, ...q.versions].slice(0, 20) } : q)
const keepV = (q: Project, label: string): Project => (q.deck ? { ...q, versions: [{ id: 'v' + uid(), at: Date.now(), label, deck: q.deck }, ...q.versions].slice(0, 12) } : q)
function useGen(p: Project, t: T) {
  const sample = useSample()
  const [busy, setBusy] = useState(''); const [err, setErr] = useState('')
  const ctl = useRef<AbortController | null>(null)
  const gen = async (ai: boolean): Promise<boolean> => {
    setErr('')
    if (!ai) { const nd = buildLocal(p); nd.slides = check(nd.slides, usable(p), '', p.set.lang); update(p.id, q => ({ ...keepV(q, t.byLocal), deck: nd })); return true }
    if (!sample) return false
    ctl.current = new AbortController(); setBusy(t.genning)
    let ok = false
    try { const nd = await buildAI(sample, p, ctl.current.signal, m => setBusy(m)); update(p.id, q => ({ ...keepV(q, t.byAI), deck: nd })); ok = true } catch (e) { setErr(t.genFail + errWhy(e, p.set.lang)) }
    setBusy(''); return ok
  }
  return { sample, busy, err, gen, stop: () => ctl.current?.abort() }
}

function GenPanel({ p, t, lang }: { p: Project; t: T; lang: L }) {
  const { sample, busy, err, gen, stop } = useGen(p, t), n = NX[lang]
  const X = useExport(p, lang)
  const s = p.set, nUse = usable(p).length, nHid = p.items.filter(i => i.inc && i.conf && s.hideConf).length
  const d = p.deck
  const fresh = d ? usable(p).filter(i => i.kind !== 'note' && i.at > d.at) : []
  const [cb, setCb] = useState(''); const [cerr, setCerr] = useState(''); const [ok, setOk] = useState('')
  const ctl = useRef<AbortController | null>(null)
  const run = async (ai: boolean) => { setOk(''); if (await gen(ai)) setTimeout(() => document.getElementById('st-ready')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60) }
  const addNew = async () => {
    if (!sample || !d || !fresh.length) return
    setCb(n.adding); setCerr(''); setOk(''); ctl.current = new AbortController()
    try { const r = await addToDeck(sample, p, d, fresh, ctl.current.signal); update(p.id, q => ({ ...keepV(q, n.addNew(fresh.length)), deck: r.deck })); setOk(n.added(r.n) + (r.reply ? ': ' + r.reply : '')) } catch (e) { setCerr(t.agentErr + errWhy(e, lang)) }
    setCb('')
  }
  return <div className="st-gen" id="st-gen">
    <h3>✦ {t.genH}</h3>
    <p className="note">{t.setupSum(t.outs[s.output], audName(s.audience, lang), t.depths[s.depth - 1], s.slides, themeOf(s).n[lang === 'ar' ? 1 : 0], s.hideConf)} · <a href="#studio/studio">{t.toSetup}</a></p>
    <p className="note">{t.use(nUse, nHid)}</p>
    {sample === null && <p className="note">{t.noAIgen}</p>}
    <div className="vtools">
      {sample && <button className={'primary' + (d ? '' : ' on')} disabled={!!busy || !!cb || !nUse} onClick={() => run(true)}>{d ? n.regenAll : t.gen}</button>}
      <button className={sample ? '' : 'primary on'} disabled={!!busy || !!cb || !nUse} onClick={() => run(false)}>{sample ? t.genL : t.gen}</button>
      {sample && d && fresh.length > 0 && <button className="primary on st-apply" disabled={!!busy || !!cb} onClick={addNew}>{n.addNew(fresh.length)}</button>}
      {(busy || cb) && <button onClick={() => { stop(); ctl.current?.abort() }}>✕</button>}
    </div>
    {ok && <p className="note">{ok}</p>}
    {(busy || cb) && <p className="wait">{busy || cb}</p>}
    {(err || cerr) && <p className="err">{err || cerr}</p>}
    {d && !busy && <div className="st-ready" id="st-ready">
      <h3>✓ {n.ready}: {d.title}</h3>
      <p className="note">{n.readyN(d.slides.length, d.by === 'ai' ? '✦ ' + t.byAI : t.byLocal)} · {when(d.at, lang)}{d.slides.some(x => x.warn) ? ` · ⚠ ${d.slides.filter(x => x.warn).length} ${t.warn}` : ''}</p>
      <div className="st-rthumbs">{d.slides.map((x, i) => <a key={x.id} href="#studio/studio" className="st-rth" title={`${i + 1}. ${x.title}`} dangerouslySetInnerHTML={{ __html: slideSvg(d, s, i, X.imgs) }} />)}</div>
      <ExportButtons t={t} X={X} />
      <SaveBtn p={p} lang={lang} />
      <div className="vtools"><a className="btn on" href="#studio/studio">{n.improveIn}</a></div>
    </div>}
  </div>
}

function SaveBtn({ p, lang }: { p: Project; lang: L }) {
  const n = NX[lang], [ok, setOk] = useState(false)
  return <div className="vtools"><button onClick={() => { update(p.id, q => snap(q, `${n.savedL} · ${new Date().toLocaleString(lang === 'ar' ? 'ar' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' })}`)); setOk(true); setTimeout(() => setOk(false), 4000) }}>{n.save}</button>{ok && <span className="note">{n.savedOk}</span>}</div>
}

/* ---------- Brainstorm ---------- */
function Board({ p, t, lang }: { p: Project; t: T; lang: L }) {
  const [edit, setEdit] = useState<string | null>(null)
  const [shut, setShut] = useState<Set<string>>(new Set())
  const [open, setOpen] = useState<Set<string>>(new Set())
  const [drag, setDrag] = useState<string | null>(null)
  const [sure, setSure] = useState(false)
  const imgs = useImgs(p.items.map(i => i.img ?? ''))
  // a comment is information on the board, right under the item it is about, with the same tools as every item
  const cmOn = (it: Item) => { const id = 'i' + uid(); set(xs => { const k = xs.findIndex(x => x.id === it.id); const a = [...xs]; a.splice(k + 1, 0, { id, kind: 'text', title: NX[lang].cmItem(it.title.slice(0, 60)), text: '', status: 'verified', conf: false, inc: true, at: Date.now(), lvl: 1 }); return a }); setEdit(id) }
  // comments made before they became board items move onto the board once
  useEffect(() => { if (!p.comments?.length) return; update(p.id, q => { const a = [...q.items]; for (const c of q.comments ?? []) { const k = c.item ? a.findIndex(x => x.id === c.item) : -1; const it: Item = { id: 'i' + uid(), kind: 'text', title: c.item && k >= 0 ? NX[lang].cmItem(a[k].title.slice(0, 60)) : (lang === 'ar' ? 'تعليق' : 'Comment'), text: c.text, status: 'verified', conf: false, inc: true, at: c.at, lvl: k >= 0 ? 1 : 0 }; a.splice(k >= 0 ? k + 1 : a.length, 0, it) } return { ...q, items: a, comments: [] } }) }, [p.comments, p.id, lang])
  const clearAll = () => { if (!sure) { setSure(true); setTimeout(() => setSure(false), 4000); return } setSure(false); update(p.id, q => ({ ...snap(q, NX[lang].cleared), items: [], comments: [], deck: undefined, dchat: [], tchat: [], set: defaults(q.set.lang, q.name) })) }
  const set = (f: (xs: Item[]) => Item[]) => update(p.id, q => ({ ...q, items: f(q.items) }))
  const patch = (id: string, x: Partial<Item>) => set(xs => xs.map(i => (i.id === id ? { ...i, ...x } : i)))
  const move = (id: string, d: number) => set(xs => { const i = xs.findIndex(x => x.id === id), j = i + d; if (i < 0 || j < 0 || j >= xs.length) return xs; const a = [...xs];[a[i], a[j]] = [a[j], a[i]]; return a })
  const dropOn = (target: string) => { if (!drag || drag === target) return; set(xs => { const a = xs.filter(x => x.id !== drag), it = xs.find(x => x.id === drag)!; const j = a.findIndex(x => x.id === target); a.splice(j < 0 ? a.length : j, 0, it); return a }); setDrag(null) }
  const add = (kind: Kind, title: string) => { const id = 'i' + uid(); set(xs => [...xs, { id, kind, title, text: '', status: 'verified', conf: false, inc: true, at: Date.now() }]); setEdit(id) }
  // which items are hidden under a collapsed heading
  const hidden = new Set<string>(); let under = ''
  for (const i of p.items) { if (i.kind === 'heading' && !i.lvl) under = shut.has(i.id) ? i.id : ''; else if (under) hidden.add(i.id) }
  const nConf = p.items.filter(i => i.conf).length, nInc = p.items.filter(i => i.inc).length
  return <section className="st-sec">
    <div className="vtools st-tools">
      <button onClick={() => add('heading', lang === 'ar' ? 'عنوان جديد' : 'New heading')}>{t.addH}</button>
      <button className="on" onClick={() => add('text', lang === 'ar' ? 'نصّي' : 'My text')}>{t.addT}</button>
      <button onClick={() => set(xs => xs.map(i => ({ ...i, inc: true })))}>{t.incAll}</button>
      <button onClick={() => set(xs => xs.map(i => ({ ...i, inc: false })))}>{t.incNone}</button>
      <span className="note">{t.counts(p.items.length, nInc, nConf)}</span>
      {(p.items.length > 0 || p.deck) && <button className={sure ? 'danger' : ''} onClick={clearAll}>{sure ? NX[lang].clearSure : NX[lang].clear}</button>}
      {p.items.length > 0 && <button className="on" onClick={() => document.getElementById('st-gen')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>{t.toGen}</button>}
    </div>
    {p.from && <p className="note">↺ {NX[lang].fromV(p.from)}</p>}
    {!p.items.length && <p className="callout">{t.empty}</p>}
    <ol className="bs-list">{p.items.map((it, n) => hidden.has(it.id) ? null : <li key={it.id} className={'bsi k-' + it.kind + (it.inc ? '' : ' off') + (it.lvl ? ' lvl1' : '') + (drag === it.id ? ' drag' : '')}
      draggable={edit !== it.id} onDragStart={e => { setDrag(it.id); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', it.id) }} onDragEnd={() => setDrag(null)} onDragOver={e => { if (drag) e.preventDefault() }} onDrop={e => { e.preventDefault(); dropOn(it.id) }}>
      <div className="bsi-h">
        <span className="bsi-grip" title={t.drag} aria-hidden="true">⋮⋮</span>
        <span className="bsi-kind">{t.kinds[it.kind]}</span>
        {it.kind !== 'heading' && it.kind !== 'note' && <select className="bsi-st" aria-label={t.sst} value={it.status} style={{ color: statusColor(it.status) }} onChange={e => patch(it.id, { status: e.target.value as Status })}>{(['verified', 'assumption', 'ai'] as Status[]).map(s => <option key={s} value={s}>{t.status[s]}</option>)}</select>}
        <label className={'bsi-c' + (it.conf ? ' on' : '')}><input type="checkbox" checked={it.conf} onChange={e => patch(it.id, { conf: e.target.checked })} />🔒 {t.conf}</label>
        <label className="bsi-c"><input type="checkbox" checked={it.inc} onChange={e => patch(it.id, { inc: e.target.checked })} /> {t.inc}</label>
        {it.kind === 'heading' && !it.lvl && <button className="bsi-b" onClick={() => setShut(s => { const x = new Set(s); if (x.has(it.id)) x.delete(it.id); else x.add(it.id); return x })}>{shut.has(it.id) ? t.expand : t.collapse}</button>}
      </div>
      {edit === it.id ? <div className="bsi-ed">
        <label>{t.title}<input value={it.title} onChange={e => patch(it.id, { title: e.target.value })} /></label>
        <label>{t.text}<textarea rows={it.kind === 'text' ? 10 : 5} autoFocus={it.kind === 'text' && !it.text} placeholder={it.kind === 'text' && it.lvl ? NX[lang].cmPh2 : it.kind === 'text' ? (lang === 'ar' ? 'اكتب أو الصق أي نص تريده في العرض: أفكار، فقرات، أرقام، جداول (أعمدة مفصولة بـ |)…' : 'Write or paste anything you want in the presentation: ideas, paragraphs, figures, tables (columns separated by |)…') : undefined} value={it.text} onChange={e => patch(it.id, { text: e.target.value })} /></label>
        {it.kind !== 'note' && <label>{t.note}<input value={it.note ?? ''} placeholder={t.notePh} onChange={e => patch(it.id, { note: e.target.value })} /></label>}
      </div> : <div className="bsi-b0" onDoubleClick={() => setEdit(it.id)}>
        {it.kind === 'heading' ? <h3>{it.title}</h3> : <b className="bsi-t">{it.pn ? <code>{it.pn}</code> : null} {it.title}</b>}
        {it.text && <><p className={'bsi-x' + (open.has(it.id) ? ' all' : '')}>{it.text}</p>{it.text.length > 400 && <button className="bsi-b bsi-more" onClick={() => setOpen(s => { const x = new Set(s); if (x.has(it.id)) x.delete(it.id); else x.add(it.id); return x })}>{open.has(it.id) ? (lang === 'ar' ? 'إخفاء' : 'Show less') : (lang === 'ar' ? `عرض الكل (${it.text.split(/\s+/).length} كلمة)` : `Show all (${it.text.split(/\s+/).length} words)`)}</button>}</>}
        {it.note && <p className="note">✎ {it.note}</p>}
        {it.img && imgs[it.img] && <img className="bsi-img" src={imgs[it.img]} alt="" />}
        {it.map && <p className="note">🗺 {it.map.kids?.length ?? 0} {lang === 'ar' ? 'فروع' : 'branches'}: {(it.map.kids ?? []).slice(0, 6).map(k => k.t).join(' · ')}</p>}
      </div>}
      <div className="bsi-a">
        <button onClick={() => move(it.id, -1)} disabled={n === 0} aria-label={t.up}>↑</button>
        <button onClick={() => move(it.id, 1)} disabled={n === p.items.length - 1} aria-label={t.down}>↓</button>
        {it.kind !== 'note' && <button className={it.lvl ? 'on' : ''} aria-pressed={!!it.lvl} onClick={() => patch(it.id, { lvl: it.lvl ? 0 : 1 })}>⇥ {t.sub}</button>}
        <button onClick={() => setEdit(edit === it.id ? null : it.id)}>{edit === it.id ? t.done : t.edit}</button>
        <button onClick={() => cmOn(it)}>💬 {NX[lang].cmBtn}</button>
        <button onClick={() => set(xs => { const i = xs.findIndex(x => x.id === it.id); const a = [...xs]; a.splice(i + 1, 0, { ...it, id: 'i' + uid(), at: Date.now() }); return a })}>{t.dup}</button>
        <button onClick={() => set(xs => xs.filter(x => x.id !== it.id))}>{t.del}</button>
        {it.src && <a className="bsi-src" href={it.src}>{t.src}{it.srcLabel ? ': ' + it.srcLabel : ''}</a>}
      </div>
    </li>)}</ol>
    <Discuss p={p} t={t} lang={lang} />
    <GenPanel p={p} t={t} lang={lang} />
  </section>
}

function Discuss({ p, t, lang }: { p: Project; t: T; lang: L }) {
  const sample = useSample()
  const [agent, setAgent] = useState<'og' | 'ex' | 'tray'>('ex')
  const [q, setQ] = useState(''); const [busy, setBusy] = useState(false); const [err, setErr] = useState('')
  const ask = async () => {
    const qq = q.trim(); if (!qq || busy) return
    setBusy(true); setErr('')
    try {
      let a: string, cites: string[], who: string
      if (sample) {
        const turns = p.chat.slice(-4).flatMap(c => [{ role: 'user' as const, text: c.q }, { role: 'agent' as const, text: c.a }])
        const r = await discuss(sample, { agent, lang, turns, q: qq, files: [], images: [] })
        a = r.answer; cites = r.cites; who = t.agents[agent]
      } else { const r = localAnswer(qq, lang); a = r.a || '—'; cites = r.cites; who = t.fromLib }
      update(p.id, x => ({ ...x, chat: [...x.chat, { q: qq, a, cites, agent: who, at: Date.now() }].slice(-30) })); setQ('')
    } catch (e) { setErr(t.agentErr + errWhy(e, lang)) }
    setBusy(false)
  }
  return <div className="st-disc">
    <h3>{t.discuss}</h3>
    {sample === null && <p className="note">{t.noAI}</p>}
    <ol className="st-chat">{p.chat.map((c, i) => <li key={i}><p className="st-q">{c.q}</p><p className="st-a">{c.a}</p>
      <p className="note">{c.agent}{c.cites.length ? ' · ' + c.cites.join(' · ') : ''}</p>
      <AddBS label={t.addAns} item={() => ({ kind: 'ai', title: c.q.slice(0, 100), text: c.a, status: sample ? 'ai' : 'verified', src: '#studio/brainstorm', srcLabel: c.agent + (c.cites.length ? ' · ' + c.cites.slice(0, 3).join(' · ') : '') })} /></li>)}</ol>
    <form className="st-ask" onSubmit={e => { e.preventDefault(); ask() }}>
      <select aria-label="agent" value={agent} onChange={e => setAgent(e.target.value as 'og')}>{(['og', 'ex', 'tray'] as const).map(a => <option key={a} value={a}>{t.agents[a]}</option>)}</select>
      <textarea rows={2} value={q} placeholder={t.askPh} onChange={e => setQ(e.target.value)} />
      <button type="submit" className="on" disabled={busy || !q.trim()}>{busy ? t.thinking : t.send}</button>
    </form>
    {err && <p className="err">{err}</p>}
  </div>
}

/* ---------- AI Presentation Studio ---------- */
function StudioCard({ p, t, lang, go }: { p: Project; t: T; lang: L; go: (c: Card) => void }) {
  const G = useGen(p, t), sample = G.sample
  const s = p.set, d = p.deck
  const [busy, setBusy] = useState(''); const [err, setErr] = useState('')
  const [cur, setCur] = useState(0); const [pick, setPick] = useState<Set<string>>(new Set()); const [how, setHow] = useState('')
  const [show, setShow] = useState<number | null>(null)
  const ctl = useRef<AbortController | null>(null)
  const X = useExport(p, lang), imgs = X.imgs
  const [myStyles, setMyStyles] = useStyles()
  useEffect(() => { const c = p.set.custom; if (c && !readStyles().some(y => JSON.stringify(y.c) === JSON.stringify(c))) setMyStyles(x => [{ id: 'y' + uid(), name: (c.name ? String(c.name) : NX[lang].yours).slice(0, 30), c, at: Date.now() }, ...x]) }, [p.set.custom]) // eslint-disable-line react-hooks/exhaustive-deps
  const setS = (x: Partial<Settings>) => update(p.id, q => ({ ...q, set: { ...q.set, ...x } }))
  const setDeck = (f: (d: Deck) => Deck) => update(p.id, q => (q.deck ? { ...q, deck: f(q.deck) } : q))
  const setSlide = (i: number, x: Partial<Slide>) => setDeck(dk => ({ ...dk, slides: dk.slides.map((sl, k) => (k === i ? { ...sl, ...x } : sl)) }))
  const keep = keepV
  const nUse = usable(p).length, nHid = p.items.filter(i => i.inc && i.conf && s.hideConf).length
  const [msg, setMsg] = useState(''); const [cbusy, setCbusy] = useState(false)
  const chat = async () => {
    const m = msg.trim(); if (!m || cbusy) return
    const hist = p.dchat ?? []
    const add = (x: { role: 'user' | 'agent'; text: string; changed?: number }[]) => update(p.id, q => ({ ...q, dchat: [...(q.dchat ?? []), ...x.map(y => ({ ...y, at: Date.now() }))].slice(-40) }))
    setMsg('')
    if (!sample || !d) { const r = localOptimise(m, lang); if (r.theme) setS({ theme: r.theme, color: THEMES.find(x => x.id === r.theme)!.acc }); add([{ role: 'user', text: m }, { role: 'agent', text: r.reply }]); return }
    setCbusy(true); setErr(''); ctl.current = new AbortController()
    try {
      const r = await optimise(sample, p, d, m, hist, ctl.current.signal)
      update(p.id, q => ({ ...keep(q, t.chatH), deck: r.deck, set: (() => { const base = { ...q.set, ...(r.theme ? { theme: r.theme, color: r.color ?? THEMES.find(x => x.id === r.theme)!.acc } : r.color ? { color: r.color } : {}) }; if (!r.custom) return base; const c = { ...base, theme: 'custom', custom: r.custom }; return { ...c, color: r.color ?? themeOf(c).acc } })(), dchat: [...(q.dchat ?? []), { role: 'user' as const, text: m, at: Date.now() }, { role: 'agent' as const, text: r.reply, at: Date.now(), changed: r.changed }].slice(-40) }))
    } catch (e) { add([{ role: 'user', text: m }, { role: 'agent', text: t.agentErr + errWhy(e, lang) }]) }
    setCbusy(false)
  }
  const improve = async (ids: string[], batch = false) => {
    if (!sample || !d) return
    setBusy(t.improving); setErr('')
    try {
      let dk = d
      for (const id of ids) { const i = dk.slides.findIndex(x => x.id === id); if (i < 0) continue; const n = await improveSlide(sample, p, dk, i, how); dk = { ...dk, slides: dk.slides.map((x, k) => (k === i ? n : x)) } }
      update(p.id, q => ({ ...keep(q, t.improve), deck: dk })); if (batch) setPick(new Set())
    } catch (e) { setErr(t.agentErr + errWhy(e, lang)) }
    setBusy('')
  }
  const visuals = p.items.filter(i => i.img || i.map)
  const sl = d?.slides[Math.min(cur, (d?.slides.length ?? 1) - 1)]
  const ci = d ? Math.min(cur, d.slides.length - 1) : 0
  const ar = (lines: string) => lines.split('\n').map(x => x.trim()).filter(Boolean)
  return <section className="st-sec">
    <details className="st-set" open={!d}>
      <summary><h3>1 · {t.setupH}</h3> <span className="note">{t.setupSum(t.outs[s.output], audName(s.audience, lang), t.depths[s.depth - 1], s.slides, themeOf(s).n[lang === 'ar' ? 1 : 0], s.hideConf)}</span></summary>
      <div className="st-grid">
        <label className="w2">{t.ptitle}<input value={s.title} placeholder={p.name} onChange={e => setS({ title: e.target.value })} /></label>
        <label className="w2">{t.obj}<input value={s.objective} placeholder={t.objPh} onChange={e => setS({ objective: e.target.value })} /></label>
        <label>{t.aud}<select value={s.audience} onChange={e => setS({ audience: e.target.value as Settings['audience'] })}>{AUDIENCES.map(a => <option key={a} value={a}>{audName(a, lang)}</option>)}</select></label>
        <label>{t.out}<select value={s.output} onChange={e => setS({ output: e.target.value as Settings['output'] })}>{OUTPUTS.map(o => <option key={o} value={o}>{t.outs[o]}</option>)}</select></label>
        <label>{t.depth}<select value={s.depth} onChange={e => setS({ depth: +e.target.value as 1 })}>{t.depths.map((x, i) => <option key={i} value={i + 1}>{x}</option>)}</select></label>
        <label>{t.lang}<select value={s.lang} onChange={e => setS({ lang: e.target.value as L })}><option value="en">English</option><option value="ar">العربية</option></select></label>
        <label>{t.nsl}<input type="number" min={3} max={60} value={s.slides} onChange={e => setS({ slides: Math.max(3, Math.min(60, +e.target.value || 10)) })} /></label>
        <label>{t.mins}<input type="number" min={5} max={180} value={s.minutes} onChange={e => setS({ minutes: Math.max(5, Math.min(180, +e.target.value || 20)) })} /></label>
        <label>{t.brand}<input value={s.brand} onChange={e => setS({ brand: e.target.value })} /></label>
        <label>{t.color}<input type="color" value={s.color} onChange={e => setS({ color: e.target.value })} /></label>
      </div>
      <label className="chk st-conf"><input type="checkbox" checked={s.hideConf} onChange={e => setS({ hideConf: e.target.checked })} /> 🔒 {t.hideConf}</label>
      <p className="note">{t.use(nUse, nHid)}</p>
      <div className="vtools">
        {d && <button disabled={!!G.busy || !nUse} onClick={() => { setCur(0); setPick(new Set()); G.gen(!!sample) }}>{t.rebuild}</button>}
        {G.busy && <button onClick={G.stop}>✕</button>}
        <button onClick={() => go('brainstorm')}>{t.back}</button>
      </div>
      {G.busy && <p className="wait">{G.busy}</p>}
      {G.err && <p className="err">{G.err}</p>}
    </details>
    <section className="st-tpl">
      <h3>2 · {t.tplH}</h3>
      <p className="note">{t.tplNote}</p>
      <div className="st-tpls" role="listbox" aria-label={t.tplH}>{myStyles.map(y => { const ys: Settings = { ...s, theme: 'custom', custom: y.c }, on = s.theme === 'custom' && JSON.stringify(s.custom) === JSON.stringify(y.c); return <div key={y.id} className={'st-tp st-my' + (on ? ' on' : '')} role="option" aria-selected={on} tabIndex={0} onClick={() => setS({ theme: 'custom', custom: y.c, color: themeOf(ys).acc })} onKeyDown={e => { if (e.key === 'Enter') setS({ theme: 'custom', custom: y.c, color: themeOf(ys).acc }) }}>
        <span className="st-tpi" dangerouslySetInnerHTML={{ __html: sampleSvg('custom', ys, 'title', lang) }} />
        <span className="st-tpi" dangerouslySetInnerHTML={{ __html: sampleSvg('custom', ys, 'content', lang) }} />
        <b>★ {y.name}</b><small>{NX[lang].mine}</small>
        <button className="st-del" aria-label={NX[lang].delStyle} title={NX[lang].delStyle} onClick={e => { e.stopPropagation(); setMyStyles(x => x.filter(z => z.id !== y.id)) }}>✕</button></div> })}{THEMES.map(th => <button key={th.id} role="option" aria-selected={s.theme === th.id} className={'st-tp' + (s.theme === th.id ? ' on' : '')} onClick={() => setS({ theme: th.id, color: th.acc })}>
        <span className="st-tpi" dangerouslySetInnerHTML={{ __html: sampleSvg(th.id, s, 'title', lang) }} />
        <span className="st-tpi" dangerouslySetInnerHTML={{ __html: sampleSvg(th.id, s, 'content', lang) }} />
        <b>{th.n[lang === 'ar' ? 1 : 0]}</b><small>{th.d[lang === 'ar' ? 1 : 0]}</small></button>)}</div>
      <StyleChat p={p} lang={lang} />
    </section>
    {!d ? <div className="callout"><p>{t.nodeck}</p><button className="on" onClick={() => go('brainstorm')}>{t.goGen}</button></div> : <>
    <section className="st-chatbox">
      <h3>3 · {t.chatH}</h3>
      {sample === null && <p className="note">{t.chatNoAI}</p>}
      {!!p.dchat?.length && <ol className="st-chat">{p.dchat.map((c, i) => <li key={i} className={'dc-' + c.role}><p className={c.role === 'user' ? 'st-q' : 'st-a'}>{c.text}</p>{c.changed != null && <p className="note">{t.changedN(c.changed)}</p>}</li>)}</ol>}
      <form className="st-ask st-ask2" onSubmit={e => { e.preventDefault(); chat() }}>
        <textarea rows={2} value={msg} placeholder={t.chatPh} onChange={e => setMsg(e.target.value)} />
        <button type="submit" className="on" disabled={cbusy || !msg.trim()}>{cbusy ? t.chatBusy : t.chatSend}</button>
      </form>
      {cbusy && <p className="wait">{t.chatBusy} <button onClick={() => ctl.current?.abort()}>✕</button></p>}
    </section>
    <div className="st-review">
      <h3>4 · {t.slides}</h3>
      <p className="note"><b>{d.by === 'ai' ? '✦ ' + t.byAI : t.byLocal}</b> · {when(d.at, lang)} · {d.slides.length} {t.nslides}{d.slides.some(x => x.warn) ? ` · ⚠ ${d.slides.filter(x => x.warn).length} ${t.warn}` : ''}</p>
      {d.summary && <details><summary>{t.changes}</summary><p>{d.summary}</p></details>}
      {!!d.gaps?.length && <details open><summary>{t.gaps} ({d.gaps.length})</summary><ul>{d.gaps.map((g, i) => <li key={i}>{g}</li>)}</ul></details>}
      <div className="st-thumbs" role="listbox" aria-label={t.slides}>{d.slides.map((x, i) => <div key={x.id} className={'st-th' + (i === ci ? ' on' : '')} role="option" aria-selected={i === ci}>
        <button className="st-thb" onClick={() => setCur(i)} aria-label={`${i + 1}. ${x.title}`}><span dangerouslySetInnerHTML={{ __html: slideSvg(d, s, i, imgs) }} /></button>
        <label className="st-thl"><input type="checkbox" checked={pick.has(x.id)} onChange={() => setPick(ps => { const n = new Set(ps); if (n.has(x.id)) n.delete(x.id); else n.add(x.id); return n })} aria-label={t.selRe} />{i + 1}{x.warn ? ' ⚠' : ''}{x.conf ? ' 🔒' : ''}</label>
      </div>)}</div>
      {sl && <div className="st-edit">
        <div className={'st-big' + (fmtOf(s).doc ? ' doc' : '')} dangerouslySetInnerHTML={{ __html: slideSvg(d, s, ci, imgs) }} />
        {sl.warn && <p className="err">⚠ {t.warn}: {sl.warn.join(' · ')}</p>}
        <p className="note" style={{ color: statusColor(sl.status) }}>● {statusLabel(sl.status, lang)}</p>
        <div className="vtools">
          <button onClick={() => setCur(Math.max(0, ci - 1))} disabled={ci === 0}>‹</button><span className="note">{ci + 1} / {d.slides.length}</span><button onClick={() => setCur(Math.min(d.slides.length - 1, ci + 1))} disabled={ci >= d.slides.length - 1}>›</button>
          <button onClick={() => setDeck(dk => { const a = [...dk.slides]; if (ci > 0) [a[ci - 1], a[ci]] = [a[ci], a[ci - 1]]; return { ...dk, slides: a } })} disabled={ci === 0}>↑ {t.up}</button>
          <button onClick={() => setDeck(dk => { const a = [...dk.slides]; if (ci < a.length - 1) [a[ci + 1], a[ci]] = [a[ci], a[ci + 1]]; return { ...dk, slides: a } })} disabled={ci >= d.slides.length - 1}>↓ {t.down}</button>
          <button onClick={() => { setDeck(dk => { const a = [...dk.slides]; a.splice(ci + 1, 0, { id: 's' + uid(), layout: 'bullets', title: lang === 'ar' ? 'شريحة جديدة' : 'New slide', bullets: [], notes: '', sources: [], status: 'ai' }); return { ...dk, slides: a } }); setCur(ci + 1) }}>{t.addS}</button>
          <button onClick={() => { setDeck(dk => { const a = [...dk.slides]; a.splice(ci + 1, 0, { ...a[ci], id: 's' + uid() }); return { ...dk, slides: a } }); setCur(ci + 1) }}>{t.dup}</button>
          <button disabled={d.slides.length < 2} onClick={() => { setDeck(dk => ({ ...dk, slides: dk.slides.filter((_, k) => k !== ci) })); setCur(Math.max(0, ci - 1)) }}>{t.del}</button>
          <button onClick={() => setShow(ci)}>{t.present}</button>
        </div>
        {sample && <div className="st-imp"><input value={how} placeholder={t.howPh} onChange={e => setHow(e.target.value)} /><button disabled={!!busy} onClick={() => improve([sl.id])}>{t.improve}</button><button disabled={!!busy || !pick.size} onClick={() => improve([...pick], true)}>{t.regen(pick.size)}</button></div>}
        {busy && <p className="wait">{busy}</p>}
        <div className="st-grid st-fields">
          <label>{t.layout}<select value={sl.layout} onChange={e => setSlide(ci, { layout: e.target.value as Layout })}>{(Object.keys(t.layouts) as Layout[]).map(k => <option key={k} value={k}>{t.layouts[k]}</option>)}</select></label>
          <label>{t.sst}<select value={sl.status} onChange={e => setSlide(ci, { status: e.target.value as Status })}>{(['verified', 'assumption', 'ai'] as Status[]).map(x => <option key={x} value={x}>{t.status[x]}</option>)}</select></label>
          <label className="w2">{t.stitle}<input value={sl.title} onChange={e => setSlide(ci, { title: e.target.value })} /></label>
          <label className="w2">{t.ssub}<input value={sl.sub ?? ''} onChange={e => setSlide(ci, { sub: e.target.value || undefined })} /></label>
          <label className="w2">{t.sb}<textarea rows={5} value={sl.bullets.join('\n')} onChange={e => setSlide(ci, { bullets: ar(e.target.value) })} /></label>
          {(sl.layout === 'two' || sl.layout === 'compare') && <label className="w2">{t.sr}<textarea rows={4} value={(sl.right ?? []).join('\n')} onChange={e => setSlide(ci, { right: ar(e.target.value) })} /></label>}
          {(sl.layout === 'table' || sl.layout === 'compare') && <label className="w2">{t.st}<textarea rows={5} value={(sl.table ?? []).map(r => r.join(' | ')).join('\n')} onChange={e => setSlide(ci, { table: ar(e.target.value).map(r => r.split('|').map(c => c.trim())) })} /></label>}
          {sl.layout === 'flow' && <label className="w2">{t.sf} <small>({lang === 'ar' ? 'سطر لكل خطوة: الخطوة | التفصيل' : 'one step per line: step | detail'})</small><textarea rows={5} value={(sl.flow ?? []).map((x, k) => x + (sl.flowD?.[k] ? ' | ' + sl.flowD[k] : '')).join('\n')} onChange={e => { const r = ar(e.target.value).map(l => l.split('|')); setSlide(ci, { flow: r.map(x => x[0].trim()), flowD: r.map(x => (x[1] ?? '').trim()) }) }} /></label>}
          {sl.layout === 'cards' && <label className="w2">{lang === 'ar' ? 'البطاقات: سطر لكل بطاقة: العنوان | النص' : 'Cards: one per line: heading | text'}<textarea rows={6} value={(sl.cards ?? []).map(c => `${c.h} | ${c.t}`).join('\n')} onChange={e => setSlide(ci, { cards: ar(e.target.value).map(l => { const [h, ...x] = l.split('|'); return { h: h.trim(), t: x.join('|').trim() } }) })} /></label>}
          {sl.layout === 'stats' && <label className="w2">{lang === 'ar' ? 'الأرقام: سطر لكل رقم: القيمة | الوصف' : 'Figures: one per line: value | what it is'}<textarea rows={4} value={(sl.stats ?? []).map(c => `${c.v} | ${c.l}`).join('\n')} onChange={e => setSlide(ci, { stats: ar(e.target.value).map(l => { const [v, ...x] = l.split('|'); return { v: v.trim(), l: x.join('|').trim() } }) })} /></label>}
          <label className="w2">{NX[lang].fig}<select value={sl.fig ?? ''} onChange={e => setSlide(ci, { fig: e.target.value || undefined, layout: e.target.value && ['title', 'section', 'closing', 'map', 'table', 'chart'].includes(sl.layout) ? 'image' : sl.layout })}>
            <option value="">{NX[lang].figNone}</option>{ILLUS.map(x => <option key={x.id} value={x.id}>{x.t[lang === 'ar' ? 1 : 0]}</option>)}</select></label>
          {sl.layout === 'chart' && <><label>{NX[lang].chartT}<select value={sl.chart?.type ?? 'bar'} onChange={e => setSlide(ci, { chart: { labels: [], series: [], ...sl.chart, type: e.target.value as 'bar' } })}>{['bar', 'hbar', 'doughnut', 'line'].map(x => <option key={x} value={x}>{x}</option>)}</select></label>
            <label className="w2">{NX[lang].chartEd}<textarea rows={4} defaultValue={sl.chart ? [sl.chart.labels.join(' | '), ...sl.chart.series.map(x => [x.name, ...x.values].join(' | '))].join('\n') : ''} onBlur={e => { const [h, ...rs] = ar(e.target.value).map(l => l.split('|').map(c => c.trim())); if (!h) return; const series = rs.map(r => ({ name: r[0], values: r.slice(1, h.length + 1).map(v => +v.replace(/,/g, '')).map(v => (isFinite(v) ? v : 0)) })).filter(x => x.values.length === h.length); setSlide(ci, { chart: { type: sl.chart?.type ?? 'bar', title: sl.chart?.title, unit: sl.chart?.unit, labels: h, series } }) }} /></label></>}
          <label className="w2">{t.sc}<input value={sl.callout ?? ''} onChange={e => setSlide(ci, { callout: e.target.value || undefined })} /></label>
          <label className="w2">{t.visual}<select value={visuals.find(v => (v.img && v.img === sl.img) || (v.map && sl.map && v.map.id === sl.map.id))?.id ?? ''} onChange={e => { const v = visuals.find(x => x.id === e.target.value); setSlide(ci, v ? (v.map && !v.img ? { map: v.map, img: undefined, layout: 'map' } : { img: v.img, map: undefined, layout: sl.layout === 'map' ? 'image' : sl.layout }) : { img: undefined, map: undefined }) }}>
            <option value="">{t.none}</option>{visuals.map(v => <option key={v.id} value={v.id}>{v.map && !v.img ? '🗺 ' : '🖼 '}{v.title}</option>)}</select></label>
          <label className="w2">{t.sn}<textarea rows={3} value={sl.notes} onChange={e => setSlide(ci, { notes: e.target.value })} /></label>
        </div>
      </div>}
      <div className="st-exp">
        <h3>5 · {t.exp}</h3>
        <ExportButtons t={t} X={X} />
        <SaveBtn p={p} lang={lang} />
        {err && <p className="err">{err}</p>}
        <p className="note">{t.pdfNote} {t.copyNote}</p>
      </div>
    </div></>}
    {show != null && d && <Show d={d} s={s} i={show} set={setShow} imgs={imgs} t={t} />}
  </section>
}

/* ---------- the user's saved styles: kept in this browser, offered in every project ---------- */
type Custom = NonNullable<Settings['custom']>
type MyStyle = { id: string; name: string; c: Custom; at: number }
const SKEY = 'exa-styles'
const readStyles = (): MyStyle[] => { try { return JSON.parse(localStorage.getItem(SKEY) ?? '[]') as MyStyle[] } catch { return [] } }
function useStyles(): [MyStyle[], (f: (x: MyStyle[]) => MyStyle[]) => void] {
  const [v, setV] = useState(readStyles)
  useEffect(() => { const on = () => setV(readStyles()); addEventListener('exa-styles', on); return () => removeEventListener('exa-styles', on) }, [])
  return [v, f => { const n = f(readStyles()); try { localStorage.setItem(SKEY, JSON.stringify(n)) } catch { /* private mode */ } setV(n); dispatchEvent(new Event('exa-styles')) }]
}

// the style designer: describe a look, Claude proposes a style shown on your own slides; save it only if you like it
function StyleChat({ p, lang }: { p: Project; lang: L }) {
  const sample = useSample(), n = NX[lang], s = p.set
  const [, setStyles] = useStyles()
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  const [prop, setProp] = useState<Custom | null>(null); const [reply, setReply] = useState('')
  const hist = useRef<{ role: 'user' | 'agent'; text: string }[]>([])
  const ctl = useRef<AbortController | null>(null)
  const send = async () => {
    const m = msg.trim(); if (!m || busy) return
    setBusy(true)
    const base: Settings = prop ? { ...s, theme: 'custom', custom: prop } : s
    let r: { reply: string; custom: Custom }
    try { r = sample ? await designTheme(sample, base, m, hist.current, (ctl.current = new AbortController()).signal) : localDesign(base, m) } catch (e) { const l = localDesign(base, m); r = { ...l, reply: (lang === 'ar' ? 'لم يُجب Claude' : 'Claude did not answer') + errWhy(e, lang) + '. ' + l.reply } }
    hist.current = [...hist.current, { role: 'user' as const, text: m }, { role: 'agent' as const, text: r.reply }].slice(-8)
    setProp(r.custom); setReply(r.reply); setMsg(''); setBusy(false)
  }
  const pv: Settings | null = prop ? { ...s, theme: 'custom', custom: prop } : null
  const save = () => {
    if (!prop || !pv) return
    const name = (prop.name ? String(prop.name) : n.yours).slice(0, 30)
    setStyles(x => [{ id: 'y' + uid(), name, c: prop, at: Date.now() }, ...x].slice(0, 24))
    update(p.id, q => ({ ...q, set: { ...q.set, theme: 'custom', custom: prop, color: themeOf(pv).acc } }))
    setProp(null); setReply(''); hist.current = []
  }
  return <div className="st-style">
    <h3>✎ {n.stH}</h3>
    <p className="note">{n.stNote}</p>
    <form className="st-ask st-ask2" onSubmit={e => { e.preventDefault(); send() }}>
      <textarea rows={2} value={msg} placeholder={prop ? n.again : n.stPh} onChange={e => setMsg(e.target.value)} />
      <button type="submit" className="on" disabled={busy || !msg.trim()}>{busy ? n.stBusy : n.stSend}</button>
    </form>
    {busy && <p className="wait">{n.stBusy} <button onClick={() => ctl.current?.abort()}>✕</button></p>}
    {pv && <div className="st-prop">
      <h4>{n.propose}{prop?.name ? `: ${String(prop.name)}` : ''}</h4>
      {reply && <p className="note">{reply}</p>}
      <div className="st-sprev">{p.deck ? p.deck.slides.slice(0, 4).map((_, i) => <span key={i} dangerouslySetInnerHTML={{ __html: slideSvg(p.deck!, pv, i, {}) }} />) : <><span dangerouslySetInnerHTML={{ __html: sampleSvg('custom', pv, 'title', lang) }} /><span dangerouslySetInnerHTML={{ __html: sampleSvg('custom', pv, 'content', lang) }} /></>}</div>
      <div className="vtools"><button className="primary on" onClick={save}>{n.keep}</button><button onClick={() => { setProp(null); setReply(''); hist.current = [] }}>{n.discard}</button></div>
      <p className="note">{n.again}</p>
    </div>}
  </div>
}

function Show({ d, s, i, set, imgs, t }: { d: Deck; s: Settings; i: number; set: (n: number | null) => void; imgs: Record<string, string>; t: T }) {
  const n = d.slides.length
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') set(null); else if (e.key === 'ArrowRight' || e.key === ' ') set(Math.min(n - 1, i + 1)); else if (e.key === 'ArrowLeft') set(Math.max(0, i - 1)) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [i, n, set])
  return <div className="present st-show" role="dialog" aria-modal="true" aria-label={d.title}>
    <div className="present-bar"><b>{i + 1} / {n}</b><button onClick={() => set(Math.max(0, i - 1))} disabled={i === 0}>{t.prev}</button><button onClick={() => set(Math.min(n - 1, i + 1))} disabled={i >= n - 1}>{t.next}</button><button onClick={() => set(null)}>{t.exit} ✕</button></div>
    <div className="present-body st-showb" onClick={() => set(Math.min(n - 1, i + 1))} dangerouslySetInnerHTML={{ __html: slideSvg(d, s, i, imgs) }} />
  </div>
}

/* ---------- Library ---------- */
// "Name" → "Name · v2", "Name · v2" → "Name · v3"
const nextName = (n: string) => { const m = /^(.*) · v(\d+)$/.exec(n); return m ? `${m[1]} · v${+m[2] + 1}` : `${n} · v2` }
function Library({ t, lang, go }: { t: T; lang: L; go: (c: Card) => void }) {
  const S = useStudio(); const [sure, setSure] = useState(''); const [msg, setMsg] = useState('')
  const fin = useRef<HTMLInputElement>(null)
  return <section className="st-sec">
    <div className="vtools">
      <button onClick={() => fin.current?.click()}>{t.imp}</button>
      <input ref={fin} type="file" hidden accept=".json,application/json" onChange={async e => { const f = e.target.files?.[0]; e.target.value = ''; if (!f) return; try { setMsg('✓ ' + await importFile(f)) } catch { setMsg(t.impErr) } }} />
      {msg && <span className="note">{msg}</span>}
    </div>
    {!S.projects.length && <p className="note">{t.none2}</p>}
    <ul className="st-lib">{S.projects.map(p => <li key={p.id} className={p.id === S.active ? 'on' : ''}>
      <div className="st-lh"><b>{p.name}</b>{p.id === S.active && <span className="chip">{t.active}</span>}</div>
      <p className="note">{t.created} {when(p.at, lang)} · {t.updated} {when(p.upd, lang)} · {audName(p.set.audience, lang)} · {t.outs[p.set.output]}</p>
      <p className="note">{p.items.length} {t.items} · {p.deck?.slides.length ?? 0} {t.nslides} · {p.versions.length} {t.versions} · {p.exports.length} {t.exports}</p>
      <div className="vtools">
        <button className="on" onClick={() => { fork(p.id, null, nextName(p.name)); go('brainstorm') }}>{NX[lang].fork}</button>
        <button onClick={() => { setActive(p.id); go('brainstorm') }}>{NX[lang].cont}</button>
        <button onClick={() => duplicate(p.id, t.copy)}>{t.dupl}</button>
        <button onClick={async () => download(await projectFile(p), fileName(p.name) + '.studio.json')}>{t.file}</button>
        <button className={sure === p.id ? 'danger' : ''} onClick={() => { if (sure === p.id) { remove(p.id); setSure('') } else { setSure(p.id); setTimeout(() => setSure(''), 3000) } }}>{sure === p.id ? t.sure : t.delete}</button>
      </div>
      {p.versions.some(v => v.saved) && <div className="st-saved"><p className="note">💾 {NX[lang].forkNote}</p><ul>{p.versions.filter(v => v.saved).map(v => <li key={v.id}>
        <button className="st-sv" onClick={() => { fork(p.id, v, nextName(p.name)); go('brainstorm') }}><span className="st-svt" dangerouslySetInnerHTML={{ __html: slideSvg(v.deck, v.set ?? p.set, 0, {}) }} /><span><b>{v.deck.title}</b><small>{v.label} · {v.deck.slides.length} {t.nslides}{v.items ? ` · ${v.items.length} ${t.items}` : ''}</small><em>{NX[lang].fork} →</em></span></button></li>)}</ul></div>}
      {p.id === S.active && (p.versions.length > 0 || p.exports.length > 0) && <details><summary>{t.versions} · {t.exports}</summary>
        <ul>{p.versions.map(v => <li key={v.id}>{v.label} · {when(v.at, lang)} · {v.deck.slides.length} {t.nslides} <button onClick={() => update(p.id, q => ({ ...q, versions: q.deck ? [{ id: 'v' + uid(), at: Date.now(), label: t.vlabel, deck: q.deck }, ...q.versions.filter(x => x.id !== v.id)] : q.versions.filter(x => x.id !== v.id), deck: v.deck }))}>{t.restore}</button></li>)}</ul>
        <ul>{p.exports.map((x, i) => <li key={i}>⤓ {x.file} · {when(x.at, lang)}</li>)}</ul>
      </details>}
    </li>)}</ul>
  </section>
}

