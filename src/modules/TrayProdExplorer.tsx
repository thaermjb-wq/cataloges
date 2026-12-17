// Cable tray products in three layers, the same frame as the Ex products and the Oil & Gas Academy:
// the illustration window on top, the cards under it, the RFQ under the cards, Overview → Ask → In depth at the side.
//   Layer 1: every product line of the tray catalogue, grouped by what the tray is made as. RFQ = the project RFQ.
//   Layer 2: one product line, its component kinds in the order a system is built, every family in them. RFQ = the line's list.
//   Layer 3: one family. RFQ = the product itself: the inputs change the catalogue number, the size and the drawing.
// Every family, catalogue number, size, page and part-numbering key comes from the private register of the B-Line
// catalogue at run time (public/eaton: bline.json, traykeys.json, bline/<family>.jpg); this file holds no catalogue data.
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { useLang } from '../i18n'
import { FAMS, KIND_CODE, SYSTEMS, lookup, type RFam } from '../lib/blineLookup'
import { hashQuery } from '../lib/nav'
import { peekTrayHandoff, setHandoff, TRAY_EVENT } from '../lib/handoff'
import { SAMPLE, type TraySys } from '../lib/trayLayout'
import type { TraySpec } from '../content/quoteCatalog'
import { itemFor, KIND3D, mtlOfLine, type Built3D } from '../lib/trayFamily3d'
import type { Kind } from '../lib/trayKit'
import { RFQ_EVENT, rfqItems } from '../lib/rfqStore'
import { cleanProd, pFromFocus, prodTurns, pToFocus, setKnown, type PView } from '../lib/prodPrompt'
import { CAT_TX, KIND_ORDER, KIND_TX, MAT_TX, catOf, matsOf, type Cat, type Mat } from '../content/tray/kinds'
import type { DeepChapter, Tx } from '../content/deep'
import type { AnyView } from '../lib/teacher'
import type { Piece } from '../lib/trayKit'
import Teacher from './Teacher'

const RfqReview = lazy(() => import('./RfqReview'))
const DeepLayers = lazy(() => import('./DeepLib').then(m => ({ default: m.DeepLayers })))
const TrayPartDrawing = lazy(() => import('./TrayPartDrawing'))
const ProjectWin = lazy(() => import('./TrayWin3D').then(m => ({ default: m.ProjectWin })))
const ItemWin = lazy(() => import('./TrayWin3D').then(m => ({ default: m.ItemWin })))

type Key = { page: string; ex: string; series: Record<string, string[]>; mat: [string, string][]; type: [string, string][]; width: string[]; len: Record<string, string>; note: string }
type Keys = Record<string, Key>
type Sys = { id: string; title: string; cat: Cat; mats: Mat[]; fams: RFam[] }
type KSel = { series: string; mat: string; type: string; width: string; len: string }
type RSel = { row: number; tok: Record<string, string> }
type Row = { x: string; qty: number; pn: string }
// the standard project's options: material, width, cover, levels, bend radius
type StdM = 'hdg' | 'pg' | 'al' | 'ss' | 'frp' | 'wm'
type StdOpt = { m: StdM; w: number; cover: TraySpec['cover']; lv: number; r: number }
const STD_M: [StdM, [string, string]][] = [['hdg', ['Steel, hot-dip galvanized', 'فولاذ مجلفن بالغمس الساخن']], ['pg', ['Steel, pre-galvanized', 'فولاذ مجلفن مسبقًا']], ['al', ['Aluminium', 'ألومنيوم']], ['ss', ['Stainless steel', 'فولاذ مقاوم للصدأ']], ['frp', ['Fibreglass (FRP)', 'ألياف زجاجية']], ['wm', ['Wire basket', 'سلة سلكية']]]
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
    hint1: 'Pick a product line: the layers go deeper from the line to its component kinds to one family.', hint2: 'Tap a family to open it.', hint3: 'Change the inputs in the product RFQ below: the catalogue number, size and drawing change here.',
    ov: 'Overview', ask: 'Ask', deep: 'In depth', rfq1: 'Project RFQ: the whole inquiry', rfq2: 'Product line RFQ', rfq3: 'Product RFQ', fams: 'families', nos: 'catalogue numbers', open: 'Open →',
    add: 'Add to the line RFQ', added: 'Added', copy: 'Copy the list', copied: 'Copied', qty: 'Qty', code: 'Catalogue no.', ours: 'Our no.', page: 'Page', kind: 'Kind', fam: 'Family', rows: 'lines', cfm: 'confirm',
    fits: 'Fits the inquiry', nofit: 'Does not fit the inquiry', unk: 'Pages do not say: confirm', setReq: 'Set the material and width above: every card then shows whether the catalogue lists it.',
    fromDraw: 'No catalogue-number table for this family in the register (it is shown as a drawing or a key on the page): quote it from the catalogue page and confirm.', size: 'Size / row', fin: 'Finish codes', src: 'Source',
    tokH: 'Fill the code letters the catalogue leaves open', tokPre: 'prefix (series and material): defined on the catalogue\'s prefix page, confirm', tokOpt: 'option code: see the catalogue page', matches: 'matches the catalogue pattern', notMatch: 'not yet a full catalogue number',
    series: 'Series', type: 'Type', len: 'Length', keyN: 'Part-numbering key', example: 'Catalogue example', drawN: 'Drawing from the 3D library (steel series only)', inRfq: 'in the project RFQ', fromRfq: 'From the project RFQ',
    stdP: 'Standard project', stdBack: 'Back to the standard project', rfqP: 'Project from the RFQ', v3: '3D', v2: 'Map', cover: 'Cover', cNone: 'none', cSolid: 'solid', cVent: 'ventilated', lv: 'Levels', rad: 'Radius',
    stdNote: 'A standard project from the 3D library, changed by the options; numbers show only where the B-Line register lists them. Make the project RFQ below and the window shows that project.',
    lineN: 'This line\'s material on the standard project: the chips light up each component kind.', no3d: 'No 3D model for this line yet: its families are shown from the catalogue.', no3dF: 'No 3D model for this family yet: shown from the catalogue page.',
    approx: '3D from the library, close to this family: confirm the details on the catalogue page.', asmN: 'Assemble and take apart: every piece with its B-Line number' },
  ar: { sys: 'منظومة حوامل الكابلات', none: 'سجل الكتالوج الخاص ليس جزءًا من هذه النسخة، فلا يعرض مستكشف الحوامل شيئًا هنا.', back: 'رجوع', req: 'الطلب', mat: 'المادة', w: 'العرض', any: 'أي',
    hint1: 'اختر خط منتجات: الطبقات تتعمق من الخط إلى أنواع مكوناته ثم إلى عائلة واحدة.', hint2: 'اختر عائلة لتفتحها.', hint3: 'غيّر المدخلات في طلب المنتج بالأسفل: يتغير هنا رقم الكتالوج والمقاس والرسم.',
    ov: 'نظرة عامة', ask: 'اسأل', deep: 'بعمق', rfq1: 'طلب المشروع: الطلب كاملًا', rfq2: 'طلب خط المنتجات', rfq3: 'طلب المنتج', fams: 'عائلة', nos: 'رقم كتالوج', open: 'افتح ←',
    add: 'أضف إلى طلب الخط', added: 'أضيف', copy: 'انسخ القائمة', copied: 'نُسخت', qty: 'الكمية', code: 'رقم الكتالوج', ours: 'رقمنا', page: 'الصفحة', kind: 'النوع', fam: 'العائلة', rows: 'بنود', cfm: 'للتأكيد',
    fits: 'يناسب الطلب', nofit: 'لا يناسب الطلب', unk: 'الصفحات لا تذكر: للتأكيد', setReq: 'حدّد المادة والعرض بالأعلى: تُظهر كل بطاقة عندها هل يدرجها الكتالوج.',
    fromDraw: 'لا جدول أرقام كتالوج لهذه العائلة في السجل (تظهر في الصفحة رسمًا أو مفتاحًا): سعّرها من صفحة الكتالوج وأكّدها.', size: 'المقاس / السطر', fin: 'رموز التشطيب', src: 'المصدر',
    tokH: 'املأ رموز الحروف التي يتركها الكتالوج مفتوحة', tokPre: 'البادئة (السلسلة والمادة): معرّفة في صفحة البادئة في الكتالوج، للتأكيد', tokOpt: 'رمز خيار: راجع صفحة الكتالوج', matches: 'يطابق نمط الكتالوج', notMatch: 'ليس رقم كتالوج كاملًا بعد',
    series: 'السلسلة', type: 'النوع', len: 'الطول', keyN: 'مفتاح ترقيم القطع', example: 'مثال الكتالوج', drawN: 'رسم من مكتبة النماذج (سلاسل الفولاذ فقط)', inRfq: 'في طلب المشروع', fromRfq: 'من طلب المشروع',
    stdP: 'المشروع القياسي', stdBack: 'العودة إلى المشروع القياسي', rfqP: 'المشروع من طلب العرض', v3: 'ثلاثي الأبعاد', v2: 'خريطة', cover: 'الغطاء', cNone: 'بدون', cSolid: 'مصمت', cVent: 'مهوّى', lv: 'المستويات', rad: 'نصف القطر',
    stdNote: 'مشروع قياسي من مكتبة النماذج تغيّره الخيارات؛ تظهر الأرقام فقط حيث يذكرها سجل B-Line. أنشئ طلب المشروع بالأسفل فتعرض النافذة ذلك المشروع.',
    lineN: 'مادة هذا الخط على المشروع القياسي: تضيء الشارات كل نوع من المكونات.', no3d: 'لا نموذج ثلاثي الأبعاد لهذا الخط بعد: تُعرض عائلاته من الكتالوج.', no3dF: 'لا نموذج ثلاثي الأبعاد لهذه العائلة بعد: تُعرض من صفحة الكتالوج.',
    approx: 'نموذج من المكتبة قريب من هذه العائلة: أكّد التفاصيل من صفحة الكتالوج.', asmN: 'التجميع والتفكيك: كل قطعة برقم B-Line' },
}

export default function TrayProdExplorer() {
  const { lang } = useLang()
  const ar = lang === 'ar', t = TT[lang], T = (x: Tx) => (ar ? x[1] : x[0])
  const keys = useKeys()
  const q0 = useMemo(hashQuery, [])
  const [sy, setSy] = useState<string | null>(q0.get('sy'))
  const [fx, setFx] = useState<string | null>(q0.get('f'))
  const [req, setReq] = useState<Req>({ mat: '', w: '' })
  const [subtitle, setSubtitle] = useState('')
  const [barHost, setBarHost] = useState<HTMLDivElement | null>(null)
  const [rows, setRows] = useState<Record<string, Row[]>>({})
  const [ksel, setKsel] = useState<Record<string, KSel>>({})
  const [rsel, setRsel] = useState<Record<string, RSel>>({})
  const [qty, setQty] = useState(1)
  const [flash, setFlash] = useState('')
  const [pieces, setPieces] = useState<Piece[] | null>(null)
  const [rfqTick, setRfqTick] = useState(0)
  // the project window: the standard project (options flip it) until a project RFQ hands over its systems
  const [std, setStd] = useState<StdOpt>({ m: 'hdg', w: 24, cover: 'ventilated', lv: 2, r: 24 })
  const [fromRfq, setFromRfq] = useState(() => !!peekTrayHandoff())
  const [hTick, setHTick] = useState(0)
  useEffect(() => { const f = () => { setFromRfq(true); setHTick(x => x + 1) }; window.addEventListener(TRAY_EVENT, f); return () => window.removeEventListener(TRAY_EVENT, f) }, [])
  const [mode, setMode] = useState<'3d' | '2d'>('3d')
  const [b3, setB3] = useState<Built3D | null | undefined>(undefined)
  useEffect(() => { const f = () => setRfqTick(x => x + 1); window.addEventListener(RFQ_EVENT, f); return () => window.removeEventListener(RFQ_EVENT, f) }, [])
  const rfq = useMemo(() => rfqItems('tray'), [rfqTick]) // eslint-disable-line react-hooks/exhaustive-deps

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
  const back = () => (F ? go(F.s) : go(null))
  const K = F && keys ? keys[F.x] : undefined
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

  // the drawing follows the inputs where the 3D library has the series (steel ladder, not solid bottom)
  const drawSpec = kv && K && K.mat.some(m => m[0] === 'G') && /^\d{3}$/.test(kv.series) && kv.type !== 'SB' ? `${kv.series}|${kv.mat}|${kv.type}|${kv.width}|${kv.len}` : ''
  useEffect(() => {
    if (!drawSpec) { setPieces(null); return }
    let on = true
    const [series, fin, rung, w, len] = drawSpec.split('|')
    import('../lib/trayKit').then(k => { if (on) setPieces(k.straight({ series, fin: fin as 'G' | 'P', rung: +rung, w: +w, rad: 24 }, +len).pieces) }).catch(() => {})
    return () => { on = false }
  }, [drawSpec])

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
      if (K) out.push(ch('f-key', ['The part-numbering key', 'مفتاح ترقيم القطع'], same(`${t.example}: ${K.ex}`), K.note ? [same(K.note)] : [], ['Series, material, type, width and length make the number; the series decides which lengths exist.', 'السلسلة والمادة والنوع والعرض والطول تكوّن الرقم؛ والسلسلة تحدد الأطوال المتاحة.'],
        [[['Series', 'السلسلة'], same(Object.entries(K.series).map(([s, l]) => `${s}: ${l.map(x => `${x} = ${K.len[x] ?? x}`).join(', ')}`).join(' · '))], [['Material', 'المادة'], same(K.mat.map(m => m.join(' = ')).join(', '))], [['Type', 'النوع'], same(K.type.map(m => m.join(' = ')).join(', '))], [['Width', 'العرض'], same(K.width.map(w => `${w} = ${+w}"`).join(', '))]], `${cite} · p. ${K.page}`))
      const fn = finsOf(F, K), ms = fS?.mats ?? []
      out.push(ch('f-mat', ['Material and finish', 'المادة والتشطيب'], same([ms.map(m => MAT_TX[m][0]).join(' / '), fn.join(', ')].filter(Boolean).join(' · ') || '—'), [same(`${SYSTEMS[F.s] ?? ''}`), ...(fn.length ? [] : [['The register does not list finish codes for this family: read them on the catalogue page.', 'لا يذكر السجل رموز التشطيب لهذه العائلة: اقرأها في صفحة الكتالوج.'] as Tx])],
        ['Match the material and finish to the environment in the inquiry; hardware finish follows the tray.', 'طابق المادة والتشطيب مع بيئة الموقع في الطلب؛ وتشطيب العتاد يتبع الحامل.'], undefined, undefined, true))
      if (kt) out.push(ch('f-pick', ['How to select it from an inquiry', 'كيف تختاره من الطلب'], kt.pick[0], kt.pick.slice(1), kt.role, kt.pick.map((x, i) => [[`${i + 1}`, `${i + 1}`], x] as [Tx, Tx]), undefined, true))
      return out
    }
    if (S) return kindsOf(S).map(k => { const fs = S.fams.filter(f => f.k === k), kt = KIND_TX[k]
      return ch('k-' + k, KIND_CODE[k], kt?.d ?? KIND_CODE[k], [kt?.role, ...(kt?.pick ?? [])].filter(Boolean) as Tx[], kt?.role ?? KIND_CODE[k], fs.map(f => [same(f.n), same(`${t.page} ${f.p} · ${f.v.length || '—'} ${t.nos}`)] as [Tx, Tx])) })
    return CATS.filter(c => systems.some(s => s.cat === c)).map(c => { const ss = systems.filter(s => s.cat === c)
      return ch('c-' + c, CAT_TX[c].n, CAT_TX[c].d, ss.map(s => [`${s.title}: ${s.fams.length} families, ${s.fams.reduce((a, f) => a + f.v.length, 0)} catalogue numbers.`, `${s.title}: ${s.fams.length} عائلة، ${s.fams.reduce((a, f) => a + f.v.length, 0)} رقم كتالوج.`] as Tx), CAT_TX[c].d,
        ss.map(s => [same(s.title), same(`${s.fams.length} ${t.fams} · ${kindsOf(s).map(k => KIND_CODE[k][0]).join(', ')}`)] as [Tx, Tx])) })
  }, [F, S, fS, K, systems, ar, t]) // eslint-disable-line react-hooks/exhaustive-deps
  const parts = useMemo(() => {
    const ids = chapters.map(c => c.id)
    if (layer === 1) return [{ n: CAT_TX.ladder.n, ids: ids.filter(i => i === 'c-ladder') }, { n: ['Basket and channel', 'السلكي والقنوات'] as Tx, ids: ids.filter(i => ['c-basket', 'c-channel'].includes(i)) }, { n: ['Fixing, fire and reference', 'التثبيت والحريق والمرجع'] as Tx, ids: ids.filter(i => ['c-fix', 'c-app'].includes(i)) }].filter(p => p.ids.length)
    if (layer === 3) return [{ n: ['What it is', 'ما هو'] as Tx, ids: ids.filter(i => ['f-what', 'f-sys'].includes(i)) }, { n: ['Numbers and sizes', 'الأرقام والمقاسات'] as Tx, ids: ids.filter(i => ['f-sizes', 'f-key'].includes(i)) }, { n: ['Material, selection, ordering', 'المادة والاختيار والطلب'] as Tx, ids: ids.filter(i => ['f-mat', 'f-pick'].includes(i)) }].filter(p => p.ids.length)
    const k = Math.ceil(ids.length / 3)
    return [0, 1, 2].map(i => ({ n: (KIND_CODE[ids[i * k]?.slice(2)] ?? ['', '']) as Tx, ids: ids.slice(i * k, i * k + k) })).filter(p => p.ids.length)
  }, [chapters, layer])

  const view: PView = { st: (F ? F.s : sy) ?? undefined, p: fx ?? undefined }
  const applyView = useCallback((v: AnyView) => { const pv = pFromFocus(v.focus ?? []); setSy(pv.st ?? null); setFx(pv.p ?? null) }, [])
  const ask = (q: string) => setHandoff({ view: { product: 'trayprod', focus: pToFocus(view) }, question: q, context: '' })
  const toAsk = () => document.querySelector('.tpx-ask-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const lecture = () => {
    if (F) return [{ text: `${F.n}. ${T(KIND_TX[F.k]?.d ?? ['', ''])}`, view: { focus: pToFocus(view) } }, { text: T(KIND_TX[F.k]?.role ?? ['', '']), view: { focus: pToFocus(view) } }]
    if (S) return kindsOf(S).map(k => ({ text: `${T(KIND_CODE[k])}: ${T(KIND_TX[k]?.d ?? ['', ''])}`, view: { focus: ['st:' + S.id] } }))
    return CATS.map(c => ({ text: `${T(CAT_TX[c].n)}: ${T(CAT_TX[c].d)}`, view: { focus: systems.filter(s => s.cat === c).slice(0, 1).map(s => 'st:' + s.id) } }))
  }

  if (keys === undefined) return <p className="note">…</p>
  if (!FAMS.length) return <p className="note">{t.none}</p>

  // ---- RFQ rows per line
  const sRows = (sid: string) => rows[sid] ?? []
  const addRow = (sid: string, r: Row) => setRows(o => ({ ...o, [sid]: [...(o[sid] ?? []).filter(x => !(x.x === r.x && x.pn === r.pn)), r] }))
  const setRow = (sid: string, i: number, r: Partial<Row>) => setRows(o => ({ ...o, [sid]: (o[sid] ?? []).map((x, j) => (j === i ? { ...x, ...r } : x)) }))
  const delRow = (sid: string, i: number) => setRows(o => ({ ...o, [sid]: (o[sid] ?? []).filter((_, j) => j !== i) }))
  const tsv = (sid: string) => [[t.kind, t.fam, t.code, t.qty, t.page, t.ours].join('\t'), ...sRows(sid).map(r => { const f = byX[r.x]; return [T(KIND_CODE[f.k] ?? ['', '']), f.n, r.pn || t.cfm, r.qty, f.p, lookup(r.pn)?.ours ?? f.x].join('\t') })].join('\n')
  const copy = (sid: string) => { navigator.clipboard?.writeText(tsv(sid)).then(() => { setFlash('copy:' + sid); setTimeout(() => setFlash(''), 1500) }).catch(() => {}) }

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
      {pieces && kv && <Suspense fallback={null}><figure className="tpx-draw"><figcaption>{t.drawN}</figcaption><TrayPartDrawing pieces={pieces} name={[f.n, f.n]} pn={pn} ours={f.x} page={K?.page ?? f.p} src="cat" lang={lang} /></figure></Suspense>}
      {img(f.x) && <img className="tpx-img" src={img(f.x)} alt={f.n} />}
    </div>
  </div>

  // ---- cards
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

  const lineRfq = (s: Sys) => <section className="dcard px-rfq">
    <h3 className="fx-step"><span>R</span>{t.rfq2}: {s.title}</h3>
    {rfq.length > 0 && <><h4>{t.fromRfq}</h4><ul className="rules">{rfq.slice(0, 12).map(i => <li key={i.id}><b>{i.qty ? i.qty + ' × ' : ''}{i.title}</b>{i.requirements.slice(0, 3).map(r => ` · ${r.name}: ${r.value}`).join('')}</li>)}</ul></>}
    <table className="facts px-tab"><thead><tr><th>{t.kind}</th><th>{t.fam}</th><th>{t.code}</th><th>{t.qty}</th><th>{t.page}</th><th /></tr></thead><tbody>
      {sRows(s.id).map((r, i) => { const f = byX[r.x]; return <tr key={i}><td>{T(KIND_CODE[f.k] ?? ['', ''])}</td><td><button className="linkish" onClick={() => go(s.id, r.x)}>{f.n}</button></td>
        <td><input value={r.pn} placeholder={t.cfm} onChange={e => setRow(s.id, i, { pn: e.target.value })} /></td><td><input type="number" min={1} value={r.qty} onChange={e => setRow(s.id, i, { qty: Math.max(1, +e.target.value || 1) })} /></td>
        <td>{f.p}</td><td><button onClick={() => delRow(s.id, i)} aria-label="remove">✕</button></td></tr> })}
      <tr><td colSpan={6}><select value="" onChange={e => e.target.value && addRow(s.id, { x: e.target.value, qty: 1, pn: '' })} aria-label={t.add}><option value="">+ {t.add}…</option>
        {kindsOf(s).map(k => <optgroup key={k} label={T(KIND_CODE[k])}>{s.fams.filter(f => f.k === k).map(f => <option key={f.x} value={f.x}>{f.n} ({f.p})</option>)}</optgroup>)}</select></td></tr>
    </tbody></table>
    {!req.mat && !req.w && <p className="note">{t.setReq}</p>}
    {sRows(s.id).length > 0 && <div className="row"><button onClick={() => copy(s.id)}>{flash === 'copy:' + s.id ? '✓ ' + t.copied : t.copy} ({sRows(s.id).length} {t.rows})</button></div>}
  </section>

  const sel = (lab: string, v: string, opts: [string, string][], on: (v: string) => void) => <label>{lab}<select value={v} onChange={e => on(e.target.value)}>{opts.map(([a, b]) => <option key={a} value={a}>{a}{b && b !== a ? ` = ${b}` : ''}</option>)}</select></label>
  const famRfq = (f: RFam) => <section className="dcard px-rfq">
    <h3 className="fx-step"><span>R</span>{t.rfq3}: {f.n}</h3>
    <div className="px-rq"><label>{t.qty}<input type="number" min={1} value={qty} onChange={e => setQty(Math.max(1, +e.target.value || 1))} /></label>{fit(f)}</div>
    {K && kv && <div className="tpx-cfg">
      <p className="note">{t.keyN} · {t.page} {K.page} · {t.example}: <code>{K.ex}</code></p>
      <div className="row">
        {sel(t.series, kv.series, Object.keys(K.series).map(s => [s, '']), v => setK({ series: v }))}
        {sel(t.mat, kv.mat, K.mat, v => setK({ mat: v }))}
        {sel(t.type, kv.type, K.type, v => setK({ type: v }))}
        {sel(t.w, kv.width, K.width.map(w => [w, `${+w}"`]), v => setK({ width: v }))}
        {sel(t.len, kv.len, K.series[kv.series].map(l => [l, K.len[l] ?? l]), v => setK({ len: v }))}
      </div>
      {K.note && <p className="note">{K.note}</p>}
    </div>}
    {rv && <div className="tpx-cfg">
      <label className="tpx-wide">{t.size}<select value={rv.row} onChange={e => setR({ row: +e.target.value })}>{f.v.map((v, i) => <option key={i} value={i}>{v[0]}{v[2] ? ' — ' + v[2].slice(0, 60) : ''}</option>)}</select></label>
      {tokensOf(rowPn).length > 0 && <><p className="note">{t.tokH}</p><div className="row">{tokensOf(rowPn).map(tk => <label key={tk}>{tk}<input value={rv.tok[tk] ?? ''} placeholder={/Pre/.test(tk) ? '…' : '?'} onChange={e => setR({ tok: { ...rv.tok, [tk]: e.target.value.toUpperCase().replace(/\s+/g, '') } })} title={/Pre/.test(tk) ? t.tokPre : t.tokOpt} /></label>)}</div>
        <p className="note">{tokensOf(rowPn).map(tk => `${tk}: ${/Pre/.test(tk) ? t.tokPre : t.tokOpt}`).join(' · ')}</p></>}
    </div>}
    {!K && !rv && <p className="note">{t.fromDraw} ({t.src}: {t.page} {f.p})</p>}
    <div className="row"><button className="primary" onClick={() => { addRow(f.s, { x: f.x, qty, pn: ok ? pn : pn ? `${pn} (${t.cfm})` : '' }); setFlash('add:' + f.x); setTimeout(() => setFlash(''), 1500) }}>{flash === 'add:' + f.x ? '✓ ' + t.added : t.add}{pn ? ` (${pn})` : ''}</button></div>
    {sRows(f.s).length > 0 && <p className="note">{t.rfq2} · {SYSTEMS[f.s]}: {sRows(f.s).length} {t.rows} — <button className="linkish" onClick={() => go(f.s)}>{t.open}</button></p>}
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

  return <div className="tx fx px tpx">
    <div className="tx-main">
      <div className="stagewrap">
        <div className={'v3d tx-v3d px-ill' + (is3d ? ' tw3-on' : '')}>
          {layer === 1 && (mode === '3d' ? <Suspense fallback={<p className="note">…</p>}><ProjectWin systems={projSys} lang={lang} title={fromRfq ? t.rfqP : t.stdP} onOpenPn={openPn} extra={optBar} note={note3d} /></Suspense> : SystemSvg())}
          {layer === 2 && S && (mode === '3d' && line3d ? <Suspense fallback={<p className="note">…</p>}><ProjectWin systems={lineSys} chips={chips} lang={lang} title="" onOpenPn={openPn} note={note3d} /></Suspense> : LineIll(S))}
          {layer === 3 && F && (mode === '3d' && b3 ? <Suspense fallback={<p className="note">…</p>}><ItemWin def={b3.def} fin={kv?.mat.startsWith('P') ? 'P' : 'G'} lang={lang} title="" note={note3d} pn={ok ? pn : ''} extra={plate(F)} /></Suspense> : FamIll(F))}
          <span className="tw3-mode" role="group"><button className={mode === '3d' ? 'on' : ''} aria-pressed={mode === '3d'} onClick={() => setMode('3d')}>{t.v3}</button><button className={mode === '2d' ? 'on' : ''} aria-pressed={mode === '2d'} onClick={() => setMode('2d')}>{t.v2}</button></span>
          <nav className="crumbs" aria-label="breadcrumb">
            <button className={layer === 1 ? 'on' : ''} onClick={() => go(null)}>{t.sys}</button>
            {fS && <><span>›</span><button className={layer === 2 ? 'on' : ''} onClick={() => go(fS.id)}>{fS.title}</button></>}
            {F && <><span>›</span><button className="on">{F.n.slice(0, 40)}</button></>}
          </nav>
          {subtitle ? <div className="subtitle">{subtitle}</div> : !is3d && <div className="tx-hint">{note3d || (layer === 1 ? t.hint1 : layer === 2 ? t.hint2 : t.hint3)}</div>}
        </div>
        {reqBar}
        <div className="tbar" ref={setBarHost} />
      </div>
      <div className="fx-board">
        {layer === 1 && <div className="vc">{CATS.filter(c => systems.some(s => s.cat === c)).map(c => <div key={c} className="vc-grp"><h5>{T(CAT_TX[c].n)}</h5><div className="vc-row px-grid">{systems.filter(s => s.cat === c).map(sysCard)}</div></div>)}</div>}
        {layer === 2 && S && <div className="vc"><div className="vc-col" style={{ ['--sc' as string]: CAT_C[S.cat] }}>
          <h4>{S.title}</h4><p className="note">{T(CAT_TX[S.cat].d)}</p>
          {kindsOf(S).map(k => <div key={k} id={'tpxk-' + k} className="vc-grp"><h5>{T(KIND_CODE[k])}</h5>{KIND_TX[k] && <p className="note">{T(KIND_TX[k].d)}</p>}
            <div className="vc-row">{S.fams.filter(f => f.k === k).map(famCard)}</div></div>)}
        </div></div>}
        {layer === 3 && F && fS && <div className="vc"><div className="vc-col vc-grp"><h5>{fS.title} › {T(KIND_CODE[F.k] ?? ['', ''])}</h5><div className="vc-row">{fS.fams.filter(f => f.k === F.k).map(famCard)}</div></div></div>}
      </div>
      {layer === 1 && <section className="dcard px-rfq"><h3 className="fx-step"><span>R</span>{t.rfq1}</h3>
        {systems.some(s => sRows(s.id).length) && <p className="note">{systems.filter(s => sRows(s.id).length).map(s => `${s.title}: ${sRows(s.id).length}`).join(' · ')}</p>}
        <Suspense fallback={<p className="note">…</p>}><RfqReview family="tray" /></Suspense></section>}
      {layer === 2 && S && lineRfq(S)}
      {layer === 3 && F && famRfq(F)}
    </div>
    <aside className="tx-side">
      <div className="dcard" aria-live="polite">
        <h3 className="fx-step"><span>1</span>{t.ov}</h3>
        {layer === 1 && <>
          <h3>{t.sys}</h3>
          <p>{ar ? 'خطوط المنتجات في كتالوج حوامل الكابلات مرتبة حسب ما يُصنع منه الحامل: سلمي وحوضي، سلكي، قنوات، ثم التثبيت وإيقاف الحريق. كل خط يُبنى من نفس السلسلة: دعامات، مقاطع مستقيمة، قطع خاصة، وصلات، أغطية وحواجز، مخارج، تأريض، مثبتات وعتاد.' : 'The product lines of the cable tray catalogue, grouped by what the tray is made as: ladder and trough, wire basket, channel, then cable fixing and fire stopping. Every line is built from the same chain: supports, straight sections, fittings, splices, covers and barriers, drop-outs, earthing, hold-downs and hardware.'}</p>
          <ol className="px-ol">{systems.map(s => <li key={s.id}><button className="linkish" onClick={() => go(s.id)}>{s.title}</button> {sysBadge(s)}</li>)}</ol>
          <p className="note">{ar ? 'كل عائلة ورقم كتالوج ومقاس وصفحة على البطاقات من سجل كتالوج B-Line؛ ما لا يذكره السجل يظهر «للتأكيد».' : 'Every family, catalogue number, size and page on the cards comes from the B-Line catalogue register; what the register does not state shows as "confirm".'}</p>
        </>}
        {layer === 2 && S && <>
          <h3>{S.title}</h3>{sysBadge(S)}
          <p>{T(CAT_TX[S.cat].d)}</p>
          <p>{S.fams.length} {t.fams} · {S.fams.reduce((a, f) => a + f.v.length, 0)} {t.nos}</p>
          <div className="kids">{kindsOf(S).map(k => <button key={k} onClick={() => document.getElementById('tpxk-' + k)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{T(KIND_CODE[k])} · {S.fams.filter(f => f.k === k).length}</button>)}</div>
        </>}
        {layer === 3 && F && <>
          <h3>{F.n}</h3>{badge(F)}{fit(F)}
          {KIND_TX[F.k] && <p>{T(KIND_TX[F.k].d)}</p>}
          <table className="facts"><tbody>
            <tr><th>{t.kind}</th><td>{T(KIND_CODE[F.k] ?? ['', ''])}</td></tr>
            <tr><th>{ar ? 'الخط' : 'Line'}</th><td>{SYSTEMS[F.s]}</td></tr>
            <tr><th>{t.page}</th><td>{F.p}</td></tr>
            <tr><th>{t.ours}</th><td>{F.x}</td></tr>
            <tr><th>{t.nos}</th><td>{F.v.length || (K ? t.keyN : '—')}</td></tr>
            {finsOf(F, K).length > 0 && <tr><th>{t.fin}</th><td>{finsOf(F, K).join(', ')}</td></tr>}
          </tbody></table>
          {F.f.filter(l => l.length > 24 && !/Fastest shipped/.test(l)).slice(0, 3).map((l, i) => <p key={i} className="note">{l}</p>)}
        </>}
        <div className="row">{layer > 1 && <button onClick={back}>{ar ? '→' : '←'} {t.back}</button>}<button className="primary" onClick={() => { ask(F ? (ar ? `اشرح ${F.n}: ما وظيفته في المنظومة، وكيف أقرأ رقم الكتالوج، وكيف أختاره من الطلب؟` : `Explain ${F.n}: what it does in the system, how to read its catalogue number, and how I select it from an inquiry.`) : S ? (ar ? `اشرح خط ${S.title} وأنواع مكوناته.` : `Explain the ${S.title} line and its component kinds.`) : (ar ? 'اشرح خطوط حوامل الكابلات ومتى يُستخدم كل منها.' : 'Explain the cable tray product lines and when each is used.')); toAsk() }}>{t.ask}</button></div>
      </div>
      <h3 className="fx-step fx-ask-h tpx-ask-h"><span>2</span>{t.ask}{F ? `: ${F.n.slice(0, 30)}` : S ? `: ${S.title}` : ''}</h3>
      <Teacher ctxKey="trayprod" resetKey={(sy ?? '') + ':' + (fx ?? '')} handoffProduct="trayprod" barHost={barHost} lecture={lecture} clean={cleanProd} onView={applyView} onSubtitle={setSubtitle}
        lectureLabel={ar ? 'محاضرة هذه الطبقة' : 'Lecture on this layer'} askPh={ar ? 'اسأل عن هذا الخط أو المنتج…' : 'Ask about this line or product…'}
        turns={(q, step, web, history, extra) => prodTurns({ lang, q, step, web, history, extra, view, ctx, intro: `You are the lecturer of "Cable tray" in an academy for engineers who sell cable tray systems. The learner explores one manufacturer's cable tray catalogue in three layers: the product lines, one line with its component kinds, and one product family. The screen shows ${F ? 'one product family' : S ? 'one product line' : 'all product lines'}. Answer only from that catalogue.` })}
        suggest={ar ? ['متى أختار الحامل السلمي ومتى الحوضي؟', 'كيف أقرأ رقم المقطع المستقيم؟', 'ما الفرق بين المجلفن مسبقًا والمجلفن بعد التصنيع؟', 'متى أحتاج وصلة تمدد؟']
          : ['Ladder or solid bottom: when to use each?', 'How do I read a straight section number?', 'Pre-galvanized or galvanized after fabrication?', 'When do I need an expansion splice?']} />
      {chapters.length > 0 && <section className="dcard fx-deep">
        <h3 className="fx-step"><span>3</span>{t.deep}{F ? `: ${F.n.slice(0, 30)}` : S ? `: ${S.title}` : `: ${t.sys}`}</h3>
        <Suspense fallback={<p className="note">…</p>}><DeepLayers ids={chapters.map(c => c.id + ':' + (fx ?? sy ?? ''))} chapters={chapters} parts={parts} place={F ? [F.n, F.n] : S ? [S.title, S.title] : [TT.en.sys, TT.ar.sys]} onAsk={q => { ask(q); toAsk() }} /></Suspense>
      </section>}
    </aside>
  </div>
}
