// The ordering code as the way into the product's engineering: tap a segment to see its options and the
// engineering behind it; type a part number to decode it; pick options to build one (from the application
// to the part number). Every option and value comes from the catalogue key; nothing is completed by guess.
import { useMemo, useState } from 'react'
import { build, decode, exampleVals, optCode, stockOf, type OKey } from '../lib/okeys'
import { charOf, CHARS, type EType } from '../content/eng'
import AddBS from './AddBS'

export default function OrderCode({ k, type, lang, onChar, onAsk }: { k: OKey; type: EType | null; lang: 'en' | 'ar'; onChar?: (id: string) => void; onAsk?: (q: string) => void }) {
  const ar = lang === 'ar', T = (x: [string, string]) => (ar ? x[1] : x[0])
  const [vals, setVals] = useState<string[]>(() => exampleVals(k))
  const [sel, setSel] = useState(() => Math.max(0, k.segs.findIndex(s => s.o.length > 0)))
  const [typed, setTyped] = useState('')
  const [copied, setCopied] = useState(false)
  const pn = build(k, vals)
  const dec = useMemo(() => (typed.trim() ? decode(k, typed) : null), [k, typed])
  const stock = stockOf(k, pn)
  const seg = k.segs[sel]
  const ch = seg ? charOf(seg, type) : null
  const before = (i: number) => vals.slice(0, i).join('')
  const pick = (i: number, code: string) => { setTyped(''); setVals(v => v.map((x, j) => (j === i ? optCode(code, k.segs[i], before(i)) : x))) }
  const loadDecoded = () => { if (!dec) return; setVals(dec.parts.map((p, i) => p.val || k.segs[i].c)); setTyped('') }
  const chips = (k.segs).map((s, i) => {
    const d = dec?.parts[i]
    const v = d ? d.val || (s.opt ? (ar ? 'بدون' : 'none') : '?') : vals[i] || (s.opt ? (ar ? 'بدون' : 'none') : '')
    const bad = d && (d.ok === 'miss')
    return <span key={i} className="oc-segw">{i > 0 && s.sep ? <span className="oc-sep">{s.sep}</span> : i > 0 && !k.segs.some(x => x.sep !== undefined) ? <span className="oc-sep"> </span> : null}
      <button className={'oc-seg' + (i === sel ? ' on' : '') + (s.o.length ? ' var' : ' fix') + (bad ? ' bad' : '')} onClick={() => setSel(i)} aria-pressed={i === sel} title={s.t}>{v}</button></span>
  })
  return <div className="oc">
    <div className="oc-strip" dir="ltr">{chips}</div>
    {dec && <p className={'oc-dec ' + (dec.parts.some(p => p.ok === 'miss') || dec.rest ? 'bad' : 'ok')}>
      {dec.parts.some(p => p.ok === 'miss') || dec.rest
        ? (ar ? `لم يُتعرّف على كل المقاطع${dec.rest ? ` (يبقى «${dec.rest}»)` : ''}: المعلّم بالأحمر ليس في مفتاح الكتالوج، فتحقق منه.` : `Not every segment was recognised${dec.rest ? ` ("${dec.rest}" left over)` : ''}: the red one is not in the catalogue key, so check it.`)
        : (ar ? 'فُكّ الرقم بالكامل من مفتاح الكتالوج.' : 'Decoded fully from the catalogue key.')}
      {dec.stock && <> {ar ? 'رقم المخزون' : 'Stock no.'} <code>{dec.stock}</code>.</>}
      {!dec.parts.some(p => p.ok === 'miss') && <> <button className="agd-small" onClick={loadDecoded}>{ar ? 'جرّب الخيارات على هذا الرقم' : 'Try the options on this number'}</button></>}</p>}
    <label className="oc-in"><span>{ar ? 'فك رقم قطعة' : 'Decode a part number'}</span>
      <input dir="ltr" value={typed} onChange={e => setTyped(e.target.value)} placeholder={k.ex.split('(')[0].trim()} aria-label={ar ? 'رقم القطعة' : 'Part number'} />
    </label>
    {!!k.stock?.length && <div className="oc-stock">{k.stock.slice(0, 10).map(([p, c]) => <button key={p} className="chip" onClick={() => setTyped(p)} title={c}>{p}</button>)}</div>}

    {seg && <div className="oc-card">
      <p className="oc-what" dir="auto"><b dir="ltr">{dec ? dec.parts[sel]?.val || '?' : vals[sel]}</b> — {seg.t}{seg.cf ? <span className="px-cf"> {ar ? 'للتأكيد' : 'confirm'}</span> : null}</p>
      {seg.o.length > 0 && <div className="oc-opts" role="list">{seg.o.map(o => {
        const v = optCode(o[0], seg, before(sel)), on = (dec ? dec.parts[sel]?.val : vals[sel]) === v.toUpperCase() || (dec ? false : vals[sel] === v)
        return <button key={o[0]} role="listitem" className={'oc-opt' + (on ? ' on' : '')} onClick={() => pick(sel, o[0])}><code dir="ltr">{o[0]}</code><span dir="auto">{o[1]}</span>{o[2] && <small dir="auto">{o[2]}</small>}</button>
      })}</div>}
      {ch ? <div className="oc-eng">
        <p><b>{T(ch.n)}.</b> {T(ch.chall)}</p>
        <p className="note">{ar ? 'من التطبيق: ' : 'From the application: '}{T(ch.ask)}</p>
        <div className="row">{onChar && <button className="primary" onClick={() => onChar(ch.id)}>{ar ? 'الهندسة وراء هذا المقطع ←' : 'The engineering behind this segment →'}</button>}
          {onAsk && <button onClick={() => onAsk(ar ? `في رقم القطعة ${pn}: لماذا المقطع «${vals[sel]}» (${seg.t})؟ ما التحدي في التطبيق، وما المبدأ الهندسي، ومتى أختار كل خيار؟` : `In part number ${pn}: why the segment "${vals[sel]}" (${seg.t})? What application challenge does it answer, what is the engineering principle, and when do I choose each option?`)}>{ar ? 'اسأل عنه' : 'Ask about it'}</button>}</div>
      </div> : !seg.o.length && <p className="note">{ar ? 'مقطع ثابت يعرّف المنتج.' : 'A fixed segment that names the product.'}</p>}
    </div>}

    <div className="oc-out">
      <span>{ar ? 'الرقم الناتج' : 'Part number'}</span><code dir="ltr">{pn}</code>{stock && <small>{ar ? 'رقم المخزون' : 'stock no.'} <code>{stock}</code></small>}
      <AddBS className="agd-small" item={() => ({ kind: 'pn', title: (ar ? 'فك رقم القطعة ' : 'Part number decoded: ') + pn, pn, text: k.segs.map((s, i) => `${(dec ? dec.parts[i]?.val : vals[i]) || '?'}: ${s.t}${s.cf ? (ar ? ' (للتأكيد)' : ' (confirm)') : ''}`).join('\n'), status: k.segs.some(s => s.cf) || (dec && (dec.rest || dec.parts.some(p => p.ok === 'miss'))) ? 'assumption' : 'verified' })} />
      <button className="agd-small" onClick={async () => { try { await navigator.clipboard.writeText(pn); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* blocked */ } }}>{copied ? '✓' : (ar ? 'انسخ' : 'Copy')}</button>
    </div>
    <p className="note">{ar ? 'يُبنى الرقم من مفتاح الكتالوج مقطعًا بمقطع؛ ليست كل التركيبات متاحة: أكّد التركيبة من صفحة الكتالوج قبل التسعير.' : 'The number is built from the catalogue key segment by segment; not every combination exists: confirm it on the catalogue page before quoting.'} {k.src && <>{ar ? 'المصدر: ' : 'Source: '}{k.src}.</>}</p>
    {k.note && <p className="note" dir="auto">{k.note}</p>}

    {!!k.data?.length && <><h5 className="oc-h">{ar ? 'ما لا يظهر في الرقم: من ورقة البيانات والشهادة' : 'Not in the number: from the datasheet and certificate'}</h5>
      <table className="facts oc-data"><tbody>{k.data.map(([l, v, c], i) => { const C = c && CHARS[c]; return <tr key={i}><th>{l}</th><td><span dir="ltr">{v}</span>{C && onChar && <><br /><button className="linkish" onClick={() => onChar(C.id)}>{T(C.n)} {ar ? '←' : '→'}</button></>}</td></tr> })}</tbody></table></>}
    {!!k.acc?.length && <><h5 className="oc-h">{ar ? 'ملحقات تُطلب منفصلة' : 'Accessories ordered separately'}</h5>
      <table className="facts"><tbody>{k.acc.map(([p, d]) => <tr key={p}><th dir="ltr"><code>{p}</code></th><td>{d}</td></tr>)}</tbody></table></>}
  </div>
}
