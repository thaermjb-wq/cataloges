// Catalogue size stepper for enclosures (junction boxes, distribution boards, control stations).
// Up / down only move between the catalogue's own sizes; a requested size picks the smallest catalogue size
// that is not smaller in any direction. The part number, the to-scale drawing and the 3D model all follow
// the chosen row, and the 3D model's outside size is the catalogue size (checked by a test).
import { forwardRef, lazy, Suspense, useMemo, useState } from 'react'
import { buildSized, fitSize, fitTurned, mm, pageOf, sizeText, type SizeFam, type SizeRow, type Sizes, type SizeSel } from '../lib/sizes'
import { V3D_TX } from './PartsView3D'
import { defaultReq, FACES, judge, judgeAll, THREADS, threadFor, type CableLine, type FillReq, type Placed, type SizeVerdict } from '../lib/gboxFill'

const PartsView3D = lazy(() => import('./PartsView3D'))

const TX = {
  en: { fam: 'Enclosure family', size: 'Catalogue size', smaller: 'Smaller', larger: 'Larger', req: 'Size asked for in the inquiry (mm)', w: 'Width', h: 'Height', d: 'Depth', fit: 'Pick the catalogue size', exact: 'Exact catalogue size.',
    over: (o: string) => `Next catalogue size up: ${o} larger than asked. The enclosure is never smaller than the request.`, none: 'No catalogue size in this family is that large: pick another family or split the scope.',
    turned: (id: string) => `Turned 90° on the wall, ${id} would be smaller: check the mounting orientation with the inquiry.`, pn: 'Order number', key: 'Version', cap: 'Capacity', src: 'Source', fix: 'Fixing centres', wo: 'Width over fixing lugs',
    inside: 'Nominal inside', noPn: 'No own order number for this size in the catalogue ("on request"): confirm with the manufacturer.', sizes: 'sizes', show3d: 'Show in 3D', hide3d: 'Hide 3D', none2: 'The private size register is not part of this build.',
    note: 'Outside size from the catalogue drawing. Glands, hubs, operators and lugs stand outside it, as on the drawing.', page: 'p.', any: '— no exact size chosen —' },
  ar: { fam: 'عائلة الغلاف', size: 'مقاس الكتالوج', smaller: 'أصغر', larger: 'أكبر', req: 'المقاس المطلوب في الطلب (مم)', w: 'العرض', h: 'الارتفاع', d: 'العمق', fit: 'اختر مقاس الكتالوج', exact: 'مقاس كتالوج مطابق.',
    over: (o: string) => `أقرب مقاس أكبر في الكتالوج: أكبر بـ ${o} من المطلوب. لا يكون الغلاف أصغر من الطلب أبدًا.`, none: 'لا يوجد مقاس بهذا الحجم في هذه العائلة: اختر عائلة أخرى أو قسّم النطاق.',
    turned: (id: string) => `لو دُوّر 90° على الجدار لكان ${id} أصغر: راجع اتجاه التركيب مع الطلب.`, pn: 'رقم الطلب', key: 'الإصدار', cap: 'السعة', src: 'المصدر', fix: 'مسافات التثبيت', wo: 'العرض مع أذرع التثبيت',
    inside: 'المقاس الداخلي الاسمي', noPn: 'لا يوجد رقم طلب خاص بهذا المقاس في الكتالوج ("عند الطلب"): أكّد مع المصنّع.', sizes: 'مقاسات', show3d: 'اعرض ثلاثيًا', hide3d: 'أخفِ العرض ثلاثي الأبعاد', none2: 'سجل المقاسات الخاص ليس جزءًا من هذه النسخة.',
    note: 'المقاس الخارجي من مخطط الكتالوج. الجلندات والمداخل والمشغلات والأذرع خارجه كما في المخطط.', page: 'ص', any: '— لم يُختر مقاس محدد —' },
}

export const pnOf = (_r: SizeRow, pn: string, keyCode?: string) => (keyCode && pn.includes('XX') ? pn.replace('XX', keyCode) : pn)

export function SizeStepper({ S, types, fams, value, onChange, lang, show3d = true }: { S: Sizes; types?: string[]; fams?: string[]; value: SizeSel | null; onChange: (v: SizeSel | null) => void; lang: 'en' | 'ar'; show3d?: boolean }) {
  const t = TX[lang]
  const list = Object.entries(S).filter(([k, f]) => (fams ? fams.includes(k) : !types || types.includes(f.type)))
  const [famId, setFam] = useState(value?.fam && S[value.fam] ? value.fam : list[0]?.[0] ?? '')
  const f = S[famId]
  const idx = f ? f.sizes.findIndex(s => s.id === value?.id) : -1
  const [req, setReq] = useState<{ w?: number; h?: number; d?: number }>({})
  const [msg, setMsg] = useState('')
  const [open3d, setOpen3d] = useState(false)
  if (!f) return null
  const r = idx >= 0 ? f.sizes[idx] : null
  const keyCode = value?.pn.match(/R02(\d\d)$/)?.[1]
  const choose = (row: SizeRow | null, fid = famId, pn?: string) => {
    if (!row) { onChange(null); return }
    const base = row.pns[0] ?? ''
    const fill = fid === famId && row.fill ? value?.fill : undefined
    onChange({ fam: fid, id: row.id, pn: pn ?? (row.key ? pnOf(row, base, keyCode ?? row.key[0][0]) : base), ...(fill ? { fill, layout: judge(S[fid], row, fill, S[fid].glandsrc).layout } : {}) })
  }
  const step = (dir: 1 | -1) => { const i = idx < 0 ? (dir > 0 ? 0 : f.sizes.length - 1) : Math.max(0, Math.min(f.sizes.length - 1, idx + dir)); setMsg(''); choose(f.sizes[i]) }
  const fit = () => {
    const a = fitSize(f, req), b = fitTurned(f, req)
    if (!a) { setMsg(t.none); choose(null); return }
    choose(a.row)
    const o = a.over.map((x, i) => (x > 0 ? `${['W', 'H', 'D'][i]} +${mm(x)} mm` : '')).filter(Boolean).join(', ')
    setMsg((a.exact ? t.exact : t.over(o)) + (b && b.row.vol < a.row.vol && b.row.id !== a.row.id ? ' ' + t.turned(b.row.id) : ''))
  }
  return <div className="szp">
    <div className="qform">
      <label>{t.fam}<select value={famId} onChange={e => { setFam(e.target.value); setMsg(''); onChange(null) }}>{list.map(([k, x]) => <option key={k} value={k}>{x.name} · {x.std} ({x.sizes.length} {t.sizes})</option>)}</select></label>
      <div className="szstep">
        <span className="lbl">{t.size}</span>
        <button aria-label={t.smaller} title={t.smaller} disabled={idx === 0} onClick={() => step(-1)}>▼</button>
        <select value={idx} onChange={e => { setMsg(''); choose(+e.target.value >= 0 ? f.sizes[+e.target.value] : null) }}>
          <option value={-1}>{t.any}</option>
          {f.sizes.map((s, i) => <option key={s.id} value={i}>{s.id} · {mm(s.w)} × {mm(s.h)} × {mm(s.d)}</option>)}
        </select>
        <button aria-label={t.larger} title={t.larger} disabled={idx === f.sizes.length - 1} onClick={() => step(1)}>▲</button>
      </div>
    </div>
    <div className="qform szreq"><span className="lbl">{t.req}</span>
      {(['w', 'h', 'd'] as const).map(k => <label key={k}>{t[k]}<input type="number" min={0} inputMode="decimal" value={req[k] ?? ''} onChange={e => setReq({ ...req, [k]: e.target.value === '' ? undefined : Math.max(0, +e.target.value) })} /></label>)}
      <button onClick={fit} disabled={!req.w && !req.h && !req.d}>{t.fit}</button>
    </div>
    {msg && <p className="note szmsg" role="status">{msg}</p>}
    {f.sizes[0]?.fill && <FillPanel f={f} value={value} lang={lang} onPick={(v, fill) => { setMsg(''); onChange(v ? { fam: famId, id: v.row.id, pn: v.row.pns[0] ?? '', fill, layout: v.layout } : null) }} onReq={fill => value && r ? onChange({ ...value, fill, layout: judge(f, r, fill, f.glandsrc).layout }) : undefined} />}
    {r && <div className="szcard">
      <div className="szhead"><b>{r.id}</b> <span className="sztxt">{sizeText(r)}</span></div>
      <dl>
        <dt>{t.pn}</dt><dd>{r.pns.length ? <select value={value?.pn.replace(/R02\d\d$/, 'R02XX') ?? ''} onChange={e => choose(r, famId, r.key ? pnOf(r, e.target.value, keyCode ?? r.key[0][0]) : e.target.value)}>{r.pns.map(p => <option key={p} value={p}>{p}</option>)}</select> : <i>{t.noPn}</i>}
          {r.key && <select aria-label={t.key} value={keyCode ?? r.key[0][0]} onChange={e => choose(r, famId, pnOf(r, r.pns[0], e.target.value))}>{r.key.map(([c, l]) => <option key={c} value={c}>{c} · {l}</option>)}</select>}
          {value?.pn && <code className="pn">{value.pn}</code>}</dd>
        {r.cap && <><dt>{t.cap}</dt><dd>{r.cap}</dd></>}
        {r.fx && <><dt>{t.fix}</dt><dd>X {mm(r.fx[0])} × X {mm(r.fx[1])} mm</dd></>}
        {r.wo && <><dt>{t.wo}</dt><dd>{mm(r.wo)} mm</dd></>}
        {r.inside && <><dt>{t.inside}</dt><dd>{r.inside.join(' × ')} mm</dd></>}
        <dt>{t.src}</dt><dd>{f.dsrc.replace(/\.pdf$/, '')} {t.page} {pageOf(r)}</dd>
      </dl>
      <p className="note">{t.note}{f.note ? ' ' + f.note : ''}</p>
      <SizeDrawing f={f} r={r} pn={value?.pn ?? ''} lang={lang} layout={value?.layout} />
      {show3d && <><button onClick={() => setOpen3d(!open3d)}>{open3d ? t.hide3d : t.show3d}</button>
        {open3d && <Sized3D f={f} r={r} lang={lang} layout={value?.layout} />}</>}
    </div>}
  </div>
}

export function Sized3D({ f, r, lang, layout }: { f: SizeFam; r: SizeRow; lang: 'en' | 'ar'; layout?: Placed[] }) {
  const parts = useMemo(() => buildSized(f, r, undefined, layout), [f, r, layout])
  const vt = V3D_TX[lang]
  return <div className="eat-3d"><Suspense fallback={<p className="note">…</p>}><PartsView3D parts={parts} fitKey={r.id + (layout?.length ?? '')} t={vt} tag={`${r.id} · ${sizeText(r)}`} /></Suspense></div>
}

// Standard drawing scales; the sheet is laid out in millimetres of an A4 landscape page, so printing at
// 100 % gives the stated scale.
const SCALES = [1, 2, 2.5, 4, 5, 10, 15, 20]
const thD = (t: string) => +t.slice(1) || 20
type DProps = { f: SizeFam; r: SizeRow; pn: string; lang: 'en' | 'ar'; tag?: string; layout?: Placed[] }
export const SizeDrawing = forwardRef<SVGSVGElement, DProps>(function SizeDrawing({ f, r, pn, lang, tag, layout }, ref) {
  const L = lang === 'ar'
  const W = 297, H = 210, m = 10, tbH = 30
  const sideGap = 22
  const ow = r.wo ?? r.w
  // cable entries stand out of the faces: reserve their length (about 2.2 x the thread size) in real mm
  const ext = Object.fromEntries(FACES.map(fc => [fc, Math.max(0, ...(layout ?? []).filter(e => e.face === fc).map(e => thD(e.thread) * 2.2))])) as Record<string, number>
  const k = SCALES.find(s => (ow + ext.X + ext.Z + r.d) / s + sideGap + 50 <= W - 2 * m && (r.h + ext.W + ext.Y) / s + 56 <= H - 2 * m - tbH) ?? 20
  const fw = r.w / k, fh = r.h / k, fd = r.d / k, fwo = ow / k
  const eW = ext.W / k, eY = ext.Y / k, eX = ext.X / k, eZ = ext.Z / k
  const x0 = m + 24 + eZ + (fwo - fw) / 2, y0 = m + 22 + eW
  const xs = m + 24 + eZ + fwo + eX + sideGap + 10
  const dim = (xa: number, ya: number, xb: number, yb: number, label: string, off: number, vert = false) => {
    const lx = vert ? xa + off : (xa + xb) / 2, ly = vert ? (ya + yb) / 2 : ya + off
    return <g className="dim">
      {vert ? <><line x1={xa} y1={ya} x2={xa + off} y2={ya} /><line x1={xb} y1={yb} x2={xb + off} y2={yb} /><line x1={xa + off} y1={ya} x2={xb + off} y2={yb} markerStart="url(#ar)" markerEnd="url(#ar)" /></>
        : <><line x1={xa} y1={ya} x2={xa} y2={ya + off} /><line x1={xb} y1={yb} x2={xb} y2={yb + off} /><line x1={xa} y1={ya + off} x2={xb} y2={yb + off} markerStart="url(#ar)" markerEnd="url(#ar)" /></>}
      <text x={lx} y={ly} transform={vert ? `rotate(-90 ${lx} ${ly})` : undefined} dy={-1.2} textAnchor="middle">{label}</text>
    </g>
  }
  const fx = r.fx && r.fx[0] <= (r.wo ?? r.w) && r.fx[1] <= r.h + 60 ? r.fx : null
  return <svg ref={ref} className="szdraw" viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`${r.id} ${sizeText(r)}`}>
    <defs><marker id="ar" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L6 3 L0 6 z" /></marker></defs>
    <rect x={2} y={2} width={W - 4} height={H - 4} className="frame" />
    <text x={x0 + fw / 2} y={y0 - 12 - eW} textAnchor="middle" className="vt">{L ? 'المسقط الأمامي' : 'FRONT VIEW'}</text>
    {r.wo && <rect x={x0 - (fwo - fw) / 2} y={y0 + fh * 0.12} width={fwo} height={fh * 0.76} className="lug" />}
    <rect x={x0} y={y0} width={fw} height={fh} rx={Math.min(2, fw * 0.03)} className="body" />
    <rect x={x0 + fw * 0.06} y={y0 + fh * 0.06} width={fw * 0.88} height={fh * 0.88} rx={1} className="inner" />
    {fx && <g className="fix">{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <circle key={i} cx={x0 + fw / 2 + sx * fx[0] / k / 2} cy={y0 + fh / 2 + sy * fx[1] / k / 2} r={Math.max(0.7, 4 / k)} />)}
      <line x1={x0 + fw / 2 - fx[0] / k / 2} y1={y0 + fh / 2} x2={x0 + fw / 2 + fx[0] / k / 2} y2={y0 + fh / 2} className="cl" /><line x1={x0 + fw / 2} y1={y0 + fh / 2 - fx[1] / k / 2} x2={x0 + fw / 2} y2={y0 + fh / 2 + fx[1] / k / 2} className="cl" /></g>}
    {layout?.length ? <g className="glands">{FACES.map(fc => {
      const on = layout.filter(e => e.face === fc), n = on.length, hz = fc === 'W' || fc === 'Y'
      if (!n) return null
      const len = (hz ? fw : fh) - 24 / k
      const cnt: Record<string, number> = {}; on.forEach(e => (cnt[e.thread] = (cnt[e.thread] ?? 0) + 1))
      const lab = `${fc}: ${Object.entries(cnt).map(([t, c]) => `${c}×${t}`).join(' + ')}`
      return <g key={fc}>{on.map((e, i) => {
        const d = thD(e.thread) / k, l = thD(e.thread) * 2.2 / k, a = -len / 2 + len * (i + 0.5) / n
        return hz ? <rect key={i} x={x0 + fw / 2 + a - d / 2} y={fc === 'W' ? y0 - l : y0 + fh} width={d} height={l} />
          : <rect key={i} x={fc === 'X' ? x0 + fw : x0 - l} y={y0 + fh / 2 + a - d / 2} width={l} height={d} />
      })}<text className="gl" x={hz ? x0 + fw + 2 : fc === 'X' ? x0 + fw + 1 : x0 - 1} y={fc === 'W' ? y0 - 1 : fc === 'Y' ? y0 + fh + 4 : y0 + fh + eY + 4} textAnchor={fc === 'Z' ? 'end' : 'start'}>{lab}</text></g>
    })}</g> : null}
    {dim(x0, y0 + fh, x0 + fw, y0 + fh, mm(r.w), 9 + eY)}
    {r.wo && dim(x0 - (fwo - fw) / 2, y0 + fh, x0 + fw + (fwo - fw) / 2, y0 + fh, mm(r.wo), 17)}
    {dim(x0, y0, x0, y0 + fh, mm(r.h), -9 - (fwo - fw) / 2 - eZ, true)}
    {fx && dim(x0 + fw / 2 - fx[0] / k / 2, y0, x0 + fw / 2 + fx[0] / k / 2, y0, 'X ' + mm(fx[0]), -4 - eW)}
    {fx && dim(x0 + fw + (fwo - fw) / 2, y0 + fh / 2 - fx[1] / k / 2, x0 + fw + (fwo - fw) / 2, y0 + fh / 2 + fx[1] / k / 2, 'X ' + mm(fx[1]), 6 + eX, true)}
    <text x={xs + fd / 2} y={y0 - 12 - eW} textAnchor="middle" className="vt">{L ? 'المسقط الجانبي' : 'SIDE VIEW'}</text>
    <rect x={xs} y={y0} width={fd} height={fh} className="body" />
    <line x1={xs + (r.cu ? r.cu / k : fd * (f.model === 'exd' ? 0.72 : f.model === 'station' ? 0.68 : 0.78))} y1={y0} x2={xs + (r.cu ? r.cu / k : fd * (f.model === 'exd' ? 0.72 : f.model === 'station' ? 0.68 : 0.78))} y2={y0 + fh} className="split" />
    {r.cu && r.co && <>{dim(xs, y0, xs + r.cu / k, y0, 'Cu ' + mm(r.cu), -4)}{dim(xs + r.cu / k, y0, xs + fd, y0, 'Co ' + mm(r.co), -4)}</>}
    {dim(xs, y0 + fh, xs + fd, y0 + fh, mm(r.d), 9)}
    <g className="tb" transform={`translate(${m} ${H - m - tbH})`}>
      <rect width={W - 2 * m} height={tbH} />
      <line x1={0} y1={10} x2={W - 2 * m} y2={10} /><line x1={110} y1={0} x2={110} y2={tbH} /><line x1={200} y1={0} x2={200} y2={tbH} />
      <text x={3} y={7} className="tbh">{f.name}</text>
      <text x={3} y={17}>{r.id}{tag ? ` · ${tag}` : ''}</text>
      <text x={3} y={25} className="pn">{pn || (L ? 'رقم الطلب: يُؤكد' : 'Order no.: confirm')}</text>
      <text x={113} y={7} className="tbh">{L ? 'المقاس الخارجي (مم)' : 'OUTSIDE SIZE (mm)'}</text>
      <text x={113} y={17}>{mm(r.w)} W × {mm(r.h)} H × {mm(r.d)} D</text>
      <text x={113} y={25}>{fx ? `X ${mm(fx[0])} × X ${mm(fx[1])}` : ''}{layout?.length ? ` · ${layout.length} ${L ? 'مدخل' : 'entries'}` : ''}</text>
      <text x={203} y={7} className="tbh">{L ? 'المقياس / المصدر' : 'SCALE / SOURCE'}</text>
      <text x={203} y={17}>1:{k} {L ? '(على A4 بالحجم 100٪)' : '(A4 at 100 %)'}</text>
      <text x={203} y={25}>{f.dsrc.replace(/^crouse-hinds-|\.pdf$/g, '').slice(0, 30)} {L ? 'ص' : 'p.'} {pageOf(r)}</text>
    </g>
  </svg>
})

export function SizeMissing({ lang }: { lang: 'en' | 'ar' }) { return <p className="note">{TX[lang].none2}</p> }

// Cable-entry and terminal sizing for families whose per-size technical tables are in the register (GboX):
// cables in -> gland thread from the cable OD -> entries per face, terminals, wires by current, heat -> size
const FT = {
  en: { h: 'Size from the cables (catalogue tables per size)', qty: 'Cables', cores: 'Live cores', cs: 'mm²', amps: 'A', od: 'Cable OD mm', th: 'Gland', auto: 'auto', add: '+ cable line', del: 'Remove',
    faces: 'Entry faces', gland: 'Gland', metal: 'Metal (Capri ADE, earth plate)', plastic: 'Plastic (CEAG GHG 960)', wpt: 'Wires per terminal', wpt1: '1 (each wire own terminal)', wpt2: '2 (in + out on one terminal)',
    tc: 'T-class', amb: 'Ambient °C', pw: 'Power loss W (optional)', go: 'Pick the GboX size for these cables', size: 'Size', glands: 'Entries', terminals: 'Terminals', wires: 'Wires vs current', heat: 'Heat',
    ok: 'fits', eto: 'Eaton heat calc', fail: 'no', none: 'No GboX size passes every table: split the circuits over two boxes or choose another family.',
    best: (id: string, n: number) => `${id} is the smallest size that passes every table (${n} entries placed). Click any row to see it.`,
    faceKey: 'W / Y = the two long A-side faces, X / Z = the two B-side faces (lid screws). Earth cores are not counted (catalogue note A).',
    thr: (l: CableLine, w: string) => `→ ${w}` + (l.thread ? '' : ''), src: 'Tables: terminal fit p.5, wires by current and glands per face pp.6–12, power loss p.13 of the GboX brochure; gland clamping ranges' },
  ar: { h: 'المقاس من الكابلات (جداول الكتالوج لكل مقاس)', qty: 'الكابلات', cores: 'الموصلات الحية', cs: 'مم²', amps: 'أمبير', od: 'القطر الخارجي مم', th: 'الجلند', auto: 'تلقائي', add: '+ سطر كابل', del: 'حذف',
    faces: 'أوجه الدخول', gland: 'الجلند', metal: 'معدني (Capri ADE مع لوح أرضي)', plastic: 'بلاستيكي (CEAG GHG 960)', wpt: 'أسلاك لكل طرف', wpt1: '1 (لكل سلك طرف)', wpt2: '2 (دخول وخروج على طرف واحد)',
    tc: 'فئة الحرارة', amb: 'الحرارة المحيطة °م', pw: 'فقد القدرة واط (اختياري)', go: 'اختر مقاس GboX لهذه الكابلات', size: 'المقاس', glands: 'المداخل', terminals: 'الأطراف', wires: 'الأسلاك مقابل التيار', heat: 'الحرارة',
    ok: 'مناسب', eto: 'حساب حرارة من Eaton', fail: 'لا', none: 'لا يوجد مقاس GboX يجتاز كل الجداول: وزّع الدوائر على علبتين أو اختر عائلة أخرى.',
    best: (id: string, n: number) => `${id} هو أصغر مقاس يجتاز كل الجداول (${n} مدخل). انقر أي صف لرؤيته.`,
    faceKey: 'W / Y = الوجهان الطويلان على جانب A، و X / Z = الوجهان على جانب B (براغي الغطاء). موصلات الأرضي لا تُحسب (ملاحظة الكتالوج A).',
    thr: (_l: CableLine, w: string) => `← ${w}`, src: 'الجداول: سعة الأطراف ص5، الأسلاك مقابل التيار والجلندات لكل وجه ص6–12، فقد القدرة ص13 من كتيّب GboX؛ نطاقات تثبيت الجلند' },
}
const CSS_ = ['1.5', '2.5', '4', '6', '10', '16', '25', '35', '50', '70', '95', '120', '150', '185', '240']
function FillPanel({ f, value, lang, onPick, onReq }: { f: SizeFam; value: SizeSel | null; lang: 'en' | 'ar'; onPick: (v: SizeVerdict | null, fill: FillReq) => void; onReq: (fill: FillReq) => void }) {
  const t = FT[lang]
  const [req, setReqS] = useState<FillReq>(value?.fill ?? defaultReq())
  const [res, setRes] = useState<SizeVerdict[] | null>(null)
  const [note, setNote] = useState('')
  const set = (n: FillReq) => { setReqS(n); setRes(null); setNote(''); if (value?.fill) onReq(n) }
  const setL = (i: number, p: Partial<CableLine>) => set({ ...req, lines: req.lines.map((l, j) => (j === i ? { ...l, ...p } : l)) })
  const src = f.glandsrc
  const go = () => {
    const { all, best } = judgeAll(f, req, src)
    setRes(all)
    setNote(best ? t.best(best.row.id, best.layout.length) : t.none)
    onPick(best, req)
  }
  const num = (v: string, min = 0) => (v === '' ? 0 : Math.max(min, +v))
  return <details className="szfill" open>
    <summary>{t.h}</summary>
    <table className="szlines"><thead><tr><th>{t.qty}</th><th>{t.cores}</th><th>{t.cs}</th><th>{t.amps}</th><th>{t.od}</th><th>{t.th}</th><th /></tr></thead>
      <tbody>{req.lines.map((l, i) => { const th = threadFor(src, req, l); return <tr key={i}>
        <td><input type="number" min={1} value={l.qty} onChange={e => setL(i, { qty: num(e.target.value, 1) })} /></td>
        <td><input type="number" min={1} value={l.cores} onChange={e => setL(i, { cores: num(e.target.value, 1) })} /></td>
        <td><select value={l.cs} onChange={e => setL(i, { cs: e.target.value })}>{CSS_.map(c => <option key={c}>{c}</option>)}</select></td>
        <td><input type="number" min={0} value={l.amps} onChange={e => setL(i, { amps: num(e.target.value) })} /></td>
        <td><input type="number" min={0} step={0.5} value={l.od ?? ''} onChange={e => setL(i, { od: e.target.value === '' ? undefined : num(e.target.value) })} /></td>
        <td><select value={l.thread ?? ''} onChange={e => setL(i, { thread: e.target.value || undefined })}><option value="">{t.auto}{!l.thread && th.thread ? ` (${th.thread})` : ''}</option>{THREADS.map(x => <option key={x}>{x}</option>)}</select>
          {!th.thread && <small className="bad"> {th.why}</small>}</td>
        <td>{req.lines.length > 1 && <button aria-label={t.del} title={t.del} onClick={() => set({ ...req, lines: req.lines.filter((_, j) => j !== i) })}>×</button>}</td>
      </tr> })}</tbody></table>
    <button onClick={() => set({ ...req, lines: [...req.lines, { qty: 1, cores: 3, cs: '2.5', amps: 16, od: 12 }] })}>{t.add}</button>
    <div className="qform szopts">
      <fieldset><legend>{t.faces}</legend>{FACES.map(fc => <label key={fc} className="ck"><input type="checkbox" checked={req.faces.includes(fc)} onChange={e => set({ ...req, faces: e.target.checked ? [...req.faces, fc] : req.faces.filter(x => x !== fc) })} /> {fc}</label>)}</fieldset>
      <label>{t.gland}<select value={req.gland} onChange={e => set({ ...req, gland: e.target.value as FillReq['gland'] })}><option value="metal">{t.metal}</option><option value="plastic">{t.plastic}</option></select></label>
      {req.gland === 'metal' && src && <label>ADE<select value={req.ade ?? Object.keys(src.metal.types)[0]} onChange={e => set({ ...req, ade: e.target.value })}>{Object.keys(src.metal.types).map(k => <option key={k}>{k}</option>)}</select></label>}
      <label>{t.wpt}<select value={req.wpt} onChange={e => set({ ...req, wpt: +e.target.value as 1 | 2 })}><option value={1}>{t.wpt1}</option><option value={2}>{t.wpt2}</option></select></label>
      <label>{t.tc}<select value={req.tc} onChange={e => set({ ...req, tc: e.target.value as FillReq['tc'] })}>{['T6', 'T5', 'T4'].map(x => <option key={x}>{x}</option>)}</select></label>
      <label>{t.amb}<input type="number" value={req.amb} onChange={e => set({ ...req, amb: +e.target.value })} /></label>
      <label>{t.pw}<input type="number" min={0} value={req.pw ?? ''} onChange={e => set({ ...req, pw: e.target.value === '' ? undefined : num(e.target.value) })} /></label>
    </div>
    <p className="note">{t.faceKey}</p>
    <button className="primary" onClick={go} disabled={!req.faces.length || !req.lines.length}>{t.go}</button>
    {note && <p className="note szmsg" role="status">{note}</p>}
    {res && <div className="tblwrap"><table className="szverd"><thead><tr><th>{t.size}</th><th>{t.glands}</th><th>{t.terminals}</th><th>{t.wires}</th><th>{t.heat}</th><th /></tr></thead>
      <tbody>{res.map(v => <tr key={v.row.id} className={`${v.status}${value?.id === v.row.id ? ' sel' : ''}`} onClick={() => onPick(v, req)}>
        <th>{v.row.id}<br /><small>{mm(v.row.w)}×{mm(v.row.h)}×{mm(v.row.d)}</small></th>
        {(['glands', 'terminals', 'wires', 'heat'] as const).map(k => { const c = v.checks.find(x => x.k === k); return <td key={k} className={c ? (c.ok ? (c.eto ? 'eto' : 'ok') : 'fail') : ''}>{c ? (c.ok ? (c.eto ? '◐ ' : '✓ ') : '✗ ') : ''}<small>{c?.msg}</small></td> })}
        <td><b>{t[v.status]}</b></td></tr>)}</tbody></table></div>}
    {src && <p className="note">{t.src}: {src.metal.name} ({src.metal.page}); {src.plastic.name} ({src.plastic.page}).</p>}
  </details>
}
