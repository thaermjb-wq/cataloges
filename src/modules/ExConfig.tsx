// Ex product configurator for the RFQ: pick the family and walk its ordering key, segment by segment, as the
// catalogue's ordering page lays it out; the order code is put together from those segments only, and the
// photo and the 3D model follow the choice. Families without an ordering key offer the catalogue's own model
// list. Nothing is invented: a segment the catalogue leaves open is marked "confirm", and so is the code.
// Private data only (public/eaton, the owner's catalogues); without it the item says so.
import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { useEnt, useLib, type FamText, type Lib, type Seg } from '../lib/eaton'
import { createPortal } from 'react-dom'
import { loadLight, type LibKind, type LItem, type LImg, type Light } from './LightingLib'
import { V3D_TX } from './PartsView3D'
import { useDesign } from '../lib/design'
import { flood, floodMod, jbox, lightDz, linear, round, type LightDz } from '../content/eaton3d'
import { lookParts } from '../content/look3d'
import type { Part } from '../content/products3d'

const PartsView3D = lazy(() => import('./PartsView3D'))

export type ExSel = { fam: string; mode: 'key' | 'model'; sel: number[]; dim: number; model: string; pn: string; desc: string; cf: boolean; src: string; name: string }
type Src = { file: LibKind; secs: string[] }
// which catalogue families can be ordered for each RFQ item
const FOR: Record<string, { keys: string[]; lists: Src[] }> = {
  light: { keys: ['exlin', 'vll', 'ellk'], lists: [{ file: 'light', secs: ['iec-linear', 'nec-linear'] }] },
  flood: { keys: ['fmva', 'vmvl'], lists: [{ file: 'light', secs: ['iec-flood', 'nec-flood'] }] },
  emlt: { keys: [], lists: [{ file: 'light', secs: ['emergency'] }] },
  gland: { keys: [], lists: [{ file: 'comp', secs: ['entry'] }] },
  ijb: { keys: [], lists: [{ file: 'jb', secs: ['instr', 'iec-exd', 'iec-ss'] }] },
}
export const exConfigurable = (kind: string) => kind in FOR

const TX = {
  en: { fam: 'Product family', model: 'Catalogue model', key: 'Ordering key (from the catalogue page)', code: 'Order code', confirm: 'confirm', ok: 'all segments from the catalogue', size: 'Size',
    cfNote: 'Some segments are not spelt out in the catalogue: confirm the complete code against the current ordering page before quoting.', listNote: 'Model designation as listed in the catalogue; the full order code with options is confirmed with the ordering page.',
    none: 'The private catalogue register is not part of this build, so this item has no catalogue choice here.', photo: 'Catalogue picture', no3d: 'No catalogue dimension drawing has been read for this model yet, so there is no 3D model: the catalogue picture shows the product.', dims: 'Catalogue size', fixed: 'fixed', src: 'Source' },
  ar: { fam: 'عائلة المنتج', model: 'موديل الكتالوج', key: 'مفتاح الطلب (من صفحة الكتالوج)', code: 'رمز الطلب', confirm: 'للتأكيد', ok: 'كل المقاطع من الكتالوج', size: 'المقاس',
    cfNote: 'بعض المقاطع غير مفصّلة في الكتالوج: أكّد الرمز الكامل مع صفحة الطلب الحالية قبل التسعير.', listNote: 'تسمية الموديل كما في الكتالوج؛ ويُؤكد رمز الطلب الكامل مع الخيارات من صفحة الطلب.',
    none: 'سجل الكتالوج الخاص ليس جزءًا من هذه النسخة، فلا يوجد اختيار من الكتالوج لهذا البند هنا.', photo: 'صورة الكتالوج', no3d: 'لم تُقرأ أبعاد هذا الموديل من رسم الكتالوج بعد، فلا يوجد نموذج ثلاثي الأبعاد: صورة الكتالوج تُظهر المنتج.', dims: 'المقاس من الكتالوج', fixed: 'ثابت', src: 'المصدر' },
}

// where each segment code sits in the catalogue's example code, so a new code keeps the catalogue's separators
function layout(ex: string, segs: Seg[]): { pre: string; gaps: string[] } | null {
  let at = 0, pre = ''
  const gaps: string[] = []
  for (let i = 0; i < segs.length; i++) {
    const c = segs[i].c
    if (c.includes('...')) return null
    const k = ex.indexOf(c, at)
    if (k < 0) return null
    if (i === 0) pre = ex.slice(0, k); else gaps.push(ex.slice(at, k))
    at = k + c.length
  }
  gaps.push(ex.slice(at))
  return { pre, gaps }
}
const optCode = (o: string) => (o === '(blank)' ? '' : o)
export function compose(ex: string, segs: Seg[], sel: number[]): string | null {
  const L = layout(ex, segs)
  if (!L) return null
  let s = L.pre
  segs.forEach((g, i) => { s += (g.o.length ? optCode(g.o[sel[i] ?? 0]?.[0] ?? g.c) : g.c) + L.gaps[i] })
  return s.replace(/-{2,}/g, '-').replace(/-+$/, '').replace(/ {2,}/g, ' ').trim()
}
// the catalogue example's own option per segment, so the first code shown is the catalogue's example
const exSel = (segs: Seg[]) => segs.map(g => Math.max(0, g.o.findIndex(o => optCode(o[0]) === g.c)))
const usable = (tx?: FamText) => !!tx?.key && tx.key.segs.some(g => g.o.length > 1) && !!layout(tx.key.ex.split(/\s{2,}|\s\(/)[0], tx.key.segs)
const exOf = (tx: FamText) => tx.key!.ex.split(/\s{2,}|\s\(/)[0]

// catalogue outside dimensions per model (private register built from the dimension drawings)
type LRow = { re: string; d: number[]; lab: string; src: string }
export type LDims = Record<string, { shape: 'linear' | 'flood' | 'mod' | 'round'; rows: LRow[] }>
let ldP: Promise<LDims | null> | undefined
export const loadLd = () => (ldP ??= fetch('eaton/ldims.json').then(r => (r.ok ? r.json() : null)).catch(() => null))
type Fit = { shape: LDims[string]['shape']; row: LRow }
export function ldPick(ld: LDims | null | undefined, fam: string, pn: string, model: string): Fit | null {
  const f = ld?.[fam]
  if (!f?.rows) return null
  for (const s of [pn, model]) {
    if (!s) continue
    const row = f.rows.find(r => new RegExp(r.re, 'i').test(s))
    if (row) return { shape: f.shape, row }
  }
  return null
}
const dimTxt = (f: Fit) => (f.shape === 'round' ? `Ø ${f.row.d[0]} x ${f.row.d[1]} mm${f.row.d[2] ? ` + ${f.row.d[2]} mm hub` : ''}` : `${f.row.d[0]} x ${f.row.d[1]} x ${f.row.d[2]} mm`)

export function partsFor(fit: Fit | null, tx: FamText | undefined, dim: number, name: string, dz?: LightDz): Part[] | null {
  if (fit) { const b = partsBase(fit, tx, dim, name); return b && lightDz(b, fit.shape, fit.row.d, dz) }
  return partsBase(fit, tx, dim, name)
}
function partsBase(fit: Fit | null, tx: FamText | undefined, dim: number, name: string): Part[] | null {
  if (fit) {
    const { d, lab, src } = fit.row
    if (fit.shape === 'linear') return linear(d[0], d[1], d[2], lab, src, d[3] ?? 1)
    if (fit.shape === 'flood') return flood(d[0], d[1], d[2], lab, src)
    if (fit.shape === 'mod') return floodMod(d[0], d[1], d[2], d[3] ?? 1, lab, src)
    return round(d[0], d[1], d[2] ?? 0, lab, src)
  }
  const d = tx?.dims?.[Math.min(dim, (tx?.dims?.length ?? 1) - 1)]
  if (d && tx?.model === 'jb') return jbox(d[1], d[2], d[3], d[4], tx.mat ?? 'grp', tx?.dsrc === 'confirm' ? 'approx' : 'cat', name)
  return null
}

function Pic({ img, alt }: { img: LImg | null; alt: string }) {
  const u = useEnt(img ? img.cut ?? img.src : null)
  return u ? <img className={'exc-pic' + (img?.cut ? ' cutout' : '')} src={u} alt={alt} /> : null
}

// `only` narrows the choice to one catalogue range (the product explorer's third layer); `liveHost` moves the
// picture and the 3D model into the explorer's illustration window, so they change there with every choice.
export default function ExConfig({ kind, value, onChange, lang, only, liveHost }: { kind: string; value: ExSel | null | undefined; onChange: (v: ExSel | null) => void; lang: 'en' | 'ar'; only?: { file: LibKind; item: string; fam?: string }; liveHost?: HTMLElement | null }) {
  const t = TX[lang]
  const lib = useLib() as Lib | null | undefined
  const oKey = only ? `${only.file}:${only.item}:${only.fam ?? ''}` : ''
  const cfg = useMemo<{ keys: string[]; lists: Src[] }>(() => (only ? { keys: only.fam ? [only.fam] : [], lists: [{ file: only.file, secs: ['*'] }] } : FOR[kind]), [kind, oKey]) // eslint-disable-line react-hooks/exhaustive-deps
  const [lists, setLists] = useState<{ it: LItem; sec: string }[]>([])
  useEffect(() => {
    let on = true
    Promise.all(cfg.lists.map(s => loadLight(s.file).then((d: Light | null) => (d?.sections ?? []).filter(x => s.secs.includes('*') || s.secs.includes(x.id)).flatMap(x => x.items.filter(i => i.models.length && (!only || i.id === only.item)).map(it => ({ it, sec: x.id }))))))
      .then(r => { if (on) setLists(r.flat()) })
    return () => { on = false }
  }, [cfg])
  const keyFams = useMemo(() => (lib ? cfg.keys.filter(k => usable(lib.text[k])) : []), [lib, cfg])
  // all choices: ordering-key families first, then the catalogue model lists (skipping families already offered by key)
  const choices = useMemo(() => [
    ...keyFams.map(k => ({ id: k, mode: 'key' as const, name: lib!.fams.find(f => f.id === k)?.name ?? k })),
    ...lists.filter(l => !keyFams.includes(l.it.id)).map(l => ({ id: l.it.id, mode: 'model' as const, name: l.it.name })),
  ], [keyFams, lists, lib])
  const cur = value && choices.find(c => c.id === value.fam) ? value : null
  const famId = cur?.fam ?? choices[0]?.id
  const ch = choices.find(c => c.id === famId)
  const tx = ch?.mode === 'key' ? lib?.text[ch.id] : lib?.text[famId ?? '']
  const item = lists.find(l => l.it.id === famId)?.it

  // build the selection for a family / options
  const make = (id: string, sel?: number[], model?: string, dim = 0): ExSel | null => {
    const c = choices.find(x => x.id === id)
    if (!c) return null
    if (c.mode === 'key') {
      const T2 = lib!.text[id], segs = T2.key!.segs, s = sel ?? exSel(segs)
      const pn = compose(exOf(T2), segs, s) ?? exOf(T2)
      const d2 = segs.map((g, i) => (g.o.length ? g.o[s[i] ?? 0]?.[1] : '')).filter(Boolean).join(', ')
      return { fam: id, mode: 'key', sel: s, dim, model: '', pn, desc: `${c.name}: ${d2}`, cf: segs.some(g => g.cf), src: T2.key!.src, name: c.name }
    }
    const it = lists.find(l => l.it.id === id)!.it
    const m = model ?? it.models[0]
    const [pn, rest] = m.includes(': ') ? [m.slice(0, m.indexOf(': ')), m.slice(m.indexOf(': ') + 2)] : [m, '']
    return { fam: id, mode: 'model', sel: [], dim, model: m, pn: pn.trim(), desc: `${it.name}${rest ? ': ' + rest : ''}`, cf: true, src: it.docs.join(', '), name: it.name }
  }
  // the first family is chosen as soon as the catalogue lists arrive, so the code, photo and 3D show at once
  useEffect(() => { if (!cur && famId) { const v = make(famId); if (v) onChange(v) } }, [famId, cur]) // eslint-disable-line react-hooks/exhaustive-deps

  const pic = useMemo(() => {
    const imgs = (item?.imgs ?? []).filter(i => i.k === 'pho')
    if (!imgs.length) return null
    const toks = cur ? (cur.mode === 'key' ? [cur.pn, ...cur.pn.split(/[\s-]+/)] : [cur.pn, cur.model.split(':')[0]]) : []
    return imgs.find(i => toks.some(k => k.length > 1 && i.lab.includes(k))) ?? imgs[0]
  }, [item, cur])
  const [ld, setLd] = useState<LDims | null | undefined>(undefined)
  useEffect(() => { let on = true; loadLd().then(x => { if (on) setLd(x) }); return () => { on = false } }, [])
  const fit = useMemo(() => (cur ? ldPick(ld, cur.fam, cur.pn, cur.model) : null), [ld, cur])
  const dzs = useDesign()
  // no dimension table: the shape read off the product's photo (its own entry, then its family's)
  const lookKey = only ? `${only.file}:${only.item}` : ''
  const parts = useMemo(() => partsFor(fit, tx, cur?.dim ?? 0, cur?.name ?? '', cur ? dzs[cur.fam] : undefined)
    ?? (cur ? lookParts(dzs[lookKey]?.look ?? dzs[cur.fam]?.look, cur.name.split(/[:(]/)[0].trim()) : null), [fit, tx, cur?.dim, cur?.name, dzs, cur, lookKey])

  const live = <div className="exc-live">
    {pic && <figure><Pic img={pic} alt={cur?.name ?? ''} /><figcaption>{t.photo}: {pic.lab} · p. {pic.page}</figcaption></figure>}
    {parts ? <div className="eat-3d"><Suspense fallback={<p className="note">…</p>}><PartsView3D parts={parts} fitKey={(cur?.fam ?? '') + (fit?.row.lab ?? cur?.dim ?? 0)} t={V3D_TX[lang]} tag={cur?.pn} list={only ? 'table' : false} /></Suspense></div>
      : <p className="note">{t.no3d}</p>}
  </div>
  if (lib === null && !lists.length) return <p className="note">{t.none}</p>
  if (!choices.length) return <p className="note">…</p>
  return <div className="exc">
    <div className="exc-ctl">
      <label>{t.fam}<select value={famId} onChange={e => onChange(make(e.target.value))}>{choices.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
      {ch?.mode === 'key' && tx?.key && cur && <>
        <h4>{t.key}</h4>
        <div className="exc-segs">{tx.key.segs.map((g, i) => <label key={i} className={g.cf ? 'cf' : ''}><span><code>{g.o.length ? optCode(g.o[cur.sel[i] ?? 0]?.[0] ?? '') || '∅' : g.c}</code> {g.t}</span>
          {g.o.length > 1 ? <select value={cur.sel[i] ?? 0} onChange={e => { const s = [...cur.sel]; s[i] = +e.target.value; onChange(make(cur.fam, s, undefined, cur.dim)) }}>{g.o.map((o, j) => <option key={j} value={j}>{o[0]} · {o[1]}</option>)}</select>
            : <small>{t.fixed}</small>}</label>)}</div>
        {tx.dims && tx.dims.length > 1 && tx.model === 'jb' && <label>{t.size}<select value={cur.dim} onChange={e => onChange({ ...cur, dim: +e.target.value })}>{tx.dims.map((d, i) => <option key={i} value={i}>{d[0]} · {d[1]} × {d[2]} × {d[3]} mm</option>)}</select></label>}
      </>}
      {ch?.mode === 'model' && item && cur && <>
        <label>{t.model}<select value={cur.model} onChange={e => onChange(make(cur.fam, undefined, e.target.value, tx?.dims ? Math.max(0, tx.dims.findIndex(d => e.target.value.startsWith(d[0]))) : 0))}>{item.models.map(m => <option key={m} value={m}>{m.length > 90 ? m.slice(0, 90) + '…' : m}</option>)}</select></label>
        <p className="note">{t.listNote}</p>
      </>}
      {cur && <p className="exc-pn"><span>{t.code}</span> <code className="pn">{cur.pn}</code> <em className={cur.cf ? 'cfm' : 'okm'}>{cur.cf ? t.confirm : t.ok}</em></p>}
      {cur?.mode === 'key' && cur.cf && <p className="note">{t.cfNote}</p>}
      {cur && <p className="note">{t.src}: {cur.src}</p>}
      {fit && <p className="exc-dim"><span>{t.dims}</span> <b>{dimTxt(fit)}</b> <small>{fit.row.lab} · {fit.row.src}</small></p>}
    </div>
    {liveHost ? createPortal(live, liveHost) : live}
  </div>
}
