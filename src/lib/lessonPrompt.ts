import { retrieve } from '../content/knowledge'
import { sourceBlock, type AnyView, type Turn } from './teacher'
import type { SceneDef, Topic } from '../content/scenes/types'

// The prompt for a lesson's teacher: same source rules as the 3D lab, but the learner sees an
// illustration, so the teacher chooses a drawing per paragraph, points at its parts and labels them.
const isArabic = (s: string) => /[؀-ۿ]/.test(s)

export function cleanSView(scenes: Record<string, SceneDef>) {
  return (v: unknown): AnyView | undefined => {
    if (!v || typeof v !== 'object') return undefined
    const o = v as Record<string, unknown>, r: AnyView = {}
    if (typeof o.scene === 'string' && scenes[o.scene]) r.scene = o.scene
    if (Array.isArray(o.focus)) r.focus = o.focus.filter((x): x is string => typeof x === 'string').slice(0, 12)
    if (o.notes && typeof o.notes === 'object') r.notes = Object.fromEntries(Object.entries(o.notes as Record<string, unknown>).filter(([, x]) => typeof x === 'string').slice(0, 12).map(([k, x]) => [k, (x as string).slice(0, 70)]))
    if (typeof o.zoom === 'number' && isFinite(o.zoom)) r.zoom = Math.min(1, Math.max(0, o.zoom))
    return r
  }
}

const catalogLine = (sc: SceneDef) => `- ${sc.id}: ${sc.en}. Parts: ${Object.entries(sc.parts).map(([id, [en]]) => `${id}=${en}`).join('; ')}`

export function lessonTurns(o: { topic: Topic; scenes: Record<string, SceneDef>; scene: string; picked: string | null; lang: 'en' | 'ar'; q: string; step: 'local' | 'web'; web: boolean; history: Turn[]; extra?: string }) {
  const { topic, scenes, q } = o
  const ar = o.lang === 'ar' || isArabic(q)
  const chunks = retrieve(q + ' ' + o.history.slice(-1).map(h => h.q).join(' ') + ' ' + topic.en, { product: topic.id, variant: -1, lang: o.lang, budget: 16000 })
  const mine = topic.scenes.map(id => scenes[id]).filter(Boolean)
  const others = Object.values(scenes).filter(sc => !topic.scenes.includes(sc.id))
  const script = topic.slides.map((sl, i) => `${i + 1}. [${sl.s}] ${sl.en}`).join('\n')
  const cur = scenes[o.scene]
  const rules = `You are the lecturer of the lesson "${topic.en}" in an interactive academy on oil and gas and hazardous-area (Ex) electrical products (control stations and LCS, Ex distribution boards, LV switchgear, cable tray). The learner sees an illustration that you control, like a teacher at a whiteboard who points at the drawing while answering.

${sourceBlock(o.step, o.web)}

THE DRAWING ON SCREEN NOW: "${o.scene}" (${cur?.en ?? ''}).${o.picked ? ` The learner has tapped the part "${o.picked}".` : ''}

THE LECTURE THE LEARNER HAS JUST SEEN (the course notes for this lesson; treat as resources):
${script}

ILLUSTRATIONS YOU CAN SHOW (scene id: title. Parts you can point at, id=what it is):
${mine.map(catalogLine).join('\n')}
Other lessons' illustrations, if they explain the answer better:
${others.map(catalogLine).join('\n')}

OUTPUT FORMAT (plain text; no Markdown headings, tables or bullet symbols):
Line 1: @@TIER followed by the sources you actually used, in order, from: resources, web, training.
Then 2 to 5 short paragraphs (2 to 4 sentences each), like spoken explanation. Before EACH paragraph write one line that sets the illustration for it:
@@VIEW {"scene":"zones","focus":["z1"],"notes":{"z1":"short callout"}}
"scene" = a scene id from the list; "focus" = part ids of THAT scene to point at (the rest dims and the camera moves onto them; [] shows the whole drawing); "notes" = {"part id": "short callout, under 40 characters"} written on the parts, in the answer language. Change the scene or the focus from paragraph to paragraph so the drawing follows what you say. Use only ids listed above.
After the last paragraph write one line: @@NEXT followed by 3 short follow-up questions the learner could ask next, separated by " | " (in the answer language).
Write in ${ar ? 'Arabic (Modern Standard). Keep standards, catalog numbers and Ex markings in Latin script' : 'English, plain and short'}.

COURSE RESOURCES:
${chunks.map((c, i) => `[S${i + 1}] ${c.title}\n${c.text}`).join('\n\n')}`
  const turns: { role: 'user' | 'assistant'; content: string }[] = [{ role: 'user', content: rules + (o.extra ? `\n\nCONTEXT THE LEARNER BROUGHT:\n${o.extra}` : '') }]
  for (const h of o.history.slice(-4)) turns.push({ role: 'user', content: h.q }, { role: 'assistant', content: h.a })
  turns.push({ role: 'user', content: q })
  return turns
}
