// Cable tray products in three layers, the same frame as the Ex products and the Oil & Gas Academy:
// the illustration window on top, the cards under it, the RFQ under the cards, Overview → Ask → In depth at the side.
//   Layer 1: every product line of the tray catalogue, grouped by what the tray is made as. RFQ = the project RFQ.
//   Layer 2: one product line, its component kinds in the order a system is built, every family in them. RFQ = the line's list.
//   Layer 3: one family. RFQ = the product itself: the inputs change the catalogue number, the size and the drawing.
// Every family, catalogue number, size, page and part-numbering key comes from the private register of the B-Line
// catalogue at run time (public/eaton: bline.json, traykeys.json, bline/<family>.jpg); this file holds no catalogue data.
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLang } from '../i18n'
import { FAMS, KIND_CODE, SYSTEMS, lookup, type RFam } from '../lib/blineLookup'
import { hashQuery, syncQuery } from '../lib/nav'
import { peekTrayHandoff, setHandoff, TRAY_EVENT } from '../lib/handoff'
import { SAMPLE, type TraySys } from '../lib/trayLayout'
import type { TraySpec } from '../content/quoteCatalog'
import { itemFor, KIND3D, mtlOfLine, type Built3D } from '../lib/trayFamily3d'
import type { Kind } from '../lib/trayKit'
import { cleanProd, pFromFocus, prodTurns, pToFocus, setKnown, type PView } from '../lib/prodPrompt'
import { CAT_TX, KIND_ORDER, KIND_TX, MAT_TX, catOf, matsOf, type Cat, type Mat } from '../content/tray/kinds'
import type { DeepChapter, Tx } from '../content/deep'
import type { AnyView } from '../lib/teacher'
import type { Piece } from '../lib/trayKit'
import Teacher from './Teacher'
import PageAI, { AgentOv } from './PageAI'
import { ElPick, type El } from '../lib/elPick'
import { deepFor } from '../content/deep'

import type { OKey } from '../lib/okeys'
import { ETYPES } from '../content/eng'
import { docsChapter, engChapters } from './engChapters'
const OrderCode = lazy(() => import('./OrderCode'))
import OvAdds, { OvReg } from './OvAdds'
import ProdOv from './ProdStructUI'
import { QS } from '../content/structure'
import { SecFig } from './AnsLesson'
import { TRAY_KIND } from '../content/ovPics'
import ThreeBoard, { type Three } from './ThreeBoard'
import AddBS from './AddBS'
const DeepLayers = lazy(() => import('./DeepLib').then(m => ({ default: m.DeepLayers })))
const TrayPartDrawing = lazy(() => import('./TrayPartDrawing'))
const ProjectWin = lazy(() => import('./TrayWin3D').then(m => ({ default: m.ProjectWin })))
const ItemWin = lazy(() => import('./TrayWin3D').then(m => ({ default: m.ItemWin })))

type Key = { page: string; ex: string; series: Record<string, string[]>; mat: [string, string][]; type: [string, string][]; width: string[]; len: Record<string, string>; note: string }
type Keys = Record<string, Key>
// the B-Line key as an ordering code read segment by segment (series, material, type, width, length)
function trayOKey(K: Key): OKey {
  const se = Object.keys(K.series)[0], lens = [...new Set(Object.values(K.series).flat())]
  return { ex: K.ex, src: `B-Line catalogue p. ${K.page}`, note: K.note || undefined, segs: [
    { c: se, t: 'Series', o: Object.entries(K.series).map(([x, l]) => [x, `lengths ${l.map(v => K.len[v] ?? v).join(', ')}`] as [string, string]), ch: 'tseries', sep: '' },
    { c: K.mat[0][0], t: 'Material', o: K.mat, ch: 'tmat', sep: '' },
    { c: K.type.find(x => x[0] === '09')?.[0] ?? K.type[0][0], t: 'Type: bottom or rung spacing', o: K.type, ch: 'ttype', sep: '' },
    { c: K.width.includes('24') ? '24' : K.width[0], t: 'Width (inches)', o: K.width.map(w => [w, `${+w} in`] as [string, string]), ch: 'twidth', sep: '-' },
    { c: K.series[se][0], t: 'Length (inches)', o: lens.map(v => [v, K.len[v] ?? v, 'the series decides which lengths exist'] as [string, string, string]), ch: 'tlen', sep: '-' },
  ] }
}
type Sys = { id: string; title: string; cat: Cat; mats: Mat[]; fams: RFam[] }
type KSel = { series: string; mat: string; type: string; width: string; len: string }
type RSel = { row: number; tok: Record<string, string> }
type Row = { x: string; qty: number; pn: string }
// the standard project's options: material, width, cover, levels, bend radius
type StdM = 'hdg' | 'pg' | 'al' | 'ss' | 'frp' | 'wm'
type StdOpt = { m: StdM; w: number; cover: TraySpec['cover']; lv: number; r: number }
const STD_M: [StdM, [string, string]][] = [['hdg', ['Steel, hot-dip galvanized', 'فولاذ مجلفن بالغمس الساخن']], ['pg', ['Steel, pre-galvanized', 'فولاذ مجلفن مسبقًا']], ['al', ['Aluminium', 'ألومنيوم']], ['ss', ['Stainless steel', 'فولاذ مقاوم للصدأ']], ['frp', ['GRP (glass-reinforced plastic)', 'GRP (بلاستيك مقوّى بالألياف الزجاجية)']], ['wm', ['Wire basket', 'سلة سلكية']]]
const specOf = (o: StdOpt, base: TraySpec = SAMPLE): TraySpec => ({ ...base, system: o.m === 'frp' ? 'frp' : 'steel', finish: o.m === 'pg' ? 'P' : 'G', mtl: o.m === 'al' || o.m === 'ss' || o.m === 'wm' ? o.m : undefined, widthIn: o.w, cover: o.cover, levels: o.lv, radiusIn: o.r })
const mOfMtl = (m: string): StdM => (m === 'al' ? 'al' : m === 'ss' ? 'ss' : m === 'frp' ? 'frp' : m === 'wm' ? 'wm' : 'hdg')
type Req = { mat: '' | Mat; w: string }

let keysP: Promise<Keys | null> | null = null
function useKeys() {
  const [k, setK] = useState<Keys | null | undefined>(undefined)
  useEffect(() => { let on = true; keysP ??= fetch('eaton/traykeys.json').then(r => (r.ok ? r.json() as Promise<Keys> : null)).catch(() => null); keysP.then(v => { if (on) setK(v) }); return () => { on = false } }, [])
  return k
}
// catalogue extracts, packed one file per product line (public/eaton/blinepk/<line>.json: family → base64 jpeg)
const packs = new Map<string, Promise<Record<string, string>>>()
const urls: Record<string, string> = {}
function loadPack(s: string) {
  let p = packs.get(s)
  if (!p) { p = fetch(`eaton/blinepk/${s}.json`).then(r => (r.ok ? r.json() as Promise<Record<string, string>> : {})).catch(() => ({} as Record<string, string>)).then((m: Record<string, string>) => { for (const [x, b] of Object.entries(m)) urls[x] ??= URL.createObjectURL(new Blob([Uint8Array.from(atob(b), c => c.charCodeAt(0))], { type: 'image/jpeg' })); return m }); packs.set(s, p) }
  return p
}
const img = (x: string) => urls[x] ?? ''
const CATS: Cat[] = ['ladder', 'basket', 'channel', 'fix', 'app']
const CAT_C: Record<Cat, string> = { ladder: '#e8590c', basket: '#0c8599', channel: '#5f3dc4', fix: '#2b8a3e', app: '#868e96' }
const TOK = /\((Prefix|Pre|\*\*|\*|‡|†|X)\)/g
const FIN = /\b(HDGAF|HDG|GRN|ZN|CZ|SS4|SS6|PG|G90)\b/g
// widths in inches read from a row: "6 (152)", "2 · (51)", or the width segment of the catalogue number
function rowWidth(v: [string, string, string]): number | null {
  const seg = /^[^-]*-(\d{2})-/.exec(v[0].replace(/\s+/g, ''))
  if (seg && +seg[1] > 0 && +seg[1] <= 48) return +seg[1]
  const m = /(?:^|[^\d/])(\d{1,2})(?:\s*·)?\s*\((\d{2,4})\)/.exec(v[2])
  if (m && Math.abs(+m[2] / +m[1] - 25.4) < 1.6) return +m[1]
  return null
}
const widthsOf = (f: RFam, k?: Key) => (k ? k.width.map(Number) : [...new Set(f.v.map(rowWidth).filter((x): x is number => x != null))]).sort((a, b) => a - b)
const finsOf = (f: RFam, k?: Key) => [...new Set([...(k?.mat.map(m => m[0]) ?? []), ...[...(f.f.join(' ') + ' ' + f.v.map(v => v[0]).join(' ')).matchAll(FIN)].map(m => m[1])])]
const tokensOf = (pn: string) => [...new Set([...pn.matchAll(TOK)].map(m => m[0]))]
const fillPn = (pn: string, tok: Record<string, string>) => pn.replace(TOK, t => tok[t] || t)
const wTxt = (ws: number[]) => (!ws.length ? '' : ws.length === 1 ? `${ws[0]}"` : `${ws[0]}–${ws[ws.length - 1]}"`)

const TT = {
  en: { sys: 'Cable tray system', none: 'The private catalogue register is not part of this build, so the tray explorer has nothing to show here.', back: 'Back', req: 'Site', mat: 'Material', w: 'Width', any: 'any',
    hint1: 'Pick a product line: the layers go deeper from the line to its component kinds to one family.', hint2: 'Tap a family to open it.', hint3: 'Try the sizes and options below: the catalogue number and the drawing follow. The RFQ itself is on the RFQ page.',
    ov: 'Overview', ask: 'Ask', deep: 'In depth', rfq1: 'Project RFQ: the whole inquiry', cfgH: 'Try the catalogue key: the 3D and the number follow', rfqOne: 'The RFQ, for a whole project or a single item, is in one place: the RFQ section, with the live 3D window at its top.', rfqGo: 'Open the RFQ', rfq2: 'Product line RFQ', rfq3: 'Product RFQ', fams: 'families', nos: 'catalogue numbers', open: 'Open →',
    add: 'Add to the line RFQ', added: 'Added', copy: 'Copy the list', copied: 'Copied', qty: 'Qty', code: 'Catalogue no.', ours: 'Our no.', page: 'Page', kind: 'Kind', fam: 'Family', rows: 'lines', cfm: 'confirm',
    fits: 'Fits the inquiry', nofit: 'Does not fit the inquiry', unk: 'Pages do not say: confirm', setReq: 'Set the material and width above: every card then shows whether the catalogue lists it.',
    fromDraw: 'No catalogue-number table for this family in the register (it is shown as a drawing or a key on the page): quote it from the catalogue page and confirm.', size: 'Size / row', fin: 'Finish codes', src: 'Source',
    tokH: 'Fill the code letters the catalogue leaves open', tokPre: 'prefix (series and material): defined on the catalogue\'s prefix page, confirm', tokOpt: 'option code: see the catalogue page', matches: 'matches the catalogue pattern', notMatch: 'not yet a full catalogue number',
    series: 'Series', type: 'Type', len: 'Length', keyN: 'Part-numbering key', example: 'Catalogue example', drawN: 'Drawing from the 3D model (follows the options)', inRfq: 'in the project RFQ', fromRfq: 'From the project RFQ',
    stdP: 'Standard project', stdBack: 'Back to the standard project', rfqP: 'Project from the RFQ', v3: '3D', v2: 'B-Line catalogue', cover: 'Cover', cNone: 'none', cSolid: 'solid', cVent: 'ventilated', lv: 'Levels', rad: 'Radius',
    stdNote: 'A standard project from the 3D library, changed by the options; numbers show only where the B-Line register lists them. Build a project on the RFQ page and this window shows that project.',
    lineN: 'This line\'s material on the standard project: the chips light up each component kind.', no3d: 'No 3D model for this line yet: its families are shown from the catalogue.', no3dF: 'No 3D model for this family yet: shown from the catalogue page.',
    approx: '3D from the library, close to this family: confirm the details on the catalogue page.', asmN: 'Assemble and take apart: every piece with its B-Line number' },
  ar: { sys: 'منظومة حوامل الكابلات', none: 'سجل الكتالوج الخاص ليس جزءًا من هذه النسخة، فلا يعرض مستكشف الحوامل شيئًا هنا.', back: 'رجوع', req: 'الطلب', mat: 'المادة', w: 'العرض', any: 'أي',
    hint1: 'اختر خط منتجات: الطبقات تتعمق من الخط إلى أنواع مكوناته ثم إلى عائلة واحدة.', hint2: 'اختر عائلة لتفتحها.', hint3: 'جرّب المقاسات والخيارات بالأسفل: يتبعها رقم الكتالوج والرسم. أما طلب العرض نفسه ففي صفحة طلب العرض.',
    ov: 'نظرة عامة', ask: 'اسأل', deep: 'بعمق', rfq1: 'طلب المشروع: الطلب كاملًا', cfgH: 'جرّب مفتاح الكتالوج: يتبعه النموذج والرقم', rfqOne: 'طلب العرض، لمشروع كامل أو لبند واحد، في مكان واحد: قسم طلب العرض مع نافذة ثلاثية الأبعاد حية في أعلاه.', rfqGo: 'افتح طلب العرض', rfq2: 'طلب خط المنتجات', rfq3: 'طلب المنتج', fams: 'عائلة', nos: 'رقم كتالوج', open: 'افتح ←',
    add: 'أضف إلى طلب الخط', added: 'أضيف', copy: 'انسخ القائمة', copied: 'نُسخت', qty: 'الكمية', code: 'رقم الكتالوج', ours: 'رقمنا', page: 'الصفحة', kind: 'النوع', fam: 'العائلة', rows: 'بنود', cfm: 'للتأكيد',
    fits: 'يناسب الطلب', nofit: 'لا يناسب الطلب', unk: 'الصفحات لا تذكر: للتأكيد', setReq: 'حدّد المادة والعرض بالأعلى: تُظهر كل بطاقة عندها هل يدرجها الكتالوج.',
    fromDraw: 'لا جدول أرقام كتالوج لهذه العائلة في السجل (تظهر في الصفحة رسمًا أو مفتاحًا): سعّرها من صفحة الكتالوج وأكّدها.', size: 'المقاس / السطر', fin: 'رموز التشطيب', src: 'المصدر',
    tokH: 'املأ رموز الحروف التي يتركها الكتالوج مفتوحة', tokPre: 'البادئة (السلسلة والمادة): معرّفة في صفحة البادئة في الكتالوج، للتأكيد', tokOpt: 'رمز خيار: راجع صفحة الكتالوج', matches: 'يطابق نمط الكتالوج', notMatch: 'ليس رقم كتالوج كاملًا بعد',
    series: 'السلسلة', type: 'النوع', len: 'الطول', keyN: 'مفتاح ترقيم القطع', example: 'مثال الكتالوج', drawN: 'رسم من النموذج ثلاثي الأبعاد (يتبع الخيارات)', inRfq: 'في طلب المشروع', fromRfq: 'من طلب المشروع',
    stdP: 'المشروع القياسي', stdBack: 'العودة إلى المشروع القياسي', rfqP: 'المشروع من طلب العرض', v3: 'ثلاثي الأبعاد', v2: 'كتالوج B-Line', cover: 'الغطاء', cNone: 'بدون', cSolid: 'مصمت', cVent: 'مهوّى', lv: 'المستويات', rad: 'نصف القطر',
    stdNote: 'مشروع قياسي من مكتبة النماذج تغيّره الخيارات؛ تظهر الأرقام فقط حيث يذكرها سجل B-Line. أنشئ مشروعًا في صفحة طلب العرض فتعرض هذه النافذة ذلك المشروع.',
    lineN: 'مادة هذا الخط على المشروع القياسي: تضيء الشارات كل نوع من المكونات.', no3d: 'لا نموذج ثلاثي الأبعاد لهذا الخط بعد: تُعرض عائلاته من الكتالوج.', no3dF: 'لا نموذج ثلاثي الأبعاد لهذه العائلة بعد: تُعرض من صفحة الكتالوج.',
    approx: 'نموذج من المكتبة قريب من هذه العائلة: أكّد التفاصيل من صفحة الكتالوج.', asmN: 'التجميع والتفكيك: كل قطعة برقم B-Line' },
}

// win1: the window of the first layer (the guided tray route with its B-Line numbers); it brings its own Ask

// on a phone the path can be wider than its space: show its end, the level the reader is on
const crumbEnd = (el: HTMLElement | null) => { if (el) requestAnimationFrame(() => { el.scrollLeft = getComputedStyle(el).direction === 'rtl' ? -el.scrollWidth : el.scrollWidth }) }
export default function TrayProdExplorer({ win1 }: { win1?: ReactNode } = {}) {
  const { lang } = useLang()
  const ar = lang === 'ar', t = TT[lang], T = (x: Tx) => (ar ? x[1] : x[0])
  const keys = useKeys()
  const q0 = useMemo(hashQuery, [])
  const [sy, setSy] = useState<string | null>(q0.get('sy'))
  const [fx, setFx] = useState<string | null>(q0.get('f'))
  const [grp, setGrp] = useState<string | null>(q0.get('g'))
  const [req, setReq] = useState<Req>({ mat: '', w: '' })
  const [subtitle, setSubtitle] = useState('')
  const [barHost, setBarHost] = useState<HTMLDivElement | null>(null)
  const [el, setEl] = useState<El | null>(null) // the piece tapped in the family's 3D window
  useEffect(() => { setEl(null) }, [fx])
  const [rows] = useState<Record<string, Row[]>>({}) // lines now live in the one RFQ section
  const [ksel, setKsel] = useState<Record<string, KSel>>({})
  const [rsel, setRsel] = useState<Record<string, RSel>>({})
  // the project window: the standard project (options flip it) until a project RFQ hands over its systems
  const [std, setStd] = useState<StdOpt>({ m: 'hdg', w: 24, cover: 'ventilated', lv: 2, r: 24 })
  const [fromRfq, setFromRfq] = useState(() => !!peekTrayHandoff())
  const [hTick, setHTick] = useState(0)
  useEffect(() => { const f = () => { setFromRfq(true); setHTick(x => x + 1) }; window.addEventListener(TRAY_EVENT, f); return () => window.removeEventListener(TRAY_EVENT, f) }, [])
  const [mode, setMode] = useState<'3d' | '2d'>('2d')
  const [b3, setB3] = useState<Built3D | null | undefined>(undefined)

  const systems = useMemo<Sys[]>(() => Object.entries(SYSTEMS).map(([id, title]) => ({ id, title, cat: catOf(id, title), mats: matsOf(title), fams: FAMS.filter(f => f.s === id) })), [])
  const byX = useMemo(() => Object.fromEntries(FAMS.map(f => [f.x, f])) as Record<string, RFam>, [])
  useEffect(() => { setKnown(systems.map(s => s.id), FAMS.map(f => f.x)) }, [systems])

  const S = systems.find(s => s.id === sy) ?? null
  const [, setPk] = useState(0)
  const packLine = fx ? byX[fx]?.s : sy
  useEffect(() => { if (packLine) loadPack(packLine).then(() => setPk(x => x + 1)) }, [packLine])
  const F = fx ? byX[fx] ?? null : null
  const fS = F ? systems.find(s => s.id === F.s) ?? null : S
  const layer = F ? 3 : S ? 2 : 1
  const go = (s: string | null, f: string | null = null) => { setSy(s); setFx(f); setSubtitle('') }
  const navFirst = useRef(true)
  useEffect(() => { syncQuery({ g: sy || fx ? null : grp, sy: fx ? null : sy, f: fx }, navFirst.current); navFirst.current = false }, [sy, fx, grp])
  const back = () => (F ? go(F.s) : go(null))
  const K = F && keys ? keys[F.x] : undefined
  const [jump, setJump] = useState<{ id: string; n: number } | undefined>(undefined)
  const kindsOf = (s: Sys) => KIND_ORDER.filter(k => s.fams.some(f => f.k === k))

  // ---- does a family fit the inquiry (material and width)? '?' when the register does not say
  const suits = (f: RFam): 'ok' | 'no' | '?' => {
    if (!req.mat && !req.w) return '?'
    let unk = false
    if (req.mat) { const ms = systems.find(s => s.id === f.s)?.mats ?? []; if (!ms.length) unk = true; else if (!ms.includes(req.mat)) return 'no' }
    if (req.w) { const ws = widthsOf(f, keys?.[f.x]); if (!ws.length) unk = true; else if (!ws.includes(+req.w)) return 'no' }
    return unk ? '?' : 'ok'
  }
  const fit = (f: RFam) => { if (!req.mat && !req.w) return null; const s = suits(f); return <span className={'px-fit ' + s}>{s === 'ok' ? '✓ ' + t.fits : s === 'no' ? '✗ ' + t.nofit : '? ' + t.unk}</span> }
  const badge = (f: RFam) => { const s = systems.find(z => z.id === f.s); const ws = widthsOf(f, keys?.[f.x]); const fn = finsOf(f, keys?.[f.x])
    return <span className="vc-zone">{s?.mats.length ? <i className="z2">{s.mats.map(m => T(MAT_TX[m])).join(' / ')}</i> : null}{ws.length > 0 && <em>{t.w} {wTxt(ws)}</em>}{fn.length > 0 && <em className="px-nec">{fn.join(' · ')}</em>}<em>{t.page} {f.p}</em></span> }
  const sysBadge = (s: Sys) => { const ws = [...new Set(s.fams.flatMap(f => widthsOf(f, keys?.[f.x])))].sort((a, b) => a - b)
    return <span className="vc-zone">{s.mats.length ? <i className="z2">{s.mats.map(m => T(MAT_TX[m])).join(' / ')}</i> : null}{ws.length > 0 && <em>{t.w} {wTxt(ws)}</em>}</span> }

  // ---- the product's catalogue number from the inputs
  const kv: KSel | null = F && K ? ksel[F.x] ?? (() => { const se = Object.keys(K.series)[0]; return { series: se, mat: K.mat[0][0], type: K.type.find(x => x[0] === '09')?.[0] ?? K.type[0][0], width: K.width.includes('24') ? '24' : K.width[0], len: K.series[se][0] } })() : null
  const rv: RSel | null = F && !K && F.v.length ? rsel[F.x] ?? { row: 0, tok: {} } : null
  const rowPn = F && rv ? F.v[rv.row]?.[0] ?? '' : ''
  const pn = kv ? `${kv.series}${kv.mat}${kv.type}-${kv.width}-${kv.len}` : rv ? fillPn(rowPn, rv.tok) : ''
  const open = tokensOf(pn)
  const hit = pn && !open.length ? lookup(pn) : null
  const ok = !!pn && !open.length && (!!K || hit?.fam.x === F?.x || (!!rv && !tokensOf(rowPn).length))
  const setK = (p: Partial<KSel>) => { if (!F || !K || !kv) return; const n = { ...kv, ...p }; if (p.series) n.len = K.series[p.series][0]; setKsel(o => ({ ...o, [F.x]: n })) }
  const setR = (p: Partial<RSel>) => { if (!F || !rv) return; setRsel(o => ({ ...o, [F.x]: { ...rv, ...p } })) }


  // ---- the 3D window: whole project (layer 1), the line's material on it (layer 2), one item (layer 3)
  const projSys = useMemo<TraySys[]>(() => { const h = fromRfq ? peekTrayHandoff() : null
    if (h) return h.systems ?? [{ n: [h.quote.title, h.quote.title], spec: h.spec, quote: h.quote }]
    return [{ n: ['Standard project', 'المشروع القياسي'], spec: specOf(std) }] }, [fromRfq, hTick, std]) // eslint-disable-line react-hooks/exhaustive-deps
  const line3d = !!S && (S.cat === 'ladder' || S.cat === 'basket')
  const lineSys = useMemo<TraySys[]>(() => (S && line3d ? [{ n: [S.title, S.title], spec: specOf({ ...std, m: mOfMtl(mtlOfLine(S.id)) }) }] : []), [S, line3d, std])
  const chips = S ? kindsOf(S).filter(k => KIND3D[k]).map(k => ({ n: KIND_CODE[k], kinds: KIND3D[k] as Kind[] })) : []
  const itemKey = F ? `${F.x}|${pn}|${kv ? JSON.stringify(kv) : ''}` : ''
  useEffect(() => {
    if (!F) { setB3(undefined); return }
    try { setB3(itemFor(F, pn, kv)) } catch { setB3(null) }
  }, [itemKey]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { b3?.def.pieces.forEach(p => p.geo.dispose()) }, [b3])
  // the drawing and the live model come from the same 3D item, so series, material, type, width and length all show in both
  const pieces: Piece[] | null = kv && b3 && F?.k === 'STR' ? b3.def.pieces : null
  const openPn = (p: string) => { const h = lookup(p); if (h) go(h.fam.s, h.fam.x) }

  // ---- catalogue context for the teacher

  const ctx = useMemo(() => {
    const fl = (f: RFam) => `${f.x} = ${f.n} [${KIND_CODE[f.k]?.[0] ?? f.k}] page ${f.p}; ${f.v.length} catalogue numbers${f.v.length ? ' e.g. ' + f.v.slice(0, 4).map(v => `${v[0]} (${v[2]})`).join('; ') : ''}`
    if (F) return [`FAMILY ${fl(F)}`, `Line ${F.s} = ${SYSTEMS[F.s]}`, F.f.length ? `Catalogue notes: ${F.f.slice(0, 12).join(' | ')}` : '', F.v.length ? `Rows: ${F.v.slice(0, 40).map(v => `${v[0]} = ${v[2]}`).join('; ')}` : '',
      K ? `Part-numbering key (page ${K.page}, example ${K.ex}): series ${Object.entries(K.series).map(([s, l]) => `${s} (lengths ${l.join('/')})`).join(', ')}; material ${K.mat.map(m => m.join(' = ')).join(', ')}; type ${K.type.map(m => m.join(' = ')).join(', ')}; widths ${K.width.join(', ')}; ${Object.entries(K.len).map(e => e.join(' = ')).join(', ')}${K.note ? '; ' + K.note : ''}` : '',
      pn ? `Current input: ${pn}` : ''].filter(Boolean).join('\n')
    if (S) return [`LINE ${S.id} = ${S.title}`, ...kindsOf(S).map(k => `${KIND_CODE[k][0]}:\n${S.fams.filter(f => f.k === k).map(f => '  ' + fl(f)).join('\n')}`)].join('\n')
    return 'PRODUCT LINES (ids): ' + systems.map(s => `${s.id} = ${s.title} (${s.fams.length} families)`).join('; ')
  }, [F, S, K, pn, systems]) // eslint-disable-line react-hooks/exhaustive-deps

  // ---- in-depth chapters, built from the register and the generic kind text
  const chapters = useMemo<DeepChapter[]>(() => {
    const same = (s: string): Tx => [s, s]
    const cite = ar ? 'سجل كتالوج B-Line الخاص' : 'the private B-Line catalogue register'
    const ch = (id: string, tt: Tx, lead: Tx, p: Tx[], ex: Tx, rows?: [Tx, Tx][], c?: string, confirm?: boolean): DeepChapter => ({ id, track: 'tray', t: tt, lead, p, ex, src: [], cite: c ?? cite, confirm, ...(rows?.length ? { facts: { h: [['Item', 'البند'], ['Catalogue', 'الكتالوج']], rows } } : {}) })
    if (F) {
      const kt = KIND_TX[F.k], out: DeepChapter[] = []
      out.push(ch('f-what', ['What it is', 'ما هو'], same(F.n), [kt?.d, ...F.f.filter(l => l.length > 24 && !/Fastest shipped/.test(l)).slice(0, 4).map(same)].filter(Boolean) as Tx[], kt?.role ?? same(F.n),
        [[['Family', 'العائلة'], same(F.n)], [['Line', 'الخط'], same(SYSTEMS[F.s] ?? F.s)], [['Kind', 'النوع'], KIND_CODE[F.k] ?? same(F.k)], [['Page', 'الصفحة'], same(F.p)], [['Our no.', 'رقمنا'], same(F.x)]], `${cite} · p. ${F.p}`))
      if (fS) out.push(ch('f-sys', ['Where it sits in the system', 'موقعه في المنظومة'], kt?.role ?? same(F.n), [CAT_TX[fS.cat].d, ...kindsOf(fS).map(k => [`${KIND_CODE[k][0]}: ${fS.fams.filter(f => f.k === k).length} families in this line.`, `${KIND_CODE[k][1]}: ${fS.fams.filter(f => f.k === k).length} عائلة في هذا الخط.`] as Tx)].slice(0, 7), kt?.pick[0] ?? same(F.n)))
      if (F.v.length) out.push(ch('f-sizes', ['Catalogue numbers and sizes', 'أرقام الكتالوج والمقاسات'], same(`${F.v.length} ${t.nos}`), [], ['Quote the exact catalogue number; a size that is not listed is a special and is confirmed with the factory.', 'سعّر برقم الكتالوج الدقيق؛ المقاس غير المدرج خاص ويُؤكد مع المصنع.'], F.v.slice(0, 24).map(v => [same(v[0]), same(v[2] || '—')] as [Tx, Tx]), `${cite} · p. ${F.p}`))
      // the part-numbering key now lives in Part 1 (the ordering-code tool and its characteristics)
      const fn = finsOf(F, K), ms = fS?.mats ?? []
      out.push(ch('f-mat', ['Material and finish', 'المادة والتشطيب'], same([ms.map(m => MAT_TX[m][0]).join(' / '), fn.join(', ')].filter(Boolean).join(' · ') || '—'), [same(`${SYSTEMS[F.s] ?? ''}`), ...(fn.length ? [] : [['The register does not list finish codes for this family: read them on the catalogue page.', 'لا يذكر السجل رموز التشطيب لهذه العائلة: اقرأها في صفحة الكتالوج.'] as Tx])],
        ['Match the material and finish to the environment in the inquiry; hardware finish follows the tray.', 'طابق المادة والتشطيب مع بيئة الموقع في الطلب؛ وتشطيب العتاد يتبع الحامل.'], undefined, undefined, true))
      if (kt) out.push(ch('f-pick', ['How to select it from an inquiry', 'كيف تختاره من الطلب'], kt.pick[0], kt.pick.slice(1), kt.role, kt.pick.map((x, i) => [[`${i + 1}`, `${i + 1}`], x] as [Tx, Tx]), undefined, true))
      const ok = K ? trayOKey(K) : null, ty = ETYPES.tray
      const eng = engChapters({ ar, track: 'tray', type: ty, key: ok,
        code: k => <Suspense fallback={<p className="note">…</p>}><OrderCode k={k} type={ty} lang={lang} onChar={id => setJump(j => ({ id, n: (j?.n ?? 0) + 1 }))} onAsk={q => { ask(q); toAsk() }} /></Suspense>,
        noKey: ['No part-numbering key in the register for this family: it is ordered by the catalogue number in its table.', 'لا يوجد مفتاح ترقيم في السجل لهذه العائلة: تُطلب برقم الكتالوج في جدولها.'] })
      const docs = docsChapter('tray', [[ar ? 'صفحة الكتالوج' : 'Catalogue page', F.p], ...(K ? [[ar ? 'مفتاح الترقيم' : 'Numbering key', `p. ${K.page}`] as [string, string]] : []), [ar ? 'الخط' : 'Line', SYSTEMS[F.s] ?? F.s]], `${cite} · p. ${F.p}`)
      docs.p = [docs.p[0], ['For tray, the load and span table of the series, the fittings pages and the installation guide decide the support spacing and the splices; a project specification may call a standard (NEMA VE 1, IEC 61537) and a load class.', 'في الحوامل يحدد جدول الحمل والبحر للسلسلة وصفحات القطع ودليل التركيب تباعد الدعامات والوصلات؛ وقد تطلب مواصفة المشروع معيارًا (NEMA VE 1 أو IEC 61537) وفئة حمل.'], docs.p[2]]
      const by = (id: string) => out.filter(c => c.id === id)
      return [...eng.p1, ...eng.p2, ...eng.p3, ...by('f-what'), ...by('f-sizes'), ...by('f-mat'), ...by('f-pick'), docs]
    }
    if (S) return kindsOf(S).map(k => { const fs = S.fams.filter(f => f.k === k), kt = KIND_TX[k]
      return ch('k-' + k, KIND_CODE[k], kt?.d ?? KIND_CODE[k], [kt?.role, ...(kt?.pick ?? [])].filter(Boolean) as Tx[], kt?.role ?? KIND_CODE[k], fs.map(f => [same(f.n), same(`${t.page} ${f.p} · ${f.v.length || '—'} ${t.nos}`)] as [Tx, Tx])) })
    return CATS.filter(c => systems.some(s => s.cat === c)).map(c => { const ss = systems.filter(s => s.cat === c)
      return ch('c-' + c, CAT_TX[c].n, CAT_TX[c].d, ss.map(s => { const n = s.fams.reduce((a, f) => a + f.v.length, 0), ks = kindsOf(s)
        return [`${s.title} (${s.fams.length} families, ${n} catalogue numbers): ${ks.map(k => KIND_CODE[k][0].toLowerCase()).join(', ')}.`, `${s.title} (${s.fams.length} عائلة، ${n} رقم كتالوج): ${ks.map(k => KIND_CODE[k][1]).join('، ')}.`] as Tx }),
        ['Choose the line from the inquiry: the material and finish the site asks for, then quote every component kind from that same line\'s tables.', 'اختر الخط من الطلب: المادة والتشطيب اللذان يطلبهما الموقع، ثم سعّر كل نوع مكوّن من جداول الخط نفسه.']) })
  }, [F, S, fS, K, systems, ar, t, lang]) // eslint-disable-line react-hooks/exhaustive-deps
  const parts = useMemo(() => {
    const ids = chapters.map(c => c.id)
    if (layer === 1) return [{ n: CAT_TX.ladder.n, ids: ids.filter(i => i === 'c-ladder') }, { n: ['Basket and channel', 'السلكي والقنوات'] as Tx, ids: ids.filter(i => ['c-basket', 'c-channel'].includes(i)) }, { n: ['Fixing, fire and reference', 'التثبيت والحريق والمرجع'] as Tx, ids: ids.filter(i => ['c-fix', 'c-app'].includes(i)) }].filter(p => p.ids.length)
    if (layer === 3) return [{ n: ['Decode the part number', 'فك رقم القطعة'] as Tx, ids: ids.filter(i => i === 'e-code' || i.startsWith('e1-')) },
      { n: ['Load, span and support', 'الحمل والبحر والدعم'] as Tx, ids: ids.filter(i => i.startsWith('e2-')) },
      { n: ['Construction, finish and selection', 'التركيب والتشطيب والاختيار'] as Tx, ids: ids.filter(i => i.startsWith('e3-') || ['f-what', 'f-sizes', 'f-mat', 'f-pick', 'e-docs'].includes(i)) }].filter(p => p.ids.length)
    const k = Math.ceil(ids.length / 3)
    return [0, 1, 2].map(i => ({ n: (KIND_CODE[ids[i * k]?.slice(2)] ?? ['', '']) as Tx, ids: ids.slice(i * k, i * k + k) })).filter(p => p.ids.length)
  }, [chapters, layer])

  const view: PView = { st: (F ? F.s : sy) ?? undefined, p: fx ?? undefined }
  const applyView = useCallback((v: AnyView) => { const pv = pFromFocus(v.focus ?? []); setSy(pv.st ?? null); setFx(pv.p ?? null) }, [])
  const ask = (q: string) => setHandoff({ view: { product: 'trayprod', focus: pToFocus(view) }, question: q, context: '' })
  const toAsk = () => document.querySelector('.tpx-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  // the structured Overview: open an In depth chapter, or ask about one answer
  const readDeep = (id: string) => { setJump(j => ({ id, n: (j?.n ?? 0) + 1 })); const d = document.querySelectorAll('.tpx .fx-deep'); d[d.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const askOv = (q: string) => { ask(q); toAsk() }
  const lecture = () => {
    if (F) return [{ text: `${F.n}. ${T(KIND_TX[F.k]?.d ?? ['', ''])}`, view: { focus: pToFocus(view) } }, { text: T(KIND_TX[F.k]?.role ?? ['', '']), view: { focus: pToFocus(view) } }]
    if (S) return kindsOf(S).map(k => ({ text: `${T(KIND_CODE[k])}: ${T(KIND_TX[k]?.d ?? ['', ''])}`, view: { focus: ['st:' + S.id] } }))
    return CATS.map(c => ({ text: `${T(CAT_TX[c].n)}: ${T(CAT_TX[c].d)}`, view: { focus: systems.filter(s => s.cat === c).slice(0, 1).map(s => 'st:' + s.id) } }))
  }

  if (keys === undefined) return <p className="note">…</p>
  if (!FAMS.length) return <p className="note">{t.none}</p>

  // ---- RFQ rows per line
  const sRows = (sid: string) => rows[sid] ?? []

  // ---- illustration windows
  const SystemSvg = () => {
    const box = (s: Sys, x: number, y: number, w: number) => { const n = sRows(s.id).length
      return <g key={s.id} className="px-n sub" role="button" tabIndex={0} onClick={() => go(s.id)} onKeyDown={e => { if (e.key === 'Enter') go(s.id) }}>
        <rect x={x} y={y} width={w} height={48} rx={9} />
        <text x={x + w / 2} y={y + 20} textAnchor="middle" className="px-nt">{s.title.length > 22 ? s.title.slice(0, 21) + '…' : s.title}</text>
        <text x={x + w / 2} y={y + 37} textAnchor="middle" className="px-ns">{s.fams.length} {t.fams}{s.mats.length ? ' · ' + s.mats.map(m => T(MAT_TX[m])).join('/').slice(0, 22) : ''}</text>
        {n > 0 && <g><circle cx={x + w - 4} cy={y + 4} r={10} className="px-badge" /><text x={x + w - 4} y={y + 8} textAnchor="middle" className="px-bt">{n}</text></g>}
      </g> }
    const head = (c: Cat, x: number, y: number, w: number) => <g key={'h' + c}><rect x={x} y={y} width={w} height={26} rx={7} style={{ fill: CAT_C[c], opacity: 0.18 }} /><text x={x + w / 2} y={y + 18} textAnchor="middle" className="px-nt">{T(CAT_TX[c].n)}</text></g>
    const lad = systems.filter(s => s.cat === 'ladder'), rest = CATS.filter(c => c !== 'ladder' && systems.some(s => s.cat === c))
    const W = 155, G = 8
    return <svg className="px-sys" viewBox="0 0 650 440" role="img" aria-label={t.sys}>
      {head('ladder', 4, 4, 642)}
      {lad.map((s, i) => box(s, 4 + (i % 4) * (W + G), 38 + Math.floor(i / 4) * 56, W))}
      {rest.map((c, i) => { const x = 4 + i * (W + G); return <g key={c}>{head(c, x, 160, W)}{systems.filter(s => s.cat === c).map((s, j) => box(s, x, 194 + j * 56, W))}</g> })}
      <text x={325} y={322} textAnchor="middle" className="px-ns">{ar ? 'كل خط يُبنى بهذا الترتيب:' : 'Every line is built in this order:'}</text>
      {KIND_ORDER.slice(0, 10).map((k, i) => { const x = 4 + (i % 5) * 130, y = 332 + Math.floor(i / 5) * 50
        return <g key={k} className="tpx-k"><rect x={x} y={y} width={118} height={38} rx={8} /><text x={x + 59} y={y + 24} textAnchor="middle" className="px-ns">{i + 1}. {T(KIND_CODE[k]).split(' /')[0].slice(0, 18)}</text></g> })}
    </svg>
  }
  const LineIll = (s: Sys) => <div className="px-st">
    {kindsOf(s).map((k, i, a) => { const fs = s.fams.filter(f => f.k === k)
      return <div key={k} className="px-sc">
        <h5>{i + 1}. {T(KIND_CODE[k])}</h5>
        <div className="px-tiles">{fs.slice(0, 4).map(f => <button key={f.x} className={'px-tile' + (sRows(s.id).some(r => r.x === f.x) ? ' on' : '') + (suits(f) === 'no' ? ' dim' : '')} onClick={() => go(s.id, f.x)} title={f.n}>{img(f.x) ? <img className="px-th" src={img(f.x)} alt={f.n} /> : <span className="px-th none" aria-hidden="true" />}<span>{f.n.slice(0, 34)}</span></button>)}
          {fs.length > 4 && <span className="px-more">+{fs.length - 4}</span>}</div>
        {i < a.length - 1 && <span className="px-arr" aria-hidden="true">{ar ? '←' : '→'}</span>}
      </div> })}
  </div>
  const plate = (f: RFam) => <div className="px-plate"><b>{f.n}</b>{badge(f)}<span className="px-pn">{t.code}: <code className="pn">{pn || '—'}</code>{pn && <b className={ok ? 'px-by' : 'px-cf'}>{ok ? t.matches : t.notMatch}</b>}</span><small>{t.ours}: {hit?.ours ?? f.x} · {t.page} {f.p}</small></div>
  const FamIll = (f: RFam) => <div className="px-pi">
    {plate(f)}
    <div className="tpx-ill">
      {pieces && kv && <Suspense fallback={null}><figure className="tpx-draw"><figcaption>{t.drawN} <AddBS className="agd-small" shot={() => document.querySelector('.tpx-draw svg')} item={() => ({ kind: 'drawing', title: f.n + (pn ? ' · ' + pn : ''), pn: pn || undefined, text: `${t.code}: ${pn || '—'}\n${t.ours}: ${hit?.ours ?? f.x} · ${t.page} ${f.p}`, status: pn && ok ? 'verified' : 'assumption' })} /></figcaption><TrayPartDrawing pieces={pieces} name={[f.n, f.n]} pn={pn} ours={f.x} page={K?.page ?? f.p} src="cat" lang={lang} /></figure></Suspense>}
      {img(f.x) && <img className="tpx-img" src={img(f.x)} alt={f.n} />}
    </div>
  </div>

  // ---- cards
  const THREE_T: { k: string; n: Tx; d: Tx; c: string; cats: Cat[] }[] = [
    { k: 'lad', n: CAT_TX.ladder.n, d: CAT_TX.ladder.d, c: '#e8590c', cats: ['ladder'] },
    { k: 'bc', n: ['Basket and channel', 'السلكي والقنوات'], d: [`${CAT_TX.basket.d[0]} ${CAT_TX.channel.d[0]}`, `${CAT_TX.basket.d[1]} ${CAT_TX.channel.d[1]}`], c: '#0c8599', cats: ['basket', 'channel'] },
    { k: 'fix', n: ['Fixing, fire and reference', 'التثبيت والحريق والمرجع'], d: [`${CAT_TX.fix.d[0]} ${CAT_TX.app.d[0]}`, `${CAT_TX.fix.d[1]} ${CAT_TX.app.d[1]}`], c: '#5f3dc4', cats: ['fix', 'app'] },
  ]
  const sysCard = (s: Sys) => <button key={s.id} className="vc-card px-card" style={{ ['--fc' as string]: CAT_C[s.cat] }} onClick={() => go(s.id)}>
    <small className="px-k">{T(CAT_TX[s.cat].n)}</small><b>{s.title}</b>{sysBadge(s)}
    <span className="vc-ex">{kindsOf(s).map(k => <span key={k}><strong>{s.fams.filter(f => f.k === k).length}</strong> {T(KIND_CODE[k]).split(' /')[0]}</span>)}</span>
    <span className="vc-opp">{s.fams.length} {t.fams} · {s.fams.reduce((a, f) => a + f.v.length, 0)} {t.nos}</span>
    {sRows(s.id).length > 0 && <span className="vc-hi">{sRows(s.id).length} {t.rows}</span>}
    <span className="vc-go">{t.open}</span>
  </button>
  const famCard = (f: RFam) => <button key={f.x} className={'vc-card px-card' + (suits(f) === 'no' ? ' dim' : '') + (fx === f.x ? ' px-on' : '')} style={{ ['--fc' as string]: CAT_C[systems.find(s => s.id === f.s)?.cat ?? 'app'] }} onClick={() => go(f.s, f.x)}>
    <span className="px-row">{img(f.x) ? <img className="px-th" src={img(f.x)} alt={f.n} /> : <span className="px-th none" aria-hidden="true" />}<b>{f.n}</b></span>
    {badge(f)}{fit(f)}
    <span className="vc-ex"><span><strong>{f.v.length || (keys?.[f.x] ? '⚙' : '—')}</strong> {keys?.[f.x] ? t.keyN : t.nos}</span><span>{f.x}</span></span>
    <span className="vc-go">{t.open}</span>
  </button>

  const reqBar = <div className="vtools px-req" role="group" aria-label={t.req}>
    <button onClick={back} disabled={layer === 1}>{ar ? '→' : '←'} {t.back}</button>
    <span className="tp-lab">{t.req}:</span>
    <label>{t.mat}<select value={req.mat} onChange={e => setReq({ ...req, mat: e.target.value as Req['mat'] })}><option value="">{t.any}</option>{(Object.keys(MAT_TX) as Mat[]).map(m => <option key={m} value={m}>{T(MAT_TX[m])}</option>)}</select></label>
    <label>{t.w}<select value={req.w} onChange={e => setReq({ ...req, w: e.target.value })}><option value="">{t.any}</option>{[...new Set(FAMS.flatMap(f => widthsOf(f, keys?.[f.x])))].sort((a, b) => a - b).map(w => <option key={w} value={w}>{w}"</option>)}</select></label>
  </div>

  const sel = (lab: string, v: string, opts: [string, string][], on: (v: string) => void) => <label>{lab}<select value={v} onChange={e => on(e.target.value)}>{opts.map(([a, b]) => <option key={a} value={a}>{a}{b && b !== a ? ` = ${b}` : ''}</option>)}</select></label>
  const rfqLink = <p className="note">{t.rfqOne} <a className="btn primary" href="#tray/practice">{t.rfqGo} →</a></p>
  // the catalogue key drives the window here; quantities and the RFQ itself live in the one RFQ section
  const famRfq = (f: RFam) => <section className="dcard px-rfq">
    <h3 className="fx-step"><span>⚙</span>{t.cfgH}: {f.n}</h3>
    <div className="px-rq">{fit(f)}</div>
    {K && kv && <div className="tpx-cfg">
      <p className="note">{t.keyN} · {t.page} {K.page} · {t.example}: <code>{K.ex}</code></p>
      <div className="row">
        {sel(t.series, kv.series, Object.keys(K.series).map(s => [s, '']), v => setK({ series: v }))}
        {sel(t.mat, kv.mat, K.mat, v => setK({ mat: v }))}
        {sel(t.type, kv.type, K.type, v => setK({ type: v }))}
        {sel(t.w, kv.width, K.width.map(w => [w, `${+w}"`]), v => setK({ width: v }))}
        {sel(t.len, kv.len, K.series[kv.series].map(l => [l, K.len[l] ?? l]), v => setK({ len: v }))}
      </div>
      {b3 && F?.x === f.x && <div className="tpx-live"><Suspense fallback={<p className="note">…</p>}><ItemWin def={b3.def} fin={kv.mat.startsWith('P') ? 'P' : 'G'} lang={lang} title="" note={(b3.def.facts.find(x => /^Material/.test(x[0]))?.[2] ?? '') + (b3.approx ? ' · ' + t.approx : '')} pn={ok ? pn : ''} /></Suspense></div>}
      {K.note && <p className="note">{K.note}</p>}
    </div>}
    {rv && <div className="tpx-cfg">
      <label className="tpx-wide">{t.size}<select value={rv.row} onChange={e => setR({ row: +e.target.value })}>{f.v.map((v, i) => <option key={i} value={i}>{v[0]}{v[2] ? ' — ' + v[2].slice(0, 60) : ''}</option>)}</select></label>
      {tokensOf(rowPn).length > 0 && <><p className="note">{t.tokH}</p><div className="row">{tokensOf(rowPn).map(tk => <label key={tk}>{tk}<input value={rv.tok[tk] ?? ''} placeholder={/Pre/.test(tk) ? '…' : '?'} onChange={e => setR({ tok: { ...rv.tok, [tk]: e.target.value.toUpperCase().replace(/\s+/g, '') } })} title={/Pre/.test(tk) ? t.tokPre : t.tokOpt} /></label>)}</div>
        <p className="note">{tokensOf(rowPn).map(tk => `${tk}: ${/Pre/.test(tk) ? t.tokPre : t.tokOpt}`).join(' · ')}</p></>}
    </div>}
    {!K && !rv && <p className="note">{t.fromDraw} ({t.src}: {t.page} {f.p})</p>}
    {rfqLink}
  </section>

  // ---- the 3D window's options and notes
  const is3d = mode === '3d' && (layer === 1 || (layer === 2 && line3d) || (layer === 3 && !!b3))
  const note3d = mode !== '3d' ? '' : layer === 1 ? t.stdNote : layer === 2 ? (line3d ? t.lineN : t.no3d) : b3 ? (b3.approx ? t.approx : t.asmN) : b3 === null ? t.no3dF : ''
  const optBar = fromRfq ? <div className="tw3-opt"><button onClick={() => setFromRfq(false)}>{t.stdBack}</button></div> : <div className="tw3-opt">
    {peekTrayHandoff() && <button className="primary" onClick={() => setFromRfq(true)}>{t.rfqP}</button>}
    <select aria-label={t.mat} value={std.m} onChange={e => setStd(o => ({ ...o, m: e.target.value as StdM }))}>{STD_M.map(([k, n]) => <option key={k} value={k}>{T(n)}</option>)}</select>
    <select aria-label={t.w} value={std.w} onChange={e => setStd(o => ({ ...o, w: +e.target.value }))}>{[6, 9, 12, 18, 24, 30, 36].map(w => <option key={w} value={w}>{w}"</option>)}</select>
    <select aria-label={t.cover} value={std.cover} onChange={e => setStd(o => ({ ...o, cover: e.target.value as TraySpec['cover'] }))}><option value="none">{t.cover}: {t.cNone}</option><option value="solid">{t.cover}: {t.cSolid}</option><option value="ventilated">{t.cover}: {t.cVent}</option></select>
    <select aria-label={t.lv} value={std.lv} onChange={e => setStd(o => ({ ...o, lv: +e.target.value }))}>{[1, 2, 3].map(n => <option key={n} value={n}>{t.lv}: {n}</option>)}</select>
    <select aria-label={t.rad} value={std.r} onChange={e => setStd(o => ({ ...o, r: +e.target.value }))}>{[12, 24, 36].map(n => <option key={n} value={n}>{t.rad}: {n}"</option>)}</select>
  </div>

  const three: Three[] = THREE_T.map(g => { const ss = systems.filter(s => g.cats.includes(s.cat))
    return { k: g.k, n: g.n, d: g.d, c: g.c, names: ss.map(s => s.title), stats: [[ss.reduce((a, s) => a + s.fams.length, 0), [t.fams, t.fams]], [ss.reduce((a, s) => a + s.fams.reduce((b, f) => b + f.v.length, 0), 0), [t.nos, t.nos]]],
      go: [`${ss.length} product lines, open →`, `${ss.length} خطوط منتجات، افتح ←`], kids: <div className="vc-row px-grid">{ss.map(sysCard)}</div> } })
  const own = !(layer === 1 && win1)
  const elName = el ? el.name.replace(/\s*[×x]\s*\d+$/, '') : ''
  return <ElPick.Provider value={layer === 3 ? setEl : null}>{!own && win1}<div className="tx fx px tpx">
    <div className="tx-main">
      {own && <div className="stagewrap">
        <div className={'v3d tx-v3d px-ill' + (is3d ? ' tw3-on' : '')}>
          {layer === 1 && (mode === '3d' ? <Suspense fallback={<p className="note">…</p>}><ProjectWin systems={projSys} lang={lang} title={fromRfq ? t.rfqP : t.stdP} onOpenPn={openPn} extra={optBar} note={note3d} /></Suspense> : SystemSvg())}
          {layer === 2 && S && (mode === '3d' && line3d ? <Suspense fallback={<p className="note">…</p>}><ProjectWin systems={lineSys} chips={chips} lang={lang} title="" onOpenPn={openPn} note={note3d} /></Suspense> : LineIll(S))}
          {layer === 3 && F && (mode === '3d' && b3 ? <Suspense fallback={<p className="note">…</p>}><ItemWin def={b3.def} fin={kv?.mat.startsWith('P') ? 'P' : 'G'} lang={lang} title="" note={note3d} pn={ok ? pn : ''} extra={plate(F)} /></Suspense> : FamIll(F))}
          <span className="tw3-mode" role="group"><button className={mode === '2d' ? 'on' : ''} aria-pressed={mode === '2d'} onClick={() => setMode('2d')}>{t.v2}</button><button className={mode === '3d' ? 'on' : ''} aria-pressed={mode === '3d'} onClick={() => setMode('3d')}>{t.v3}</button></span>
          <nav className="crumbs" aria-label="breadcrumb" ref={crumbEnd}>
            <button className={layer === 1 ? 'on' : ''} onClick={() => go(null)}>{t.sys}</button>
            {fS && <><span>›</span><button className={layer === 2 ? 'on' : ''} onClick={() => go(fS.id)}>{fS.title}</button></>}
            {F && <><span>›</span><button className="on">{F.n.slice(0, 40)}</button></>}
          </nav>
          {subtitle ? <div className="subtitle">{subtitle}</div> : !is3d && <div className="tx-hint">{note3d || (layer === 1 ? t.hint1 : layer === 2 ? t.hint2 : t.hint3)}</div>}
        </div>
        {reqBar}
        <div className="tbar" ref={setBarHost} />
      </div>}
      <div className="fx-board">
        {layer === 1 && <ThreeBoard parts={three} flow={[['the cables leave the tray at drops and boxes', 'تغادر الكابلات الحامل عند النزلات والصناديق'], ['every run is fixed, bonded and sealed', 'كل مسار يُثبَّت ويُربط ويُحكم']]} lead={['Pick how the cables are carried: its product lines open, ready to explore.', 'اختر كيف تُحمل الكابلات: تظهر خطوط منتجاته جاهزة لتستكشفها.']} back={['The three parts', 'الأجزاء الثلاثة']} open={grp} setOpen={setGrp} ar={ar} />}
        {layer === 2 && S && <div className="vc"><div className="vc-col" style={{ ['--sc' as string]: CAT_C[S.cat] }}>
          <h4>{S.title}</h4><p className="note">{T(CAT_TX[S.cat].d)}</p>
          {kindsOf(S).map(k => <div key={k} id={'tpxk-' + k} className="vc-grp"><h5>{T(KIND_CODE[k])}</h5>{KIND_TX[k] && <p className="note">{T(KIND_TX[k].d)}</p>}
            <div className="vc-row">{S.fams.filter(f => f.k === k).map(famCard)}</div></div>)}
        </div></div>}
        {layer === 3 && F && fS && <div className="vc px-sib"><div className="vc-col vc-grp"><h5>{fS.title} › {T(KIND_CODE[F.k] ?? ['', ''])}</h5><div className="vc-row">{fS.fams.filter(f => f.k === F.k).map(famCard)}</div></div></div>}
      </div>
{layer < 3 && <section className="dcard px-rfq px-rfqlink">{rfqLink}</section>}
      {layer === 3 && F && famRfq(F)}
    </div>
    <aside className="tx-side">
      <div className="dcard" aria-live="polite">
        <h3 className="fx-step"><span>1</span>{t.ov}</h3>
        {layer === 1 && <>
          <h3>{t.sys}</h3>
          <p>{ar ? 'خطوط المنتجات في كتالوج حوامل الكابلات مرتبة حسب ما يُصنع منه الحامل: سلمي وحوضي، سلكي، قنوات، ثم التثبيت وإيقاف الحريق. كل خط يُبنى من نفس السلسلة: دعامات، مقاطع مستقيمة، قطع خاصة، وصلات، أغطية وحواجز، مخارج، تأريض، مثبتات وعتاد.' : 'The product lines of the cable tray catalogue, grouped by what the tray is made as: ladder and trough, wire basket, channel, then cable fixing and fire stopping. Every line is built from the same chain: supports, straight sections, fittings, splices, covers and barriers, drop-outs, earthing, hold-downs and hardware.'}</p>
          <p className="note">{ar ? 'كل عائلة ورقم كتالوج ومقاس وصفحة على البطاقات من سجل كتالوج B-Line؛ ما لا يذكره السجل يظهر «للتأكيد».' : 'Every family, catalogue number, size and page on the cards comes from the B-Line catalogue register; what the register does not state shows as "confirm".'}</p>
          <ProdOv ty={ETYPES.tray} name={['The cable tray system', 'منظومة حوامل الكابلات']} line={systems.map(x => [x.title, x.title] as Tx)} chapters={chapters} lang={lang} onRead={readDeep} onAsk={askOv} idp="so-tsys" />
        </>}
        {layer === 2 && S && <>
          <h3>{S.title}</h3>{sysBadge(S)}
          <AgentOv k={'ts:' + S.id}><p>{T(CAT_TX[S.cat].d)}</p></AgentOv>
          <PageAI inline={!chapters.length} focus={{ key: 'ts:' + S.id, title: S.title, sec: 'tray', href: `#tray/learn?sy=${encodeURIComponent(S.id)}`, kind: 'B-Line product line', text: T(CAT_TX[S.cat].d) + '\nFamilies: ' + S.fams.map(f => f.n).join('; ') }} />
          <p>{S.fams.length} {t.fams} · {S.fams.reduce((a, f) => a + f.v.length, 0)} {t.nos}</p>
<ProdOv ty={ETYPES.tray} name={[S.title, S.title]} line={S.fams.map(x => [x.n, x.n] as Tx)} chapters={chapters} lang={lang} onRead={readDeep} onAsk={askOv} idp={'so-ts-' + S.id}
            extra={{ prods: <><div className="kids">{kindsOf(S).map(k => <button key={k} onClick={() => document.getElementById('tpxk-' + k)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{T(KIND_CODE[k])} · {S.fams.filter(f => f.k === k).length}</button>)}</div><OvAdds k={'ts:' + S.id} part="prods" /></> }} />
        </>}
        {layer === 3 && F && el && <>
          <p className="grp">{F.n}</p>
          <h3>{elName}</h3>
          {el.desc && <p>{el.desc}</p>}
          {el.pn && <p className="pn">{ar ? 'رقم الكتالوج' : 'Catalogue number'} <code dir="ltr">{el.pn}</code></p>}
          <div className="row"><button onClick={() => setEl(null)}>{ar ? '→' : '←'} {ar ? `العودة إلى ${F.n.slice(0, 30)}` : `Back to ${F.n.slice(0, 30)}`}</button></div>
        </>}
        {layer === 3 && F && !el && <>
          <h3>{F.n}</h3>{badge(F)}{fit(F)}
          <AgentOv k={'tf:' + F.x}>{KIND_TX[F.k] && <p>{T(KIND_TX[F.k].d)}</p>}</AgentOv>
          <PageAI inline={!chapters.length} focus={{ key: 'tf:' + F.x, title: F.n, sec: 'tray', href: `#tray/learn?f=${encodeURIComponent(F.x)}`, kind: 'B-Line product family', text: [KIND_TX[F.k] ? T(KIND_TX[F.k].d) : '', `Catalogue page ${F.p}`, 'Catalogue numbers: ' + F.v.slice(0, 60).map(v => v.filter(Boolean).join(' ')).join('; ')].join('\n') }} />
          {TRAY_KIND[F.k] && <SecFig s={{ ...TRAY_KIND[F.k], look: T(TRAY_KIND[F.k].look) }} lang={lang} />}
          <OvReg k={'tf:' + F.x} parts={QS.map(q => ({ k: q.k, h: q.s[0] }))} />
          <ProdOv ty={ETYPES.tray} name={[F.n, F.n]} chapters={chapters} lang={lang} onRead={readDeep} onAsk={askOv} idp={'so-tf-' + F.x} extra={{
            parts: <OvAdds k={'tf:' + F.x} part="eng" />,
            prods: <><table className="facts"><tbody>
            <tr><th>{t.kind}</th><td>{T(KIND_CODE[F.k] ?? ['', ''])}</td></tr>
            <tr><th>{ar ? 'الخط' : 'Line'}</th><td>{SYSTEMS[F.s]}</td></tr>
            <tr><th>{t.page}</th><td>{F.p}</td></tr>
            <tr><th>{t.ours}</th><td>{F.x}</td></tr>
            <tr><th>{t.nos}</th><td>{F.v.length || (K ? t.keyN : '—')}</td></tr>
            {finsOf(F, K).length > 0 && <tr><th>{t.fin}</th><td>{finsOf(F, K).join(', ')}</td></tr>}
          </tbody></table>
          {F.f.filter(l => l.length > 24 && !/Fastest shipped/.test(l)).slice(0, 3).map((l, i) => <p key={i} className="note">{l}</p>)}
            <OvAdds k={'tf:' + F.x} part="data" /></> }} />
          <OvAdds k={'tf:' + F.x} known={['eng', 'data', 'parts', 'prods']} />
        </>}
        <div className="row">{layer > 1 && <button onClick={back}>{ar ? '→' : '←'} {t.back}</button>}{own && <button className="primary" onClick={() => { ask(F ? (ar ? `اشرح ${F.n}: ما وظيفته في المنظومة، وكيف أقرأ رقم الكتالوج، وكيف أختاره من الطلب؟` : `Explain ${F.n}: what it does in the system, how to read its catalogue number, and how I select it from an inquiry.`) : S ? (ar ? `اشرح خط ${S.title} وأنواع مكوناته.` : `Explain the ${S.title} line and its component kinds.`) : (ar ? 'اشرح خطوط حوامل الكابلات ومتى يُستخدم كل منها.' : 'Explain the cable tray product lines and when each is used.')); toAsk() }}>{t.ask}</button>}</div>
      </div>
      {!own && <><h3 className="fx-step"><span>2</span>{t.ask}</h3>
        <p className="note">{ar ? 'اسأل عن المنظومة أو أي جزء منها في مربع «اسأل» تحت نافذة المسار.' : 'Ask about the system, or any part of it, in the Ask box under the route window.'} <button className="linkish" onClick={() => document.querySelector('.tx-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{ar ? 'إلى «اسأل» ↑' : 'Go to Ask ↑'}</button></p></>}
      {own && <><h3 className="fx-step fx-ask-h tpx-ask-h"><span>2</span>{t.ask}{F && el ? `: ${elName}` : F ? `: ${F.n.slice(0, 30)}` : S ? `: ${S.title}` : ''}</h3>
      <Teacher ctxKey="trayprod" resetKey={(sy ?? '') + ':' + (fx ?? '')} place={(sy ?? '') + ':' + (fx ?? '') + (F && el ? ':' + el.key : '')} placeName={F && el ? elName : F ? F.n.slice(0, 30) : S?.title} handoffProduct="trayprod" barHost={barHost} lecture={lecture} clean={cleanProd} onView={applyView} onSubtitle={setSubtitle}
        lectureLabel={ar ? 'محاضرة هذه الطبقة' : 'Lecture on this layer'} askPh={ar ? 'اسأل عن هذا الخط أو المنتج…' : 'Ask about this line or product…'}
        turns={(q, step, web, history, extra) => prodTurns({ lang, q, step, web, history, extra, view, ctx, intro: `You are the lecturer of "Cable tray" in an academy for engineers who sell cable tray systems. The learner explores one manufacturer's cable tray catalogue in three layers: the product lines, one line with its component kinds, and one product family. The screen shows ${F ? 'one product family' : S ? 'one product line' : 'all product lines'}. Answer only from that catalogue.` })}
        suggest={ar ? ['متى أختار الحامل السلمي ومتى الحوضي؟', 'كيف أقرأ رقم المقطع المستقيم؟', 'ما الفرق بين المجلفن مسبقًا والمجلفن بعد التصنيع؟', 'متى أحتاج وصلة تمدد؟']
          : ['Ladder or solid bottom: when to use each?', 'How do I read a straight section number?', 'Pre-galvanized or galvanized after fabrication?', 'When do I need an expansion splice?']} /></>}
      {F && el && chapters.length > 0 && <section className="dcard fx-deep">
        <h3 className="fx-step"><span>3</span>{t.deep}: {elName}</h3>
        <p className="note">{ar ? 'فصول حوامل الكابلات التي تشرح هذا الجزء.' : 'The cable tray chapters that explain this part.'}</p>
        <Suspense fallback={<p className="note">…</p>}><DeepLayers ids={[]} chapters={[...chapters, ...deepFor('tray').filter(c => !chapters.some(x => x.id === c.id))]} focus={elName} place={[elName, elName]}
          onAsk={q => { ask(q); document.querySelector('.tpx-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
          empty={<p className="note">{ar ? 'لا يوجد بعد فصل خاص بهذا الجزء؛ ارجع إلى العائلة لقراءة فصولها كلها.' : 'No chapter covers this part yet; go back to the family to read all its chapters.'}</p>} /></Suspense>
      </section>}
      {!(F && el) && chapters.length > 0 && <section className="dcard fx-deep">
        <h3 className="fx-step"><span>3</span>{t.deep}{F ? `: ${F.n.slice(0, 30)}` : S ? `: ${S.title}` : `: ${t.sys}`}</h3>
        <Suspense fallback={<p className="note">…</p>}><DeepLayers agentKey={F ? 'tf:' + F.x : S ? 'ts:' + S.id : undefined} ids={chapters.map(c => c.id + ':' + (fx ?? sy ?? ''))} chapters={chapters} parts={parts} jump={jump && { id: chapters.find(c => c.id === jump.id || (/^e[123]-/.test(c.id) && c.id.slice(3) === jump.id))?.id ?? '', n: jump.n }} place={F ? [F.n, F.n] : S ? [S.title, S.title] : [TT.en.sys, TT.ar.sys]} onAsk={q => { ask(q); toAsk() }} /></Suspense>
      </section>}
    </aside>
  </div></ElPick.Provider>
}
