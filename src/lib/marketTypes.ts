// Section 4, Market Intelligence: what RADAR finds and the Section Manager (HAZEL) keeps. These records are
// filled only by RADAR's web hunts and by the user's own evidence; nothing here is seeded. Every field that
// is not supported by a source says so ("not publicly disclosed", "undisclosed").
export type Stream = 'up' | 'mid' | 'down' | 'marine' | 'power'
export type Field = 'green' | 'brown'
export const TYPES = ['greenfield', 'expansion', 'mro', 'turnaround', 'drilling', 'pipeline', 'integrity', 'led', 'awarded', 'tender', 'eoi', 'feed', 'feasibility', 'future', 'operating'] as const
export type PType = (typeof TYPES)[number]
export const STATUSES = ['feasibility', 'feed', 'eoi', 'prequal', 'tender', 'bid-eval', 'awarded', 'construction', 'commissioning', 'operating', 'planned', 'unconfirmed', 'completed', 'cancelled'] as const
export type MStatus = (typeof STATUSES)[number]
export type Tier = 1 | 2 | 3 | 4 | 0 // 0: the user's own field evidence
export type MSource = { url: string; title: string; tier: Tier; kind: 'primary' | 'corroborative' | 'discovery' | 'user'; date?: string; note?: string }
export type LiSignal = { page: string; date: string; signal: string; project: string; company: string; corroborated: boolean; meaning: string }
export type MChange = { at: number; by: 'radar' | 'manager' | 'user'; what: string }
export type MValue = { amt?: number; cur?: string; basis: 'total' | 'package' | 'undisclosed'; text: string }
export type MProject = {
  id: string; name: string; nameAr?: string; country: string; region?: string; loc: string; lat?: number; lon?: number; prec: 'site' | 'city' | 'region' | 'none'
  to?: { lat: number; lon: number; loc: string } // the other end of a pipeline or line
  stream: Stream; field: Field; types: PType[]; kind: 'project' | 'asset'; work: string
  endUser: string; owner: string; epc: string; subs: string[]; oem: string
  value: MValue; status: MStatus; latest: string; latestDate?: string; schedule: string; route: string
  haz: string[]; products: string[]; competitor: string; contacts: string[]; action: string
  timing: 'immediate' | 'medium' | 'watch'; influence: 'open' | 'limited' | 'closed'; lead: 'hot' | 'normal'; conf: 'high' | 'medium' | 'low'
  basis: { fact: string[]; corrob: string[]; spec: string[] }
  sources: MSource[]; audit: { primary: string; secondary: string; signal: string; verif: string }
  li: LiSignal[]; links: string[]; drydock?: { vessel: string; yard: string; campaign: string }
  internal: string[] // the user's field notes: kept here, never exported to maps, Brainstorm or presentations
  user: string[] // fields the user set from their own evidence
  verifiedAt: number; at: number; history: MChange[]; archived?: boolean; archivedWhy?: string; hunt?: string
  fac?: string // the atlas facility (layer 3) this project belongs to
}
export type EvalPoint = { k: number; ok: 'yes' | 'partial' | 'no'; note: string }
export type Hunt = {
  id: string; at: number; country: string; batch?: string; status: 'queued' | 'working' | 'done' | 'failed'
  startAt?: number; doneAt?: number; tries?: number; note?: string
  found: number; added: number; updated: number; archived: number; downgraded: number; rejected: string[]
  checked: { url: string; title: string; tier: Tier; opened: boolean; useful: boolean }[]
  sweep: Record<string, string>; eval: EvalPoint[]; report: string; li: LiSignal[]; drydock: string[]
  // staged hunt: each stage is saved as soon as it finishes, so a locked screen or a reload resumes, never restarts
  steps?: Record<string, HuntStep>; raw?: string; rawStep?: string; sess?: string; cur?: string
  // which stages this job runs, in order (atlas a:*, the hunt's streams, chapters c:<project id>); absent: a classic hunt
  plan?: string[]; mode?: 'hunt' | 'atlas' | 'chapters'
}
export type HuntStep = { s: 'done' | 'skipped'; at: number; n: number; note?: string; tries?: number }
export type LessonKind = 'epc' | 'contractor' | 'route' | 'delay' | 'package' | 'competitor' | 'partner' | 'source-good' | 'source-bad'
export type Lesson = { id: string; at: number; kind: LessonKind; text: string; country: string; src?: string; hunt?: string }
// The atlas: layers 1 to 3 of the map. One record per country ('OM') and per country stream ('OM-up'): what
// exists there (history, today, the biggest contributors, the government plan and its partners) and the named
// fixed facilities. Written by RADAR from opened sources; checked in code (location inside the country, a source
// for every facility, no people's names). Layer 4, the projects, stays in the register and is the dynamic one.
export type FacStatus = 'operating' | 'construction' | 'planned' | 'mothballed' | 'unknown'
export type Facility = {
  id: string; name: string; nameAr?: string; kind: string; stream: Stream; loc: string; lat?: number; lon?: number; prec: 'site' | 'city' | 'region' | 'none'
  operator: string; owners: string; start: string; capacity: string; status: FacStatus; field: string
  overview: string; detail: string; sources: MSource[]
  setting?: Setting  // onshore, offshore, or both (a link from offshore to shore), as RADAR records it from its sources
  own?: string       // short owner tag for the map, e.g. "BOC · BP · CNPC", taken from operator and owners
}
export type Setting = 'onshore' | 'offshore' | 'both'
export type Contributor = { n: string; role: string; share: string }
export type Partner = { n: string; role: string }
export type Atlas = {
  id: string; at: number; country: string; stream: Stream | 'all'
  overview: string; history: string; today: string; contributors: Contributor[]
  plan: { text: string; horizon: string; targets: string[]; partners: Partner[] }
  facilities: Facility[]; sources: MSource[]; verifiedAt: number; hunt?: string; rejected?: string[]
  // the country's network (kept on the country record): how the facilities connect, and the regions they form
  story?: string; zones?: Zone[]; flows?: Flow[]; netAt?: number; netSources?: MSource[]
}
// one end of a connection: a facility of the atlas, or a named place with coordinates (an export terminal abroad, a power plant)
export type End = { id?: string; name: string; nameAr?: string; lat?: number; lon?: number }
export const FLOW_WHAT = ['crude', 'gas', 'ngl', 'condensate', 'water', 'products', 'lng', 'power'] as const
export type FlowWhat = (typeof FLOW_WHAT)[number]
export type Flow = { from: End; to: End; what: FlowWhat; status: 'existing' | 'construction' | 'planned'; route: string; capacity: string; src: string }
export type Zone = { name: string; nameAr?: string; what: string; ids: string[] }
// The in-depth chapter of one project (doc id = the project id): how it improves the field or stream, set in the
// stream's history, what exists there, who the biggest contributor is, the government plan with its partners.
export type Chapter = {
  id: string; at: number; country: string; stream: Stream; fac?: string
  improve: string; history: string; exists: string; contributors: string; plan: string; partners: string; contribution: string
  sources: MSource[]; conf: 'high' | 'medium' | 'low'; hunt?: string
}
export type Brief = { id: string; at: number; country: string; geo: string; econ: string; sectors: string; risk: 'low' | 'medium' | 'high' | 'severe'; riskWhy: string; news: { t: string; date: string; url: string; effect: string }[]; sources: MSource[] }

/* ---------- cleaning what comes back from the store or the model ---------- */
const S = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : typeof v === 'number' ? String(v).slice(0, n) : '')
const N = (v: unknown) => (typeof v === 'number' && isFinite(v) ? v : typeof v === 'string' && v.trim() && isFinite(+v) ? +v : 0)
const arr = <T,>(v: unknown, f: (x: unknown) => T | null, n: number) => (Array.isArray(v) ? v.map(f).filter((x): x is T => x != null).slice(0, n) : [])
const strs = (v: unknown, n: number, m: number) => arr(v, x => (typeof x === 'string' && x.trim() ? x.trim().slice(0, n) : null), m)
const one = <T extends string>(v: unknown, ok: readonly T[], d: T): T => (ok.includes(String(v) as T) ? (String(v) as T) : d)
const lat = (v: unknown) => { const x = N(v); return x >= -90 && x <= 90 && x !== 0 ? x : undefined }
const lon = (v: unknown) => { const x = N(v); return x >= -180 && x <= 180 && x !== 0 ? x : undefined }
export const httpsUrl = (v: unknown) => { const s = S(v, 500).trim(); return /^https?:\/\/[^\s]+\.[^\s]+/.test(s) ? s.replace(/^http:/, 'https:') : '' }

export function cleanSource(x: unknown): MSource | null {
  const o = (x ?? {}) as Record<string, unknown>
  const kind = one(o.kind, ['primary', 'corroborative', 'discovery', 'user'] as const, 'discovery')
  const url = httpsUrl(o.url)
  if (!url && kind !== 'user') return null
  const t = N(o.tier)
  return { url, title: S(o.title, 200) || url, tier: (kind === 'user' ? 0 : t >= 1 && t <= 4 ? t : 4) as Tier, kind, date: S(o.date, 30) || undefined, note: S(o.note, 300) || undefined }
}
export function cleanLi(x: unknown): LiSignal | null {
  const o = (x ?? {}) as Record<string, unknown>
  if (!S(o.signal, 10)) return null
  return { page: S(o.page, 200), date: S(o.date, 30), signal: S(o.signal, 500), project: S(o.project, 200), company: S(o.company, 120), corroborated: o.corroborated === true, meaning: S(o.meaning, 400) }
}
export function cleanProject(id: string, d: Record<string, unknown>): MProject {
  const v = (d.value ?? {}) as Record<string, unknown>
  const b = (d.basis ?? {}) as Record<string, unknown>
  const a = (d.audit ?? {}) as Record<string, unknown>
  const to = (d.to ?? null) as Record<string, unknown> | null
  const dd = (d.drydock ?? null) as Record<string, unknown> | null
  const tl = to ? lat(to.lat) : undefined, tn = to ? lon(to.lon) : undefined
  return {
    id, name: S(d.name, 240), nameAr: S(d.nameAr ?? d.name_ar, 240).trim() || undefined, country: S(d.country, 8).toUpperCase(), region: S(d.region, 60) || undefined, loc: S(d.loc, 240),
    lat: lat(d.lat), lon: lon(d.lon), prec: one(d.prec, ['site', 'city', 'region', 'none'] as const, 'none'),
    to: to && tl != null && tn != null ? { lat: tl, lon: tn, loc: S(to.loc, 200) } : undefined,
    stream: one(d.stream, ['up', 'mid', 'down', 'marine', 'power'] as const, 'up'), field: one(d.field, ['green', 'brown'] as const, 'brown'),
    types: arr(d.types, x => (TYPES.includes(String(x) as PType) ? String(x) as PType : null), 8), kind: d.kind === 'asset' ? 'asset' : 'project', work: S(d.work, 1200),
    endUser: S(d.endUser, 200), owner: S(d.owner, 200), epc: S(d.epc, 240), subs: strs(d.subs, 160, 12), oem: S(d.oem, 240),
    value: { amt: N(v.amt) || undefined, cur: S(v.cur, 8) || undefined, basis: one(v.basis, ['total', 'package', 'undisclosed'] as const, 'undisclosed'), text: S(v.text, 200) || 'undisclosed' },
    status: one(d.status, STATUSES, 'unconfirmed'), latest: S(d.latest, 1200), latestDate: S(d.latestDate, 30) || undefined, schedule: S(d.schedule, 600), route: S(d.route, 600),
    haz: strs(d.haz, 200, 20), products: strs(d.products, 240, 16), competitor: S(d.competitor, 400), contacts: strs(d.contacts, 200, 12), action: S(d.action, 1500),
    timing: one(d.timing, ['immediate', 'medium', 'watch'] as const, 'watch'), influence: one(d.influence, ['open', 'limited', 'closed'] as const, 'open'),
    lead: d.lead === 'hot' ? 'hot' : 'normal', conf: one(d.conf, ['high', 'medium', 'low'] as const, 'low'),
    basis: { fact: strs(b.fact, 400, 12), corrob: strs(b.corrob, 400, 12), spec: strs(b.spec, 400, 12) },
    sources: arr(d.sources, cleanSource, 16),
    audit: { primary: S(a.primary, 400), secondary: S(a.secondary, 400), signal: S(a.signal, 400), verif: S(a.verif, 400) },
    li: arr(d.li, cleanLi, 10), links: strs(d.links, 40, 12),
    drydock: dd && (S(dd.vessel, 5) || S(dd.yard, 5)) ? { vessel: S(dd.vessel, 200), yard: S(dd.yard, 200), campaign: S(dd.campaign, 400) } : undefined,
    internal: strs(d.internal, 1500, 20), user: strs(d.user, 30, 30),
    verifiedAt: N(d.verifiedAt), at: N(d.at), history: arr(d.history, x => { const o = (x ?? {}) as Record<string, unknown>; return typeof o.what === 'string' ? { at: N(o.at), by: one(o.by, ['radar', 'manager', 'user'] as const, 'manager'), what: S(o.what, 600) } : null }, 60),
    archived: d.archived === true || undefined, archivedWhy: S(d.archivedWhy, 400) || undefined, hunt: S(d.hunt, 40) || undefined, fac: S(d.fac, 40) || undefined,
  }
}
export function cleanHunt(id: string, d: Record<string, unknown>): Hunt {
  const sw = (d.sweep ?? {}) as Record<string, unknown>
  return {
    id, at: N(d.at), country: S(d.country, 8), batch: S(d.batch, 40) || undefined, status: one(d.status, ['queued', 'working', 'done', 'failed'] as const, 'queued'),
    startAt: N(d.startAt) || undefined, doneAt: N(d.doneAt) || undefined, tries: N(d.tries) || undefined, note: S(d.note, 600) || undefined,
    found: N(d.found), added: N(d.added), updated: N(d.updated), archived: N(d.archived), downgraded: N(d.downgraded), rejected: strs(d.rejected, 300, 60),
    checked: arr(d.checked, x => { const o = (x ?? {}) as Record<string, unknown>; const url = httpsUrl(o.url); const t = N(o.tier); return url ? { url, title: S(o.title, 200), tier: (t >= 1 && t <= 4 ? t : 4) as Tier, opened: o.opened === true, useful: o.useful === true } : null }, 160),
    sweep: Object.fromEntries(Object.entries(sw).slice(0, 20).map(([k, v]) => [k.slice(0, 20), S(v, 300)])),
    eval: arr(d.eval, x => { const o = (x ?? {}) as Record<string, unknown>; const k = N(o.k); return k >= 1 && k <= 17 ? { k, ok: one(o.ok, ['yes', 'partial', 'no'] as const, 'no'), note: S(o.note, 300) } : null }, 17),
    report: S(d.report, 6000), li: arr(d.li, cleanLi, 60), drydock: strs(d.drydock, 400, 40),
    steps: Object.fromEntries(Object.entries((d.steps ?? {}) as Record<string, unknown>).slice(0, 80).map(([k, v]) => { const o = (v ?? {}) as Record<string, unknown>; return [k.slice(0, 24), { s: one(o.s, ['done', 'skipped'] as const, 'skipped'), at: N(o.at), n: N(o.n), note: S(o.note, 300) || undefined, tries: N(o.tries) || undefined }] })),
    raw: S(d.raw, 90000) || undefined, rawStep: S(d.rawStep, 24) || undefined, sess: S(d.sess, 40) || undefined, cur: S(d.cur, 24) || undefined,
    plan: Array.isArray(d.plan) ? strs(d.plan, 24, 80) : undefined, mode: d.mode === 'atlas' || d.mode === 'chapters' || d.mode === 'hunt' ? d.mode : undefined,
  }
}
export function cleanLesson(id: string, d: Record<string, unknown>): Lesson {
  return { id, at: N(d.at), kind: one(d.kind, ['epc', 'contractor', 'route', 'delay', 'package', 'competitor', 'partner', 'source-good', 'source-bad'] as const, 'route'), text: S(d.text, 600), country: S(d.country, 8), src: S(d.src, 400) || undefined, hunt: S(d.hunt, 40) || undefined }
}
export function cleanBrief(id: string, d: Record<string, unknown>): Brief {
  return {
    id, at: N(d.at), country: S(d.country, 8) || id, geo: S(d.geo, 1500), econ: S(d.econ, 1200), sectors: S(d.sectors, 1500),
    risk: one(d.risk, ['low', 'medium', 'high', 'severe'] as const, 'medium'), riskWhy: S(d.riskWhy, 600),
    news: arr(d.news, x => { const o = (x ?? {}) as Record<string, unknown>; return S(o.t, 5) ? { t: S(o.t, 300), date: S(o.date, 30), url: httpsUrl(o.url), effect: S(o.effect, 400) } : null }, 8),
    sources: arr(d.sources, cleanSource, 10),
  }
}

const STREAMS_ = ['up', 'mid', 'down', 'marine', 'power'] as const
export function cleanFacility(x: unknown, st: Stream): Facility | null {
  const o = (x ?? {}) as Record<string, unknown>
  const name = S(o.name, 200).trim(); if (!name) return null
  return {
    id: S(o.id, 40) || '', name, nameAr: S(o.nameAr ?? o.name_ar, 200).trim() || undefined, kind: S(o.kind, 80), stream: one(o.stream, STREAMS_, st), loc: S(o.loc, 240), lat: lat(o.lat), lon: lon(o.lon),
    prec: one(o.prec, ['site', 'city', 'region', 'none'] as const, 'none'), operator: S(o.operator, 200), owners: S(o.owners, 300), start: S(o.start, 60),
    capacity: S(o.capacity, 200), status: one(o.status, ['operating', 'construction', 'planned', 'mothballed', 'unknown'] as const, 'unknown'), field: S(o.field, 160),
    overview: S(o.overview, 800), detail: S(o.detail, 3000), sources: arr(o.sources, cleanSource, 6),
    setting: o.setting === 'onshore' || o.setting === 'offshore' || o.setting === 'both' ? o.setting : undefined,
    own: S(o.own ?? o.owner_short, 60).trim() || undefined,
  }
}
export function cleanAtlas(id: string, d: Record<string, unknown>): Atlas {
  const pl = (d.plan ?? {}) as Record<string, unknown>
  const stream = d.stream === 'all' ? 'all' : one(d.stream, STREAMS_, 'up')
  return {
    id, at: N(d.at), country: S(d.country, 8).toUpperCase(), stream,
    overview: S(d.overview, 1500), history: S(d.history, 4000), today: S(d.today, 3000),
    contributors: arr(d.contributors, x => { const o = (x ?? {}) as Record<string, unknown>; return S(o.n, 3) ? { n: S(o.n, 160), role: S(o.role, 300), share: S(o.share, 120) } : null }, 10),
    plan: { text: S(pl.text, 3000), horizon: S(pl.horizon, 80), targets: strs(pl.targets, 300, 10), partners: arr(pl.partners, x => { const o = (x ?? {}) as Record<string, unknown>; return S(o.n, 2) ? { n: S(o.n, 160), role: S(o.role, 300) } : null }, 16) },
    facilities: arr(d.facilities, x => { const f = cleanFacility(x, stream === 'all' ? 'up' : stream); return f && f.id ? f : null }, 30),
    sources: arr(d.sources, cleanSource, 16), verifiedAt: N(d.verifiedAt), hunt: S(d.hunt, 40) || undefined, rejected: Array.isArray(d.rejected) ? strs(d.rejected, 300, 20) : undefined,
    story: S(d.story, 5000) || undefined, zones: Array.isArray(d.zones) ? arr(d.zones, cleanZone, 14) : undefined, flows: Array.isArray(d.flows) ? arr(d.flows, cleanFlow, 70) : undefined,
    netAt: N(d.netAt) || undefined, netSources: Array.isArray(d.netSources) ? arr(d.netSources, cleanSource, 16) : undefined,
  }
}
export function cleanEnd(x: unknown): End | null {
  const o = (x ?? {}) as Record<string, unknown>
  const id = S(o.id, 60).trim(), name = S(o.name, 160).trim()
  if (!id && !name) return null
  return { id: id || undefined, name: name || id, nameAr: S(o.nameAr ?? o.name_ar, 160).trim() || undefined, lat: lat(o.lat), lon: lon(o.lon) }
}
export function cleanFlow(x: unknown): Flow | null {
  const o = (x ?? {}) as Record<string, unknown>
  const from = cleanEnd(o.from), to = cleanEnd(o.to)
  if (!from || !to) return null
  return { from, to, what: one(String(o.what ?? '').toLowerCase(), FLOW_WHAT, 'crude'), status: one(o.status, ['existing', 'construction', 'planned'] as const, 'existing'), route: S(o.route, 160), capacity: S(o.capacity, 120), src: httpsUrl(o.src) }
}
export function cleanZone(x: unknown): Zone | null {
  const o = (x ?? {}) as Record<string, unknown>
  return S(o.name, 2) ? { name: S(o.name, 80), nameAr: S(o.nameAr ?? o.name_ar, 80).trim() || undefined, what: S(o.what, 300), ids: strs(o.ids, 60, 30) } : null
}
export function cleanChapter(id: string, d: Record<string, unknown>): Chapter {
  return {
    id, at: N(d.at), country: S(d.country, 8).toUpperCase(), stream: one(d.stream, STREAMS_, 'up'), fac: S(d.fac, 40) || undefined,
    improve: S(d.improve, 3000), history: S(d.history, 2500), exists: S(d.exists, 2500), contributors: S(d.contributors, 1500), plan: S(d.plan, 2500), partners: S(d.partners, 1500), contribution: S(d.contribution, 2500),
    sources: arr(d.sources, cleanSource, 12), conf: one(d.conf, ['high', 'medium', 'low'] as const, 'low'), hunt: S(d.hunt, 40) || undefined,
  }
}

// the name to show: the Arabic (official) name in Arabic when the record has one, otherwise the name as recorded
// a map label: the name without its bracketed aside or 'with …' tail, cut to a readable length
export const shortNm = (t: string, max = 30) => { const a = t.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+(with|and its)\s.*$/i, '').trim() || t; if (a.length <= max) return a; const cut = a.slice(0, max); const sp = cut.lastIndexOf(' '); return (sp > max * 0.5 ? cut.slice(0, sp) : cut).trimEnd() + '…' }
export const nm = (x: { name: string; nameAr?: string } | undefined, ar: boolean) => (x ? (ar && x.nameAr ? x.nameAr : x.name) : '')
