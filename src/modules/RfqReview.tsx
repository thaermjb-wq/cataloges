import { goLab } from '../lib/nav'
// RFQ review: upload an enquiry, get every requirement checked against the course's
// catalogs and standards notes (then the web, then general knowledge), with technical
// queries, deviations, documents, and a link to explain each item on the 3D model.
import { findProjects, projHref } from '../lib/projLink'
import { nm } from '../lib/marketTypes'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLang } from '../i18n'
import { setHandoff } from '../lib/handoff'
import { isSteelTray, openTraySystem, openTraySystems } from '../lib/trayLink'
import { readRfqFile, type ReadFile } from '../lib/rfqRead'
import {
  cleanExtract, cleanGeneral, cleanItems, extractPrompt, generalPrompt, itemsPrompt, labQuestion, modelName,
  type Extract, type General, type ItemReview, type Source, type Status,
} from '../lib/rfqReview'
import { getCapability, type SampleFn } from '../lib/teacher'
import Marked from './Marked'
import QuotePanel, { quoteFor, tsv } from './QuotePanel'
import { cleanMap, mapPrompt, quoteBrief, type ItemMap } from '../lib/rfqReview'
import { linesToFocus, type Quote } from '../content/quoteCatalog'
import { learnQuoteEdit, logInquiry, quoteLessonsFor } from '../lib/memory'
import RfqSite, { RfqHead, type Family } from './RfqSite'
import RfqManual from './RfqManual'
import AePanel from './AePanel'
import { setDraft, type DraftItem } from '../lib/agents'
import type { HistLine } from '../lib/memory'
import { setRfqItems } from '../lib/rfqStore'

const TX = {
  en: {
    drop: 'Add the RFQ: requisition, datasheets, specifications', dropHint: 'PDF, Word (.docx), Excel (.xlsx), text, or photos of the pages. You can add several files.',
    privacy: 'The files are read in your browser and are not uploaded to any server. To review it, the text (or page pictures of a scanned PDF) is sent to Claude on your own account. Remove client names first if your rules require it.',
    read: (n: number, c: number) => `${n} file(s), ${c.toLocaleString()} characters of text`, remove: 'Remove', preview: 'Show the text the AI will read',
    oldOffice: 'Old .doc or .xls files cannot be read here. Save them as .docx, .xlsx or PDF.', failed: 'This file could not be read.',
    web: 'Also search the web for standards and product data not in the course (search terms leave Claude; client and project names are not used)',
    review: 'Review the RFQ', stop: 'Stop', again: 'Review again',
    steps: ['Reading the files', 'Finding the requirements', 'Drafting the quotation from the catalogs', 'Checking against catalogs and standards'],
    qsum: 'Quotation summary', qsumNote: 'Part numbers built by the catalog engine from the RFQ. Open an item to change its inputs, see why each part was chosen, or have it explained on the 3D model.', item: 'Item', solution: 'Proposed', lines: 'Main lines', flags: 'Status', copyAll: 'Copy the whole quotation for Excel',
    batch: (a: number, b: number) => `Checking items ${a} of ${b}`,
    noAI: 'The RFQ review needs Claude: open this app in Claude to use it. You can still read the other modules.',
    off: 'Claude is not allowed for this page in your account, so the review is off.',
    errs: { rate_limited: 'Your Claude usage limit is reached or too many requests ran at once. Try again later.', prompt_too_large: 'The RFQ is too long to review at once. Upload the parts that matter (requisition and datasheets).', invalid_json: 'The answer could not be read. Try again.', refused: 'Claude could not review this document.', session_expired: 'Please sign in to Claude again.', images_unavailable: 'Page pictures cannot be sent in this view. Use a PDF with text, or Word or Excel.', other: 'The review was interrupted. Try again.' } as Record<string, string>,
    cut: 'The text was long, so only the first part was reviewed.',
    project: 'Project', summary: 'Scope', site: 'Site conditions and certification', standards: 'Standards and specifications asked', items: 'Items',
    colReq: 'Requirement', colRfq: 'RFQ asks', colSt: 'Assessment', colNote: 'Explanation',
    offer: 'What to offer', model: 'Closest 3D model', show3d: 'Explain on the 3D model',
    clar: 'Technical queries to send to the client', dev: 'Deviations and exceptions', docs: 'Documents, certificates and tests', risks: 'Risks', overall: 'Overall',
    copy: 'Copy queries and deviations', copied: 'Copied', sources: 'Web sources',
    st: { ok: 'Can be met', check: 'Confirm', gap: 'Gap', info: 'Info' } as Record<Status, string>,
    marks: { R: 'From the course resources (catalogs, standards notes)', W: 'From the web', G: 'From general knowledge' } as Record<string, string>,
    legend: 'Markers: [R] course resources, [W] web, [G] general knowledge. Always confirm against the current datasheets, certificates and the client\'s specification before you quote.',
    asked: 'RFQ', qty: 'Qty', tag: 'Tag', client: 'Client', location: 'Location', rfqNo: 'RFQ no.', due: 'Due',
    empty: 'No text was found in these files and page pictures cannot be sent here. Use a PDF with text, Word or Excel.',
  },
  ar: {
    drop: 'أضف طلب عرض السعر: طلب الشراء وصحائف البيانات والمواصفات', dropHint: 'PDF أو Word ‏(.docx) أو Excel ‏(.xlsx) أو نص أو صور للصفحات. يمكنك إضافة عدة ملفات.',
    privacy: 'تُقرأ الملفات في متصفحك ولا تُرفع إلى أي خادم. للمراجعة يُرسل النص (أو صور صفحات ملف PDF الممسوح) إلى Claude على حسابك. احذف أسماء العملاء أولاً إذا كانت قواعد شركتك تتطلب ذلك.',
    read: (n: number, c: number) => `${n} ملف، ${c.toLocaleString('ar')} حرفاً من النص`, remove: 'إزالة', preview: 'اعرض النص الذي سيقرؤه الذكاء الاصطناعي',
    oldOffice: 'لا يمكن قراءة ملفات .doc أو .xls القديمة هنا. احفظها بصيغة .docx أو .xlsx أو PDF.', failed: 'تعذرت قراءة هذا الملف.',
    web: 'ابحث أيضاً في الويب عن المواصفات وبيانات المنتجات غير الموجودة في الدورة (عبارات البحث تخرج من Claude؛ لا تُستخدم أسماء العميل أو المشروع)',
    review: 'راجع طلب عرض السعر', stop: 'إيقاف', again: 'راجع مرة أخرى',
    steps: ['قراءة الملفات', 'استخراج المتطلبات', 'إعداد مسودة العرض من الكتالوجات', 'المطابقة مع الكتالوجات والمواصفات'],
    qsum: 'ملخص عرض السعر', qsumNote: 'أرقام القطع يبنيها محرك الكتالوج من الطلب. افتح أي بند لتغيير مدخلاته، أو لمعرفة سبب اختيار كل قطعة، أو ليُشرح على النموذج ثلاثي الأبعاد.', item: 'البند', solution: 'المقترح', lines: 'البنود الرئيسية', flags: 'الحالة', copyAll: 'انسخ العرض كاملاً إلى Excel',
    batch: (a: number, b: number) => `مراجعة البنود ${a} من ${b}`,
    noAI: 'مراجعة طلب عرض السعر تحتاج إلى Claude: افتح التطبيق داخل Claude لاستخدامها. يمكنك قراءة الوحدات الأخرى.',
    off: 'استخدام Claude غير مسموح لهذه الصفحة في حسابك، لذا المراجعة متوقفة.',
    errs: { rate_limited: 'بلغت حد استخدام Claude أو تزامنت طلبات كثيرة. حاول لاحقاً.', prompt_too_large: 'طلب عرض السعر أطول من أن يُراجع دفعة واحدة. ارفع الأجزاء المهمة (طلب الشراء وصحائف البيانات).', invalid_json: 'تعذرت قراءة الإجابة. حاول مرة أخرى.', refused: 'لم يتمكن Claude من مراجعة هذا المستند.', session_expired: 'يرجى تسجيل الدخول إلى Claude مرة أخرى.', images_unavailable: 'لا يمكن إرسال صور الصفحات في هذا العرض. استخدم PDF نصياً أو Word أو Excel.', other: 'انقطعت المراجعة. حاول مرة أخرى.' } as Record<string, string>,
    cut: 'النص طويل، لذا رُوجع الجزء الأول فقط.',
    project: 'المشروع', summary: 'نطاق التوريد', site: 'ظروف الموقع والاعتماد', standards: 'المواصفات المطلوبة', items: 'البنود',
    colReq: 'المتطلب', colRfq: 'المطلوب في الطلب', colSt: 'التقييم', colNote: 'الشرح',
    offer: 'ماذا نعرض', model: 'أقرب نموذج ثلاثي الأبعاد', show3d: 'اشرحه على النموذج ثلاثي الأبعاد',
    clar: 'استفسارات فنية تُرسل إلى العميل', dev: 'الانحرافات والاستثناءات', docs: 'الوثائق والشهادات والاختبارات', risks: 'المخاطر', overall: 'الخلاصة',
    copy: 'انسخ الاستفسارات والانحرافات', copied: 'تم النسخ', sources: 'مصادر الويب',
    st: { ok: 'يمكن تحقيقه', check: 'يحتاج تأكيداً', gap: 'فجوة', info: 'معلومة' } as Record<Status, string>,
    marks: { R: 'من مصادر الدورة (الكتالوجات وملاحظات المواصفات)', W: 'من الويب', G: 'من المعرفة العامة' } as Record<string, string>,
    legend: 'العلامات: [R] مصادر الدورة، [W] الويب، [G] المعرفة العامة. تحقق دائماً من صحائف البيانات والشهادات الحالية ومواصفات العميل قبل تقديم العرض.',
    asked: 'الطلب', qty: 'الكمية', tag: 'الرقم', client: 'العميل', location: 'الموقع', rfqNo: 'رقم الطلب', due: 'آخر موعد',
    empty: 'لم يُعثر على نص في هذه الملفات ولا يمكن إرسال صور الصفحات هنا. استخدم PDF نصياً أو Word أو Excel.',
  },
}

const MAX_CHARS = 180000
type Phase = 'idle' | 'reading' | 'extract' | 'review' | 'done' | 'error'
type State = { files: ReadFile[]; maps: ItemMap[]; extract: Extract | null; general: General | null; items: ItemReview[]; sources: Source[]; cut: boolean; lang: 'en' | 'ar' }
let saved: State | null = null // kept while the app is open, so going to the 3D lab and back keeps the review

const Chip = ({ s, t }: { s: Status; t: Record<Status, string> }) => <span className={'stc st-' + s}>{t[s]}</span>

export default function RfqReview({ family = 'eto', hint }: { family?: Family; hint?: ReactNode }) {
  const { lang } = useLang()
  const t = TX[lang]
  const [sample, setSample] = useState<SampleFn | null>(null)
  const [ai, setAi] = useState<'loading' | 'on' | 'none' | 'off'>('loading')
  const [webOK, setWebOK] = useState(false)
  const [imgMax, setImgMax] = useState(0)
  const [useWeb, setUseWeb] = useState(false)
  const [st, setSt] = useState<State>(saved ?? { files: [], maps: [], extract: null, general: null, items: [], sources: [], cut: false, lang })
  const [phase, setPhase] = useState<Phase>(saved?.general || saved?.items.length ? 'done' : 'idle')
  const [progress, setProgress] = useState('')
  const [err, setErr] = useState('')
  const [readErr, setReadErr] = useState('')
  const [copied, setCopied] = useState(false)
  const ctl = useRef<AbortController | null>(null)
  useEffect(() => { saved = st }, [st])
  useEffect(() => { setRfqItems(family, st.extract?.items ?? []) }, [st.extract, family])

  useEffect(() => {
    let live = true
    getCapability<SampleFn>('sample').then(async s => {
      if (!live) return
      setSample(() => s); setAi(s ? 'on' : 'none')
      const l = s ? ((await s.limits().catch(() => null)) as { webSearch?: boolean; images?: { maxCount: number } } | null) : null
      if (live) { setWebOK(!!l?.webSearch); setImgMax(l?.images?.maxCount ?? 0) }
    })
    return () => { live = false }
  }, [])

  const addFiles = async (list: FileList | null) => {
    if (!list?.length) return
    setPhase('reading'); setReadErr('')
    const out: ReadFile[] = []
    for (const f of Array.from(list)) {
      try { out.push(await readRfqFile(f, imgMax)) } catch (e) { setReadErr(`${f.name}: ${(e as Error)?.message === 'old-office' ? t.oldOffice : t.failed}`) }
    }
    setSt(s => ({ ...s, files: [...s.files, ...out] }))
    setPhase('idle')
  }

  const text = st.files.map(f => `===== FILE: ${f.name} =====\n${f.text}`).join('\n\n')
  const images = st.files.flatMap(f => f.images).slice(0, Math.max(imgMax, 0))

  async function run() {
    userEd.current.clear(); aeEd.current.clear()
    if (!sample) return
    const ar = lang === 'ar'
    if (text.replace(/=====.*=====|--- (page|sheet) .* ---/g, '').trim().length < 40 && !images.length) { setErr(t.empty); setPhase('error'); return }
    const c = new AbortController(); ctl.current = c
    setErr(''); setPhase('extract'); setProgress(t.steps[1])
    const cut = text.length > MAX_CHARS
    try {
      const opts = (o: Record<string, unknown> = {}) => ({ signal: c.signal, modelTier: 'default', ...o })
      const ex = cleanExtract(await sample.json(extractPrompt(text.slice(0, MAX_CHARS), images.length > 0, ar), opts(images.length ? { images } : {})))
      setSt(s => ({ ...s, extract: ex, maps: [], general: null, items: [], sources: [], cut, lang }))
      setProgress(t.steps[2])
      const itemText = ex.items.map(i => i.title + ' ' + i.family + ' ' + i.requirements.map(r => r.name + ' ' + r.value).join(' ')).join(' ')
      const maps = cleanMap(await sample.json(mapPrompt(ex, ar, quoteLessonsFor(itemText + ' ' + ex.site.map(r => r.value).join(' '))), opts()), ex)
      logInquiry(maps.map(m => ({ title: ex.items.find(i => i.id === m.id)?.title ?? '', engine: m.engine })), lang).catch(() => {})
      setSt(s => ({ ...s, maps }))
      const briefs = Object.fromEntries(maps.map(m => [m.id, quoteFor(m)]).filter(([, q]) => q).map(([id, q]) => [id, quoteBrief(q as Quote)]))
      setPhase('review'); setProgress(t.steps[3])
      const web = webOK && useWeb
      const wopt = web ? { webSearch: true } : {}
      const batches: (typeof ex.items)[] = []
      for (let i = 0; i < ex.items.length; i += 5) batches.push(ex.items.slice(i, i + 5))
      let done = 0
      const general = sample.json(generalPrompt(ex, web, ar), opts(wopt)).then(v => {
        const g = cleanGeneral(v)
        setSt(s => ({ ...s, general: g, sources: [...s.sources, ...g.sources] }))
      })
      // two item batches at a time beside the general review
      const queue = [...batches]
      const worker = async () => {
        for (let b = queue.shift(); b; b = queue.shift()) {
          const r = cleanItems(await sample.json(itemsPrompt(ex, b, web, ar, Object.fromEntries(b.filter(i => briefs[i.id]).map(i => [i.id, briefs[i.id]]))), opts(wopt)))
          done++; setProgress(t.batch(done, batches.length))
          setSt(s => ({ ...s, items: [...s.items, ...r.items], sources: [...s.sources, ...r.sources] }))
        }
      }
      await Promise.all([general, worker(), worker()])
      setPhase('done')
    } catch (e) {
      const code = (e as { code?: string })?.code ?? ''
      if (code === 'cancelled') { setPhase(st.extract ? 'done' : 'idle'); return }
      if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(code)) setAi('off')
      setErr(t.errs[code] ?? t.errs.other); setPhase('error')
    } finally { if (ctl.current === c) ctl.current = null }
  }

  const to3d = (id: string) => {
    const it = st.extract?.items.find(i => i.id === id)
    const r = st.items.find(i => i.id === id)
    if (!it || !r?.product) return
    const { q, ctx } = labQuestion(it, r, lang === 'ar')
    setHandoff({ view: { product: r.product, variant: r.variant ?? 0, focus: [], explode: 0.4, cut: 0 }, question: q, context: ctx })
    goLab(r.product)
  }

  // Explain one item's draft quote in the 3D lab: show the model, label the parts with their part numbers
  const quoteTo3d = (id: string, q: Quote) => {
    const it = st.extract?.items.find(i => i.id === id)
    if (!it) return
    const focus = linesToFocus(q)
    const notes: Record<string, string> = {}
    for (const l of q.lines) if (l.node && (l.variant ?? q.variant) === q.variant) notes[l.node] = (notes[l.node] ? notes[l.node] + ' · ' : '') + (l.pn.length > 26 ? l.pn.split(/[ ,]/)[0] : l.pn)
    const ar = lang === 'ar'
    const name = (it.tag ? it.tag + ' — ' : '') + it.title
    const question = ar
      ? `اشرح لي على النموذج مسودة عرض السعر للبند "${name}": كل رقم قطعة، ولماذا اخترناه، وأين يُركّب، وما الذي يجب تأكيده قبل إرسال العرض.`
      : `Walk me through the draft quote for "${name}" on the model: each part number, why it was chosen, where it fits, and what to confirm before we send the price.`
    const ctx = JSON.stringify({ item: it, quote: quoteBrief(q) }).slice(0, 9000)
    const m = st.maps.find(x => x.id === id)
    if (m?.engine === 'tray' && isSteelTray(q)) { openTraySystem(m.tray, q, lang, { question: ar ? `امشِ بي على المسار ثلاثي الأبعاد المبني من مسودة عرض السعر للبند "${name}": كل رقم قطعة وأين يقع، ولماذا اخترناه، وما الذي يجب تأكيده قبل إرسال السعر.` : `Walk me along the 3D route built from the draft quote for "${name}": each part number, where it sits, why it was chosen, and what to confirm before we send the price.`, context: ctx }); return }
    setHandoff({ view: { product: q.product, variant: q.variant, focus, explode: 0.5, cut: 0, notes }, question, context: ctx })
    goLab(q.product)
  }
  // Every input the estimator changes is a lesson for the next similar RFQ (saved after a pause).
  const editT = useRef<Record<string, ReturnType<typeof setTimeout>>>({})
  const firstVal = useRef<Record<string, string>>({})
  // which inputs the estimator's draft got wrong: changed by you, or by the application engineer's Apply
  const userEd = useRef(new Set<string>()), aeEd = useRef(new Set<string>())
  const flat = (x: ItemMap): Record<string, string> => ({ engine: x.engine, qty: String(x.qty), ...Object.fromEntries(Object.entries(x.engine === 'tray' ? x.tray : x.site).map(([k, v]) => [k, String(v)])) })
  const setMap = (m: ItemMap, by: 'user' | 'ae' = 'user') => {
    const old = st.maps.find(x => x.id === m.id)
    const it = st.extract?.items.find(i => i.id === m.id)
    if (old) { const a = flat(old), b = flat(m); for (const k of Object.keys(b)) if (a[k] !== b[k]) (by === 'ae' ? aeEd : userEd).current.add(m.id + ':' + k) }
    if (old && it && by === 'user') {
      const a = flat(old), b = flat(m)
      for (const k of Object.keys(b)) if (a[k] !== b[k]) {
        const key = m.id + ':' + k
        firstVal.current[key] ??= a[k]
        clearTimeout(editT.current[key])
        editT.current[key] = setTimeout(() => { learnQuoteEdit(`${it.title} (${it.family})`, m.engine, k, firstVal.current[key], b[k]).catch(() => {}); delete firstVal.current[key] }, 1800)
      }
    }
    setSt(s => ({ ...s, maps: s.maps.map(x => (x.id === m.id ? m : x)) }))
  }
  const allQuotes = st.extract ? st.maps.map(m => ({ m, it: st.extract!.items.find(i => i.id === m.id), q: quoteFor(m) })).filter(x => x.q && x.it) : []
  // the draft as the application engineer sees it (also from the Ask page)
  const draft: DraftItem[] = st.extract ? st.maps.map((m): DraftItem | null => { const it = st.extract!.items.find(i => i.id === m.id); const q = quoteFor(m); return it ? { id: m.id, title: (it.tag ? it.tag + ' ' : '') + it.title, family: it.family, engine: m.engine, inputs: flat(m), pns: (q?.lines ?? []).map(l => ({ pn: l.pn, qty: l.qty, status: l.status })) } : null }).filter((x): x is DraftItem => !!x) : []
  const siteTxt = st.extract ? st.extract.site.map(r => `${r.name}: ${r.value}`).join('; ') : ''
  const draftSig = JSON.stringify(draft)
  useEffect(() => { if (draft.length) setDraft(family, draft, siteTxt) }, [draftSig]) // eslint-disable-line react-hooks/exhaustive-deps
  const aeFix = (id: string, field: string, value: string) => {
    const m = st.maps.find(x => x.id === id); if (!m) return false
    const cast = (old: unknown) => (typeof old === 'number' ? (isFinite(+value) ? +value : old) : typeof old === 'boolean' ? /^(true|yes|1)$/i.test(value) : value)
    if (field === 'engine') { if (!['tray', 'st', 'exd', 'db', 'sg', 'none'].includes(value)) return false; setMap({ ...m, engine: value as ItemMap['engine'] }, 'ae'); return true }
    if (field === 'qty') { if (!(+value > 0)) return false; setMap({ ...m, qty: Math.round(+value) }, 'ae'); return true }
    if (m.engine === 'tray' && field in m.tray) { setMap({ ...m, tray: { ...m.tray, [field]: cast((m.tray as Record<string, unknown>)[field]) } }, 'ae'); return true }
    if (m.engine !== 'tray') { setMap({ ...m, site: { ...m.site, [field]: cast((m.site as Record<string, unknown>)[field]) } }, 'ae'); return true }
    return false
  }
  const aeRecord = () => {
    const lines: HistLine[] = allQuotes.flatMap(({ m, it, q }) => q!.lines.map(l => ({ t: it!.title.slice(0, 200), fam: it!.family, eng: m.engine, inp: Object.entries(flat(m)).filter(([k]) => k !== 'engine').map(([k, v]) => `${k} ${v}`).join(', ').slice(0, 400), pn: l.pn, qty: l.qty, note: l.status === 'confirm' ? 'confirm' : undefined })))
    const fields = st.maps.reduce((n, m) => n + Object.keys(flat(m)).length, 0)
    return { lines, acc: fields ? { fields, user: userEd.current.size, ae: aeEd.current.size } : undefined }
  }
  const [copiedAll, setCopiedAll] = useState(false)

  const copyText = async () => {
    const g = st.general
    if (!g) return
    const strip = (s: string) => s.replace(/\[(R|W|G)\]/g, '').trim()
    const lines = [t.clar, ...g.clarifications.map((c, i) => `${i + 1}. ${strip(c.q)}\n   ${strip(c.why)}`), '', t.dev, ...g.deviations.map((d, i) => `${i + 1}. [${d.item}] ${strip(d.text)}`)]
    try { await navigator.clipboard.writeText(lines.join('\n')); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* clipboard blocked */ }
  }

  const busy = phase === 'reading' || phase === 'extract' || phase === 'review'
  const ex = st.extract, g = st.general
  const [mode, setMode] = useState<'manual' | 'upload'>(() => (saved?.extract ? 'upload' : 'manual'))
  const tabs = <div className="hubtabs rfqmode" role="tablist">
    <button role="tab" aria-selected={mode === 'manual'} className={mode === 'manual' ? 'on' : ''} onClick={() => setMode('manual')}>{lang === 'ar' ? '✎ ابنِ الطلب يدويًا' : '✎ Build the RFQ manually'}</button>
    <button role="tab" aria-selected={mode === 'upload'} className={mode === 'upload' ? 'on' : ''} onClick={() => setMode('upload')}>{lang === 'ar' ? '⤒ ارفع ملفات الطلب' : '⤒ Upload RFQ files'}</button>
  </div>
  const [top, setTop] = useState<HTMLElement | null>(null)

  return (
    <div className="rfq">
      {/* the live 3D window of the RFQ: always first on the page, whichever way the RFQ is entered */}
      <div ref={setTop} className="rfq-top" />
      {hint}
      <RfqHead family={family} lang={lang} step={mode === 'manual' ? 1 : !ex ? 0 : phase === 'done' ? 7 : st.maps.length ? 3 : 2} />
      {tabs}
      <div style={mode === 'manual' ? undefined : { display: 'none' }}><RfqManual family={family} lang={lang} winHost={top} /></div>
      {mode === 'upload' && <>
      {ai === 'none' && <p className="card note">{t.noAI}</p>}
      {ai === 'off' && <p className="card note">{t.off}</p>}

      <div className="card rfq-in">
        <label className="rfq-drop" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); addFiles(e.dataTransfer.files) }}>
          <b>{t.drop}</b><span>{t.dropHint}</span>
          <input type="file" multiple accept=".pdf,.docx,.xlsx,.xlsm,.txt,.csv,.md,.json,image/jpeg,image/png,image/webp" disabled={busy} onChange={e => { addFiles(e.target.files); e.target.value = '' }} />
        </label>
        <p className="note">{t.privacy}</p>
        {readErr && <p className="err-t">{readErr}</p>}
        {st.files.length > 0 && <>
          <ul className="files">{st.files.map((f, i) => <li key={i}><span>{f.name}{f.pages ? ` · ${f.pages} p` : ''}{f.note ? ` · ${f.note}` : ''}</span>
            <button disabled={busy} onClick={() => setSt(s => ({ ...s, files: s.files.filter((_, j) => j !== i) }))}>{t.remove}</button></li>)}</ul>
          <p className="note">{t.read(st.files.length, text.length)}</p>
          <details><summary>{t.preview}</summary><pre className="rfq-text">{text.slice(0, 20000)}</pre></details>
        </>}
        {webOK && <label className="chk2"><input type="checkbox" checked={useWeb} onChange={e => setUseWeb(e.target.checked)} /> {t.web}</label>}
        <div className="row">
          {busy && phase !== 'reading' ? <button onClick={() => ctl.current?.abort()}>{t.stop}</button>
            : <button className="primary" disabled={ai !== 'on' || !st.files.length || phase === 'reading'} onClick={run}>{ex ? t.again : t.review}</button>}
        </div>
        {busy && <p className="wait-t" aria-live="polite">{phase === 'reading' ? t.steps[0] : progress}…</p>}
        {err && <p className="err-t">{err}</p>}
      </div>

      {ex && <>
        {st.cut && <p className="note">{t.cut}</p>}
        <section className="card">
          <h2>{t.project}{ex.project.name ? ': ' + ex.project.name : ''}</h2>
          <dl className="kv">
            {ex.project.client && <><dt>{t.client}</dt><dd>{ex.project.client}</dd></>}
            {ex.project.location && <><dt>{t.location}</dt><dd>{ex.project.location}</dd></>}
            {ex.project.rfqNo && <><dt>{t.rfqNo}</dt><dd>{ex.project.rfqNo}</dd></>}
            {ex.project.due && <><dt>{t.due}</dt><dd>{ex.project.due}</dd></>}
          </dl>
          {ex.project.summary && <p><b>{t.summary}: </b>{ex.project.summary}</p>}
          {(() => { const ps = findProjects([ex.project.name, ex.project.location, ex.project.summary].filter(Boolean).join(' ')); return ps.length > 0 && <p className="rr-mi">🎯 {lang === 'ar' ? 'في سجل السوق (RADAR وHAZEL)' : 'In the market register (RADAR and HAZEL)'}: {ps.map(p => <a key={p.id} className="chip" href={projHref(p)}>{nm(p, lang === 'ar')} · {p.country} · {p.status}</a>)}</p> })()}
          {g?.overall && <p><b>{t.overall}: </b><Marked text={g.overall} tip={t.marks} /></p>}
          {ex.standards.length > 0 && <p><b>{t.standards}: </b>{ex.standards.join(' · ')}</p>}
        </section>

        <RfqSite text={text} ex={ex} items={st.items} lang={lang} />

        {(g?.site.length || ex.site.length) ? <section className="card">
          <h2>{t.site}</h2>
          <table className="rq"><thead><tr><th>{t.colReq}</th><th>{t.colRfq}</th><th>{t.colSt}</th><th>{t.colNote}</th></tr></thead>
            <tbody>{(g?.site.length ? g.site : ex.site.map(r => ({ req: r.name, rfq: r.value, status: 'info' as Status, note: '' }))).map((c, i) =>
              <tr key={i}><td>{c.req}</td><td>{c.rfq}</td><td>{g ? <Chip s={c.status} t={t.st} /> : '…'}</td><td><Marked text={c.note} tip={t.marks} /></td></tr>)}</tbody></table>
        </section> : null}

        {allQuotes.length > 0 && <section className="card qsum">
          <h2>{t.qsum}</h2>
          <p className="note">{t.qsumNote}</p>
          <div className="qtab"><table><thead><tr><th>{t.item}</th><th>{t.solution}</th><th>{t.lines}</th><th>{t.flags}</th></tr></thead>
            <tbody>{allQuotes.map(({ m, it, q }) => <tr key={m.id}><td>{it!.tag ? <code>{it!.tag}</code> : null} {it!.title}</td><td>{q!.title}</td>
              <td>{q!.lines.slice(0, 4).map((l, i) => <div key={i}><code className="pn">{l.pn}</code> × {l.qty}</div>)}{q!.lines.length > 4 && <small>+{q!.lines.length - 4}</small>}</td>
              <td>{q!.checks.some(c => c.ok === false) ? <span className="stc st-gap">{t.st.gap}</span> : q!.lines.some(l => l.status === 'confirm') ? <span className="stc st-check">{t.st.check}</span> : <span className="stc st-ok">{t.st.ok}</span>}</td></tr>)}</tbody></table></div>
          {allQuotes.filter(x => x.m.engine === 'tray' && isSteelTray(x.q!)).length > 1 && <button className="primary" onClick={() => openTraySystems(allQuotes.filter(x => x.m.engine === 'tray' && isSteelTray(x.q!)).map(({ m, it, q }) => ({ name: (it!.tag ? it!.tag + ' · ' : '') + it!.title.slice(0, 40), spec: m.tray, quote: q! })), lang)}>{lang === 'ar' ? 'ابنِ كل أنظمة الحوامل في مشروع ثلاثي واحد' : 'Build every tray system as one 3D project'} →</button>}
          <button onClick={async () => { try { await navigator.clipboard.writeText(tsv(allQuotes.map(({ it, q }) => ({ item: (it!.tag ? it!.tag + ' ' : '') + it!.title, q: q! })))); setCopiedAll(true); setTimeout(() => setCopiedAll(false), 2000) } catch { /* blocked */ } }}>{copiedAll ? t.copied : t.copyAll}</button>
        </section>}

        {draft.length > 0 && <AePanel items={draft} site={siteTxt} lang={lang} family={family} auto={phase === 'done'} onFix={aeFix} record={aeRecord} />}

        <section className="card">
          <h2>{t.items} ({ex.items.length})</h2>
          {ex.items.map(it => {
            const r = st.items.find(x => x.id === it.id)
            return <details key={it.id} className="item" open={ex.items.length <= 3}>
              <summary><span className="itl">{it.tag && <code>{it.tag}</code>} {it.title}{it.qty && <small> · {t.qty} {it.qty}</small>}</span>{r ? <Chip s={r.status} t={t.st} /> : busy && <span className="wait-t">…</span>}</summary>
              {(() => { const m = st.maps.find(x => x.id === it.id); return m ? <QuotePanel m={m} lang={lang} onChange={x => setMap(x)} label={(it.tag ? it.tag + ' ' : '') + it.title} onExplain={ai === 'on' ? q => quoteTo3d(it.id, q) : undefined} /> : null })()}
              {r && <>
                {r.offer && <p className="offer"><b>{t.offer}: </b><Marked text={r.offer} tip={t.marks} /></p>}
                {r.product && <p className="row3d"><span><b>{t.model}: </b>{modelName(r.product, r.variant, lang)}</span>
                  {!st.maps.some(x => x.id === it.id && x.engine !== 'none') && <button className="primary" disabled={ai !== 'on'} onClick={() => to3d(it.id)}>{t.show3d} →</button>}</p>}
                <table className="rq"><thead><tr><th>{t.colReq}</th><th>{t.colRfq}</th><th>{t.colSt}</th><th>{t.colNote}</th></tr></thead>
                  <tbody>{r.checks.map((c, i) => <tr key={i}><td>{c.req}</td><td>{c.rfq}</td><td><Chip s={c.status} t={t.st} /></td><td><Marked text={c.note} tip={t.marks} /></td></tr>)}</tbody></table>
              </>}
              {!r && it.requirements.length > 0 && <ul>{it.requirements.map((q, i) => <li key={i}>{q.name}: {q.value}</li>)}</ul>}
            </details>
          })}
        </section>

        {g && <>
          {g.clarifications.length > 0 && <section className="card">
            <h2>{t.clar}</h2>
            <ol className="tq">{g.clarifications.map((c, i) => <li key={i}><b>{c.q.replace(/\[(R|W|G)\]/g, '')}</b><br /><Marked text={c.why} tip={t.marks} /></li>)}</ol>
            {g.deviations.length > 0 && <><h3>{t.dev}</h3><ol className="tq">{g.deviations.map((d, i) => <li key={i}><code>{d.item}</code> <Marked text={d.text} tip={t.marks} /></li>)}</ol></>}
            <button onClick={copyText}>{copied ? t.copied : t.copy}</button>
          </section>}
          {(g.documents.length > 0 || ex.documents.length > 0 || ex.tests.length > 0) && <section className="card">
            <h2>{t.docs}</h2>
            {g.documents.length ? <ul>{g.documents.map((d, i) => <li key={i}><b>{d.doc}</b>: <Marked text={d.note} tip={t.marks} /></li>)}</ul>
              : <ul>{[...ex.documents, ...ex.tests].map((d, i) => <li key={i}>{d}</li>)}</ul>}
          </section>}
          {g.risks.length > 0 && <section className="card"><h2>{t.risks}</h2><ul>{g.risks.map((x, i) => <li key={i}><Marked text={x} tip={t.marks} /></li>)}</ul></section>}
        </>}
        {st.sources.length > 0 && <section className="card srcs2"><h2>{t.sources}</h2><ul>{st.sources.map((s, i) => <li key={i}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title || s.url}</a></li>)}</ul></section>}
        <p className="note">{t.legend}</p>
      </>}
      </>}
    </div>
  )
}
