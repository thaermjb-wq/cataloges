// Builds a whole cable tray project in 3D from an inquiry: the quote's straight sections and fittings are laid out as
// a real route (riser from the trench, main run on a pipe rack with corners, jogs and level changes, branches off tees
// and crosses dropping to equipment, upper tiers), then the rules add what a real installation needs: splice plates at
// every joint, expansion splices with bonding jumpers, rack supports at the span with hold-downs and guides, trapeze
// kits on the branches, supports within 600 mm of fitting ends (NEMA VE 2), covers and clamps, earthing.
// Whatever the size of the inquiry, every placed thing is an instance of one catalog model, so it stays fast.
import * as THREE from 'three'
import { quoteTray, TRAY_DEFAULT, type Quote, type TraySpec } from '../content/quoteCatalog'
import { T32 } from '../content/trayDesign'
import * as K from './trayKit'
import { forMaterial, MTL_NAME, type Mtl } from './trayMaterial'

export type Inst = { item: string; m: THREE.Matrix4; tag: string; run: string }
export type Run = { id: string; n: K.Tx; pts: THREE.Vector3[] }
export type Recon = { pn: string; n: K.Tx; quoted: number | null; built: number; unit: string; note: K.Tx }
export type SysInfo = { n: K.Tx; spec: TraySpec; quote: Quote; ks: K.Spec; recon: Recon[]; from: number; to: number; at: THREE.Vector3; lenM: number }
export type Project = { spec: TraySpec; quote: Quote; ks: K.Spec; items: Map<string, K.ItemDef>; insts: Inst[]; runs: Run[]; recon: Recon[]; notes: K.Tx[]; box: THREE.Box3; walk: THREE.Vector3[]; systems?: SysInfo[]; reach?: number; layout?: 'rack' | 'apart' }
// Shared pipe rack: every system follows the same plan path at its own tier; supports sit on common rack frames
export type Shared = { y: number; legs: number[]; turns: number[]; span: number; shift: number }
type Station = { p: THREE.Vector3; T: THREE.Vector3; leg: number; corner: boolean; d: number }
// the rack frames along the plan path (y = 0); deterministic, so every system and the rack agree
export function stations(sh: Shared, upTo: number): Station[] {
  const out: Station[] = []
  let P = new THREE.Vector3(), D = new THREE.Vector3(1, 0, 0), acc = 0
  for (let i = 0; i < sh.legs.length && acc < upTo; i++) {
    const last = i === sh.legs.length - 1, L = last ? Math.max(sh.legs[i], upTo - acc) : sh.legs[i]
    for (let u = i === 0 ? 600 : 1800; u < (last ? Math.min(L, upTo - acc) - 300 : L - 1800); u += sh.span) out.push({ p: P.clone().add(D.clone().multiplyScalar(u)), T: D.clone(), leg: i, corner: false, d: acc + u })
    if (last) break
    const V = P.clone().add(D.clone().multiplyScalar(L)), D2 = D.clone().cross(up).multiplyScalar(sh.turns[i])
    if (acc + L < upTo) out.push({ p: V.clone(), T: D.clone().add(D2).normalize(), leg: i, corner: true, d: acc + L })
    P = V; D = D2; acc += L
  }
  return out
}

// One system of a larger inquiry: its own tray size and series, its own quote
export type TraySys = { n: K.Tx; spec: TraySpec; quote?: Quote | null }

export const SAMPLE: TraySpec = { ...TRAY_DEFAULT, runM: 150, levels: 2, widthIn: 24, rung: 9, spanM: 3.7, loadKgM: 70, cover: 'ventilated', hb90: 6, hb45: 2, vo90: 4, vi90: 3, vo45: 1, vi45: 1, ht: 2, hx: 1, sr: 1, radiusIn: 24, redToIn: 18, tMax: 85, tMin: 5 }

const IN = 25.4
const up = new THREE.Vector3(0, 1, 0)
const Y1 = 4000, TIER = 900, GRADE_TOP = 250, TAN0 = 3 * 25.4, RACK_TIER = 1100
// quantity per placed instance, as the quote counts it
const PER: Partial<Record<K.Kind, [number, string]>> = { hd: [2, 'pc'], gd: [2, 'pc'], jmp: [2, 'pc'], spl: [1, 'pair'], exp: [1, 'pair'] }

export function specFrom(spec: TraySpec, q: Quote): K.Spec {
  const series = /B-Line (\d{3}) steel/.exec(q.title)?.[1] ?? '464'
  const radLine = q.lines.find(l => /-(\d{2})?(HB|VO|VI|HT|HX)(\d{2})/.test(l.pn))
  const rad = radLine ? +(/(HB|VO|VI|HT|HX)(\d{2})/.exec(radLine.pn)![2]) : spec.radiusIn
  const w = [6, 9, 12, 18, 24, 30, 36].find(x => x >= spec.widthIn) ?? 36
  return { series, fin: spec.finish, rung: [6, 9, 12].includes(spec.rung) ? spec.rung : 9, w, rad: [12, 24, 36, 48].includes(rad) ? rad : 24 }
}

export function buildProject(spec: TraySpec, quoteIn?: Quote | null, sh?: Shared): Project {
  const steel = spec.system === 'steel'
  const sp: TraySpec = steel ? spec : { ...spec, system: 'steel' }
  const quote = quoteIn && quoteIn.product === 'ct' ? quoteIn : quoteTray(sp)
  const mtl: Mtl = !steel ? 'frp' : spec.mtl ?? 'st'
  const ks1 = specFrom(sp, steel ? quote : quoteTray(sp))
  // wire basket: 4 in or 6 in deep, drawn on the steel rail of the same height so the hardware sits right
  const ks0: K.Spec = mtl === 'wm' ? { ...ks1, series: +ks1.series[1] >= 6 ? '268' : '248', m: 'wm' } : ks1
  const items = new Map<string, K.ItemDef>(), insts: Inst[] = [], runs: Run[] = [], notes: K.Tx[] = []
  if (mtl !== 'st') notes.push([`${MTL_NAME[mtl][0]}: the route uses the steel catalog shapes${mtl === 'wm' ? ' with a wire basket' : ''}; part numbers are given only where the register has them, the rest are described in [brackets] and marked confirm. Quantities are compared with the ${steel ? 'steel reference' : 'fibreglass'} quote.`, `${MTL_NAME[mtl][1]}: المسار بأشكال كتالوج الحديد${mtl === 'wm' ? ' مع سلة سلكية' : ''}؛ أرقام القطع معطاة فقط حيث يذكرها السجل، والباقي موصوف بين [أقواس] ومعلَّم للتأكيد. الكميات مقارنة بعرض ${steel ? 'الحديد المرجعي' : 'الألياف'}.`])
  const reg = (d: K.ItemDef) => { if (!items.has(d.key)) items.set(d.key, d); return d.key }
  const put = (d: K.ItemDef, m: THREE.Matrix4, tag: string, run: string) => insts.push({ item: reg(d), m: m.clone(), tag, run })
  const lenIn = ks0.series.startsWith('2') ? 144 : 240, SEC = lenIn * IN
  const strLine = quote.lines.find(l => /^\d{3}[PG]\d{2}-\d{2}-\d{3}$/.test(l.pn))
  const N = strLine?.qty ?? Math.ceil(sp.runM * 1000 / SEC)
  const span = Math.max(1500, sp.spanM * 1000)
  const dT = Math.max(0, sp.tMax - sp.tMin)
  const expSp = T32.reduce((a, r) => (Math.abs(r[0] - dT) < Math.abs(a[0] - dT) ? r : a))[1] * 1000
  const cnt = (k: keyof TraySpec) => Math.max(0, Math.round((sp[k] as number) || 0))
  let hb90 = cnt('hb90'), hb45 = cnt('hb45'), vo90 = cnt('vo90'), vi90 = cnt('vi90'), vo45 = cnt('vo45'), vi45 = cnt('vi45')
  const ht = cnt('ht'), hx = cnt('hx'), L = sh ? 1 : Math.max(1, Math.min(4, Math.round(sp.levels || 1)))
  const Yb = sh ? sh.y : Y1
  if (sh && (sp.levels || 1) > 1) notes.push([`On the shared rack this system has one tier; the inquiry's ${sp.levels} levels are laid as one longer run.`, `على الحامل المشترك لهذا النظام طابق واحد؛ مستويات الاستفسار (${sp.levels}) معروضة كمسار واحد أطول.`])
  const redTo = [6, 9, 12, 18, 24, 30].filter(x => x < ks0.w).includes(sp.redToIn) ? sp.redToIn : [6, 9, 12, 18, 24, 30].filter(x => x < ks0.w).pop() ?? ks0.w

  /* ---- a run: a cursor that places straights and fittings and records what supports need ---- */
  type Seg = { a: THREE.Vector3; T: THREE.Vector3; len: number; ks: K.Spec; run: string; level: number; vert: boolean; afterFit: boolean; beforeFit: boolean; joints: number[] }
  const segs: Seg[] = []
  const fitMids: { p: THREE.Vector3; T: THREE.Vector3; ks: K.Spec; run: string; level: number; spine: boolean }[] = []
  const condPts: THREE.Vector3[] = []
  class Cursor {
    m: THREE.Matrix4; ks: K.Spec; started = false; seg: Seg | null = null; lastFit = false; walked = 0; joints: number[] = []
    constructor(m: THREE.Matrix4, ks: K.Spec, public run: string, public level: number, public spine: boolean, public label: string) { this.m = m.clone(); this.ks = { ...ks } }
    get T() { return new THREE.Vector3().setFromMatrixColumn(this.m, 0) }
    get N() { return new THREE.Vector3().setFromMatrixColumn(this.m, 1) }
    get p() { return new THREE.Vector3().setFromMatrixPosition(this.m) }
    joint(expansion = false) {
      if (!this.started) { this.started = true; return }
      put(K.splice(this.ks, expansion), this.m, `${this.label} · joint at ${(this.walked / 1000).toFixed(1)} m`, this.run)
      if (expansion) put(K.jumper(this.ks), this.m, `${this.label} · expansion joint`, this.run)
    }
    straight(n: number, cut?: number, exp: (w: number) => boolean = () => false) {
      for (let i = 0; i < n; i++) {
        const c = i === n - 1 ? cut : undefined
        const d = K.straight(this.ks, lenIn, c)
        const isExp = exp(this.walked)
        this.joint(isExp)
        const vert = Math.abs(this.T.y) > 0.5
        if (!this.seg || this.seg.vert !== vert) { this.seg = { a: this.p, T: this.T, len: 0, ks: { ...this.ks }, run: this.run, level: this.level, vert, afterFit: this.lastFit, beforeFit: false, joints: [] }; segs.push(this.seg) }
        if (isExp && this.walked > 0) this.seg.joints.push(this.seg.len)
        put(d, this.m, `${this.label} · section ${insts.filter(x => x.run === this.run && items.get(x.item)?.kind === 'str').length + 1}`, this.run)
        if (this.spine && this.level === 0 && !vert) condPts.push(this.p)
        this.seg.len += d.len; this.walked += d.len
        this.m.multiply(d.ends.end)
        if (this.spine && this.level === 0 && !vert) condPts.push(this.p)
        this.lastFit = false
      }
    }
    fit(d: K.ItemDef): THREE.Matrix4[] {
      this.joint(false)
      if (this.seg) { this.seg.beforeFit = true; this.seg = null }
      put(d, this.m, `${this.label} · ${d.n[0].toLowerCase()}`, this.run)
      const pth = d.path ?? [], mi = Math.floor((pth.length - 1) / 2)
      if (pth.length > 2 && /HB/.test(d.pn)) fitMids.push({ p: pth[mi].clone().applyMatrix4(this.m), T: pth[mi + 1].clone().sub(pth[mi - 1]).transformDirection(this.m), ks: { ...this.ks }, run: this.run, level: this.level, spine: this.spine })
      if (this.spine && this.level === 0 && d.path && Math.abs(this.T.y) < 0.5) d.path.forEach(q => condPts.push(q.clone().applyMatrix4(this.m)))
      const br = (d.ends.branch ?? []).map(b => this.m.clone().multiply(b))
      this.m.multiply(d.ends.end); this.walked += d.len; this.lastFit = true
      return br
    }
  }

  /* ---- allocate the inquiry's fittings to the route ---- */
  const B = ht + 2 * hx
  const riser = vo90 > 0 && !sh; if (riser) vo90--
  const drops = Math.min(B, vo90); vo90 -= drops
  const bottoms = Math.min(drops, vi90); vi90 -= bottoms
  const steps = sh ? 0 : Math.min(vo90, vi90); vo90 -= steps; vi90 -= steps
  const spineHB = sh ? 0 : B ? Math.min(hb90, Math.max(Math.ceil(hb90 / 2), hb90 - B)) : hb90
  let branchHB = hb90 - spineHB; hb90 = spineHB
  const jogs = Math.floor(hb45 / 2); hb45 -= jogs * 2
  const ramps = Math.min(vo45, vi45); vo45 -= ramps; vi45 -= ramps
  const reducers = cnt('sr')
  // features on the main run, spread evenly
  type Feat = 'T' | 'X' | 'C' | 'J' | 'R' | 'S' | 'D'
  const cats: Feat[][] = [Array(ht).fill('T'), Array(hx).fill('X'), Array(hb90).fill('C'), Array(sh ? 0 : jogs).fill('J'), Array(sh ? 0 : ramps).fill('R'), Array(steps).fill('S')]
  const feats: Feat[] = []
  const total = cats.reduce((a, c) => a + c.length, 0)
  const idx = cats.map(() => 0)
  for (let k = 0; k < total; k++) {
    let best = -1, score = Infinity
    cats.forEach((c, i) => { if (idx[i] < c.length) { const s = (idx[i] + 0.5) / c.length; if (s < score) { score = s; best = i } } })
    feats.push(cats[best][idx[best]++])
  }
  // reducers go last: the run narrows once the branches have taken their cables
  for (let k = 0; k < reducers; k++) feats.push('D')
  // straight budget
  const riserH = riser ? Math.max(300, Y1 - GRADE_TOP - 76 - ks0.rad * IN - 76) : 0
  const riserN = riser ? Math.ceil(riserH / SEC) : 0
  const upperEach = L > 1 ? Math.max(2, Math.floor((N * 0.35) / (L - 1))) : 0
  const vertPer = drops ? Math.ceil(Math.max(300, Yb - 900 - 2 * (76 + ks0.rad * IN)) / SEC) : 0
  // what is left goes at the end of the main run, each with one (cut) straight after it
  const tail: ('hb45' | 'vi45' | 'vo90' | 'vi90' | 'jog' | 'ramp')[] = []
  // on a shared rack the jogs and ramps come where the run leaves the rack
  if (sh) { for (let k = 0; k < jogs; k++) tail.push('jog'); for (let k = 0; k < ramps; k++) tail.push('ramp') }
  if (hb45 > 0) tail.push('hb45')
  if (vi45 > 0) tail.push('vi45')
  for (let a = vo90, b = vi90; a > 0 || b > 0;) { if (a > 0) { tail.push('vo90'); a-- } if (b > 0) { tail.push('vi90'); b-- } else if (a > 0) break }
  const brVo45 = Math.min(vo45, Math.max(0, B - drops))
  const reserved = riserN + upperEach * (L - 1) + drops * vertPer + steps + bottoms + tail.length + brVo45
  const free = Math.max(0, N - reserved)
  const branchShare = B ? Math.floor(free * Math.min(0.45, 0.12 * B)) : 0
  const perBranch = B ? Math.max(sh ? 1 : 0, Math.floor(branchShare / B)) : 0
  const spineN = Math.max(sh ? 2 : 0, free - perBranch * B)
  const gaps = feats.length + 1
  const gapN = Array.from({ length: gaps }, (_, i) => Math.floor(spineN / gaps) + (i < spineN % gaps ? 1 : 0))
  // the upper tiers run along the first leg, so make it at least as long as they are
  if (L > 1 && gapN[0] < upperEach) { let t = upperEach - gapN[0]; for (let i = gaps - 1; i > 0 && t > 0; i--) { const d = Math.min(gapN[i] - 1, t); if (d > 0) { gapN[i] -= d; gapN[0] += d; t -= d } } }
  // after the reducer only one narrower section: the run ends soon after it narrows
  const firstD = feats.indexOf('D')
  if (firstD >= 0) for (let i = firstD + 1; i < gaps; i++) { const extra = Math.max(0, gapN[i] - 1); gapN[i] -= extra; gapN[firstD] += extra }
  const expAt = (base: number) => (walked: number) => Math.floor((walked + base) / expSp) > Math.floor((walked + base - SEC * 0.999) / expSp) && walked > 0

  /* ---- main run ---- */
  const start = new THREE.Matrix4()
  let cur: Cursor
  if (riser) {
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1)).setPosition(0, GRADE_TOP, 0)
    cur = new Cursor(m, ks0, 'main', 0, true, 'Main run')
    const cut = riserH - (riserN - 1) * SEC
    cur.straight(riserN, Math.round(cut / IN) < lenIn ? cut / IN : undefined)
    cur.fit(K.fitting('vo', cur.ks, 90))
  } else {
    cur = new Cursor(start.clone().setPosition(0, Y1, 0), ks0, 'main', 0, true, 'Main run')
  }
  const legStart = cur.m.clone()
  let turn = 1, branchNo = 0, reach = 0
  const branchStarts: { m: THREE.Matrix4; ks: K.Spec; mT: THREE.Vector3 }[] = []
  if (sh) {
    // follow the common plan path: corners at the shared vertices, tees spread along this system's length
    cur = new Cursor(new THREE.Matrix4().setPosition(0, Yb, 0), ks0, 'main', 0, true, 'Main run')
    const total0 = spineN * SEC
    const verts: number[] = []; let acc = 0
    sh.legs.slice(0, -1).forEach(l => { acc += l; verts.push(acc) })
    let total = total0
    const corners: number[] = []
    for (const v of verts) { if (v + 1500 < total) corners.push(v); else { if (v - 1200 < total) total = Math.max(SEC, v - 1200); break } }
    type Ev = { at: number; f: 'T' | 'X' | 'D' | 'C'; turn: number }
    const evs: Ev[] = corners.map((v, i) => ({ at: v, f: 'C', turn: sh.turns[i] }))
    const tf = feats.filter(f => f === 'T' || f === 'X') as ('T' | 'X')[]
    const zone = (ks: K.Spec) => TAN0 + ks.rad * IN + ks.w * IN / 2 + 400
    tf.forEach((f, k) => {
      let at = 1500 + ((total - 3000) * (k + 0.5)) / tf.length + sh.shift
      at = Math.min(Math.max(1200, at), total - 1800)
      for (const v of corners) if (Math.abs(at - v) < zone(ks0) + 1500) at = v + zone(ks0) + 1500
      evs.push({ at: Math.min(at, total - 1200), f, turn: 0 })
    })
    evs.sort((a, b) => a.at - b.at)
    let s = 0, used = 0
    const lay = (need: number) => {
      if (need < 50) return
      const n = Math.floor(need / SEC), rem = need - n * SEC
      if (rem < 50) cur.straight(n, undefined, expAt(0))
      else cur.straight(n + 1, rem / IN, expAt(0))
      s += need
    }
    for (const e of evs) {
      if (e.f === 'C') {
        const d = K.fitting('hb', cur.ks, 90, e.turn)
        const before = d.ends.end.elements[12], after = Math.abs(d.ends.end.elements[14])
        lay(e.at - before - s); cur.fit(d); s = e.at + after; used++
      } else if (e.f === 'D') {
        lay(e.at - s); const d = K.fitting('sr', cur.ks, 0, 1, redTo); cur.fit(d); cur.ks = { ...cur.ks, w: redTo }; s += d.len
      } else {
        lay(e.at - s); const d = K.fitting(e.f === 'T' ? 'ht' : 'hx', cur.ks)
        const mT = cur.T; const br = cur.fit(d); br.forEach(m => branchStarts.push({ m, ks: { ...cur.ks }, mT })); s += d.len
      }
    }
    lay(total - s); reach = Math.max(s, total)
    const hbAll = branchHB
    branchHB = Math.max(0, hbAll - used)
    if (used > hbAll) notes.push([`The shared rack path has ${used} corners: this system needs ${used - hbAll} more 90° horizontal bends than its inquiry lists.`, `مسار الحامل المشترك فيه ${used} زوايا: هذا النظام يحتاج ${used - hbAll} كوع أفقي 90° أكثر مما في الاستفسار.`])
    if (total < total0 - 100) notes.push([`The run stops ${((total0 - total) / 1000).toFixed(1)} m short of its share so it does not end inside a rack corner.`, `ينتهي المسار قبل حصته بـ ${((total0 - total) / 1000).toFixed(1)} م حتى لا ينتهي داخل زاوية الحامل.`])
  }
  if (!sh) feats.forEach((f, i) => {
    cur.straight(gapN[i], undefined, expAt(0))
    if (f === 'T' || f === 'X') {
      const mT = cur.T, br = cur.fit(K.fitting(f === 'T' ? 'ht' : 'hx', cur.ks))
      br.forEach(m => branchStarts.push({ m, ks: { ...cur.ks }, mT }))
    } else if (f === 'C') { cur.fit(K.fitting('hb', cur.ks, 90, turn)); turn = -turn }
    else if (f === 'J') { cur.fit(K.fitting('hb', cur.ks, 45, turn)); cur.straight(0); cur.fit(K.fitting('hb', cur.ks, 45, -turn)) }
    else if (f === 'R') { cur.fit(K.fitting('vi', cur.ks, 45)); cur.fit(K.fitting('vo', cur.ks, 45)) }
    else if (f === 'S') { cur.fit(K.fitting('vo', cur.ks, 90)); cur.straight(1, Math.max(300, TIER * 1.4 - 2 * (76 + cur.ks.rad * IN)) / IN); cur.fit(K.fitting('vi', cur.ks, 90)) }
    else if (f === 'D') { const to = redTo; const d = K.fitting('sr', cur.ks, 0, 1, to); cur.fit(d); cur.ks = { ...cur.ks, w: to } }
  })
  if (!sh) cur.straight(gapN[gaps - 1], undefined, expAt(0))
  // leftovers at the end of the main run
  for (const t of tail) {
    if (t === 'jog') { cur.fit(K.fitting('hb', cur.ks, 45, turn)); cur.straight(1, 1200 / IN); cur.fit(K.fitting('hb', cur.ks, 45, -turn)); cur.straight(1, 1500 / IN) }
    else if (t === 'ramp') { cur.fit(K.fitting('vi', cur.ks, 45)); cur.straight(1, 900 / IN); cur.fit(K.fitting('vo', cur.ks, 45)); cur.straight(1, 1500 / IN) }
    else if (t === 'hb45') { cur.fit(K.fitting('hb', cur.ks, 45, turn)); cur.straight(1) }
    else if (t === 'vi45') { cur.fit(K.fitting('vi', cur.ks, 45)); cur.straight(1, 600 / IN) }
    else if (t === 'vo90') { cur.fit(K.fitting('vo', cur.ks, 90)); cur.straight(1, Math.max(300, Math.min(cur.p.y - 600, 1500)) / IN) }
    else { cur.fit(K.fitting('vi', cur.ks, 90)); cur.straight(1, 900 / IN) }
  }
  // on the shared rack the run narrows only after it has left the rack
  if (sh) for (let k = 0; k < reducers; k++) { const d = K.fitting('sr', cur.ks, 0, 1, redTo); cur.fit(d); cur.ks = { ...cur.ks, w: redTo }; cur.straight(1, 1200 / IN) }
  runs.push({ id: 'main', n: ['Main run on the pipe rack', 'المسار الرئيسي على حامل الأنابيب'], pts: condPts.map(p => p.clone()) })

  /* ---- upper tiers along the first leg ---- */
  // they stay on the first leg's rack frames: never longer than that leg
  const leg0 = segs.find(x => x.run === 'main' && !x.vert)
  const upperN = leg0 ? Math.max(1, Math.min(upperEach, Math.floor(leg0.len / SEC))) : upperEach
  for (let k = 1; k < L; k++) {
    const m = legStart.clone(); m.elements[13] += k * TIER
    const c = new Cursor(m, ks0, `tier${k + 1}`, k, true, `Tier ${k + 1}`)
    c.straight(upperN, undefined, expAt(0))
    runs.push({ id: `tier${k + 1}`, n: [`Tier ${k + 1} (above the main run)`, `الطابق ${k + 1} (فوق المسار الرئيسي)`], pts: [] })
  }

  /* ---- branches ---- */
  let equipNo = 0
  branchStarts.forEach((b, i) => {
    branchNo = i + 1
    const c = new Cursor(b.m, b.ks, `br${branchNo}`, 0, false, `Branch ${branchNo}`)
    const n1 = Math.ceil(perBranch / 2), n2 = perBranch - n1
    c.straight(n1)
    // every branch turns the way the main run goes, so branches off the same side never run into each other
    if (branchHB > 0) { const t1 = new THREE.Vector3().setFromMatrixColumn(c.m.clone().multiply(K.fitting('hb', c.ks, 90, 1).ends.end), 0).dot(b.mT) > 0 ? 1 : -1; c.fit(K.fitting('hb', c.ks, 90, t1)); branchHB-- }
    c.straight(n2)
    if (i < drops) {
      c.fit(K.fitting('vo', c.ks, 90))
      const h = c.p.y - 76 - (i < bottoms ? (c.ks.rad * IN + 76 + 76) : 0) - 900
      c.straight(vertPer, Math.max(300, h - (vertPer - 1) * SEC) / IN)
      if (i < bottoms) { c.fit(K.fitting('vi', c.ks, 90)); c.straight(1, 900 / IN) }
    } else if (vo45 > 0) { c.fit(K.fitting('vo', c.ks, 45)); vo45--; c.straight(1, 600 / IN) }
    // drop-out at the end and the equipment the cables go to
    const T = c.T, p = c.p
    if (Math.abs(T.y) < 0.5) {
      put(K.dropOut(c.ks), c.m, `Branch ${branchNo} · cable exit`, c.run)
      const e = K.equipment(equipNo++ % 2 ? 'lcs' : 'motor')
      const h = new THREE.Vector3(T.x, 0, T.z).normalize()
      const at = p.clone().add(h.clone().multiplyScalar(e.key.endsWith('motor') ? 900 : 600)); at.y = 0
      put(e, new THREE.Matrix4().makeBasis(h, up, h.clone().cross(up)).setPosition(at), `Branch ${branchNo} · equipment`, c.run)
    } else {
      const e = K.equipment(equipNo++ % 2 ? 'lcs' : 'motor'), at = p.clone(); at.y = 0
      const h = new THREE.Vector3(1, 0, 0)
      put(e, new THREE.Matrix4().makeBasis(h, up, h.clone().cross(up)).setPosition(at.add(new THREE.Vector3(500, 0, 0))), `Branch ${branchNo} · equipment`, c.run)
    }
    runs.push({ id: c.run, n: [`Branch ${branchNo}`, `الفرع ${branchNo}`], pts: [] })
  })

  /* ---- supports ---- */
  const rackAt: { p: THREE.Vector3; T: THREE.Vector3; ks: K.Spec; levels: number }[] = []
  const holdAt: { m: THREE.Matrix4; ks: K.Spec; run: string; anchor: boolean; guide: boolean }[] = []
  const shStations = sh ? stations(sh, reach + 2000) : []
  for (const s of segs) {
    if (s.vert) {
      for (let x = 600; x < s.len - 200; x += 1500) {
        const p = s.a.clone().add(s.T.clone().multiplyScalar(x))
        const fwd = new THREE.Vector3(-s.T.x, 0, -s.T.z)
        const h = fwd.lengthSq() > 1e-6 ? fwd.normalize() : new THREE.Vector3(1, 0, 0)
        put(K.riserPost(s.ks), new THREE.Matrix4().makeBasis(h, s.T.clone(), h.clone().cross(s.T)).setPosition(p), `${s.run} · vertical support`, s.run)
      }
      continue
    }
    if (s.level > 0) continue // upper tiers sit on the same rack frames (below)
    if (sh && s.run === 'main') {
      // the shared rack frames: a hold-down where this stretch crosses a frame
      const P: number[] = []
      for (const st of shStations) {
        if (st.corner) continue
        const q = new THREE.Vector3(st.p.x, s.a.y, st.p.z).sub(s.a), along = q.dot(s.T)
        if (along > 150 && along < s.len - 150 && q.sub(s.T.clone().multiplyScalar(along)).length() < 60) P.push(along)
      }
      const exps = s.joints.filter(j => j > 0), bounds = [0, ...exps, s.len], anchors = new Set<number>()
      for (let i = 0; i < bounds.length - 1; i++) {
        const mid = (bounds[i] + bounds[i + 1]) / 2
        let bi = -1, bd = Infinity
        P.forEach((x, j) => { const d = Math.abs(x - mid); if (x > bounds[i] && x < bounds[i + 1] && d < bd) { bd = d; bi = j } })
        if (bi >= 0) anchors.add(bi)
      }
      const Th = s.T.clone().setY(0).normalize(), b = Th.clone().cross(up)
      P.forEach((x, j) => holdAt.push({ m: new THREE.Matrix4().makeBasis(Th, up, b).setPosition(s.a.clone().add(s.T.clone().multiplyScalar(x))), ks: s.ks, run: s.run, anchor: anchors.has(j), guide: !anchors.has(j) && j % 2 === 1 }))
      continue
    }
    const pos: number[] = []
    if (s.afterFit) pos.push(Math.min(450, s.len / 2))
    for (let x = s.afterFit ? 450 + span : span / 2; x < s.len - 300; x += span) pos.push(x)
    if (s.beforeFit && s.len > 900) pos.push(s.len - 450)
    pos.sort((a, b) => a - b)
    const P = pos.filter((x, i) => i === 0 || x - pos[i - 1] > 500)
    // expansion segments along this straight stretch: anchor at the support nearest each segment's middle
    const exps = s.joints.filter(j => j > 0)
    const bounds = [0, ...exps, s.len]
    const anchors = new Set<number>()
    for (let i = 0; i < bounds.length - 1; i++) {
      const mid = (bounds[i] + bounds[i + 1]) / 2
      let bi = -1, bd = Infinity
      P.forEach((x, j) => { const d = Math.abs(x - mid); if (x > bounds[i] && x < bounds[i + 1] && d < bd) { bd = d; bi = j } })
      if (bi >= 0) anchors.add(bi)
    }
    P.forEach((x, j) => {
      const p = s.a.clone().add(s.T.clone().multiplyScalar(x))
      const Th = s.T.clone().setY(0).normalize(), b = Th.clone().cross(up)
      const m = new THREE.Matrix4().makeBasis(Th, up, b).setPosition(p)
      if (s.run === 'main' || s.run.startsWith('tier')) {
        if (s.level === 0) rackAt.push({ p, T: Th, ks: s.ks, levels: L })
        holdAt.push({ m, ks: s.ks, run: s.run, anchor: anchors.has(j), guide: !anchors.has(j) && j % 2 === 1 })
      } else trapeze(m, s.ks, s.run)
    })
  }
  for (const f of fitMids) {
    const Th = f.T.clone().setY(0).normalize(), b = Th.clone().cross(up), m = new THREE.Matrix4().makeBasis(Th, up, b).setPosition(f.p)
    if (f.spine && f.level === 0 && sh) holdAt.push({ m, ks: f.ks, run: f.run, anchor: false, guide: true })
    else if (f.spine && f.level === 0) { rackAt.push({ p: f.p, T: Th, ks: f.ks, levels: L }); holdAt.push({ m, ks: f.ks, run: f.run, anchor: false, guide: true }) } else trapeze(m, f.ks, f.run)
  }
  function trapeze(m: THREE.Matrix4, ks: K.Spec, run: string) {
    const kit = K.trapezeKit(ks)
    put(kit, m, `${run} · trapeze`, run)
    const p = new THREE.Vector3().setFromMatrixPosition(m), Th = new THREE.Vector3().setFromMatrixColumn(m, 0), b = new THREE.Vector3().setFromMatrixColumn(m, 2)
    const Lc = (({ 6: 16, 9: 18, 12: 22, 18: 28, 24: 34, 30: 40, 36: 46 } as Record<number, number>)[ks.w] ?? ks.w + 10) * IN
    const top = p.y + 1500
    for (const sd of [1, -1]) {
      const rp = p.clone().add(b.clone().multiplyScalar(sd * (Lc / 2 - 38)))
      const y0 = rp.y - 41.3 - 22
      put(K.rod(), new THREE.Matrix4().makeBasis(Th, up, b).setPosition(rp.x, y0, rp.z).multiply(new THREE.Matrix4().makeScale(1, top - y0 - 14, 1)), `${run} · hanger rod`, run)
      put(K.rodTop(), new THREE.Matrix4().makeBasis(Th, up, b).setPosition(rp.x, top, rp.z), `${run} · rod beam clamp`, run)
    }
    // overhead steel the rods hang from
    const bw = Lc + 600
    put(K.rackSteel('beam'), new THREE.Matrix4().makeBasis(Th, up, b).setPosition(p.clone().add(b.clone().multiplyScalar(-bw / 2)).setY(top + 200)).multiply(new THREE.Matrix4().makeScale(1, 1, bw)), `${run} · overhead steel`, 'rack')
  }
  // rack frames: two columns and a beam under each tier
  for (const r of rackAt) {
    const W = r.ks.w * IN, half = W / 2 + 550, b = r.T.clone().cross(up)
    const topY = r.p.y + (r.levels - 1) * TIER + 300
    for (const sd of [1, -1]) {
      const c = r.p.clone().add(b.clone().multiplyScalar(sd * half)).setY(0)
      put(K.rackSteel('col'), new THREE.Matrix4().makeBasis(r.T, up, b).setPosition(c).multiply(new THREE.Matrix4().makeScale(1, topY, 1)), 'Pipe rack column', 'rack')
    }
    for (let k = 0; k < r.levels; k++) {
      const s = r.p.clone().add(b.clone().multiplyScalar(-half - 100)).setY(r.p.y + k * TIER)
      put(K.rackSteel('beam'), new THREE.Matrix4().makeBasis(r.T, up, b).setPosition(s).multiply(new THREE.Matrix4().makeScale(1, 1, 2 * half + 200)), `Pipe rack beam, tier ${k + 1}`, 'rack')
    }
  }
  // hold-downs and guides (two per tray per support), anchors at the middle of each expansion segment
  holdAt.forEach(h => {
    if (h.anchor) put(K.beamClamp(h.ks, false), h.m, `${h.run} · anchor support`, h.run)
    else if (h.guide) put(K.beamClamp(h.ks, true), h.m, `${h.run} · guide support`, h.run)
  })
  // upper tiers get the same hold-downs on the shared rack frames along the first leg
  for (let k = 1; k < L; k++) {
    holdAt.filter(h => h.run === 'main').forEach(h => {
      const p = new THREE.Vector3().setFromMatrixPosition(h.m)
      const lp = new THREE.Vector3().setFromMatrixPosition(legStart), T0 = new THREE.Vector3().setFromMatrixColumn(legStart, 0)
      const along = p.clone().sub(lp).dot(T0), lat = p.clone().sub(lp).sub(T0.clone().multiplyScalar(along)).setY(0).length()
      if (along < 300 || along > upperN * SEC - 300 || lat > 50) return
      const m = h.m.clone(); m.elements[13] += k * TIER
      if (h.anchor) put(K.beamClamp(h.ks, false), m, `Tier ${k + 1} · anchor support`, `tier${k + 1}`)
      else if (h.guide) put(K.beamClamp(h.ks, true), m, `Tier ${k + 1} · guide support`, `tier${k + 1}`)
    })
  }

  /* ---- covers, clamps, earthing ---- */
  if (sp.cover !== 'none' && mtl === 'wm') notes.push(['Wire basket: covers are not drawn; Flextray covers are a separate item to confirm.', 'السلة السلكية: الأغطية غير مرسومة؛ أغطية Flextray بند منفصل للتأكيد.'])
  if (sp.cover !== 'none' && mtl !== 'wm') {
    const clenIn = sp.finish === 'G' ? 72 : 144, CL = clenIn * IN
    for (const s of segs.filter(x => !x.vert)) {
      const b = s.T.clone().cross(s.T.y > 0.5 ? new THREE.Vector3(1, 0, 0) : up).normalize()
      const Nn = b.clone().cross(s.T).normalize()
      for (let x = 0; x < s.len - 50; x += CL) {
        const m = new THREE.Matrix4().makeBasis(s.T, Nn, b).setPosition(s.a.clone().add(s.T.clone().multiplyScalar(x)))
        const cut = Math.min(CL, s.len - x)
        put(K.cover(s.ks, sp.cover as 'solid' | 'ventilated', clenIn, undefined, undefined, cut < CL - 1 ? cut : undefined), m, `${s.run} · cover`, s.run)
        for (const u of [0.25, 0.75]) if (u * cut < cut - 60) put(K.coverClamp(s.ks), m.clone().multiply(new THREE.Matrix4().makeTranslation(u * cut, 0, 0)), `${s.run} · cover clamp`, s.run)
      }
    }
    // fitting covers follow each fitting's own centreline
    for (const it of [...insts]) {
      const d = items.get(it.item)!
      if (d.kind !== 'fit' || !d.path || it.run.startsWith('tier')) continue
      const typ = sp.cover === 'solid' ? '80' : '81', suf = d.pn.replace(/^\d[PG]-\d{2}-/, ''), rail = d.pn[0]
      const fpn = `${typ}2${sp.finish}-${d.pn.split('-')[1]}-${suf}${/VO/.test(suf) ? `-${rail}` : ''}`
      const fks = ksOfFit(d, ks0)
      if (/HT|HX/.test(d.pn)) { put(K.teeCover(fks, sp.cover as 'solid' | 'ventilated', /HX/.test(d.pn), fpn), it.m, `${it.run} · fitting cover`, it.run); continue }
      const fs = fitFrames(d)
      if (!fs) continue
      put(K.cover(fks, sp.cover as 'solid' | 'ventilated', 0, fs as never, fpn), it.m, `${it.run} · fitting cover`, it.run)
    }
  }
  // ground wire clamp on every straight of the main run, and the earth conductor along it
  insts.filter(x => x.run === 'main' && items.get(x.item)?.kind === 'str').forEach(x => {
    const d = items.get(x.item)!
    if (Math.abs(new THREE.Vector3().setFromMatrixColumn(x.m, 0).y) > 0.5) return
    put(K.groundClamp(ksOfStr(d, ks0)), x.m.clone().multiply(new THREE.Matrix4().makeTranslation(d.len / 2, 0, 0)), 'Main run · ground clamp', 'main')
  })
  const cpts = earthPath(condPts, ks0)
  if (cpts.length > 1) put(K.conductor(cpts), new THREE.Matrix4(), 'Main run · earth conductor', 'main')

  /* ---- bounds, walk path, reconciliation with the quote ---- */
  const box = new THREE.Box3()
  for (const i of insts) box.expandByPoint(new THREE.Vector3().setFromMatrixPosition(i.m))
  const walk = condPts.length ? condPts.map(p => p.clone().add(new THREE.Vector3(0, 1700, 0))) : [new THREE.Vector3(0, Yb + 1700, 0)]
  let recon = reconcile(quote, items, insts)
  if (mtl !== 'st') {
    // rename every catalog item for the material; the reconciliation keeps its quantities under the new codes
    const map = new Map<string, string>()
    for (const [k, d] of items) {
      const kw = d.kind === 'trap' ? +(/55(\d{2})/.exec(d.pn)?.[1] ?? ks0.w) : d.kind === 'str' ? ksOfStr(d, ks0).w : d.kind === 'fit' ? ksOfFit(d, ks0).w : ks0.w
      const nd = forMaterial(d, mtl, { ...ks0, w: kw })
      map.set(d.pn, nd.pn); items.set(k, nd)
    }
    const rm = new Map<string, Recon>()
    for (const r of recon) {
      const pn = map.get(r.pn) ?? r.pn, e = rm.get(pn)
      if (!e) rm.set(pn, { ...r, pn })
      else { e.built += r.built; e.quoted = e.quoted == null && r.quoted == null ? null : (e.quoted ?? 0) + (r.quoted ?? 0) }
    }
    recon = [...rm.values()]
  }
  return { spec: sp, quote, ks: ks0, items, insts, runs, recon, notes, box, walk, reach }
}

function ksOfStr(d: K.ItemDef, ks: K.Spec): K.Spec { const m = /^(\d{3})([PG])(\d{2})-(\d{2})-/.exec(d.pn); return m ? { ...ks, w: +m[4] } : ks }
function ksOfFit(d: K.ItemDef, ks: K.Spec): K.Spec { const m = /^\d[PG]-(\d{2})-/.exec(d.pn); return m ? { ...ks, w: +m[1] } : ks }
// rebuild the frames of a bend from its stored centreline (for its cover)
function fitFrames(d: K.ItemDef) {
  const pts = d.path!
  if (pts.length < 3 || /HT|HX|SR/.test(d.pn)) return null
  const out: { p: THREE.Vector3; T: THREE.Vector3; N: THREE.Vector3; B: THREE.Vector3 }[] = []
  const vertical = /VO|VI/.test(d.pn)
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]
    const T = b.clone().sub(a).normalize()
    const B = vertical ? new THREE.Vector3(0, 0, 1) : T.clone().cross(up).normalize()
    const N = B.clone().cross(T).normalize()
    out.push({ p: pts[i].clone(), T, N, B })
  }
  return out
}
function earthPath(pts: THREE.Vector3[], ks: K.Spec) {
  const r = K.railOf(ks.series), out: THREE.Vector3[] = []
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]
    const T = b.clone().sub(a); T.y = 0
    if (T.lengthSq() < 1) continue
    const side = T.normalize().cross(up).normalize().multiplyScalar(ks.w * IN / 2 + r.D + 20)
    const q = pts[i].clone().add(side).add(new THREE.Vector3(0, r.A - 25, 0))
    if (!out.length || out[out.length - 1].distanceTo(q) > 5) out.push(q)
  }
  return out
}

function reconcile(q: Quote, items: Map<string, K.ItemDef>, insts: Inst[]): Recon[] {
  const built = new Map<string, { n: K.Tx; q: number; unit: string; kind: K.Kind; cut: number }>()
  for (const i of insts) {
    const d = items.get(i.item)!
    if (d.kind === 'rack' || d.kind === 'equip' || d.kind === 'cond') continue
    const [per, unit] = PER[d.kind] ?? [1, 'pc']
    const e = built.get(d.pn) ?? { n: d.n, q: 0, unit, kind: d.kind, cut: 0 }
    e.q += per; if (d.kind === 'str' && /cut/.test(d.n[0])) e.cut++
    built.set(d.pn, e)
  }
  const out: Recon[] = []
  const seen = new Set<string>()
  for (const l of q.lines) {
    const b = built.get(l.pn)
    seen.add(l.pn)
    const qd = l.qty, bq = b?.q ?? 0
    const note: K.Tx = !b ? (/B22|ATR|BF|FRP/.test(l.pn) ? ['The 3D route hangs branches on catalog trapeze kits (channel, clamps and hardware in one box) and sits the main run on the pipe rack.', 'المسار ثلاثي الأبعاد يعلق الفروع على أطقم الترابيز ويضع المسار الرئيسي على حامل الأنابيب.'] : ['Not placed in the 3D route.', 'غير موضوع في المسار.'])
      : bq === qd ? ['Matches the quote.', 'مطابق للعرض.']
      : bq > qd ? [`The route needs ${bq - qd} more than quoted.`, `المسار يحتاج ${bq - qd} أكثر من العرض.`]
      : [`The quote has ${qd - bq} more than this route uses (spares or another layout).`, `العرض فيه ${qd - bq} أكثر مما يستخدمه المسار.`]
    out.push({ pn: l.pn, n: b?.n ?? [l.desc, l.desc], quoted: qd, built: bq, unit: l.unit, note: b?.kind === 'str' && b.cut ? [`${note[0]} ${b.cut} of them are field cut (riser, drops, short pieces).`, `${note[1]} منها ${b.cut} مقصوصة في الموقع.`] : note })
  }
  // standard splice plates come with sections and fittings: compare joints with what is included
  let incl = 0, joints = 0
  for (const i of insts) {
    const d = items.get(i.item)!
    if (d.kind === 'str') incl += 1
    if (d.kind === 'fit') incl += /HX/.test(d.pn) ? 3 : /HT/.test(d.pn) ? 2 : 1
    if (d.kind === 'spl') joints++
  }
  for (const [pn, b] of built) {
    if (seen.has(pn)) continue
    if (b.kind === 'spl') { out.push({ pn, n: b.n, quoted: null, built: b.q, unit: b.unit, note: joints <= incl ? [`Included with the sections and fittings (${incl} pairs come in the boxes).`, `مرفقة مع المقاطع والقطع (${incl} زوجًا).`] : [`${joints - incl} pairs more than come with the sections and fittings: order them.`, `${joints - incl} زوجًا أكثر مما يرفق: اطلبها.`] }); continue }
    out.push({ pn, n: b.n, quoted: null, built: b.q, unit: b.unit, note: b.kind === 'trap' ? ['Catalog trapeze kit for the branches; quote it or the loose channel and hardware.', 'طقم ترابيز للفروع؛ أضفه للعرض أو القناة والعتاد منفصلين.']
      : b.kind === 'fcov' ? ['Fitting cover on the route; confirm the code with Eaton.', 'غطاء قطعة خاصة؛ أكد الرقم مع إيتون.']
      : b.kind === 'drop' ? ['Where cables leave the tray at a branch end: protects the insulation. Add to the quote.', 'عند خروج الكابلات من نهاية الفرع: يحمي العزل. أضفه للعرض.']
      : b.kind === 'gclamp' ? ['Bonds the earth conductor to each section; add if the specification asks for a separate earth.', 'يربط موصل التأريض بكل مقطع؛ أضفه إن طلبت المواصفة تأريضًا منفصلًا.']
      : b.kind === 'post' ? ['Supports for the vertical runs (riser and drops).', 'دعامات المسارات الرأسية.']
      : b.kind === 'rod' ? ['Hanger rods and beam clamps for the trapezes, cut to length.', 'قضبان التعليق ومشابك العوارض للترابيز.']
      : ['Used on the 3D route but not in the quote.', 'مستخدم في المسار لكنه ليس في العرض.'] })
  }
  return out
}

/* ---- a whole inquiry with several tray systems (power, control, instrument, lighting …) ---- */
// Each system is laid out as its own route by buildProject, then placed beside the previous one on the plot, with a
// clear corridor between them; parts that are the same catalog item share one model, so a big inquiry stays fast.
export function buildSite(list: TraySys[], layout: 'rack' | 'apart' = 'rack'): Project {
  if (list.length === 1) {
    const p = buildProject(list[0].spec, list[0].quote)
    return { ...p, systems: [sysInfo(list[0], p, 0, p.insts.length, new THREE.Vector3())] }
  }
  if (layout === 'rack') return buildRack(list)
  const parts = list.map(s => buildProject(s.spec, s.quote))
  const items = new Map<string, K.ItemDef>(), insts: Inst[] = [], runs: Run[] = [], notes: K.Tx[] = [], systems: SysInfo[] = []
  const box = new THREE.Box3(), walk: THREE.Vector3[] = []
  let z = 0
  parts.forEach((p, i) => {
    const s = list[i]
    const dz = i === 0 ? 0 : z - p.box.min.z + 9000
    const off = new THREE.Matrix4().makeTranslation(0, 0, dz)
    for (const [k, d] of p.items) { if (!items.has(k)) items.set(k, d); else if (items.get(k) !== d) d.pieces.forEach(pc => pc.geo.dispose()) }
    const from = insts.length
    const tagN = s.n[0]
    for (const it of p.insts) insts.push({ item: it.item, m: off.clone().multiply(it.m), tag: `${tagN} · ${it.tag}`, run: `s${i + 1}:${it.run}` })
    for (const r of p.runs) runs.push({ id: `s${i + 1}:${r.id}`, n: [`${s.n[0]}: ${r.n[0]}`, `${s.n[1]}: ${r.n[1]}`], pts: r.pts.map(q => q.clone().add(new THREE.Vector3(0, 0, dz))) })
    p.notes.forEach(n => notes.push([`${s.n[0]}: ${n[0]}`, `${s.n[1]}: ${n[1]}`]))
    const b = p.box.clone().translate(new THREE.Vector3(0, 0, dz))
    box.union(b); z = b.max.z
    if (i === 0) walk.push(...p.walk)
    systems.push(sysInfo(s, p, from, insts.length, new THREE.Vector3((b.min.x + b.max.x) / 2, b.max.y, (b.min.z + b.max.z) / 2)))
  })
  // the quote against the route, summed over every system
  const rm = new Map<string, Recon>()
  for (const p of parts) for (const r of p.recon) {
    const e = rm.get(r.pn)
    if (!e) { rm.set(r.pn, { ...r }); continue }
    e.built += r.built
    e.quoted = e.quoted == null && r.quoted == null ? null : (e.quoted ?? 0) + (r.quoted ?? 0)
    const qd = e.quoted
    e.note = qd == null ? r.note : e.built === qd ? ['Matches the quote (all systems).', 'مطابق للعرض (كل الأنظمة).'] : e.built > qd ? [`The routes need ${e.built - qd} more than quoted.`, `المسارات تحتاج ${e.built - qd} أكثر من العرض.`] : [`The quote has ${qd - e.built} more than the routes use.`, `العرض فيه ${qd - e.built} أكثر مما تستخدمه المسارات.`]
  }
  const title = `${list.length} tray systems: ${list.map(s => s.n[0]).join(', ')}`
  const quote: Quote = { ...parts[0].quote, title, lines: parts.flatMap(p => p.quote.lines) }
  return { spec: parts[0].spec, quote, ks: parts[0].ks, items, insts, runs, recon: [...rm.values()], notes, box, walk, systems, layout: 'apart' }
}
// Every system on one multi-tier pipe rack: the first system on the top tier, the plan path shared, one set of frames
function buildRack(list: TraySys[]): Project {
  const secOf = (t: TraySpec) => (specFrom(t, quoteTray(t)).series.startsWith('2') ? 144 : 240) * IN
  const est = Math.max(...list.map(t => t.spec.runM * 1000 * 0.6), 30000)
  const legs = [0.42, 0.33, 0.25].map(f => Math.round((est * f) / 100) * 100)
  const span = Math.max(1500, Math.min(...list.map(t => t.spec.spanM * 1000)))
  const n = list.length
  const parts = list.map((t, i) => buildProject(t.spec, t.quote, { y: Y1 + (n - 1 - i) * RACK_TIER, legs, turns: [1, -1], span, shift: (i % 4) * 0.37 * secOf(t.spec) }))
  const items = new Map<string, K.ItemDef>(), insts: Inst[] = [], runs: Run[] = [], notes: K.Tx[] = [], systems: SysInfo[] = []
  const box = new THREE.Box3()
  parts.forEach((p, i) => {
    const s = list[i]
    for (const [k, d] of p.items) { if (!items.has(k)) items.set(k, d); else if (items.get(k) !== d) d.pieces.forEach(pc => pc.geo.dispose()) }
    const from = insts.length
    for (const it of p.insts) insts.push({ item: it.item, m: it.m.clone(), tag: `${s.n[0]} · ${it.tag}`, run: `s${i + 1}:${it.run}` })
    for (const r of p.runs) runs.push({ id: `s${i + 1}:${r.id}`, n: [`${s.n[0]}: ${r.n[0]}`, `${s.n[1]}: ${r.n[1]}`], pts: r.pts.map(q => q.clone()) })
    p.notes.forEach(x => notes.push([`${s.n[0]}: ${x[0]}`, `${s.n[1]}: ${x[1]}`]))
    box.union(p.box)
    systems.push(sysInfo(s, p, from, insts.length, new THREE.Vector3(legs[0] * (0.4 + (0.55 * i) / Math.max(1, n - 1)), Y1 + (n - 1 - i) * RACK_TIER + 250, 0)))
  })
  // the rack: two columns and one beam per tier at every frame, as far as the longest run reaches
  const reg = (d: K.ItemDef) => { if (!items.has(d.key)) items.set(d.key, d); return d.key }
  const put = (d: K.ItemDef, m: THREE.Matrix4, tag: string) => insts.push({ item: reg(d), m, tag, run: 'rack' })
  const maxW = Math.max(...parts.map(p => p.ks.w * IN)), half = maxW / 2 + 550
  const topY = Y1 + (n - 1) * RACK_TIER + 300
  const reach = Math.max(...parts.map(p => p.reach ?? 0))
  const sh: Shared = { y: 0, legs, turns: [1, -1], span, shift: 0 }
  const rf = insts.length
  for (const st of stations(sh, reach + 600)) {
    const b = st.T.clone().cross(up), hw = st.corner ? half * 1.25 : half
    const c0 = st.corner ? st.p.clone().add(b.clone().multiplyScalar(0)) : st.p
    for (const sd of [1, -1]) put(K.rackSteel('col'), new THREE.Matrix4().makeBasis(st.T, up, b).setPosition(c0.clone().add(b.clone().multiplyScalar(sd * hw)).setY(0)).multiply(new THREE.Matrix4().makeScale(1, topY, 1)), st.corner ? 'Pipe rack corner column' : 'Pipe rack column')
    for (let k = 0; k < n; k++) put(K.rackSteel('beam'), new THREE.Matrix4().makeBasis(st.T, up, b).setPosition(c0.clone().add(b.clone().multiplyScalar(-hw - 100)).setY(Y1 + k * RACK_TIER)).multiply(new THREE.Matrix4().makeScale(1, 1, 2 * hw + 200)), `Pipe rack beam, tier ${n - k}`)
  }
  for (let i = rf; i < insts.length; i++) box.expandByPoint(new THREE.Vector3().setFromMatrixPosition(insts[i].m))
  runs.push({ id: 'rack', n: ['Shared pipe rack (by others)', 'حامل الأنابيب المشترك (من الغير)'], pts: [] })
  notes.unshift([`All ${n} systems on one pipe rack: ${list.map((s, i) => `tier ${n - i} ${s.n[0]}`).join(', ')}. Frames every ${(span / 1000).toFixed(1)} m (the shortest span asked).`, `كل الأنظمة (${n}) على حامل واحد: ${list.map((s, i) => `الطابق ${n - i} ${s.n[1]}`).join('، ')}. إطار كل ${(span / 1000).toFixed(1)} م (أقصر بحر مطلوب).`])
  const rm = new Map<string, Recon>()
  for (const p of parts) for (const r of p.recon) {
    const e = rm.get(r.pn)
    if (!e) { rm.set(r.pn, { ...r }); continue }
    e.built += r.built
    e.quoted = e.quoted == null && r.quoted == null ? null : (e.quoted ?? 0) + (r.quoted ?? 0)
    const qd = e.quoted
    e.note = qd == null ? r.note : e.built === qd ? ['Matches the quote (all systems).', 'مطابق للعرض (كل الأنظمة).'] : e.built > qd ? [`The routes need ${e.built - qd} more than quoted.`, `المسارات تحتاج ${e.built - qd} أكثر من العرض.`] : [`The quote has ${qd - e.built} more than the routes use.`, `العرض فيه ${qd - e.built} أكثر مما تستخدمه المسارات.`]
  }
  const title = `${n} tray systems on one rack: ${list.map(s => s.n[0]).join(', ')}`
  const quote: Quote = { ...parts[0].quote, title, lines: parts.flatMap(p => p.quote.lines) }
  return { spec: parts[0].spec, quote, ks: parts[0].ks, items, insts, runs, recon: [...rm.values()], notes, box, walk: parts[0].walk, systems, layout: 'rack' }
}
function sysInfo(s: TraySys, p: Project, from: number, to: number, at: THREE.Vector3): SysInfo {
  let len = 0
  for (const i of p.insts) { const d = p.items.get(i.item)!; if (d.kind === 'str' || d.kind === 'fit') len += d.len }
  return { n: s.n, spec: s.spec, quote: p.quote, ks: p.ks, recon: p.recon, from, to, at, lenM: Math.round(len / 1000) }
}

// A typical large inquiry for a process plant: separate systems for power, control, instrument and lighting cables
export const LARGE_SAMPLE: TraySys[] = [
  { n: ['Power cables, 30 in ladder', 'كابلات القدرة، سلم 30 بوصة'], spec: { ...SAMPLE, widthIn: 30, runM: 240, levels: 2, hb90: 8, hb45: 2, vo90: 5, vi90: 3, ht: 3, hx: 1, sr: 1, redToIn: 18, cover: 'ventilated' } },
  { n: ['Control cables, 18 in ladder', 'كابلات التحكم، سلم 18 بوصة'], spec: { ...SAMPLE, widthIn: 18, runM: 180, levels: 1, hb90: 6, hb45: 2, vo90: 4, vi90: 2, ht: 3, hx: 0, sr: 0, cover: 'solid' } },
  { n: ['Instrument cables, 12 in ladder', 'كابلات الأجهزة، سلم 12 بوصة'], spec: { ...SAMPLE, widthIn: 12, rung: 6, runM: 150, levels: 1, hb90: 5, hb45: 0, vo90: 4, vi90: 2, ht: 4, hx: 0, sr: 0, cover: 'solid', radiusIn: 12 } },
  { n: ['Lighting and small power, 6 in ladder', 'الإنارة والقدرة الصغيرة، سلم 6 بوصة'], spec: { ...SAMPLE, widthIn: 6, rung: 9, runM: 90, levels: 1, hb90: 4, hb45: 0, vo90: 3, vi90: 1, ht: 2, hx: 0, sr: 0, cover: 'none', radiusIn: 12 } },
]
