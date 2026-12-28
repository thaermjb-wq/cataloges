// The application engineer's MRO / replacement work. Most inquiries are maintenance (MRO): the customer asks for
// an old model or a spare part that may be obsolete, and the answer is a replacement solution. The engineer:
//   1. checks the portal first: the lifecycle register (old and new generations with their order numbers, from the
//      catalogues), the academy's catalogue codes, the cases solved before, and the academy's knowledge;
//   2. then discusses the inquiry with Claude (Claude's wider experience, and the web when allowed), always told
//      what the portal already found, and keeps what comes only from Claude marked "to verify";
//   3. keeps the case in its memory (rfq_cases), so the next inquiry for the same item starts from it;
//   4. hands the lessons to the section manager, who places them in the product's knowledge (with approval).
// Never invents part numbers, status, availability or lead times; never keeps customer names, contacts or prices.
import { retrieve } from '../content/knowledge'
import type { SampleFn } from './teacher'
import { checkPns, findPns } from './pncheck'
import { index, search } from './search'
import { casesFor, memory, saveCase, setExperience, type MCase, type MPath, type XTurn } from './memory'
import { submitExperience } from './claude'

/* ---------- the lifecycle register (private: public/eaton/lifecycle.json) ---------- */
export type LRow = { t: string; pn: string; pr: string; v: string; e: string; note?: string }
export type LGen = { id: string; n: [string, string]; lamp: string; data: [string, string][]; src: string; rows: LRow[]; rsrc: string }
export type LKit = { t: string; k4: string; k57: string; for: string }
export type LFam = { name: string; intro: [string, string]; gens: LGen[]; kits: { h: [string, string]; src: string; rows: LKit[]; rule: [string, string] }; acc: { h: [string, string]; src: string; rows: LRow[] }; match: [string, string][] }
let regP: Promise<Record<string, LFam>> | null = null
export const loadRegister = (): Promise<Record<string, LFam>> => (regP ??= fetch('eaton/lifecycle.json').then(r => (r.ok ? r.json() as Promise<Record<string, LFam>> : {})).catch(() => ({})))

const norm = (s: string) => s.toUpperCase().replace(/[\s\-_./·]+/g, '')
export const scrubCase = (s: string) => s
  .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[e-mail]').replace(/\+?\d[\d\s()-]{8,}\d/g, m => (/^\d{11}$/.test(m.replace(/\s/g, '')) && !/[()+-]/.test(m) ? m : '[phone]'))
  .replace(/\b(USD|EUR|OMR|AED|SAR|QAR|KWD|BHD|\$|€)\s?\d[\d,.]*|\d[\d,.]*\s?(USD|EUR|OMR|AED|SAR|QAR|KWD|BHD)\b/gi, '[price]')

/** register hits for a text: generations, rows and kits whose words or order numbers it mentions */
export type RegHit = { fam: string; name: string; where: string; t: string; pn: string; src: string }
export async function registerHits(text: string): Promise<RegHit[]> {
  const reg = await loadRegister()
  const T = norm(text), words = new Set(text.toLowerCase().match(/[a-z0-9]{3,}/g) ?? [])
  const out: RegHit[] = []
  for (const [k, f] of Object.entries(reg)) {
    const famHit = /ELLK|ELLM/.test(T) || [...words].some(w => f.name.toLowerCase().includes(w) && w.length > 4)
    for (const g of f.gens) for (const r of g.rows) if (T.includes(r.pn) || (famHit && tokensHit(r.t, words) >= 3)) out.push({ fam: k, name: f.name, where: g.n[0], t: r.t, pn: r.pn, src: g.rsrc })
    for (const r of f.kits.rows) for (const pn of [r.k4, r.k57]) if (T.includes(pn) || (famHit && /module|retrofit|led/.test(text.toLowerCase()) && tokensHit(r.t, words) >= 3)) out.push({ fam: k, name: f.name, where: f.kits.h[0], t: `${r.t} (${pn === r.k4 ? '4000 K' : '5700 K'})`, pn, src: f.kits.src })
    if (famHit && !out.some(h => h.fam === k)) out.push({ fam: k, name: f.name, where: 'family', t: f.name, pn: '', src: f.gens.map(g => g.src).join(' · ') })
  }
  return out.slice(0, 30)
}
const tokensHit = (t: string, words: Set<string>) => (t.toLowerCase().match(/[a-z0-9]{3,}/g) ?? []).filter(w => words.has(w)).length
/** every order number in the register, with what it is */
export async function registerPns(): Promise<Map<string, string>> {
  const reg = await loadRegister(), m = new Map<string, string>()
  for (const f of Object.values(reg)) {
    for (const g of f.gens) for (const r of g.rows) m.set(r.pn, `${r.t} · ${g.rsrc}`)
    for (const r of f.kits.rows) { m.set(r.k4, `${r.t}, 4000 K · ${f.kits.src}`); m.set(r.k57, `${r.t}, 5700 K · ${f.kits.src}`) }
    for (const r of f.acc.rows) m.set(r.pn, `${r.t} · ${f.acc.src}`)
  }
  return m
}

/* ---------- step 1: the portal ---------- */
export type Portal = { reg: RegHit[]; pages: { t: string; href: string }[]; pns: { pn: string; st: string; where?: string }[]; cases: MCase[]; kb: string; lines: string[] }
export async function portalCheck(inquiry: string, lang: 'en' | 'ar'): Promise<Portal> {
  const [reg, es, regPn] = await Promise.all([registerHits(inquiry), index(), registerPns()])
  const trayAsk = /tray|ladder|channel|strut|b-?line/i.test(inquiry)
  const pages = search(es, inquiry.slice(0, 400), 16).filter(r => trayAsk || !r.e.href.startsWith('#tray')).map(r => ({ t: r.e.t[lang === 'ar' ? 1 : 0], href: r.e.href }))
    .filter((p, i, a) => a.findIndex(x => x.t === p.t) === i).slice(0, 6)
  const pns = (await checkPns(findPns(inquiry.toUpperCase()))).map(c => { const r = regPn.get(norm(c.pn)); return r ? { pn: c.pn, st: 'ok', where: r } : c })
  const cases = casesFor(inquiry)
  const kb = retrieve(inquiry.slice(0, 1500), { product: 'exprod', variant: 0, lang, budget: 6000 }).map(c => `${c.title}\n${c.text}`).join('\n\n')
  const lines = [
    ...reg.map(h => `Register · ${h.name} · ${h.where}: ${h.t}${h.pn ? ' = ' + h.pn : ''} (${h.src})`),
    ...pns.map(p => `Part number ${p.pn}: ${p.st === 'ok' ? 'found — ' + p.where : p.st === 'family' ? 'family code only — ' + p.where : 'not in the portal'}`),
    ...cases.map(c => `Case solved before: ${c.title} (${new Date(c.at).toISOString().slice(0, 10)})`),
    ...pages.slice(0, 5).map(p => `Academy page: ${p.t}`),
  ]
  return { reg, pages, pns, cases, kb, lines }
}

/* ---------- step 2: the discussion with Claude ---------- */
const S = (x: unknown, n = 600) => (typeof x === 'string' ? x : typeof x === 'number' ? String(x) : '').slice(0, n)
const A = (x: unknown) => (Array.isArray(x) ? x : [])
const SS = (x: unknown, n: number, m: number) => A(x).map(v => scrubCase(S(v, n))).filter(Boolean).slice(0, m)
export type Draft = Omit<MCase, 'id' | 'at'> & { answer: string; questions: string[] }

export async function investigate(sample: SampleFn, o: { inquiry: string; lang: 'en' | 'ar'; portal: Portal; turns: XTurn[]; q?: string; images?: Blob[]; web?: boolean; signal?: AbortSignal; prev?: Draft | null }): Promise<Draft> {
  const reg = await loadRegister()
  const fams = [...new Set(o.portal.reg.map(h => h.fam))]
  const regText = fams.map(k => { const f = reg[k]; return `== ${f.name} (page key p:${k}) ==\n${f.intro[0]}\n` + f.gens.map(g => `-- ${g.n[0]}: lamp ${g.lamp}\n${g.data.map(d => d.join(': ')).join('\n')}\nOrder numbers (${g.rsrc}):\n${g.rows.map(r => `${r.pn} | ${r.t} | ${r.v} | ${r.e}`).join('\n')}`).join('\n') + `\n-- ${f.kits.h[0]} (${f.kits.src}):\n${f.kits.rows.map(r => `${r.t}: 4000 K ${r.k4}, 5700 K ${r.k57} (${r.for})`).join('\n')}\nRule: ${f.kits.rule[0]}\n-- What must match when replacing:\n${f.match.map(m => m.join(': ')).join('\n')}` }).join('\n\n')
  const past = o.portal.cases.map(c => `- ${c.title}: asked ${c.asked}; installed ${c.installed}; status ${c.status} (${c.statusEvid}); paths ${c.paths.map(p => `${p.k} ${p.pn} ${p.what}`).join(' / ')}; lessons ${c.lessons.join(' | ')}`).join('\n')
  const approved = memory().ag.filter(n => n.agent === 'ae' && n.status === 'ok').slice(0, 25).map(n => `- ${n.target}: ${n.text}`).join('\n')
  const prompt = `You are the application engineer of Ex Academy for commercial offers and technical support of explosion-protected products. Most inquiries are MRO (maintenance): the customer asks for an old model or a spare part that may be obsolete, and your job is the replacement solution.
Rules you never break:
- Part numbers: use ONLY the order numbers in the portal material below. Any other number you think of goes in "claude" (to verify), never in "paths".
- Never invent a status (obsolete, discontinued, superseded), an availability, a lead time, a price or a commercial commitment. A status or availability is stated only when the user's words or files say it, with that as "statusEvid" / "src" and its date; otherwise status "unknown" and a question to confirm.
- Never keep customer names, people, e-mails, phone numbers or prices in any field.
- Safety-critical rules and certification statements are flagged for a person to confirm.
- Write every text field in ${o.lang === 'ar' ? 'Arabic' : 'English'}; keep order numbers, markings and model designations as printed.

How you work: first the portal (below: the lifecycle register built from the catalogues, the academy's catalogue codes, the cases you solved before), then your own wider experience as Claude${o.web ? ' and the web' : ''} for what the portal does not cover (label that in "claude"). Read the inquiry like an experienced engineer: what exactly is asked, what is installed on site (from lamp, cap, wattage, colour code, entries, model text), contradictions, whether the asked item is the supplier's at all, then give the replacement paths: like-for-like (only if still offered), retrofit (keep the housing), new current product — each with what still has to match.

The inquiry (customer details removed):
${o.inquiry.slice(0, 6000)}
${o.prev ? `\nYour current reading of this case (refine it with the user's new message):\n${JSON.stringify({ ...o.prev, turns: undefined }).slice(0, 6000)}` : ''}
The discussion so far:
${o.turns.slice(-8).map(t => `${t.r === 'u' ? 'User' : 'You'}: ${t.t.slice(0, 1500)}`).join('\n') || '(new)'}
${o.q ? `The user now says: ${o.q}` : ''}

PORTAL — lifecycle register (catalogue data, trusted):
${regText || '(no register family matches this inquiry)'}

PORTAL — checks of the part numbers in the inquiry:
${o.portal.pns.map(p => `${p.pn}: ${p.st}${p.where ? ' — ' + p.where : ''}`).join('\n') || '(none)'}

PORTAL — cases you solved before (your memory):
${past || '(none yet)'}

PORTAL — approved quoting lessons:
${approved || '(none)'}

PORTAL — academy knowledge:
${o.portal.kb.slice(0, 5000) || '(none)'}
${o.images?.length ? `\n${o.images.length} image(s) attached (the inquiry, an offer or catalogue pages): read them carefully.` : ''}

Reply as JSON: {"title": "short case title, no customer", "answer": "your reading for the user: plain text, short paragraphs", "asked": "what is asked, exactly", "installed": "what is installed on site and how you know (with confidence)", "status": "current" | "obsolete" | "superseded" | "third-party" | "unknown", "statusEvid": "where the status comes from (the user's file/words), or what to confirm", "avail": [{"item": "...", "st": "as reported, e.g. Active / discontinued", "lead": "as reported or ''", "date": "YYYY-MM-DD of the report", "src": "which file/words"}], "paths": [{"k": "like" | "retrofit" | "new" | "other", "pn": "order number from the portal or ''", "what": "what it is and why it fits", "evid": "register source page", "gaps": ["what must still be confirmed or differs from the installed item"]}], "match": ["what was checked to match: size, entries, emergency, colour, marking ..."], "flags": ["contradictions, quantities, colour, emergency system, eligibility ..."], "questions": ["what to ask the customer"], "lessons": ["general, reusable lessons for the section manager and for next time: lifecycle (old → new), replacement rules, how to recognise this inquiry. No customer, no price"], "claude": ["what comes from your general experience or the web and is NOT in the portal: to verify"], "sec": "ex" | "tray" | "og", "target": "the page key of the product (from the register heading, e.g. p:light:ellk) or ''"}`
  const v = (await sample.json(prompt, { signal: o.signal, modelTier: 'default', ...(o.images?.length ? { images: o.images } : {}), ...(o.web ? { webSearch: true } : {}) })) as Record<string, unknown>
  const regPn = await registerPns()
  const raw: MPath[] = A(v.paths).map(x => { const p = (x ?? {}) as Record<string, unknown>; return { k: (['like', 'retrofit', 'new', 'other'].includes(S(p.k)) ? S(p.k) : 'other') as MPath['k'], pn: S(p.pn, 60).trim(), what: scrubCase(S(p.what, 400)), evid: S(p.evid, 300), st: 'unknown' as MPath['st'], gaps: SS(p.gaps, 300, 8) } }).filter(p => p.what).slice(0, 6)
  // a part number counts only if the portal has it: the register, or the academy's catalogue codes
  const chk = await checkPns(raw.map(p => p.pn).filter(Boolean))
  const paths = raw.map(p => { if (!p.pn) return p; const r = regPn.get(norm(p.pn)); if (r) return { ...p, st: 'ok' as const, evid: p.evid || r }; const c = chk.find(x => x.pn === p.pn); return { ...p, st: (c?.st ?? 'unknown') as MPath['st'], evid: c?.where ?? p.evid } })
  const tgt = S(v.target, 160).replace(/^p:/, '')
  const target = tgt && reg[tgt] ? 'p:' + tgt : fams[0] ? 'p:' + fams[0] : ''
  return {
    lang: o.lang, title: scrubCase(S(v.title, 200)) || 'MRO case', sec: (['ex', 'tray', 'og'].includes(S(v.sec)) ? S(v.sec) : 'ex') as MCase['sec'],
    target, href: target ? `#ex/learn?p=${encodeURIComponent(target.slice(2))}` : '', inquiry: o.inquiry.slice(0, 4000),
    asked: scrubCase(S(v.asked, 600)), installed: scrubCase(S(v.installed, 800)),
    status: (['current', 'obsolete', 'superseded', 'third-party', 'unknown'].includes(S(v.status)) ? S(v.status) : 'unknown') as MCase['status'], statusEvid: scrubCase(S(v.statusEvid, 600)),
    avail: A(v.avail).map(x => { const a = (x ?? {}) as Record<string, unknown>; return { item: scrubCase(S(a.item, 200)), st: S(a.st, 60), lead: S(a.lead, 80) || undefined, date: S(a.date, 20), src: scrubCase(S(a.src, 200)) } }).filter(a => a.item && a.st).slice(0, 10),
    paths, match: SS(v.match, 300, 14), flags: SS(v.flags, 400, 12), lessons: SS(v.lessons, 600, 12), claude: SS(v.claude, 600, 10), portal: o.portal.lines.slice(0, 20),
    turns: o.turns, state: 'draft', answer: scrubCase(S(v.answer, 6000)), questions: SS(v.questions, 300, 8),
  }
}

/* ---------- step 3 and 4: keep, and hand to the section manager ---------- */
export const keepCase = (d: Draft, id?: string) => { const { answer, questions, ...c } = d; void answer; return saveCase({ ...c, flags: [...c.flags, ...questions.map(q => '? ' + q)], state: 'kept', id }) }

/** the case as the section manager reads it: lessons and evidence only */
export function caseText(c: MCase): string {
  const K = { like: 'Like-for-like', retrofit: 'Retrofit (keep the housing)', new: 'New current product', other: 'Other' }
  return [
    `RFQ case from the application engineer (${new Date(c.at).toISOString().slice(0, 10)}): ${c.title}`,
    `Asked: ${c.asked}`, `Installed on site: ${c.installed}`,
    `Status of the asked item: ${c.status}${c.statusEvid ? ' — ' + c.statusEvid : ''}`,
    c.avail.length ? 'Availability as reported (dated, never a commitment):\n' + c.avail.map(a => `- ${a.item}: ${a.st}${a.lead ? ', ' + a.lead : ''} (${a.date}, ${a.src})`).join('\n') : '',
    'Replacement paths:\n' + c.paths.map(p => `- ${K[p.k]}: ${p.pn ? p.pn + ' — ' : ''}${p.what}${p.evid ? ` [${p.evid}]` : ''}${p.gaps.length ? '\n  still to match: ' + p.gaps.join('; ') : ''}`).join('\n'),
    c.match.length ? 'Checked to match: ' + c.match.join('; ') : '',
    'Lessons for the product knowledge:\n' + c.lessons.map(l => '- ' + l).join('\n'),
    c.claude.length ? 'From Claude\'s general experience (to verify, not catalogue data):\n' + c.claude.map(l => '- ' + l).join('\n') : '',
  ].filter(Boolean).join('\n\n')
}
export async function sendToManager(sample: SampleFn | null | undefined, c: MCase, title: string, page?: string): Promise<void> {
  const turns: XTurn[] = [
    { r: 'u', t: `The application engineer passes an RFQ case to the section manager. Place its lifecycle (old and new models), availability (dated, as reported) and replacement solutions into the product's knowledge, coherent with what the page already says.` },
    { r: 'c', t: caseText(c) },
  ]
  await submitExperience(sample, false, { agent: c.sec, target: c.target, title, href: c.href, lang: c.lang, turns, page, src: 'rfq' })
  const xp = memory().xp.find(e => e.target === c.target && (e.status === 'queued' || e.status === 'working'))
  await saveCase({ ...c, state: 'sent', sentAt: Date.now(), xp: xp?.id })
  if (xp) await setExperience(xp.id, { note: 'from RFQ case ' + c.id })
}
