import { goLab } from '../lib/nav'
// Academy memory: what the academy has learned and how to teach it more.
// New documents, every answered question, corrections, quote edits and RFQs all
// feed the teacher's and the RFQ review's first-tier sources.
import { useEffect, useMemo, useState } from 'react'
import { useLang } from '../i18n'
import { tokens } from '../content/knowledge'
import { PRODUCTS } from '../content/products3d'
import { setHandoff } from '../lib/handoff'
import {
  addResource, forgetInquiry, forgetQA, forgetQuoteLesson, forgetResource, learning, setLearning, updateResource, resourceText,
  useMemory, MAX_RES_CHARS, type Resource,
} from '../lib/memory'
import { readRfqFile } from '../lib/rfqRead'
import { getCapability, type SampleFn } from '../lib/teacher'

const TX = {
  en: {
    mode: { loading: 'Connecting to the academy memory…', shared: 'Shared memory: everything learned here is kept for everyone who can open this academy.', local: 'Memory in this browser only (open the app in Claude to share what it learns with your team).' },
    stale: 'The memory cannot be reached right now: what you see may be out of date.',
    stats: ['Documents added', 'Questions learned', 'Expert corrections', 'Quote lessons', 'RFQs reviewed'],
    learn: 'Learn from my questions, ratings, corrections and quote edits',
    learnNote: 'Questions and answers are saved without your name. RFQs are saved only as item titles and the inputs you changed, never the files or the client.',
    add: 'Teach the academy a new resource', addNote: 'Add a catalog, datasheet, standard summary, method statement, lessons-learned note or your own notes. The teacher and the RFQ review use it first from now on, with the catalogs.',
    drop: 'Choose or drop files', dropHint: 'PDF, Word (.docx), Excel (.xlsx), text. Scanned pages are read by Claude when it is available.',
    or: 'or paste text', titleL: 'Title', textL: 'Text', productL: 'Mainly about', anyP: 'Several products / general',
    teach: 'Add to the academy', reading: 'Reading the files…', digesting: 'Claude is studying the document…', saving: 'Saving…',
    added: (n: number) => `Added: ${n.toLocaleString()} characters are now searchable by the teacher and the RFQ review.`,
    tooBig: `Only the first ${MAX_RES_CHARS.toLocaleString()} characters are kept.`, noText: 'No text was found in this file. For a scanned PDF, open the app in Claude so it can read the pages.',
    failed: 'This file could not be read.',
    lib: 'Resources the academy learned', none: 'Nothing yet.', chars: (n: number) => `${n.toLocaleString()} characters`, facts: 'Key facts', study: 'Let Claude study it', teachMe: 'Teach me this on the 3D model', remove: 'Remove', sure: 'Remove for everyone?',
    gaps: 'Knowledge gaps', gapsNote: 'Questions the course resources could not answer: the teacher used the web or general knowledge. Add a resource that covers them and the next answer will come from it.',
    fromWeb: 'web', fromG: 'general knowledge',
    fixes: 'Expert corrections (used first)', faq: 'Most asked', helpful: (n: number) => `${n} helpful`, asks: (n: number) => `asked ${n}×`,
    ql: 'Quote lessons', qlNote: 'Inputs the estimators changed in RFQ quotes. The next RFQ with a similar item starts from these choices.',
    changed: (f: string, a: string, b: string) => `${f}: ${a} → ${b}`, times: (n: number) => `${n}×`,
    inq: 'RFQs reviewed', items: (n: number) => `${n} items`,
    topics: 'What people ask about most',
    eng: { tray: 'Cable tray', st: 'Control station', exd: 'Ex d station', db: 'Ex DB', sg: 'Switchgear', none: 'Other' } as Record<string, string>,
  },
  ar: {
    mode: { loading: 'جارٍ الاتصال بذاكرة الأكاديمية…', shared: 'ذاكرة مشتركة: كل ما تتعلمه الأكاديمية هنا يُحفظ لكل من يستطيع فتحها.', local: 'الذاكرة في هذا المتصفح فقط (افتح التطبيق في Claude لمشاركة ما يتعلمه مع فريقك).' },
    stale: 'لا يمكن الوصول إلى الذاكرة الآن: قد يكون ما تراه قديماً.',
    stats: ['مستندات مضافة', 'أسئلة متعلَّمة', 'تصحيحات الخبراء', 'دروس التسعير', 'طلبات عروض روجعت'],
    learn: 'تعلّم من أسئلتي وتقييماتي وتصحيحاتي وتعديلاتي على عروض الأسعار',
    learnNote: 'تُحفظ الأسئلة والإجابات بدون اسمك. تُحفظ طلبات العروض كعناوين البنود والمدخلات التي غيّرتها فقط، وليس الملفات أو العميل.',
    add: 'علّم الأكاديمية مصدراً جديداً', addNote: 'أضف كتالوجاً أو صحيفة بيانات أو ملخص مواصفة أو طريقة عمل أو دروساً مستفادة أو ملاحظاتك. يستخدمه المعلّم ومراجعة طلبات العروض أولاً من الآن، مع الكتالوجات.',
    drop: 'اختر الملفات أو أسقطها هنا', dropHint: 'PDF وWord (.docx) وExcel (.xlsx) ونص. يقرأ Claude الصفحات الممسوحة عند توفره.',
    or: 'أو الصق نصاً', titleL: 'العنوان', textL: 'النص', productL: 'يتعلق أساساً بـ', anyP: 'عدة منتجات / عام',
    teach: 'أضف إلى الأكاديمية', reading: 'قراءة الملفات…', digesting: 'Claude يدرس المستند…', saving: 'الحفظ…',
    added: (n: number) => `أُضيف: أصبحت ${n.toLocaleString('ar')} حرفاً قابلة للبحث من المعلّم ومراجعة طلبات العروض.`,
    tooBig: `يُحفظ أول ${MAX_RES_CHARS.toLocaleString('ar')} حرف فقط.`, noText: 'لم يُعثر على نص في هذا الملف. لملف PDF ممسوح، افتح التطبيق في Claude ليقرأ الصفحات.',
    failed: 'تعذّرت قراءة هذا الملف.',
    lib: 'المصادر التي تعلّمتها الأكاديمية', none: 'لا شيء بعد.', chars: (n: number) => `${n.toLocaleString('ar')} حرفاً`, facts: 'حقائق أساسية', study: 'دع Claude يدرسه', teachMe: 'اشرحه لي على النموذج ثلاثي الأبعاد', remove: 'إزالة', sure: 'إزالة للجميع؟',
    gaps: 'فجوات المعرفة', gapsNote: 'أسئلة لم تستطع مصادر الدورة الإجابة عنها: استخدم المعلّم الويب أو المعرفة العامة. أضف مصدراً يغطيها لتأتي الإجابة التالية منه.',
    fromWeb: 'الويب', fromG: 'المعرفة العامة',
    fixes: 'تصحيحات الخبراء (تُستخدم أولاً)', faq: 'الأكثر سؤالاً', helpful: (n: number) => `مفيد ${n}`, asks: (n: number) => `سُئل ${n} مرة`,
    ql: 'دروس التسعير', qlNote: 'مدخلات غيّرها المقدّرون في عروض الأسعار. يبدأ طلب العرض التالي الذي فيه بند مشابه من هذه الاختيارات.',
    changed: (f: string, a: string, b: string) => `${f}: ${a} ← ${b}`, times: (n: number) => `${n} مرة`,
    inq: 'طلبات العروض التي روجعت', items: (n: number) => `${n} بنود`,
    topics: 'أكثر ما يُسأل عنه',
    eng: { tray: 'حوامل الكابلات', st: 'محطة تحكم', exd: 'محطة Ex d', db: 'لوحة توزيع Ex', sg: 'لوحات الجهد المنخفض', none: 'أخرى' } as Record<string, string>,
  },
}

type Digest = { title?: string; product?: string; summary?: string; facts?: string[]; topics?: string[] }
const KEYS = PRODUCTS.map(p => p.key)
const FILLER = new Set('please value tell explain show give need want about should would could much many more most use used using like into than then also some any all one two get make way thing type kind ما ماذا كيف لماذا هل هذا هذه التي الذي على عن في من مع اشرح'.split(' '))

function digestPrompt(text: string, ar: boolean) {
  return `You add a document to the knowledge base of an academy that teaches hazardous-area (Ex) electrical products for oil and gas: control stations and LCS (key "st"), Ex d flameproof stations ("exd"), Ex de distribution boards ("db"), LV switchgear / MCC ("sg"), cable tray, ladder, trunking and supports ("ct"). Read the document and reply with only one JSON object:
{"title":"short descriptive title","product":"st|exd|db|sg|ct or empty if several or general","summary":"4 to 6 sentences: what the document is and what it is useful for","facts":["up to 25 self-contained key facts with their numbers and units: part numbers and what they are, ratings, limits, selection rules, standards and clauses, materials"],"topics":["up to 8 short topics"]}
Use only what the document says; never invent numbers. ${ar ? 'Write the title, summary, facts and topics in Arabic (Modern Standard); keep part numbers, units and standards in Latin script.' : 'Write in plain English.'}

DOCUMENT:
${text.slice(0, 90000)}`
}
const cleanDigest = (v: unknown): Digest => {
  const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>
  const s = (x: unknown, n: number) => (typeof x === 'string' ? x.trim().slice(0, n) : undefined)
  const a = (x: unknown, n: number, m: number) => (Array.isArray(x) ? x.filter(y => typeof y === 'string').map(y => (y as string).slice(0, m)).slice(0, n) : undefined)
  return { title: s(o.title, 160), product: KEYS.includes(String(o.product)) ? String(o.product) : undefined, summary: s(o.summary, 2000), facts: a(o.facts, 25, 300), topics: a(o.topics, 8, 40) }
}

export default function Library() {
  const { lang } = useLang()
  const t = TX[lang]
  const mem = useMemory()
  const [sample, setSample] = useState<SampleFn | null>(null)
  const [imgMax, setImgMax] = useState(0)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [product, setProduct] = useState('')
  const [phase, setPhase] = useState<'' | 'reading' | 'digesting' | 'saving'>('')
  const [msg, setMsg] = useState('')
  const [learnOn, setLearnOn] = useState(learning())
  const [sure, setSure] = useState('')

  useEffect(() => {
    let live = true
    getCapability<SampleFn>('sample').then(async s => {
      if (!live || !s) return
      setSample(() => s)
      const l = await s.limits().catch(() => null)
      if (live) setImgMax(Math.min(8, l?.images?.maxCount ?? 0))
    })
    return () => { live = false }
  }, [])

  const digest = async (txt: string): Promise<Digest> => {
    if (!sample) return {}
    try { return cleanDigest(await sample.json(digestPrompt(txt, lang === 'ar'), { cache: false })) } catch { return {} }
  }

  const save = async (name: string, kind: string, body: string) => {
    setPhase('digesting')
    const d = await digest(body)
    setPhase('saving')
    await addResource({ title: title.trim() || d.title || name, kind, lang, text: body, product: product || d.product, summary: d.summary, facts: d.facts, topics: d.topics })
    setMsg(t.added(Math.min(body.length, MAX_RES_CHARS)) + (body.length > MAX_RES_CHARS ? ' ' + t.tooBig : ''))
    setTitle(''); setText(''); setProduct('')
  }

  const addFiles = async (list: FileList | null) => {
    if (!list?.length) return
    setMsg('')
    for (const f of Array.from(list)) {
      setPhase('reading')
      try {
        const r = await readRfqFile(f, imgMax)
        let body = r.text.trim()
        // scanned pages: let Claude transcribe them
        if (body.length < 200 && r.images.length && sample) {
          setPhase('digesting')
          body = (await sample('Transcribe all the text on these pages, keeping tables as plain rows. Reply with the text only.', { images: r.images, cache: false }).catch(() => ({ text: '' }))).text.trim()
        }
        if (!body) { setMsg(`${f.name}: ${t.noText}`); continue }
        await save(f.name.replace(/\.[^.]+$/, ''), r.kind, body)
      } catch (e) { setMsg(`${f.name}: ${(e as Error)?.message === 'old-office' ? t.failed : t.failed}`) }
    }
    setPhase('')
  }

  const restudy = async (r: Resource) => {
    setPhase('digesting')
    const d = await digest(resourceText(r.id))
    if (d.summary || d.facts?.length) await updateResource(r.id, { summary: d.summary, facts: d.facts, topics: d.topics, product: r.product ?? d.product })
    setPhase('')
  }
  const teachMe = (r: Resource) => {
    const pk = r.product && KEYS.includes(r.product) ? r.product : 'st'
    const question = lang === 'ar' ? `اشرح لي أهم ما في المصدر المضاف "${r.title}" وأشر إلى الأجزاء المعنية على النموذج.` : `Teach me the key points of the added resource "${r.title}" and point at the parts it is about on the model.`
    setHandoff({ view: { product: pk, focus: [], explode: 0.3, cut: 0 }, question, context: [`ADDED RESOURCE "${r.title}"`, r.summary, ...(r.facts ?? []).map(f => "- " + f), resourceText(r.id).slice(0, 6000)].filter(Boolean).join("\n") })
    goLab(pk)
  }
  const confirmThen = (id: string, f: () => void) => { if (sure === id) { f(); setSure('') } else { setSure(id); setTimeout(() => setSure(s => (s === id ? '' : s)), 3000) } }

  const gaps = mem.qa.filter(r => !r.fix && r.tiers.length && !r.tiers.includes('resources'))
  const fixes = mem.qa.filter(r => r.fix)
  const faq = [...mem.qa].filter(r => r.asks > 1 || r.up > 0).sort((a, b) => b.asks + b.up * 2 - (a.asks + a.up * 2)).slice(0, 10)
  const topics = useMemo(() => {
    const f = new Map<string, number>()
    for (const r of mem.qa) for (const w of new Set(tokens(r.q))) if (w.length > 2 && !/^\d+$/.test(w) && !FILLER.has(w)) f.set(w, (f.get(w) ?? 0) + r.asks)
    return [...f].sort((a, b) => b[1] - a[1]).slice(0, 12)
  }, [mem.qa])
  const maxT = topics[0]?.[1] ?? 1
  const pname = (k?: string) => PRODUCTS.find(p => p.key === k)?.short ?? ''
  const date = (n: number) => new Date(n).toLocaleDateString(lang === 'ar' ? 'ar' : undefined, { day: 'numeric', month: 'short', year: 'numeric' })
  const busy = phase !== ''

  return (
    <div className="lib">
      <p className={'card mem-mode m-' + mem.mode} role="status">{t.mode[mem.mode]}{mem.stale ? ' ' + t.stale : ''}</p>

      <div className="memstats">
        {[mem.res.length, mem.qa.length, fixes.length, mem.ql.length, mem.inq.length].map((n, i) => <div key={i}><b>{n}</b><span>{t.stats[i]}</span></div>)}
      </div>
      <label className="chk card"><input type="checkbox" checked={learnOn} onChange={e => { setLearning(e.target.checked); setLearnOn(e.target.checked) }} /> <span><b>{t.learn}</b><br /><small>{t.learnNote}</small></span></label>

      <section className="card">
        <h3>{t.add}</h3>
        <p className="note">{t.addNote}</p>
        <label className="rfq-drop" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); addFiles(e.dataTransfer.files) }}>
          <b>{t.drop}</b><span>{t.dropHint}</span>
          <input type="file" multiple accept=".pdf,.docx,.xlsx,.xlsm,.txt,.csv,.md,.json" disabled={busy || mem.mode === 'loading'} onChange={e => { addFiles(e.target.files); e.target.value = '' }} />
        </label>
        <p className="strong">{t.or}</p>
        <div className="libform">
          <label>{t.titleL}<input value={title} onChange={e => setTitle(e.target.value)} /></label>
          <label>{t.productL}<select value={product} onChange={e => setProduct(e.target.value)}><option value="">{t.anyP}</option>{PRODUCTS.map(p => <option key={p.key} value={p.key}>{p.short}</option>)}</select></label>
          <label className="wide">{t.textL}<textarea rows={5} value={text} onChange={e => setText(e.target.value)} /></label>
        </div>
        <button className="primary" disabled={busy || !text.trim() || mem.mode === 'loading'} onClick={async () => { setMsg(''); await save(title.trim() || text.trim().slice(0, 60), 'text', text.trim()); setPhase('') }}>{t.teach}</button>
        {busy && <p className="wait" role="status">{t[phase]}</p>}
        {msg && !busy && <p role="status" className="note">{msg}</p>}
      </section>

      <section className="card">
        <h3>{t.lib}</h3>
        {!mem.res.length && <p className="note">{t.none}</p>}
        <ul className="memlist">{mem.res.map(r => <li key={r.id}>
          <div className="mh"><b>{r.title}</b><small>{date(r.at)} · {t.chars(r.chars)}{r.product ? ' · ' + pname(r.product) : ''}</small></div>
          {r.summary && <p>{r.summary}</p>}
          {r.topics?.length ? <p className="tags">{r.topics.map(x => <span key={x}>{x}</span>)}</p> : null}
          {r.facts?.length ? <details><summary>{t.facts} ({r.facts.length})</summary><ul>{r.facts.map((f, i) => <li key={i}>{f}</li>)}</ul></details> : null}
          <div className="row">
            {sample && <button onClick={() => teachMe(r)}>{t.teachMe} →</button>}
            {sample && !r.summary && <button disabled={busy} onClick={() => restudy(r)}>{t.study}</button>}
            <button onClick={() => confirmThen(r.id, () => forgetResource(r.id))}>{sure === r.id ? t.sure : t.remove}</button>
          </div>
        </li>)}</ul>
      </section>

      {topics.length > 0 && <section className="card">
        <h3>{t.topics}</h3>
        <ul className="topics">{topics.map(([w, n]) => <li key={w}><span>{w}</span><i style={{ width: `${(n / maxT) * 100}%` }} /><b>{n}</b></li>)}</ul>
      </section>}

      <section className="card">
        <h3>{t.gaps} ({gaps.length})</h3>
        <p className="note">{t.gapsNote}</p>
        <ul className="memlist">{gaps.slice(0, 30).map(r => <li key={r.id}>
          <div className="mh"><b>{r.q}</b><small>{pname(r.product)} · {r.tiers.map(x => (x === 'web' ? t.fromWeb : x === 'training' ? t.fromG : x)).join(', ')} · {date(r.at)}</small></div>
          {r.sources.length > 0 && <p className="srcs2">{r.sources.map((s, i) => <a key={i} href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>)}</p>}
        </li>)}</ul>
      </section>

      {fixes.length > 0 && <section className="card">
        <h3>{t.fixes}</h3>
        <ul className="memlist">{fixes.map(r => <li key={r.id}>
          <div className="mh"><b>{r.q}</b><small>{pname(r.product)}{r.fixAt ? ' · ' + date(r.fixAt) : ''}</small></div>
          <p className="fixtxt">{r.fix}</p>
          <div className="row"><button onClick={() => confirmThen(r.id, () => forgetQA(r.id))}>{sure === r.id ? t.sure : t.remove}</button></div>
        </li>)}</ul>
      </section>}

      {faq.length > 0 && <section className="card">
        <h3>{t.faq}</h3>
        <ul className="memlist">{faq.map(r => <li key={r.id}><div className="mh"><b>{r.q}</b><small>{pname(r.product)} · {t.asks(r.asks)}{r.up ? ' · ' + t.helpful(r.up) : ''}</small></div></li>)}</ul>
      </section>}

      <section className="card">
        <h3>{t.ql} ({mem.ql.length})</h3>
        <p className="note">{t.qlNote}</p>
        <ul className="memlist">{mem.ql.map(r => <li key={r.id}>
          <div className="mh"><b>{r.item}</b><small>{t.eng[r.engine] ?? r.engine} · {date(r.at)}{r.times > 1 ? ' · ' + t.times(r.times) : ''}</small></div>
          <p><code>{t.changed(r.field, r.from, r.to)}</code></p>
          <div className="row"><button onClick={() => confirmThen(r.id, () => forgetQuoteLesson(r.id))}>{sure === r.id ? t.sure : t.remove}</button></div>
        </li>)}</ul>
      </section>

      {mem.inq.length > 0 && <section className="card">
        <h3>{t.inq}</h3>
        <ul className="memlist">{mem.inq.map(r => <li key={r.id}>
          <div className="mh"><b>{date(r.at)} · {t.items(r.items.length)}</b><small>{[...new Set(r.items.map(i => t.eng[i.engine] ?? i.engine))].join(', ')}</small></div>
          <p className="tags">{r.items.slice(0, 12).map((i, k) => <span key={k}>{i.title}</span>)}</p>
          <div className="row"><button onClick={() => confirmThen(r.id, () => forgetInquiry(r.id))}>{sure === r.id ? t.sure : t.remove}</button></div>
        </li>)}</ul>
      </section>}
    </div>
  )
}
