// "Models and replacements" on a product page: the generations of the product (old → current) with their catalogue
// order numbers, the retrofit modules and the replacement rule, what must match when replacing, and what the RFQ
// cases taught (status and availability as reported, dated; the paths quoted). Catalogue rows come from the private
// lifecycle register; case rows from the application engineer's memory. Nothing here is a commitment or a price.
import { useEffect, useState } from 'react'
import { loadRegister, type LFam } from '../lib/mro'
import { useMemory, type MCase } from '../lib/memory'

const ST: Record<MCase['status'], [string, string]> = { current: ['current', 'متاح حاليًا'], obsolete: ['discontinued', 'متوقف'], superseded: ['superseded', 'مستبدل بموديل أحدث'], 'third-party': ['not a supplier item', 'ليس من منتجات المورد'], unknown: ['to confirm', 'يُؤكد'] }
const PK: Record<string, [string, string]> = { like: ['Like-for-like', 'المثيل'], retrofit: ['Retrofit (keep the housing)', 'تحديث مع إبقاء الغلاف'], new: ['New current product', 'منتج حالي جديد'], other: ['Other', 'أخرى'] }

export default function ModelsRepl({ k, ar }: { k: string; ar: boolean }) {
  const [f, setF] = useState<LFam | null | undefined>(undefined)
  const mem = useMemory()
  useEffect(() => { loadRegister().then(r => setF(r[k] ?? null)) }, [k])
  const cases = mem.mr.filter(c => (c.target === 'p:' + k || (c.also ?? []).includes('p:' + k)) && c.state !== 'draft')
  if (!f && !cases.length) return null
  const T = (en: string, a: string) => (ar ? a : en)
  return <section className="card mrp" id="models-repl">
    <h3>{T('Models and replacements', 'الموديلات والبدائل')}</h3>
    {f && <p>{f.intro[ar ? 1 : 0]}</p>}
    {f && <ol className="mrp-gens">{f.gens.map((g, i) => <li key={g.id}>
      <details>
        <summary><b>{i + 1}. {g.n[ar ? 1 : 0]}</b> <small>· {g.lamp}</small></summary>
        <table className="mrp-t"><tbody>{g.data.map(([a, b]) => <tr key={a}><th>{a}</th><td dir="ltr">{b}</td></tr>)}</tbody></table>
        <table className="mrp-t"><thead><tr><th>{T('Order no.', 'رقم الطلب')}</th><th>{T('Type', 'النوع')}</th><th>{T('Wiring / entries', 'التوصيل / المداخل')}</th></tr></thead>
          <tbody>{g.rows.map(r => <tr key={r.pn}><td dir="ltr"><code>{r.pr}</code></td><td dir="ltr">{r.t}</td><td dir="ltr">{[r.v, r.e].filter(Boolean).join(' · ')}</td></tr>)}</tbody></table>
        <small className="mrp-src">{T('Source', 'المصدر')}: {g.rsrc}</small>
      </details></li>)}</ol>}
    {f && <>
      {f.kits && <>
      <h4>{f.kits.h[ar ? 1 : 0]}</h4>
      <p className="mrp-rule">{f.kits.rule[ar ? 1 : 0]}</p>
      <table className="mrp-t"><thead><tr><th>{T('Module', 'الوحدة')}</th><th>4000 K</th><th>5700 K</th><th>{T('For', 'لـ')}</th></tr></thead>
        <tbody>{f.kits.rows.map(r => <tr key={r.k57}><td dir="ltr">{r.t}</td><td dir="ltr"><code>{r.k4}</code></td><td dir="ltr"><code>{r.k57}</code></td><td dir="ltr">{r.for}</td></tr>)}</tbody></table>
      <small className="mrp-src">{T('Source', 'المصدر')}: {f.kits.src}</small></>}
      <h4>{T('What must match when replacing', 'ما يجب أن يتطابق عند الاستبدال')}</h4>
      <ul className="mrp-match">{f.match.map(([a, b]) => <li key={a}><b>{a}:</b> <span dir="ltr">{b}</span></li>)}</ul>
      {f.acc && <details><summary>{f.acc.h[ar ? 1 : 0]}</summary>
        <table className="mrp-t"><tbody>{f.acc.rows.map(r => <tr key={r.pn}><td dir="ltr"><code>{r.pr}</code></td><td dir="ltr">{r.t}</td></tr>)}</tbody></table>
        <small className="mrp-src">{T('Source', 'المصدر')}: {f.acc.src}</small></details>}
    </>}
    <h4>{T('Learned from RFQs', 'ما تعلمناه من الطلبات')} <small>({cases.length})</small></h4>
    {!cases.length && <p className="note">{T('No RFQ case for this product yet. Cases the application engineer keeps for it appear here.', 'لا توجد حالة طلب لهذا المنتج بعد. تظهر هنا الحالات التي يحفظها مهندس التطبيقات.')}</p>}
    {cases.map(c => <article key={c.id} className="mrp-case" dir={c.lang === "ar" ? "rtl" : "ltr"}>
      <p><b>{c.title}</b> <small>· {new Date(c.at).toISOString().slice(0, 10)} · {c.state === 'sent' ? T('passed to the section manager', 'أُرسلت إلى مدير القسم') : T('in the engineer\'s memory', 'في ذاكرة المهندس')}</small></p>
      <p><b>{T('Asked', 'المطلوب')}:</b> {c.asked}</p>
      <p><b>{T('Installed', 'المركّب')}:</b> {c.installed}</p>
      <p><b>{T('Status', 'الحالة')}:</b> <span className={'mrp-st mrp-' + c.status}>{ST[c.status][ar ? 1 : 0]}</span> {c.statusEvid && <small>— {c.statusEvid}</small>}</p>
      {c.avail.length > 0 && <ul className="mrp-av">{c.avail.map((a, i) => <li key={i}><span dir="ltr">{a.item}</span>: <b>{a.st}</b>{a.lead ? <> · <span dir="ltr">{a.lead}</span></> : null} <small>({a.date} · {a.src})</small></li>)}</ul>}
      {c.avail.length > 0 && <small className="mrp-src">{T('Availability and lead times are as reported on that date, never a commitment: re-confirm before quoting.', 'التوفر ومدة التوريد كما وردت في ذلك التاريخ وليست التزامًا: أعد التأكيد قبل التسعير.')}</small>}
      {(c.xref?.length ?? 0) > 0 && <ul className="mrp-av">{c.xref!.map((x, i) => <li key={i} dir="ltr">{x.brand} <code dir="ltr">{x.from}</code> → <code dir="ltr">{x.to}</code> <small>({x.how === 'tool' ? T('manufacturer cross-reference tool', 'أداة المرجع المتقاطع للمصنّع') : x.how === 'specs' ? T('specification match', 'مطابقة المواصفات') : T('catalogue', 'الكتالوج')}{x.date ? ', ' + x.date : ''})</small></li>)}</ul>}
      <ul className="mrp-paths">{c.paths.map((p, i) => <li key={i}><b>{PK[p.k][ar ? 1 : 0]}:</b> {p.pn && <code dir="ltr" className={'pn-' + p.st}>{p.pn}</code>} {p.what}{p.gaps.length > 0 && <small> — {T('confirm', 'يُؤكد')}: {p.gaps.join('; ')}</small>}</li>)}</ul>
      {c.lessons.length > 0 && <details><summary>{T('Lessons', 'الدروس')} ({c.lessons.length})</summary><ul>{c.lessons.map((l, i) => <li key={i}>{l}</li>)}</ul></details>}
    </article>)}
  </section>
}
