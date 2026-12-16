// Terminal-box sizing from the cables of an inquiry, using only the manufacturer's per-size tables
// (private size register): terminal fit per cross-section, maximum wires by current (with the
// engineer-to-order zone), maximum cable glands per face, permissible power loss by T-class.
// Nothing here is interpolated: every limit is a table cell, and a request outside the tables fails.
import type { SizeFam, SizeRow } from './sizes'

export type Face = 'W' | 'Y' | 'X' | 'Z'
export type Cell = number | 'fit' | 'eto' | null
export type FillData = {
  term: Record<string, { n: number; rails: number; per: number; rot: boolean }>
  rail: string
  wires: Record<string, Record<string, Cell>>
  glands: Record<'metal' | 'plastic', Record<string, [number, number]>>
  pw: number[]
  tpage: number
}
export type GlandSrc = {
  metal: { name: string; page: string; types: Record<string, Record<string, [number, number]>>; note?: string }
  plastic: { name: string; page: string; ranges: Record<string, [number, number]> }
}
export type AdeRow = { pn: string; th: string; type: '1F2' | '4F'; rng: [number, number]; inner?: [number, number]; arm?: [number, number] }
export type PlRow = { pn: string; th: string; var: string; low: boolean; rng: [number, number]; af: number; L: number }
export type GlandCat = { ade: AdeRow[]; ade_src: string; ghg960: PlRow[]; ghg960_src: string; locknut: Record<string, string>; washer: Record<string, string>; acc_src: string; breather: Record<string, { th: string; d: string }>; breather_src: string }
// arm: armoured cable (ADE-4F, clamps the outer sheath and terminates the armour); exi: intrinsically safe circuit (blue gland)
export type CableLine = { qty: number; cores: number; cs: string; amps: number; od?: number; thread?: string; arm?: boolean; exi?: boolean }
export type FillReq = { lines: CableLine[]; faces: Face[]; gland: 'metal' | 'plastic'; ade?: string; wpt: 1 | 2; tc: 'T6' | 'T5' | 'T4'; amb: number; pw?: number; minT?: number; breather?: string; pe?: boolean }
export type Placed = { face: Face; thread: string; pn?: string; kind?: 'g' | 'b'; line?: number; exi?: boolean; mat?: 'metal' | 'plastic'; od?: number; af?: number; L?: number }
export type Check = { k: 'glands' | 'terminals' | 'wires' | 'heat'; ok: boolean; eto?: boolean; msg: string }
export type SizeVerdict = { row: SizeRow; status: 'ok' | 'eto' | 'fail'; checks: Check[]; layout: Placed[] }

export const THREADS = ['M12', 'M16', 'M20', 'M25', 'M32', 'M40', 'M50', 'M63']
export const FACES: Face[] = ['W', 'Y', 'X', 'Z']
export const defaultReq = (): FillReq => ({ lines: [{ qty: 2, cores: 3, cs: '2.5', amps: 16, od: 12 }], faces: ['Y'], gland: 'metal', wpt: 1, tc: 'T6', amb: 40 })

// The gland for a cable: the smallest thread, then the first catalogue row, whose clamping range holds the OD.
// Metal: Capri ADE-1F2 (unarmoured) or ADE-4F (armoured, outer sheath). Plastic: GHG 960 Ex e black or Ex i blue,
// short thread first; below -20 °C only the -40/-55 °C order numbers.
export function glandFor(cat: GlandCat | undefined, req: FillReq, line: CableLine): { thread?: string; pn?: string; row?: AdeRow | PlRow; why: string } {
  if (!cat || !line.od) return { why: line.od ? 'no gland table' : 'no cable OD' }
  const od = line.od
  const fits = (r: { rng: [number, number] }) => od >= r.rng[0] && od <= r.rng[1]
  const byTh = (a: { th: string }, b: { th: string }) => THREADS.indexOf(a.th) - THREADS.indexOf(b.th)
  let rows: (AdeRow | PlRow)[]
  if (req.gland === 'metal') rows = cat.ade.filter(r => r.type === (line.arm ? '4F' : '1F2'))
  else {
    const cold = (req.minT ?? -20) < -20, pre = line.exi ? 'i-' : 'e-'
    rows = cat.ghg960.filter(r => r.var.startsWith(pre) && (!cold || r.low))
      .sort((a, b) => byTh(a, b) || Number(a.var.endsWith('long')) - Number(b.var.endsWith('long')) || Number(a.low) - Number(b.low))
  }
  if (line.thread) rows = rows.filter(r => r.th === line.thread)
  const r = [...rows].sort(byTh).find(fits)
  if (r) return { thread: r.th, pn: r.pn, row: r, why: `${od} mm in ${r.rng[0]}–${r.rng[1]} mm` }
  const all = rows.map(x => x.rng)
  return { thread: line.thread, why: all.length ? `${od} mm outside ${Math.min(...all.map(a => a[0]))}–${Math.max(...all.map(a => a[1]))} mm of the listed ${req.gland === 'metal' ? (line.arm ? 'ADE-4F' : 'ADE-1F2') : 'GHG 960'} glands` : 'no gland listed for this choice' }
}

// gland thread only (older register without the gland catalogue): the smallest thread whose range holds the OD
export function threadFor(src: GlandSrc | undefined, req: FillReq, line: CableLine, cat?: GlandCat): { thread?: string; pn?: string; why: string } {
  if (cat) return glandFor(cat, req, line)
  if (line.thread) return { thread: line.thread, why: 'set by hand' }
  if (!src || !line.od) return { why: 'no cable OD' }
  const ranges = req.gland === 'plastic' ? src.plastic.ranges : src.metal.types[req.ade ?? Object.keys(src.metal.types)[0]]
  const t = THREADS.find(th => ranges?.[th] && line.od! >= ranges[th][0] && line.od! <= ranges[th][1])
  return t ? { thread: t, why: `${line.od} mm in ${ranges[t][0]}–${ranges[t][1]} mm` } : { why: `${line.od} mm outside the listed clamping ranges` }
}

const capOf = (fd: FillData, mat: 'metal' | 'plastic', face: Face, th: string) => fd.glands[mat]?.[th]?.[face === 'W' || face === 'Y' ? 0 : 1] ?? 0

// place every gland on the chosen faces, larger threads first, onto the face with the most room left;
// a face is full when the sum of (glands / table maximum) for its threads reaches 1
function place(fd: FillData, req: FillReq, items: Omit<Placed, 'face'>[]): { layout: Placed[]; left: string[] } {
  const share: Record<string, number> = {}
  const layout: Placed[] = [], left: string[] = []
  for (const it of [...items].sort((a, b) => THREADS.indexOf(b.thread) - THREADS.indexOf(a.thread))) {
    const th = it.thread
    let best: Face | null = null, bestShare = 2
    for (const f of req.faces) {
      const c = capOf(fd, req.gland, f, th)
      if (!c) continue
      const s = (share[f] ?? 0) + 1 / c
      if (s <= 1 + 1e-9 && s < bestShare) { best = f; bestShare = s }
    }
    if (best) { share[best] = bestShare; layout.push({ ...it, face: best }) } else left.push(th)
  }
  return { layout, left }
}

const currentRow = (w: FillData['wires'], amps: number) => Object.keys(w).map(Number).sort((a, b) => a - b).find(i => i >= amps)

export function judge(f: SizeFam, r: SizeRow, req: FillReq, src?: GlandSrc): SizeVerdict {
  const cat = f.glandcat
  const fd = (r as SizeRow & { fill?: FillData }).fill
  const checks: Check[] = []
  if (!fd) return { row: r, status: 'fail', checks: [{ k: 'terminals', ok: false, msg: 'no technical data for this size' }], layout: [] }
  // glands
  const glands: Omit<Placed, 'face'>[] = []
  const missing: string[] = []
  req.lines.forEach((l, i) => {
    const t = threadFor(src, req, l, cat), row = (t as { row?: PlRow }).row
    for (let q = 0; q < l.qty; q++) { if (t.thread) glands.push({ thread: t.thread, pn: t.pn, kind: 'g', line: i, exi: l.exi, mat: req.gland, od: l.od, af: row?.af, L: row?.L }); else missing.push(`line ${i + 1}: ${t.why}`) }
  })
  if (req.breather && cat?.breather[req.breather]) glands.push({ thread: cat.breather[req.breather].th, pn: req.breather, kind: 'b' })
  const { layout, left } = place(fd, req, glands)
  const byFace = req.faces.map(fc => { const c: Record<string, number> = {}; layout.filter(p => p.face === fc).forEach(p => (c[p.thread] = (c[p.thread] ?? 0) + 1)); return `${fc}: ${Object.entries(c).map(([t, n]) => `${n}×${t}`).join(' + ') || '—'}` }).join('; ')
  checks.push(missing.length ? { k: 'glands', ok: false, msg: `no gland size: ${missing[0]}` }
    : left.length ? { k: 'glands', ok: false, msg: `${left.length} gland(s) do not fit on ${req.faces.join('+')} (${left[0]} max ${FACES.filter(x => req.faces.includes(x)).map(x => capOf(fd, req.gland, x, left[0])).join('/')} per face)` }
      : { k: 'glands', ok: true, msg: `${glands.length} entries: ${byFace}` })
  // wires per cross-section (earth excluded), terminals, wires-by-current
  const per: Record<string, { wires: number; amps: number }> = {}
  for (const l of req.lines) { const p = (per[l.cs] ??= { wires: 0, amps: 0 }); p.wires += l.qty * l.cores; p.amps = Math.max(p.amps, l.amps) }
  let share = 0
  const noTerm: string[] = []
  for (const [cs, p] of Object.entries(per)) { const t = fd.term[cs]; if (!t) noTerm.push(cs); else share += Math.ceil(p.wires / req.wpt) / t.n }
  checks.push(noTerm.length ? { k: 'terminals', ok: false, msg: `no ${noTerm.join(', ')} mm² terminals in this size` }
    : { k: 'terminals', ok: share <= 1 + 1e-9, msg: `${Object.entries(per).map(([cs, p]) => `${Math.ceil(p.wires / req.wpt)}×${cs} mm² of ${fd.term[cs].n}`).join(', ')} → ${Math.round(share * 100)} % of the rail` })
  const wmsg: string[] = []
  let wok = true, weto = false
  for (const [cs, p] of Object.entries(per)) {
    const ir = currentRow(fd.wires, p.amps)
    const cell: Cell | undefined = ir === undefined ? undefined : fd.wires[String(ir)]?.[cs]
    if (ir === undefined || cell === undefined || cell === null) { wok = false; wmsg.push(`${cs} mm² at ${p.amps} A: not in the table`) }
    else if (cell === 'eto') { weto = true; wmsg.push(`${cs} mm² at ${p.amps} A (${ir} A row): engineer-to-order, Eaton heat-rise calculation`) }
    else if (cell === 'fit') wmsg.push(`${cs} mm² at ${p.amps} A: up to the terminal fit`)
    else if (p.wires > cell) { wok = false; wmsg.push(`${cs} mm² at ${p.amps} A: ${p.wires} wires > ${cell} allowed`) }
    else wmsg.push(`${cs} mm² at ${p.amps} A: ${p.wires} of ${cell} wires`)
  }
  if (Object.keys(per).length > 1) { weto = weto || wok; wmsg.push('mixed cross-sections: the table is per cross-section, so Eaton confirms the heat rise') }
  checks.push({ k: 'wires', ok: wok, eto: weto, msg: wmsg.join('; ') })
  // permissible power loss
  const ai = [40, 55, 70].findIndex(a => req.amb <= a)
  const lim = ai < 0 ? undefined : fd.pw[['T6', 'T5', 'T4'].indexOf(req.tc) * 3 + ai]
  if (lim === undefined) checks.push({ k: 'heat', ok: false, msg: `ambient ${req.amb} °C above the 70 °C table` })
  else checks.push({ k: 'heat', ok: !req.pw || req.pw <= lim, msg: req.pw ? `${req.pw} W of ${lim} W allowed (${req.tc}, ${[40, 55, 70][ai]} °C)` : `limit ${lim} W (${req.tc}, ${[40, 55, 70][ai]} °C); enter the loss to check` })
  const status = checks.some(c => !c.ok) ? 'fail' : checks.some(c => c.eto) ? 'eto' : 'ok'
  return { row: r, status, checks, layout }
}

export function judgeAll(f: SizeFam, req: FillReq, src?: GlandSrc): { all: SizeVerdict[]; best: SizeVerdict | null } {
  const all = f.sizes.map(r => judge(f, r, req, src))
  const best = all.find(v => v.status === 'ok') ?? all.find(v => v.status === 'eto') ?? null
  return { all, best }
}

// The designed terminal box as order lines (per box): enclosure, glands by order number, entry accessories,
// breather, earthing and terminals. Lines without a catalogue order number say so (status 'confirm').
export type DLine = { pn: string; desc: string; qty: number; status: 'cat' | 'confirm'; src: string; why: string }
export function design(f: SizeFam, r: SizeRow, req: FillReq, v: SizeVerdict, lang: 'en' | 'ar' = 'en'): DLine[] {
  const cat = f.glandcat, A = lang === 'ar'
  const out: DLine[] = []
  const g: Record<string, { n: number; p: Placed }> = {}
  for (const p of v.layout) { const k = p.pn ?? `${p.thread}?`; (g[k] ??= { n: 0, p }).n++ }
  const faces = (pn: string) => [...new Set(v.layout.filter(p => (p.pn ?? `${p.thread}?`) === pn).map(p => p.face))].join('+')
  for (const [pn, { n, p }] of Object.entries(g)) {
    if (p.kind === 'b') { out.push({ pn, qty: n, status: 'cat', src: cat?.breather_src ?? '', desc: `${A ? 'منفّس / مصرف' : 'Breather / drain'} ${p.thread}: ${cat?.breather[pn]?.d ?? ''} (${A ? 'الوجه' : 'face'} ${faces(pn)})`, why: A ? 'يمنع تكاثف الرطوبة داخل الصندوق؛ يشغل مدخلًا واحدًا.' : 'Lets condensate out of the box; it takes one entry.' }); continue }
    if (!p.pn) { out.push({ pn: `${p.thread} gland`, qty: n, status: 'confirm', src: '', desc: A ? `جلند ${p.thread} (اختير يدويًا، رقم الطلب يُؤكد)` : `${p.thread} cable gland (thread set by hand; order number to confirm)`, why: '' }); continue }
    const ade = cat?.ade.find(x => x.pn === pn), pl = cat?.ghg960.find(x => x.pn === pn)
    if (ade) out.push({ pn, qty: n, status: 'cat', src: cat!.ade_src, desc: `Capri ADE-${ade.type} ${ade.th}, ${A ? 'نحاس مطلي بالنيكل' : 'nickel-plated brass'}, ${A ? 'قطر الكابل' : 'cable'} ${ade.rng[0]}–${ade.rng[1]} mm${ade.arm ? `, ${A ? 'درع' : 'armour'} ${ade.arm[0]}–${ade.arm[1]} mm` : ''} (${A ? 'الوجه' : 'face'} ${faces(pn)})`,
      why: ade.type === '4F' ? (A ? 'كابل مدرّع: يثبت الغلاف الخارجي وينهي الدرع على لوح الأرضي.' : 'Armoured cable: clamps the outer sheath and terminates the armour onto the earth plate.') + (ade.inner ? (A ? ` أكّد قطر الغلاف الداخلي ${ade.inner[0]}–${ade.inner[1]} مم.` : ` Check the inner sheath is ${ade.inner[0]}–${ade.inner[1]} mm.`) : '') : (A ? 'كابل غير مدرّع: أصغر جلند يحتوي نطاق تثبيته قطر الكابل.' : 'Unarmoured cable: the smallest gland whose sealing range holds the cable OD.') })
    if (pl) out.push({ pn, qty: n, status: 'cat', src: cat!.ghg960_src, desc: `GHG 960 Ex ${pl.var[0]} ${pl.var[0] === 'i' ? (A ? 'أزرق' : 'blue') : (A ? 'أسود' : 'black')}, ${pl.th}, ${pl.var.endsWith('long') ? (A ? 'سن طويل' : 'long thread') : (A ? 'سن قصير' : 'short thread')}, ${A ? 'قطر الكابل' : 'cable'} ${pl.rng[0]}–${pl.rng[1]} mm${pl.low ? (A ? '، حتى -40/-55 °م' : ', -40/-55 °C') : ''} (${A ? 'الوجه' : 'face'} ${faces(pn)})`,
      why: A ? 'جلند بلاستيكي في ثقب ملولب، بلا لوح أرضي (حاشية الكتالوج E).' : 'Plastic gland in a threaded hole, no earth plate (catalogue note E).' })
  }
  if (req.gland === 'metal') {
    const th: Record<string, number> = {}
    v.layout.filter(p => p.kind !== 'b').forEach(p => (th[p.thread] = (th[p.thread] ?? 0) + 1))
    for (const [t, n] of Object.entries(th)) {
      const ln = cat?.locknut[t], ws = cat?.washer[t]
      out.push({ pn: ln ?? `${t} locknut`, qty: n, status: ln ? 'cat' : 'confirm', src: cat?.acc_src ?? '', desc: `${A ? 'صامولة قفل' : 'Locknut'} ${t}, ${A ? 'نحاس مطلي بالنيكل' : 'nickel-plated brass'}`, why: A ? 'الجلند المعدني يمر في ثقب نافذ ويُثبت بصامولة على لوح الأرضي (حاشية الكتالوج D).' : 'Metal glands go through a clear hole and lock onto the earth plate (catalogue note D).' })
      out.push({ pn: ws ?? `${t} sealing washer`, qty: n, status: ws ? 'cat' : 'confirm', src: cat?.acc_src ?? '', desc: `${A ? 'حلقة إحكام مركبة خضراء' : 'Green composite sealing washer'} ${t}`, why: A ? 'تحت الجلند على الجدار الخارجي للحفاظ على IP66 في الثقب النافذ (توصية؛ أكّدها مع Eaton).' : 'Under the gland on the outside wall to keep IP66 at a clear hole (recommended; confirm with Eaton).' })
    }
    out.push({ pn: A ? 'خيار GboX: لوح أرضي نحاسي' : 'GboX option: brass earth plate', qty: 1, status: 'confirm', src: 'GboX brochure p.5', desc: A ? 'لوح استمرارية أرضي داخلي من النحاس 1.2 مم على وجه المداخل' : 'Internal 1.2 mm brass continuity plate on the entry face(s)', why: A ? 'يربط الجلندات المعدنية بالأرضي؛ الكتالوج يسميه خيارًا بدون رقم طلب.' : 'Bonds the metal glands to earth; the catalogue lists it as an option without an order number.' })
  }
  const fd = r.fill
  const per: Record<string, number> = {}
  for (const l of req.lines) { const k = l.cs + (l.exi ? '|i' : ''); per[k] = (per[k] ?? 0) + l.qty * l.cores }
  for (const [k, w] of Object.entries(per)) {
    const [cs, ii] = k.split('|')
    if (ii) { out.push({ pn: A ? `أطراف Ex i ${cs} مم² (زرقاء)` : `Ex i terminals ${cs} mm² (blue)`, qty: Math.ceil(w / req.wpt), status: 'confirm', src: 'GboX brochure p.5', desc: A ? `أطراف دوائر آمنة جوهريًا ${cs} مم²، زرقاء` : `Intrinsically safe circuit terminals ${cs} mm², blue`, why: A ? 'دوائر Ex i في صندوق Ex e: تُفصل عن أطراف Ex e بمسافة 50 مم على الأقل أو بحاجز (IEC 60079-11)؛ الكتالوج يسمح بدوائر IEC 60079-11.' : 'Ex i circuits in an Ex e box: keep at least 50 mm from the Ex e terminals or fit a partition (IEC 60079-11); the catalogue allows IEC 60079-11 circuits.' }); continue }
    out.push({ pn: A ? `أطراف Ex e ${cs} مم²` : `Ex e terminals ${cs} mm²`, qty: Math.ceil(w / req.wpt), status: 'confirm', src: 'GboX brochure p.5', desc: `${A ? 'أطراف على قضيب DIN' : 'Rail-mounted terminals'} ${cs} mm²${fd?.term[cs]?.rot ? (A ? '، قضيب مدار 90°' : ', 90° rotated rail') : ''} (${A ? 'سلسلة UK / UT / WDU حسب الكتالوج' : 'UK / UT / WDU series per catalogue'})`, why: A ? `${w} سلك ÷ ${req.wpt} لكل طرف؛ نوع الطرف يختاره Eaton.` : `${w} wires ÷ ${req.wpt} per terminal; the terminal type is chosen by Eaton.` }) }
  if (req.pe !== false) { const n = Math.ceil(req.lines.reduce((a, l) => a + l.qty, 0) / req.wpt); out.push({ pn: A ? 'أطراف أرضي PE' : 'PE terminals', qty: n, status: 'confirm', src: 'GboX brochure p.5', desc: A ? 'أطراف أرضي أخضر/أصفر، واحد لكل كابل' : 'Green / yellow earth terminals, one per cable', why: A ? 'موصلات الأرضي لا تُحسب في جدول الأسلاك (حاشية A) لكنها تحتاج أطرافًا.' : 'Earth cores are not counted in the wire table (note A) but need terminals.' }) }
  out.push({ pn: A ? 'مسمار أرضي خارجي' : 'External earth stud', qty: 1, status: 'confirm', src: 'GboX brochure p.5', desc: A ? 'مسمار أرضي M4–M10 نحاس أو ستانلس (خيار)' : 'Earth stud M4–M10, brass or stainless (option)', why: A ? 'لربط الصندوق بشبكة الأرضي؛ المقاس حسب مقطع موصل الأرضي.' : 'Bonds the box to the plant earth; size by the earth conductor.' })
  return out
}
