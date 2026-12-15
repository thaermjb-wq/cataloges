// The practice question bank. Most questions are generated from the academy's own data (facilities, skids,
// electrical items, standards), so every answer is one the lessons teach and the bank grows with the content.
// The hand-written course questions (lessons.ts QUIZ) are included too.
import { FACILITIES, ITEMS, LOC_TX, ZONE_TX, type It, type Tx } from './facilities'
import { KB } from './facilities/analysis'
import * as EN from './lessons'
import * as AR from './lessons.ar'

export type Topic = 'haz' | 'fac' | 'prod' | 'std' | 'tray'
export type Q = { id: string; topic: Topic; q: Tx; opts: Tx[]; ok: number; ex: Tx }
export const TOPICS: Record<Topic, Tx> = {
  haz: ['Hazardous areas', 'المناطق الخطرة'], fac: ['Facilities and skids', 'المنشآت والوحدات'], prod: ['Ex products', 'منتجات Ex'],
  std: ['Standards', 'المعايير'], tray: ['Cable tray and the course', 'حوامل الكابلات والدورة'],
}

// deterministic shuffle, so a question keeps its option order between visits
function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }
function order<T>(id: string, xs: T[]): T[] { let h = hash(id); return xs.map(x => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; return [h, x] as const }).sort((a, b) => a[0] - b[0]).map(x => x[1]) }
function mk(id: string, topic: Topic, q: Tx, right: Tx, wrong: Tx[], ex: Tx): Q {
  const opts = order(id, [right, ...wrong.slice(0, 3)])
  return { id, topic, q, opts, ok: opts.indexOf(right), ex }
}

function build(): Q[] {
  const out: Q[] = []
  // course questions
  EN.QUIZ.forEach(([q, o, ok, ex], i) => { const a = AR.QUIZ[i]; out.push({ id: 'c' + i, topic: i < 6 ? 'haz' : 'tray', q: [q, a?.[0] ?? q], opts: o.map((x, j) => [x, a?.[1][j] ?? x] as Tx), ok, ex: [ex, a?.[3] ?? ex] }) })
  const zones = ['0', '1', '2', 'safe']
  for (const f of FACILITIES) for (const s of f.skids) {
    // zone of a skid
    if (zones.includes(s.zone)) out.push(mk(`z.${f.id}.${s.id}`, 'haz',
      [`${s.n[0]} (${f.n[0]}): what is its typical area classification?`, `${s.n[1]} (${f.n[1]}): ما تصنيف منطقتها النموذجي؟`],
      ZONE_TX[s.zone], zones.filter(z => z !== s.zone).map(z => ZONE_TX[z]),
      [`Typical for teaching: ${ZONE_TX[s.zone][0]}. The project's area classification drawing decides.`, `نموذجي للتعليم: ${ZONE_TX[s.zone][1]}. مخطط تصنيف المناطق في المشروع هو المرجع.`]))
    // indoor / outdoor
    out.push(mk(`l.${f.id}.${s.id}`, 'fac',
      [`Where is the ${s.n[0]} of a ${f.n[0]} usually installed?`, `أين تركب ${s.n[1]} في ${f.n[1]} عادة؟`],
      LOC_TX[s.loc], Object.keys(LOC_TX).filter(k => k !== s.loc).map(k => LOC_TX[k]),
      [s.d[0], s.d[1]]))
    // which item is needed most
    const top = (Object.entries(s.items) as [It, number][]).filter(([k]) => k !== 'tray' && k !== 'gland').sort((a, b) => b[1] - a[1])[0]
    if (top && top[1] > 1) {
      const safe = s.zone === 'safe'
      const wrong = ((safe ? ['lcs', 'esd', 'htp', 'ht', 'ijb'] : ['mcc', 'swg', 'ldb', 'ups', 'tr']) as It[]).filter(k => !s.items[k]).slice(0, 3).map(k => ITEMS[k].n)
      if (wrong.length === 3) out.push(mk(`i.${f.id}.${s.id}`, 'fac',
        safe ? [`Which of these is installed in the ${s.n[0]} (${f.n[0]})?`, `أي من هذه يركب في ${s.n[1]} (${f.n[1]})؟`]
          : [`Which of these is mounted out on the ${s.n[0]} itself (${f.n[0]}), not in the substation?`, `أي من هذه يركب على ${s.n[1]} نفسها (${f.n[1]})، وليس في المحطة الفرعية؟`],
        ITEMS[top[0]].n, wrong,
        [`Typically ${top[1]} × ${ITEMS[top[0]].n[0]} here. ${safe ? 'Field items such as LCS and ESD stations sit out in the process area.' : 'Switchgear, MCCs, UPS and transformers sit in the safe-area substation.'} ${s.x?.[0] ?? ''}`, `عادة ${top[1]} × ${ITEMS[top[0]].n[1]} هنا. ${safe ? 'المعدات الميدانية مثل محطات التحكم والإيقاف الطارئ تكون في منطقة العمليات.' : 'اللوحات ومراكز التحكم والطاقة غير المنقطعة والمحولات تكون في المحطة الفرعية الآمنة.'} ${s.x?.[1] ?? ''}`]))
    }
  }
  // facility gas group
  const groups: Tx[] = [['IIA', 'IIA'], ['IIB', 'IIB'], ['IIC', 'IIC']]
  for (const f of FACILITIES) if (f.gas !== '—') out.push(mk(`g.${f.id}`, 'haz',
    [`What gas group does the ${f.n[0]} mostly need?`, `ما مجموعة الغاز التي تحتاجها ${f.n[1]} غالبًا؟`],
    [f.gas, f.gas], groups.filter(g => g[0] !== f.gas), [f.area[0], f.area[1]]))
  // electrical items: typical Ex protection
  const its = Object.keys(ITEMS) as It[]
  for (const k of its) {
    const wrong = order('w' + k, its.filter(x => x !== k && ITEMS[x].ex.slice(0, 6) !== ITEMS[k].ex.slice(0, 6))).slice(0, 3).map(x => [ITEMS[x].ex, ITEMS[x].ex] as Tx)
    out.push(mk(`p.${k}`, 'prod', [`Which is the typical protection / marking for: ${ITEMS[k].n[0]}?`, `ما الحماية أو الترميز النموذجي لـ: ${ITEMS[k].n[1]}؟`],
      [ITEMS[k].ex, ITEMS[k].ex], wrong, ITEMS[k].d))
  }
  // standards
  const stds = Object.values(KB).flatMap(k => k.std).map(s => /^(.+?) \((.+)\)$/.exec(s)).filter((m): m is RegExpExecArray => !!m)
  const codes = [...new Set(stds.map(m => m[1]))]
  for (const m of stds) {
    const wrong = order('s' + m[1], codes.filter(c => c !== m[1])).slice(0, 3).map(c => [c, c] as Tx)
    out.push(mk(`s.${m[1]}`, 'std', [`Which standard is the reference for ${m[2]}?`, `أي معيار هو المرجع لـ ${m[2]}؟`], [m[1], m[1]], wrong,
      [`${m[1]} covers ${m[2]}. Always use the edition the project specifies.`, `${m[1]} يغطي ${m[2]}. استخدم دائمًا الإصدار الذي يحدده المشروع.`]))
  }
  const seen = new Set<string>()
  return out.filter(q => (seen.has(q.id) ? false : (seen.add(q.id), true)))
}
export const BANK: Q[] = build()
