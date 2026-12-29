// Ex products in three layers, the same frame as the Oil & Gas Academy: the illustration window on top,
// the cards under it, the RFQ under the cards, and Overview → Ask → In depth at the side.
//   Layer 1: the whole electrical system (incoming power → switchrack / MCC → DB → motor, lighting and
//            power feeders, instrumentation, accessories). RFQ = the project RFQ (all files, all items).
//   Layer 2: one stage with its groups and every catalogue range in them. RFQ = the stage's list.
//   Layer 3: one catalogue range. RFQ = the product itself: the inputs change the order code, the size,
//            the picture and the 3D model in the illustration window.
// Every range, marking, model, size and page comes from the owner's private catalogue register at run
// time (public/eaton: tree.json, marks.json, the range lists); this file holds no catalogue data.
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '../i18n'
import { useEnt, useLib, type Ent, type Lib } from '../lib/eaton'
import { loadLight, type LibKind, type LImg, type LItem, type Light } from './LightingLib'
import { buildSized, useSizes, type SizeSel, type Sizes } from '../lib/sizes'
import { layoutGroups, SEP, type ExGroup } from '../lib/exProject3d'
import type { Part } from '../content/products3d'
import { V3D_TX } from './PartsView3D'
import { useDesign, type Design } from '../lib/design'
import { hashQuery, syncQuery } from '../lib/nav'
import { setHandoff } from '../lib/handoff'
import { RFQ_EVENT, rfqItems } from '../lib/rfqStore'
import { cleanProd, pFromFocus, prodTurns, pToFocus, setKnown, type PView } from '../lib/prodPrompt'
import { CAT_TX, GROUP_TX, STAGE_TX, stageOfRfq } from '../content/products/stages'
import type { DeepChapter, Tx } from '../content/deep'
import type { AnyView } from '../lib/teacher'
import Teacher from './Teacher'
import PageAI, { AgentOv } from './PageAI'
import ModelsRepl from './ModelsRepl'
import ProdOverview, { useOv } from './ProdOverview'
import { ldPick, loadLd, partsFor, type ExSel, type LDims } from './ExConfig'
import { lookParts } from '../content/look3d'
import { useOKeys, type OKey } from '../lib/okeys'
import { charsFor, typeOf } from '../content/eng'
import { docsChapter, engChapters } from './engChapters'
const OrderCode = lazy(() => import('./OrderCode'))
import EngOverview from './EngOverview'
import ThreeBoard, { type Three } from './ThreeBoard'
import AddBS from './AddBS'
import { ElPick, type El } from '../lib/elPick'
import { deepFor } from '../content/deep'
const CadWin = lazy(() => import('./CadWin'))
import { FAM_CAD, CAD_SET } from '../content/cad3d'
const PartsView3D = lazy(() => import('./PartsView3D'))

const ExConfig = lazy(() => import('./ExConfig'))
import ProdOv from './ProdStructUI'
const DeepLayers = lazy(() => import('./DeepLib').then(m => ({ default: m.DeepLayers })))
const SizeStepper = lazy(() => import('./SizePicker').then(m => ({ default: m.SizeStepper })))
const Sized3D = lazy(() => import('./SizePicker').then(m => ({ default: m.Sized3D })))

// cat: groups sharing a category are shown as one block; sw: that group's tab label in the category's switch (e.g. IEC | NEC)
type Grp = { id: string; n: Tx; refs: string[]; more: string[]; items: Tx[]; cat?: Tx; sw?: Tx }
type Stage = { id: string; n: Tx; feeder?: boolean; g: Grp[] }
type Tree = { stages: Stage[]; i2f: Record<string, string> }
type Mark = { std?: string; mark?: string; src?: string; gas?: string[]; t?: string; dust?: string; zones?: string[]; nec?: string; necd?: string; amb?: string; note?: string; acc?: boolean; bymodel?: boolean; necby?: boolean; typo?: string; zt?: boolean }
type Marks = Record<string, Mark> & { _items?: Record<string, Mark> }
type Prod = { ref: string; name: string; std: string; models: string[]; pics: Ent[]; fam?: string; file?: LibKind; item?: string; m: Mark; mFrom: 'own' | 'fam' | 'none'; docs: string }
type Req = { zone: string; gas: string; t: string }
type Row = { ref: string; qty: number; pn: string }

const KINDS: LibKind[] = ['light', 'jb', 'comp', 'db', 'lcs', 'plug']
let treeP: Promise<Tree | null> | null = null, marksP: Promise<Marks | null> | null = null
const getJson = <T,>(u: string) => fetch(u).then(r => (r.ok ? r.json() as Promise<T> : null)).catch(() => null)
function useData() {
  const [d, setD] = useState<{ tree: Tree; marks: Marks; lists: Record<string, Light | null> } | null | undefined>(undefined)
  useEffect(() => {
    let on = true
    treeP ??= getJson<Tree>('eaton/tree.json'); marksP ??= getJson<Marks>('eaton/marks.json')
    Promise.all([treeP, marksP, ...KINDS.map(k => loadLight(k) as Promise<Light | null>)]).then(([tree, marks, ...ls]) => {
      if (!on) return
      if (!tree || !marks) { setD(null); return }
      setD({ tree: tree as Tree, marks: marks as Marks, lists: Object.fromEntries(KINDS.map((k, i) => [k, ls[i] as Light | null])) })
    })
    return () => { on = false }
  }, [])
  return d
}

const GR: Record<string, number> = { IIA: 1, IIB: 2, 'IIB+H2': 3, IIC: 4 }
const tNum = (t?: string) => (t ? Math.max(...[...t.matchAll(/T([1-6])/g)].map(x => +x[1])) : 0)
const gasMax = (m: Mark) => (m.gas ?? []).reduce((a, g) => (GR[g] > GR[a] ? g : a), m.gas?.[0] ?? '')
const necShort = (s: string) => s.split(' · ').map(x => x.replace(/^Class I, /, 'Cl I ').replace(/, Groups /, ' · Gr ').replace(/, /g, ' ')).join('; ')
const gasTxt = (m: Mark) => (m.gas ?? []).join(' / ')
// does a catalogue marking meet the site requirement? '?' when the pages provided do not say
function suits(m: Mark, r: Req): 'ok' | 'no' | '?' {
  if (!r.zone && !r.gas && !r.t) return '?'
  let unknown = false
  if (r.zone) { if (!m.zones?.length) unknown = true; else if (!m.zones.includes(r.zone)) return 'no' }
  if (r.gas && !['21', '22'].includes(r.zone)) { const g = gasMax(m); if (!g) unknown = true; else if (GR[g] < GR[r.gas]) return 'no' }
  if (r.t) { const n = tNum(m.t); if (!n) unknown = true; else if (n < +r.t.slice(1)) return 'no' }
  return unknown ? '?' : 'ok'
}
const zoneCls = (zs?: string[]) => (!zs?.length ? '' : zs.includes('0') ? 'z0' : zs.includes('1') || zs.includes('21') ? 'z1' : 'z2')

function ZoneBadge({ m, ar, small }: { m: Mark; ar: boolean; small?: boolean }) {
  if (m.acc) return <span className="vc-zone"><em>{ar ? 'ملحق: تنطبق علامة المنتج الذي يُركّب عليه' : 'Accessory: the marking of the product it fits applies'}</em></span>
  if (!m.zones?.length && !m.gas?.length && !m.nec) return <span className="vc-zone"><em>{m.note ? (ar ? 'غير Ex في الصفحات المتوفرة' : 'Not Ex in the pages provided') : (ar ? 'لا علامة Ex في الصفحات المتوفرة' : 'No Ex marking in the pages provided')}</em></span>
  const by = m.bymodel || m.necby
  return <span className="vc-zone">
    {m.zones?.length ? <i className={zoneCls(m.zones)}>{ar ? 'المنطقة ' : 'Zone '}{m.zones.join(' · ')}</i> : null}
    {(m.gas?.length || m.t) && <em>{gasTxt(m)}{m.t ? ' ' + m.t : ''}</em>}
    {m.nec && <em className="px-nec">{small ? 'NEC' : necShort(m.nec)}</em>}
    {by && <b className="px-by">{ar ? 'حسب الموديل' : 'by model'}</b>}
    {(m.typo || m.zt) && <b className="px-cf">{ar ? 'للتأكيد' : 'confirm'}</b>}
  </span>
}
function Thumb({ e, alt, big }: { e?: Ent; alt: string; big?: boolean }) {
  const u = useEnt(e ?? null)
  return u ? <img className={'px-th' + (big ? ' big' : '')} src={u} alt={alt} loading="lazy" /> : <span className={'px-th none' + (big ? ' big' : '')} aria-hidden="true" />
}

const TT = {
  en: { sys: 'Electrical system', none: 'The private catalogue register is not part of this build, so the products explorer has nothing to show here.', req: 'Site', zone: 'Zone', gas: 'Gas', t: 'Temp.', any: 'any', back: 'Back',
    learnH: 'Read from the catalogue drawings and photos: how it is built', learnFrom: 'From', pg: 'p.', photoOf: 'Catalogue photo',
    v3: '3D', v2: 'Map', vd: 'Drawing', stdP: 'Standard project', rfqP: 'Project from the RFQ', stdBack: 'Back to the standard project', openP: 'Open this product',
    n1: 'The standard project: one catalogue range per stage, each sized from its catalogue drawing. Tap a part, then open its product. Build a project on the RFQ page and this window shows the stages it covers.',
    n2: 'Every range of this stage that has a catalogue-sized model. Tap a part to see what it is and open its product.', no3: 'No catalogue-sized 3D model for this stage yet: shown as a map.',
    hint1: 'Follow the power from the supply to the field: tap a stage.', hint2: 'Tap a catalogue range to open it.', hint3: 'Try the sizes and options below: the code, picture and 3D follow. The RFQ itself is on the RFQ page.',
    ov: 'Overview', ask: 'Ask', deep: 'In depth', rfq1: 'Project RFQ: the whole inquiry', cfgH: 'Try the sizes and options: the 3D and the code follow', rfqOne: 'The RFQ, for a whole project or a single item, is in one place: the RFQ section, with the live 3D window at its top.', rfqGo: 'Open the RFQ', rfq2: 'Stage RFQ', rfq3: 'Product RFQ', ranges: 'catalogue ranges', models: 'catalogue models', noCat: 'Named in the system map; no catalogue for it in the set provided',
    fromRfq: 'From the project RFQ', noRfq: 'No project RFQ read yet: upload it in the project RFQ on the first layer, or build the list here.', add: 'Add to the stage RFQ', added: 'Added', copy: 'Copy the list', copied: 'Copied', qty: 'Qty', code: 'Order code', fits: 'Fits the site', nofit: 'Does not fit the site', unk: 'Pages do not say: confirm',
    noModels: 'The catalogue pages provided list this range without model designations or an ordering key: quote it from the catalogue page and confirm the code.', src: 'Source', marking: 'Marking', where: 'Where it sits', stage: 'Stage', group: 'Group', ambient: 'Ambient', dust: 'Dust', nec: 'NEC listing',
    end: 'End equipment: not an Ex product here; it sets what the feeder needs', open: 'Open →', setReq: 'Set the site zone, gas group and temperature class above: every card then shows whether its catalogue marking fits.', pick: '— pick —', rows: 'lines', cfm: 'confirm' },
  ar: { sys: 'المنظومة الكهربائية', none: 'سجل الكتالوج الخاص ليس جزءًا من هذه النسخة، فلا يعرض مستكشف المنتجات شيئًا هنا.', req: 'الموقع', zone: 'المنطقة', gas: 'الغاز', t: 'الحرارة', any: 'أي', back: 'رجوع',
    learnH: 'مقروء من رسومات الكتالوج وصوره: كيف يُبنى', learnFrom: 'من', pg: 'ص', photoOf: 'صورة الكتالوج',
    v3: 'ثلاثي الأبعاد', v2: 'خريطة', vd: 'رسم', stdP: 'المشروع القياسي', rfqP: 'المشروع من طلب العرض', stdBack: 'العودة إلى المشروع القياسي', openP: 'افتح هذا المنتج',
    n1: 'المشروع القياسي: مجموعة كتالوج واحدة لكل مرحلة، بمقاس من رسم الكتالوج. انقر جزءًا ثم افتح منتجه. أنشئ مشروعًا في صفحة طلب العرض فتعرض هذه النافذة المراحل التي يغطيها.',
    n2: 'كل مجموعة في هذه المرحلة لها نموذج بمقاس الكتالوج. انقر جزءًا لترى ما هو وافتح منتجه.', no3: 'لا نموذج ثلاثي الأبعاد بمقاس الكتالوج لهذه المرحلة بعد: تُعرض كخريطة.',
    hint1: 'تتبّع الطاقة من التغذية إلى الموقع: اختر مرحلة.', hint2: 'اختر مجموعة منتجات من الكتالوج لتفتحها.', hint3: 'جرّب المقاسات والخيارات بالأسفل: يتبعها الرمز والصورة والمجسم. أما طلب العرض نفسه ففي صفحة طلب العرض.',
    ov: 'نظرة عامة', ask: 'اسأل', deep: 'بعمق', rfq1: 'طلب المشروع: الطلب كاملًا', cfgH: 'جرّب المقاسات والخيارات: يتبعها النموذج والرمز', rfqOne: 'طلب العرض، لمشروع كامل أو لبند واحد، في مكان واحد: قسم طلب العرض مع نافذة ثلاثية الأبعاد حية في أعلاه.', rfqGo: 'افتح طلب العرض', rfq2: 'طلب المرحلة', rfq3: 'طلب المنتج', ranges: 'مجموعات في الكتالوج', models: 'موديلات في الكتالوج', noCat: 'مذكور في خريطة المنظومة؛ لا كتالوج له في المجموعة المتوفرة',
    fromRfq: 'من طلب المشروع', noRfq: 'لم يُقرأ طلب المشروع بعد: ارفعه في طلب المشروع في الطبقة الأولى، أو ابنِ القائمة هنا.', add: 'أضف إلى طلب المرحلة', added: 'أضيف', copy: 'انسخ القائمة', copied: 'نُسخت', qty: 'الكمية', code: 'رمز الطلب', fits: 'يناسب الموقع', nofit: 'لا يناسب الموقع', unk: 'الصفحات لا تذكر: للتأكيد',
    noModels: 'صفحات الكتالوج المتوفرة تذكر هذه المجموعة دون تسميات موديلات أو مفتاح طلب: سعّرها من صفحة الكتالوج وأكّد الرمز.', src: 'المصدر', marking: 'العلامة', where: 'موقعه في المنظومة', stage: 'المرحلة', group: 'المجموعة', ambient: 'حرارة المحيط', dust: 'الغبار', nec: 'إدراج NEC',
    end: 'المعدات النهائية: ليست منتج Ex هنا؛ لكنها تحدد ما يحتاجه المغذي', open: 'افتح ←', setReq: 'حدّد منطقة الموقع ومجموعة الغاز وفئة الحرارة بالأعلى: تُظهر كل بطاقة عندها هل تناسب علامتها في الكتالوج.', pick: '— اختر —', rows: 'بنود', cfm: 'للتأكيد' },
}

export default function ProductExplorer() {
  const { lang } = useLang()
  const ar = lang === 'ar', t = TT[lang], T = (x: Tx) => (ar ? x[1] : x[0])
  const data = useData()
  const lib = useLib() as Lib | null | undefined
  const S = useSizes()
  const q0 = useMemo(hashQuery, [])
  const [st, setSt] = useState<string | null>(q0.get('st'))
  const [pr, setPr] = useState<string | null>(q0.get('p'))
  const [grp, setGrp] = useState<string | null>(q0.get('g'))
  // a category page (cg = 'c-<first group>') or one of its groups (cg = group id) between the stage and the product
  const [cg, setCg] = useState<string | null>(q0.get('cg'))
  const [req, setReq] = useState<Req>({ zone: '', gas: '', t: '' })
  const [subtitle, setSubtitle] = useState('')
  const [barHost, setBarHost] = useState<HTMLDivElement | null>(null)
  const [liveHost, setLiveHost] = useState<HTMLDivElement | null>(null)
  // the part tapped in the product's 3D window: the three layers then follow it
  const [el, setEl] = useState<El | null>(null)
  useEffect(() => { setEl(null) }, [pr])
  const [rows] = useState<Record<string, Row[]>>({}) // lines now live in the one RFQ section
  const [cfg, setCfg] = useState<Record<string, ExSel | null>>({})
  const [sz, setSz] = useState<Record<string, SizeSel | null>>({})
  const [rfqTick, setRfqTick] = useState(0)
  useEffect(() => { const f = () => setRfqTick(x => x + 1); window.addEventListener(RFQ_EVENT, f); return () => window.removeEventListener(RFQ_EVENT, f) }, [])
  const rfq = useMemo(() => rfqItems('ex').concat(rfqItems('eto')), [rfqTick]) // eslint-disable-line react-hooks/exhaustive-deps
  const rfqBy = useMemo(() => { const o: Record<string, typeof rfq> = {}; rfq.forEach(i => { const s = stageOfRfq(`${i.family} ${i.title}`); if (s) (o[s] ??= []).push(i) }); return o }, [rfq])

  // resolve every reference in the tree once: name, models, pictures, marking
  const prods = useMemo(() => {
    const out: Record<string, Prod> = {}
    if (!data) return out
    const items: Record<string, LItem> = {}
    for (const k of KINDS) for (const s of data.lists[k]?.sections ?? []) for (const it of s.items) items[`${k}:${it.id}`] = it
    const famName = (id: string) => lib?.fams.find(f => f.id === id)?.name ?? id
    const famStd = (id: string) => lib?.fams.find(f => f.id === id)?.std ?? data.marks[id]?.std ?? ''
    for (const s of data.tree.stages) for (const g of s.g) for (const ref of g.refs) {
      if (out[ref]) continue
      if (ref.startsWith('f:')) {
        const id = ref.slice(2), m = data.marks[id] ?? {}
        const pics = (lib?.imgs ?? []).filter(i => i.fam === id && i.k === 'pho').slice(0, 8).map(i => i.cut ?? i.pk)
        out[ref] = { ref, name: famName(id), std: famStd(id), models: [], pics, fam: id, m, mFrom: m.zones || m.gas || m.nec ? 'fam' : 'none', docs: [m.src].filter(Boolean).join(' · ') }
      } else {
        const it = items[ref]; if (!it) continue
        const [file, item] = ref.split(':') as [LibKind, string]
        const fam = data.tree.i2f[ref]
        const own = data.marks._items?.[ref] ?? {}
        const hasOwn = !!(own.zones || own.gas || own.nec || own.acc || own.note)
        const m = hasOwn ? own : fam && data.marks[fam] ? data.marks[fam] : own
        const pics = it.imgs.filter((i: LImg) => i.k === 'pho').map((i: LImg) => i.cut ?? i.src)
        const pages = [...new Set(it.imgs.map((i: LImg) => `${i.doc} p.${i.page}`))].slice(0, 4).join(', ')
        out[ref] = { ref, name: it.name, std: it.std, models: it.models, pics, fam, file, item, m, mFrom: hasOwn ? 'own' : m.zones || m.gas || m.nec ? 'fam' : 'none', docs: [m.src, pages].filter(Boolean).join(' · ') }
      }
    }
    return out
  }, [data, lib])
  useEffect(() => { if (data) setKnown(data.tree.stages.map(s => s.id), Object.keys(prods)) }, [data, prods])

  const stage = data?.tree.stages.find(s => s.id === st) ?? null
  const P = pr ? prods[pr] ?? null : null
  const blocks = (s: Stage) => s.g.reduce<{ key: string; cat?: Tx; gs: Grp[] }[]>((a, g) => {
    const last = a[a.length - 1]
    if (g.cat && last?.cat && last.cat[0] === g.cat[0]) last.gs.push(g); else a.push({ key: g.cat ? 'c-' + g.id : g.id, cat: g.cat, gs: [g] })
    return a
  }, [])
  const grpOf = (ref: string, s = stage) => s?.g.find(g => g.refs.includes(ref)) ?? null
  const pStage = P && !stage ? data?.tree.stages.find(s => s.g.some(g => g.refs.includes(P.ref))) ?? null : stage
  const G = P ? grpOf(P.ref, pStage) : null
  const layer = P ? 3 : stage ? 2 : 1
  const go = (s: string | null, p: string | null = null, c: string | null = null) => { setSt(s); setPr(p); setCg(c); setSubtitle(''); setTimeout(() => document.querySelector('.tx.px .crumbs')?.scrollIntoView({ block: 'start' }), 40) }
  // the category block on screen (stage › category › group), and for a product the category its group belongs to
  const blkOf = (s: Stage | null, id: string | null) => s && id ? blocks(s).find(b => b.cat && (b.key === id || b.gs.some(g => g.id === id))) ?? null : null
  const blk = !P ? blkOf(stage, cg) : null
  const CG = blk && cg !== blk.key ? blk.gs.find(g => g.id === cg) ?? null : null
  const pBlk = P && G?.cat ? blkOf(pStage, G.id) : null
  const catTx = (s: Stage | null, b: { key: string } | null) => s && b ? CAT_TX[`${s.id}.${b.key}`] : undefined
  const navFirst = useRef(true)
  useEffect(() => { syncQuery({ g: st || pr ? null : grp, st: pr ? null : st, p: pr, cg: pr ? null : cg }, navFirst.current); navFirst.current = false }, [st, pr, grp, cg])

  // ---- the 3D window: products from their catalogue-sized models, laid out as a project (layer 1) or a stage (layer 2)
  const [ld, setLd] = useState<LDims | null | undefined>(undefined)
  useEffect(() => { let on = true; loadLd().then(x => { if (on) setLd(x) }); return () => { on = false } }, [])
  const dzs = useDesign()
  const [wmode, setWmode] = useState<'3d' | '2d'>('3d')
  const [cadHost, setCadHost] = useState<HTMLDivElement | null>(null), [cadPick, setCadPick] = useState<string | null>(null)
  const [useRfq, setUseRfq] = useState(true)
  // a product's photo-read look: its own entry first, then its family's
  const lookOf = (p: Prod) => dzs[p.ref]?.look ?? (p.fam ? dzs[p.fam]?.look : undefined)
  const modelOf = (p: Prod): { parts: Part[]; pn: string } | null => {
    try {
      const sfx = sizeFam(p)
      if (sfx && S) { const r = firstRow(sfx, p); return r ? { parts: buildSized(S[sfx], r), pn: r.pns[0] ?? '' } : null }
      const m = p.models[0] ?? '', pn = m.includes(': ') ? m.slice(0, m.indexOf(': ')).trim() : m.trim()
      const parts = (p.fam ? partsFor(ldPick(ld, p.fam, pn, m), lib?.text[p.fam], 0, p.name, dzs[p.fam]) : null) ?? lookParts(lookOf(p), p.name.split(/[:(]/)[0].trim())
      return parts ? { parts, pn } : null
    } catch { return null }
  }
  const grpOfProd = (key: string, p: Prod): ExGroup | null => { const m = modelOf(p); return m ? { key, name: m.pn ? `${p.name.split(/[:(]/)[0].trim()} (${m.pn})` : p.name, pn: m.pn, parts: m.parts } : null }
  const hasRfq = !!data && data.tree.stages.some(s => rfqBy[s.id]?.length)
  const projParts = useMemo(() => {
    if (!data || layer !== 1) return null
    const list = data.tree.stages.filter(s => !(useRfq && hasRfq) || rfqBy[s.id]?.length)
    const gs = list.map(s => { for (const g of s.g) for (const r of g.refs) { const p = prods[r]; const x = p && grpOfProd(s.id + '|' + r, p); if (x) return x } return null }).filter(Boolean) as ExGroup[]
    return gs.length ? layoutGroups(gs, 4, dzs.rack?.rack) : null
  }, [data, layer, ld, lib, S, prods, useRfq, hasRfq, rfqBy, dzs]) // eslint-disable-line react-hooks/exhaustive-deps
  const stageParts = useMemo(() => {
    if (!stage) return null
    const seen = new Set<string>(), gs: ExGroup[] = []
    for (const g of stage.g) for (const r of g.refs) { const p = prods[r]; if (!p || seen.has(r) || gs.length >= 8) continue; seen.add(r); const x = grpOfProd(r, p); if (x) gs.push(x) }
    return gs.length ? layoutGroups(gs, 4, dzs.rack?.rack) : null
  }, [stage, ld, lib, S, prods, dzs]) // eslint-disable-line react-hooks/exhaustive-deps
  // what the catalogue drawings taught, listed under the window with the drawings it came from
  const learned = (dz?: Design) => dz ? <details className="dz-learn" open><summary>{t.learnH}</summary><ul>{dz.learned.map((x, i) => <li key={i}>{T(x)}</li>)}</ul><small>{t.learnFrom}: {dz.from.map(f => `${f[1]} (${t.pg} ${f[2]})`).join(' · ')}</small></details> : null
  const openNode = (node: string) => { const k = node.split(SEP)[0]; if (k.includes('|')) { const [sid, r] = k.split('|'); go(sid, r) } else if (stage) go(stage.id, k) }
  const back = () => (P ? go(pStage?.id ?? null, null, pBlk ? G!.id : null) : CG && blk ? go(stage!.id, null, blk.key) : blk ? go(stage!.id) : go(null))

  const range = (refs: string[]) => {
    const ms = refs.map(r => prods[r]?.m).filter(Boolean) as Mark[]
    const zones = [...new Set(ms.flatMap(m => m.zones ?? []))].sort((a, b) => +a - +b)
    const gas = ms.map(gasMax).filter(Boolean).reduce((a, g) => (GR[g] > GR[a] ? g : a), '')
    const ts = ms.map(m => tNum(m.t)).filter(Boolean)
    const nec = ms.some(m => m.nec)
    return { zones, gas, t: ts.length ? (Math.min(...ts) === Math.max(...ts) ? `T${ts[0]}` : `T${Math.min(...ts)}–T${Math.max(...ts)}`) : '', nec }
  }
  const rangeBadge = (refs: string[]) => { const r = range(refs); return r.zones.length || r.gas ? <span className="vc-zone">{r.zones.length > 0 && <i className={zoneCls(r.zones)}>{ar ? 'المنطقة ' : 'Zone '}{r.zones.join(' · ')}</i>}{r.gas && <em>{ar ? 'حتى ' : 'up to '}{r.gas}{r.t ? ' · ' + r.t : ''}</em>}{r.nec && <em className="px-nec">+ NEC</em>}</span> : null }
  const fit = (m: Mark) => { if (m.acc) return null
    if (m.note && !m.zones && !m.gas && !m.nec) return <span className="px-fit ?">{ar ? 'غير Ex بذاته: داخل غلاف Ex أو منطقة آمنة' : 'Not Ex on its own: inside an Ex enclosure or a safe area'}</span>
    const f = suits(m, req); return f === '?' && !req.zone && !req.gas && !req.t ? null : <span className={'px-fit ' + f}>{f === 'ok' ? '✓ ' + t.fits : f === 'no' ? '✗ ' + t.nofit : '? ' + t.unk}</span> }

  // ---- catalogue context for the teacher and the in-depth chapters
  const famText = P?.fam ? lib?.text[P.fam] : undefined
  const ovE = useOv(P?.ref)
  const okeys = useOKeys()
  const oKey: OKey | null = P ? okeys?.[P.ref] ?? (famText?.key ? { ...famText.key } : null) : null
  const eType = P ? typeOf(pStage?.id, G?.id) : null
  const [jump, setJump] = useState<{ id: string; n: number } | undefined>(undefined)
  const ctx = useMemo(() => {
    if (!data) return ''
    const mk = (p: Prod) => `${p.ref} = ${p.name} [${p.std}] marking: ${p.m.mark ?? '-'}${p.m.dust ? '; ' + p.m.dust : ''}${p.m.nec ? '; ' + p.m.nec : ''}${p.m.zones ? '; zones ' + p.m.zones.join('/') : ''}${p.m.t ? '; ' + p.m.t : ''}${p.m.amb ? '; ambient ' + p.m.amb : ''}; models ${p.models.length}; source ${p.docs || '-'}`
    if (P) return [`PRODUCT ${mk(P)}`, famText?.sum && `Summary: ${famText.sum}`, famText?.where && `Where used: ${famText.where}`, famText?.cert && `Certification: ${famText.cert}`, famText?.note && `Note: ${famText.note}`,
      famText?.key && `Ordering key example ${famText.key.ex} (source ${famText.key.src}): ${famText.key.segs.map(s => `${s.c} = ${s.t}${s.o.length ? ' [' + s.o.map(o => o.join(': ')).join('; ') + ']' : ''}`).join(' | ')}`,
      famText?.data?.length && `Data: ${famText.data.map(d => d.join(' ')).join('; ')}`, P.models.length && `Models: ${P.models.slice(0, 30).join('; ')}`,
      pStage && `Stage ${pStage.id} = ${pStage.n[0]}; group ${G?.n[0] ?? ''}`].filter(Boolean).join('\n')
    if (blk && stage) return [`STAGE ${stage.id} = ${stage.n[0]}`, `CATEGORY ${blk.cat![0]}${CG ? ' › ' + (CG.sw ?? CG.n)[0] : ' (its groups: ' + blk.gs.map(g => (g.sw ?? g.n)[0]).join(', ') + ')'}`, catTx(stage, blk) && !CG ? `About the category: ${catTx(stage, blk)!.d[0]} ${catTx(stage, blk)!.how[0]}` : '',
      ...(CG ? [CG] : blk.gs).map(g => `GROUP ${g.n[0]}:\n${g.refs.map(r => prods[r]).filter(Boolean).map(p => '  ' + mk(p!)).join('\n')}`)].filter(Boolean).join('\n')
    if (stage) return [`STAGE ${stage.id} = ${stage.n[0]}`, ...stage.g.map(g => `GROUP ${g.n[0]}:\n${g.refs.map(r => prods[r]).filter(Boolean).map(p => '  ' + mk(p!)).join('\n')}${g.more.length ? '\n  named without a catalogue here: ' + g.more.join(', ') : ''}`)].join('\n')
    return 'SYSTEM STAGES (ids): ' + data.tree.stages.map(s => `${s.id} = ${s.n[0]} (${s.g.map(g => g.n[0]).join(', ')})`).join('; ')
  }, [data, P, stage, prods, famText, pStage, G, blk, CG]) // eslint-disable-line react-hooks/exhaustive-deps

  const chapters = useMemo<DeepChapter[] | null>(() => {
    if (!data) return null
    const ch = (id: string, tt: Tx, lead: Tx, p: Tx[], ex: Tx, rows?: [Tx, Tx][], cite?: string, confirm?: boolean): DeepChapter => ({ id, track: 'ex', t: tt, lead, p, ex, src: [], cite: cite ?? (ar ? 'سجل الكتالوج الخاص' : 'the private catalogue register'), confirm, ...(rows?.length ? { facts: { h: [['Item', 'البند'], ['Catalogue', 'الكتالوج']], rows } } : {}) })
    const same = (s: string): Tx => [s, s]
    const mline = (p: Prod): Tx => { const s = [p.m.mark, p.m.dust, p.m.nec].filter(Boolean).join(' · ') || (ar ? 'لا علامة Ex في الصفحات المتوفرة' : 'no Ex marking in the pages provided'); return [s, s] }
    if (P) {
      const out: DeepChapter[] = []
      const tx = famText
      out.push(ch('p-what', ['What it is and where it is used', 'ما هو وأين يُستخدم'], same(tx?.sum ?? P.name), [tx?.where ? same(tx.where) : null, G && GROUP_TX[`${pStage!.id}.${G.id}`] ? GROUP_TX[`${pStage!.id}.${G.id}`].d : null].filter(Boolean) as Tx[],
        G && GROUP_TX[`${pStage!.id}.${G.id}`] ? GROUP_TX[`${pStage!.id}.${G.id}`].how : same(P.name), [[['Range', 'المجموعة'], same(P.name)], [['Standard', 'المعيار'], same(P.std)]], P.docs))
      if (pStage) out.push(ch('p-sys', ['Where it sits in the system', 'موقعه في المنظومة'], STAGE_TX[pStage.id]?.d ?? pStage.n, [STAGE_TX[pStage.id]?.role, STAGE_TX[pStage.id]?.next].filter(Boolean) as Tx[], STAGE_TX[pStage.id]?.role ?? pStage.n, [[['Stage', 'المرحلة'], pStage.n], ...(G ? [[['Group', 'المجموعة'], G.n] as [Tx, Tx]] : [])]))
      const cons: Tx[] = [tx?.note, tx?.mat && `Material: ${tx.mat}`].filter(Boolean).map(s => same(s as string))
      const crow: [Tx, Tx][] = [...(tx?.comps ?? []).map(c => [same(c[0]), same(c[1])] as [Tx, Tx]), ...(tx?.data ?? []).map(d => [same(d[0]), same(`${d[1]} ${d[2]}`)] as [Tx, Tx])]
      if (cons.length || crow.length) out.push(ch('p-build', ['Construction and components', 'التركيب والمكونات'], cons[0] ?? same(P.name), cons.slice(1), ['Check every component against the range\'s certificate: only certified parts keep the marking.', 'تحقق من كل مكوّن مقابل شهادة المجموعة: القطع المعتمدة فقط تحافظ على العلامة.'], crow.slice(0, 18), tx?.dsrc ?? P.docs))
      const sf = sizeFam(P), sfam = sf && S ? S[sf] : null
      const drow: [Tx, Tx][] = sfam ? sfam.sizes.slice(0, 16).map(r => [same(r.id), same(`${r.w} × ${r.h} × ${r.d} mm${r.pns[0] ? ' · ' + r.pns[0] : ''}`)] as [Tx, Tx])
        : tx?.dims?.length ? tx.dims.slice(0, 16).map(d => [same(d[0]), same(`${d[1]} × ${d[2]} × ${d[3]} mm`)] as [Tx, Tx]) : P.models.slice(0, 16).map(m => [same(m.split(': ')[0]), same(m.split(': ').slice(1).join(': ') || '—')] as [Tx, Tx])
      if (drow.length) out.push(ch('p-sizes', sfam || tx?.dims?.length ? ['Sizes from the catalogue', 'المقاسات من الكتالوج'] : ['Models in the catalogue', 'الموديلات في الكتالوج'], same(`${sfam ? sfam.sizes.length : tx?.dims?.length ?? P.models.length} ${sfam || tx?.dims?.length ? 'catalogue sizes' : 'catalogue models'}`), [], ['Quote the exact catalogue code; a size that is not listed is a special and is confirmed with the factory.', 'سعّر بالرمز الدقيق من الكتالوج؛ المقاس غير المدرج خاص ويُؤكد مع المصنع.'], drow, sfam?.dsrc ?? P.docs))
      const mrows: [Tx, Tx][] = [[['Gas marking', 'علامة الغاز'], same(P.m.mark ?? '—')], ...(P.m.dust ? [[['Dust marking', 'علامة الغبار'], same(P.m.dust)] as [Tx, Tx]] : []), ...(P.m.nec ? [[['NEC listing', 'إدراج NEC'], same(P.m.nec)] as [Tx, Tx]] : []), ...(P.m.necd ? [[['NEC dust listing', 'إدراج NEC للغبار'], same(P.m.necd)] as [Tx, Tx]] : []),
        [['Zones', 'المناطق'], same(P.m.zones?.join(', ') ?? '—')], [['Temperature class', 'فئة الحرارة'], same(P.m.t ?? '—')], ...(P.m.amb ? [[['Ambient', 'حرارة المحيط'], same(P.m.amb)] as [Tx, Tx]] : [])]
      out.push(ch('p-mark', ['Marking, zones and temperature class', 'العلامة والمناطق وفئة الحرارة'], mline(P), [tx?.cert ? same(tx.cert) : null, P.mFrom === 'fam' ? (['The marking shown is the family\'s, from its catalogue pages: confirm it for this exact model.', 'العلامة المعروضة هي علامة العائلة من صفحات كتالوجها: أكّدها لهذا الموديل بالتحديد.'] as Tx) : null,
        P.m.bymodel || P.m.necby ? (['The rating differs between the models of this range: check it for the exact model.', 'تختلف العلامة بين موديلات هذه المجموعة: تحقق منها للموديل المحدد.'] as Tx) : null, P.m.typo ? (['The catalogue text also reads ' + P.m.typo + ', which looks like a printing error: confirm against the certificate.', 'نص الكتالوج يقرأ أيضًا ' + P.m.typo + '، ويبدو خطأ طباعيًا: أكّده مقابل الشهادة.'] as Tx) : null].filter(Boolean) as Tx[],
        ['Match the zone, the gas group and the temperature class to the area classification drawing before quoting.', 'طابق المنطقة ومجموعة الغاز وفئة الحرارة مع مخطط تصنيف المناطق قبل التسعير.'], mrows, [P.m.src].filter(Boolean).join(' · ') || P.docs, true))
// the ordering key now lives in Part 1 (the ordering-code tool and its characteristics)
      if (G && GROUP_TX[`${pStage!.id}.${G.id}`]) { const gt = GROUP_TX[`${pStage!.id}.${G.id}`]; out.push(ch('p-pick', ['How to select it from an inquiry', 'كيف تختاره من الطلب'], gt.pick[0], gt.pick.slice(1), gt.how, gt.pick.map((x, i) => [[`${i + 1}`, `${i + 1}`], x] as [Tx, Tx]), undefined, gt.cf)) }
      const toDeep = (q: string) => { ask(q); document.querySelector('.px-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
      const eng = engChapters({ ar, track: 'ex', type: eType, key: oKey,
        code: k => <Suspense fallback={<p className="note">…</p>}><OrderCode k={k} type={eType} lang={lang} onChar={id => setJump(j => ({ id, n: (j?.n ?? 0) + 1 }))} onAsk={toDeep} /></Suspense>,
        noKey: ['This range is ordered by the catalogue number of each model: pick the row that fits the application.', 'تُطلب هذه المجموعة بالرقم الكتالوجي لكل موديل: اختر الصف الذي يناسب التطبيق.'], only: charsFor(pStage?.id, G?.id), models: sfam ? sfam.sizes.flatMap(r => r.pns.map(pn => { const [c, n] = pn.split(/\s*\((.*)\)\s*$/); return n ? `${c}: ${r.id} · ${r.w} × ${r.h} mm, ${n}` : `${pn}: ${r.id} · ${r.w} × ${r.h} × ${r.d} mm` })) : P.models })
      const certs = (oKey?.data ?? []).filter(d => /cert|iecex|atex|ul\b|csa/i.test(d[0] + ' ' + d[1])).map(d => [d[0], d[1]] as [string, string])
      const docs = docsChapter('ex', [[ar ? 'صفحات الكتالوج' : 'Catalogue pages', P.docs || '—'], ...(oKey ? [[ar ? 'جدول الطلب' : 'Ordering table', oKey.src] as [string, string]] : []), [ar ? 'المعيار' : 'Standard', P.std || '—'], ...(P.m.src ? [[ar ? 'مصدر العلامة' : 'Marking from', P.m.src] as [string, string]] : []), ...certs], P.docs)
      // the overview step already says what it is and where it sits: In depth goes into the details
      const by = (id: string) => out.filter(c => c.id === id)
      // the product explained: the engineering in brief of its type, and the catalogue's own summary of the range
      const expl: DeepChapter[] = []
      if (eType) expl.push({ ...ch('p-eng', ['The engineering in brief', 'نظرة هندسية'], eType.purpose, [], ['', '']), cite: ar ? 'معرفة الأكاديمية الهندسية' : 'the academy\'s engineering notes', node: <EngOverview ty={eType} ar={ar} /> })
      const what = by('p-what')[0]
      if (what && tx?.sum) expl.push({ ...what, t: ['What the catalogue says about the range', 'ما يقوله الكتالوج عن المجموعة'] })
      return [...expl, ...eng.p1, ...eng.p2, ...by('p-mark'), ...eng.p3, ...by('p-build'), ...by('p-sizes'), ...by('p-pick'), docs]
    }
    const grpCh = (stage: Stage, g: Grp) => {
      const gt = GROUP_TX[`${stage.id}.${g.id}`]
      const ps = g.refs.map(r => prods[r]).filter(Boolean) as Prod[]
      return ch('g-' + g.id, g.n, gt?.d ?? g.n, [gt?.how, ...ps.slice(0, 6).map(p => [`${p.name}: ${mline(p)[0]}; ${p.models.length} ${t.models}.`, `${p.name}: ${mline(p)[1]}؛ ${p.models.length} ${TT.ar.models}.`] as Tx)].filter(Boolean) as Tx[],
        gt?.pick.map(x => x).reduce<Tx>((a, x) => [a[0] + (a[0] ? ' ' : '') + x[0] + '.', a[1] + (a[1] ? ' ' : '') + x[1] + '.'], ['', '']) ?? g.n,
        [...ps.map(p => [same(p.name), mline(p)] as [Tx, Tx]), ...g.more.map(n => [same(n), [TT.en.noCat, TT.ar.noCat]] as [Tx, Tx]), ...g.items.map(x => [x, [TT.en.end, TT.ar.end]] as [Tx, Tx])], undefined, gt?.cf)
    }
    if (blk && stage && CG) {
      // one group of a category: each range in it, then how to select from an inquiry
      const gt = GROUP_TX[`${stage.id}.${CG.id}`]
      const out = (CG.refs.map(r => prods[r]).filter(Boolean) as Prod[]).map(p => { const tx = p.fam ? lib?.text[p.fam] : undefined
        return ch('gp-' + p.ref.replace(/\W/g, '-'), same(p.name), tx?.sum ? same(tx.sum) : mline(p), [tx?.where ? same(tx.where) : null, tx?.cert ? same(tx.cert) : null].filter(Boolean) as Tx[], mline(p),
          [[['Marking', 'العلامة'], mline(p)], [['Standard', 'المعيار'], same(p.std || '—')], [['Models in the catalogue', 'الموديلات في الكتالوج'], same(String(p.models.length || '—'))]], p.docs || undefined, p.mFrom !== 'own') })
      if (gt) out.push(ch('g-pick', ['How to select from an inquiry', 'كيف تختار من الطلب'], gt.pick[0], gt.pick.slice(1), gt.how, gt.pick.map((x, i) => [[`${i + 1}`, `${i + 1}`], x] as [Tx, Tx]), undefined, gt.cf))
      return out
    }
    if (blk && stage) {
      // the category: the families side by side, then each group
      const ct = catTx(stage, blk)
      return [...(ct ? [ch('c-cmp', [`${T(blk.gs.filter(g => g.sw).map(g => g.sw!)[0] ?? ['', ''])} and ${T(blk.gs.filter(g => g.sw).map(g => g.sw!)[1] ?? ['', ''])} side by side`, `${T(blk.gs.filter(g => g.sw).map(g => g.sw!)[0] ?? ['', ''])} و${T(blk.gs.filter(g => g.sw).map(g => g.sw!)[1] ?? ['', ''])} جنبًا إلى جنب`], ct.d, [ct.how], ct.check[0],
        ct.cmp.map(x => [x[0], [`IEC: ${x[1][0]} · NEC: ${x[2][0]}`, `IEC: ${x[1][1]} · NEC: ${x[2][1]}`]] as [Tx, Tx]), undefined, true)] : []), ...blk.gs.map(g => grpCh(stage, g))]
    }
    if (stage) return stage.g.map(g => grpCh(stage, g))
    return data.tree.stages.map(s => { const x = STAGE_TX[s.id]; return ch('s-' + s.id, s.n, x?.d ?? s.n, [x?.role, x?.next, ...(x?.check ?? [])].filter(Boolean) as Tx[], x?.check[0] ?? s.n, s.g.map(g => [g.n, same(`${g.refs.length} ${t.ranges}${g.more.length ? ` + ${g.more.length}` : ''}`)] as [Tx, Tx])) })
  }, [data, P, stage, prods, famText, pStage, G, S, ar, t, oKey, eType, lang, blk, CG, lib]) // eslint-disable-line react-hooks/exhaustive-deps
  const parts = useMemo(() => {
    if (!chapters) return undefined
    const ids = chapters.map(c => c.id)
    if (layer === 1) return [{ n: ['Supply and boards', 'التغذية واللوحات'] as Tx, ids: ids.filter(i => /s-(inc|mcc|db)$/.test(i)) }, { n: ['The three feeders', 'المغذيات الثلاثة'] as Tx, ids: ids.filter(i => /s-(motor|light|power)$/.test(i)) }, { n: ['Signals and accessories', 'الإشارات والملحقات'] as Tx, ids: ids.filter(i => /s-(inst|acc)$/.test(i)) }].filter(p => p.ids.length)
    if (layer === 3) return [{ n: ['The product explained', 'شرح المنتج'] as Tx, ids: ids.filter(i => i === 'p-eng' || i === 'p-what') }, { n: ['Decode the part number', 'فك رقم القطعة'] as Tx, ids: ids.filter(i => i === 'e-code' || i.startsWith('e1-')) },
      { n: ['Protection and rating', 'الحماية والتقنين'] as Tx, ids: ids.filter(i => i.startsWith('e2-') || i === 'p-mark') },
      { n: ['Construction, sizes and selection', 'التركيب والمقاسات والاختيار'] as Tx, ids: ids.filter(i => i.startsWith('e3-') || ['p-build', 'p-sizes', 'p-pick', 'e-docs'].includes(i)) }].filter(p => p.ids.length)
    if (blk && CG) return [{ n: [`The ranges: ${(CG.sw ?? CG.n)[0]}`, `المجموعات: ${(CG.sw ?? CG.n)[1]}`] as Tx, ids: ids.filter(i => i.startsWith('gp-')) }, { n: ['Selection', 'الاختيار'] as Tx, ids: ids.filter(i => i === 'g-pick') }].filter(p => p.ids.length)
    if (blk) return [{ n: ['Side by side', 'جنبًا إلى جنب'] as Tx, ids: ids.filter(i => i === 'c-cmp') }, { n: ['The groups', 'المجموعات'] as Tx, ids: ids.filter(i => i.startsWith('g-')) }].filter(p => p.ids.length)
    const k = Math.ceil(ids.length / 3)
    return [0, 1, 2].map(i => ({ n: (stage?.g[i * k] ? stage.g[i * k].n : ['', '']) as Tx, ids: ids.slice(i * k, i * k + k) })).filter(p => p.ids.length)
  }, [chapters, layer, stage, blk, CG])

  // the size row a product opens on: its own series first (GHG 74 inside the GHG 7 table), else the first row
  function firstRow(sfx: string, p: Prod) { const rows = S?.[sfx]?.sizes ?? []; const k = (p.item ?? p.fam ?? '').toLowerCase(); return rows.find(r => r.id.replace(/\s/g, '').toLowerCase().startsWith(k)) ?? rows[0] ?? null }
  function sizeFam(p: Prod): string | null {
    if (!S) return null
    const c = [p.fam, p.item, ...(p.item === 'ghg60' ? ['ghg600', 'ghg600m'] : []), ...(p.item === 'ghg74' || p.fam === 'ghg74' ? ['ghg7'] : [])].filter(Boolean) as string[]
    return c.find(x => S[x]) ?? null
  }

  const view: PView = { st: (P ? pStage?.id : st) ?? undefined, p: pr ?? undefined, cg: P ? undefined : blk ? cg ?? undefined : undefined }
  const applyView = useCallback((v: AnyView) => { const pv = pFromFocus(v.focus ?? []); setSt(pv.st ?? null); setPr(pv.p ?? null); setCg(pv.p ? null : pv.cg ?? null) }, [])
  const ask = (q: string) => setHandoff({ view: { product: 'exprod', focus: pToFocus(view) }, question: q, context: '' })
  // the structured Overview: open an In depth chapter, or ask about one answer
  const readDeep = (id: string) => { setJump(j => ({ id, n: (j?.n ?? 0) + 1 })); const d = document.querySelectorAll('.fx-deep'); d[d.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const askOv = (q: string) => { ask(q); document.querySelector('.px-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const lecture = () => {
    if (!data) return []
    if (P) return [{ text: `${P.name}. ${famText?.sum ?? ''}`, view: { focus: pToFocus(view) } }, ...(famText?.where ? [{ text: famText.where, view: { focus: pToFocus(view) } }] : []), { text: `${t.marking}: ${[P.m.mark, P.m.dust, P.m.nec].filter(Boolean).join(', ') || '—'}.`, view: { focus: pToFocus(view) } }]
    if (blk && stage) { const f = { focus: pToFocus(view) }, gt = CG ? GROUP_TX[`${stage.id}.${CG.id}`] : undefined, ct = catTx(stage, blk)
      return CG ? [{ text: `${T(CG.n)}. ${T(gt?.d ?? ['', ''])}`, view: f }, ...(gt ? [{ text: T(gt.how), view: f }] : [])] : ct ? [{ text: T(ct.d), view: f }, { text: T(ct.how), view: f }] : [{ text: T(blk.cat!), view: f }] }
    if (stage) return [{ text: T(STAGE_TX[stage.id]?.d ?? stage.n), view: { focus: ['st:' + stage.id] } }, ...stage.g.filter(g => GROUP_TX[`${stage.id}.${g.id}`]).map(g => ({ text: `${T(g.n)}: ${T(GROUP_TX[`${stage.id}.${g.id}`].d)} ${T(GROUP_TX[`${stage.id}.${g.id}`].how)}`, view: { focus: ['st:' + stage.id] } }))]
    return data.tree.stages.map(s => ({ text: `${T(s.n)}: ${T(STAGE_TX[s.id]?.d ?? s.n)} ${T(STAGE_TX[s.id]?.next ?? ['', ''])}`, view: { focus: ['st:' + s.id] } }))
  }

  if (data === null) return <p className="note">{t.none}</p>
  if (!data) return <p className="note">…</p>
  const stages = data.tree.stages

  // ---- RFQ rows for a stage
  const sRows = (sid: string) => rows[sid] ?? []

  // ---- illustration windows
  const SystemSvg = () => {
    const box = (id: string, x: number, y: number, w: number, h: number, lab: string, sub?: string, onClick?: () => void, cls = '') => {
      const s = stages.find(z => z.id === id); const n = rfqBy[id]?.length ?? 0; const inRows = sRows(id).length
      return <g key={id + lab} className={'px-n ' + cls} role="button" tabIndex={0} onClick={onClick ?? (() => go(id))} onKeyDown={e => { if (e.key === 'Enter') (onClick ?? (() => go(id)))() }}>
        <rect x={x} y={y} width={w} height={h} rx={10} /><text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" className="px-nt">{lab}</text>
        {sub && <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className="px-ns">{sub}</text>}
        {(n > 0 || inRows > 0) && s && <g><circle cx={x + w - 4} cy={y + 4} r={11} className="px-badge" /><text x={x + w - 4} y={y + 8} textAnchor="middle" className="px-bt">{n + inRows}</text></g>}
      </g>
    }
    const S0 = (id: string) => stages.find(s => s.id === id)
    const gN = (sid: string, gid: string) => { const g = S0(sid)?.g.find(x => x.id === gid); return g ? T(g.n) : '' }
    const cut = (s: string, n = 30) => (s.length > n ? s.slice(0, n - 1) + '…' : s)
    const zr = (id: string) => { const s = S0(id); if (!s) return ''; const r = range(s.g.flatMap(g => g.refs)); return [r.zones.length ? (ar ? 'المنطقة ' : 'Zone ') + r.zones.join('/') : '', r.gas].filter(Boolean).join(' · ') }
    const col = [{ id: 'motor', x: 40, g: ['prot', 'jb', 'lcsI', 'end'] }, { id: 'light', x: 360, g: ['prot', 'jb', 'lin', 'em'] }, { id: 'power', x: 680, g: ['prot', 'jb', 'sock', 'sockn'] }]
    return <svg className="px-sys" viewBox="0 0 960 640" role="img" aria-label={t.sys}>
      <defs><marker id="pxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="px-ah" /></marker></defs>
      {[[480, 76, 480, 104], [480, 160, 480, 188], [480, 244, 480, 262]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} className="px-l" markerEnd="url(#pxa)" />)}
      <path d="M140,262 H820 M140,262 V286 M480,262 V286 M820,262 V286" className="px-l" fill="none" />
      {col.map(c => [0, 1, 2].map(i => <line key={c.id + i} x1={c.x + 100} y1={348 + i * 82} x2={c.x + 100} y2={366 + i * 82} className="px-l" markerEnd="url(#pxa)" />))}
      <line x1={680} y1={132} x2={582} y2={132} className="px-l dash" /><line x1={280} y1={132} x2={378} y2={132} className="px-l dash" />
      {box('inc', 380, 20, 200, 56, T(S0('inc')?.n ?? ['', '']), zr('inc'), undefined, 'main')}
      {box('mcc', 380, 104, 200, 56, cut(T(S0('mcc')?.n ?? ['', '']), 28), zr('mcc'), undefined, 'main')}
      {box('db', 380, 188, 200, 56, cut(T(S0('db')?.n ?? ['', '']), 28), zr('db'), undefined, 'main')}
      {box('acc', 60, 104, 220, 56, cut(T(S0('acc')?.n ?? ['', '']), 30), zr('acc'), undefined, 'side')}
      {box('inst', 680, 104, 220, 56, cut(T(S0('inst')?.n ?? ['', '']), 30), zr('inst'), undefined, 'side')}
      {col.map(c => <g key={c.id}>
        {box(c.id, c.x, 288, 200, 58, T(S0(c.id)?.n ?? ['', '']), zr(c.id), undefined, 'feed')}
        {c.g.slice(1).map((gid, i) => box(c.id, c.x + 10, 366 + i * 82, 180, 50, cut(gN(c.id, gid), 26), undefined, () => { if (S0(c.id)?.g.find(x => x.id === gid)?.cat) { go(c.id, null, gid); return } go(c.id); setTimeout(() => document.getElementById('pxg-' + c.id + '-' + gid)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60) }, gid === 'end' ? 'end' : 'sub'))}
      </g>)}
    </svg>
  }
  const StageIll = (s: Stage) => <div className="px-st">
    {s.g.map((g, i) => <div key={g.id} className="px-sc">
      <h5>{i + 1}. {T(g.n)}</h5>
      <div className="px-tiles">{g.refs.slice(0, 6).map(r => prods[r] && <button key={r} className={'px-tile' + (sRows(s.id).some(x => x.ref === r) ? ' on' : '') + (suits(prods[r].m, req) === 'no' ? ' dim' : '')} onClick={() => go(s.id, r)} title={prods[r].name}><Thumb e={prods[r].pics[0]} alt={prods[r].name} /><span>{prods[r].name.split(/[:(]/)[0]}</span></button>)}
        {g.refs.length > 6 && <span className="px-more">+{g.refs.length - 6}</span>}
        {g.items.map((x, j) => <span key={j} className="px-endq">{T(x)}</span>)}
      </div>
      {i < s.g.length - 1 && <span className="px-arr" aria-hidden="true">{ar ? '←' : '→'}</span>}
    </div>)}
  </div>
  const sf = P ? sizeFam(P) : null
  // the 3D Builds model(s) for this product: shown in the window, tools below it
  // families with more than one catalogue model: the window offers each one
  const cadKeys = P ? (P.item === 'ghg60' ? ['ghg600', 'ghg600m'] : P.fam && CAD_SET[P.fam] ? CAD_SET[P.fam] : sf && P.fam === sf ? [sf] : !sf && P.fam ? [P.fam] : []).filter(k => FAM_CAD[k]) : []
  const cad3 = cadPick && cadKeys.includes(cadPick) ? cadPick : cadKeys[0] ?? null
  const szv = P ? sz[P.ref] ?? null : null
  const szRow = sf && S && szv ? S[sf].sizes.find(r => r.id === szv.id) ?? null : null
  // the window shows the first catalogue size until the product RFQ picks one
  const winRow = szRow ?? (sf && S && P ? firstRow(sf, P) : null)
  const exv = P ? cfg[P.ref] ?? null : null
  const canKey = !!(P?.fam && lib?.text[P.fam]?.key?.segs?.length)
  const mode: 'size' | 'cfg' | 'none' = !P ? 'none' : sf ? 'size' : P.models.length || canKey ? 'cfg' : 'none'
  const pn = mode === 'size' ? szv?.pn ?? '' : mode === 'cfg' ? exv?.pn ?? '' : ''
  // the photo the shape was read from, shown in the window's corner
  const lookPic = (p: Prod) => {
    const f = (dzs[p.ref] ?? (p.fam ? dzs[p.fam] : undefined))?.from?.[0]
    const im = f && lib?.imgs.find(i => i.id === f[0])
    return im ? { e: (im.cut ?? im.pk) as Ent, cap: f[1], pg: f[2] } : p.pics[0] ? { e: p.pics[0], cap: '', pg: '' } : null
  }
  const lookNow = P && mode === 'none' ? lookParts(lookOf(P), P.name.split(/[:(]/)[0].trim()) : null
  const ProdIll = (p: Prod) => <div className="px-pi">
    <div className="px-plate"><b>{p.name}</b><ZoneBadge m={p.m} ar={ar} />{p.m.mark && <code>{p.m.mark}</code>}{p.m.dust && <code>{p.m.dust}</code>}{p.m.nec && <code>{p.m.nec}</code>}{pn && <span className="px-pn">{t.code}: <code className="pn">{pn}</code></span>}</div>
    {mode === 'size' && winRow && sf && S ? <Suspense fallback={<p className="note">…</p>}><Sized3D f={S[sf]} r={winRow} lang={lang} layout={szv?.layout} req={szv?.fill} db={szv?.db} lcs={szv?.lcs} table /></Suspense>
      : <div className="px-gal">{p.pics.slice(0, mode === 'cfg' || lookNow ? 0 : 6).map((e, i) => <Thumb key={i} e={e} alt={p.name} big={i === 0} />)}</div>}
    <div className="px-live" ref={setLiveHost}>{mode === 'none' && lookNow && <div className="exc-live">
      {lookPic(p) && <figure><Thumb e={lookPic(p)!.e} alt={p.name} /><figcaption>{t.photoOf}: {lookPic(p)!.cap} · {t.pg} {lookPic(p)!.pg}</figcaption></figure>}
      <div className="eat-3d"><Suspense fallback={<p className="note">…</p>}><PartsView3D parts={lookNow} fitKey={'lk' + p.ref} t={V3D_TX[lang]} list="table" /></Suspense></div></div>}</div>
  </div>

  // ---- cards
  const stageCard = (s: Stage, n: number) => <button key={s.id} className="vc-card px-card" style={{ ['--fc' as string]: s.feeder ? '#0c8599' : '#e8590c' }} onClick={() => go(s.id)}>
    <small className="px-k">{n + 1}</small><b>{T(s.n)}</b>
    {rangeBadge(s.g.flatMap(g => g.refs))}
    <span className="vc-ex">{s.g.map(g => <span key={g.id}><strong>{g.refs.length || '·'}</strong> {T(g.n)}</span>)}</span>
    {rfqBy[s.id]?.length ? <span className="vc-hi">{rfqBy[s.id].length} {ar ? 'من طلب المشروع' : 'in the project RFQ'}</span> : null}
    <span className="vc-opp">{T(STAGE_TX[s.id]?.role ?? ['', ''])}</span>
    <span className="vc-go">{t.open}</span>
  </button>
  const prodCard = (s: Stage, r: string) => { const p = prods[r]; if (!p) return null
    return <button key={r} className={'vc-card px-card' + (suits(p.m, req) === 'no' ? ' dim' : '') + (pr === r ? ' px-on' : '')} style={{ ['--fc' as string]: p.std.includes('NEC') || p.std.includes('UL') ? '#3b5bdb' : '#e8590c' }} onClick={() => go(s.id, r)}>
      <span className="px-row"><Thumb e={p.pics[0]} alt={p.name} /><b>{p.name}</b></span>
      <ZoneBadge m={p.m} ar={ar} />
      {fit(p.m)}
      <span className="vc-ex"><span><strong>{p.models.length || '—'}</strong> {t.models}</span><span>{p.std}</span></span>
      <span className="vc-go">{t.open}</span>
    </button> }

  // a category's groups as cards (IEC, NEC, accessories): each opens its own page
  const swLab = (g: Grp) => g.sw ? T(g.sw) : (ar ? 'الملحقات' : 'Accessories')
  const placeName = blk ? (CG ? `${T(blk.cat!)}: ${swLab(CG)}` : T(blk.cat!)) : ''
  const grpColor = (g: Grp) => g.sw?.[0].startsWith('NEC') ? '#3b5bdb' : g.sw?.[0].startsWith('IEC') ? '#e8590c' : '#868e96'
  // the shared group's parts that belong to one family (IEC or NEC), by the standard their catalogue states
  const famParts = (b: { gs: Grp[] }, g: Grp) => { const f = g.sw?.[0].startsWith('NEC') ? 'nec' : g.sw?.[0].startsWith('IEC') ? 'iec' : null; if (!f) return []
    return b.gs.filter(x => !/^(IEC|NEC)/.test(x.sw?.[0] ?? '')).flatMap(x => x.refs).filter(r => { const s = prods[r]?.std ?? ''; return f === 'nec' ? /NEC|CEC|UL/.test(s) : /IEC|ATEX/.test(s) }) }
  const catCards = (s: Stage, b: { gs: Grp[] }) => <div className="vc-row vc-cats">{b.gs.map(g => <button key={g.id} className="vc-card px-card vc-catc" style={{ ['--fc' as string]: grpColor(g) }} onClick={() => go(s.id, null, g.id)}>
    <b>{T(g.sw ?? g.n)}</b>{rangeBadge(g.refs)}
    <span className="vc-ex"><span><strong>{g.refs.length}</strong> {t.ranges}</span>{g.refs.slice(0, 5).map(r => prods[r]?.name.split(/[:(]/)[0].trim()).filter(Boolean).length > 0 && <span>{g.refs.slice(0, 4).map(r => prods[r]?.name.split(/[:(]/)[0].trim()).filter(Boolean).join(' · ')}{g.refs.length > 4 ? ' …' : ''}</span>}</span>
    <span className="vc-go">{t.open}</span></button>)}</div>

  const THREE_P: { k: string; n: Tx; d: Tx; c: string; ids: string[] }[] = [
    { k: 'sup', n: ['Supply and boards', 'التغذية واللوحات'], d: ['Where the power arrives and is split: the incomer, the switchrack and MCC, the distribution boards.', 'حيث تصل القدرة وتُقسَّم: الوارد وحامل المفاتيح ومركز التحكم بالمحركات ولوحات التوزيع.'], c: '#e8590c', ids: ['inc', 'mcc', 'db'] },
    { k: 'feed', n: ['The three feeders', 'المغذيات الثلاثة'], d: ['Where the power goes out to the field: motors, lighting and small power, each with its protection, boxes and end equipment.', 'حيث تخرج القدرة إلى الموقع: المحركات والإنارة والقدرة الصغيرة، لكل منها حمايته وصناديقه ومعداته النهائية.'], c: '#0c8599', ids: ['motor', 'light', 'power'] },
    { k: 'sig', n: ['Signals and accessories', 'الإشارات والملحقات'], d: ['What every feeder shares: instrument boxes and the entries, glands, breathers and earthing that keep each enclosure safe.', 'ما تشترك فيه كل المغذيات: صناديق الأجهزة والمداخل والجلندات وفتحات التنفس والتأريض التي تحفظ سلامة كل غلاف.'], c: '#5f3dc4', ids: ['inst', 'acc'] },
  ]
  const three: Three[] = THREE_P.map(g => { const ss = g.ids.map(id => stages.find(s => s.id === id)).filter(Boolean) as Stage[]
    return { k: g.k, n: g.n, d: g.d, c: g.c, names: ss.map(s => T(s.n)), stats: [[ss.reduce((a, s) => a + s.g.reduce((b, x) => b + x.refs.length, 0), 0), ['catalogue ranges', 'مجموعة كتالوج']], [ss.length, ['stages', 'مراحل']]],
      go: [`${ss.length} stages, open →`, `${ss.length} مراحل، افتح ←`], kids: <div className="vc-row px-grid">{ss.map(s => stageCard(s, stages.indexOf(s)))}</div> } })
  const reqBar = <div className="vtools px-req" role="group" aria-label={t.req}>
    <button onClick={back} disabled={layer === 1}>{ar ? '→' : '←'} {t.back}</button>
    <span className="tp-lab">{t.req}:</span>
    <label>{t.zone}<select value={req.zone} onChange={e => setReq({ ...req, zone: e.target.value })}><option value="">{t.any}</option>{['0', '1', '2', '21', '22'].map(z => <option key={z}>{z}</option>)}</select></label>
    <label>{t.gas}<select value={req.gas} onChange={e => setReq({ ...req, gas: e.target.value })}><option value="">{t.any}</option>{['IIA', 'IIB', 'IIC'].map(z => <option key={z}>{z}</option>)}</select></label>
    <label>{t.t}<select value={req.t} onChange={e => setReq({ ...req, t: e.target.value })}><option value="">{t.any}</option>{['T1', 'T2', 'T3', 'T4', 'T5', 'T6'].map(z => <option key={z}>{z}</option>)}</select></label>
  </div>

  const rfqLink = <p className="note">{t.rfqOne} <a className="btn primary" href="#ex/practice">{t.rfqGo} →</a></p>
  // the product's sizes and options drive the window here; quantities and the RFQ itself live in the one RFQ section
  const prodRfq = (p: Prod) => <section className="dcard px-rfq">
    <h3 className="fx-step"><span>⚙</span>{t.cfgH}: {p.name}</h3>
    <div className="px-rq">{fit(p.m)}</div>
    {mode === 'size' && S && sf && <Suspense fallback={<p className="note">…</p>}><SizeStepper S={S as Sizes} fams={[sf]} value={szv} onChange={v => setSz(o => ({ ...o, [p.ref]: v }))} lang={lang} show3d={false} /></Suspense>}
    {mode === 'cfg' && <Suspense fallback={<p className="note">…</p>}><ExConfig key={p.ref} kind="" only={{ file: p.file ?? 'comp', item: p.item ?? '', fam: canKey ? p.fam : undefined }} value={exv} onChange={v => setCfg(o => ({ ...o, [p.ref]: v }))} lang={lang} liveHost={liveHost} /></Suspense>}
    {mode === 'none' && <p className="note">{t.noModels} {p.docs && <>({t.src}: {p.docs})</>}</p>}
    {rfqLink}
  </section>

  const elName = el ? el.name.replace(/\s*[×x]\s*\d+$/, '') : ''
  return <ElPick.Provider value={layer === 3 ? setEl : null}><div className="tx fx px">
    <div className="tx-main">
      <div className="stagewrap">
        <div className="v3d tx-v3d px-ill">
          {layer === 1 && (wmode === '3d' && projParts ? <div className="pxw3">
            {hasRfq && <div className="tw3-opt pxw3-opt">{useRfq ? <><b>{t.rfqP}</b><button onClick={() => setUseRfq(false)}>{t.stdBack}</button></> : <><b>{t.stdP}</b><button className="primary" onClick={() => setUseRfq(true)}>{t.rfqP}</button></>}</div>}
            <Suspense fallback={<p className="note">…</p>}><PartsView3D parts={projParts} fitKey={'p' + projParts.length} t={V3D_TX[lang]} list={false} onOpen={openNode} openLabel={t.openP} labelsOff /></Suspense></div> : SystemSvg())}
          {layer === 2 && stage && (wmode === '3d' && stageParts ? <div className="pxw3"><Suspense fallback={<p className="note">…</p>}><PartsView3D parts={stageParts} fitKey={'s' + stage.id + stageParts.length} t={V3D_TX[lang]} list={false} onOpen={openNode} openLabel={t.openP} labelsOff /></Suspense></div> : StageIll(stage))}
          {layer < 3 && <span className="tw3-mode" role="group"><button className={wmode === '3d' ? 'on' : ''} aria-pressed={wmode === '3d'} onClick={() => setWmode('3d')}>{t.v3}</button><button className={wmode === '2d' ? 'on' : ''} aria-pressed={wmode === '2d'} onClick={() => setWmode('2d')}>{t.v2}</button></span>}
          {layer === 3 && P && (cad3 && wmode === '3d' ? <div className="pxw3"><Suspense fallback={<p className="note">…</p>}><CadWin key={cad3} url={FAM_CAD[cad3].url} title={T(FAM_CAD[cad3].t)} note={T(FAM_CAD[cad3].note)} view={FAM_CAD[cad3].view} toolsHost={cadHost} bare /></Suspense></div> : ProdIll(P))}
          {layer === 3 && cad3 && <span className="tw3-mode px-m3" role="group"><button className={wmode === '3d' ? 'on' : ''} aria-pressed={wmode === '3d'} onClick={() => setWmode('3d')}>{t.v3}</button><button className={wmode === '2d' ? 'on' : ''} aria-pressed={wmode === '2d'} onClick={() => setWmode('2d')}>{t.vd}</button></span>}
          <nav className="crumbs" aria-label="breadcrumb">
            <button className={layer === 1 ? 'on' : ''} onClick={() => go(null)}>{t.sys}</button>
            {pStage && <><span>›</span><button className={layer === 2 && !blk ? 'on' : ''} onClick={() => go(pStage.id)}>{T(pStage.n)}</button></>}
            {pStage && (blk || pBlk) && <><span>›</span><button className={blk && !CG ? 'on' : ''} onClick={() => go(pStage.id, null, (blk ?? pBlk)!.key)}>{T((blk ?? pBlk)!.cat!)}</button></>}
            {pStage && (CG || (pBlk && G)) && <><span>›</span><button className={CG ? 'on' : ''} onClick={() => go(pStage.id, null, (CG ?? G)!.id)}>{swLab((CG ?? G)!)}</button></>}
            {P && <><span>›</span><button className="on">{P.name.split(/[:(]/)[0]}</button></>}
          </nav>
          {subtitle ? <div className="subtitle">{subtitle}</div> : layer === 3 || wmode === '3d' ? null : <div className="tx-hint">{layer === 1 ? t.hint1 : layer === 2 ? t.hint2 : t.hint3}</div>}
        </div>
        {layer === 3 && cad3 && wmode === '3d' && <div className="px-cadt">
          <h4 className="px-cadh">{T(FAM_CAD[cad3].t)}</h4>
          {cadKeys.length > 1 && <div className="row" role="group">{cadKeys.map(k => <button key={k} className={'chip' + (k === cad3 ? ' on' : '')} aria-pressed={k === cad3} onClick={() => setCadPick(k)}>{T(FAM_CAD[k].t).replace(/^[^:]*:\s*/, '')}</button>)}</div>}
          <div ref={setCadHost} />
        </div>}
        {wmode === '3d' && layer < 3 && <p className="note px-3dnote">{layer === 1 ? (projParts ? t.n1 : t.no3) : stageParts ? t.n2 : t.no3}</p>}
        {wmode === '3d' && learned(layer === 3 && P ? dzs[sizeFam(P) ?? ''] ?? dzs[P.ref] ?? dzs[P.fam ?? ''] : (layer === 1 ? projParts : stageParts) ? dzs.rack : undefined)}
        {reqBar}
        <div className="tbar" ref={setBarHost} />
      </div>
      <div className="fx-board">
        {layer === 1 && <ThreeBoard parts={three} flow={[['power to the feeders', 'القدرة إلى المغذيات'], ['signals and accessories serve every feeder', 'الإشارات والملحقات تخدم كل مغذٍّ']]} lead={['Pick a part of the system: its stages open, ready to explore.', 'اختر جزءًا من المنظومة: تظهر مراحله جاهزة لتستكشفها.']} back={['The three parts', 'الأجزاء الثلاثة']} open={grp} setOpen={setGrp} ar={ar} />}
        {layer === 2 && stage && blk && <div className="vc"><div className="vc-col" style={{ ['--sc' as string]: stage.feeder ? '#0c8599' : '#e8590c' }}>
          {!CG ? <><h4>{T(blk.cat!)} {rangeBadge(blk.gs.flatMap(g => g.refs))}</h4>{catTx(stage, blk) && <p className="note">{T(catTx(stage, blk)!.d)}</p>}{catCards(stage, blk)}</>
            : <><h4>{T(blk.cat!)}</h4>
              <div className="vc-sw" role="tablist">{blk.gs.map(g => <button key={g.id} role="tab" aria-selected={g === CG} className={g === CG ? 'on' : ''} onClick={() => go(stage.id, null, g.id)}>{swLab(g)}<small>{g.refs.length}</small></button>)}</div>
              <div id={'pxg-' + stage.id + '-' + CG.id} className="vc-grp"><h5>{T(CG.n)} {rangeBadge(CG.refs)}</h5>{GROUP_TX[`${stage.id}.${CG.id}`] && <p className="note">{T(GROUP_TX[`${stage.id}.${CG.id}`].d)}</p>}
                <div className="vc-row">{CG.refs.map(r => prodCard(stage, r))}{CG.more.map(n => <div key={n} className="vc-card px-card px-nocat"><b>{n}</b><span className="vc-opp">{t.noCat}</span></div>)}</div></div>
              {famParts(blk, CG).length > 0 && <div className="vc-grp vc-fam"><h5>{ar ? `مكونات وملحقات لـ ${swLab(CG)}` : `Components and accessories for ${swLab(CG)}`}</h5><p className="note">{ar ? 'من المجموعة المشتركة، حسب المعيار المذكور في كتالوج كل منها.' : 'From the shared group, by the standard each one\'s catalogue states.'}</p>
                <div className="vc-row">{famParts(blk, CG).map(r => prodCard(stage, r))}</div></div>}</>}
        </div></div>}
        {layer === 2 && stage && !blk && <div className="vc"><div className="vc-col" style={{ ['--sc' as string]: stage.feeder ? '#0c8599' : '#e8590c' }}>
          <h4>{T(stage.n)}</h4><p className="note">{T(STAGE_TX[stage.id]?.d ?? ['', ''])}</p>
          {blocks(stage).map(b => {
            const body = (g: Grp, sub?: boolean) => <div key={g.id} id={'pxg-' + stage.id + '-' + g.id} className={sub ? 'vc-sub' : 'vc-grp'}>{sub ? (!g.sw && <h6>{T(g.n)} {rangeBadge(g.refs)}</h6>) : <h5>{T(g.n)} {rangeBadge(g.refs)}</h5>}{GROUP_TX[`${stage.id}.${g.id}`] && <p className="note">{T(GROUP_TX[`${stage.id}.${g.id}`].d)}</p>}
              <div className="vc-row">{g.refs.map(r => prodCard(stage, r))}
                {g.more.map(n => <div key={n} className="vc-card px-card px-nocat"><b>{n}</b><span className="vc-opp">{t.noCat}</span></div>)}
                {g.items.map((x, j) => <div key={j} className="vc-card px-card px-nocat"><b>{T(x)}</b><span className="vc-opp">{t.end}</span></div>)}</div></div>
            if (!b.cat) return body(b.gs[0])
            return <div key={b.key} id={'pxc-' + stage.id + '-' + b.key} className="vc-grp vc-cat"><h5>{T(b.cat)} {rangeBadge(b.gs.flatMap(g => g.refs))}</h5>
              {catCards(stage, b)}
              <button className="vc-catov" onClick={() => go(stage.id, null, b.key)}>{ar ? `نظرة عامة على ${T(b.cat)}: IEC وNEC، اسأل، بالتفصيل ←` : `${T(b.cat)} overview: IEC and NEC, Ask, In depth →`}</button></div>
          })}
        </div></div>}
        {layer === 3 && P && pStage && G && <div className="vc px-sib"><div className="vc-col vc-grp"><h5>{T(pStage.n)} › {T(G.n)}</h5><div className="vc-row">{G.refs.map(r => prodCard(pStage, r))}</div></div></div>}
      </div>
{layer < 3 && <section className="dcard px-rfq px-rfqlink">{rfqLink}</section>}
      {layer === 3 && P && prodRfq(P)}
    </div>
    <aside className="tx-side">
      <div className="dcard" aria-live="polite">
        <h3 className="fx-step"><span>1</span>{t.ov}</h3>
        {layer === 1 && <>
          <h3>{t.sys}</h3>
          <p>{ar ? 'المنتجات مرتبة كما تسري الطاقة: من التغذية الواردة إلى حامل المفاتيح ومركز التحكم بالمحركات، ثم لوحة التوزيع، ثم المغذيات الثلاثة (المحركات والإنارة والقدرة) حتى المعدات في الموقع، مع الأجهزة والملحقات المشتركة.' : 'The products follow the power: from the incoming supply to the switchrack and MCC, then the distribution board, then the three feeders (motor, lighting, power) out to the field equipment, with instrumentation and the common accessories.'}</p>
          {THREE_P.map(g => <div key={g.k} className="fx-seg"><h4 style={{ color: g.c }}>{T(g.n)}</h4><p className="note">{T(g.d)}</p>
            <div className="kids">{g.ids.map(id => stages.find(x => x.id === id)).filter((x): x is Stage => !!x).map(x => <button key={x.id} onClick={() => go(x.id)}>{T(x.n)}</button>)}</div></div>)}
          <p className="note">{ar ? 'كل علامة ومنطقة وفئة حرارة على البطاقات مقروءة من صفحات الكتالوج المتوفرة؛ ما لا تذكره الصفحات يظهر «للتأكيد».' : 'Every marking, zone and temperature class on the cards is read from the catalogue pages provided; what the pages do not state shows as "confirm".'}</p>
        </>}
        {layer === 2 && stage && blk && <>
          <h3>{placeName}</h3>{rangeBadge(CG ? CG.refs : blk.gs.flatMap(g => g.refs))}
          <AgentOv k={'cg:' + stage.id + '.' + cg}>{CG ? <><p>{T(GROUP_TX[`${stage.id}.${CG.id}`]?.d ?? CG.n)}</p>{GROUP_TX[`${stage.id}.${CG.id}`] && <p>{T(GROUP_TX[`${stage.id}.${CG.id}`].how)}</p>}</>
            : catTx(stage, blk) ? <><p>{T(catTx(stage, blk)!.d)}</p><p>{T(catTx(stage, blk)!.how)}</p></> : <p>{T(blk.cat!)}</p>}</AgentOv>
          <PageAI inline={!chapters?.length} focus={{ key: 'cg:' + stage.id + '.' + cg, title: placeName, sec: 'ex', href: `#ex/learn?st=${encodeURIComponent(stage.id)}&cg=${encodeURIComponent(cg ?? '')}`, kind: 'product category',
            text: (CG ? [T(GROUP_TX[`${stage.id}.${CG.id}`]?.d ?? CG.n), T(GROUP_TX[`${stage.id}.${CG.id}`]?.how ?? ['', ''])] : [T(catTx(stage, blk)?.d ?? blk.cat!), T(catTx(stage, blk)?.how ?? ['', ''])]).join('\n') }} />
          <ProdOv ty={CG ? typeOf(stage.id, CG.id) : blk.gs.map(g => typeOf(stage.id, g.id)).find(Boolean) ?? null} name={[placeName, placeName]} chapters={chapters ?? undefined} lang={lang} onRead={readDeep} onAsk={askOv} idp={'so-cg-' + stage.id + '-' + (cg ?? '')}
            extra={{ specs: <><h4>{ar ? 'ما الذي تتحقق منه' : 'What to check'}</h4><ul className="rules">{(CG ? GROUP_TX[`${stage.id}.${CG.id}`]?.pick ?? [] : catTx(stage, blk)?.check ?? []).map((c, i) => <li key={i}>{T(c)}</li>)}</ul></> }} />
          {CG ? <><h4>{ar ? 'المنتجات' : 'Products'} · {CG.refs.length}</h4><div className="kids">{CG.refs.filter(r => prods[r]).map(r => <button key={r} onClick={() => go(stage.id, r)}>{prods[r].name.split(/[:(]/)[0].trim()}</button>)}</div>
            <div className="kids">{blk.gs.filter(g => g !== CG).map(g => <button key={g.id} className="vc-jump" onClick={() => go(stage.id, null, g.id)}>{ar ? 'انتقل إلى ' : 'Go to '}{swLab(g)} ›</button>)}</div></>
            : <><h4>{ar ? 'افتح' : 'Open'}</h4><div className="kids">{blk.gs.map(g => <button key={g.id} onClick={() => go(stage.id, null, g.id)}>{swLab(g)} · {g.refs.length}</button>)}</div></>}
        </>}
        {layer === 2 && stage && !blk && <>
          <h3>{T(stage.n)}</h3>{rangeBadge(stage.g.flatMap(g => g.refs))}
          <AgentOv k={'st:' + stage.id}><p>{T(STAGE_TX[stage.id]?.d ?? ['', ''])}</p><p>{T(STAGE_TX[stage.id]?.role ?? ['', ''])}</p></AgentOv>
          <PageAI inline={!chapters?.length} focus={{ key: 'st:' + stage.id, title: T(stage.n), sec: 'ex', href: `#ex/learn?st=${encodeURIComponent(stage.id)}`, kind: 'product stage', text: [T(STAGE_TX[stage.id]?.d ?? ['', '']), T(STAGE_TX[stage.id]?.role ?? ['', '']), ...(STAGE_TX[stage.id]?.check ?? []).map(c => T(c))].join('\n') }} />
          <ProdOv ty={stage.g.map(g => typeOf(stage.id, g.id)).find(Boolean) ?? null} name={stage.n} chapters={chapters ?? undefined} lang={lang} onRead={readDeep} onAsk={askOv} idp={'so-st-' + stage.id}
            extra={{ specs: <><h4>{ar ? 'ما الذي تتحقق منه' : 'What to check'}</h4><ul className="rules">{STAGE_TX[stage.id]?.check.map((c, i) => <li key={i}>{T(c)}</li>)}</ul></> }} />
          <h4>{ar ? 'المجموعات' : 'Groups'}</h4><div className="kids">{blocks(stage).map(b => { const n = b.gs.reduce((a, g) => a + g.refs.length, 0); return <button key={b.key} onClick={() => b.cat ? go(stage.id, null, b.key) : document.getElementById('pxg-' + stage.id + '-' + b.key)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{T(b.cat ?? b.gs[0].n)} {n ? `· ${n}` : ''}</button> })}</div>
          <p className="note">{T(STAGE_TX[stage.id]?.next ?? ['', ''])}</p>
        </>}
        {layer === 3 && P && el && <>
          <p className="grp">{P.name}</p>
          <h3>{elName}</h3>
          {el.desc && <p>{el.desc}</p>}
          {el.pn && <p className="pn">{ar ? 'رقم القطعة' : 'Part number'} <code dir="ltr">{el.pn}</code></p>}
          <p className="note">{el.cat ? (ar ? 'المقاس من الكتالوج.' : 'Size from the catalogue.') : (ar ? 'جزء داخلي: تركيب نموذجي، المقاس تقريبي.' : 'Inner part: typical construction, size approximate.')}</p>
          <div className="row"><button onClick={() => setEl(null)}>{ar ? '→' : '←'} {ar ? `العودة إلى ${P.name.split(/[:(]/)[0]}` : `Back to ${P.name.split(/[:(]/)[0]}`}</button></div>
        </>}
        {layer === 3 && P && !el && <>
          <h3>{P.name}</h3><ZoneBadge m={P.m} ar={ar} />{fit(P.m)}
          <ProdOverview ov={ovE} ar={ar} agentKey={'p:' + P.ref} title={P.name} mark={P.m.mark} ty={eType} chapters={chapters ?? undefined} onRead={readDeep} onAsk={askOv} fallback={eType ? <p>{T(eType.purpose)}</p> : null} facts={<>
            <tr><th>{t.where}</th><td>{pStage ? T(pStage.n) : ''}{G ? ' › ' + T(G.n) : ''}</td></tr>
            <tr><th>{t.marking}</th><td>{P.m.mark ?? '—'}</td></tr>
            {P.m.dust && <tr><th>{t.dust}</th><td>{P.m.dust}</td></tr>}
            {P.m.nec && <tr><th>{t.nec}</th><td>{P.m.nec}</td></tr>}
            {P.m.necd && <tr><th>{ar ? 'NEC للغبار' : 'NEC dust'}</th><td>{P.m.necd}</td></tr>}
            {(P.m.bymodel || P.m.necby) && <tr><th>{ar ? 'ملاحظة' : 'Note'}</th><td>{ar ? 'تختلف العلامة حسب الموديل: تحقق من موديل الطلب.' : 'The rating differs by model: check it for the model you quote.'}</td></tr>}
            {P.m.zt && <tr><th>{t.cfm}</th><td>{ar ? 'المناطق من نص الكتالوج؛ لا توجد علامة Ex كاملة في الصفحات المتوفرة.' : 'Zones from the catalogue text; no full Ex marking in the pages provided.'}</td></tr>}
            {P.m.typo && <tr><th>{t.cfm}</th><td>{ar ? 'نص الكتالوج يقرأ: ' : 'Catalogue text reads: '}<code>{P.m.typo}</code></td></tr>}
            {P.m.amb && <tr><th>{t.ambient}</th><td>{P.m.amb}</td></tr>}
            <tr><th>{t.models}</th><td>{P.models.length || '—'}</td></tr>
            <tr><th>{t.src}</th><td>{P.docs || '—'}{P.mFrom === 'fam' ? ` (${ar ? 'علامة العائلة' : 'family marking'})` : ''}</td></tr>
          </>} />
          {oKey && <p className="eng-code"><b>{ar ? 'رقم القطعة' : 'Part number'}:</b> <code dir="ltr">{oKey.ex.split('(')[0].trim()}</code> <button className="linkish" onClick={() => { setJump(j => ({ id: 'code', n: (j?.n ?? 0) + 1 })); document.querySelector('.fx-deep')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{ar ? 'فكّه مقطعًا مقطعًا ←' : 'Decode it segment by segment →'}</button></p>}
          <ModelsRepl k={P.ref} ar={ar} />
          <PageAI inline={!chapters?.length} focus={{ key: 'p:' + P.ref, title: P.name, sec: 'ex', href: `#ex/learn?p=${encodeURIComponent(P.ref)}`, kind: 'product', text: [ovE ? T(ovE.intro) : '', famText?.sum, famText?.where, famText?.cert, oKey ? 'Order code example: ' + oKey.ex : ''].filter(Boolean).join('\n') }} />
          {P.m.note && <p className="note keep">{P.m.note}</p>}
        </>}
        {layer === 2 && stage && <div className="row bsx"><AddBS shot={() => document.querySelector('main canvas')?.parentElement ?? null} item={() => ({ kind: 'product', title: T(stage.n), text: [T(STAGE_TX[stage.id]?.d ?? ['', '']), T(STAGE_TX[stage.id]?.role ?? ['', '']), ...(STAGE_TX[stage.id]?.check ?? []).map(c => '• ' + T(c))].filter(Boolean).join('\n') })} /></div>}
        {layer === 3 && P && <div className="row bsx"><AddBS shot={() => document.querySelector('main canvas')?.parentElement ?? null} item={() => ({ kind: 'product', title: P.name, pn: oKey ? oKey.ex.split('(')[0].trim() : undefined, text: [famText?.sum, famText?.where ? (ar ? 'الاستخدام: ' : 'Used: ') + famText.where : '', (ar ? 'العلامة' : 'Marking') + ' | ' + (P.m.mark ?? (ar ? 'للتأكيد' : 'confirm')), P.m.dust ? (ar ? 'الغبار' : 'Dust') + ' | ' + P.m.dust : '', P.m.nec ? 'NEC | ' + P.m.nec : '', P.m.amb ? (ar ? 'الحرارة المحيطة' : 'Ambient') + ' | ' + P.m.amb : '', (ar ? 'المصدر' : 'Source') + ' | ' + (P.docs || '—')].filter(Boolean).join('\n'), status: P.m.mark && !P.m.zt && !P.m.typo ? 'verified' : 'assumption' })} /></div>}
        <div className="row">{layer > 1 && <button onClick={back}>{ar ? '→' : '←'} {t.back}</button>}<button className="primary" onClick={() => { ask(P ? (ar ? `اشرح ${P.name}: أين يُستخدم، وما علامته ومناطقه، وكيف أختاره من الطلب؟` : `Explain ${P.name}: where it is used, its marking and zones, and how I select it from an inquiry.`) : blk ? (ar ? `اشرح ${placeName}: الفرق، وأين يُستخدم كل نوع، وكيف أختار من الطلب.` : `Explain ${placeName}: the differences, where each is used and how I select from an inquiry.`) : stage ? (ar ? `اشرح مرحلة ${T(stage.n)} ومجموعاتها والمنتجات فيها.` : `Explain the ${T(stage.n)} stage, its groups and the products in it.`) : (ar ? 'اشرح المنظومة الكهربائية من التغذية إلى الموقع وأين تقع منتجات Ex.' : 'Explain the electrical system from the supply to the field and where the Ex products sit.')); document.querySelector('.px-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{t.ask}</button></div>
      </div>
      <h3 className="fx-step fx-ask-h px-ask-h"><span>2</span>{t.ask}{P && el ? `: ${elName}` : P ? `: ${P.name.split(/[:(]/)[0]}` : blk ? `: ${placeName}` : stage ? `: ${T(stage.n)}` : ''}</h3>
      <Teacher ctxKey="exprod" resetKey={(st ?? '') + ':' + (pr ?? '') + ':' + (blk ? cg : '')} place={(st ?? '') + ':' + (pr ?? '') + ':' + (blk ? cg : '') + (P && el ? ':' + el.key : '')} placeName={P && el ? elName : P ? P.name.split(/[:(]/)[0].trim() : undefined} handoffProduct="exprod" barHost={barHost} lecture={lecture} clean={cleanProd} onView={applyView} onSubtitle={setSubtitle}
        lectureLabel={ar ? 'محاضرة هذه الطبقة' : 'Lecture on this layer'} askPh={ar ? 'اسأل عن هذا المنتج أو المرحلة…' : 'Ask about this product or stage…'}
        turns={(q, step, web, history, extra) => prodTurns({ lang, q, step, web, history, extra, view, ctx })}
        suggest={ar ? ['ما الفرق بين لوحة Ex e ولوحة Ex d؟', 'كيف أختار محطة التحكم المحلية لمضخة في المنطقة 1 IIC؟', 'ماذا تعني T4 لوحدة إنارة؟', 'أي جلند لصندوق Ex d؟']
          : ['Ex e board or Ex d board: what is the difference?', 'How do I pick a local control station for a pump in Zone 1 IIC?', 'What does T4 mean for a light fitting?', 'Which gland for an Ex d box?']} />
      {P && el && chapters && chapters.length > 0 && <section className="dcard fx-deep">
        <h3 className="fx-step"><span>3</span>{t.deep}: {elName}</h3>
        <p className="note">{ar ? 'فصول هذا المنتج ومكتبة منتجات Ex التي تشرح هذا الجزء.' : 'The chapters of this product and of the Ex products library that explain this part.'}</p>
        <Suspense fallback={<p className="note">…</p>}><DeepLayers agentKey={'p:' + P.ref} ids={chapters.map(c => c.id + ':' + (pr ?? ''))} chapters={[...chapters, ...deepFor('ex').filter(c => !chapters.some(x => x.id === c.id))]} focus={elName} place={[elName, elName]}
          onAsk={q => { ask(q); document.querySelector('.px-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
          empty={<p className="note">{ar ? 'لا يوجد بعد فصل خاص بهذا الجزء؛ ارجع إلى المنتج لقراءة فصوله كلها.' : 'No chapter covers this part yet; go back to the product to read all its chapters.'}</p>} /></Suspense>
      </section>}
      {!(P && el) && chapters && chapters.length > 0 && <section className="dcard fx-deep">
        <h3 className="fx-step"><span>3</span>{t.deep}{P ? `: ${P.name.split(/[:(]/)[0]}` : blk ? `: ${placeName}` : stage ? `: ${T(stage.n)}` : `: ${t.sys}`}</h3>
        <Suspense fallback={<p className="note">…</p>}><DeepLayers agentKey={P ? 'p:' + P.ref : blk && stage ? 'cg:' + stage.id + '.' + cg : stage ? 'st:' + stage.id : undefined} ids={chapters.map(c => c.id + ':' + (pr ?? (blk ? cg : st) ?? ''))} chapters={chapters} parts={parts} jump={jump && { id: jump.id === 'code' ? 'e-code' : chapters.find(c => c.id === jump.id || (/^e[123]-/.test(c.id) && c.id.slice(3) === jump.id))?.id ?? '', n: jump.n }} place={P ? [P.name, P.name] : stage ? stage.n : [TT.en.sys, TT.ar.sys]} onAsk={q => { ask(q); document.querySelector('.px-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} /></Suspense>
      </section>}
    </aside>
  </div></ElPick.Provider>
}
