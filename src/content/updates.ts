// The academy's update log. Every update cycle (planned every three days) appends one entry here,
// listing what changed in each section. The app uses it for "What's new", the New badges in the
// navigation, and the release history. Master maps regenerate from the content itself, so their
// new branches are found by comparing with the nodes the learner has already seen.
export type Section = 'og' | 'eto' | 'tray' | 'ex' | 'maps' | 'ai'
export type Kind = 'lecture' | 'product' | 'model3d' | 'images' | 'catalog' | 'map' | 'fix' | 'missing'
export type Change = { s: Section; sub?: string; k: Kind; t: [string, string]; link?: string }
export type Update = { id: string; date: string; version?: string; status: 'published' | 'pending approval'; summary: [string, string]; changes: Change[] }

export const KIND_TX: Record<Kind, [string, string]> = {
  lecture: ['Lecture', 'محاضرة'], product: ['Product engineering', 'هندسة المنتجات'], model3d: ['3D / drawing', 'ثلاثي الأبعاد / رسم'],
  images: ['Pictures', 'صور'], catalog: ['Catalog', 'كتالوج'], map: ['Mind map', 'خريطة ذهنية'], fix: ['Correction', 'تصحيح'], missing: ['Gap closed', 'سدّ فجوة'],
}

// Newest first
export const UPDATES: Update[] = [
  {
    id: 'u2026-12-15d', date: '2026-12-15', status: 'published',
    summary: ['Real photos: facilities, skids and Ex products can now show a real-world photograph beside the 3D model, freely licensed and credited. The first one is the offshore platform; the rest are being added.', 'صور حقيقية: يمكن الآن أن تظهر بجانب النموذج ثلاثي الأبعاد صورة حقيقية للمنشآت والوحدات ومنتجات Ex، بترخيص حر ومع ذكر المصدر. أولها المنصة البحرية، والبقية قيد الإضافة.'],
    changes: [
      { s: 'og', sub: 'facilities', k: 'images', t: ['Photo in the side panel and a Real photo button that swaps the 3D view for the photograph. Offshore platform done; other facilities, skids and Ex products follow.', 'صورة في اللوحة الجانبية وزر صورة حقيقية يبدّل العرض ثلاثي الأبعاد بالصورة. المنصة البحرية جاهزة؛ وتليها بقية المنشآت والوحدات ومنتجات Ex.'], link: '#og/facilities?f=offshore' },
      { s: 'og', sub: 'facilities', k: 'missing', t: ['Real photos for the other facilities, the skids, the 3D Lab products and the other Ex products are still to come: Wikimedia Commons is limiting automated downloads from the academy\'s build machine.', 'الصور الحقيقية لبقية المنشآت والوحدات ومنتجات المختبر ومنتجات Ex الأخرى لم تُضف بعد: يحدّ Wikimedia Commons من التنزيل الآلي من جهاز بناء الأكاديمية.'] },
    ],
  },
  {
    id: 'u2026-12-15c', date: '2026-12-15', status: 'published',
    summary: ['Realism upgrade: every facility rebuilt with detailed equipment, sun and shadows; product models with real finishes and plates; manufacturer CAD can now replace a teaching model.', 'ترقية الواقعية: إعادة بناء كل منشأة بمعدات مفصّلة وشمس وظلال؛ ونماذج المنتجات بتشطيبات ولوحات حقيقية؛ ويمكن الآن استبدال النموذج التعليمي بملف CAD من المصنّع.'],
    changes: [
      { s: 'og', sub: 'facilities', k: 'model3d', t: ['Detailed equipment: vessels with heads, saddles, nozzles and platforms; columns with caged ladders; pumps with motors; tanks with spiral stairs and bunds; pipe racks with pipes and cable ladders; substations, transformers, roads and fences.', 'معدات مفصّلة: أوعية برؤوس وسروج وفوهات ومنصات؛ أعمدة بسلالم محمية؛ مضخات بمحركاتها؛ خزانات بسلالم حلزونية وأحواض؛ حوامل أنابيب بالأنابيب وسلالم الكابلات؛ محطات فرعية ومحولات وطرق وأسوار.'], link: '#og/facilities?f=gosp' },
      { s: 'og', sub: 'facilities', k: 'model3d', t: ['Offshore platform on a jacket over the sea; marine terminal with trestle, berth and a moored tanker; sun, sky and shadows.', 'منصة بحرية على قاعدة فوق البحر؛ ومحطة بحرية بممر ورصيف وناقلة راسية؛ وشمس وسماء وظلال.'], link: '#og/facilities?f=offshore' },
      { s: 'og', sub: 'facilities', k: 'fix', t: ['Electrical items show their real enclosure colours; the colour code appears only when you highlight them.', 'تظهر المعدات الكهربائية بألوان أغلفتها الحقيقية؛ ويظهر رمز اللون فقط عند إبرازها.'] },
      { s: 'eto', sub: '3d', k: 'model3d', t: ['Control station, Ex d station, DB and switchgear: cast, GRP and brushed finishes, engraved legend and tag plates, hex glands and bolts, fins, hinges, louvres.', 'محطة التحكم ومحطة Ex d واللوحة والمفاتيح: تشطيبات مصبوبة وGRP ومصقولة، ولوحات أسماء محفورة، وجلندات ومسامير سداسية، وزعانف ومفصلات وفتحات تهوية.'], link: '#eto/3d' },
      { s: 'eto', sub: '3d', k: 'product', t: ['STEP import: manufacturer CAD you download can replace a teaching model in the lab (kept private, never pushed to GitHub).', 'استيراد STEP: يمكن لملف CAD من المصنّع تنزّله أن يحل محل النموذج التعليمي في المختبر (يبقى خاصًا ولا يُرفع إلى GitHub).'], link: '#eto/3d' },
    ],
  },
  {
    id: 'u2026-12-15b', date: '2026-12-15', status: 'published',
    summary: ['Manual RFQ builder in every product family: drop-down slots, part numbers, BOM, drawings and 3D assembly for the whole inquiry.', 'باني طلب العرض اليدوي في كل عائلة منتجات: خانات بقوائم منسدلة، أرقام القطع، قائمة المواد، المخططات، والتجميع ثلاثي الأبعاد للطلب كاملًا.'],
    changes: [
      { s: 'eto', sub: 'rfq', k: 'product', t: ['Build the RFQ manually: site and conditions from facility and area drop-downs, items with configuration and material, part numbers and checks.', 'ابنِ الطلب يدويًا: الموقع والظروف من قوائم المنشأة والمنطقة، والبنود بالتهيئة والمادة، وأرقام القطع والفحوص.'], link: '#eto/rfq' },
      { s: 'eto', sub: 'rfq', k: 'model3d', t: ['A drawing sheet per item generated from the 3D model: front and side elevations, exploded view, balloons and parts list.', 'لوحة مخطط لكل بند مولّدة من النموذج ثلاثي الأبعاد: المسقطان الأمامي والجانبي، المنظر المفكك، الأرقام وقائمة القطع.'], link: '#eto/rfq' },
      { s: 'tray', sub: 'rfq', k: 'product', t: ['Manual tray RFQ with all inputs, catalog part numbers, drawing sheet and the whole route in 3D.', 'طلب حوامل يدوي بكل المدخلات وأرقام الكتالوج ولوحة المخطط والمسار كاملًا ثلاثيًا.'], link: '#tray/rfq' },
      { s: 'ex', sub: 'rfq', k: 'product', t: ['Manual RFQ for other Ex products (typical marking; part numbers once catalogs are loaded).', 'طلب يدوي لمنتجات Ex الأخرى (العلامة النموذجية؛ أرقام القطع عند تحميل الكتالوجات).'], link: '#ex/rfq' },
    ],
  },
  {
    id: 'u2026-12-15', date: '2026-12-15', version: '1797330119-a3c7', status: 'published',
    summary: ['Four-section academy: facilities in 3D, My Maps, RFQ inside every product family, AI Intelligence Centre.', 'أكاديمية بأربعة أقسام: المنشآت ثلاثية الأبعاد، خرائطي، طلبات العروض داخل كل عائلة منتجات، مركز الذكاء الاصطناعي.'],
    changes: [
      { s: 'og', sub: 'facilities', k: 'lecture', t: ['New long lecture on 12 facilities, upstream to downstream, skid by skid (266 steps).', 'محاضرة طويلة جديدة عن 12 منشأة من المنبع إلى المصب، وحدة بوحدة (266 خطوة).'], link: '#og/facilities' },
      { s: 'og', sub: 'facilities', k: 'model3d', t: ['Facility explorer in 3D: value chain, inside each facility, zones overlay, electrical items.', 'مستكشف المنشآت ثلاثي الأبعاد: سلسلة القيمة، داخل كل منشأة، طبقة المناطق، المعدات الكهربائية.'], link: '#og/facilities' },
      { s: 'og', sub: 'opp', k: 'lecture', t: ['Opportunities table: typical item quantities per facility.', 'جدول الفرص: الكميات النموذجية لكل منشأة.'], link: '#og/opp' },
      { s: 'eto', sub: 'rfq', k: 'product', t: ['Practical RFQ inside ETO products, with the site locator.', 'طلب عرض عملي داخل منتجات ETO مع تحديد الموقع.'], link: '#eto/rfq' },
      { s: 'tray', sub: 'rfq', k: 'product', t: ['Practical RFQ inside cable tray.', 'طلب عرض عملي داخل حوامل الكابلات.'], link: '#tray/rfq' },
      { s: 'ex', sub: 'products', k: 'missing', t: ['New family: other Ex products (lighting, sockets, JBs, glands, detectors) with lecture and teacher.', 'عائلة جديدة: منتجات Ex الأخرى (الإنارة والمقابس وصناديق التوصيل والجلندات والكواشف) مع محاضرة ومعلم.'], link: '#ex/products' },
      { s: 'maps', sub: 'master', k: 'map', t: ['Six master maps generated from all content; ask & generate; cheat sheets with export.', 'ست خرائط رئيسية مولّدة من كل المحتوى؛ اسأل وولّد؛ ملخصات مع التصدير.'], link: '#maps/master' },
      { s: 'ai', sub: 'centre', k: 'product', t: ['AI Intelligence Centre with agents, coverage, gaps and history.', 'مركز الذكاء الاصطناعي مع الوكلاء والتغطية والفجوات والسجل.'], link: '#ai/centre' },
      { s: 'ai', sub: 'updates', k: 'product', t: ['Update cycle defined: every three days, all sections, mind maps included.', 'تحديد دورة التحديث: كل ثلاثة أيام، لكل الأقسام بما فيها الخرائط الذهنية.'], link: '#ai/updates' },
    ],
  },
  {
    id: 'u2026-12-01', date: '2026-12', version: '1797322904-dd46', status: 'published',
    summary: ['Cable tray hub: B-Line catalog register, project builder in 3D, ETO and tray hubs.', 'مركز حوامل الكابلات: سجل كتالوج B-Line، باني المشروع ثلاثي الأبعاد، مركزا ETO والحوامل.'],
    changes: [
      { s: 'tray', sub: 'catalog', k: 'catalog', t: ['B-Line catalog register: 493 families with catalog numbers as printed and our IDs.', 'سجل كتالوج B-Line: 493 عائلة بأرقامها كما طُبعت ومعرفاتنا.'], link: '#tray/catalog' },
      { s: 'tray', sub: 'project', k: 'model3d', t: ['Whole tray project built in 3D from an inquiry, down to every bolt.', 'مشروع الحوامل كاملًا ثلاثي الأبعاد من الاستفسار حتى كل مسمار.'], link: '#tray/project' },
    ],
  },
]

export const LATEST = UPDATES[0]
const SEEN = 'exa.seenUpdate'
export const seenUpdate = () => { try { return localStorage.getItem(SEEN) ?? '' } catch { return '' } }
export const markSeen = () => { try { localStorage.setItem(SEEN, LATEST.id) } catch { /* blocked */ } }
// Sections changed in updates the learner has not seen yet
export function unseenSections(): Set<Section> {
  const seen = seenUpdate()
  const out = new Set<Section>()
  for (const u of UPDATES) { if (u.id === seen) break; u.changes.forEach(c => out.add(c.s)) }
  return out
}

// Map nodes the learner has seen, per master map: anything else is shown as new
const NODES = 'exa.seenNodes.v1'
function loadNodes(): Record<string, string[]> { try { return JSON.parse(localStorage.getItem(NODES) ?? '{}') } catch { return {} } }
export function newNodes(key: string, all: string[]): Set<string> {
  const m = loadNodes()
  if (!m[key]) { m[key] = all; try { localStorage.setItem(NODES, JSON.stringify(m)) } catch { /* blocked */ } return new Set() } // first visit: nothing is "new"
  const s = new Set(m[key])
  return new Set(all.filter(id => !s.has(id)))
}
export function markNodesSeen(key: string, all: string[]) { const m = loadNodes(); m[key] = all; try { localStorage.setItem(NODES, JSON.stringify(m)) } catch { /* blocked */ } }
