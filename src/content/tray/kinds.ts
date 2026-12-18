// Generic teaching text for the cable tray explorer: what each kind of component does in a tray system and
// what to check when it is selected. Our own words; no manufacturer data (that comes from the private register).
import type { Tx } from '../deep'

export type KindTx = { d: Tx; role: Tx; pick: Tx[] }
// The order a tray system is built in: supports first, then the run, its joints and closures, then cable exits and earthing.
export const KIND_ORDER = ['SUP', 'STR', 'FIT', 'SPL', 'COV', 'BAR', 'DRP', 'GND', 'HDG', 'CBL', 'HWR', 'ACC'] as const

export const KIND_TX: Record<string, KindTx> = {
  SUP: { d: ['Supports carry the tray: hangers, rods, brackets, channels and trapezes fixed to the structure.', 'الدعامات تحمل الحامل: علاقات وقضبان وكتائف وقنوات وأراجيح مثبتة على الهيكل.'],
    role: ['The support span decides which tray series is needed: a longer span needs a stronger side rail.', 'بحر الدعامات يحدد السلسلة المطلوبة: البحر الأطول يحتاج جانبًا أقوى.'],
    pick: [['Take the span from the layout drawing.', 'خذ البحر من مخطط المسار.'], ['Match the support to the structure (beam, wall, ceiling, floor).', 'طابق الدعامة مع الهيكل (عارضة، جدار، سقف، أرضية).'], ['Check the support rating in the catalogue table against the tray and cable load.', 'تحقق من قدرة الدعامة في جدول الكتالوج مقابل حمل الحامل والكابلات.']] },
  STR: { d: ['Straight sections are the run itself: two side rails joined by rungs (ladder) or a bottom sheet (solid or ventilated).', 'المقاطع المستقيمة هي المسار نفسه: جانبان تربطهما درجات (سلمي) أو قاع (مصمت أو مهوّى).'],
    role: ['Width follows the cable fill; side rail height and series follow the load and span.', 'العرض يتبع امتلاء الكابلات؛ وارتفاع الجانب والسلسلة يتبعان الحمل والبحر.'],
    pick: [['Material and finish from the environment in the inquiry.', 'المادة والتشطيب من بيئة الموقع في الطلب.'], ['Series from the load per length and the support span.', 'السلسلة من الحمل لكل طول وبحر الدعامات.'], ['Type (rung spacing or solid bottom), width and length from the part-numbering key.', 'النوع (تباعد الدرجات أو قاع مصمت) والعرض والطول من مفتاح الترقيم.']] },
  FIT: { d: ['Fittings change the direction or width of the run: bends, tees, crosses, reducers, wyes.', 'القطع الخاصة تغيّر اتجاه المسار أو عرضه: أكواع وتفريعات وتقاطعات ومخفضات.'],
    role: ['The bend radius must suit the largest cable\'s minimum bending radius.', 'نصف قطر الكوع يجب أن يناسب أقل نصف قطر انحناء لأكبر كابل.'],
    pick: [['Count each fitting type from the route.', 'عدّ كل نوع من المسار.'], ['Choose the radius from the largest cable.', 'اختر نصف القطر من أكبر كابل.'], ['Use the same series and material as the straight sections.', 'استخدم نفس السلسلة والمادة للمقاطع المستقيمة.']] },
  SPL: { d: ['Splice plates and connectors join sections and fittings, and connect the tray to boxes, conduit and other trays.', 'ألواح الوصل والموصلات تربط المقاطع والقطع الخاصة، وتصل الحامل بالصناديق والمواسير وحوامل أخرى.'],
    role: ['Joints carry load and earth continuity; expansion splices take thermal movement on long runs.', 'الوصلات تنقل الحمل واستمرارية التأريض؛ ووصلات التمدد تمتص الحركة الحرارية في المسارات الطويلة.'],
    pick: [['One pair per joint between sections and at each fitting end.', 'زوج لكل وصلة بين المقاطع وعند طرفي كل قطعة خاصة.'], ['Expansion splices where the run is long or crosses a structural joint.', 'وصلات تمدد في المسارات الطويلة أو عند فواصل الهيكل.']] },
  COV: { d: ['Covers protect cables from falling objects, sun and dirt; solid or ventilated, with clamps.', 'الأغطية تحمي الكابلات من الأجسام الساقطة والشمس والأوساخ؛ مصمتة أو مهوّاة مع مشابكها.'],
    role: ['A solid cover reduces heat dissipation, so cable ratings may need derating.', 'الغطاء المصمت يقلل تبديد الحرارة، فقد تحتاج قدرة الكابلات إلى تخفيض.'],
    pick: [['Cover type from the inquiry or the client specification.', 'نوع الغطاء من الطلب أو مواصفات العميل.'], ['Cover clamps for every section and fitting cover.', 'مشابك الغطاء لكل مقطع وغطاء قطعة خاصة.']] },
  BAR: { d: ['Barriers divide the tray so power and signal cables run apart.', 'الحواجز تقسم الحامل لتفصل كابلات القدرة عن كابلات الإشارة.'],
    role: ['Segregation keeps noise and faults from crossing between systems.', 'الفصل يمنع انتقال التشويش والأعطال بين الأنظمة.'], pick: [['Straight and fitting barriers to match the route.', 'حواجز مستقيمة وللقطع الخاصة حسب المسار.']] },
  DRP: { d: ['Drop-outs give cables a smooth curve where they leave the tray.', 'مخارج الكابلات تعطي الكابل انحناءً ناعمًا عند خروجه من الحامل.'],
    role: ['They protect the cable sheath at the exit edge.', 'تحمي غلاف الكابل عند حافة الخروج.'], pick: [['One per cable exit point to equipment.', 'واحد لكل نقطة خروج إلى المعدات.']] },
  GND: { d: ['Earthing parts: bonding jumpers and earthing clamps.', 'قطع التأريض: وصلات الربط ومشابك التأريض.'],
    role: ['Bonding keeps the tray electrically continuous across expansion joints and breaks.', 'الربط يحافظ على الاستمرارية الكهربائية للحامل عبر وصلات التمدد والفواصل.'],
    pick: [['A jumper at each expansion splice and each break in continuity (to confirm with the earthing design).', 'وصلة عند كل وصلة تمدد وكل انقطاع في الاستمرارية (للتأكيد مع تصميم التأريض).']] },
  HDG: { d: ['Hold-down clamps fix the tray to its support; guides let it slide.', 'مشابك التثبيت تثبت الحامل على دعامته؛ والموجهات تسمح له بالانزلاق.'],
    role: ['Clamps and guides together control thermal movement.', 'المشابك والموجهات معًا تتحكم في الحركة الحرارية.'], pick: [['Clamp or guide at each support, as the expansion plan sets.', 'مشبك أو موجه عند كل دعامة حسب خطة التمدد.']] },
  CBL: { d: ['Cable management: ties, clamps and cleats that hold cables in the tray.', 'إدارة الكابلات: أربطة ومشابك ومثبتات تمسك الكابلات في الحامل.'],
    role: ['Cleats hold cables against short-circuit forces and on vertical runs.', 'المثبتات تمسك الكابلات أمام قوى القصر وفي المسارات الرأسية.'], pick: [['Size each cleat from the cable outside diameter.', 'اختر مقاس المثبت من القطر الخارجي للكابل.']] },
  HWR: { d: ['Hardware: the bolts, nuts and washers for joints and supports.', 'العتاد: البراغي والصواميل والوردات للوصلات والدعامات.'],
    role: ['Hardware finish should match the tray finish to avoid corrosion.', 'تشطيب العتاد يجب أن يطابق تشطيب الحامل لتجنب التآكل.'], pick: [['Finish to match the tray and the environment.', 'التشطيب حسب الحامل والبيئة.']] },
  ACC: { d: ['Other accessories: blind ends, pads, openings and small parts.', 'ملحقات أخرى: نهايات مغلقة ووسائد وفتحات وقطع صغيرة.'],
    role: ['They close the run or adapt it on site.', 'تغلق المسار أو تكيّفه في الموقع.'], pick: [['List them from the route ends and openings.', 'اذكرها من نهايات المسار وفتحاته.']] },
}

// How the product lines group: by what the tray is made as. Assigned from each line's catalogue title.
export type Cat = 'ladder' | 'basket' | 'channel' | 'fix' | 'app'
export const CAT_TX: Record<Cat, { n: Tx; d: Tx }> = {
  ladder: { n: ['Ladder and trough tray', 'حامل سلمي وحوضي'], d: ['Side rails with rungs or a bottom: the heavy runs on racks and structures.', 'جوانب مع درجات أو قاع: المسارات الثقيلة على الحوامل والهياكل.'] },
  basket: { n: ['Wire basket', 'حامل سلكي'], d: ['A welded wire mesh: light runs, easy to cut and bend on site.', 'شبكة أسلاك ملحومة: مسارات خفيفة سهلة القص والثني في الموقع.'] },
  channel: { n: ['Cable channel', 'قناة كابلات'], d: ['Narrow channels for a few cables and branch drops.', 'قنوات ضيقة لعدد قليل من الكابلات والتفرعات.'] },
  fix: { n: ['Cable fixing and fire stopping', 'تثبيت الكابلات وإيقاف الحريق'], d: ['Cleats that hold the cables and seals where they pass through walls.', 'مثبتات تمسك الكابلات وسدادات حيث تعبر الجدران.'] },
  app: { n: ['Appendix', 'الملحق'], d: ['Reference data and options that apply across the lines.', 'بيانات مرجعية وخيارات تنطبق على كل الخطوط.'] },
}
export function catOf(code: string, title: string): Cat {
  if (/appendix/i.test(title)) return 'app'
  if (/wire basket/i.test(title)) return 'basket'
  if (/channel/i.test(title)) return 'channel'
  if (/cleat|firestop/i.test(title)) return 'fix'
  return code ? 'ladder' : 'app'
}
// Material read from the line's catalogue title.
export type Mat = 'steel' | 'alu' | 'ss' | 'frp' | 'wire'
export const MAT_TX: Record<Mat, Tx> = { steel: ['Steel', 'فولاذ'], alu: ['Aluminium', 'ألمنيوم'], ss: ['Stainless steel', 'ستانلس ستيل'], frp: ['GRP (glass-reinforced plastic)', 'GRP (بلاستيك مقوّى بالألياف الزجاجية)'], wire: ['Steel wire', 'سلك فولاذي'] }
export function matsOf(title: string): Mat[] {
  const t = title.toLowerCase(), m: Mat[] = []
  if (/wire basket/.test(t)) return ['wire']
  if (/alumin|\bal\b/.test(t)) m.push('alu')
  if (/stainless|\bss\b/.test(t)) m.push('ss')
  if (/steel/.test(t.replace(/stainless steel/g, ''))) m.push('steel')
  if (/fiberglass|frp/.test(t)) m.push('frp')
  return m
}
