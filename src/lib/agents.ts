// The academy's agents. Each section has one (Oil & Gas, Ex products, Cable tray); the RFQ has two: the
// estimator (lib/rfqReview mapping) and the application engineer (here), who checks the estimator's work
// against the quoting history and teaches it. They work while the app is open in Claude: in the Ask
// discussion (with files and images), and when they review what was asked and corrected since their last
// look. What they learn is a proposal until a person approves it (memory.ts: agent notes).
import { retrieve } from '../content/knowledge'
import type { SampleFn } from './teacher'
import { addNotes, casesFor, historyFor, lastRun, logRun, memory, type AgentId, type AgentNote, type HistLine, type NoteKind } from './memory'

export type SecId = Exclude<AgentId, 'ae' | 'mi'>
export const AGENT_NAME: Record<AgentId, [string, string]> = {
  og: ['Oil & Gas section manager', 'مدير قسم النفط والغاز'], ex: ['Ex products section manager', 'مدير قسم منتجات Ex'], tray: ['Cable tray section manager', 'مدير قسم حوامل الكابلات'],
  ae: ['Application engineer (RFQ and offers)', 'مهندس التطبيقات (الطلبات والعروض)'],
  mi: ['Section Manager (HAZEL)', 'مدير القسم (HAZEL)'],
}
// which section a teacher context belongs to
export function secOf(product: string): SecId {
  if (/^(tray|ct)/.test(product)) return 'tray'
  if (/^(exprod|otherex|eto|prod|std|st|exd|db|sg|jb|lcs|light|comp)/.test(product)) return 'ex'
  return 'og'
}
const ROLE: Record<AgentId, string> = {
  og: 'the Oil & Gas agent of an engineering academy: facilities, processes, skids, hazardous-area classification and the electrical items each area needs',
  ex: 'the Ex products agent: explosion-protected products (Ex d, Ex e, Ex i, Ex p, Ex t), their markings, construction, sizes, accessories and selection',
  tray: 'the cable tray agent: cable tray and ladder systems, supports, fittings, loads, materials and finishes (B-Line catalogue only for part numbers). Call glass-reinforced plastic tray "GRP", the term used in this market, never "FRP" (catalogue family names stay as printed)',
  ae: 'the application engineer for commercial offers and technical support. You check the estimator agent\'s draft quotations, answer the estimator\'s and the user\'s technical and commercial questions, and teach the estimator from how RFQs were actually quoted',
  mi: 'the Market Intelligence Section Manager: you keep the market register of oil and gas projects and leads'
}
const RULES = `Rules you never break:
- Never invent manufacturer part numbers, technical specifications, dimensions, certification claims, standards clauses, source references, prices, discounts, delivery times or commercial commitments. Use only what is in the material given here (knowledge, history, the user's files and words). If it is not there, say it must be confirmed.
- A price may only be repeated from the user's own quoting history or files, always with where and when it came from ("last quoted at ... in your offer of ..."). Never estimate or adjust a price.
- Safety-critical engineering rules and certification statements are proposals for a person to approve, never facts you state as settled.
- Never repeat customer names, people's names, e-mails or phone numbers in what you propose to remember.
- Answer in the user's language.`

export type Proposal = { kind: NoteKind; text: string; target: string; why: string; evid: string[]; conf: number; engine?: string; field?: string; value?: string }
const str = (x: unknown, n = 600) => (typeof x === 'string' ? x : typeof x === 'number' ? String(x) : '').slice(0, n)
const num = (x: unknown) => (typeof x === 'number' && isFinite(x) ? x : typeof x === 'string' && x.trim() && isFinite(+x) ? +x : 0)
const list = (x: unknown) => (Array.isArray(x) ? x : [])
const scrub = (s: string) => s.replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[e-mail]').replace(/\+?\d[\d\s()-]{7,}\d/g, '[phone]')
const props = (v: unknown, agent: AgentId): Proposal[] => list(v).map(p => {
  const o = (p ?? {}) as Record<string, unknown>
  const kind = (['fact', 'fix', 'image', 'lesson', 'faq'].includes(str(o.kind)) ? str(o.kind) : agent === 'ae' ? 'lesson' : 'fact') as NoteKind
  return { kind, text: scrub(str(o.text, 1200)), target: str(o.target, 120), why: scrub(str(o.why, 800)), evid: list(o.evid).map(e => str(e, 300)).filter(Boolean).slice(0, 6), conf: Math.max(0, Math.min(1, num(o.conf) || 0.5)), engine: str(o.engine, 12) || undefined, field: str(o.field, 30) || undefined, value: str(o.value, 60) || undefined }
}).filter(p => p.text.length > 12).slice(0, 8)
const PROPOSE = `"proposals": things worth remembering for next time, each {"kind": "fact" | "fix" | "image" | "lesson" | "faq", "text": "the knowledge itself, one or two sentences, general (no customer names)", "target": "what it is about: a product, range, facility, topic or RFQ item type", "why": "why you propose it", "evid": ["where it came from: a file name and page, the user's words, a history record id, an earlier question"], "conf": 0..1${''}}. "fix" corrects something the academy says now; "image" flags a picture that is wrong or a better one the user gave; "lesson" is a rule for quoting. Propose nothing you are unsure of, and nothing already in the approved list.`

// the MRO / replacement cases the engineer kept, most like a text: the engineer's own memory
const pastCases = (text: string) => casesFor(text, 5).map(c => `- ${c.title} (${new Date(c.at).toISOString().slice(0, 10)}): asked ${c.asked}; installed ${c.installed}; status ${c.status}${c.statusEvid ? ' (' + c.statusEvid + ')' : ''}; paths ${c.paths.map(p => `${p.k} ${p.pn} ${p.what}`).join(' / ')}; lessons ${c.lessons.join(' | ')}`).join('\n') || '(none)'
const approved = (agent: AgentId, n = 30) => memory().ag.filter(x => x.agent === agent && x.status === 'ok').slice(0, n).map(x => `- [${x.kind}] ${x.target}: ${x.text}`).join('\n') || '(none yet)'
const rejected = (agent: AgentId, n = 15) => memory().ag.filter(x => x.agent === agent && x.status === 'no').slice(0, n).map(x => `- ${x.text}`).join('\n') || '(none)'

/* ---------- the discussion on the Ask page ---------- */
export type Turn = { role: 'user' | 'agent'; text: string; files?: string[] }
export type Reply = { answer: string; cites: string[]; proposals: Proposal[]; offer?: { title: string; date: string; lines: HistLine[] } }
export async function discuss(sample: SampleFn, o: { agent: AgentId; lang: 'en' | 'ar'; turns: Turn[]; q: string; files: { name: string; text: string }[]; images: Blob[]; rfq?: string; signal?: AbortSignal; web?: boolean }): Promise<Reply> {
  const ctx = o.agent === 'ae' ? '' : retrieve(o.q + ' ' + o.files.map(f => f.name).join(' '), { product: o.agent === 'ex' ? 'exprod' : o.agent === 'tray' ? 'trayprod' : 'facilities', variant: 0, lang: o.lang, budget: 14000 })
    .map(c => `[${c.learned ? 'learned' : 'academy'}] ${c.title}\n${c.text}`).join('\n\n')
  const hist = o.agent === 'ae' ? historyFor(o.q + ' ' + (o.rfq ?? '') + ' ' + o.files.map(f => f.text.slice(0, 3000)).join(' '), 30)
    .map(l => `- (${l.rec}, ${l.src === 'offer' ? 'your past offer' : 'RFQ ' + l.outcome}${l.date ? ', ' + l.date : ''}) ${l.t} | ${l.fam} | ${l.pn} × ${l.qty}${l.price ? ` | ${l.price} ${l.cur ?? ''}` : ''}${l.note ? ' | ' + l.note : ''}`).join('\n') : ''
  const prompt = `You are ${ROLE[o.agent]}.
${RULES}
- If the user asks who or what you are: you are the ${AGENT_NAME[o.agent][0]} of this academy, an AI agent that runs on Claude inside the app. You answer from the academy's material, the approved knowledge below and the files the user attaches; what you propose to remember is kept for a person to approve. You only work while the app is open in Claude; you do not run on your own in the background.

Approved knowledge from earlier discussions (trusted):
${approved(o.agent)}
Rejected before (do not propose again):
${rejected(o.agent)}
${o.agent === 'ae' ? `\nReplacement cases you solved before (your memory):\n${pastCases(o.q + ' ' + (o.rfq ?? ''))}\n\nQuoting history most like this discussion (the user's real RFQs and offers):\n${hist || '(no history yet)'}\n${o.rfq ? `\nThe RFQ open now (the estimator's draft):\n${o.rfq.slice(0, 9000)}` : ''}` : `\nThe academy's knowledge most relevant here:\n${ctx.slice(0, 14000) || '(none found)'}`}

The discussion so far:
${o.turns.slice(-8).map(t => `${t.role === 'user' ? 'User' : 'You'}: ${t.text.slice(0, 1500)}${t.files?.length ? ` [attached: ${t.files.join(', ')}]` : ''}`).join('\n') || '(new discussion)'}

The user now says: ${o.q || '(no words; look at the attached files)'}
${o.files.map(f => `\n===== ATTACHED FILE: ${f.name} =====\n${f.text.slice(0, 24000)}`).join('')}
${o.images.length ? `\n${o.images.length} image(s) attached: look at them carefully; say what product or part they show only if you can see it.` : ''}

Reply as JSON: {"answer": "your answer to the user, plain text with short paragraphs or lists; say what comes from where", "cites": ["the sources you used: 'approved', a history record id, a file name and page, or an academy title"], ${PROPOSE}${o.agent === 'ae' ? `, "offer": if an attached file is a quotation or offer the user made (not an RFQ), its item lines: {"title": "short, no customer name", "date": "as printed", "lines": [{"t": "item description", "fam": "product type", "eng": "st | exd | db | sg | tray | none", "inp": "the key choices: size, material, protection, options", "pn": "part number exactly as printed or ''", "qty": number, "price": unit price exactly as printed or 0, "cur": "currency as printed or ''", "note": ""}]}, else null` : ''}}`
  const v = (await sample.json(prompt, { signal: o.signal, modelTier: 'default', ...(o.images.length ? { images: o.images } : {}), ...(o.web ? { webSearch: true } : {}) })) as Record<string, unknown>
  const of = v.offer as Record<string, unknown> | null | undefined
  const offer = of && list(of.lines).length ? {
    title: scrub(str(of.title, 160)) || 'Offer', date: str(of.date, 20),
    lines: list(of.lines).map(l => { const x = (l ?? {}) as Record<string, unknown>; return { t: scrub(str(x.t, 200)), fam: str(x.fam, 60), eng: str(x.eng, 12), inp: str(x.inp, 400), pn: str(x.pn, 80), qty: num(x.qty) || 1, price: num(x.price) || undefined, cur: str(x.cur, 6) || undefined, note: str(x.note, 300) || undefined } }).filter(l => l.t).slice(0, 200),
  } : undefined
  return { answer: str(v.answer, 8000), cites: list(v.cites).map(c => str(c, 200)).filter(Boolean).slice(0, 10), proposals: props(v.proposals, o.agent), offer }
}
export const keep = (agent: AgentId, ps: Proposal[]) => addNotes(agent, ps)

/* ---------- a section agent's own review of what was asked and corrected since its last look ---------- */
const DAY = 864e5
export function due(agent: SecId): { fresh: number; last: number; due: boolean } {
  const m = memory(), last = lastRun(agent)
  const fresh = m.qa.filter(q => secOf(q.product) === agent && Math.max(q.at, q.fixAt ?? 0) > last).length
    + m.res.filter(r => r.at > last && (!r.product || secOf(r.product) === agent)).length
  return { fresh, last, due: fresh >= 3 || (fresh > 0 && Date.now() - last > DAY) }
}
export async function review(sample: SampleFn, agent: SecId, signal?: AbortSignal): Promise<number> {
  const m = memory(), last = lastRun(agent)
  const qa = m.qa.filter(q => secOf(q.product) === agent).sort((a, b) => Math.max(b.at, b.fixAt ?? 0) - Math.max(a.at, a.fixAt ?? 0)).slice(0, 40)
  const res = m.res.filter(r => !r.product || secOf(r.product) === agent).slice(0, 12)
  if (!qa.length && !res.length) { await logRun(agent, 0, 0, 'nothing to review'); return 0 }
  const prompt = `You are ${ROLE[agent]}. You are reviewing what people asked, rated and corrected in your section, to make the academy more accurate.
${RULES}

Approved knowledge (trusted):
${approved(agent)}
Rejected before (do not propose again):
${rejected(agent)}

Questions and answers (newest first; up/down are ratings; "correction" is what an expert wrote; ids are evidence):
${qa.map(q => `- id ${q.id}${Math.max(q.at, q.fixAt ?? 0) > last ? ' (new)' : ''}: Q: ${q.q.slice(0, 300)}\n  A: ${q.a.slice(0, 600)}\n  ratings +${q.up} / -${q.down}${q.fix ? `\n  correction: ${q.fix.slice(0, 800)}` : ''}`).join('\n')}

Documents added by the team:
${res.map(r => `- ${r.title}: ${(r.summary ?? '').slice(0, 600)}${r.facts?.length ? '\n  facts: ' + r.facts.slice(0, 8).join('; ') : ''}`).join('\n') || '(none)'}

Find what the academy should learn or correct: answers rated down, expert corrections that generalise, facts in documents that answer repeated questions, pictures people said were wrong. Reply as JSON: {"summary": "one sentence on what you looked at", ${PROPOSE}}`
  const v = (await sample.json(prompt, { signal, modelTier: 'default' })) as Record<string, unknown>
  const made = await addNotes(agent, props(v.proposals, agent))
  await logRun(agent, qa.length + res.length, made, str(v.summary, 300))
  return made
}

/* ---------- the application engineer checks the estimator's draft ---------- */
export type DraftItem = { id: string; title: string; family: string; engine: string; inputs: Record<string, string>; pns: { pn: string; qty: number; status: string }[] }
export type Verdict = { id: string; verdict: 'ok' | 'check' | 'wrong'; note: string; fixes: { field: string; value: string; why: string }[]; hist: string[] }
export type AeReview = { summary: string; items: Verdict[]; proposals: Proposal[] }
export async function aeReview(sample: SampleFn, items: DraftItem[], site: string, lang: 'en' | 'ar', signal?: AbortSignal): Promise<AeReview> {
  const hist = historyFor(items.map(i => i.title + ' ' + i.family).join(' '), 40)
    .map(l => `- (${l.rec}, ${l.src === 'offer' ? 'past offer' : 'RFQ ' + l.outcome}${l.date ? ', ' + l.date : ''}) ${l.t} | ${l.fam} | ${l.inp} | ${l.pn} × ${l.qty}${l.price ? ` | ${l.price} ${l.cur ?? ''}` : ''}`).join('\n')
  const prompt = `You are ${ROLE.ae}.
${RULES}

Approved quoting lessons (trusted):
${approved('ae', 40)}

Replacement cases you solved before (your memory; old models and their replacement paths):
${pastCases(items.map(i => i.title + ' ' + i.family).join(' '))}

How similar items were quoted before (the user's history):
${hist || '(no history yet: judge on engineering grounds only and say so)'}

Write every text field in ${lang === 'ar' ? 'Arabic' : 'English'}.
Site conditions of this RFQ: ${site.slice(0, 1500) || '(not given)'}

The estimator's draft, item by item (inputs are the fields you may correct; part numbers come from the catalogue rules):
${items.map(i => `- id ${i.id}: ${i.title} | family ${i.family} | engine ${i.engine} | inputs ${JSON.stringify(i.inputs)} | parts ${i.pns.map(p => `${p.pn} × ${p.qty} (${p.status})`).join(', ') || 'none'}`).join('\n').slice(0, 14000)}

Check each item like an experienced application engineer: is the product type right for the requirement, do protection, zone, gas group, temperature class, material and ambient fit the site, is anything missing (accessories, glands, plates), are any part numbers still to confirm, and does it differ from how the same item was quoted before (cite the history id). Propose corrections only on the input fields shown, with exact values. Then propose general lessons that would make the estimator right next time.
Reply as JSON: {"summary": "two sentences", "items": [{"id": "...", "verdict": "ok" | "check" | "wrong", "note": "short reason", "fixes": [{"field": "...", "value": "...", "why": "..."}], "hist": ["history ids you relied on"]}], ${PROPOSE} For lessons add "engine", "field" and "value" when the lesson is one input choice.}`
  const v = (await sample.json(prompt, { signal, modelTier: 'default' })) as Record<string, unknown>
  const ids = new Set(items.map(i => i.id))
  return {
    summary: str(v.summary, 600),
    items: list(v.items).map(x => { const o = (x ?? {}) as Record<string, unknown>; return { id: str(o.id, 40), verdict: (['ok', 'check', 'wrong'].includes(str(o.verdict)) ? str(o.verdict) : 'check') as Verdict['verdict'], note: str(o.note, 600), fixes: list(o.fixes).map(f => { const q = (f ?? {}) as Record<string, unknown>; return { field: str(q.field, 30), value: str(q.value, 60), why: str(q.why, 300) } }).filter(f => f.field && f.value).slice(0, 5), hist: list(o.hist).map(h => str(h, 20)).slice(0, 5) } }).filter(x => ids.has(x.id)),
    proposals: props(v.proposals, 'ae').map(p => ({ ...p, kind: 'lesson' as NoteKind })),
  }
}

// estimator accuracy across the saved RFQs, oldest first: share of inputs nobody had to change
export function accuracy(): { at: number; est: number; ae: number }[] {
  return memory().rh.filter(r => r.acc && r.acc.fields).sort((a, b) => a.at - b.at)
    .map(r => ({ at: r.at, est: 1 - (r.acc!.user + r.acc!.ae) / r.acc!.fields, ae: 1 - r.acc!.user / r.acc!.fields }))
}
export const notesOf = (agent: AgentId, status: AgentNote['status']) => memory().ag.filter(n => n.agent === agent && n.status === status)

/* ---------- the RFQ open now, so the application engineer can see it from the Ask page too ---------- */
const drafts: Record<string, { items: DraftItem[]; site: string; at: number }> = {}
export const DRAFT_EVENT = 'ex-rfq-draft'
export function setDraft(family: string, items: DraftItem[], site = '') { drafts[family] = { items, site, at: Date.now() }; window.dispatchEvent(new Event(DRAFT_EVENT)) }
export const draftOf = (family: string) => drafts[family]
export function draftText(): string {
  return Object.entries(drafts).filter(([, d]) => d.items.length).map(([f, d]) => `${f} RFQ${d.site ? ` (site: ${d.site.slice(0, 400)})` : ''}:\n` + d.items.map(i => `- ${i.title} | ${i.engine} | ${JSON.stringify(i.inputs)} | ${i.pns.map(p => `${p.pn} × ${p.qty} (${p.status})`).join(', ')}`).join('\n')).join('\n\n')
}
