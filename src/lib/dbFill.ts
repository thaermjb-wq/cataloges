// Distribution-board design from the circuits of an inquiry, using only the manufacturer's tables in the
// private size register: GHG 622 encapsulated MCB order code GHG 622 XXXX R0YYY (XXXX = poles + contact
// option, YYY = characteristic, rated current and breaking capacity), module widths per module size, and
// mounting areas of 213 mm per GHG 600 enclosure size. Nothing is interpolated: a rating or option that is
// not in the catalogue table fails, and every item without a catalogue order number says "confirm".
import type { SizeFam, SizeRow } from './sizes'
import { glandFor, type FillReq } from './gboxFill'

export type Curve = 'B' | 'C' | 'K' | 'Z'
export type Aux = 'none' | '1NO' | '1NC' | '1CO' | 'sig'
export type Icn = '6' | '10' | '15/25'
export type Circuit = { qty: number; poles: 1 | 2 | 3 | 4; amps: string; curve: Curve; aux: Aux; od?: number }
export type DbReq = { icn: Icn; inc: 'none' | 'switch' | 'fuse'; circuits: Circuit[]; inOd?: number; gland: 'plastic' | 'metal'; minT?: number }
export type DbCat = {
  mcb: Record<string, Record<string, Partial<Record<Curve, [string, number | null, number | null]>>>>
  xxxx: Record<Aux, Record<string, string>>
  mod: Record<string, number>; area: { w: number; h: number }; area1: number; src: string; tech: string; incomer: string
}
export type Mod = { pn: string; size: number; w: number; loss: number | null; fuse: number | null; c: Circuit; line: number }
export type DbRow = { w: number; used: number; mods: Mod[]; inc?: boolean; full?: number }
export type DbCheck = { k: 'mcb' | 'areas' | 'heat' | 'glands'; ok: boolean; eto?: boolean; msg: string }
export type DbVerdict = { row: SizeRow; status: 'ok' | 'eto' | 'fail'; checks: DbCheck[]; rows: DbRow[]; mods: Mod[]; loss: number; glands: { pn?: string; thread?: string; why: string; od?: number; inc?: boolean; line?: number }[] }

export const AUX: Aux[] = ['none', '1NO', '1NC', '1CO', 'sig']
export const CURVES: Curve[] = ['B', 'C', 'K', 'Z']
export const defaultDb = (): DbReq => ({ icn: '10', inc: 'none', gland: 'plastic', circuits: [{ qty: 6, poles: 1, amps: '16', curve: 'C', aux: 'none', od: 12 }] })
export const ratings = (cat: DbCat, icn: Icn, curve: Curve) => Object.entries(cat.mcb[icn] ?? {}).filter(([, v]) => v[curve]).map(([a]) => a).sort((a, b) => +a - +b)

// mounting areas of a GHG 600 size, read from the register's capacity text ("2 mounting areas 213 mm")
export function areasOf(r: SizeRow): { n: number; w: number } {
  const m = (r.cap ?? '').match(/(\d+) mounting areas? (\d+) mm/)
  return m ? { n: +m[1], w: +m[2] } : { n: 1, w: 213 }
}

// one circuit line -> its module (order code, width, loss) or the reason it is not in the tables
export function modFor(cat: DbCat, icn: Icn, c: Circuit): { pn?: string; size?: number; w?: number; loss?: number | null; fuse?: number | null; why: string } {
  const y = cat.mcb[icn]?.[c.amps]?.[c.curve]
  if (!y) return { why: `${c.curve} ${c.amps} A is not listed for Icn ${icn} kA` }
  const x = cat.xxxx[c.aux]?.[String(c.poles)]
  if (!x) return { why: `contact option ${c.aux} is not listed for a ${c.poles}-pole MCB` }
  const size = +x[0]
  return { pn: `GHG 622 ${x} R0${y[0]}`, size, w: cat.mod[String(size)], loss: y[1], fuse: y[2], why: `XXXX ${x} (module size ${size}), YYY ${y[0]}` }
}

// The catalogue gives modules per 213 mm area as counts: 6 x size 1, 4 x size 2, 3 x size 3, 2 x size 4
// (their nominal widths add up to 212-216 mm). So an area is 12 units: size 1 = 2, size 2 = 3, size 3 = 4,
// size 4 = 6; the 106 mm area of enclosure size 1 is 6 units (one size-4 module).
export const UNITS: Record<number, number> = { 1: 2, 2: 3, 3: 4, 4: 6 }
export const capOf = (areaW: number) => (areaW >= 213 ? 12 : Math.floor((areaW / 213) * 12 + 1e-6))
// first-fit decreasing into mounting areas; an incomer (main switch / NH 00 fuse) takes one whole area
export function pack(mods: Mod[], areaW: number, inc: boolean): DbRow[] {
  const cap = capOf(areaW)
  const rows: (DbRow & { u: number })[] = inc ? [{ w: areaW, used: areaW, mods: [], inc: true, u: cap }] : []
  for (const m of [...mods].sort((a, b) => b.size - a.size || a.line - b.line)) {
    const u = UNITS[m.size], r = rows.find(x => !x.inc && x.u + u <= cap)
    if (r) { r.mods.push(m); r.used += m.w; r.u += u } else rows.push({ w: areaW, used: m.w, mods: [m], u })
  }
  return rows.map(({ u, ...x }) => ({ ...x, full: u / cap }))
}

export function judgeDb(f: SizeFam, r: SizeRow, req: DbReq): DbVerdict {
  const cat = f.dbcat as DbCat
  const checks: DbCheck[] = []
  const mods: Mod[] = [], bad: string[] = []
  req.circuits.forEach((c, i) => {
    const m = modFor(cat, req.icn, c)
    if (!m.pn) { bad.push(`line ${i + 1}: ${m.why}`); return }
    for (let k = 0; k < c.qty; k++) mods.push({ pn: m.pn, size: m.size!, w: m.w!, loss: m.loss ?? null, fuse: m.fuse ?? null, c, line: i })
  })
  checks.push({ k: 'mcb', ok: !bad.length, msg: bad.length ? bad.join('; ') : `${mods.length} MCBs, all in the GHG 622 tables` })
  const a = areasOf(r)
  // size 1 has one 106 mm area: no room for a 213 mm incomer
  const rows = pack(mods, a.w, req.inc !== 'none' && a.w >= cat.area.w)
  const incOk = req.inc === 'none' || a.w >= cat.area.w
  const fits = incOk && rows.length <= a.n
  const used = rows.reduce((s, x) => s + x.used, 0)
  checks.push({ k: 'areas', ok: fits, msg: !incOk ? `the incomer needs a full ${cat.area.w} mm area; this size has ${a.w} mm` : `${rows.length} of ${a.n} area${a.n > 1 ? 's' : ''} × ${a.w} mm (${Math.round(used)} mm of modules; catalogue counts 6 / 4 / 3 / 2 per area)` })
  const loss = mods.reduce((s, m) => s + (m.loss ?? 0) * m.c.poles, 0)
  const unknown = mods.some(m => m.loss == null)
  checks.push({ k: 'heat', ok: true, eto: true, msg: `${loss.toFixed(1)} W from the MCBs at rated current${unknown ? ' (some losses not listed)' : ''}; the enclosure's permitted loss is not on these pages: Eaton heat check` })
  // glands: one per outgoing circuit cable plus the incoming cable; bottom face
  const fr = { gland: req.gland, minT: req.minT, lines: [], faces: ['Y'], wpt: 1, tc: 'T6', amb: 40 } as FillReq
  const glands: DbVerdict['glands'] = []
  let noOd = 0
  req.circuits.forEach((c, i) => { for (let k = 0; k < c.qty; k++) if (c.od) glands.push({ ...glandFor(f.glandcat, fr, { qty: 1, cores: c.poles + 1, cs: '2.5', amps: +c.amps, od: c.od }), od: c.od, line: i }); else noOd++ })
  if (req.inOd) glands.push({ ...glandFor(f.glandcat, fr, { qty: 1, cores: 5, cs: '16', amps: 40, od: req.inOd }), od: req.inOd, inc: true })
  const noG = glands.filter(g => !g.pn)
  checks.push({ k: 'glands', ok: !noG.length, eto: true, msg: noG.length ? `${noG.length} cable${noG.length > 1 ? 's' : ''} without a listed gland: ${noG[0].why}` : `${glands.length} glands${noOd ? ` (+${noOd} cables without an OD: no gland chosen)` : ''}; entries per face for GHG 600 are not tabulated here: drilling to confirm` })
  const status = checks.some(c => !c.ok) ? 'fail' : 'eto'
  return { row: r, status, checks, rows, mods, loss, glands }
}

export function judgeDbAll(f: SizeFam, req: DbReq): { all: DbVerdict[]; best: DbVerdict | null } {
  const all = f.sizes.map(r => judgeDb(f, r, req))
  return { all, best: all.find(v => v.status !== 'fail') ?? null }
}

export type DbLine = { pn: string; desc: string; qty: number; status: 'cat' | 'confirm'; src: string; why: string }
const AUXT = { none: 'no additional contact', '1NO': '1 NO aux. contact', '1NC': '1 NC aux. contact', '1CO': '1 C/O aux. contact', sig: '1 C/O signal (trip) contact' }
const AUXA = { none: 'بدون تلامس إضافي', '1NO': 'تلامس مساعد 1 NO', '1NC': 'تلامس مساعد 1 NC', '1CO': 'تلامس مساعد 1 C/O', sig: 'تلامس إشارة (فصل) 1 C/O' }
export function designDb(f: SizeFam, r: SizeRow, req: DbReq, v: DbVerdict, lang: 'en' | 'ar' = 'en'): DbLine[] {
  const A = lang === 'ar', cat = f.dbcat as DbCat, out: DbLine[] = []
  const src62 = 'GHG 62 catalogue 2.6.21 / 2.6.22'
  // enclosure: the raised cover (210 mm deep) is the catalogue's variant for a main switch
  const raised = r.pns.find(p => /raised cover/.test(p))
  const encPn = req.inc === 'switch' ? raised : r.pns[0]
  out.push({ pn: (encPn ?? r.pns[0] ?? r.id).replace(/ \(.*\)$/, ''), qty: 1, status: req.inc === 'switch' && !raised ? 'confirm' : 'cat', src: `${f.dsrc.replace(/\.pdf$/, '')} p. 2`,
    desc: A ? `${f.name}: ${r.id}، ${r.w} × ${r.h} × ${req.inc === 'switch' && raised ? 210 : r.d} مم، ${r.cap}` : `${f.name}: ${r.id}, ${r.w} × ${r.h} × ${req.inc === 'switch' && raised ? 210 : r.d} mm, ${r.cap}`,
    why: req.inc === 'switch' ? (raised ? (A ? 'غطاء مرتفع لمفتاح رئيسي (عمق 210 مم)' : 'raised cover for a main switch (210 mm deep)') : (A ? 'لا يوجد غطاء مرتفع مدرج لهذا المقاس' : 'no raised-cover order number listed for this size')) : '' })
  if (req.inc !== 'none') out.push({ pn: req.inc === 'switch' ? 'Main switch 40 A 4-pole' : 'NH 00 main fuse', qty: 1, status: 'confirm', src: 'GHG 62 catalogue 2.6.19', desc: A ? 'وحدة الدخل: تشغل مساحة تركيب كاملة' : 'Incomer: takes one whole mounting area', why: cat.incomer })
  const by = new Map<string, { m: Mod; n: number }>()
  v.mods.forEach(m => { const e = by.get(m.pn); if (e) e.n++; else by.set(m.pn, { m, n: 1 }) })
  for (const { m, n } of by.values()) out.push({ pn: m.pn, qty: n, status: 'cat', src: src62,
    desc: A ? `قاطع مغلف Ex de ‏${m.c.poles} قطب، منحنى ${m.c.curve} ‏${m.c.amps} أمبير، Icn ‏${req.icn} kA، ${AUXA[m.c.aux]}؛ وحدة مقاس ${m.size} (${m.w} مم)`
      : `Encapsulated Ex de MCB ${m.c.poles}-pole, characteristic ${m.c.curve} ${m.c.amps} A, Icn ${req.icn} kA, ${AUXT[m.c.aux]}; module size ${m.size} (${m.w} mm)`,
    why: `${m.loss != null ? `${m.loss} W/pole` : ''}${m.fuse ? ` · ${A ? 'مصهر احتياطي أقصى' : 'max. back-up fuse'} ${m.fuse} A gL` : ''}` })
  // glands grouped by order number
  const g = new Map<string, { n: number; th?: string }>()
  v.glands.forEach(x => { const k = x.pn ?? `${x.thread ?? '?'} (${x.why})`; const e = g.get(k); if (e) e.n++; else g.set(k, { n: 1, th: x.thread }) })
  const gsrc = req.gland === 'metal' ? f.glandcat?.ade_src ?? '' : f.glandcat?.ghg960_src ?? ''
  for (const [k, e] of g) out.push({ pn: k, qty: e.n, status: /\(/.test(k) ? 'confirm' : 'cat', src: gsrc.replace(/^crouse-hinds-|\.pdf/g, ''),
    desc: A ? `جلند ${req.gland === 'metal' ? 'معدني Capri ADE' : 'بلاستيكي GHG 960'} ${e.th ?? ''}` : `${req.gland === 'metal' ? 'Capri ADE metal' : 'GHG 960 plastic'} cable gland ${e.th ?? ''}`, why: A ? 'في الوجه السفلي؛ مواضع الثقب تؤكد' : 'bottom face; drilling positions to confirm' })
  if (req.gland === 'metal') {
    const th = new Map<string, number>(); v.glands.forEach(x => x.thread && th.set(x.thread, (th.get(x.thread) ?? 0) + 1))
    for (const [t, n] of th) {
      const ln = f.glandcat?.locknut[t]; if (ln) out.push({ pn: ln, qty: n, status: 'cat', src: f.glandcat!.acc_src.replace(/^crouse-hinds-/, ''), desc: A ? `صامولة قفل ${t}` : `Locknut ${t}`, why: '' })
    }
  }
  const nOut = v.mods.reduce((s, m) => s + m.c.poles, 0)
  out.push({ pn: 'Ex e terminals (outgoing)', qty: nOut, status: 'confirm', src: '—', desc: A ? 'أطراف Ex e للدوائر الخارجة: طرف لكل قطب؛ أطراف N حسب النظام' : 'Ex e terminals for the outgoing circuits: one per pole; N terminals per the earthing system', why: A ? 'رقم الطلب والمقاس يؤكدان' : 'order number and size to confirm' })
  out.push({ pn: 'PE terminals', qty: v.mods.length + (req.inc !== 'none' || req.inOd ? 1 : 0), status: 'confirm', src: '—', desc: A ? 'طرف أرضي لكل دائرة' : 'PE terminal per circuit', why: '' })
  out.push({ pn: 'TS35 rail + end stops', qty: v.rows.filter(x => !x.inc).length, status: 'confirm', src: 'GHG 62 catalogue 2.6.19', desc: A ? 'تركيب الوحدات بالتثبيت على السكة: سكة لكل مساحة' : 'Modules snap onto the rail: one rail per mounting area', why: '' })
  return out
}
