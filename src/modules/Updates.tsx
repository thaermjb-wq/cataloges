// What's new and the three-day update cycle: what the update agent does in every section, and the log of what changed.
import { useEffect } from 'react'
import { useLang } from '../i18n'
import { KIND_TX, UPDATES, markSeen, seenUpdate, type Section } from '../content/updates'

const SEC: Record<Section, [string, string]> = {
  og: ['Oil & Gas Academy', 'أكاديمية النفط والغاز'], eto: ['ETO products', 'منتجات ETO'], tray: ['Cable management', 'إدارة الكابلات'],
  ex: ['Other Ex products', 'منتجات Ex الأخرى'], maps: ['My Maps', 'خرائطي'], ai: ['AI Intelligence Centre', 'مركز الذكاء الاصطناعي'],
}
// The cycle, section by section: what the update agent looks for and changes every three days
const CYCLE: { s: Section; w: [string, string][] }[] = [
  { s: 'og', w: [['Deepen the facility lectures: new facilities, units and skids, and their electrical needs', 'تعميق محاضرات المنشآت: منشآت ووحدات جديدة واحتياجاتها الكهربائية'], ['Better 3D of facilities and equipment; new drawings', 'نماذج أفضل للمنشآت والمعدات؛ رسومات جديدة'], ['Middle East business: dated projects and programmes, with sources', 'أعمال الشرق الأوسط: مشاريع وبرامج مؤرخة مع المصادر']] },
  { s: 'eto', w: [['Add product engineering: missing types, design rules, datasheet fields', 'إضافة هندسة منتجات: أنواع ناقصة وقواعد تصميم وحقول صحائف البيانات'], ['New catalog pages and pictures into the component register', 'صفحات وصور كتالوج جديدة في سجل المكونات'], ['Improve the 3D models and exploded drawings', 'تحسين النماذج ثلاثية الأبعاد والرسومات المفككة']] },
  { s: 'tray', w: [['New catalog families and part numbers, exactly as printed', 'عائلات وأرقام قطع جديدة كما طُبعت تمامًا'], ['Missing components modelled in 3D', 'نمذجة المكونات الناقصة ثلاثيًا'], ['Design rules and lecture updated', 'تحديث قواعد التصميم والمحاضرة']] },
  { s: 'ex', w: [['Add missing products (lighting, sockets, JBs, glands, detectors) as catalogs arrive', 'إضافة المنتجات الناقصة مع وصول الكتالوجات'], ['Product pictures and drawings, where rights allow', 'صور ورسومات المنتجات حيث تسمح الحقوق']] },
  { s: 'maps', w: [['Master maps regenerate from the updated content: new branches are marked New', 'تُعاد الخرائط الرئيسية من المحتوى المحدّث: الفروع الجديدة تُعلَّم بـ "جديد"'], ['Saved cheat sheets offer the update and keep your notes', 'الملخصات المحفوظة تعرض التحديث وتحتفظ بملاحظاتك'], ['Mind map and quiz extended with the new topics', 'توسيع الخريطة الذهنية والاختبار بالمواضيع الجديدة']] },
  { s: 'ai', w: [['Coverage, gaps and history recomputed; this log gets the new entry', 'إعادة حساب التغطية والفجوات والسجل؛ وإضافة القيد الجديد لهذا السجل'], ['Lessons from questions, corrections and RFQs folded into the lectures', 'دمج دروس الأسئلة والتصحيحات والطلبات في المحاضرات']] },
]
const TX = {
  en: {
    cycle: 'The three-day update cycle', cycleNote: 'Every three days the update agent reviews every section, makes the changes below, runs the tests, and proposes one update with a list of what changed. Nothing is published until you approve it: safety rules, certification claims and commercial content always need a person.',
    steps: ['Research and new catalogs', 'Update lectures, product engineering, 3D and pictures', 'Regenerate mind maps', 'Independent validation and tests', 'Your approval', 'Publish and log'],
    status: 'Status', notRunning: 'Not running on a schedule yet: the project must first be in a GitHub repository. Until then each update is made with you in a development session, following the same steps.',
    log: 'What changed', new: 'New', open: 'Open', seen: 'Everything up to this update is marked as seen.',
  },
  ar: {
    cycle: 'دورة التحديث كل ثلاثة أيام', cycleNote: 'كل ثلاثة أيام يراجع وكيل التحديث كل قسم، ويجري التغييرات أدناه، ويشغّل الاختبارات، ويقترح تحديثًا واحدًا بقائمة ما تغيّر. لا يُنشر شيء قبل موافقتك: قواعد السلامة وادعاءات الاعتماد والمحتوى التجاري تحتاج دائمًا إلى شخص.',
    steps: ['البحث والكتالوجات الجديدة', 'تحديث المحاضرات وهندسة المنتجات والنماذج والصور', 'إعادة توليد الخرائط الذهنية', 'التحقق المستقل والاختبارات', 'موافقتك', 'النشر والتسجيل'],
    status: 'الحالة', notRunning: 'لا يعمل بجدول بعد: يجب أولًا وضع المشروع في مستودع GitHub. حتى ذلك الحين يُجرى كل تحديث معك في جلسة تطوير وفق الخطوات نفسها.',
    log: 'ما الذي تغيّر', new: 'جديد', open: 'افتح', seen: 'كل ما حتى هذا التحديث مُعلَّم كمقروء.',
  },
}

export default function Updates() {
  const { lang } = useLang()
  const t = TX[lang], T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const seen = seenUpdate()
  useEffect(() => { markSeen() }, [])
  let fresh = true
  return <div className="intel">
    <section className="card"><h2>{t.cycle}</h2>
      <p>{t.cycleNote}</p>
      <ol className="rfqsteps">{t.steps.map(s => <li key={s}>{s}</li>)}</ol>
      <div className="agents">{CYCLE.map(c => <div key={c.s} className="agent st-manual"><b>{T(SEC[c.s])}</b><ul>{c.w.map(w => <li key={w[0]}>{T(w)}</li>)}</ul></div>)}</div>
      <p className="note"><b>{t.status}:</b> {t.notRunning}</p>
    </section>
    <section className="card"><h2>{t.log}</h2>
      {UPDATES.map(u => { const isNew = fresh && u.id !== seen; if (u.id === seen) fresh = false
        return <div key={u.id} className="upd">
          <h3>{u.date} {isNew && <span className="pill newpill">{t.new}</span>} <small>· {u.status}{u.version ? ' · ' + u.version : ''}</small></h3>
          <p>{T(u.summary)}</p>
          {(Object.keys(SEC) as Section[]).filter(s => u.changes.some(c => c.s === s)).map(s => <div key={s}><h4>{T(SEC[s])}</h4>
            <ul>{u.changes.filter(c => c.s === s).map((c, i) => <li key={i}><span className="pill">{T(KIND_TX[c.k])}</span> {T(c.t)} {c.link && <a href={c.link}>{t.open} →</a>}</li>)}</ul></div>)}
        </div> })}
      <p className="note">{t.seen}</p>
    </section>
  </div>
}
