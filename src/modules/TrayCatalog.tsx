import { useMemo, useState } from 'react'
import { FAMS, KIND_CODE, SYSTEMS, lookup, type RFam } from '../lib/blineLookup'
import { useLang } from '../i18n'

// The component register: every product family read from the Eaton B-Line catalog, with its name and
// catalog numbers as printed, the catalog page, and our own number. The 3D models and the project builder
// take their numbers from here.
const PAGE = 40
export default function TrayCatalog() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const [q, setQ] = useState('')
  const [sys, setSys] = useState('')
  const [kind, setKind] = useState('')
  const [open, setOpen] = useState<string | null>(null)
  const [n, setN] = useState(PAGE)
  const k = q.trim().toLowerCase().replace(/\s+/g, '')
  const hit = useMemo(() => (k.length > 2 ? lookup(q.trim()) : null), [q, k])
  const list = useMemo(() => FAMS.filter((f: RFam) =>
    (!sys || f.s === sys) && (!kind || f.k === kind) &&
    (!k || f.n.toLowerCase().replace(/\s+/g, '').includes(k) || f.x.toLowerCase().includes(k) || f.p.toLowerCase() === k ||
      f.v.some(v => v[0].toLowerCase().replace(/\s+/g, '').includes(k) || v[1].toLowerCase().includes(k)))), [sys, kind, k])
  const total = FAMS.reduce((a, f) => a + f.v.length, 0)
  const kinds = Object.keys(KIND_CODE)
  return (
    <div className="tcat">
      <p className="note">{ar
        ? `السجل: ${FAMS.length} عائلة منتجات و${total.toLocaleString()} رقم كتالوج من كتالوج Eaton B-Line ‏(CA302006EN)، بالاسم ورقم القطعة كما طُبعا، مع صفحة الكتالوج ورقمنا الخاص (XCT-…). كل قطعة في النماذج ثلاثية الأبعاد ومنشئ المشروع تأخذ رقمها من هنا. الأكاديمية غير تابعة لـ Eaton؛ تحقق من كل رقم في الكتالوج الحالي قبل الطلب.`
        : `The register: ${FAMS.length} product families and ${total.toLocaleString()} catalog numbers from the Eaton B-Line catalog (CA302006EN), with the name and part number as printed, the catalog page and our own number (XCT-…). Every part in the 3D models and the project builder takes its number from here. The academy is not affiliated with Eaton; check every number against the current catalog before ordering.`}</p>
      <div className="tcat-bar">
        <input value={q} onChange={e => { setQ(e.target.value); setN(PAGE) }} placeholder={ar ? 'ابحث برقم الكتالوج أو رقمنا أو الاسم أو الصفحة (مثل J-11)…' : 'Search a catalog no., our no., name or page (e.g. J-11)…'} aria-label={ar ? 'بحث' : 'Search'} />
        <select value={sys} onChange={e => { setSys(e.target.value); setN(PAGE) }} aria-label={ar ? 'النظام' : 'System'}><option value="">{ar ? 'كل الأنظمة' : 'All systems'}</option>{Object.entries(SYSTEMS).map(([c, nm]) => <option key={c} value={c}>{nm}</option>)}</select>
        <select value={kind} onChange={e => { setKind(e.target.value); setN(PAGE) }} aria-label={ar ? 'النوع' : 'Kind'}><option value="">{ar ? 'كل الأنواع' : 'All kinds'}</option>{kinds.map(c => <option key={c} value={c}>{ar ? KIND_CODE[c][1] : KIND_CODE[c][0]}</option>)}</select>
      </div>
      {hit && <div className="tcat-hit"><b>{ar ? 'مطابقة' : 'Match'}:</b> <code>{q.trim()}</code> → <code>{hit.ours}</code> · {hit.fam.n} · {ar ? 'صفحة' : 'page'} {hit.fam.p}{hit.v?.[2] && <> · {hit.v[2]}</>}
        <button className="linkish" onClick={() => setOpen(hit.fam.x)}>{ar ? 'افتح العائلة' : 'Open the family'}</button></div>}
      <p className="tcat-n">{list.length} {ar ? 'عائلة' : list.length === 1 ? 'family' : 'families'}</p>
      <ul className="tcat-list">{list.slice(0, n).map(f => <li key={f.x} className={open === f.x ? 'on' : ''}>
        <button className="tcat-row" aria-expanded={open === f.x} onClick={() => setOpen(o => (o === f.x ? null : f.x))}>
          <code>{f.x}</code><b>{f.n}</b><span className="tag">{ar ? KIND_CODE[f.k]?.[1] : KIND_CODE[f.k]?.[0]}</span><small>{SYSTEMS[f.s]} · {f.p} · {f.v.length || (ar ? 'من الصورة' : 'from drawing')}</small>
        </button>
        {open === f.x && <div className="tcat-fam">
          {f.f.length > 0 && <ul className="rules">{f.f.map((x, i) => <li key={i}>{x}</li>)}</ul>}
          {f.v.length > 0 ? <table className="facts"><thead><tr><th>{ar ? 'رقم الكتالوج' : 'Catalog no.'}</th><th>{ar ? 'رقمنا' : 'Our no.'}</th><th>{ar ? 'البيانات' : 'Data'}</th></tr></thead>
            <tbody>{f.v.map(v => <tr key={v[1]}><td><code>{v[0]}</code></td><td><code>{v[1]}</code></td><td>{v[2]}</td></tr>)}</tbody></table>
            : <p className="note">{ar ? `الأرقام في هذه الصفحة في جدول أو رسم لم يُقرأ آليًا؛ راجع الصفحة ${f.p} في الكتالوج.` : `The numbers on this page are in a drawing or table that was not read automatically; see catalog page ${f.p}.`}</p>}
        </div>}
      </li>)}</ul>
      {list.length > n && <button className="ghost" onClick={() => setN(x => x + PAGE * 2)}>{ar ? 'المزيد' : 'Show more'} ({list.length - n})</button>}
    </div>
  )
}
