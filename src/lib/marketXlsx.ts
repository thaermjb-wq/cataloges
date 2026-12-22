// Section 4 export: the whole register and everything RADAR and the Section Manager updated, as an Excel workbook.
// The user's internal meeting notes are left out unless the user asks for them (they are confidential field notes).
import { memory } from './memory'
import { buildXlsx, type Sheet } from './xlsx'
import { EVAL_Q, STATUS_N, STREAM_N, TIMING_N, TYPE_N, cname, facFor, stageLabel, stagesOf } from './market'
import { saveFile, type SaveResult } from './save'

const d = (t?: number) => (t ? new Date(t).toISOString().slice(0, 16).replace('T', ' ') : '')
const j = (xs?: string[], sep = '\n') => (xs ?? []).filter(Boolean).join(sep)

export async function marketWorkbook(ar: boolean, o: { cc?: string; hunt?: string; internal?: boolean; ids?: string[] } = {}): Promise<Blob> {
  const m = memory()
  const L = (x: readonly [string, string] | [string, string] | undefined, raw = '') => (x ? x[ar ? 1 : 0] : raw)
  const ps = m.mp.filter(p => (!o.cc || p.country === o.cc) && (!o.hunt || p.hunt === o.hunt) && (!o.ids || o.ids.includes(p.id)))
  const H = (en: string, a: string) => (ar ? a : en)
  const reg: Sheet = {
    name: H('Register', 'السجل'), rtl: ar,
    head: [H('Lead', 'الفرصة'), H('Project', 'المشروع'), H('Country', 'الدولة'), H('Region', 'المنطقة'), H('Location', 'الموقع'), H('Latitude', 'خط العرض'), H('Longitude', 'خط الطول'), H('Location precision', 'دقة الموقع'),
      H('Stream', 'القطاع'), H('Greenfield / brownfield', 'جديد / قائم'), H('Types', 'الأنواع'), H('Project or asset', 'مشروع أو أصل'), H('Nature of the work', 'طبيعة العمل'),
      H('End user', 'المستخدم النهائي'), H('Owner', 'المالك'), H('EPC', 'المقاول الرئيسي'), H('Subcontractors', 'المقاولون من الباطن'), H('OEM / packager', 'المصنّع / المجمّع'),
      H('Value', 'القيمة'), H('Amount', 'المبلغ'), H('Currency', 'العملة'), H('Value basis', 'أساس القيمة'), H('Status', 'الحالة'), H('Latest verified development', 'آخر تطور موثق'), H('Latest date', 'تاريخه'), H('Schedule', 'الجدول الزمني'), H('Procurement route', 'مسار الشراء'),
      H('Hazardous-area packages', 'حزم المناطق الخطرة'), H('Eaton product families that may fit', 'عائلات منتجات Eaton المحتملة'), H('Competitor specified', 'المنافس في المواصفة'), H('Contact first (organisation, role)', 'جهة الاتصال الأولى'),
      H('APEX sales action', 'الإجراء البيعي (APEX)'), H('Timing', 'التوقيت'), H('Influence on the specification', 'إمكانية التأثير على المواصفة'), H('Confidence', 'الثقة'),
      H('Verified facts', 'حقائق موثقة'), H('Corroborated only', 'مؤكدة فقط'), H('Inference', 'استنتاج'), H('Primary source', 'المصدر الأولي'), H('Secondary source', 'المصدر الثانوي'), H('Signal', 'الإشارة'), H('Verification', 'التحقق'),
      H('Sources (tier, link)', 'المصادر (المستوى، الرابط)'), H('LinkedIn signals', 'إشارات LinkedIn'), H('Drydock / vessel', 'الحوض / السفينة'), H('Fields set by you', 'حقول من أدلتك'), H('Facility (layer 3)', 'المنشأة (الطبقة 3)'),
      H('On the map / archived', 'على الخريطة / مؤرشف'), H('Archive reason', 'سبب الأرشفة'), H('Last verified', 'آخر تحقق'), H('First recorded', 'أول تسجيل'), H('Register id', 'المعرّف'), ...(o.internal ? [H('Your internal notes (confidential)', 'ملاحظاتك الداخلية (سرية)')] : [])],
    rows: ps.sort((a, b) => a.country.localeCompare(b.country) || a.stream.localeCompare(b.stream) || Number(b.lead === 'hot') - Number(a.lead === 'hot')).map(p => [
      p.lead === 'hot' ? H('Hot', 'ساخنة') : H('Normal', 'عادية'), p.name, cname(p.country, ar), p.region, p.loc, p.lat, p.lon, p.prec,
      L(STREAM_N[p.stream]), p.field === 'green' ? H('Greenfield', 'جديد') : H('Brownfield', 'قائم'), p.types.map(t => L(TYPE_N[t], t)).join(', '), p.kind, p.work,
      p.endUser, p.owner, p.epc, j(p.subs, ', '), p.oem,
      p.value.text, p.value.amt, p.value.cur, p.value.basis, L(STATUS_N[p.status], p.status), p.latest, p.latestDate, p.schedule, p.route,
      j(p.haz, ', '), j(p.products, ', '), p.competitor, j(p.contacts),
      p.action, L(TIMING_N[p.timing]), p.influence, p.conf,
      j(p.basis.fact), j(p.basis.corrob), j(p.basis.spec), p.audit.primary, p.audit.secondary, p.audit.signal, p.audit.verif,
      p.sources.map(s => `T${s.tier} ${s.kind}: ${s.title ? s.title + ' — ' : ''}${s.url}${s.date ? ' (' + s.date + ')' : ''}`).join('\n'), p.li.map(l => `${l.date} ${l.page}: ${l.signal} → ${l.meaning}${l.corroborated ? ' (corroborated)' : ''}`).join('\n'),
      p.drydock ? `${p.drydock.vessel} · ${p.drydock.yard} · ${p.drydock.campaign}` : '', p.user.join(', '), (x => (x ? `${x.f.name}${x.by === 'name' ? H(' (matched by name)', ' (مطابقة بالاسم)') : ''}` : ''))(facFor(p)),
      p.archived ? H('Archived', 'مؤرشف') : H('On the map', 'على الخريطة'), p.archivedWhy, d(p.verifiedAt), d(p.at), p.id, ...(o.internal ? [j(p.internal)] : []),
    ]),
  }
  const changes: Sheet = {
    name: H('Changes and feedback', 'التغييرات والملاحظات'), rtl: ar,
    head: [H('When', 'متى'), H('By', 'بواسطة'), H('Project', 'المشروع'), H('Country', 'الدولة'), H('What changed', 'ما الذي تغيّر'), H('Register id', 'المعرّف')],
    rows: ps.flatMap(p => p.history.map(h => ({ p, h }))).sort((a, b) => b.h.at - a.h.at).map(({ p, h }) => [d(h.at), h.by === 'radar' ? 'RADAR' : h.by === 'manager' ? H('Section Manager (HAZEL)', 'مدير القسم (HAZEL)') : H('You', 'أنت'), p.name, cname(p.country, ar), h.what, p.id]),
  }
  const hs = m.mh.filter(h => (!o.cc || h.country === o.cc) && (!o.hunt || h.id === o.hunt) && h.status !== 'queued').sort((a, b) => (b.doneAt ?? b.at) - (a.doneAt ?? a.at))
  const hunts: Sheet = {
    name: H('Hunts', 'عمليات البحث'), rtl: ar,
    head: [H('Country', 'الدولة'), H('Finished', 'انتهى'), H('Status', 'الحالة'), H('Stages', 'المراحل'), H('Found', 'وُجدت'), H('New', 'جديدة'), H('Updated', 'محدّثة'), H('Archived', 'مؤرشفة'), H('Set from Hot to Normal', 'خُفّضت إلى عادية'), H('Evaluation (yes of 17)', 'التقييم (من 17)'), H('Report', 'التقرير'), H('Rejected by the Manager', 'رفضها المدير'), H('What was swept', 'ما فُحص'), H('Sources checked', 'المصادر المفحوصة')],
    rows: hs.map(h => [cname(h.country, ar), d(h.doneAt), h.status, stagesOf(h).map(k => `${stageLabel(k, ar)}: ${h.steps?.[k]?.s ?? '—'}`).join('\n'), h.found, h.added, h.updated, h.archived, h.downgraded, h.eval.filter(e => e.ok === 'yes').length, h.report, j(h.rejected), Object.entries(h.sweep).map(([k, v]) => `${k}: ${v}`).join('\n'), h.checked.map(c => `T${c.tier} ${c.url}${c.useful ? ' ✓' : ''}`).join('\n')]),
  }
  const ev: Sheet = {
    name: H('17-point evaluation', 'تقييم 17 نقطة'), rtl: ar,
    head: [H('Country', 'الدولة'), H('Finished', 'انتهى'), '#', H('Test', 'السؤال'), H('Result', 'النتيجة'), H('Note', 'ملاحظة')],
    rows: hs.flatMap(h => h.eval.map(e => [cname(h.country, ar), d(h.doneAt), e.k, EVAL_Q[e.k - 1]?.[ar ? 1 : 0], e.ok, e.note])),
  }
  const li: Sheet = {
    name: 'LinkedIn', rtl: ar,
    head: [H('Country', 'الدولة'), H('Date', 'التاريخ'), H('Page', 'الصفحة'), H('Signal', 'الإشارة'), H('Project', 'المشروع'), H('Company', 'الشركة'), H('Corroborated', 'مؤكدة'), H('Commercial meaning', 'المعنى التجاري')],
    rows: hs.flatMap(h => h.li.map(l => [cname(h.country, ar), l.date, l.page, l.signal, l.project, l.company, l.corroborated ? H('yes', 'نعم') : H('no', 'لا'), l.meaning])),
  }
  const lessons: Sheet = {
    name: H('HAZEL lessons', 'دروس HAZEL'), rtl: ar,
    head: [H('When', 'متى'), H('Country', 'الدولة'), H('Kind', 'النوع'), H('Lesson', 'الدرس'), H('Source', 'المصدر')],
    rows: m.ml.filter(l => (!o.cc || l.country === o.cc) && (!o.hunt || l.hunt === o.hunt)).sort((a, b) => b.at - a.at).map(l => [d(l.at), l.country && l.country !== '*' ? cname(l.country, ar) : '', l.kind, l.text, l.src]),
  }
  const briefs: Sheet = {
    name: H('Country briefs', 'ملخصات الدول'), rtl: ar,
    head: [H('Country', 'الدولة'), H('Updated', 'التحديث'), H('Geopolitics', 'الجغرافيا السياسية'), H('Economy', 'الاقتصاد'), H('How the streams connect', 'كيف تترابط القطاعات'), H('Risk', 'المخاطر'), H('Why', 'السبب'), H('News', 'الأخبار')],
    rows: m.mb.filter(b => !o.cc || b.id === o.cc).map(b => [cname(b.id, ar), d(b.at), b.geo, b.econ, b.sectors, b.risk, b.riskWhy, b.news.map(n => `${n.date} ${n.t} — ${n.effect} ${n.url}`).join('\n')]),
  }
  const src = (xs: { tier: number; url: string; title: string }[]) => xs.map(s => `T${s.tier} ${s.title ? s.title + ' — ' : ''}${s.url}`).join('\n')
  const ats = m.ma.filter(a => !o.cc || a.country === o.cc).sort((a, b) => a.id.localeCompare(b.id))
  const atlas: Sheet = {
    name: H('Atlas - countries, streams', 'الأطلس - الدول والقطاعات'), rtl: ar,
    head: [H('Country', 'الدولة'), H('Layer', 'الطبقة'), H('Overview', 'نظرة عامة'), H('History', 'التاريخ'), H('Today', 'اليوم'), H('Biggest contributors', 'أكبر المساهمين'), H('Government plan', 'خطة الحكومة'), H('Horizon', 'الأفق'), H('Targets', 'الأهداف'), H('Partners', 'الشركاء'), H('Facilities', 'المنشآت'), H('Sources', 'المصادر'), H('Verified', 'تحقق')],
    rows: ats.map(a => [cname(a.country, ar), a.stream === 'all' ? H('1 · Country', '1 · الدولة') : `2 · ${L(STREAM_N[a.stream])}`, a.overview, a.history, a.today, a.contributors.map(c => `${c.n}: ${c.role} (${c.share})`).join('\n'), a.plan.text, a.plan.horizon, j(a.plan.targets), a.plan.partners.map(x => `${x.n}: ${x.role}`).join('\n'), a.facilities.length, src(a.sources), d(a.verifiedAt)]),
  }
  const facs: Sheet = {
    name: H('Atlas - facilities', 'الأطلس - المنشآت'), rtl: ar,
    head: [H('Country', 'الدولة'), H('Stream', 'القطاع'), H('Facility', 'المنشأة'), H('Kind', 'النوع'), H('Location', 'الموقع'), H('Latitude', 'خط العرض'), H('Longitude', 'خط الطول'), H('Location precision', 'دقة الموقع'), H('Operator', 'المشغّل'), H('Owners', 'الملّاك'), H('Start', 'البدء'), H('Capacity', 'الطاقة'), H('Status', 'الحالة'), H('Field, block or concession', 'الحقل أو الامتياز'), H('Overview', 'نظرة عامة'), H('In depth', 'بعمق'), H('Projects (layer 4)', 'المشاريع (الطبقة 4)'), H('Sources', 'المصادر'), H('Facility id', 'المعرّف')],
    rows: ats.flatMap(a => a.facilities.map(f => [cname(a.country, ar), L(STREAM_N[f.stream]), f.name, f.kind, f.loc, f.lat, f.lon, f.prec, f.operator, f.owners, f.start, f.capacity, f.status, f.field, f.overview, f.detail, m.mp.filter(p => !p.archived && facFor(p)?.f.id === f.id).map(p => p.name).join('\n'), src(f.sources), f.id])),
  }
  const chs: Sheet = {
    name: H('Project chapters', 'فصول المشاريع'), rtl: ar,
    head: [H('Project', 'المشروع'), H('Country', 'الدولة'), H('Stream', 'القطاع'), H('How it improves performance', 'كيف يحسّن الأداء'), H('History of the stream there', 'تاريخ القطاع هناك'), H('What exists there', 'ما هو قائم'), H('Biggest contributor', 'أكبر مساهم'), H('Government plan', 'خطة الحكومة'), H('Partners', 'الشركاء'), H('Contribution to the plan', 'المساهمة في الخطة'), H('Confidence', 'الثقة'), H('Sources', 'المصادر'), H('Written', 'كُتب')],
    rows: m.mc.filter(c => (!o.cc || c.country === o.cc) && ps.some(p => p.id === c.id)).map(c => [ps.find(p => p.id === c.id)?.name, cname(c.country, ar), L(STREAM_N[c.stream]), c.improve, c.history, c.exists, c.contributors, c.plan, c.partners, c.contribution, c.conf, src(c.sources), d(c.at)]),
  }
  if (o.ids) return buildXlsx([reg, changes])
  return buildXlsx([reg, changes, hunts, ev, li, lessons, briefs, ...(o.hunt ? [] : [atlas, facs]), chs])
}

export async function saveMarketXlsx(ar: boolean, o: { cc?: string; hunt?: string; internal?: boolean; ids?: string[] } = {}): Promise<SaveResult> {
  const b = await marketWorkbook(ar, o)
  const name = `Market-Intelligence${o.ids ? '-selected' : o.cc ? '-' + o.cc : ''}-${new Date().toISOString().slice(0, 10)}.xlsx`
  return saveFile(b, name)
}
