// Catalogue size stepper for enclosures (junction boxes, distribution boards, control stations).
// Up / down only move between the catalogue's own sizes; a requested size picks the smallest catalogue size
// that is not smaller in any direction. The part number, the to-scale drawing and the 3D model all follow
// the chosen row, and the 3D model's outside size is the catalogue size (checked by a test).
import { forwardRef, lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { buildSized, fitSize, fitTurned, mm, pageOf, sizeText, type SizeFam, type SizeRow, type Sizes, type SizeSel } from '../lib/sizes'
import { V3D_TX } from './PartsView3D'
import { defaultReq, design, FACES, judge, judgeAll, THREADS, threadFor, type CableLine, type FillReq, type Placed, type SizeVerdict } from '../lib/gboxFill'
import { cutFor, useEnt, useLib } from '../lib/eaton'
import { AUX, CURVES, defaultDb, designDb, judgeDb, judgeDbAll, modFor, ratings, type Circuit, type DbCat, type DbReq, type DbVerdict } from '../lib/dbFill'
import { codeOf, defaultLcs, designLcs, judgeLcs, judgeLcsAll, LCS_TYPES, type LcsCat, type LcsReq, type LcsVerdict, type Opr } from '../lib/lcsFill'

const PartsView3D = lazy(() => import('./PartsView3D'))
const StationPhoto = lazy(() => import('./StationPhoto'))
const EnclosurePhoto = lazy(() => import('./EnclosurePhoto'))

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
  const [open3d, setOpen3d] = useState(true)
  if (!f) return null
  const r = idx >= 0 ? f.sizes[idx] : null
  const keyCode = value?.pn.match(/R02(\d\d)$/)?.[1]
  const choose = (row: SizeRow | null, fid = famId, pn?: string) => {
    if (!row) { onChange(null); return }
    const base = row.pns[0] ?? ''
    const fill = fid === famId && row.fill ? value?.fill : undefined
    const db = fid === famId && S[fid].dbcat ? value?.db : undefined
    const lcs = fid === famId && S[fid].lcscat ? value?.lcs : undefined
    onChange({ fam: fid, id: row.id, pn: pn ?? (row.key ? pnOf(row, base, keyCode ?? row.key[0][0]) : base), ...(fill ? { fill, layout: judge(S[fid], row, fill, S[fid].glandsrc).layout } : {}), ...(db ? { db } : {}), ...(lcs ? { lcs } : {}) })
  }
  const step = (dir: 1 | -1) => { const i = idx < 0 ? (dir > 0 ? 0 : f.sizes.length - 1) : Math.max(0, Math.min(f.sizes.length - 1, idx + dir)); setMsg(''); choose(f.sizes[i]) }
  const fit = () => {
    const a = fitSize(f, req), b = fitTurned(f, req)
    if (!a) { setMsg(t.none); choose(null); return }
    choose(a.row)
    const o = a.over.map((x, i) => (x > 0 ? `${['W', 'H', 'D'][i]} +${mm(x)} mm` : '')).filter(Boolean).join(', ')
    setMsg((a.exact ? t.exact : t.over(o)) + (b && b.row.vol < a.row.vol && b.row.id !== a.row.id ? ' ' + t.turned(b.row.id) : ''))
  }
  return <div className={'szp' + (r && show3d ? ' szlive' : '')}>
    <div className="szctl">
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
    {f.dbcat && <DbPanel f={f} value={value} lang={lang} onPick={(v, db) => { setMsg(''); onChange(v ? { fam: famId, id: v.row.id, pn: v.row.pns[0] ?? '', db } : null) }} onReq={db => value && r ? onChange({ ...value, db }) : undefined} />}
    {f.lcscat && <LcsPanel f={f} value={value} lang={lang} onPick={(v, lcs) => { setMsg(''); onChange(v ? { fam: famId, id: v.row.id, pn: v.row.pns[0] ?? '', lcs } : null) }} onReq={lcs => value && r ? onChange({ ...value, lcs }) : undefined} />}
    </div>
    {r && <div className="szcard">
      <div className="szhead"><b>{r.id}</b> <span className="sztxt">{sizeText(r)}</span>{value?.pn && <code className="pn szpn">{value.pn}</code>}{show3d && <button className="ghost sz3dbtn" onClick={() => setOpen3d(!open3d)}>{open3d ? t.hide3d : t.show3d}</button>}</div>
      {show3d && open3d && <Sized3D f={f} r={r} lang={lang} layout={value?.layout} req={value?.fill} db={value?.db} lcs={value?.lcs} />}
      <SizeDrawing f={f} r={r} pn={value?.pn ?? ''} lang={lang} layout={value?.layout} />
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
      {value?.fill && <DesignTable f={f} r={r} req={value.fill} lang={lang} />}
      {value?.db && f.dbcat && <DbDesignTable f={f} r={r} req={value.db} lang={lang} />}
      {value?.lcs && f.lcscat && <><Suspense fallback={null}><StationPhoto f={f} r={r} req={value.lcs} lang={lang} /></Suspense><LcsDesignTable f={f} r={r} req={value.lcs} lang={lang} /></>}
      {(r as SizeRow & { ph?: string[] }).ph && <FamPhotos ids={(r as SizeRow & { ph?: string[] }).ph ?? []} lang={lang} />}
      {!value?.lcs && <Suspense fallback={null}><EnclosurePhoto fam={famId} f={f} r={r} entries={photoEntries(f, r, value)} lang={lang} /></Suspense>}
      {f.photos && <FamPhotos ids={f.photos} lang={lang} />}
    </div>}
  </div>
}

// cable entries of the design for the photo composite: the JB layout per face, or the DB glands on the bottom
function photoEntries(f: SizeFam, r: SizeRow, v: SizeSel | null): { face: 'W' | 'Y' | 'X' | 'Z'; thread: string; metal: boolean }[] {
  if (v?.layout) return v.layout.filter(e => e.kind !== 'b').map(e => ({ face: e.face, thread: e.thread, metal: (e.mat ?? v.fill?.gland ?? 'metal') === 'metal' }))
  if (v?.db && f.dbcat) return judgeDb(f, r, v.db).glands.map(g => ({ face: 'Y' as const, thread: g.thread ?? 'M25', metal: v.db!.gland === 'metal' }))
  return []
}
export function Sized3D({ f, r, lang, layout, req, db, lcs, table }: { f: SizeFam; r: SizeRow; lang: 'en' | 'ar'; layout?: Placed[]; req?: FillReq; db?: DbReq; lcs?: LcsReq; table?: boolean }) {
  const parts = useMemo(() => buildSized(f, r, undefined, layout, req, db, lcs), [f, r, layout, req, db, lcs])
  const vt = V3D_TX[lang]
  return <div className="eat-3d"><Suspense fallback={<p className="note">…</p>}><PartsView3D parts={parts} fitKey={r.id + (layout?.length ?? '') + (db ? JSON.stringify(db).length : '') + (lcs ? JSON.stringify(lcs) : '')} t={vt} tag={`${r.id} · ${sizeText(r)}`} list={table ? 'table' : true} /></Suspense></div>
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
    tc: 'T-class', amb: 'Ambient °C', pw: 'Power loss W (optional)', arm: 'Armoured', minT: 'Min. ambient °C', br: 'Breather / drain', none2: 'none', pe: 'PE terminal per cable', go: 'Pick the GboX size for these cables', size: 'Size', glands: 'Entries', terminals: 'Terminals', wires: 'Wires vs current', heat: 'Heat',
    ok: 'fits', eto: 'Eaton heat calc', fail: 'no', none: 'No GboX size passes every table: split the circuits over two boxes or choose another family.',
    best: (id: string, n: number) => `${id} is the smallest size that passes every table (${n} entries placed). Click any row to see it.`,
    faceKey: 'W / Y = the two long A-side faces, X / Z = the two B-side faces (lid screws). Earth cores are not counted (catalogue note A).',
    thr: (l: CableLine, w: string) => `→ ${w}` + (l.thread ? '' : ''), src: 'Tables: terminal fit p.5, wires by current and glands per face pp.6–12, power loss p.13 of the GboX brochure; gland clamping ranges' },
  ar: { h: 'المقاس من الكابلات (جداول الكتالوج لكل مقاس)', qty: 'الكابلات', cores: 'الموصلات الحية', cs: 'مم²', amps: 'أمبير', od: 'القطر الخارجي مم', th: 'الجلند', auto: 'تلقائي', add: '+ سطر كابل', del: 'حذف',
    faces: 'أوجه الدخول', gland: 'الجلند', metal: 'معدني (Capri ADE مع لوح أرضي)', plastic: 'بلاستيكي (CEAG GHG 960)', wpt: 'أسلاك لكل طرف', wpt1: '1 (لكل سلك طرف)', wpt2: '2 (دخول وخروج على طرف واحد)',
    tc: 'فئة الحرارة', amb: 'الحرارة المحيطة °م', pw: 'فقد القدرة واط (اختياري)', arm: 'مدرّع', minT: 'أدنى حرارة محيطة °م', br: 'منفّس / مصرف', none2: 'بدون', pe: 'طرف أرضي لكل كابل', go: 'اختر مقاس GboX لهذه الكابلات', size: 'المقاس', glands: 'المداخل', terminals: 'الأطراف', wires: 'الأسلاك مقابل التيار', heat: 'الحرارة',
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
  // once designed, every change re-checks the catalogue tables and moves to the size that now fits (live)
  const set = (n: FillReq) => { setReqS(n); setRes(null); setNote(''); { const { all, best } = judgeAll(f, n, src); setRes(all); setNote(best ? t.best(best.row.id, best.layout.length) : t.none); if (best) onPick(best, n); else onReq(n) } }
  const setL = (i: number, p: Partial<CableLine>) => set({ ...req, lines: req.lines.map((l, j) => (j === i ? { ...l, ...p } : l)) })
  const src = f.glandsrc
  const go = () => {
    const { all, best } = judgeAll(f, req, src)
    setRes(all)
    setNote(best ? t.best(best.row.id, best.layout.length) : t.none)
    onPick(best, req)
  }
  useEffect(() => { if (!value) go() }, []) // eslint-disable-line react-hooks/exhaustive-deps -- design straight away, then live
  const num = (v: string, min = 0) => (v === '' ? 0 : Math.max(min, +v))
  return <details className="szfill" open>
    <summary>{t.h}</summary>
    <table className="szlines"><thead><tr><th>{t.qty}</th><th>{t.cores}</th><th>{t.cs}</th><th>{t.amps}</th><th>{t.od}</th><th>{t.arm}</th><th>Ex i</th><th>{t.th}</th><th /></tr></thead>
      <tbody>{req.lines.map((l, i) => { const th = threadFor(src, req, l, f.glandcat); return <tr key={i}>
        <td><input type="number" min={1} value={l.qty} onChange={e => setL(i, { qty: num(e.target.value, 1) })} /></td>
        <td><input type="number" min={1} value={l.cores} onChange={e => setL(i, { cores: num(e.target.value, 1) })} /></td>
        <td><select value={l.cs} onChange={e => setL(i, { cs: e.target.value })}>{CSS_.map(c => <option key={c}>{c}</option>)}</select></td>
        <td><input type="number" min={0} value={l.amps} onChange={e => setL(i, { amps: num(e.target.value) })} /></td>
        <td><input type="number" min={0} step={0.5} value={l.od ?? ''} onChange={e => setL(i, { od: e.target.value === '' ? undefined : num(e.target.value) })} /></td>
        <td><input type="checkbox" aria-label={t.arm} checked={!!l.arm} disabled={req.gland !== 'metal'} onChange={e => setL(i, { arm: e.target.checked })} /></td>
        <td><input type="checkbox" aria-label="Ex i" checked={!!l.exi} onChange={e => setL(i, { exi: e.target.checked })} /></td>
        <td><select value={l.thread ?? ''} onChange={e => setL(i, { thread: e.target.value || undefined })}><option value="">{t.auto}{!l.thread && th.thread ? ` (${th.thread})` : ''}</option>{THREADS.map(x => <option key={x}>{x}</option>)}</select>
          {th.pn ? <code className="pn"> {th.pn}</code> : null}{!th.pn && <small className={th.thread ? '' : 'bad'}> {th.why}</small>}</td>
        <td>{req.lines.length > 1 && <button aria-label={t.del} title={t.del} onClick={() => set({ ...req, lines: req.lines.filter((_, j) => j !== i) })}>×</button>}</td>
      </tr> })}</tbody></table>
    <button onClick={() => set({ ...req, lines: [...req.lines, { qty: 1, cores: 3, cs: '2.5', amps: 16, od: 12 }] })}>{t.add}</button>
    <div className="qform szopts">
      <fieldset><legend>{t.faces}</legend>{FACES.map(fc => <label key={fc} className="ck"><input type="checkbox" checked={req.faces.includes(fc)} onChange={e => set({ ...req, faces: e.target.checked ? [...req.faces, fc] : req.faces.filter(x => x !== fc) })} /> {fc}</label>)}</fieldset>
      <label>{t.gland}<select value={req.gland} onChange={e => set({ ...req, gland: e.target.value as FillReq['gland'] })}><option value="metal">{t.metal}</option><option value="plastic">{t.plastic}</option></select></label>
      {req.gland === 'metal' && src && !f.glandcat && <label>ADE<select value={req.ade ?? Object.keys(src.metal.types)[0]} onChange={e => set({ ...req, ade: e.target.value })}>{Object.keys(src.metal.types).map(k => <option key={k}>{k}</option>)}</select></label>}
      <label>{t.wpt}<select value={req.wpt} onChange={e => set({ ...req, wpt: +e.target.value as 1 | 2 })}><option value={1}>{t.wpt1}</option><option value={2}>{t.wpt2}</option></select></label>
      <label>{t.tc}<select value={req.tc} onChange={e => set({ ...req, tc: e.target.value as FillReq['tc'] })}>{['T6', 'T5', 'T4'].map(x => <option key={x}>{x}</option>)}</select></label>
      <label>{t.amb}<input type="number" value={req.amb} onChange={e => set({ ...req, amb: +e.target.value })} /></label>
      <label>{t.pw}<input type="number" min={0} value={req.pw ?? ''} onChange={e => set({ ...req, pw: e.target.value === '' ? undefined : num(e.target.value) })} /></label>
      <label>{t.minT}<input type="number" value={req.minT ?? -20} onChange={e => set({ ...req, minT: +e.target.value })} /></label>
      {f.glandcat && <label>{t.br}<select value={req.breather ?? ''} onChange={e => set({ ...req, breather: e.target.value || undefined })}><option value="">{t.none2}</option>{Object.entries(f.glandcat.breather).map(([k, v]) => <option key={k} value={k}>{k} · {v.th} {v.d.replace('Ex e IP66 ', '')}</option>)}</select></label>}
      <label className="ck"><input type="checkbox" checked={req.pe !== false} onChange={e => set({ ...req, pe: e.target.checked })} /> {t.pe}</label>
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

// the designed box as an order list (per box), from the catalogue tables; 'confirm' lines have no catalogue order number
export function DesignTable({ f, r, req, lang }: { f: SizeFam; r: SizeRow; req: FillReq; lang: 'en' | 'ar' }) {
  const v = useMemo(() => judge(f, r, req, f.glandsrc), [f, r, req])
  const lines = useMemo(() => [{ pn: r.pns[0] ?? r.id, desc: `${f.name}: ${r.id}, A ${mm(r.w)} × B ${mm(r.h)} × C ${mm(r.d)} mm`, qty: 1, status: 'cat' as const, src: `${f.dsrc.replace(/\.pdf$/, '')} p. ${pageOf(r)}`, why: '' }, ...design(f, r, req, v, lang)], [f, r, req, v, lang])
  const A = lang === 'ar'
  return <div className="szdesign"><h5>{A ? 'الصندوق المصمَّم — قائمة الطلب لكل صندوق' : 'Designed box — order list per box'} <small>{v.status === 'ok' ? '✓' : v.status === 'eto' ? (A ? '◐ يحتاج حساب حرارة من Eaton' : '◐ needs Eaton heat calculation') : (A ? '✗ لا يجتاز كل الجداول' : '✗ does not pass every table')}</small></h5>
    <div className="tblwrap"><table className="szverd"><thead><tr><th>{A ? 'رقم الطلب' : 'Order no.'}</th><th>{A ? 'الكمية' : 'Qty'}</th><th>{A ? 'الوصف' : 'Description'}</th><th>{A ? 'المصدر' : 'Source'}</th></tr></thead>
      <tbody>{lines.map((l, i) => <tr key={i} className={l.status === 'cat' ? '' : 'conf'}><td><code className="pn">{l.pn}</code>{l.status === 'confirm' && <small> ({A ? 'يُؤكد' : 'confirm'})</small>}</td><td>{l.qty}</td><td>{l.desc}{l.why && <><br /><small>{l.why}</small></>}</td><td><small>{l.src}</small></td></tr>)}</tbody></table></div></div>
}

function Photo({ e, alt }: { e: [string, number, number]; alt: string }) {
  const c = cutFor(e), u = useEnt(c ?? e)
  return u ? <img className={c ? 'cutout' : undefined} src={u} alt={alt} loading="lazy" /> : <span className="eat-ph" aria-hidden="true" />
}
// real catalogue photos of the family (not drawn to the chosen size)
export function FamPhotos({ ids, lang }: { ids: string[]; lang: 'en' | 'ar' }) {
  const lib = useLib()
  if (!lib) return null
  const imgs = ids.map(id => lib.imgs.find(i => i.id === id)).filter((x): x is NonNullable<typeof x> => !!x)
  if (!imgs.length) return null
  return <figure className="szphotos"><div>{imgs.map(i => <Photo key={i.id} e={i.pk} alt={i.title} />)}</div>
    <figcaption>{lang === 'ar' ? 'صور حقيقية من كتالوج العائلة (ليست بالمقاس المختار):' : 'Real catalogue photos of this family (not to the chosen size):'} {imgs[0].doc} {lang === 'ar' ? 'ص' : 'p.'} {[...new Set(imgs.map(i => i.page))].join(', ')}</figcaption></figure>
}

// Distribution board from the circuits of the inquiry: GHG 622 order codes from the catalogue tables,
// modules packed into 213 mm mounting areas, smallest GHG 600 size that holds them
const DT = {
  en: { h: 'Design the distribution board from the circuits (GHG 622 tables)', qty: 'Qty', poles: 'Poles', curve: 'Curve', amps: 'In A', aux: 'Contact', od: 'Cable OD mm', pn: 'Order code', add: '+ circuit line', del: 'Remove',
    icn: 'Breaking capacity Icn', inc: 'Incomer', incN: 'none (fed through)', incS: 'Main switch 40 A 4-pole (1 area)', incF: 'NH 00 main fuse (1 area)', inOd: 'Incoming cable OD mm', gland: 'Glands', metal: 'Metal (Capri ADE)', plastic: 'Plastic (CEAG GHG 960)', minT: 'Min. ambient °C',
    go: 'Pick the GHG 600 size for these circuits', size: 'Size', mcb: 'MCB codes', areas: 'Mounting areas', heat: 'Heat', glands: 'Glands', ok: 'fits', eto: 'fits, checks to confirm', fail: 'no',
    best: (id: string) => `${id} is the smallest size that holds every module. Click any row to see it.`, none: (n: number) => `No GHG 600 size holds these circuits${n ? ` (they need ${n} mounting areas of 213 mm; the largest size has 3)` : ''}: split them over two boards or check the lines marked red.`,
    aux_: { none: 'none', '1NO': '1 NO aux.', '1NC': '1 NC aux.', '1CO': '1 C/O aux.', sig: '1 C/O signal' } },
  ar: { h: 'صمّم لوحة التوزيع من الدوائر (جداول GHG 622)', qty: 'العدد', poles: 'الأقطاب', curve: 'المنحنى', amps: 'التيار أ', aux: 'التلامس', od: 'قطر الكابل مم', pn: 'رمز الطلب', add: '+ سطر دائرة', del: 'حذف',
    icn: 'سعة القطع Icn', inc: 'الدخل', incN: 'بدون (تغذية مارّة)', incS: 'مفتاح رئيسي 40 أ رباعي (مساحة كاملة)', incF: 'مصهر رئيسي NH 00 (مساحة كاملة)', inOd: 'قطر كابل الدخل مم', gland: 'الجلندات', metal: 'معدني (Capri ADE)', plastic: 'بلاستيكي (CEAG GHG 960)', minT: 'أدنى حرارة محيطة °م',
    go: 'اختر مقاس GHG 600 لهذه الدوائر', size: 'المقاس', mcb: 'رموز القواطع', areas: 'مساحات التركيب', heat: 'الحرارة', glands: 'الجلندات', ok: 'مناسب', eto: 'مناسب، مع فحوص للتأكيد', fail: 'لا',
    best: (id: string) => `${id} هو أصغر مقاس يحمل كل الوحدات. انقر أي صف لرؤيته.`, none: (n: number) => `لا يوجد مقاس GHG 600 يحمل هذه الدوائر${n ? ` (تحتاج ${n} مساحات تركيب 213 مم؛ أكبر مقاس فيه 3)` : ''}: وزّعها على لوحتين أو راجع الأسطر الحمراء.`,
    aux_: { none: 'بدون', '1NO': 'مساعد 1 NO', '1NC': 'مساعد 1 NC', '1CO': 'مساعد 1 C/O', sig: 'إشارة 1 C/O' } },
}
function DbPanel({ f, value, lang, onPick, onReq }: { f: SizeFam; value: SizeSel | null; lang: 'en' | 'ar'; onPick: (v: DbVerdict | null, db: DbReq) => void; onReq: (db: DbReq) => void }) {
  const t = DT[lang], cat = f.dbcat as DbCat
  const [req, setReqS] = useState<DbReq>(value?.db ?? defaultDb())
  const [res, setRes] = useState<DbVerdict[] | null>(null)
  const [note, setNote] = useState('')
  const set = (n: DbReq) => { setReqS(n); setRes(null); setNote(''); { const { all, best } = judgeDbAll(f, n); setRes(all); setNote(best ? t.best(best.row.id) : t.none(all.find(v => v.checks[0].ok)?.rows.length ?? 0)); if (best) onPick(best, n); else onReq(n) } }
  const fixAmps = (c: Circuit, icn = req.icn): Circuit => { const rs = ratings(cat, icn, c.curve); return rs.includes(c.amps) ? c : { ...c, amps: rs.find(a => +a >= +c.amps) ?? rs[rs.length - 1] } }
  const setC = (i: number, p: Partial<Circuit>) => set({ ...req, circuits: req.circuits.map((c, j) => (j === i ? fixAmps({ ...c, ...p }) : c)) })
  const go = () => { const { all, best } = judgeDbAll(f, req); setRes(all); setNote(best ? t.best(best.row.id) : t.none(all.find(v => v.checks[0].ok)?.rows.length ?? 0)); onPick(best, req) }
  useEffect(() => { if (!value) go() }, []) // eslint-disable-line react-hooks/exhaustive-deps -- design straight away, then live
  return <details className="szfill" open>
    <summary>{t.h}</summary>
    <table className="szlines"><thead><tr><th>{t.qty}</th><th>{t.poles}</th><th>{t.curve}</th><th>{t.amps}</th><th>{t.aux}</th><th>{t.od}</th><th>{t.pn}</th><th /></tr></thead>
      <tbody>{req.circuits.map((c, i) => { const m = modFor(cat, req.icn, c); return <tr key={i}>
        <td><input type="number" min={1} value={c.qty} onChange={e => setC(i, { qty: Math.max(1, +e.target.value || 1) })} /></td>
        <td><select value={c.poles} onChange={e => setC(i, { poles: +e.target.value as Circuit['poles'] })}>{[1, 2, 3, 4].map(n => <option key={n}>{n}</option>)}</select></td>
        <td><select value={c.curve} onChange={e => setC(i, { curve: e.target.value as Circuit['curve'] })}>{CURVES.filter(k => ratings(cat, req.icn, k).length).map(k => <option key={k}>{k}</option>)}</select></td>
        <td><select value={c.amps} onChange={e => setC(i, { amps: e.target.value })}>{ratings(cat, req.icn, c.curve).map(a => <option key={a}>{a}</option>)}</select></td>
        <td><select value={c.aux} onChange={e => setC(i, { aux: e.target.value as Circuit['aux'] })}>{AUX.map(a => <option key={a} value={a}>{t.aux_[a]}</option>)}</select></td>
        <td><input type="number" min={0} step={0.5} value={c.od ?? ''} onChange={e => setC(i, { od: e.target.value === '' ? undefined : Math.max(0, +e.target.value) })} /></td>
        <td>{m.pn ? <><code className="pn">{m.pn}</code><br /><small>{m.w} mm · {m.loss ?? '?'} W/pole</small></> : <small className="bad">{m.why}</small>}</td>
        <td>{req.circuits.length > 1 && <button aria-label={t.del} title={t.del} onClick={() => set({ ...req, circuits: req.circuits.filter((_, j) => j !== i) })}>×</button>}</td>
      </tr> })}</tbody></table>
    <button onClick={() => set({ ...req, circuits: [...req.circuits, { qty: 1, poles: 3, amps: '16', curve: 'C', aux: 'none', od: 14 }] })}>{t.add}</button>
    <div className="qform szopts">
      <label>{t.icn}<select value={req.icn} onChange={e => { const icn = e.target.value as DbReq['icn']; set({ ...req, icn, circuits: req.circuits.map(c => fixAmps(ratings(cat, icn, c.curve).length ? c : { ...c, curve: 'C' }, icn)) }) }}>{Object.keys(cat.mcb).map(k => <option key={k} value={k}>{k} kA</option>)}</select></label>
      <label>{t.inc}<select value={req.inc} onChange={e => set({ ...req, inc: e.target.value as DbReq['inc'] })}><option value="none">{t.incN}</option><option value="switch">{t.incS}</option><option value="fuse">{t.incF}</option></select></label>
      <label>{t.inOd}<input type="number" min={0} step={0.5} value={req.inOd ?? ''} onChange={e => set({ ...req, inOd: e.target.value === '' ? undefined : Math.max(0, +e.target.value) })} /></label>
      <label>{t.gland}<select value={req.gland} onChange={e => set({ ...req, gland: e.target.value as DbReq['gland'] })}><option value="plastic">{t.plastic}</option><option value="metal">{t.metal}</option></select></label>
      <label>{t.minT}<input type="number" value={req.minT ?? -20} onChange={e => set({ ...req, minT: +e.target.value })} /></label>
    </div>
    <p className="note">{cat.tech}. {cat.src}.</p>
    <button className="primary" onClick={go} disabled={!req.circuits.length}>{t.go}</button>
    {note && <p className="note szmsg" role="status">{note}</p>}
    {res && <div className="tblwrap"><table className="szverd"><thead><tr><th>{t.size}</th><th>{t.mcb}</th><th>{t.areas}</th><th>{t.heat}</th><th>{t.glands}</th><th /></tr></thead>
      <tbody>{res.map(v => <tr key={v.row.id} className={`${v.status}${value?.id === v.row.id ? ' sel' : ''}`} onClick={() => onPick(v, req)}>
        <th>{v.row.id}<br /><small>{mm(v.row.w)}×{mm(v.row.h)}×{mm(v.row.d)}</small></th>
        {(['mcb', 'areas', 'heat', 'glands'] as const).map(k => { const c = v.checks.find(x => x.k === k); return <td key={k} className={c ? (c.ok ? (c.eto ? 'eto' : 'ok') : 'fail') : ''}>{c ? (c.ok ? (c.eto ? '◐ ' : '✓ ') : '✗ ') : ''}<small>{c?.msg}</small></td> })}
        <td><b>{t[v.status]}</b></td></tr>)}</tbody></table></div>}
  </details>
}

export function DbDesignTable({ f, r, req, lang }: { f: SizeFam; r: SizeRow; req: DbReq; lang: 'en' | 'ar' }) {
  const v = useMemo(() => judgeDb(f, r, req), [f, r, req])
  const lines = useMemo(() => designDb(f, r, req, v, lang), [f, r, req, v, lang])
  const A = lang === 'ar'
  return <div className="szdesign"><h5>{A ? 'اللوحة المصمَّمة — قائمة الطلب لكل لوحة' : 'Designed board — order list per board'} <small>{v.status === 'fail' ? (A ? '✗ لا تتسع' : '✗ does not fit') : (A ? `◐ ${v.loss.toFixed(1)} واط من القواطع: فحص حرارة من Eaton` : `◐ ${v.loss.toFixed(1)} W from the MCBs: Eaton heat check`)}</small></h5>
    <div className="dbrows">{v.rows.map((row, i) => <div key={i} className="dbrow" style={{ width: `${(row.w / 213) * 100}%` }}>
      {row.inc ? <span className="dbmod inc" style={{ width: '100%' }}>{req.inc === 'switch' ? (A ? 'مفتاح رئيسي 40 أ' : 'Main switch 40 A') : 'NH 00'}</span>
        : row.mods.map((m, k) => <span key={k} className="dbmod" style={{ width: `${(m.w / row.w) * 100}%` }} title={m.pn}>{m.c.curve}{m.c.amps}<small>{m.c.poles}P</small></span>)}</div>)}</div>
    <div className="tblwrap"><table className="szverd"><thead><tr><th>{A ? 'رقم الطلب' : 'Order no.'}</th><th>{A ? 'الكمية' : 'Qty'}</th><th>{A ? 'الوصف' : 'Description'}</th><th>{A ? 'المصدر' : 'Source'}</th></tr></thead>
      <tbody>{lines.map((l, i) => <tr key={i} className={l.status === 'cat' ? '' : 'conf'}><td><code className="pn">{l.pn}</code>{l.status === 'confirm' && <small> ({A ? 'يُؤكد' : 'confirm'})</small>}</td><td>{l.qty}</td><td>{l.desc}{l.why && <><br /><small>{l.why}</small></>}</td><td><small>{l.src}</small></td></tr>)}</tbody></table></div></div>
}

// Control station from the operators of the inquiry: CEAG order codes (Code 1-4) from the catalogue tables,
// smallest station that holds the mounting areas and the cable entries
const LT = {
  en: { h: 'Design the control station from the operators (CEAG code tables)', comp: 'Component', opt: 'Options', code: 'Order code', zub: 'Label / padlock', legend: 'Label text', add: '+ operator', del: 'Remove', gold: 'gold contacts',
    cab: 'Cables (qty × OD mm)', addc: '+ cable', gland: 'Cable glands', side: 'Entry position', minT: 'Min. ambient °C', go: 'Pick the station size', size: 'Size', codes: 'Codes', areas: 'Mounting areas', entries: 'Entries', ok: 'fits', fail: 'no',
    best: (id: string) => `${id} is the smallest station that holds every operator and cable entry. Click any row to see it.`, none: 'No station size in this family holds these operators and entries: use another family or two stations.', no: '—' },
  ar: { h: 'صمّم محطة التحكم من المشغّلات (جداول رموز CEAG)', comp: 'المكوّن', opt: 'الخيارات', code: 'رمز الطلب', zub: 'لوحة / قفل', legend: 'نص اللوحة', add: '+ مشغّل', del: 'حذف', gold: 'تلامس ذهبي',
    cab: 'الكابلات (عدد × قطر مم)', addc: '+ كابل', gland: 'الجلندات', side: 'موضع الدخول', minT: 'أدنى حرارة محيطة °م', go: 'اختر مقاس المحطة', size: 'المقاس', codes: 'الرموز', areas: 'مساحات التركيب', entries: 'المداخل', ok: 'مناسب', fail: 'لا',
    best: (id: string) => `${id} هي أصغر محطة تحمل كل المشغّلات ومداخل الكابلات. انقر أي صف لرؤيتها.`, none: 'لا يوجد مقاس في هذه العائلة يحمل هذه المشغّلات والمداخل: استخدم عائلة أخرى أو محطتين.', no: '—' },
}
type OptF = { k: keyof Opr; tab: Record<string, string>; n: string }
function optFields(cat: LcsCat, o: Opr): OptF[] {
  const c = cat.comps[o.t], am = o.t === 'AM72' ? cat.comps.AM45 : c, F: OptF[] = []
  if (!c) return F
  if (c.fmt.includes('{c}')) F.push({ k: 'ct', tab: Object.fromEntries(Object.keys(cat.contacts).map(k => [k, k])), n: 'contacts' })
  if (c.labels) F.push({ k: 'd1', tab: cat.pb_labels, n: 'label' })
  if (c.two) F.push({ k: 'd2', tab: cat.pb_labels, n: 'label 2' })
  if (c.fn) F.push({ k: 'fn', tab: c.fn, n: 'function' })
  if (c.systems) F.push({ k: 'sys', tab: c.systems, n: 'switching' }, { k: 'sct', tab: c.sctc ?? {}, n: 'contacts' }, { k: 'ins', tab: c.ins ?? {}, n: 'inscription' })
  if (c.sls) F.push({ k: 'sls', tab: c.sls, n: 'contacts' }, { k: 'lab', tab: c.lab ?? {}, n: 'label' })
  if (c.col) F.push({ k: 'col', tab: c.col, n: 'lens' }, { k: 'volt', tab: c.volt ?? {}, n: 'voltage' })
  if (c.res) F.push({ k: 'res', tab: c.res, n: 'resistance' })
  if (am.mv) F.push({ k: 'mv', tab: am.mv, n: 'movement' }, { k: 'rng', tab: am.rng ?? {}, n: 'range' })
  return F
}
const withDefaults = (cat: LcsCat, o: Opr): Opr => { const n = { ...o } as Record<string, unknown>; for (const f of optFields(cat, o)) if (!n[f.k] || !(n[f.k] as string in f.tab)) n[f.k] = Object.keys(f.tab)[0]; return n as Opr }
function CompPhoto({ id }: { id?: string }) {
  const lib = useLib(), i = id && lib ? lib.imgs.find(x => x.id === id) : undefined
  return i ? <span className="lcsph"><Photo e={i.pk} alt={i.title} /></span> : null
}
function LcsPanel({ f, value, lang, onPick, onReq }: { f: SizeFam; value: SizeSel | null; lang: 'en' | 'ar'; onPick: (v: LcsVerdict | null, q: LcsReq) => void; onReq: (q: LcsReq) => void }) {
  const t = LT[lang], cat = f.lcscat as LcsCat
  const [req, setReqS] = useState<LcsReq>(value?.lcs ?? { ...defaultLcs(), ops: defaultLcs().ops.map(o => withDefaults(cat, o)) })
  const [res, setRes] = useState<LcsVerdict[] | null>(null)
  const [note, setNote] = useState('')
  const set = (n: LcsReq) => { setReqS(n); setRes(null); setNote(''); { const { all, best } = judgeLcsAll(f, n); setRes(all); setNote(best ? t.best(best.row.id) : t.none); if (best) onPick(best, n); else onReq(n) } }
  const setO = (i: number, p: Partial<Opr>) => set({ ...req, ops: req.ops.map((o, j) => (j === i ? withDefaults(cat, p.t && p.t !== o.t ? { t: p.t } : { ...o, ...p }) : o)) })
  const go = () => { const { all, best } = judgeLcsAll(f, req); setRes(all); setNote(best ? t.best(best.row.id) : t.none); onPick(best, req) }
  useEffect(() => { if (!value) go() }, []) // eslint-disable-line react-hooks/exhaustive-deps -- design straight away, then live
  return <details className="szfill" open>
    <summary>{t.h}</summary>
    <table className="szlines lcslines"><thead><tr><th>#</th><th>{t.comp}</th><th>{t.opt}</th><th>{t.zub}</th><th>{t.code}</th><th /></tr></thead>
      <tbody>{req.ops.map((o, i) => { const c = codeOf(cat, o); return <tr key={i}>
        <td>{i + 1}<CompPhoto id={cat.cph?.[o.t]} /></td>
        <td><select value={o.t} onChange={e => setO(i, { t: e.target.value })}>{LCS_TYPES.filter(k => cat.comps[k]).map(k => <option key={k} value={k}>{k} · {cat.comps[k].n}</option>)}</select></td>
        <td className="lcsopt">{optFields(cat, o).map(fl => <label key={fl.k}><small>{fl.n}</small><select value={(o[fl.k] as string) ?? ''} onChange={e => setO(i, { [fl.k]: e.target.value })}>{Object.entries(fl.tab).map(([k, v]) => <option key={k} value={k}>{k === v ? k : `${k} · ${v}`}</option>)}</select></label>)}
          {cat.comps[o.t]?.fmt.includes('{c}') && <label><input type="checkbox" checked={!!o.gold} onChange={e => setO(i, { gold: e.target.checked })} /> <small>{t.gold}</small></label>}</td>
        <td><select value={o.zub ?? ''} onChange={e => setO(i, { zub: e.target.value || undefined })}><option value="">{t.no}</option>{Object.entries(cat.zub).map(([k, v]) => <option key={k} value={k}>{k} · {v}</option>)}</select>
          {(o.zub === 'ZUB 19' || o.zub === 'ZUB 20') && <input aria-label={t.legend} placeholder={t.legend} value={o.legend ?? ''} onChange={e => setO(i, { legend: e.target.value })} />}</td>
        <td>{c.code ? <><code className="pn">{c.code}</code><br /><small>{c.desc}</small></> : <small className="bad">{c.why}</small>}</td>
        <td>{req.ops.length > 1 && <button aria-label={t.del} title={t.del} onClick={() => set({ ...req, ops: req.ops.filter((_, j) => j !== i) })}>×</button>}</td>
      </tr> })}</tbody></table>
    <button onClick={() => set({ ...req, ops: [...req.ops, withDefaults(cat, { t: 'DRT' })] })}>{t.add}</button>
    <div className="qform szopts">
      <span className="lbl">{t.cab}</span>
      {req.cables.map((c, i) => <span key={i} className="lcscab"><input aria-label="qty" type="number" min={1} value={c.qty} onChange={e => set({ ...req, cables: req.cables.map((x, j) => (j === i ? { ...x, qty: Math.max(1, +e.target.value || 1) } : x)) })} /> ×
        <input aria-label="OD" type="number" min={3} step={0.5} value={c.od} onChange={e => set({ ...req, cables: req.cables.map((x, j) => (j === i ? { ...x, od: Math.max(3, +e.target.value || 3) } : x)) })} />
        {req.cables.length > 1 && <button aria-label={t.del} onClick={() => set({ ...req, cables: req.cables.filter((_, j) => j !== i) })}>×</button>}</span>)}
      <button onClick={() => set({ ...req, cables: [...req.cables, { qty: 1, od: 12 }] })}>{t.addc}</button>
      <label>{t.gland}<select value={req.gland} onChange={e => set({ ...req, gland: e.target.value as LcsReq['gland'] })}>{(['GK', 'GM'] as const).map(k => <option key={k} value={k}>{k} · {cat.entry[k]}</option>)}</select></label>
      <label>{t.side}<select value={req.side} onChange={e => set({ ...req, side: e.target.value })}>{Object.entries(cat.entry_side).map(([k, v]) => <option key={k} value={k}>{k} · {v}</option>)}</select></label>
      <label>{t.minT}<input type="number" value={req.minT ?? -20} onChange={e => set({ ...req, minT: +e.target.value })} /></label>
    </div>
    <p className="note">{cat.rule} {cat.src}.</p>
    <button className="primary" onClick={go} disabled={!req.ops.length}>{t.go}</button>
    {note && <p className="note szmsg" role="status">{note}</p>}
    {res && <div className="tblwrap"><table className="szverd"><thead><tr><th>{t.size}</th><th>{t.codes}</th><th>{t.areas}</th><th>{t.entries}</th><th /></tr></thead>
      <tbody>{res.map(v => <tr key={v.row.id} className={`${v.status}${value?.id === v.row.id ? ' sel' : ''}`} onClick={() => onPick(v, req)}>
        <th>{v.row.id}<br /><small>{mm(v.row.w)}×{mm(v.row.h)}×{mm(v.row.d)}</small></th>
        {(['code', 'areas', 'entries'] as const).map(k => { const c = v.checks.find(x => x.k === k); return <td key={k} className={c ? (c.ok ? 'ok' : 'fail') : ''}>{c ? (c.ok ? '✓ ' : '✗ ') : ''}<small>{c?.msg}</small></td> })}
        <td><b>{t[v.status]}</b></td></tr>)}</tbody></table></div>}
  </details>
}
export function LcsDesignTable({ f, r, req, lang }: { f: SizeFam; r: SizeRow; req: LcsReq; lang: 'en' | 'ar' }) {
  const v = useMemo(() => judgeLcs(f, r, req), [f, r, req])
  const lines = useMemo(() => designLcs(f, r, req, v), [f, r, req, v])
  const A = lang === 'ar'
  return <div className="szdesign"><h5>{A ? 'المحطة المصمَّمة — رموز الطلب (Code 1-4) لكل محطة' : 'Designed station — order codes (Code 1-4) per station'} <small>{v.status === 'ok' ? '✓' : (A ? '✗ لا تتسع' : '✗ does not fit')}</small></h5>
    <div className="tblwrap"><table className="szverd"><thead><tr><th>{A ? 'الرمز' : 'Code'}</th><th>{A ? 'الكمية' : 'Qty'}</th><th>{A ? 'الوصف' : 'Description'}</th><th>{A ? 'المصدر' : 'Source'}</th></tr></thead>
      <tbody>{lines.map((l, i) => <tr key={i} className={l.status === 'cat' ? '' : 'conf'}><td><code className="pn">{l.pn}</code>{l.status === 'confirm' && <small> ({A ? 'يُؤكد' : 'confirm'})</small>}</td><td>{l.qty}</td><td>{l.desc}{l.why && <><br /><small>{l.why}</small></>}</td><td><small>{l.src}</small></td></tr>)}</tbody></table></div></div>
}
