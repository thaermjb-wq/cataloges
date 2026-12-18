// Build an RFQ by hand: the key details in slots with drop-down lists, item by item. From them the
// catalog engine gives part numbers with reasons, and the whole inquiry gets a BOM, a drawing sheet per
// item generated from the 3D model, and 3D assembly / disassembly to learn from.
// Everything stays in this browser.
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FAC, FACILITIES, ITEMS, LOC_TX, type It } from '../content/facilities'
import { PRODUCTS, type Material } from '../content/products3d'
import { TRAY_DEFAULT, quoteEx, quoteTray, type Line, type Quote, type Site, type TraySpec } from '../content/quoteCatalog'
import { setHandoff } from '../lib/handoff'
import { goLab } from '../lib/nav'
import { openTraySystem, openTraySystems, isSteelTray } from '../lib/trayLink'
import { saveMap, type MapNode } from '../lib/maps'
import type { ItemMap } from '../lib/rfqReview'
import QuotePanel, { tsv } from './QuotePanel'
import PartsDrawing from './PartsDrawing'
import { SizeDrawing, SizeStepper } from './SizePicker'
import { pageOf, useSizes, type Sizes, type SizeSel } from '../lib/sizes'
import { design, judge } from '../lib/gboxFill'
import { designDb, judgeDb } from '../lib/dbFill'
import { designLcs, judgeLcs } from '../lib/lcsFill'
import { dxfOf, glbOf, offerHtml, type OfferItem } from '../lib/offerPack'
import { buildSized, sizeText } from '../lib/sizes'
import { productParts } from '../content/knowledge'
import Icon from './Icon'
import AePanel from './AePanel'
import InquiryAsk from './InquiryAsk'
import { setDraft, type DraftItem } from '../lib/agents'
import type { HistLine } from '../lib/memory'
import ExConfig, { exConfigurable, type ExSel } from './ExConfig'
import type { Family } from './RfqSite'
import { V3D_TX } from './PartsView3D'
import AddBS from './AddBS'
const PartsView3D = lazy(() => import('./PartsView3D'))
const ProjectWin = lazy(() => import('./TrayWin3D').then(m => ({ default: m.ProjectWin })))

type Kind = 'st' | 'exd' | 'db' | 'sg' | 'tray' | It
type Item = { id: string; tag: string; kind: Kind; qty: number; variant: number; material: Material; tray: TraySpec; size?: SizeSel | null; ex?: ExSel | null }
// which enclosure families can carry each kind of item (exact catalogue sizes)
const SIZE_TYPES: Partial<Record<Kind, string[]>> = { st: ['lcs'], exd: ['lcs', 'db'], db: ['db'], jb: ['jb'] }
type Head = { fac: string; area: string; zone: string; gas: string; tclass: string; taMax: string; ip: string; offshore: boolean; note: string }
type State = { head: Head; items: Item[] }
const KEY = 'exa.manualRfq.v1'
const OTHER: It[] = ['light', 'flood', 'emlt', 'sock', 'jb', 'ijb', 'gland', 'mac']
// one RFQ for the Ex products page: ETO and standard products together (a project or a single MRO item)
const KINDS: Record<Family, Kind[]> = { eto: ['st', 'exd', 'db', 'sg', ...OTHER], tray: ['tray'], ex: OTHER }
const ICON: Record<string, string> = { st: 'lcs', exd: 'cs', db: 'db', sg: 'mcc', tray: 'tray' }
const blankHead: Head = { fac: '', area: '', zone: '1', gas: 'IIB', tclass: '4', taMax: '55', ip: '66', offshore: false, note: '' }
const load = (f: Family): State => { try { const s = JSON.parse(localStorage.getItem(KEY + ':' + f) ?? 'null'); if (s?.head && Array.isArray(s.items)) return { ...s, items: s.items.filter((i: Item) => KINDS[f].includes(i.kind)) } } catch { /* none */ } return { head: blankHead, items: [] } }
let n = 0
const WTX = {
  en: { h: 'RFQ window: the item you edit, live', empty: 'Start the RFQ: a whole project or a single item (MRO). Pick a product to add it; every change you make below rebuilds the 3D and the part numbers here.', tray: 'Tray project from the RFQ', trayNo: 'Set the tray width, run and fittings below: the system is built here in 3D.', no3d: 'Choose the size or the configuration below: the 3D appears here.', pns: 'Part numbers for this item', noPn: 'No part number yet: choose the size or the options below.', how: 'Change the size, the options or the quantities below: the 3D and these numbers update at once. Numbers marked confirm need the manufacturer.' },
  ar: { h: 'نافذة الطلب: البند الذي تعدّله مباشرة', empty: 'ابدأ الطلب: مشروع كامل أو بند واحد (صيانة). اختر منتجًا لإضافته؛ كل تغيير بالأسفل يعيد بناء النموذج وأرقام القطع هنا.', tray: 'مشروع الحوامل من الطلب', trayNo: 'حدد عرض الحامل والمسار والملحقات بالأسفل: تُبنى المنظومة هنا ثلاثيًا.', no3d: 'اختر المقاس أو التهيئة بالأسفل: يظهر النموذج هنا.', pns: 'أرقام القطع لهذا البند', noPn: 'لا رقم قطعة بعد: اختر المقاس أو الخيارات بالأسفل.', how: 'غيّر المقاس أو الخيارات أو الكميات بالأسفل: يتحدث النموذج وهذه الأرقام فورًا. الأرقام المعلّمة للتأكيد تحتاج المصنّع.' },
}
const nid = () => 'i' + Date.now().toString(36) + (n++)

const TX = {
  en: {
    title: 'Build the RFQ manually', intro: 'Fill the key details from the inquiry in the slots below, item by item. Part numbers, checks, the BOM, drawings and the 3D update as you choose.',
    site: '1. Site and conditions (apply to every item)', fac: 'Facility', area: 'Area / skid', any: '— choose —', zone: 'Zone', gas: 'Gas group', tclass: 'T-class', ta: 'Max ambient (°C)', ip: 'IP rating', off: 'Offshore / coastal (316L, salt air)', note: 'Internal note (stays in this browser)',
    fromArea: 'Filled from the area', items: '2. Items in the inquiry', add: 'Add item', product: 'Product', tag: 'Tag / item no.', qty: 'Quantity', cfg: 'Configuration', mat: 'Enclosure material', grp: 'GRP', ss: 'Stainless 316L', del: 'Remove',
    exIn: 'from the catalogue ordering key; its catalogue picture and 3D model are with the item above.',
    noEngine: 'No manufacturer catalog for this product is loaded yet, so no part number is proposed. The typical marking is shown; add the catalog in the AI Intelligence Centre.', typical: 'Typical marking',
    pkg: '3. The whole inquiry', bom: 'Bill of materials', copy: 'Copy BOM for Excel', csv: 'Download CSV', copied: 'Copied', drawings: 'Drawings', drawNote: 'One sheet per item, generated from the same 3D model: front and side elevations, exploded view in assembly order, balloons and parts list.',
    svg: 'Download SVG', dxf: 'DXF (CAD)', glb: '3D model (GLB)', offer: 'Technical offer (open, print to PDF)', offerNote: 'One document with every item: order numbers, quantities, technical data, checks and drawings; price columns left blank for your commercial offer. DXF / GLB per item below are drawn by this app from the catalogue dimensions (not manufacturer CAD).', print: 'Print all drawings', learn: 'Learn it in 3D', open3d: 'Open in 3D', asm: '▶ Assembly', dis: '◀ Disassembly', route: 'Build the whole tray route in 3D', onSite: 'Show the inquiry on the facility', save: 'Save lessons to My Maps (private)', saved: 'Saved',
    empty: 'Add the first item to start.', clear: 'Clear the inquiry', sure: 'Clear everything?', none: 'No line', confirm: 'confirm', cat: 'catalog rule',
  },
  ar: {
    title: 'ابنِ طلب العرض يدويًا', intro: 'املأ التفاصيل الأساسية من الطلب في الخانات أدناه بندًا بندًا. تتحدث أرقام القطع والفحوص وقائمة المواد والمخططات والعرض ثلاثي الأبعاد مع اختياراتك.',
    site: '1. الموقع والظروف (تنطبق على كل البنود)', fac: 'المنشأة', area: 'المنطقة / الوحدة', any: '— اختر —', zone: 'المنطقة', gas: 'مجموعة الغاز', tclass: 'فئة الحرارة', ta: 'أعلى حرارة محيطة (°م)', ip: 'درجة IP', off: 'بحري / ساحلي (316L، هواء مالح)', note: 'ملاحظة داخلية (تبقى في هذا المتصفح)',
    fromArea: 'مُعبأ من المنطقة', items: '2. بنود الطلب', add: 'أضف بندًا', product: 'المنتج', tag: 'الوسم / رقم البند', qty: 'الكمية', cfg: 'التهيئة', mat: 'مادة الغلاف', grp: 'GRP', ss: 'ستانلس 316L', del: 'احذف',
    exIn: 'من مفتاح الطلب في الكتالوج؛ صورة الكتالوج والنموذج ثلاثي الأبعاد مع البند أعلاه.',
    noEngine: 'لم يُحمّل بعد كتالوج مصنّع لهذا المنتج، لذا لا يُقترح رقم قطعة. تظهر العلامة النموذجية؛ أضف الكتالوج في مركز الذكاء الاصطناعي.', typical: 'العلامة النموذجية',
    pkg: '3. الطلب كاملًا', bom: 'قائمة المواد', copy: 'انسخ القائمة إلى Excel', csv: 'نزّل CSV', copied: 'تم النسخ', drawings: 'المخططات', drawNote: 'لوحة لكل بند مولّدة من النموذج ثلاثي الأبعاد نفسه: المسقط الأمامي والجانبي، والمنظر المفكك بترتيب التجميع، والأرقام وقائمة القطع.',
    svg: 'نزّل SVG', dxf: 'DXF (كاد)', glb: 'نموذج ثلاثي (GLB)', offer: 'العرض الفني (افتحه واطبعه PDF)', offerNote: 'مستند واحد بكل البنود: أرقام الطلب والكميات والبيانات الفنية والفحوص والمخططات؛ أعمدة السعر فارغة لعرضك التجاري. ملفات DXF / GLB لكل بند أدناه يرسمها التطبيق من أبعاد الكتالوج (ليست كاد المصنّع).', print: 'اطبع كل المخططات', learn: 'تعلّمه ثلاثيًا', open3d: 'افتح ثلاثيًا', asm: '▶ التجميع', dis: '◀ التفكيك', route: 'ابنِ مسار الحوامل كاملًا ثلاثيًا', onSite: 'اعرض الطلب على المنشأة', save: 'احفظ الدروس في خرائطي (خاص)', saved: 'حُفظ',
    empty: 'أضف البند الأول للبدء.', clear: 'امسح الطلب', sure: 'مسح كل شيء؟', none: 'لا بند', confirm: 'يحتاج تأكيدًا', cat: 'قاعدة الكتالوج',
  },
}

function siteOf(h: Head): Site {
  return { zone: h.zone === '' || h.zone === 'safe' ? undefined : +h.zone, gas: (h.gas || undefined) as Site['gas'], tclass: h.tclass ? +h.tclass : undefined, taMax: h.taMax ? +h.taMax : undefined, ip: h.ip ? +h.ip : undefined, offshore: h.offshore || undefined }
}
function quoteOf(it: Item, h: Head): Quote | null {
  if (it.kind === 'tray') return quoteTray(it.tray)
  if (it.ex && exConfigurable(it.kind)) {
    const e = it.ex
    return { title: e.name, lines: [{ pn: e.pn, desc: e.desc, qty: it.qty, unit: 'pc', why: e.mode === 'key' ? 'Built from the catalogue ordering key' : 'Model listed in the catalogue', src: e.src, status: e.cf ? 'confirm' : 'cat' }], checks: [], notes: [], product: it.kind, variant: 0 }
  }
  if (it.kind === 'st' || it.kind === 'exd' || it.kind === 'db' || it.kind === 'sg') {
    const q = quoteEx(it.kind, { ...siteOf(h), offshore: h.offshore || it.material === 'ss' || undefined }, it.qty)
    return q && { ...q, variant: it.variant }
  }
  return null
}
// the chosen catalogue size as the first BOM line of the item
function withSize(it: Item, q: Quote | null, S: Sizes | null | undefined, lang: 'en' | 'ar', site: Site): Quote | null {
  const f = it.size && S?.[it.size.fam], r = f && f.sizes.find(x => x.id === it.size!.id)
  if (!f || !r) return q
  const line: Line = { pn: it.size!.pn || r.id, qty: it.qty, unit: 'pc', status: it.size!.pn ? 'cat' : 'confirm', src: `${f.dsrc.replace(/\.pdf$/, '')} p. ${pageOf(r)}`,
    desc: `${f.name}: ${r.id}, outside ${r.w} W × ${r.h} H × ${r.d} D mm`,
    why: lang === 'ar' ? 'المقاس المختار من جدول مقاسات الكتالوج؛ المخطط والنموذج ثلاثي الأبعاد بهذا المقاس نفسه.' : 'Size chosen from the catalogue size table; the drawing and the 3D model are built to this same size.' }
  // the chosen enclosure replaces the series-level product line; accessories and options stay
  const checks = [...(q?.checks ?? [])]
  if (site.gas) {
    const g = f.gas, h2 = g === 'IIB+H2' || (g === 'IIB' && /R02(02|14|26|38)$/.test(it.size!.pn))
    const ok = !g ? null : site.gas === 'IIC' ? false : true
    checks.unshift({ label: lang === 'ar' ? 'مجموعة الغاز (الغلاف المختار)' : 'Gas group (chosen enclosure)', value: site.gas, ok: g === 'IIC' ? true : ok,
      note: !g ? (lang === 'ar' ? 'أكّد مجموعة الغاز من شهادة هذه العائلة' : 'confirm the gas group on this family\'s certificate') : g === 'IIC' ? (f.marking ?? 'IIC') : site.gas === 'IIC' ? `${f.marking}: ${lang === 'ar' ? 'لا يغطي IIC' : 'does not cover IIC'}${h2 ? (lang === 'ar' ? ' (H2 يغطي الهيدروجين فقط، لا الأسيتيلين)' : ' (H2 covers hydrogen only, not acetylene)') : ''}` : (f.marking ?? g) })
  }
  const extra: Line[] = []
  if (it.size!.fill) {
    // cables of the inquiry checked against this size's tables; entries drilled per face
    const v = judge(f, r, it.size!.fill, f.glandsrc)
    for (const d of design(f, r, it.size!.fill, v, lang)) extra.push({ pn: d.pn, qty: d.qty * it.qty, unit: 'pc', status: d.status, src: d.src, desc: d.desc, why: d.why })
    for (const c of v.checks) checks.push({ label: (lang === 'ar' ? 'GboX: ' : 'GboX ') + c.k, value: r.id, ok: c.ok ? (c.eto ? null : true) : false, note: c.msg })
  }
  if (it.size!.db && f.dbcat) {
    // circuits of the inquiry -> GHG 622 MCB order codes, mounting areas, glands; the enclosure line follows the incomer (raised cover)
    const v = judgeDb(f, r, it.size!.db)
    const dl = designDb(f, r, it.size!.db, v, lang)
    line.pn = dl[0].pn; line.status = dl[0].status; if (dl[0].why) line.why += ' ' + dl[0].why
    for (const d of dl.slice(1)) extra.push({ pn: d.pn, qty: d.qty * it.qty, unit: 'pc', status: d.status, src: d.src, desc: d.desc, why: d.why })
    for (const c of v.checks) checks.push({ label: 'DB ' + c.k, value: r.id, ok: c.ok ? (c.eto ? null : true) : false, note: c.msg })
  }
  if (it.size!.lcs && f.lcscat) {
    // operators of the inquiry -> CEAG configured-station codes; Code 1 is the enclosure line
    const v = judgeLcs(f, r, it.size!.lcs)
    const dl = designLcs(f, r, it.size!.lcs, v)
    line.pn = dl[0].pn; line.why += ' ' + dl[0].why
    for (const d of dl.slice(1)) extra.push({ pn: d.pn, qty: d.qty * it.qty, unit: 'pc', status: d.status, src: d.src, desc: d.desc, why: d.why })
    for (const c of v.checks) checks.push({ label: 'LCS ' + c.k, value: r.id, ok: c.ok, note: c.msg })
  }
  return q ? { ...q, checks, lines: [line, ...extra, ...q.lines.slice(1)] } : { title: f.name, lines: [line, ...extra], checks, notes: [], product: '', variant: 0 }
}
const prodOf = (it: Item, q: Quote | null) => (it.kind === 'tray' ? (q ? { key: 'ct', variant: q.variant } : null) : ['st', 'exd', 'db', 'sg'].includes(it.kind) ? { key: it.kind, variant: it.variant } : null)

function download(blob: Blob, name: string) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000) }

export default function RfqManual({ family, lang, winHost }: { family: Family; lang: 'en' | 'ar'; winHost?: HTMLElement | null }) {
  const t = TX[lang], T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const [st, setSt] = useState<State>(() => load(family))
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)
  const [sure, setSure] = useState(false)
  const S = useSizes()
  const svgs = useRef<Record<string, SVGSVGElement | null>>({})
  useEffect(() => { try { localStorage.setItem(KEY + ':' + family, JSON.stringify(st)) } catch { /* full */ } }, [st, family])
  const h = st.head
  const setH = (p: Partial<Head>) => setSt(s => ({ ...s, head: { ...s.head, ...p } }))
  // the RFQ window at the top follows the item being edited
  const [focus, setFocus] = useState('')
  const [liveHost, setLiveHost] = useState<HTMLElement | null>(null)
  const setI = (id: string, p: Partial<Item>) => { setFocus(id); setSt(s => ({ ...s, items: s.items.map(x => (x.id === id ? { ...x, ...p } : x)) })) }
  const add = (kind?: Kind) => { const id = nid(); setFocus(id); setSt(s => ({ ...s, items: [...s.items, { id, tag: '', kind: kind ?? KINDS[family][0], qty: 1, variant: 0, material: h.offshore ? 'ss' : 'grp', tray: { ...TRAY_DEFAULT } }] })) }
  const kindName = (k: Kind) => (k === 'tray' ? (lang === 'ar' ? 'حوامل / سلالم الكابلات' : 'Cable tray / ladder') : (PRODUCTS.find(p => p.key === k)?.name ?? T(ITEMS[k as It].n)))
  const fac = h.fac ? FAC[h.fac] : null
  const pickArea = (id: string) => {
    const s = fac?.skids.find(x => x.id === id)
    if (!s || !fac) { setH({ area: id }); return }
    const gas = (s.gas ?? fac.gas)
    setH({ area: id, zone: s.zone === 'safe' ? 'safe' : s.zone === '0' || s.zone === '1' || s.zone === '2' ? s.zone : h.zone, gas: ['IIA', 'IIB', 'IIC'].includes(gas) ? gas : h.gas, tclass: /T(\d)/.exec(s.t ?? fac.t)?.[1] ?? h.tclass, offshore: fac.id === 'offshore' || fac.id === 'jetty' || h.offshore })
  }
  const rows = useMemo(() => st.items.map(it => { const q = quoteOf(it, h); return { it, q0: q, q: withSize(it, q, S, lang, siteOf(h)) } }), [st.items, h, S, lang])
  // the manual draft as the application engineer sees it
  const HEADF = ['zone', 'gas', 'tclass', 'taMax', 'ip', 'offshore'] as const
  const inputsOf = (it: Item): Record<string, string> => ({ qty: String(it.qty), variant: String(it.variant), material: it.material, ...(it.size ? { size: it.size.id } : {}), ...Object.fromEntries(HEADF.map(k => [k, String(h[k])])), ...(it.kind === 'tray' ? Object.fromEntries(Object.entries(it.tray).map(([k, v]) => [k, String(v)])) : {}) })
  const draft: DraftItem[] = rows.map(({ it, q }, i) => ({ id: it.id, title: (it.tag || `${i + 1}`) + ' — ' + kindName(it.kind), family, engine: it.kind, inputs: inputsOf(it), pns: (q?.lines ?? []).map(l => ({ pn: l.pn, qty: l.qty, status: l.status })) }))
  const draftSig = JSON.stringify(draft)
  const siteTxt = [h.fac, h.area, h.zone === 'safe' ? 'safe area' : 'Zone ' + h.zone, h.gas, 'T' + h.tclass, 'Ta ' + h.taMax + ' °C', 'IP' + h.ip, h.offshore ? 'offshore' : ''].filter(Boolean).join(', ')
  useEffect(() => { setDraft(family + '-manual', draft, siteTxt) }, [draftSig, siteTxt]) // eslint-disable-line react-hooks/exhaustive-deps
  const aeFix = (id: string, f: string, v: string) => {
    const it = st.items.find(x => x.id === id); if (!it) return false
    if (f === 'qty' && +v > 0) { setI(id, { qty: Math.round(+v) }); return true }
    if (f === 'material' && (v === 'grp' || v === 'ss')) { setI(id, { material: v }); return true }
    if (f === 'offshore') { setH({ offshore: /^(true|yes|1)$/i.test(v) }); return true }
    if ((HEADF as readonly string[]).includes(f)) { setH({ [f]: v.replace(/^(zone\s*|t(?=\d)|ip)/i, '') }); return true }
    if (it.kind === 'tray' && f in it.tray) { const o = (it.tray as Record<string, unknown>)[f]; setI(id, { tray: { ...it.tray, [f]: typeof o === 'number' ? (isFinite(+v) ? +v : o) : typeof o === 'boolean' ? /^(true|yes|1)$/i.test(v) : v } }); return true }
    return false
  }
  const aeRecord = () => ({ lines: rows.flatMap(({ it, q }) => (q?.lines ?? []).map((l): HistLine => ({ t: kindName(it.kind), fam: it.kind, eng: it.kind, inp: Object.entries(inputsOf(it)).map(([k, v]) => `${k} ${v}`).join(', ').slice(0, 400), pn: l.pn, qty: l.qty, note: l.status === 'confirm' ? 'confirm' : undefined }))) })
  const label = (it: Item, i: number) => (it.tag || `${t.product} ${i + 1}`) + ' — ' + kindName(it.kind)
  const allTsv = () => tsv(rows.filter(r => r.q).map((r, i) => ({ item: label(r.it, i), q: r.q! })))
  const explain = (it: Item, q: Quote | null, play?: 'assemble' | 'disassemble') => {
    const p = prodOf(it, q)
    if (!p) return
    const notes: Record<string, string> = {}
    q?.lines.forEach((l: Line) => { if (l.node) notes[l.node] = (notes[l.node] ? notes[l.node] + ' · ' : '') + (l.pn.length > 26 ? l.pn.split(/[ ,]/)[0] : l.pn) })
    const name = (it.tag ? it.tag + ' — ' : '') + kindName(it.kind)
    const question = lang === 'ar' ? `اشرح لي "${name}" على النموذج: كل قطعة ووظيفتها وترتيب ${play === 'disassemble' ? 'التفكيك' : 'التجميع'} ورقم القطعة إن وُجد، وما الذي يجب تأكيده قبل التسعير.` : `Teach me the "${name}" on the model: each part and what it does, the ${play === 'disassemble' ? 'disassembly' : 'assembly'} order, its part number where there is one, and what to confirm before pricing.`
    setHandoff({ view: { product: p.key, variant: p.variant, focus: [], explode: play ? 0 : 0.5, cut: 0, notes, play }, question, context: JSON.stringify({ site: siteOf(h), item: { tag: it.tag, qty: it.qty }, lines: q?.lines.map(l => `${l.qty} ${l.unit} ${l.pn} — ${l.desc}`) }).slice(0, 8000) })
    goLab(p.key)
  }
  const saveMaps = () => {
    const root: MapNode = { id: 'r', t: (lang === 'ar' ? 'طلب يدوي ' : 'Manual RFQ ') + new Date().toLocaleDateString(lang), src: 'rfq', kids: [
      ...(fac ? [{ id: 'site', t: T(fac.n), icon: fac.skids[0]?.shape, src: 'rfq', d: [h.zone === 'safe' ? 'safe area' : 'Zone ' + h.zone, h.gas, 'T' + h.tclass, 'Ta ' + h.taMax + ' °C', 'IP' + h.ip].join(' · ') }] : []),
      ...rows.map(({ it, q }, i) => ({ id: 'i' + i, t: label(it, i).slice(0, 70), icon: ICON[it.kind] ?? it.kind, src: 'rfq', kids: (q?.lines ?? []).slice(0, 12).map((l, j) => ({ id: `i${i}.${j}`, t: `${l.qty} × ${l.desc.slice(0, 50)}`, pn: l.pn, d: l.why, src: 'rfq' })) })),
    ] }
    saveMap(root.t, root, 'rfq'); setSaved(true)
  }
  const trayRows = rows.filter(({ it, q }) => it.kind === 'tray' && q && isSteelTray(q))
  const siteHash = `#og/facilities?${h.fac ? 'f=' + h.fac + '&' : ''}${h.area ? 's=' + h.area + '&' : ''}i=${[...new Set(st.items.map(i => (i.kind === 'st' ? 'lcs' : i.kind === 'exd' ? 'cs' : i.kind === 'sg' ? 'mcc' : i.kind)))].join(',')}&z=1`
  const printAll = () => {
    const stl = document.createElement('style'); stl.textContent = '@page { size: A3 landscape; margin: 8mm }'
    document.head.appendChild(stl); document.body.classList.add('pdraw')
    const done = () => { document.body.classList.remove('pdraw'); stl.remove(); removeEventListener('afterprint', done) }
    addEventListener('afterprint', done); print(); setTimeout(done, 60000)
  }

  const fname = (it: Item, i: number) => (it.tag || 'item-' + (i + 1)).replace(/[^\w-]+/g, '_')
  const partsOf = (it: Item, q: Quote | null) => {
    const sf = it.size && S?.[it.size.fam], sr = sf && sf.sizes.find(x => x.id === it.size!.id)
    if (sf && sr) return buildSized(sf, sr, undefined, it.size!.layout, it.size!.fill, it.size!.db, it.size!.lcs)
    const p = prodOf(it, q)
    return p ? productParts(p.key, p.variant, lang, it.material).parts : null
  }
  const offer = () => {
    const A = lang === 'ar'
    const items: OfferItem[] = rows.map(({ it, q }, i) => {
      const sf = it.size && S?.[it.size.fam], sr = sf && sf.sizes.find(x => x.id === it.size!.id)
      const el = svgs.current[it.id]
      const data: [string, string][] = sf && sr ? [[A ? 'العائلة' : 'Family', sf.name], [A ? 'المقاس' : 'Size', `${sr.id} · ${sizeText(sr)}`], ...(sr.cap ? [[A ? 'السعة' : 'Capacity', sr.cap] as [string, string]] : []), ...(sf.marking ? [[A ? 'الوسم' : 'Marking', sf.marking] as [string, string]] : []), [A ? 'المصدر' : 'Source', `${sf.dsrc.replace(/\.pdf$/, '')} p. ${pageOf(sr)}`]] : []
      return { no: i + 1, tag: it.tag, title: sf && sr ? `${sf.name}: ${sr.id}` : q?.title ?? kindName(it.kind), qty: it.qty, lines: q?.lines ?? [], checks: (q?.checks ?? []).map(c => ({ label: c.label, value: String(c.value), ok: c.ok, note: c.note })), svg: el ? new XMLSerializer().serializeToString(el) : undefined, data }
    })
    const site: [string, string][] = [[A ? 'المنشأة' : 'Facility', fac ? T(fac.n) : '—'], [A ? 'المنطقة' : 'Area', h.area || '—'], [A ? 'المنطقة الخطرة' : 'Zone', h.zone === 'safe' ? 'safe area' : 'Zone ' + h.zone], [A ? 'مجموعة الغاز' : 'Gas group', h.gas], ['T-class', 'T' + h.tclass], ['Ta max', h.taMax + ' °C'], ['IP', 'IP' + h.ip], [A ? 'بحري' : 'Offshore', h.offshore ? '✓' : '—'], ...(h.note ? [[A ? 'ملاحظة' : 'Note', h.note] as [string, string]] : [])]
    const html = offerHtml({ ref: (fac ? T(fac.n) + ' ' : '') + new Date().toISOString().slice(0, 10), site, lang }, items)
    const u = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
    const w = window.open(u, '_blank'); if (!w) download(new Blob([html], { type: 'text/html' }), 'technical-offer.html')
    setTimeout(() => URL.revokeObjectURL(u), 120000)
  }
  const glb = async (it: Item, q: Quote | null, i: number) => { const parts = partsOf(it, q); if (parts) download(await glbOf(parts), `model-${fname(it, i)}.glb`) }

  const cur = rows.find(r => r.it.id === focus) ?? rows[rows.length - 1]
  const W = WTX[lang]
  const win = <section className="rfqwin" aria-label={W.h}>
    <div className="rfqwin-top"><b>{W.h}</b>
      <div className="rfqwin-chips">{rows.map(({ it }, i) => <button key={it.id} className={cur?.it.id === it.id ? 'on' : ''} onClick={() => setFocus(it.id)}>{(it.tag || `${i + 1}`) + ' · ' + kindName(it.kind).split(/[:(]/)[0]}</button>)}</div></div>
    {!cur ? <div className="rfqwin-empty"><p>{W.empty}</p><div className="row">{KINDS[family].map(k => <button key={k} onClick={() => add(k)}>+ {kindName(k).split(/[:(]/)[0]}</button>)}</div></div>
      : <div className="rfqwin-body">
        <div className="rfqwin-3d">
          {cur.it.kind === 'tray' ? (trayRows.length ? <Suspense fallback={<p className="note">…</p>}><ProjectWin systems={trayRows.map(({ it, q }, i) => ({ n: [label(it, i), label(it, i)], spec: it.tray, quote: q }))} lang={lang} title={W.tray} /></Suspense> : <p className="note">{W.trayNo}</p>)
            : exConfigurable(cur.it.kind) ? <div className="rfqwin-live" ref={setLiveHost} />
            : (() => { const parts = partsOf(cur.it, cur.q); return parts ? <Suspense fallback={<p className="note">…</p>}><PartsView3D parts={parts} fitKey={cur.it.id + JSON.stringify(cur.it.size ?? cur.it.variant)} t={V3D_TX[lang]} list={false} /></Suspense> : <p className="note">{W.no3d}</p> })()}
        </div>
        <div className="rfqwin-pn"><h4>{W.pns}</h4>
          {cur.q?.lines.length ? <table className="facts"><tbody>{cur.q.lines.map((l, j) => <tr key={j}><td><code className="pn">{l.pn}</code> <b>× {l.qty} {l.unit}</b> <span className={'lst ' + l.status}>{l.status === 'cat' ? t.cat : t.confirm}</span><br /><small>{l.desc}</small></td></tr>)}</tbody></table> : <p className="note">{W.noPn}</p>}
          <p className="note">{W.how}</p></div>
      </div>}
  </section>
  return <div className="rfqman">
    {winHost ? createPortal(win, winHost) : win}
    <h2>{t.title}</h2>
    <p className="note">{t.intro}</p>
    <section className="card"><h3>{t.site}</h3>
      <div className="qform">
        <label>{t.fac}<select value={h.fac} onChange={e => setH({ fac: e.target.value, area: '' })}><option value="">{t.any}</option>{FACILITIES.map(f => <option key={f.id} value={f.id}>{T(f.n)}</option>)}</select></label>
        <label>{t.area}<select value={h.area} disabled={!fac} onChange={e => pickArea(e.target.value)}><option value="">{t.any}</option>{fac?.skids.map(s => <option key={s.id} value={s.id}>{T(s.n)} · {T(LOC_TX[s.loc])}</option>)}</select></label>
        <label>{t.zone}<select value={h.zone} onChange={e => setH({ zone: e.target.value })}><option value="0">Zone 0</option><option value="1">Zone 1</option><option value="2">Zone 2</option><option value="safe">{lang === 'ar' ? 'منطقة آمنة' : 'Safe area'}</option></select></label>
        <label>{t.gas}<select value={h.gas} onChange={e => setH({ gas: e.target.value })}>{['IIA', 'IIB', 'IIC'].map(g => <option key={g}>{g}</option>)}</select></label>
        <label>{t.tclass}<select value={h.tclass} onChange={e => setH({ tclass: e.target.value })}>{[1, 2, 3, 4, 5, 6].map(x => <option key={x} value={x}>T{x}</option>)}</select></label>
        <label>{t.ta}<select value={h.taMax} onChange={e => setH({ taMax: e.target.value })}>{['40', '45', '50', '55', '60'].map(x => <option key={x} value={x}>+{x} °C</option>)}</select></label>
        <label>{t.ip}<select value={h.ip} onChange={e => setH({ ip: e.target.value })}>{['54', '55', '65', '66', '67'].map(x => <option key={x} value={x}>IP{x}</option>)}</select></label>
        <label className="ck"><input type="checkbox" checked={h.offshore} onChange={e => setH({ offshore: e.target.checked })} /> {t.off}</label>
        <label className="wide">{t.note}<input value={h.note} onChange={e => setH({ note: e.target.value })} /></label>
      </div>
      {h.area && <p className="note">{t.fromArea}: {fac?.skids.find(s => s.id === h.area) && T(fac.skids.find(s => s.id === h.area)!.n)}</p>}
    </section>

    <section className="card"><h3>{t.items}</h3>
      {!st.items.length && <p className="note">{t.empty}</p>}
      {rows.map(({ it, q0, q }, i) => {
        const gasCk = it.size ? q?.checks.find(c => c.label.startsWith('Gas group (chosen') || c.label.startsWith('مجموعة الغاز (الغلاف')) : undefined
        const P = PRODUCTS.find(p => p.key === it.kind)
        const m: ItemMap = { id: it.id, engine: it.kind === 'tray' ? 'tray' : (['st', 'exd', 'db', 'sg'].includes(it.kind) ? it.kind : 'none') as ItemMap['engine'], qty: it.qty, tray: it.tray, site: siteOf(h), assumptions: [] }
        return <div key={it.id} className={'mitem' + (cur?.it.id === it.id ? ' focus' : '')} onFocusCapture={() => setFocus(it.id)} onClick={() => setFocus(it.id)}>
          <div className="qform">
            <label>{t.product}<select value={it.kind} onChange={e => setI(it.id, { kind: e.target.value as Kind, variant: 0, size: null, ex: null })}>{KINDS[family].map(k => <option key={k} value={k}>{kindName(k)}</option>)}</select></label>
            <label>{t.tag}<input value={it.tag} placeholder="e.g. LCS-101" onChange={e => setI(it.id, { tag: e.target.value })} /></label>
            {it.kind !== 'tray' && <label>{t.qty}<input type="number" min={1} value={it.qty} onChange={e => setI(it.id, { qty: Math.max(1, +e.target.value) })} /></label>}
            {P && P.variants && P.key !== 'ct' && <label>{t.cfg}<select value={it.variant} onChange={e => setI(it.id, { variant: +e.target.value })}>{P.variants.map((v, j) => <option key={j} value={j}>{v}</option>)}</select></label>}
            {P?.materials && <label>{t.mat}<select value={it.material} onChange={e => setI(it.id, { material: e.target.value as Material })}><option value="grp">{t.grp}</option><option value="ss">{t.ss}</option></select></label>}
            <button className="del" onClick={() => setSt(s => ({ ...s, items: s.items.filter(x => x.id !== it.id) }))}>{t.del}</button>
          </div>
          {SIZE_TYPES[it.kind] && (S ? <div className="szbox"><h4 className="szsum">{lang === 'ar' ? 'المقاس الدقيق من الكتالوج (يتغيّر رقم القطعة والمخطط والنموذج معه)' : 'Exact catalogue size (the part number, drawing and 3D follow it)'}{it.size ? <> — <b>{it.size.id}</b> <code className="pn">{it.size.pn}</code></> : null}</h4>
            <SizeStepper S={S} types={SIZE_TYPES[it.kind]} value={it.size ?? null} onChange={v => setI(it.id, { size: v })} lang={lang} show3d={false} />
            {gasCk && <p className={'szgas ' + (gasCk.ok === false ? 'bad' : gasCk.ok ? 'ok' : 'cf')}>{gasCk.ok === false ? '✗' : gasCk.ok ? '✓' : '?'} <b>{gasCk.label}: {gasCk.value}</b> — {gasCk.note}</p>}</div> : null)}
          {it.kind === 'tray' ? <QuotePanel m={m} lang={lang} label={label(it, i)} openInputs onChange={x => setI(it.id, { tray: x.tray })} />
            : exConfigurable(it.kind) ? <ExConfig kind={it.kind} value={it.ex} onChange={v => setI(it.id, { ex: v })} lang={lang} liveHost={cur?.it.id === it.id ? liveHost : undefined} />
            : q0 ? <QuotePanel m={m} lang={lang} label={label(it, i)} onChange={x => { setI(it.id, { qty: x.qty }); const s = x.site; setH({ zone: s.zone == null ? h.zone : String(s.zone), gas: s.gas ?? h.gas, tclass: s.tclass ? String(s.tclass) : h.tclass, taMax: s.taMax != null ? String(s.taMax) : h.taMax, ip: s.ip ? String(s.ip) : h.ip, offshore: !!s.offshore }) }} />
            : <div className="callout"><p><Icon k={it.kind} size={24} /> <b>{kindName(it.kind)}</b> — {t.typical}: {ITEMS[it.kind as It]?.ex}</p><p className="note">{t.noEngine}</p></div>}
        </div>
      })}
      <div className="row"><button className="primary" onClick={() => add()}>+ {t.add}</button>
        {st.items.length > 0 && <button onClick={() => { if (sure) { setSt({ head: blankHead, items: [] }); setSure(false); setSaved(false) } else { setSure(true); setTimeout(() => setSure(false), 3000) } }}>{sure ? t.sure : t.clear}</button>}</div>
    </section>

    {rows.length > 0 && <section className="card pkg"><h3>{t.pkg}</h3>
      <h4>{t.bom}</h4>
      <div className="qtab"><table><thead><tr><th>#</th><th>{t.tag}</th><th>{lang === 'ar' ? 'رقم القطعة' : 'Part number'}</th><th>{t.qty}</th><th>{lang === 'ar' ? 'الوصف' : 'Description'}</th><th>{lang === 'ar' ? 'الحالة' : 'Status'}</th></tr></thead>
        <tbody>{rows.flatMap(({ it, q }, i) => (q?.lines.length ? q.lines : [null]).map((l, j) => <tr key={it.id + j}>
          <td>{j === 0 ? i + 1 : ''}</td><td>{j === 0 ? (it.tag || '—') : ''}</td>
          <td>{l ? <code className="pn">{l.pn}</code> : <i>{t.none}</i>}</td><td className="num">{l ? `${l.qty} ${l.unit}` : it.qty}</td>
          <td>{l ? l.desc : kindName(it.kind)}</td><td>{l ? <span className={'lst ' + l.status}>{l.status === 'cat' ? t.cat : t.confirm}</span> : <span className="lst confirm">{t.confirm}</span>}</td></tr>))}</tbody></table></div>
      <div className="row">
        <button onClick={async () => { try { await navigator.clipboard.writeText(allTsv()); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* blocked */ } }}>{copied ? t.copied : t.copy}</button>
        <button onClick={() => download(new Blob(['﻿' + allTsv().split('\n').map(r => r.split('\t').map(c => '"' + c.replace(/"/g, '""') + '"').join(',')).join('\n')], { type: 'text/csv' }), 'rfq-bom.csv')}>{t.csv}</button>
        <a className="btn" href={siteHash}>{t.onSite} →</a>
        {trayRows.length > 1 && <button className="primary" onClick={() => openTraySystems(trayRows.map(({ it, q }) => ({ name: (it.tag ? it.tag + ' · ' : '') + `${it.tray.widthIn} in, ${it.tray.runM} m`, spec: it.tray, quote: q! })), lang)}>{lang === 'ar' ? `ابنِ أنظمة الحوامل الـ${trayRows.length} في مشروع ثلاثي واحد` : `Build all ${trayRows.length} tray systems as one 3D project`} →</button>}
        <button onClick={saveMaps} disabled={saved}>{saved ? '✓ ' + t.saved : t.save}</button>
      </div>
      <div className="row"><button className="primary" onClick={offer}>⤓ {t.offer}</button></div>
      <p className="note">{t.offerNote}</p>

      <h4>{t.learn}</h4>
      <ul className="learn3d">{rows.map(({ it, q }, i) => { const p = prodOf(it, q); return <li key={it.id}><Icon k={ICON[it.kind] ?? it.kind} size={22} /> <b>{label(it, i)}</b>
        {p ? <span className="row"><button onClick={() => explain(it, q)}>{t.open3d}</button><button onClick={() => explain(it, q, 'assemble')}>{t.asm}</button><button onClick={() => explain(it, q, 'disassemble')}>{t.dis}</button>
          {it.kind === 'tray' && q && isSteelTray(q) && <button className="primary" onClick={() => openTraySystem(it.tray, q, lang)}>{t.route} →</button>}</span> : it.ex ? <span className="note"> — <code>{it.ex.pn}</code> {t.exIn}</span> : <span className="note"> — {t.noEngine}</span>}</li> })}</ul>

      <h4>{t.drawings}</h4>
      <p className="note">{t.drawNote}</p>
      <div className="row"><button onClick={printAll}>⎙ {t.print}</button></div>
      <div className="drawings">{rows.map(({ it, q }, i) => { const p = prodOf(it, q)
        const sf = it.size && S?.[it.size.fam], sr = sf && sf.sizes.find(x => x.id === it.size!.id)
        if (sf && sr) return <figure key={it.id} className="drawing">
          <SizeDrawing ref={el => { svgs.current[it.id] = el }} f={sf} r={sr} pn={it.size!.pn} lang={lang} tag={it.tag || String(i + 1)} layout={it.size!.layout} />
          <figcaption><button onClick={() => { const el = svgs.current[it.id]; if (el) download(new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(el)], { type: 'image/svg+xml' }), `drawing-${(it.tag || 'item-' + (i + 1)).replace(/[^\w-]+/g, '_')}.svg`) }}>⤓ {t.svg}</button>
            <button onClick={() => { const v = it.size!.db && sf.dbcat ? judgeDb(sf, sr, it.size!.db) : null, vl = it.size!.lcs && sf.lcscat ? judgeLcs(sf, sr, it.size!.lcs) : null; download(new Blob([dxfOf(sf, sr, it.size!.pn, it.tag || String(i + 1), it.size!.layout, v ? v.glands.map(g => g.thread ?? 'M25') : vl ? vl.entries.map(e => e.thread ?? 'M20') : [])], { type: 'application/dxf' }), `drawing-${fname(it, i)}.dxf`) }}>⤓ {t.dxf}</button>
            <button onClick={() => glb(it, q, i)}>⤓ {t.glb}</button></figcaption>
        </figure>
        if (!p) return null
        const pns: Record<string, string> = {}; q?.lines.forEach(l => { if (l.node && !pns[l.node]) pns[l.node] = l.pn })
        return <figure key={it.id} className="drawing">
          <PartsDrawing ref={el => { svgs.current[it.id] = el }} product={p.key} variant={p.variant} material={it.material} lang={lang} title={kindName(it.kind)} tag={it.tag || String(i + 1)} sheet={`${i + 1} / ${rows.filter(r => prodOf(r.it, r.q)).length}`} pns={pns} />
          <figcaption><AddBS shot={() => svgs.current[it.id] ?? null} item={() => ({ kind: 'drawing', conf: true, title: kindName(it.kind) + (it.tag ? ' · ' + it.tag : ''), text: Object.entries(pns).map(([k, v]) => `${k} | ${v}`).join('\n') })} /><button onClick={() => { const el = svgs.current[it.id]; if (el) download(new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(el)], { type: 'image/svg+xml' }), `drawing-${(it.tag || 'item-' + (i + 1)).replace(/[^\w-]+/g, '_')}.svg`) }}>⤓ {t.svg}</button><button onClick={() => glb(it, q, i)}>⤓ {t.glb}</button></figcaption>
        </figure> })}</div>
    </section>}
    {st.items.length > 0 && <InquiryAsk kinds={st.items.map(i => i.kind)} head={{ ...h, zone: h.zone === 'safe' ? '' : h.zone }} lang={lang} />}
    {draft.length > 0 && <AePanel items={draft} site={siteTxt} lang={lang} family={family} onFix={aeFix} record={aeRecord} />}
  </div>
}
