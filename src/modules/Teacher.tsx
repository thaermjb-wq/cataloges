// The AI teacher under the 3D model. It gives a standard lecture built from the catalog data,
// then answers questions: course resources first, then the web, then general knowledge,
// and moves the 3D model (highlight, explode, cut, switch product) while it explains.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import AddBS from './AddBS'
import Marked from './Marked'
import { askedBefore, correct, learnQA, myVote, useMemory, vote } from '../lib/memory'
import { QUOTE_TOOLS } from '../lib/quoteTools'
import { secOf } from '../lib/agents'
import { askClaude, scrub, submitExperience } from '../lib/claude'
import { XpStatus } from './AgentProgress'
import { currentFocus, ENGINEER, openChat } from '../lib/focus'
import { readRfqFile } from '../lib/rfqRead'
import AnsVisuals, { visualsNote } from './AnsVisuals'
import AnsLesson from './AnsLesson'
import type { ASection } from '../lib/claude'
import type { UMap } from '../lib/memory'
import type { PnCheck } from '../lib/pncheck'
import { HANDOFF_EVENT, takeHandoff, type Handoff } from '../lib/handoff'
import { useLang } from '../i18n'
import { retrieve } from '../content/knowledge'
import { analyse } from '../content/facilities/analysis'
import { findFacilities, findSkid } from '../lib/structMap'
import {
  parseAnswer, plain, getCapability,
  type AnyView, type Dictation, type SampleFn, type Seg, type Tier, type Tts, type Turn,
} from '../lib/teacher'

export const TX = {
  en: {
    title: 'AI teacher', lecture: 'Start the lecture', resume: 'Play', pause: 'Pause', prev: 'Previous', next: 'Next', voice: 'Voice',
    stepOf: (a: number, b: number) => `${a} / ${b}`,
    lecIntro: 'This is the', lecReal: 'A real product of this kind:',
    lecStep: (k: number, n: number) => `Assembly step ${k} of ${n}.`,
    lecInside: 'Now the cutaway. The enclosure is sliced open so you can see how the inside parts sit, how cables enter and where the earth connections are.',
    lecEnd: (n: number) => `That is the whole product in ${n} assembly steps. Watch it go together once more, then ask me anything about it: a part, a rating, a standard, or how to specify it.`,
    ask: 'Ask the teacher', askPh: 'Ask about this product, a part, a standard, a rating…', send: 'Ask', stop: 'Stop', mic: 'Speak your question', micOn: 'Listening… click to stop',
    web: 'Search the web when the course resources do not cover it',
    thinking: 'Thinking…', searching: 'Not in the course resources. Searching the web…', from: 'Answered from:',
    tiers: { resources: 'course resources (catalogs)', web: 'web', training: 'general knowledge' } as Record<Tier, string>,
    marks: { R: 'From the course resources', W: 'From the web', G: 'From general knowledge' } as Record<string, string>,
    sources: 'Web sources', show: 'Show on the model', noAI: 'Outside Claude the teacher answers from the academy\'s own resources, quoting them with their titles. Opened in Claude, it explains in its own words, with web search if you allow it.',
    off: 'Claude is not allowed for this page in your account, so questions are off. The lecture still works.',
    errs: { rate_limited: 'Too many questions at once or your usage limit is reached. Try again later.', session_expired: 'Please sign in to Claude again.', refused: 'The teacher could not answer that. Try asking it another way.', other: 'The answer was interrupted. Ask again.' } as Record<string, string>,
    suggest: 'Try asking:', askedHere: 'Asked here before:',
    fb: { learned: 'Saved to the academy memory', good: 'Helpful', bad: 'Not right', fix: 'Correct it', fixPh: 'Write the correct answer or the fact that was wrong. The academy will use your correction first from now on.', save: 'Save correction', cancel: 'Cancel', thanks: 'Thanks: the academy learned this.', fixed: 'Your correction is saved and will be used first.' },
    legend: 'Markers: [R] course resources, [W] web, [G] general knowledge.',
    history: 'Earlier questions',
    attach: 'Attach a file or picture', attachN: 'Attach', camera: 'Photo', rm: 'Remove',
    agentOn: () => 'This is Claude, with everything: the catalogues and the whole academy, the approved experience and added files, this page, Claude\'s own knowledge and the web. Answers come with pictures where they help. Attach files (PDF, Word, Excel) or pictures and Claude reads them with your question. The lecture still moves the 3D view.',
    fbAg: (a: string) => `The ${a} did not answer this one, so the plain teacher answered it (without the agent's memory).`,
    agentOff: 'Claude answers, and reads files and pictures, only when the academy is opened in Claude. Here the teacher answers from the academy\'s own resources.',
    xp: '✓ Add to Agent Experience', xpWhat: (n: number, a: string) => `Hands the ${n} question(s) and answers to the ${a}, which verifies them and writes them into this page as a new version.`, xpDone: (a: string) => `Sent to the ${a}. Follow it in the Ask tab.`, chat: '✦ Continue in the Claude chat',
    by: (a: string) => `Answered by ${a}`, props: (n: number) => `${n} thing(s) it learned are waiting for your approval in the Ask tab.`, reading: 'Reading the attachments…',
  },
  ar: {
    title: 'المعلم الذكي', lecture: 'ابدأ المحاضرة', resume: 'تشغيل', pause: 'إيقاف مؤقت', prev: 'السابق', next: 'التالي', voice: 'الصوت',
    stepOf: (a: number, b: number) => `${a} / ${b}`,
    lecIntro: 'هذا هو', lecReal: 'منتج حقيقي من هذا النوع:',
    lecStep: (k: number, n: number) => `خطوة التجميع ${k} من ${n}.`,
    lecInside: 'والآن المقطع. نقطع الغلاف لنرى كيف تجلس الأجزاء الداخلية، وكيف تدخل الكابلات، وأين توصيلات التأريض.',
    lecEnd: (n: number) => `هذا هو المنتج كاملاً في ${n} خطوات تجميع. شاهده يُجمَّع مرة أخرى، ثم اسألني عن أي شيء: جزء، أو تصنيف، أو مواصفة، أو كيفية تحديده في الطلب.`,
    ask: 'اسأل المعلم', askPh: 'اسأل عن هذا المنتج أو جزء منه أو مواصفة أو تصنيف…', send: 'اسأل', stop: 'إيقاف', mic: 'قل سؤالك بالصوت', micOn: 'أستمع… انقر للإيقاف',
    web: 'ابحث في الويب إذا لم تغطِّ مصادر الدورة السؤال',
    thinking: 'يفكر…', searching: 'غير موجود في مصادر الدورة. جارٍ البحث في الويب…', from: 'مصدر الإجابة:',
    tiers: { resources: 'مصادر الدورة (الكتالوجات)', web: 'الويب', training: 'المعرفة العامة' } as Record<Tier, string>,
    marks: { R: 'من مصادر الدورة', W: 'من الويب', G: 'من المعرفة العامة' } as Record<string, string>,
    sources: 'مصادر الويب', show: 'اعرضها على النموذج', noAI: 'خارج Claude يجيب المعلم من موارد الأكاديمية نفسها مقتبسًا إياها مع عناوينها. وعند فتح التطبيق في Claude يشرح بكلماته، مع البحث في الويب إن سمحت.',
    off: 'استخدام Claude غير مسموح لهذه الصفحة في حسابك، لذا الأسئلة متوقفة. المحاضرة ما زالت تعمل.',
    errs: { rate_limited: 'أسئلة كثيرة في وقت واحد أو بلغت حد الاستخدام. حاول لاحقاً.', session_expired: 'يرجى تسجيل الدخول إلى Claude مرة أخرى.', refused: 'لم يتمكن المعلم من الإجابة. جرّب صياغة أخرى.', other: 'انقطعت الإجابة. اسأل مرة أخرى.' } as Record<string, string>,
    suggest: 'جرّب أن تسأل:', askedHere: 'سُئل هنا من قبل:',
    fb: { learned: 'حُفظ في ذاكرة الأكاديمية', good: 'مفيد', bad: 'غير صحيح', fix: 'صحّحه', fixPh: 'اكتب الإجابة الصحيحة أو المعلومة الخاطئة. ستستخدم الأكاديمية تصحيحك أولاً من الآن.', save: 'احفظ التصحيح', cancel: 'إلغاء', thanks: 'شكراً: تعلّمت الأكاديمية ذلك.', fixed: 'حُفظ تصحيحك وسيُستخدم أولاً.' },
    legend: 'العلامات: [R] مصادر الدورة، [W] الويب، [G] المعرفة العامة.',
    history: 'أسئلة سابقة',
    attach: 'أرفق ملفًا أو صورة', attachN: 'إرفاق', camera: 'صورة', rm: 'إزالة',
    agentOn: () => 'هذا Claude بكل ما لديه: الكتالوجات والأكاديمية كلها، والخبرة المعتمدة والملفات المضافة، وهذه الصفحة، ومعرفة Claude نفسه والشبكة. تأتي الإجابات مع صور حيث تفيد. أرفق ملفات (PDF أو Word أو Excel) أو صورًا ويقرؤها Claude مع سؤالك. والمحاضرة ما زالت تحرّك العرض ثلاثي الأبعاد.',
    fbAg: (a: string) => `لم يجب ${a} عن هذا السؤال، فأجاب المعلم العادي (دون ذاكرة الوكيل).`,
    agentOff: 'يجيب Claude ويقرأ الملفات والصور فقط عند فتح الأكاديمية داخل Claude. هنا يجيب المعلم من موارد الأكاديمية نفسها.',
    xp: '✓ أضف إلى خبرة الوكيل', xpWhat: (n: number, a: string) => `يسلّم الأسئلة والأجوبة (${n}) إلى ${a} ليتحقق منها ويكتبها في هذه الصفحة كنسخة جديدة.`, xpDone: (a: string) => `أُرسلت إلى ${a}. تابعها في تبويب اسأل.`, chat: '✦ تابع في محادثة Claude',
    by: (a: string) => `أجاب ${a}`, props: (n: number) => `${n} من الأمور التي تعلّمها تنتظر موافقتك في تبويب اسأل.`, reading: 'جارٍ قراءة المرفقات…',
  },
}

export const SUGGEST: Record<string, { en: string[]; ar: string[] }> = {
  st: { en: ['Why can an Ex e box carry Ex d pushbuttons?', 'What sets the T-class of this station?', 'How do I size the cable glands?'],
    ar: ['لماذا يمكن لغلاف Ex e أن يحمل أزرار Ex d؟', 'ما الذي يحدد فئة الحرارة لهذه المحطة؟', 'كيف أختار مقاس جلب الكابلات؟'] },
  exd: { en: ['How does a flamepath stop an explosion?', 'Why must I never paint the flamepath?', 'When should I choose Ex d over Ex de?'],
    ar: ['كيف يوقف مسار اللهب الانفجار؟', 'لماذا لا يجوز طلاء مسار اللهب؟', 'متى أختار Ex d بدلاً من Ex de؟'] },
  db: { en: ['Why put Ex d breakers inside an Ex e board?', 'How is the heat dissipation checked?', 'How many spare ways should a DB have?'],
    ar: ['لماذا توضع قواطع Ex d داخل لوحة Ex e؟', 'كيف يُتحقق من الحرارة المبددة؟', 'ما تيار التسرب الأرضي المناسب للتسخين الكهربائي؟'] },
  sg: { en: ['What does form 4 segregation mean?', 'Why is the internal arc test important?', 'Can this switchgear go in a Zone 2 area?'],
    ar: ['ماذا يعني الفصل من الشكل 4؟', 'لماذا اختبار القوس الداخلي مهم؟', 'هل يمكن تركيب هذه اللوحة في المنطقة 2؟'] },
  ct: { en: ['What support spacing does this tray need?', 'Why choose GRP tray offshore?', 'How is the tray bonded to earth?'],
    ar: ['ما المسافة بين الدعامات التي يحتاجها هذا المجرى؟', 'لماذا نختار مجاري GRP في المنشآت البحرية؟', 'كيف يُوصل المجرى بالأرض؟'] },
}

type Entry = { id: number; q: string; segs: Seg[]; tiers: Tier[]; sources: { url: string; title: string }[]; status: 'thinking' | 'web' | 'writing' | 'done' | 'error'; err?: string; next?: string[]; mem?: string; files?: string[]; agent?: string; props?: number; fb?: boolean; figs?: string[]; anim?: string; map?: UMap; short?: string; sections?: ASection[]; links?: { id: string; t: string; href: string }[]; pns?: PnCheck[] }
type Pres = { id: number; kind: 'lecture' | 'answer'; segs: Seg[] }

export type TurnsFn = (q: string, step: 'local' | 'web', allowWebNext: boolean, history: Turn[], extra?: string) => { role: 'user' | 'assistant'; content: string }[]
// The same teacher serves the 3D lab and every illustrated lesson: the caller says how to build
// the lecture and the prompt, how to read a view, and how to show it.
export type TeacherProps = {
  ctxKey: string                 // memory key: product key or lesson id
  place?: string                 // the page the questions belong to (default: resetKey)
  placeName?: string             // the page's name, to recognise older questions
  resetKey: string               // a change ends the running lecture (unless the teacher caused it)
  lecture: () => Seg[]
  turns: TurnsFn
  clean?: (v: unknown) => AnyView | undefined
  onView: (v: AnyView) => void
  willReset?: (v: AnyView) => boolean
  onSubtitle: (s: string) => void
  onSeg?: (i: number, kind: 'lecture' | 'answer') => void
  suggest?: string[]             // no longer shown: the Ask box only answers what is asked
  tools?: boolean
  handoffProduct?: string        // the lab takes RFQ and quote handoffs for this product
  barHost?: HTMLElement | null   // the transport bar sits next to the illustration
  lectureLabel?: string
  askPh?: string
}

let nextId = 1

export default function Teacher({ ctxKey, resetKey, place, placeName, lecture, turns, clean, onView, willReset, onSubtitle, onSeg, tools = true, handoffProduct, barHost, lectureLabel, askPh }: TeacherProps) {
  const { lang } = useLang()
  const t = TX[lang]
  const [sample, setSample] = useState<SampleFn | null>(null)
  const [aiState, setAiState] = useState<'loading' | 'on' | 'none' | 'off'>('loading')
  const [webOK, setWebOK] = useState(false)
  const [toolsOK, setToolsOK] = useState(false)
  const [useWeb, setUseWeb] = useState(true)
  const [tts, setTts] = useState<Tts | null>(null)
  const [dict, setDict] = useState<Dictation | null>(null)
  const [voice, setVoice] = useState(true)
  const [listening, setListening] = useState(false)
  const [partial, setPartial] = useState('')

  const [pres, setPres] = useState<Pres | null>(null)
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [chat, setChat] = useState<Entry[]>([])
  const [q, setQ] = useState('')
  const busy = useRef<AbortController | null>(null)
  const fellBack = useRef(false)
  const history = useRef<Turn[]>([])
  const [files, setFiles] = useState<File[]>([])
  const fileIn = useRef<HTMLInputElement>(null)
  const camIn = useRef<HTMLInputElement>(null)
  const agent = secOf(ctxKey)
  const agentName = 'Claude'
  const engName = ENGINEER[agent][lang === 'ar' ? 1 : 0]
  const [xpMsg, setXpMsg] = useState('')
  const sentN = useRef(0)
  const onViewRef = useRef(onView); onViewRef.current = onView

  // Capabilities from the Claude artifact runtime (absent when the page runs elsewhere)
  useEffect(() => {
    let live = true
    ;(async () => {
      const s = await getCapability<SampleFn>('sample')
      if (!live) return
      setSample(() => s); setAiState(s ? 'on' : 'none')
      if (s) { const l = await s.limits().catch(() => null); if (live) { setWebOK(!!l?.webSearch); setToolsOK(!!l?.tools) } }
    })()
    getCapability<Tts>('tts').then(x => { if (live) setTts(x) })
    getCapability<Dictation>('dictation').then(d => {
      if (!live || !d) return
      setDict(d)
      d.onPartial(({ text }) => setPartial(text))
      d.onFinal(({ text }) => { setPartial(''); setQ(v => (v ? v + ' ' : '') + text) })
      d.onState(({ state }) => setListening(state === 'listening'))
    })
    return () => { live = false }
  }, [])

  // A new product or configuration ends the current presentation
  const selfMove = useRef(false)
  useEffect(() => {
    if (selfMove.current) { selfMove.current = false; return } // the teacher switched it
    setPlaying(false); tts?.stop(); setPres(p => (p?.kind === 'lecture' ? null : p)); onSubtitle('')
  }, [resetKey]) // eslint-disable-line react-hooks/exhaustive-deps

  // An RFQ item sent from the RFQ review: show its model, then ask about it
  const handoff = useRef<Handoff | null>(null)
  const [hTick, setHTick] = useState(0)
  useEffect(() => {
    if (handoffProduct == null) return
    const grab = () => { const h = takeHandoff(); if (h) { handoff.current = h; showView(h.view); setHTick(x => x + 1) } }
    grab()
    addEventListener(HANDOFF_EVENT, grab)
    return () => removeEventListener(HANDOFF_EVENT, grab)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const h = handoff.current
    if (!h || aiState === 'loading') return
    if (h.view.product && h.view.product !== handoffProduct) return
    handoff.current = null
    if (aiState === 'on') ask(h.question, h.context)
  }, [aiState, handoffProduct, resetKey, hTick]) // eslint-disable-line react-hooks/exhaustive-deps

  // Move the model when the presentation moves to another paragraph
  const seg = pres?.segs[idx]
  const viewKey = pres ? `${pres.id}:${idx}:${seg?.view ? 1 : 0}` : ''
  const showView = (v: AnyView) => {
    if (willReset?.(v)) selfMove.current = true
    onViewRef.current(v)
  }
  useEffect(() => { if (seg?.view) showView(seg.view) }, [viewKey]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { onSubtitle(seg ? firstSentence(plain(seg.text)) : '') }, [seg?.text]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (pres && seg) onSeg?.(idx, pres.kind) }, [viewKey]) // eslint-disable-line react-hooks/exhaustive-deps

  // Play: speak each paragraph (or wait a reading time), then go on
  useEffect(() => {
    if (!playing || !pres || !seg) return
    let gone = false, timer = 0
    const next = () => { if (gone) return; if (idx + 1 < pres.segs.length) setIdx(idx + 1); else setPlaying(false) }
    const words = plain(seg.text)
    if (voice && tts) tts.speak(words.slice(0, 2000), { language: lang }).then(next, (e: { code?: string }) => { if (!gone && e?.code !== 'cancelled') setPlaying(false) })
    else timer = window.setTimeout(next, Math.max(4500, words.length * 55))
    return () => { gone = true; clearTimeout(timer) }
  }, [playing, pres?.id, idx, pres?.segs.length]) // eslint-disable-line react-hooks/exhaustive-deps

  const pause = () => { setPlaying(false); tts?.stop() }
  const go = (i: number) => { tts?.stop(); setIdx(i) }

  const startLecture = () => {
    stopAsk()
    const segs = lecture()
    setPres({ id: nextId++, kind: 'lecture', segs }); setIdx(0); setPlaying(true)
  }

  const stopAsk = () => { busy.current?.abort(); busy.current = null }

  const patch = (id: number, f: Partial<Entry>) => setChat(c => c.map(e => (e.id === id ? { ...e, ...f } : e)))

  // In Claude every question goes to Claude itself: the whole academy (catalogues, approved experience, added
  // files), the page it was asked on, attached files and pictures, Claude's own knowledge and the web. The plain
  // teacher only answers when that call fails, and the answer then says so.
  async function ask(question: string, extra?: string) {
    question = question.trim()
    if (busy.current) return
    if (sample && aiState === 'on' && (files.length || question)) { askAgent(question, extra); return }
    if (!question) return
    if (!sample) { offline(question); return }
    askTeacher(question, extra)
  }
  async function askTeacher(question: string, extra?: string) {
    if (!sample) return
    const smp = sample
    pause()
    const id = nextId++
    const fb = fellBack.current; fellBack.current = false
    setChat(c => [{ id, q: question, segs: [], tiers: [], sources: [], status: 'thinking', fb }, ...c])
    setPres({ id, kind: 'answer', segs: [] }); setIdx(0); setQ('')
    const web = webOK && useWeb

    const run = async (step: 'local' | 'web') => {
      const ctl = new AbortController(); busy.current = ctl
      const input = turns(question, step, web, history.current, extra)
      let needWeb = false
      const onText = ({ text }: { text: string }) => {
        if (step === 'local' && web && text.trimStart().startsWith('@@NEED')) { needWeb = true; ctl.abort(); return }
        const r = parseAnswer(text, false, clean)
        patch(id, { status: 'writing', segs: r.segs, tiers: r.tiers })
        if (r.segs.length) { setPres({ id, kind: 'answer', segs: r.segs }); setIdx(r.segs.length - 1) }
      }
      try {
        const res = await smp(input, { onText, signal: ctl.signal, cache: false, modelTier: 'complex', ...(step === 'web' ? { webSearch: true } : toolsOK && tools ? { tools: QUOTE_TOOLS } : {}) })
        const r = parseAnswer(res.text, true, clean)
        if (r.needWeb && step === 'local' && web) return 'web' as const
        const sources = (res.sources ?? []).filter(s => typeof s?.url === 'string' && /^https:\/\//.test(s.url)).map(s => ({ url: s.url, title: String(s.title || s.url) }))
        const tiers = r.tiers.length ? r.tiers : (['training'] as Tier[])
        if (sources.length && !tiers.includes('web')) tiers.push('web')
        patch(id, { status: 'done', segs: r.segs, tiers, sources, next: r.next })
        if (r.segs.length) learnQA({ q: question, a: r.segs.map(s => plain(s.text)).join('\n\n'), product: ctxKey, place: place ?? resetKey, lang, tiers, sources }).then(mem => { if (mem) patch(id, { mem }) }).catch(() => {})
        history.current = [...history.current, { q: question, a: r.segs.map(s => plain(s.text)).join('\n') }].slice(-6)
        setPres({ id, kind: 'answer', segs: r.segs }); setIdx(0); setPlaying(true)
        return 'done' as const
      } catch (e) {
        const err = e as { code?: string; text?: string }
        if (needWeb && err.code === 'cancelled') return 'web' as const
        if (err.code === 'cancelled') { patch(id, { status: 'done' }); return 'done' as const }
        if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(err.code ?? '')) setAiState('off')
        patch(id, { status: 'error', err: t.errs[err.code ?? ''] ?? t.errs.other })
        return 'done' as const
      } finally { if (busy.current === ctl) busy.current = null }
    }

    if ((await run('local')) === 'web') { patch(id, { status: 'web', segs: [] }); await run('web') }
  }

  // With files or pictures: the section agent reads them with the question and the page it was asked on
  async function askAgent(question: string, extra?: string) {
    if (!sample) return
    pause()
    const fs = files, id = nextId++
    const label = question || (lang === 'ar' ? '(مرفقات)' : '(attachments)')
    setChat(c => [{ id, q: label, segs: [], tiers: [], sources: [], status: 'thinking', files: fs.map(f => f.name) }, ...c])
    setPres({ id, kind: 'answer', segs: [] }); setIdx(0); setQ(''); setFiles([])
    const ctl = new AbortController(); busy.current = ctl
    try {
      const read = await Promise.all(fs.map(f => readRfqFile(f, 4).catch(() => null)))
      const page = turns(question || 'What is in the attached files?', 'local', false, [], extra).map(m => m.content).join('\n').slice(0, 9000)
      const docs = [{ name: 'The academy page the question was asked on', text: page }, ...read.filter((r): r is NonNullable<typeof r> => !!r && r.kind !== 'image').map(r => ({ name: r.name, text: r.text }))]
      const imgs = [...fs.filter(f => f.type.startsWith('image/')), ...read.flatMap(r => (r && r.kind !== 'image' ? r.images : []))].slice(0, 6)
      const before = history.current.flatMap(h => [{ r: 'u' as const, t: h.q }, { r: 'c' as const, t: h.a }])
      const reply = await askClaude(sample, { lang, focus: currentFocus(lang), turns: before, q: question, files: docs, images: imgs, signal: ctl.signal, web: webOK && useWeb })
      const segs: Seg[] = reply.answer.split(/\n{2,}/).map(x => x.trim()).filter(Boolean).map(text => ({ text }))
      if (!segs.length) segs.push({ text: t.errs.other })
      const tiers: Tier[] = ['resources']
      patch(id, { status: 'done', segs, tiers, agent: 'Claude', sources: reply.web, next: reply.next, figs: reply.figs, anim: reply.anim, map: reply.map, short: reply.short, sections: reply.sections, links: reply.links, pns: reply.pns.filter(p => p.st !== 'unknown') })
      learnQA({ q: label + (fs.length ? ` [${fs.map(f => f.name).join(', ')}]` : ''), a: segs.map(s => plain(s.text)).join('\n\n'), product: ctxKey, place: place ?? resetKey, lang, tiers, sources: [] }).then(mem => { if (mem) patch(id, { mem }) }).catch(() => {})
      history.current = [...history.current, { q: label, a: reply.answer }].slice(-6)
      setPres({ id, kind: 'answer', segs }); setIdx(0); setPlaying(true)
    } catch (e) {
      const err = e as { code?: string; name?: string }
      if (err.code === 'cancelled' || err.name === 'AbortError') { patch(id, { status: 'done' }); return }
      if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(err.code ?? '')) { setAiState('off'); patch(id, { status: 'error', err: t.errs[err.code ?? ''] ?? t.errs.other }); return }
      // the agent could not answer: without attachments the plain teacher answers instead, and says so
      if (!fs.length && question) { setChat(c => c.filter(e => e.id !== id)); if (busy.current === ctl) busy.current = null; fellBack.current = true; askTeacher(question, extra); return }
      patch(id, { status: 'error', err: t.errs[err.code ?? ''] ?? t.errs.other })
    } finally { if (busy.current === ctl) busy.current = null }
  }
  const addFiles = (l: FileList | null) => { const add = Array.from(l ?? []); if (add.length) setFiles(f => [...f, ...add].slice(0, 6)) }

  // Without Claude: answer from the academy's own resources, quoting the best-matching sentences and naming each source
  function offline(question: string) {
    pause()
    const id = nextId++
    const qt = new Set(question.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2))
    const cs = retrieve(question, { product: ctxKey, variant: -1, lang, budget: 8000 }).filter(c => c.lang === lang).slice(0, 4)
    const STOP = new Set(['the', 'and', 'what', 'how', 'many', 'they', 'need', 'does', 'for', 'with', 'are', 'this', 'that', 'which', 'apply', 'why', 'where', 'who', 'its', 'من', 'في', 'ما', 'كم', 'على', 'إلى', 'هل'])
    const sc = (x: string) => new Set(x.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => qt.has(w) && !STOP.has(w))).size
    // which of the 20 points the question is about
    const HINT: [RegExp, number][] = [[/standard|code|api|iec|معيار|معايير/i, 17], [/lcs|control|station|push|تحكم|محطة/i, 12], [/zone|hazard|ex |gas group|t-class|منطقة|خطر/i, 14], [/power|motor|kw|load|قدرة|محرك/i, 11],
      [/mainten|replace|صيانة|استبدال/i, 19], [/opportunit|sell|product|quote|فرص|منتج/i, 18], [/material|corros|316|grp|salt|تآكل|مادة/i, 15], [/install|gland|cable|tray|تركيب|كابل/i, 16], [/instrument|signal|jb|أجهزة|إشارة/i, 13],
      [/layout|where|تخطيط|أين/i, 6], [/flow|process|مسار|عملية/i, 4], [/input|output|مدخل|مخرج/i, 3], [/brownfield|greenfield|retrofit|upgrade|قائمة|جديدة/i, 20], [/indoor|outdoor|shelter|داخل|خارج/i, 7]]
    const hinted = new Set(HINT.filter(([r]) => r.test(question)).map(([, k]) => k))
    // a named skid or facility: answer from its 20-point analysis first
    const fs = findFacilities(question), sk = findSkid(question, fs)
    const fromSkid: Seg[] = sk ? analyse(sk.f, sk.s).map(p => ({ p, n: (hinted.has(p.k) ? 10 : 0) + sc(lang === 'ar' ? p.h[1] : p.h[0]) * 3 + sc(lang === 'ar' ? p.v[1] : p.v[0]) }))
      .sort((a, b) => b.n - a.n || a.p.k - b.p.k).slice(0, Math.max(2, Math.min(4, hinted.size))).filter(x => x.n > 0).map(({ p }) => ({ text: `**${lang === 'ar' ? sk.s.n[1] : sk.s.n[0]} — ${lang === 'ar' ? p.h[1] : p.h[0]}**: ${lang === 'ar' ? p.v[1] : p.v[0]}` })) : []
    const segs: Seg[] = [...fromSkid, ...cs.slice(0, fromSkid.length ? 1 : 4).map(c => {
      const sents = c.text.split(/(?<=[.!?؟])\s+/).filter(x => x.length > 30)
      const best = sents.map((x, i) => ({ x, i, sc: x.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => qt.has(w)).length })).sort((a, b) => b.sc - a.sc || a.i - b.i).slice(0, 3).sort((a, b) => a.i - b.i)
      return { text: `**${c.title.replace(/\s*\[id [^\]]+\]/, '')}**: ${best.map(b => b.x).join(' ')}` }
    }).filter(x => x.text.length > 40)]
    const empty = lang === 'ar' ? 'لم أجد هذا في موارد الأكاديمية بعد. جرّب كلمات أخرى أو افتح الصفحة في Claude.' : 'I could not find this in the academy\'s resources yet. Try other words, or open the page in Claude.'
    const out = segs.length ? segs : [{ text: empty }]
    setChat(c => [{ id, q: question, segs: out, tiers: segs.length ? ['resources'] : [], sources: [], status: 'done' }, ...c])
    setPres({ id, kind: 'answer', segs: out }); setIdx(0); setQ(''); if (segs.length) setPlaying(true)
  }

  const micClick = () => {
    if (!dict) return
    if (listening) { dict.stop().catch(() => {}); return }
    tts?.stop(); setPlaying(false)
    dict.start().catch(() => setListening(false))
  }

  useMemory()
  const done = chat.filter(e => e.status === 'done' && e.segs.length && e.q).slice().reverse()
  const [saving, setSaving] = useState(false)
  const xf = currentFocus(lang)
  async function addXp() {
    const f = currentFocus(lang)
    if (saving || !f) return
    if (!done.slice(sentN.current).length) { setXpMsg(lang === 'ar' ? 'أُضيفت بالفعل. اسأل المزيد ثم أضف مجددًا.' : 'Already added. Ask more, then add again.'); return }
    setSaving(true); setXpMsg(lang === 'ar' ? 'جارٍ الإرسال…' : 'Sending…')
    try {
      const turns = done.flatMap(e => [{ r: 'u' as const, t: scrub(e.q) }, { r: 'c' as const, t: scrub(e.segs.map(x => plain(x.text)).join('\n\n')) + visualsNote(e) }])
      sentN.current = done.length
      await submitExperience(sample, webOK, { agent: f.sec, target: f.key, title: f.title, href: f.href, lang, turns, page: f.text?.slice(0, 12000) })
      setXpMsg(t.xpDone(ENGINEER[f.sec][lang === 'ar' ? 1 : 0]))
    } catch (e) { sentN.current = 0; setXpMsg((lang === 'ar' ? 'تعذر الإرسال: ' : 'Could not send: ') + String((e as Error)?.message ?? e).slice(0, 160)) } finally { setSaving(false) }
  }
  const asked = askedBefore(ctxKey, 4, place ?? resetKey, placeName).filter(x => !chat.some(e => e.q === x))
  const cur = chat.find(e => e.id === pres?.id)
  const thinking = chat.some(e => e.status === 'thinking' || e.status === 'web' || e.status === 'writing')

  return (
    <section className="teach" aria-label={t.title}>
      {(() => { const bar = <div className="teach-bar">
        <b>{t.title}</b>
        <button className="on" onClick={startLecture}>▶ {lectureLabel ?? t.lecture}</button>
        {pres && pres.segs.length > 0 && <>
          <button onClick={() => go(Math.max(0, idx - 1))} disabled={idx === 0} aria-label={t.prev}>‹</button>
          {playing ? <button onClick={pause}>❚❚ {t.pause}</button> : <button onClick={() => setPlaying(true)}>▶ {t.resume}</button>}
          <button onClick={() => go(Math.min(pres.segs.length - 1, idx + 1))} disabled={idx >= pres.segs.length - 1} aria-label={t.next}>›</button>
          <span className="step-n">{t.stepOf(idx + 1, pres.segs.length)}</span>
        </>}
        {tts && <label className="chk"><input type="checkbox" checked={voice} onChange={e => { setVoice(e.target.checked); if (!e.target.checked) tts.stop() }} /> {t.voice}</label>}
      </div>
        return barHost ? createPortal(bar, barHost) : bar })()}

      {pres && (() => { const board = (
        <ol className="board">
          {pres.kind === 'answer' && cur && <li className="qline">{cur.q}{cur.files?.length ? <span className="note"> 📎 {cur.files.join(', ')}</span> : null}</li>}
          {cur?.status === 'thinking' && <li className="wait">{cur.files?.length ? t.reading : t.thinking}</li>}
          {cur?.status === 'web' && <li className="wait">{t.searching}</li>}
          {pres.kind === 'answer' && cur?.status === 'done' && !!cur.sections?.length ? <li className="ans-lesson"><AnsLesson short={cur.short} sections={cur.sections} lang={lang} title={cur.q} uid={cur.id} /></li> : pres.segs.map((s, i) => (
            <li key={i}><button className={'seg' + (i === idx ? ' cur' : '')} onClick={() => { go(i); if (i === idx && s.view) showView(s.view) }} aria-current={i === idx}>
              <Marked text={s.text} tip={t.marks} /></button></li>))}
          {pres.kind === 'answer' && cur?.status === 'done' && cur.agent !== 'Claude' && cur.tiers.length > 0 && <li className="tiers">{t.from} {cur.tiers.map(x => <span key={x} className={'tier t-' + x}>{t.tiers[x]}</span>)}</li>}
          {pres.kind === 'answer' && cur?.status === 'done' && cur.agent && <li className="tiers">✦ {t.by(cur.agent)}{cur.props ? ` · ${t.props(cur.props)}` : ''}</li>}
          {pres.kind === 'answer' && cur?.status === 'done' && cur.fb && <li className="tiers">⚠ {t.fbAg(agentName)}</li>}
          {pres.kind === 'answer' && cur?.err && <li className="err">{cur.err}</li>}
          {pres.kind === 'answer' && cur?.mem && <li><Feedback id={cur.mem} t={t.fb} /></li>}
          {pres.segs.length > 0 && (pres.kind === 'lecture' || cur?.status === 'done') && <li className="bsx"><AddBS label={lang === 'ar' ? (pres.kind === 'lecture' ? '＋ المحاضرة إلى العصف الذهني' : '＋ الجواب إلى العصف الذهني') : (pres.kind === 'lecture' ? '＋ Lecture to Brainstorm' : '＋ Answer to Brainstorm')}
            item={() => ({ kind: pres.kind === 'lecture' ? 'lecture' : 'ai', title: pres.kind === 'lecture' ? (lectureLabel ?? t.lecture) + ' · ' + (document.querySelector('main h1')?.textContent ?? '') : cur?.q ?? '', text: pres.segs.map(x => x.text.replace(/\s?\[[RWG]\]/g, '').replace(/\*\*/g, '')).join('\n\n'), status: pres.kind === 'lecture' || (cur && !cur.agent && cur.tiers.every(x => x === 'resources')) ? 'verified' : 'ai', ...(cur?.sources.length && pres.kind === 'answer' ? { srcLabel: cur.sources.map(x => x.title).slice(0, 3).join(' · ') } : {}) })} /></li>}
          {pres.kind === 'answer' && cur?.status === 'done' && !cur.sections?.length && (!!cur.figs?.length || cur.anim || cur.map) && <li className="ans-figs"><AnsVisuals figs={cur.figs} anim={cur.anim} map={cur.map} lang={lang} title={cur.q} /></li>}
          {pres.kind === 'answer' && cur?.status === 'done' && !!cur.pns?.length && <li className="tiers">{lang === 'ar' ? 'أرقام القطع، مطابقة مع بيانات الكتالوج' : 'Part numbers, checked against the catalogue data'}: {cur.pns.map(p => <a key={p.pn} className="chip" href={p.href ?? '#'}><code dir="ltr">{p.pn}</code></a>)}</li>}
          {pres.kind === 'answer' && cur?.status === 'done' && !!cur.links?.length && <li className="tiers">{lang === 'ar' ? 'تعمّق في دراسته' : 'Study it further'}: {cur.links.map(l => <a key={l.id} className="chip" href={l.href}>{l.t}</a>)}</li>}
          {pres.kind === 'answer' && cur && cur.sources.length > 0 && <li className="srcs">{t.sources}: {cur.sources.map((s, i) => <a key={i} href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>)}</li>}
        </ol>
        ) // the lecture's script plays beside its bar (in the Overview); only answers show in the Ask layer
        return pres.kind === 'lecture' && barHost ? createPortal(<div className="lec-board">{board}</div>, barHost) : board })()}

      <div className="askbox">
        <label htmlFor="askq">{t.ask}</label>
        {aiState === 'none' && <p className="note">{t.noAI} {t.agentOff}</p>}
        {aiState === 'on' && <p className="note ask-agent">✦ {t.agentOn()}</p>}
        {aiState === 'off' && <p className="note">{t.off}</p>}
        <form onSubmit={e => { e.preventDefault(); ask(q) }}>
          <textarea id="askq" rows={2} value={partial ? (q ? q + ' ' : '') + partial : q} placeholder={askPh ?? t.askPh} disabled={aiState === 'loading'}
            onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(q) } }} />
          <div className="row">
            <button type="button" className="ask-att" disabled={aiState !== 'on' || thinking} onClick={() => fileIn.current?.click()} aria-label={t.attach} title={aiState === 'on' ? t.attach : t.agentOff}>📎 {t.attachN}</button>
            <button type="button" className="ask-att" disabled={aiState !== 'on' || thinking} onClick={() => camIn.current?.click()} aria-label={t.camera} title={aiState === 'on' ? t.camera : t.agentOff}>📷 {t.camera}</button>
            {dict && aiState === 'on' && <button type="button" className={listening ? 'on' : ''} onClick={micClick} aria-label={listening ? t.micOn : t.mic} title={listening ? t.micOn : t.mic}>🎤</button>}
            {thinking ? <button type="button" onClick={stopAsk}>{t.stop}</button> : <button type="submit" className="on" disabled={aiState === 'loading' || (!q.trim() && !files.length)}>{t.send}</button>}
          </div>
          <input ref={fileIn} type="file" multiple hidden accept=".pdf,.docx,.xlsx,.xls,.csv,.txt,image/*" onChange={e => { addFiles(e.target.files); e.target.value = '' }} />
          <input ref={camIn} type="file" hidden accept="image/*" capture="environment" onChange={e => { addFiles(e.target.files); e.target.value = '' }} />
          {!!files.length && <div className="chips ask-files">{files.map((f, i) => <span className="chip" key={i}>{f.type.startsWith('image/') ? '🖼' : '📄'} {f.name} <button type="button" className="agd-x" aria-label={t.rm} onClick={() => setFiles(files.filter((_, j) => j !== i))}>×</button></span>)}</div>}
        </form>
        {webOK && <label className="chk"><input type="checkbox" checked={useWeb} onChange={e => setUseWeb(e.target.checked)} /> {t.web}</label>}
        {aiState === 'on' && asked.length > 0 && <div className="sugg"><span>{t.askedHere}</span>{asked.map(s => <button key={s} type="button" disabled={thinking} onClick={() => ask(s)}>{s}</button>)}</div>}
        <p className="note">{t.legend}</p>
        {aiState === 'on' && done.length > 0 && <div className="cc-xp tch-xp">
          <button type="button" className="primary cc-add" disabled={saving} onClick={addXp}>{saving ? '…' : t.xp}</button>
          <button type="button" className="ghost" onClick={() => openChat(currentFocus(lang))}>{t.chat}</button>
          <p className="note">{xpMsg || t.xpWhat(done.length, engName)}</p>
          {xf && <XpStatus target={xf.key} />}
        </div>}
      </div>

      {chat.length > 1 && <details className="hist"><summary>{t.history} ({chat.length - 1})</summary>
        <ul>{chat.filter(e => e.id !== pres?.id).map(e => <li key={e.id}><button onClick={() => { pause(); setPres({ id: e.id, kind: 'answer', segs: e.segs }); setIdx(0) }}>{e.q}</button></li>)}</ul>
      </details>}
    </section>
  )
}

function firstSentence(s: string) {
  const m = /^(.{40,220}?[.!?؟])\s/.exec(s + ' ')
  return m ? m[1] : s.length > 220 ? s.slice(0, 217) + '…' : s
}

type FbText = { learned: string; good: string; bad: string; fix: string; fixPh: string; save: string; cancel: string; thanks: string; fixed: string }
// Under each answer: rate it or correct it. The academy uses this from the next question on.
function Feedback({ id, t }: { id: string; t: FbText }) {
  const mem = useMemory()
  const r = mem.qa.find(x => x.id === id)
  const [open, setOpen] = useState(false)
  const [txt, setTxt] = useState('')
  const [msg, setMsg] = useState('')
  if (!r) return null
  const v = myVote(id)
  return <div className="fb">
    <span className="fb-l">✓ {t.learned}</span>
    <button type="button" className={v === 1 ? 'on' : ''} aria-pressed={v === 1} onClick={() => { vote(id, 1); setMsg(t.thanks) }}>👍 {t.good}{r.up ? ` ${r.up}` : ''}</button>
    <button type="button" className={v === -1 ? 'on' : ''} aria-pressed={v === -1} onClick={() => { vote(id, -1); setOpen(true); setTxt(r.fix ?? '') }}>👎 {t.bad}</button>
    <button type="button" onClick={() => { setOpen(o => !o); setTxt(r.fix ?? '') }}>✎ {t.fix}</button>
    {msg && !open && <span className="fb-m" role="status">{msg}</span>}
    {open && <form className="fb-fix" onSubmit={e => { e.preventDefault(); correct(id, txt); setOpen(false); setMsg(t.fixed) }}>
      <textarea rows={3} value={txt} placeholder={t.fixPh} aria-label={t.fix} onChange={e => setTxt(e.target.value)} />
      <div className="row"><button type="submit" className="on" disabled={!txt.trim()}>{t.save}</button><button type="button" onClick={() => setOpen(false)}>{t.cancel}</button></div>
    </form>}
  </div>
}
