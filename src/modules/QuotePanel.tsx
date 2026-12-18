// One RFQ item's draft quotation: the inputs (editable, recalculated at once), the part numbers
// with the reason and catalog source for each line, the engineering checks, and the 3D link.
import { Fragment, useState } from 'react'
import { isSteelTray, openTraySystem } from '../lib/trayLink'
import { FIT_KEYS, WIDTHS, quoteEx, quoteTray, type Line, type Quote, type TraySpec, type Site } from '../content/quoteCatalog'
import type { ItemMap } from '../lib/rfqReview'
import AddBS from './AddBS'

export const QTX = {
  en: {
    cfg: 'Configure and quote this product', cfgNote: 'Set the job conditions: part numbers, checks and the 3D callouts update at once. Click a line to see that part on the model.',
    quote: 'Draft quotation', inputs: 'Inputs (change any value: the quote updates at once)', assumptions: 'Assumed where the RFQ is silent',
    pn: 'Part number', desc: 'Description', qty: 'Qty', why: 'Why this part', src: 'Source', cat: 'Catalog rule', confirm: 'Confirm', checks: 'Engineering checks',
    copy: 'Copy lines for Excel', copied: 'Copied', explain: 'Explain this quote on the 3D model', notes: 'Notes', built: 'See it built: full 3D tray route',
    f: { system: 'Tray system', steel: 'Steel ladder (B-Line)', frp: 'Fibreglass ladder (B-Line)', finish: 'Steel finish', G: 'HDGAF (outdoor)', P: 'Pre-galvanized (indoor)', resin: 'Resin', F: 'Polyester', FV: 'Vinyl ester',
      widthIn: 'Width (in)', rung: 'Rung spacing (in)', runM: 'Run length (m)', spanM: 'Support span (m)', loadKgM: 'Cable load (kg/m)', concKg: 'Concentrated load (kg)', levels: 'Tiers per support',
      tMax: 'Max metal temp (°C)', tMin: 'Min metal temp (°C)', ambientC: 'Tray temperature for GRP (°C)', cover: 'Cover', none: 'None', solid: 'Solid', ventilated: 'Ventilated', supports: 'Include trapeze supports',
      fittings: 'Fittings (number of each)', hb90: '90° horizontal bends', hb45: '45° horizontal bends', vo90: '90° vertical outside bends', vi90: '90° vertical inside bends', vo45: '45° vertical outside bends', vi45: '45° vertical inside bends', ht: 'Tees', hx: 'Crosses', sr: 'Straight reducers', redToIn: 'Reduce to (in)', radiusIn: 'Fitting radius (in)', cableOdMm: 'Largest cable OD (mm)',
      zone: 'Zone', gas: 'Gas group', tclass: 'T-class', taMax: 'Max ambient (°C)', ip: 'IP', offshore: 'Offshore / coastal', units: 'Quantity' },
    none: 'No catalog engine covers this item yet: see the review below.',
  },
  ar: {
    cfg: 'اضبط هذا المنتج وسعّره', cfgNote: 'حدّد ظروف العمل: تتحدث أرقام القطع والفحوص والتسميات ثلاثية الأبعاد فوراً. انقر أي بند لترى القطعة على النموذج.',
    quote: 'مسودة عرض السعر', inputs: 'المدخلات (غيّر أي قيمة فيتحدث العرض فوراً)', assumptions: 'افتراضات حيث لم يذكر الطلب شيئاً',
    pn: 'رقم القطعة', desc: 'الوصف', qty: 'الكمية', why: 'لماذا هذه القطعة', src: 'المصدر', cat: 'قاعدة الكتالوج', confirm: 'يحتاج تأكيداً', checks: 'الفحوص الهندسية',
    copy: 'انسخ البنود إلى Excel', copied: 'تم النسخ', explain: 'اشرح هذا العرض على النموذج ثلاثي الأبعاد', notes: 'ملاحظات', built: 'شاهده مبنياً: مسار الحامل الكامل ثلاثي الأبعاد',
    f: { system: 'نظام الحوامل', steel: 'سلّم فولاذي (B-Line)', frp: 'سلّم ألياف زجاجية (B-Line)', finish: 'تشطيب الفولاذ', G: 'جلفنة بالغمس بعد التصنيع (خارجي)', P: 'مجلفن مسبقاً (داخلي)', resin: 'الراتنج', F: 'بوليستر', FV: 'فينيل إستر',
      widthIn: 'العرض (بوصة)', rung: 'تباعد الدرجات (بوصة)', runM: 'طول المسار (م)', spanM: 'المسافة بين الدعامات (م)', loadKgM: 'وزن الكابلات (كغ/م)', concKg: 'حمل مركّز (كغ)', levels: 'عدد الطبقات لكل دعامة',
      tMax: 'أعلى حرارة للمعدن (°م)', tMin: 'أدنى حرارة للمعدن (°م)', ambientC: 'حرارة المجرى لألياف GRP ‏(°م)', cover: 'الغطاء', none: 'بلا', solid: 'مصمت', ventilated: 'مهوّى', supports: 'أضف دعامات الأرجوحة',
      fittings: 'الملحقات (عدد كل نوع)', hb90: 'أكواع أفقية 90°', hb45: 'أكواع أفقية 45°', vo90: 'أكواع رأسية خارجية 90°', vi90: 'أكواع رأسية داخلية 90°', vo45: 'أكواع رأسية خارجية 45°', vi45: 'أكواع رأسية داخلية 45°', ht: 'تفرعات T', hx: 'تقاطعات', sr: 'مصغّرات مستقيمة', redToIn: 'التصغير إلى (بوصة)', radiusIn: 'نصف قطر الملحق (بوصة)', cableOdMm: 'قطر أكبر كابل (مم)',
      zone: 'المنطقة', gas: 'مجموعة الغاز', tclass: 'فئة الحرارة', taMax: 'أعلى حرارة محيطة (°م)', ip: 'IP', offshore: 'بحري / ساحلي', units: 'الكمية' },
    none: 'لا يوجد محرك كتالوج لهذا البند بعد: راجع التقييم أدناه.',
  },
}

export function quoteFor(m: ItemMap): Quote | null {
  if (m.engine === 'tray') return quoteTray(m.tray)
  if (m.engine === 'none') return null
  return quoteEx(m.engine, m.site, m.qty)
}

export const tsv = (rows: { item: string; q: Quote }[]) =>
  ['Item\tPart number\tDescription\tQty\tUnit\tStatus\tWhy\tSource', ...rows.flatMap(({ item, q }) => q.lines.map(l => [item, l.pn, l.desc, l.qty, l.unit, l.status === 'cat' ? 'catalog rule' : 'confirm', l.why, l.src].map(x => String(x).replace(/\s+/g, ' ')).join('\t')))].join('\n')

type Props = { m: ItemMap; lang: 'en' | 'ar'; onChange: (m: ItemMap) => void; onExplain?: (q: Quote) => void; label: string; onLine?: (l: Line, q: Quote) => void; openInputs?: boolean }

export default function QuotePanel({ m, lang, onChange, onExplain, label, onLine, openInputs }: Props) {
  const t = QTX[lang], f = t.f
  const [copied, setCopied] = useState(false)
  const q = quoteFor(m)
  const setT = (k: keyof TraySpec, v: unknown) => onChange({ ...m, tray: { ...m.tray, [k]: v } })
  const setS = (k: keyof Site, v: unknown) => onChange({ ...m, site: { ...m.site, [k]: v === '' ? undefined : v } })
  const n = (k: keyof TraySpec, step = 1) => (
    <label key={k}>{f[k as keyof typeof f]}<input type="number" step={step} value={m.tray[k] as number} onChange={e => setT(k, +e.target.value)} /></label>)

  return (
    <div className="quote">
      <h4>{t.quote}{q ? ': ' + q.title : ''}</h4>
      {m.assumptions.length > 0 && <div className="assume"><b>{t.assumptions}:</b><ul>{m.assumptions.map((a, i) => <li key={i}>{a}</li>)}</ul></div>}
      <details className="qin" open={openInputs}><summary>{t.inputs}</summary>
        {m.engine === 'tray' ? <div className="qform">
          <label>{f.system}<select value={m.tray.system} onChange={e => setT('system', e.target.value)}><option value="steel">{f.steel}</option><option value="frp">{f.frp}</option></select></label>
          {m.tray.system === 'steel'
            ? <label>{f.finish}<select value={m.tray.finish} onChange={e => setT('finish', e.target.value)}><option value="G">{f.G}</option><option value="P">{f.P}</option></select></label>
            : <label>{f.resin}<select value={m.tray.resin} onChange={e => setT('resin', e.target.value)}><option value="F">{f.F}</option><option value="FV">{f.FV}</option></select></label>}
          <label>{f.widthIn}<select value={m.tray.widthIn} onChange={e => setT('widthIn', +e.target.value)}>{WIDTHS.map(w => <option key={w} value={w}>{w} in ({Math.round(w * 25.4)} mm)</option>)}</select></label>
          <label>{f.rung}<select value={m.tray.rung} onChange={e => setT('rung', +e.target.value)}>{[6, 9, 12].map(w => <option key={w}>{w}</option>)}</select></label>
          {n('runM')}{n('spanM', 0.1)}{n('loadKgM')}{n('concKg')}{n('levels')}{n('tMax')}{n('tMin')}{m.tray.system === 'frp' && n('ambientC')}
          <label>{f.cover}<select value={m.tray.cover} onChange={e => setT('cover', e.target.value)}><option value="none">{f.none}</option><option value="ventilated">{f.ventilated}</option><option value="solid">{f.solid}</option></select></label>
          <label className="ck"><input type="checkbox" checked={m.tray.supports} onChange={e => setT('supports', e.target.checked)} /> {f.supports}</label>
          <p className="qfit">{f.fittings}</p>
          {FIT_KEYS.map(k => <Fragment key={k}>{n(k)}</Fragment>)}
          <label>{f.radiusIn}<select value={m.tray.radiusIn} onChange={e => setT('radiusIn', +e.target.value)}>{(m.tray.system === 'frp' ? [12, 24, 36] : [12, 24, 36, 48]).map(r => <option key={r} value={r}>{r} in ({Math.round(r * 25.4)} mm)</option>)}</select></label>
          {n('cableOdMm')}
          {m.tray.sr > 0 && <label>{f.redToIn}<select value={m.tray.redToIn} onChange={e => setT('redToIn', +e.target.value)}>{WIDTHS.filter(w => w < m.tray.widthIn).map(w => <option key={w} value={w}>{w} in</option>)}</select></label>}
        </div> : m.engine !== 'none' ? <div className="qform">
          <label>{f.units}<input type="number" min={1} value={m.qty} onChange={e => onChange({ ...m, qty: Math.max(1, +e.target.value) })} /></label>
          <label>{f.zone}<select value={m.site.zone ?? ''} onChange={e => setS('zone', e.target.value === '' ? '' : +e.target.value)}><option value="">—</option>{[0, 1, 2].map(z => <option key={z} value={z}>{z}</option>)}</select></label>
          <label>{f.gas}<select value={m.site.gas ?? ''} onChange={e => setS('gas', e.target.value)}><option value="">—</option>{['IIA', 'IIB', 'IIC'].map(z => <option key={z}>{z}</option>)}</select></label>
          <label>{f.tclass}<select value={m.site.tclass ?? ''} onChange={e => setS('tclass', e.target.value === '' ? '' : +e.target.value)}><option value="">—</option>{[1, 2, 3, 4, 5, 6].map(z => <option key={z} value={z}>T{z}</option>)}</select></label>
          <label>{f.taMax}<input type="number" value={m.site.taMax ?? ''} onChange={e => setS('taMax', e.target.value === '' ? '' : +e.target.value)} /></label>
          <label>{f.ip}<input type="number" value={m.site.ip ?? ''} onChange={e => setS('ip', e.target.value === '' ? '' : +e.target.value)} /></label>
          <label className="ck"><input type="checkbox" checked={!!m.site.offshore} onChange={e => setS('offshore', e.target.checked || undefined)} /> {f.offshore}</label>
        </div> : null}
      </details>
      {!q ? <p className="note">{t.none}</p> : <>
        <div className="qtab"><table>
          <thead><tr><th>{t.pn}</th><th>{t.qty}</th><th>{t.desc}</th><th>{t.why}</th></tr></thead>
          <tbody>{q.lines.map((l, i) => <tr key={i} className={onLine && l.node ? 'pick' : ''} onClick={onLine && l.node ? () => onLine(l, q) : undefined} title={onLine && l.node ? t.cfgNote : undefined}>
            <td><code className="pn">{l.pn}</code><br /><span className={'lst ' + l.status} title={l.src}>{l.status === 'cat' ? t.cat : t.confirm}</span></td>
            <td className="num">{l.qty}&nbsp;{l.unit}</td><td>{l.desc}</td><td>{l.why}<br /><small className="srcl">{l.src}</small></td></tr>)}</tbody>
        </table></div>
        <h5>{t.checks}</h5>
        <ul className="qchk">{q.checks.map((c, i) => <li key={i} className={c.ok === false ? 'no' : c.ok ? 'ok' : 'inf'}><span aria-hidden="true">{c.ok === false ? '✗' : c.ok ? '✓' : 'ℹ'}</span> <b>{c.label}:</b> {c.value} <small>— {c.note}</small></li>)}</ul>
        {q.notes.length > 0 && <><h5>{t.notes}</h5><ul className="qnotes">{q.notes.map((x, i) => <li key={i}>{x}</li>)}</ul></>}
        <div className="row qbtn">
          <AddBS label={lang === 'ar' ? '＋ العرض والفحوص إلى العصف الذهني' : '＋ Quote and checks to Brainstorm'} item={() => ({ kind: 'rfq', conf: true, title: (label ? label + ' · ' : '') + q.title, text: [lang === 'ar' ? 'رقم القطعة | الكمية | الوصف | الحالة' : 'Part number | Qty | Description | Status', ...q.lines.map(l => `${l.pn} | ${l.qty} ${l.unit} | ${l.desc} | ${l.status === 'cat' ? (lang === 'ar' ? 'قاعدة كتالوج' : 'catalogue rule') : (lang === 'ar' ? 'للتأكيد' : 'confirm')}`)].join('\n'), status: q.lines.some(l => l.status !== 'cat') ? 'assumption' : 'verified' })} />
          <AddBS label={lang === 'ar' ? '＋ الحسابات والفحوص' : '＋ Calculations and checks'} item={() => ({ kind: 'calc', title: (lang === 'ar' ? 'الفحوص: ' : 'Checks: ') + q.title, text: q.checks.map(c => `${c.ok === false ? '✗' : c.ok ? '✓' : 'ℹ'} ${c.label}: ${c.value} (${c.note})`).join('\n') })} />
          {onExplain && <button className="primary" onClick={() => onExplain(q)}>{t.explain} →</button>}
          {m.engine === 'tray' && isSteelTray(q) && <button onClick={() => openTraySystem(m.tray, q, lang)}>{t.built} →</button>}
          <button onClick={async () => { try { await navigator.clipboard.writeText(tsv([{ item: label, q }])); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* blocked */ } }}>{copied ? t.copied : t.copy}</button>
        </div>
      </>}
    </div>
  )
}
