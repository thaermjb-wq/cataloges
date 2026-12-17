// ETO in depth as idea cards: per product family, the chain from what exists, to what the datasheet asks,
// to the design rules, the standards and the usual mistakes; then the workflow from enquiry to site.
import { useState } from 'react'
import { useLang } from '../i18n'
import { IdeaFlow, type Idea, type Tx } from './Ideas'

// families: which design families to show (by position); flow: also show the enquiry-to-site workflow
export default function EtoDeep({ families, flow: withFlow = true }: { families?: number[]; flow?: boolean } = {}) {
  const { lang, L } = useLang()
  const ar = lang === 'ar'
  const keys = Object.keys(L.ETO).filter((_, i) => !families || families.includes(i))
  const [k, setK] = useState(0)
  const f = L.ETO[keys[k]]
  const s = (x: string): Tx => [x, x]
  const list = (xs: string[]) => <ul className="rules">{xs.map(x => <li key={x}>{x}</li>)}</ul>
  const fam = s(keys[k])
  const ideas: Idea[] = [
    { id: 'types', t: ar ? ['ما الأنواع الموجودة', 'ما الأنواع الموجودة'] : ['What types exist', 'What types exist'], g: s(f.types.slice(0, 2).map(x => x.split(':')[0]).join(' · ')), extra: list(f.types) },
    { id: 'ds', t: ar ? ['ماذا تطلب صحيفة البيانات', 'ماذا تطلب صحيفة البيانات'] : ['What the datasheet asks for', 'What the datasheet asks for'], g: s(`${f.ds.length} ${ar ? 'حقلًا تقرؤها من الطلب' : 'fields you read from the inquiry'}`), extra: list(f.ds) },
    { id: 'req', t: ar ? ['قواعد التصميم ولماذا', 'قواعد التصميم ولماذا'] : ['The design rules, and why', 'The design rules, and why'], g: s(f.req.slice(0, 3).map(r => r[0]).join(' · ')), warn: true,
      extra: <><table className="kv"><tbody>{f.req.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
        <p className="note">{ar ? 'قواعد سلامة تعليمية: للتأكيد من مهندس مؤهل مقابل المعيار الحالي وشهادة المنتج.' : 'Teaching-level safety rules: to confirm by a competent engineer against the current standard and the product certificate.'}</p></> },
    { id: 'std', t: ar ? ['المعايير التي تحكمها', 'المعايير التي تحكمها'] : ['The standards behind it', 'The standards behind it'], g: s(f.std.slice(0, 3).join(' · ')), extra: <div className="chips" dir="ltr">{f.std.map(x => <span className="chip" key={x}>{x}</span>)}</div> },
    { id: 'pit', t: ar ? ['الأخطاء الشائعة', 'الأخطاء الشائعة'] : ['Common mistakes', 'Common mistakes'], g: s(f.pit[0]), extra: list(f.pit), tag: ar ? ['تجنّب', 'تجنّب'] : ['Avoid', 'Avoid'] },
  ]
  const flow: Idea[] = L.ETO_STEPS.map(([a, b], i) => ({ id: 'st' + i, t: s(a), g: s(b), b: [s(b)] }))
  const checks: Idea[] = [
    { id: 'chk', t: ar ? ['فحوص التصميم قبل الإصدار', 'فحوص التصميم قبل الإصدار'] : ['Design checks before issue', 'Design checks before issue'], g: s(L.CHECKS[0]), extra: list(L.CHECKS), warn: true },
    { id: 'docs', t: ar ? ['الوثائق التي تُسلَّم', 'الوثائق التي تُسلَّم'] : ['The documents you hand over', 'The documents you hand over'], g: s(L.DOCS.slice(0, 3).join(' · ')), extra: list(L.DOCS) },
  ]
  return <div className="deep">
    {keys.length > 1 && <div className="osub" role="tablist">{keys.map((x, i) => <button key={x} role="tab" aria-selected={i === k} className={i === k ? 'on' : ''} onClick={() => setK(i)}>{x}</button>)}</div>}
    <IdeaFlow key={keys[k]} ideas={ideas} chain ctx={fam} first="types" />
    {withFlow && <><h4 className="deep-sub">{ar ? 'من الاستفسار إلى الموقع' : 'From enquiry to site'}</h4>
    <IdeaFlow ideas={flow} chain ctx={ar ? ['سير عمل ETO', 'سير عمل ETO'] : ['the ETO workflow', 'the ETO workflow']} />
    <IdeaFlow ideas={checks} ctx={ar ? ['تصميم ETO', 'تصميم ETO'] : ['ETO design', 'ETO design']} /></>}
  </div>
}
