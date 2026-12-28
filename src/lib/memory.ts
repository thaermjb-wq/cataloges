// The academy's memory: what it learns from every question, correction, quote edit,
// RFQ and added document. Kept in the artifact's shared database when the page runs
// in Claude (so the whole team's academy learns), otherwise in this browser.
// Everything learned joins the teacher's and the RFQ review's first-tier sources.
import { useSyncExternalStore } from 'react'
import { setLearned, tokens, type Chunk } from '../content/knowledge'
import { getCapability } from './teacher'
import { cleanAtlas, cleanBrief, cleanChapter, cleanHunt, cleanLesson, cleanProject, type Atlas, type Brief, type Chapter, type Hunt, type Lesson, type MProject } from './marketTypes'

/* ---------- the db capability, as far as this file uses it ---------- */
type Snap = { exists: boolean; id: string; data(): Record<string, unknown> | undefined }
type QSnap = { docs: Snap[]; metadata: { fromCache: boolean } }
type Query = {
  orderBy(f: string, d?: 'asc' | 'desc'): Query; limit(n: number): Query; where(f: string, op: string, v: unknown): Query
  get(): Promise<QSnap>; onSnapshot(n: (s: QSnap) => void, e?: (e: { code: string }) => void): () => void
}
type DocRef = { get(): Promise<Snap>; set(d: object): Promise<void>; delete(): Promise<void>; collection(p: string): ColRef }
type ColRef = Query & { doc(id?: string): DocRef }
type DB = { doc(p: string): DocRef; collection(p: string): ColRef }

/* ---------- what is remembered ---------- */
export type Src = { url: string; title: string }
export type QA = { place?: string; id: string; q: string; a: string; product: string; lang: 'en' | 'ar'; tiers: string[]; sources: Src[]; at: number; asks: number; up: number; down: number; fix?: string; fixAt?: number }
export type QuoteLesson = { id: string; item: string; engine: string; field: string; from: string; to: string; at: number; times: number }
export type Resource = { id: string; title: string; kind: string; lang: 'en' | 'ar'; at: number; chars: number; pages: number; product?: string; summary?: string; facts?: string[]; topics?: string[] }
export type Inquiry = { id: string; at: number; lang: 'en' | 'ar'; items: { title: string; engine: string }[] }
type Piece = { h: string; t: string }
// What an agent proposes from what it has seen; nothing is used until a person approves it.
export type AgentId = 'og' | 'ex' | 'tray' | 'ae' | 'mi'
export type NoteKind = 'fact' | 'fix' | 'image' | 'lesson' | 'faq'
export type AgentNote = { id: string; agent: AgentId; kind: NoteKind; text: string; target: string; why: string; evid: string[]; conf: number; status: 'pending' | 'ok' | 'no'; at: number; decidedAt?: number; engine?: string; field?: string; value?: string }
// One RFQ as it was finally quoted (or a past offer you uploaded): item lines only, no customer or site names.
export type HistLine = { t: string; fam: string; eng: string; inp: string; pn: string; qty: number; price?: number; cur?: string; note?: string }
export type RfqRec = { id: string; at: number; src: 'rfq' | 'offer'; title: string; outcome: 'quoted' | 'won' | 'lost' | 'offer'; lines: HistLine[]; acc?: { fields: number; user: number; ae: number }; date?: string }
export type AgentRun = { id: string; agent: AgentId; at: number; seen: number; made: number; note: string }
// A conversation the user approved with "Add to Agent Experience": the section agent turns it into an update.
export type XTurn = { r: 'u' | 'c'; t: string }
// src: 'research' when the section manager's daily web research wrote it, otherwise an approved discussion
export type Experience = { id: string; agent: AgentId; target: string; title: string; href: string; lang: 'en' | 'ar'; turns: XTurn[]; page?: string; src?: 'talk' | 'research' | 'rfq'; deep?: { id: string; t: string; s?: string[] }[]; ov?: { k: string; h: string; t?: string }[]; at: number; status: 'queued' | 'working' | 'done' | 'failed'; note?: string; upd?: string; doneAt?: number; startAt?: number; tries?: number }
// An agent-written update of one academy page (target), versioned: one live version per target at most.
// ch: the in-depth chapter of the page this block extends (its id), or empty for a new chapter; chT names that new chapter
export type UBlock = { id: string; h: string; kind: 'text' | 'list' | 'steps' | 'table' | 'callout'; ch?: string; chT?: string; after?: number; text?: string; items?: string[]; head?: [string, string]; rows?: [string, string][]; safety?: boolean; refs?: string[]; fig?: string; parts?: string[]; look?: string }
export type UPn = { pn: string; what: string; st: 'ok' | 'family'; where?: string; href?: string }
export type UMap = { t: string; kids?: UMap[] }
// ov: the page's overview rewritten by the agent, the old overview and the new knowledge as one paragraph
export type USection = { title: string; lead: string; ov?: string; blocks: UBlock[]; pns: UPn[]; confirm: string[]; figs: string[]; links: string[]; map?: UMap; refs: string[] }
export type Update = { id: string; target: string; agent: AgentId; title: string; href: string; lang: 'en' | 'ar'; at: number; v: number; live: boolean; exp: string; sec: USection; summary: string; changes: string[]; checks: { claim: string; res: 'confirmed' | 'corrected' | 'unverified'; src: string }[]; held: string[]; okd: string[]; why?: string }

/** an MRO / replacement case the application engineer worked through: what was asked, what is installed, the status
 *  of the asked item, the replacement paths with their evidence, and the lessons it gives the section managers.
 *  Never holds customer names, contacts or prices. */
export type MPath = { k: 'like' | 'retrofit' | 'new' | 'other'; pn: string; what: string; evid: string; st: 'ok' | 'family' | 'unknown'; gaps: string[] }
export type MAvail = { item: string; st: string; lead?: string; date: string; src: string }
export type MXref = { brand: string; from: string; to: string; how: 'tool' | 'specs' | 'catalogue'; date: string; note?: string }
export type MCase = { also?: string[]; xref?: MXref[]; id: string; at: number; lang: 'en' | 'ar'; title: string; sec: 'og' | 'ex' | 'tray'; target: string; href: string; inquiry: string; asked: string; installed: string; status: 'current' | 'obsolete' | 'superseded' | 'third-party' | 'unknown'; statusEvid: string; avail: MAvail[]; paths: MPath[]; match: string[]; flags: string[]; lessons: string[]; claude: string[]; portal: string[]; turns: XTurn[]; state: 'draft' | 'kept' | 'sent'; sentAt?: number; xp?: string }
export type MemState = { mode: 'loading' | 'shared' | 'local'; mr: MCase[]; qa: QA[]; ql: QuoteLesson[]; res: Resource[]; inq: Inquiry[]; ag: AgentNote[]; rh: RfqRec[]; ar: AgentRun[]; xp: Experience[]; up: Update[]; mp: MProject[]; mh: Hunt[]; ml: Lesson[]; mb: Brief[]; ma: Atlas[]; mc: Chapter[]; err?: string; stale?: boolean; got?: Partial<Record<'mp' | 'mh' | 'ma' | 'mc', number>> }

const COL = { mr: 'rfq_cases', qa: 'mem_qa', ql: 'mem_ql', res: 'mem_res', inq: 'mem_inq', ag: 'agent_notes', rh: 'rfq_history', ar: 'agent_runs', xp: 'agent_experience', up: 'academy_updates', mp: 'market_projects', mh: 'radar_hunts', ml: 'market_lessons', mb: 'market_briefs', ma: 'market_atlas', mc: 'market_chapters' } as const
type Kind = keyof typeof COL
const LS = 'exmem:'
const LEARN_KEY = 'exmem-learn', VOTED_KEY = 'exmem-voted'

let st: MemState = { mode: 'loading', mr: [], qa: [], ql: [], res: [], inq: [], ag: [], rh: [], ar: [], xp: [], up: [], mp: [], mh: [], ml: [], mb: [], ma: [], mc: [] }
const subs = new Set<() => void>()
const emit = (p: Partial<MemState>) => { st = { ...st, ...p }; subs.forEach(f => f()) }
export const useMemory = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => st)
export const memory = () => st

let db: DB | null = null
const pages = new Map<string, Piece[]>() // resource id → its text pieces
let readyResolve!: () => void
const ready = new Promise<void>(r => { readyResolve = r })

/* ---------- small helpers ---------- */
const S = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : '')
const N = (v: unknown) => (typeof v === 'number' && isFinite(v) ? v : 0)
const L = (v: unknown): 'en' | 'ar' => (v === 'ar' ? 'ar' : 'en')
const arr = <T,>(v: unknown, f: (x: unknown) => T | null, n: number) => (Array.isArray(v) ? v.map(f).filter((x): x is T => x != null).slice(0, n) : [])
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
const hash = (s: string) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36) }
export const qKey = (q: string) => [...new Set(tokens(q))].sort().join(' ')

const clean: { [K in Kind]: (id: string, d: Record<string, unknown>) => MemState[K][number] } = {
  mr: (id, d) => {
    const ss = (v: unknown, n: number, m: number) => arr(v, x => (typeof x === 'string' && x ? x.slice(0, n) : null), m)
    return { id, at: N(d.at), lang: L(d.lang), title: S(d.title, 200), sec: (['og', 'ex', 'tray'].includes(String(d.sec)) ? d.sec : 'ex') as MCase['sec'], target: S(d.target, 160), href: S(d.href, 300), inquiry: S(d.inquiry, 4000), asked: S(d.asked, 600), installed: S(d.installed, 800),
      status: (['current', 'obsolete', 'superseded', 'third-party', 'unknown'].includes(String(d.status)) ? d.status : 'unknown') as MCase['status'], statusEvid: S(d.statusEvid, 600),
      avail: arr(d.avail, x => { const o = (x ?? {}) as Record<string, unknown>; return typeof o.item === 'string' ? { item: S(o.item, 200), st: S(o.st, 60), lead: S(o.lead, 80) || undefined, date: S(o.date, 20), src: S(o.src, 200) } : null }, 12),
      paths: arr(d.paths, x => { const o = (x ?? {}) as Record<string, unknown>; return typeof o.what === 'string' ? { k: (['like', 'retrofit', 'new', 'other'].includes(String(o.k)) ? o.k : 'other') as MPath['k'], pn: S(o.pn, 60), what: S(o.what, 900), evid: S(o.evid, 300), st: (['ok', 'family'].includes(String(o.st)) ? o.st : 'unknown') as MPath['st'], gaps: ss(o.gaps, 300, 8) } : null }, 8),
      match: ss(d.match, 300, 14), flags: ss(d.flags, 400, 12), lessons: ss(d.lessons, 600, 12), claude: ss(d.claude, 600, 10), portal: ss(d.portal, 300, 20),
      turns: arr(d.turns, x => { const o = x as XTurn; return o && typeof o.t === 'string' ? { r: o.r === 'u' ? 'u' : 'c', t: o.t.slice(0, 6000) } as XTurn : null }, 30),
      also: arr(d.also, x => (typeof x === 'string' && x.startsWith('p:') ? x.slice(0, 120) : null), 8),
      xref: arr(d.xref, x => { const o = (x ?? {}) as Record<string, unknown>; return typeof o.from === 'string' && typeof o.to === 'string' ? { brand: S(o.brand, 40), from: S(o.from, 60), to: S(o.to, 60), how: (['tool', 'specs', 'catalogue'].includes(String(o.how)) ? o.how : 'tool') as MXref['how'], date: S(o.date, 20), note: S(o.note, 300) || undefined } : null }, 20),
      state: (['draft', 'kept', 'sent'].includes(String(d.state)) ? d.state : 'draft') as MCase['state'], sentAt: N(d.sentAt) || undefined, xp: S(d.xp, 40) || undefined }
  },
  qa: (id, d) => ({ id, q: S(d.q, 400), a: S(d.a, 2400), product: S(d.product, 20), lang: L(d.lang), tiers: arr(d.tiers, x => (typeof x === 'string' ? x : null), 3), sources: arr(d.sources, x => { const o = x as Src; return o && /^https:\/\//.test(String(o.url)) ? { url: String(o.url), title: S(o.title, 160) || String(o.url) } : null }, 8), at: N(d.at), asks: N(d.asks) || 1, up: N(d.up), down: N(d.down), fix: S(d.fix, 3000) || undefined, fixAt: N(d.fixAt) || undefined }),
  ql: (id, d) => ({ id, item: S(d.item, 240), engine: S(d.engine, 8), field: S(d.field, 30), from: S(d.from, 40), to: S(d.to, 40), at: N(d.at), times: N(d.times) || 1 }),
  res: (id, d) => ({ id, title: S(d.title, 160), kind: S(d.kind, 10), lang: L(d.lang), at: N(d.at), chars: N(d.chars), pages: Math.min(400, N(d.pages)), product: S(d.product, 20) || undefined, summary: S(d.summary, 2000) || undefined, facts: arr(d.facts, x => (typeof x === 'string' ? x.slice(0, 300) : null), 40), topics: arr(d.topics, x => (typeof x === 'string' ? x.slice(0, 40) : null), 12) }),
  inq: (id, d) => ({ id, at: N(d.at), lang: L(d.lang), items: arr(d.items, x => { const o = x as { title?: unknown; engine?: unknown }; return o ? { title: S(o.title, 160), engine: S(o.engine, 8) } : null }, 60) }),
  ag: (id, d) => ({ id, agent: AG(d.agent), kind: (['fact', 'fix', 'image', 'lesson', 'faq'].includes(String(d.kind)) ? d.kind : 'fact') as NoteKind, text: S(d.text, 1200), target: S(d.target, 120), why: S(d.why, 800), evid: arr(d.evid, x => (typeof x === 'string' ? x.slice(0, 300) : null), 6), conf: Math.max(0, Math.min(1, N(d.conf))), status: (['pending', 'ok', 'no'].includes(String(d.status)) ? d.status : 'pending') as AgentNote['status'], at: N(d.at), decidedAt: N(d.decidedAt) || undefined, engine: S(d.engine, 12) || undefined, field: S(d.field, 30) || undefined, value: S(d.value, 60) || undefined }),
  rh: (id, d) => ({ id, at: N(d.at), src: d.src === 'offer' ? 'offer' : 'rfq', title: S(d.title, 160), outcome: (['quoted', 'won', 'lost', 'offer'].includes(String(d.outcome)) ? d.outcome : 'quoted') as RfqRec['outcome'], date: S(d.date, 20) || undefined,
    lines: arr(d.lines, x => { const o = x as Record<string, unknown>; return o && typeof o.t === 'string' ? { t: S(o.t, 200), fam: S(o.fam, 60), eng: S(o.eng, 12), inp: S(o.inp, 400), pn: S(o.pn, 80), qty: N(o.qty) || 1, price: N(o.price) || undefined, cur: S(o.cur, 6) || undefined, note: S(o.note, 300) || undefined } : null }, 200),
    acc: d.acc && typeof d.acc === 'object' ? { fields: N((d.acc as Record<string, unknown>).fields), user: N((d.acc as Record<string, unknown>).user), ae: N((d.acc as Record<string, unknown>).ae) } : undefined }),
  ar: (id, d) => ({ id, agent: AG(d.agent), at: N(d.at), seen: N(d.seen), made: N(d.made), note: S(d.note, 300) }),
  xp: (id, d) => ({ id, agent: AG(d.agent), target: S(d.target, 160), title: S(d.title, 200), href: S(d.href, 300), lang: L(d.lang), at: N(d.at),
    turns: arr(d.turns, x => { const o = x as XTurn; return o && typeof o.t === 'string' ? { r: o.r === 'u' ? 'u' : 'c', t: o.t.slice(0, 12000) } as XTurn : null }, 60),
    page: S(d.page, 12000) || undefined, src: d.src === 'research' ? 'research' : d.src === 'rfq' ? 'rfq' : undefined, status: (['queued', 'working', 'done', 'failed'].includes(String(d.status)) ? d.status : 'queued') as Experience['status'], note: S(d.note, 600) || undefined, upd: S(d.upd, 40) || undefined, doneAt: N(d.doneAt) || undefined, startAt: N(d.startAt) || undefined, tries: N(d.tries) || undefined }),
  up: (id, d) => ({ id, target: S(d.target, 160), agent: AG(d.agent), title: S(d.title, 200), href: S(d.href, 300), lang: L(d.lang), at: N(d.at), v: N(d.v) || 1, live: d.live === true, exp: S(d.exp, 40),
    sec: cleanSec(d.sec), summary: S(d.summary, 1200), changes: arr(d.changes, x => (typeof x === 'string' ? x.slice(0, 400) : null), 20),
    checks: arr(d.checks, x => { const o = (x ?? {}) as Record<string, unknown>; return typeof o.claim === 'string' ? { claim: S(o.claim, 400), res: (['confirmed', 'corrected', 'unverified'].includes(String(o.res)) ? o.res : 'unverified') as 'confirmed', src: S(o.src, 300) } : null }, 30),
    held: arr(d.held, x => (typeof x === 'string' ? x.slice(0, 20) : null), 60), okd: arr(d.okd, x => (typeof x === 'string' ? x.slice(0, 20) : null), 60), why: S(d.why, 300) || undefined }),  mp: cleanProject, mh: cleanHunt, ml: cleanLesson, mb: cleanBrief, ma: cleanAtlas, mc: cleanChapter,
}

function AG(v: unknown): AgentId { return (['og', 'ex', 'tray', 'ae', 'mi'].includes(String(v)) ? v : 'ex') as AgentId }
export function cleanSec(v: unknown): USection {
  const o = (v ?? {}) as Record<string, unknown>
  const strs = (x: unknown, n: number, m: number) => arr(x, y => (typeof y === 'string' && y.trim() ? y.slice(0, n) : null), m)
  const map = (x: unknown, depth: number): UMap | undefined => { const m = (x ?? {}) as Record<string, unknown>; if (typeof m.t !== 'string' || !m.t.trim()) return undefined; const kids = depth < 3 ? arr(m.kids, k => map(k, depth + 1) ?? null, 10) : []; return { t: m.t.slice(0, 120), ...(kids.length ? { kids } : {}) } }
  return {
    title: S(o.title, 200), lead: S(o.lead, 1200), ov: S(o.overview ?? o.ov, 1600) || undefined,
    blocks: arr(o.blocks, x => {
      const b = (x ?? {}) as Record<string, unknown>
      const kind = (['text', 'list', 'steps', 'table', 'callout'].includes(String(b.kind)) ? b.kind : 'text') as UBlock['kind']
      const rows = arr(b.rows, r => (Array.isArray(r) && r.length >= 2 ? [String(r[0]).slice(0, 300), String(r[1]).slice(0, 600)] as [string, string] : null), 30)
      const head = Array.isArray(b.head) && b.head.length >= 2 ? [String(b.head[0]).slice(0, 80), String(b.head[1]).slice(0, 80)] as [string, string] : undefined
      const blk: UBlock = { id: S(b.id, 20) || 'b' + Math.random().toString(36).slice(2, 7), h: S(b.h, 200), kind, ch: S(b.ch, 80) || undefined, after: typeof b.after === 'number' && b.after > 0 && b.after < 40 ? Math.round(b.after) : undefined, chT: S(b.chT, 160) || undefined, text: S(b.text, 4000) || undefined, items: strs(b.items, 800, 20), head, rows, fig: S(b.fig, 60) || undefined, parts: strs(b.parts, 40, 6), look: S(b.look, 300) || undefined, safety: b.safety === true || undefined, refs: strs(b.refs, 200, 6) }
      return blk.text || blk.items?.length || blk.rows?.length ? blk : null
    }, 24),
    pns: arr(o.pns, x => { const p = (x ?? {}) as Record<string, unknown>; return typeof p.pn === 'string' && p.pn ? { pn: p.pn.slice(0, 60), what: S(p.what, 200), st: p.st === 'family' ? 'family' : 'ok', where: S(p.where, 200) || undefined, href: S(p.href, 300) || undefined } as UPn : null }, 40),
    confirm: strs(o.confirm, 200, 30), figs: strs(o.figs, 40, 6), links: strs(o.links, 80, 12), map: map(o.map, 0), refs: strs(o.refs, 300, 20),
  }
}

/* ---------- start: the shared database if Claude grants it, else this browser ---------- */
let started = false
export function startMemory() {
  if (started) return
  started = true
  const local = () => { loadLocal(); emit({ mode: 'local' }); readyResolve() }
  // the shared database can answer late (a phone waking up): show this browser's copy meanwhile, never decide for good
  const slow = setTimeout(() => { if (st.mode === 'loading') local() }, 25000)
  const connect = async (d: DB) => {
    clearTimeout(slow)
    const wasLocal = st.mode === 'local'
    db = d
    if (wasLocal) await carryLocal(d)
    emit({ mode: 'shared', err: undefined })
    readyResolve()
    subscribe()
  }
  getCapability<DB>('db').then(d => {
    if (d) return connect(d)
    clearTimeout(slow)
    if (st.mode === 'loading') local()
    // inside Claude the database can still come late (a phone waking): keep trying for 5 minutes and on return
    let inFrame = true; try { inFrame = window.self !== window.top } catch { /* cross-origin parent: inside Claude */ }
    if (!inFrame) return
    const t0 = Date.now()
    let busy = false
    const retry = async () => {
      if (busy || db) return; busy = true
      const x = await getCapability<DB>('db'); busy = false
      if (x && !db) { clearInterval(iv); document.removeEventListener('visibilitychange', retry); connect(x) }
      else if (Date.now() - t0 > 300000) clearInterval(iv)
    }
    const iv = setInterval(retry, 5000)
    document.addEventListener('visibilitychange', retry)
  })
}
// rows written in this browser while the shared database was not there yet are carried into it (never overwrite)
async function carryLocal(d: DB) {
  for (const k of Object.keys(COL) as Kind[]) {
    if (k === 'res') continue
    for (const row of st[k] as { id: string }[]) {
      try { const ref = d.doc(`${COL[k]}/${row.id}`); const g = await ref.get(); if (!g.exists) await ref.set(JSON.parse(JSON.stringify(row))) } catch { /* keep going */ }
    }
  }
}

function subscribe() {
  const stale = setTimeout(() => emit({ stale: true }), 10000)
  const watch = (k: Kind, q: Query) => q.onSnapshot(s => {
    if (!s.metadata.fromCache) { clearTimeout(stale); if (st.stale) emit({ stale: false }) }
    const rows = s.docs.filter(x => x.exists).map(x => clean[k](x.id, x.data() ?? {}))
    emit({ [k]: rows } as Partial<MemState>)
    if (k === 'res') loadPages(rows as Resource[]).then(rebuild); else if (k === 'qa' || k === 'ag' || k === 'up' || k === 'xp' || k === 'mp') rebuild()
  }, e => { clearTimeout(stale); emit({ err: e.code }) })
  const c = (k: Kind) => db!.collection(COL[k]).orderBy('at', 'desc')
  watch('mr', c('mr').limit(300)); watch('qa', c('qa').limit(1000)); watch('ql', c('ql').limit(500)); watch('res', c('res').limit(300)); watch('inq', c('inq').limit(200)); watch('ag', c('ag').limit(800)); watch('rh', c('rh').limit(400)); watch('ar', c('ar').limit(200)); watch('xp', c('xp').limit(300)); watch('up', c('up').limit(600)); watch('ml', c('ml').limit(600)); watch('mb', c('mb').limit(120))
  // the market register and the hunts hold large records: one answer with all of them grows past what a single
  // read can carry, so they are read page by page (and read again when something new is written or the app returns)
  paged('mp', 20, stale); paged('mh', 8, stale); paged('ma', 2, stale); paged('mc', 6, stale)
}

// one read of a query: waits for the server's answer (a cached answer can be incomplete), at most 10 s
const once = (q: Query) => new Promise<QSnap>((ok, no) => {
  let done = false, cached: QSnap | null = null
  const fin = (s: QSnap) => { if (done) return; done = true; clearTimeout(t); ok(s); setTimeout(() => un(), 0) }
  const t = setTimeout(() => { if (cached) fin(cached); else if (!done) { done = true; no({ code: 'timeout' }); un() } }, 10000)
  const un = q.onSnapshot(s => { if (!s.metadata.fromCache) fin(s); else cached = s }, e => { if (!done) { done = true; clearTimeout(t); no(e) } })
})
const rereaders: (() => void)[] = []
/** read the register, the jobs, the atlas and the chapters again (after a failed read) */
export const reread = () => { if (st.err?.startsWith('read:')) emit({ err: undefined }); rereaders.forEach(f => f()) }
function paged(k: 'mp' | 'mh' | 'ma' | 'mc', size: number, stale: ReturnType<typeof setTimeout>) {
  let busy = false, again = false, timer: ReturnType<typeof setTimeout> | null = null
  const load = async () => {
    if (busy) { again = true; return }
    busy = true
    try {
      const seen = new Map<string, unknown>()
      let last = Infinity
      const add = (s: QSnap) => { let n = 0; for (const d of s.docs) if (d.exists && !seen.has(d.id)) { seen.set(d.id, clean[k](d.id, d.data() ?? {})); n++ } return n }
      const below = (at: number, n: number) => { let q = db!.collection(COL[k]).orderBy('at', 'desc'); if (at !== Infinity) q = q.where('at', '<=', at); return once(q.limit(n)) }
      for (let page = 0; page < 400; page++) {
        const s = await below(last, size)
        const fresh = add(s)
        if (s.docs.length < size) break
        if (fresh) { last = Math.min(...s.docs.map(d => N((d.data() ?? {}).at))); continue }
        // nothing new: the page is one batch of records saved with the same `at` (older records were saved that
        // way). Read that batch in one larger page, then go on strictly below it
        if (s.docs.every(d => N((d.data() ?? {}).at) === last)) add(await below(last, size * 4))
        last = last - 1
      }
      clearTimeout(stale); if (st.stale) emit({ stale: false })
      emit({ got: { ...st.got, [k]: Date.now() }, [k]: [...seen.values()].sort((a, b) => N((b as { at?: number }).at) - N((a as { at?: number }).at)), ...(st.err === 'read:' + k ? { err: undefined } : {}) } as Partial<MemState>)
      if (k === 'mp') rebuild()
    } catch (e) { emit({ err: 'read:' + k + ' ' + ((e as { code?: string })?.code ?? String(e)).slice(0, 80) }) }
    busy = false
    if (again) { again = false; load() }
  }
  const soon = () => { if (timer) clearTimeout(timer); timer = setTimeout(load, 1500) }
  rereaders.push(load)
  load()
  // something new written (by RADAR, the Manager or another device): read again
  db!.collection(COL[k]).orderBy('at', 'desc').limit(3).onSnapshot(() => soon(), () => soon())
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') soon() })
}

async function loadPages(rs: Resource[]) {
  for (const r of rs) {
    if (pages.has(r.id)) continue
    const out: Piece[] = []
    for (let n = 0; n < r.pages; n++) {
      try {
        const s = db ? await db.doc(`${COL.res}/${r.id}/pages/${n}`).get() : null
        const d = db ? (s?.exists ? s.data() : undefined) : JSON.parse(localStorage.getItem(`${LS}page:${r.id}:${n}`) ?? 'null')
        for (const p of arr(d?.pieces, x => { const o = x as Piece; return o && typeof o.t === 'string' ? { h: S(o.h, 120), t: S(o.t, 4000) } : null }, 200)) out.push(p)
      } catch { /* a missing page leaves a gap, not an error */ }
    }
    pages.set(r.id, out)
  }
  for (const id of [...pages.keys()]) if (!rs.some(r => r.id === id)) pages.delete(id)
}

function loadLocal() {
  const get = (k: Kind) => { try { return (JSON.parse(localStorage.getItem(LS + k) ?? '[]') as Record<string, unknown>[]).map(d => clean[k](String(d.id), d)) } catch { return [] } }
  const res = get('res') as Resource[]
  emit({ mr: get('mr') as MCase[], qa: get('qa') as QA[], ql: get('ql') as QuoteLesson[], res, inq: get('inq') as Inquiry[], ag: get('ag') as AgentNote[], rh: get('rh') as RfqRec[], ar: get('ar') as AgentRun[], xp: get('xp') as Experience[], up: get('up') as Update[], mp: get('mp') as MProject[], mh: get('mh') as Hunt[], ml: get('ml') as Lesson[], mb: get('mb') as Brief[], ma: get('ma') as Atlas[], mc: get('mc') as Chapter[] })
  loadPages(res).then(rebuild)
}

/* ---------- writing: one row at a time ---------- */
async function put<K extends Kind>(k: K, row: MemState[K][number]) {
  await ready
  const list = (st[k] as { id: string }[]).filter(x => x.id !== row.id)
  // the register and the jobs are read page by page in order of `at`: two records with the same `at` can make a
  // page boundary repeat itself, so every record gets its own millisecond
  if (k === 'mp' || k === 'mh' || k === 'ma' || k === 'mc') {
    const used = new Set(list.map(x => N((x as { at?: number }).at)))
    let a = N((row as { at?: number }).at); while (used.has(a)) a++
    row = { ...row, at: a }
  }
  emit({ [k]: [row, ...list].sort((a, b) => N((b as { at?: number }).at) - N((a as { at?: number }).at)) } as Partial<MemState>)
  try {
    if (db) await db.doc(`${COL[k]}/${row.id}`).set(JSON.parse(JSON.stringify(row)))
    else localStorage.setItem(LS + k, JSON.stringify(st[k]))
  } catch (e) { emit({ err: (e as { code?: string }).code ?? 'storage' }) }
  if (k === 'qa' || k === 'ag' || k === 'up' || k === 'xp' || k === 'mp') rebuild()
}
async function drop(k: Kind, id: string) {
  await ready
  emit({ [k]: (st[k] as { id: string }[]).filter(x => x.id !== id) } as Partial<MemState>)
  try {
    if (db) await db.doc(`${COL[k]}/${id}`).delete()
    else localStorage.setItem(LS + k, JSON.stringify(st[k]))
  } catch (e) { emit({ err: (e as { code?: string }).code ?? 'storage' }) }
}

/* ---------- learning from questions ---------- */
export const learning = () => { try { return localStorage.getItem(LEARN_KEY) !== 'off' } catch { return true } }
export const setLearning = (on: boolean) => { try { localStorage.setItem(LEARN_KEY, on ? 'on' : 'off') } catch { /* blocked */ } emit({}) }

// Saves an answered question (merging repeats of the same question) and returns its id.
export async function learnQA(x: { place?: string; q: string; a: string; product: string; lang: 'en' | 'ar'; tiers: string[]; sources: Src[] }): Promise<string | null> {
  if (!learning() || !x.a.trim()) return null
  await ready
  const key = qKey(x.q)
  const old = st.qa.find(r => r.product === x.product && (r.place ?? '') === (x.place ?? '') && qKey(r.q) === key)
  const row: QA = { ...(old ?? { up: 0, down: 0, asks: 0 }), id: old?.id ?? 'q' + uid(), q: x.q.slice(0, 400), a: x.a.slice(0, 2400), product: x.product, place: x.place, lang: x.lang, tiers: x.tiers, sources: x.sources.slice(0, 8), at: Date.now(), asks: (old?.asks ?? 0) + 1 }
  await put('qa', row)
  return row.id
}
const voted = (): Record<string, number> => { try { return JSON.parse(localStorage.getItem(VOTED_KEY) ?? '{}') } catch { return {} } }
export const myVote = (id: string) => voted()[id] ?? 0
export async function vote(id: string, v: 1 | -1) {
  const r = st.qa.find(x => x.id === id); if (!r) return
  const was = myVote(id); if (was === v) return
  const row = { ...r, up: r.up + (v === 1 ? 1 : 0) - (was === 1 ? 1 : 0), down: r.down + (v === -1 ? 1 : 0) - (was === -1 ? 1 : 0) }
  try { localStorage.setItem(VOTED_KEY, JSON.stringify({ ...voted(), [id]: v })) } catch { /* blocked */ }
  await put('qa', row)
}
export async function correct(id: string, fix: string) {
  const r = st.qa.find(x => x.id === id); if (!r) return
  await put('qa', { ...r, fix: fix.trim().slice(0, 3000) || undefined, fixAt: fix.trim() ? Date.now() : undefined })
}
export const forgetQA = (id: string) => drop('qa', id).then(rebuild)

// Questions asked here before: the most asked, well rated ones first.
// questions asked on this page only: rows carry the page (place); older rows without one count when they name the page
export function askedBefore(product: string, n = 4, place?: string, name?: string): string[] {
  const here = (r: QA) => !place || r.place === place || (!r.place && !!name && r.q.toLowerCase().includes(name.toLowerCase()))
  return st.qa.filter(r => r.product === product && here(r) && r.up >= r.down).sort((a, b) => b.asks + b.up * 2 - (a.asks + a.up * 2)).slice(0, n).map(r => r.q)
}

/* ---------- learning from quotes and RFQs ---------- */
// The estimator changed an engine input: remember it for similar items.
export async function learnQuoteEdit(item: string, engine: string, field: string, from: string, to: string) {
  if (!learning() || from === to) return
  await ready
  const id = 'l' + hash(qKey(item) + '|' + engine + '|' + field)
  const old = st.ql.find(r => r.id === id)
  if (old && old.to === to) return
  await put('ql', { id, item: item.slice(0, 240), engine, field, from, to, at: Date.now(), times: (old?.times ?? 0) + 1 })
}
export const forgetQuoteLesson = (id: string) => drop('ql', id)

// The lessons most like these items, as lines for the mapping prompt.
export function quoteLessonsFor(text: string, n = 14): string[] {
  const qt = new Set(tokens(text))
  const taught = st.ag.filter(r => r.agent === 'ae' && r.kind === 'lesson' && r.status === 'ok')
    .map(r => ({ r, s: tokens(r.target + ' ' + r.text).filter(w => qt.has(w)).length })).filter(x => x.s >= 1).sort((a, b) => b.s - a.s).slice(0, 10)
    .map(({ r }) => `Approved lesson from the application engineer: ${r.text}${r.engine && r.field && r.value ? ` (${r.engine}: set ${r.field} to ${r.value})` : ''}`)
  return [...taught, ...st.ql.map(r => ({ r, s: tokens(r.item).filter(w => qt.has(w)).length + r.times * 0.3 }))
    .filter(x => x.s >= 1).sort((a, b) => b.s - a.s).slice(0, n)
    .map(({ r }) => `For an item like "${r.item}" (${r.engine}), the estimator changed ${r.field} from ${r.from} to ${r.to}${r.times > 1 ? ` (${r.times} times)` : ''}.`)].slice(0, n + 10)
}
export async function logInquiry(items: { title: string; engine: string }[], lang: 'en' | 'ar') {
  if (!learning() || !items.length) return
  await put('inq', { id: 'i' + uid(), at: Date.now(), lang, items: items.slice(0, 60).map(i => ({ title: i.title.slice(0, 160), engine: i.engine })) })
}
export const forgetInquiry = (id: string) => drop('inq', id)

/* ---------- learning from new resources ---------- */
// Cuts text into pieces of about 1,200 characters on paragraph breaks, each with a heading.
export function cut(text: string): Piece[] {
  const paras = text.replace(/\r/g, '').split(/\n\s*\n|(?=\n#{1,3} )|(?=\n--- )/).map(p => p.trim()).filter(Boolean)
  const out: Piece[] = []
  let buf = ''
  const flush = () => { const t = buf.trim(); if (t) out.push({ h: t.split('\n')[0].replace(/^[#\-\s]+/, '').slice(0, 90), t }); buf = '' }
  for (const p of paras) {
    if (p.length > 1600) { flush(); for (let i = 0; i < p.length; i += 1300) { buf = p.slice(i, i + 1300); flush() } continue }
    if (buf.length + p.length > 1300) flush()
    buf += (buf ? '\n\n' : '') + p
  }
  flush()
  return out
}
export const MAX_RES_CHARS = 600000

export async function addResource(x: { title: string; kind: string; lang: 'en' | 'ar'; text: string; product?: string; summary?: string; facts?: string[]; topics?: string[] }): Promise<string> {
  await ready
  const pieces = cut(x.text.slice(0, MAX_RES_CHARS))
  const id = 'r' + uid()
  const per = 40, n = Math.ceil(pieces.length / per)
  for (let i = 0; i < n; i++) {
    const d = { pieces: pieces.slice(i * per, (i + 1) * per) }
    if (db) await db.doc(`${COL.res}/${id}/pages/${i}`).set(d)
    else localStorage.setItem(`${LS}page:${id}:${i}`, JSON.stringify(d))
  }
  pages.set(id, pieces)
  // the description goes last, so other viewers never see a resource without its pages
  await put('res', { id, title: x.title.slice(0, 160), kind: x.kind, lang: x.lang, at: Date.now(), chars: x.text.length, pages: n, product: x.product, summary: x.summary, facts: x.facts, topics: x.topics })
  rebuild()
  return id
}
export async function updateResource(id: string, p: Partial<Pick<Resource, 'summary' | 'facts' | 'topics' | 'product' | 'title'>>) {
  const r = st.res.find(x => x.id === id); if (!r) return
  await put('res', { ...r, ...p }); rebuild()
}
export const resourceText = (id: string) => (pages.get(id) ?? []).map(p => p.t).join('\n\n')
export async function forgetResource(id: string) {
  const r = st.res.find(x => x.id === id); if (!r) return
  await drop('res', id)
  for (let i = 0; i < r.pages; i++) {
    try { if (db) await db.doc(`${COL.res}/${id}/pages/${i}`).delete(); else localStorage.removeItem(`${LS}page:${id}:${i}`) } catch { /* already gone */ }
  }
  pages.delete(id); rebuild()
}

/* ---------- everything learned → the teacher's first-tier sources ---------- */
function rebuild() {
  const cs: Chunk[] = []
  for (const r of st.res) {
    if (r.summary || r.facts?.length) cs.push({ id: `res-${r.id}-sum`, title: `Added resource: ${r.title} (summary and key facts)`, text: [r.summary, ...(r.facts ?? []).map(f => '- ' + f)].filter(Boolean).join('\n'), product: r.product, lang: r.lang, learned: 'res' })
    ;(pages.get(r.id) ?? []).forEach((p, i) => cs.push({ id: `res-${r.id}-${i}`, title: `Added resource: ${r.title} — ${p.h}`, text: p.t, product: r.product, lang: r.lang, learned: 'res' }))
  }
  for (const r of st.qa) {
    if (r.fix) cs.push({ id: `fix-${r.id}`, title: `Expert correction (trusted, from the team) to the question "${r.q}"`, text: r.fix, product: r.product, lang: r.lang, learned: 'fix' })
    else if (r.up >= r.down && r.tiers.length) cs.push({ id: `qa-${r.id}`, title: `Learned answer to an earlier question "${r.q}"${r.up ? ` (rated helpful ${r.up}×)` : ''}${r.sources.length ? ' — web sources: ' + r.sources.slice(0, 3).map(s => s.url).join(' ') : ''}`, text: r.a, product: r.product, lang: r.lang, learned: 'qa' })
  }
  for (const n of st.ag) if (n.status === 'ok' && n.agent !== 'ae' && n.kind !== 'image')
    cs.push({ id: `ag-${n.id}`, title: `Approved by the team (${n.agent} agent, ${n.kind}): ${n.target}`, text: n.text, product: undefined, lang: 'en', learned: 'fix' })
  // the live agent updates of academy pages (without safety statements still waiting for approval)
  for (const u of st.up) if (u.live) {
    const open = (b: UBlock) => !u.held.includes(b.id) || u.okd.includes(b.id)
    cs.push({ id: `up-${u.id}-0`, title: `Academy page "${u.title}" — updated by the ${u.agent} agent (v${u.v}, approved conversation)`, text: [u.sec.ov && (!u.held.includes('ov') || u.okd.includes('ov')) ? u.sec.ov : '', u.sec.lead, ...u.sec.pns.map(p => `Part number ${p.pn}: ${p.what}${p.where ? ' (' + p.where + ')' : ''}`)].filter(Boolean).join('\n'), lang: u.lang, learned: 'fix' })
    u.sec.blocks.filter(open).forEach((b, i) => cs.push({ id: `up-${u.id}-${i + 1}`, title: `Academy page "${u.title}" (agent update v${u.v}) — ${b.h}`, text: blockText(b), lang: u.lang, learned: 'fix' }))
  }
  // conversations the user approved for the academy
  // the market register (Section 4): what RADAR and the Section Manager hold now, without the user's internal notes
  for (const p of st.mp) if (!p.archived) cs.push({ id: `mp-${p.id}`, title: `Market register (Section 4): ${p.name} — ${p.country}${p.loc ? ', ' + p.loc : ''}`, text: [`Stream ${p.stream}, ${p.field === 'green' ? 'greenfield' : 'brownfield'}, status ${p.status}; lead ${p.lead}, confidence ${p.conf}; verified ${new Date(p.verifiedAt).toISOString().slice(0, 10)}.`, `End user: ${p.endUser || 'not stated'}. EPC: ${p.epc || 'not publicly disclosed'}. Value: ${p.value.text}.`, p.work, `Latest: ${p.latest}`, `Schedule: ${p.schedule}`, `Procurement route: ${p.route}`, `Hazardous-area scope: ${p.haz.join('; ')}`, `Action: ${p.action}`, `Sources: ${p.sources.map(x => x.url).filter(Boolean).slice(0, 4).join(' ')}`].filter(Boolean).join('\n'), lang: 'en', learned: 'res' })
  for (const x of st.xp) cs.push({ id: `xp-${x.id}`, title: `Conversation approved by the user about "${x.title}"`, text: x.turns.map(t => (t.r === 'u' ? 'Q: ' : 'A: ') + t.t).join('\n').slice(0, 6000), lang: x.lang, learned: 'res' })
  setLearned(cs)
}

export const blockText = (b: UBlock) => [b.text, ...(b.items ?? []).map(x => '- ' + x), ...(b.head ? [b.head.join(' | ')] : []), ...(b.rows ?? []).map(r => r.join(' | '))].filter(Boolean).join('\n')

/* ---------- experience and page updates ---------- */
export async function addExperience(x: Omit<Experience, 'id' | 'at' | 'status'>): Promise<string> {
  const id = 'x' + uid()
  await put('xp', { ...x, id, at: Date.now(), status: 'queued' })
  return id
}
export async function setExperience(id: string, p: Partial<Experience>) { const x = st.xp.find(e => e.id === id); if (x) await put('xp', { ...x, ...p }) }
export const forgetExperience = (id: string) => drop('xp', id)
export const liveUpdate = (target: string) => st.up.find(u => u.target === target && u.live)
export const versions = (target: string) => st.up.filter(u => u.target === target).sort((a, b) => b.v - a.v)
export async function addUpdate(u: Omit<Update, 'id' | 'at' | 'v' | 'live'>): Promise<Update> {
  await ready
  const old = versions(u.target)
  for (const o of old) if (o.live) await put('up', { ...o, live: false })
  const row: Update = { ...u, id: 'u' + uid(), at: Date.now(), v: (old[0]?.v ?? 0) + 1, live: true }
  await put('up', row)
  return row
}
// make one version the live one (restore), or none (the original page only)
export async function setLive(target: string, id: string | null) {
  for (const o of versions(target)) { const live = o.id === id; if (o.live !== live) await put('up', { ...o, live }) }
}
export async function approveBlock(id: string, block: string, ok: boolean) {
  const u = st.up.find(x => x.id === id); if (!u) return
  if (ok) await put('up', { ...u, okd: [...new Set([...u.okd, block])] })
  else if (block === 'ov') await put('up', { ...u, sec: { ...u.sec, ov: undefined }, held: u.held.filter(h => h !== block) })
  else await put('up', { ...u, sec: { ...u.sec, blocks: u.sec.blocks.filter(b => b.id !== block) }, held: u.held.filter(h => h !== block) })
}

/* ---------- the agents' notebook ---------- */
export async function addNotes(agent: AgentId, xs: Omit<AgentNote, 'id' | 'agent' | 'status' | 'at'>[]) {
  await ready
  const have = new Set(st.ag.filter(n => n.agent === agent).map(n => qKey(n.text)))
  let made = 0
  for (const x of xs) {
    const k = qKey(x.text); if (!k || have.has(k)) continue // the same proposal twice is noise
    have.add(k); made++
    await put('ag', { ...x, id: 'n' + uid(), agent, status: 'pending', at: Date.now() })
  }
  return made
}
export async function decide(id: string, status: 'ok' | 'no', text?: string) {
  const n = st.ag.find(x => x.id === id); if (!n) return
  await put('ag', { ...n, status, text: text?.trim() ? text.trim().slice(0, 1200) : n.text, decidedAt: Date.now() })
}
export const forgetNote = (id: string) => drop('ag', id)
export async function logRun(agent: AgentId, seen: number, made: number, note: string) { await put('ar', { id: 'a' + uid(), agent, at: Date.now(), seen, made, note: note.slice(0, 300) }) }
export const lastRun = (agent: AgentId) => st.ar.filter(r => r.agent === agent && !r.note.startsWith('research') && !r.note.startsWith('taught')).reduce((m, r) => Math.max(m, r.at), 0)
// the section manager's daily research: when it last ran, and when a page was last researched
export const lastResearch = (agent: AgentId) => st.ar.filter(r => r.agent === agent && r.note.startsWith('research')).reduce((m, r) => Math.max(m, r.at), 0)
export const researchedAt = (agent: AgentId, target: string) => st.ar.filter(r => r.agent === agent && r.note.startsWith('research ' + target + ' ')).reduce((m, r) => Math.max(m, r.at), 0)
export const researchRuns = () => st.ar.filter(r => r.note.startsWith('research')).sort((a, b) => b.at - a.at)
export async function saveRfq(r: Omit<RfqRec, 'id' | 'at'>) { await put('rh', { ...r, id: 'h' + uid(), at: Date.now() }) }
export const forgetRfq = (id: string) => drop('rh', id)
// past lines most like these item titles: the application engineer's experience for this RFQ
export function historyFor(text: string, n = 24): (HistLine & { rec: string; at: number; outcome: string; src: string; date?: string })[] {
  const qt = new Set(tokens(text))
  const all = st.rh.flatMap(r => r.lines.map(l => ({ ...l, rec: r.id, at: r.at, outcome: r.outcome, src: r.src, date: r.date })))
  return all.map(l => ({ l, s: tokens(l.t + ' ' + l.fam + ' ' + l.pn).filter(w => qt.has(w)).length }))
    .filter(x => x.s >= 2).sort((a, b) => b.s - a.s || b.l.at - a.l.at).slice(0, n).map(x => x.l)
}

/* ---------- Section 4: the market register (written only by the market code: RADAR, the Section Manager, the user) ---------- */
export type MarketKind = 'mp' | 'mh' | 'ml' | 'mb' | 'ma' | 'mc'
export const marketPut = <K extends MarketKind>(k: K, row: MemState[K][number]) => put(k, row)
export const marketDrop = (k: MarketKind, id: string) => drop(k, id)
export const memReady = () => ready

const GENERIC = new Set(['manufacturer', 'part', 'number', 'model', 'material', 'text', 'description', 'type', 'nos', 'pcs', 'pieces', 'qty', 'quantity', 'eaton', 'crouse', 'hinds', 'cooper', 'philips', 'appleton'])
/* ---------- MRO / replacement cases (the application engineer's memory) ---------- */
export async function saveCase(c: Omit<MCase, 'id' | 'at'> & { id?: string; at?: number }): Promise<string> {
  const id = c.id ?? 'c' + uid()
  await put('mr', { ...c, id, at: c.at ?? Date.now() } as MCase)
  return id
}
export const forgetCase = (id: string) => drop('mr', id)
/** the kept cases most like a text (an inquiry), for the engineer's prompt and the portal check */
export function casesFor(text: string, n = 6): MCase[] {
  const q = new Set(tokens(text))
  return st.mr.filter(c => c.state !== 'draft')
    .map(c => ({ c, s: [...new Set(tokens(`${c.title} ${c.asked} ${c.installed} ${c.paths.map(p => p.pn + ' ' + p.what).join(' ')} ${(c.xref ?? []).map(x => x.from + ' ' + x.to).join(' ')}`))].filter(w => q.has(w) && !GENERIC.has(w) && w.length >= 4 && !/^\d+$/.test(w)).length }))
    .filter(x => x.s >= 3).sort((a, b) => b.s - a.s).slice(0, n).map(x => x.c)
}
export const casesOf = (target: string) => st.mr.filter(c => (c.target === target || (c.also ?? []).includes(target)) && c.state !== 'draft')
/** competitor part numbers already cross-referenced in kept cases */
export const knownXrefs = () => st.mr.filter(c => c.state !== 'draft').flatMap(c => (c.xref ?? []).map(x => ({ ...x, case: c.id })))
