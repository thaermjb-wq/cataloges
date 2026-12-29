// The owner's 18-question structure for a product page (an Ex product type, a group, a product, the cable tray
// system, a tray line or family). Every answer comes from what the academy already holds: the type's engineering
// overview and characteristics (content/eng), the facility register (which units carry the item, where, in which
// zone, how many) and the page's own In depth chapters. Nothing is estimated beyond the register's typical counts.
import { FACILITIES, ITEMS, LOC_TX, ZONE_TX, skidCount, type It } from './facilities'
import { CHARS, type EType } from './eng'
import type { DeepChapter, Tx } from './deep'
import { QS, type QK } from './structure'
import type { QAns } from './facStruct'

const tx = (en: string, ar: string): Tx => [en, ar]
export const TYPE_ITEMS: Record<string, It[]> = {
  light: ['light', 'flood', 'emlt'], jb: ['jb', 'ijb'], lcs: ['lcs', 'esd', 'cs'], db: ['db', 'ldb'], cprot: ['db', 'ldb'],
  plug: ['sock'], gland: ['gland'], acc: ['jb', 'db'], tray: ['tray'],
}
// which chapter titles answer which question (by their words)
const QRX: Partial<Record<QK, RegExp>> = {
  why: /\bwhy\b|purpose|what (it|they) (is|are|do)|لماذا|الغرض/i, hist: /histor|evolv|develop|تاريخ|تطور/i,
  parts: /construct|anatomy|parts|components|inside|made|build|مكونات|البناء|أجزاء/i, works: /how .*works?|principle|protect(ion)? (method|concept)|مبدأ|كيف تعمل/i,
  interact: /system|connect|integrat|segregat|bond|earth|ربط|تأريض/i, where: /where|locat|route|rack|أين|موقع/i,
  install: /install|mount|fix|support|span|glands?|entr(y|ies)|تركيب|تثبيت/i, zones: /zone|hazard|ex\b|atex|iecex|certif|marking|المنطق|الشهاد/i,
  specs: /select|spec|load|size|material|finish|temperature|ip\b|corros|اختيار|مواصفات|حمل|مقاس/i, newtech: /new|led|digital|smart|future|trend|جديد|ذكي/i,
  size: /quantit|take.?off|inquir|rfq|estimat|كميات|طلب/i,
}

export function prodAns({ ty, items, chapters = [], name, line }: { ty: EType | null; items?: It[]; chapters?: DeepChapter[]; name: Tx; line?: Tx[] }): QAns[] {
  const its = items ?? (ty ? TYPE_ITEMS[ty.id] ?? [] : [])
  // the register: every unit of every facility that carries one of these items
  const uses = FACILITIES.flatMap(f => f.skids.map(s => ({ f, s, n: its.reduce((a, k) => a + (s.items[k] ?? 0), 0) * skidCount(s) }))).filter(u => u.n > 0)
  const byFac = FACILITIES.map(f => ({ f, n: uses.filter(u => u.f === f).reduce((a, u) => a + u.n, 0) })).filter(x => x.n > 0).sort((a, b) => b.n - a.n)
  const chars = (ty?.chars ?? []).map(id => CHARS[id]).filter(Boolean)
  const itN = (ar: boolean) => its.map(k => ITEMS[k].n[ar ? 1 : 0]).join(ar ? '، ' : ', ')
  const count = (pick: (u: (typeof uses)[number]) => string) => { const m = new Map<string, number>(); uses.forEach(u => m.set(pick(u), (m.get(pick(u)) ?? 0) + u.n)); return [...m] }
  const chs = (k: QK) => { const rx = QRX[k]; return rx ? chapters.filter(c => rx.test(c.t[0]) || rx.test(c.t[1])).slice(0, 2).map(c => c.id) : [] }
  const lead = (k: QK) => chs(k).slice(0, 1).map(id => chapters.find(c => c.id === id)!.lead)
  const A: Record<QK, Tx[]> = {
    why: ty ? [ty.purpose, ty.problem] : lead('why'),
    found: [...(ty ? [ty.application] : []), ...(byFac.length ? [tx(`In the academy's ${FACILITIES.length} facilities it is used in ${byFac.length}: ${byFac.map(x => x.f.n[0]).join(', ')}.`, `في منشآت الأكاديمية الـ${FACILITIES.length} يُستخدم في ${byFac.length}: ${byFac.map(x => x.f.n[1]).join('، ')}.`)] : [])],
    hist: lead('hist'),
    parts: ty ? [ty.construction] : lead('parts'),
    works: ty ? [ty.principle] : lead('works'),
    interact: ty ? [ty.integration] : lead('interact'),
    links: chars.slice(0, 4).map(c => tx(`${c.n[0]}: ${c.affects[0]}`, `${c.n[1]}: ${c.affects[1]}`)),
    units: uses.length ? [tx(`Units that carry ${itN(false)} (typical counts): ${[...uses].sort((a, b) => b.n - a.n).slice(0, 8).map(u => `${u.s.n[0]} at the ${u.f.n[0]} (${u.n})`).join('; ')}.`,
      `الوحدات التي تحمل ${itN(true)} (أعداد نموذجية): ${[...uses].sort((a, b) => b.n - a.n).slice(0, 8).map(u => `${u.s.n[1]} في ${u.f.n[1]} (${u.n})`).join('؛ ')}.`)] : [],
    inout: uses.length ? [tx(count(u => u.s.loc).map(([l, n]) => `${LOC_TX[l as keyof typeof LOC_TX][0]}: ${n}`).join(' · ') + ' (typical counts across the register).',
      count(u => u.s.loc).map(([l, n]) => `${LOC_TX[l as keyof typeof LOC_TX][1]}: ${n}`).join(' · ') + ' (أعداد نموذجية في السجل).')] : [],
    where: [...lead('where'), ...(uses.length ? [tx(`By area: ${count(u => u.s.zone).map(([z, n]) => `${ZONE_TX[z as keyof typeof ZONE_TX][0]} ${n}`).join(', ')}.`, `حسب المنطقة: ${count(u => u.s.zone).map(([z, n]) => `${ZONE_TX[z as keyof typeof ZONE_TX][1]} ${n}`).join('، ')}.`)] : [])],
    serves: its.map(k => ITEMS[k].d),
    prods: [...(ty ? [ty.variations] : []), ...(line?.length ? [tx(line.map(x => x[0]).join(', '), line.map(x => x[1]).join('، '))] : [])],
    whyprod: chars.slice(0, 5).map(c => tx(`${c.n[0]}: ${c.chall[0]}`, `${c.n[1]}: ${c.chall[1]}`)),
    install: lead('install'),
    zones: [...(ty ? [ty.exreq] : []), ...its.filter(k => ITEMS[k].ex).map(k => tx(`${ITEMS[k].n[0]}: typically ${ITEMS[k].ex}.`, `${ITEMS[k].n[1]}: نموذجيًا ${ITEMS[k].ex}.`))],
    specs: chars.slice(0, 5).map(c => tx(`${c.n[0]}: ${c.crit[0]}`, `${c.n[1]}: ${c.crit[1]}`)),
    newtech: lead('newtech'),
    size: byFac.length ? [tx(`Typical count per facility, from the academy register: ${byFac.map(x => `${x.f.n[0]} ${x.n}`).join(', ')}. The logic: count per unit × number of units; the project's drawings give the real quantity.`,
      `العدد النموذجي لكل منشأة من سجل الأكاديمية: ${byFac.map(x => `${x.f.n[1]} ${x.n}`).join('، ')}. المنطق: العدد لكل وحدة × عدد الوحدات؛ ومخططات المشروع تعطي الكمية الفعلية.`)] : [],
  }
  void name
  // each characteristic's drawing sits with the explanation of how products are chosen, the first ones with why
  const withFig = chars.filter(c => c.fig)
  const F: Partial<Record<QK, typeof withFig>> = { whyprod: withFig.slice(0, 2), specs: withFig.slice(2, 5) }
  return QS.map(({ k }) => ({ k, text: A[k].filter(x => x && x[0]), chs: chs(k), figs: F[k]?.map(c => ({ f: c.fig!, look: c.n })) }))
}
