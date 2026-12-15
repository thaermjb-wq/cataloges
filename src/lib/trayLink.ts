// Opens the full 3D tray system built from a quote: the inputs rebuild the route, the lines label the parts,
// and (optionally) the teacher walks the learner through it.
import type { Quote, TraySpec } from '../content/quoteCatalog'
import { setHandoff, setTrayHandoff } from './handoff'
import type { TraySys } from './trayLayout'

export const isSteelTray = (q: Quote) => q.product === 'ct' && q.variant !== 11
export function openTraySystem(spec: TraySpec, q: Quote, lang: 'en' | 'ar', ask?: { question?: string; context: string }) {
  setTrayHandoff({ spec, quote: q })
  if (ask) {
    const question = ask.question ?? (lang === 'ar'
      ? 'امشِ بي على المسار ثلاثي الأبعاد المبني من عرض السعر هذا: كل رقم قطعة وأين يقع على المسار، ولماذا اخترناه، وما الذي يجب تأكيده قبل إرسال السعر.'
      : 'Walk me along the 3D route built from this quote: each part number, where it sits on the route, why it was chosen, and what to confirm before we send the price.')
    setHandoff({ view: { product: 'ctproj', focus: [] }, question, context: ask.context })
  }
  location.hash = '#tray/project'
}

// Several tray items of one inquiry (power, control, instrument …) built together as one project, one route each.
export function openTraySystems(list: { name: string; spec: TraySpec; quote: Quote }[], lang: 'en' | 'ar') {
  if (!list.length) return
  const systems: TraySys[] = list.map(x => ({ n: [x.name, x.name], spec: x.spec, quote: x.quote }))
  setTrayHandoff({ spec: list[0].spec, quote: list[0].quote, systems })
  setHandoff({ view: { product: 'ctproj', focus: [] }, question: lang === 'ar' ? `امشِ بي على أنظمة الحوامل الـ${list.length} المبنية من هذا الطلب: لكل نظام عرضه وطوله وقطعه، وما الذي يجب تأكيده قبل التسعير.` : `Walk me through the ${list.length} tray systems built from this inquiry: for each one its width, length and parts, and what to confirm before pricing.`, context: JSON.stringify(list.map(x => ({ name: x.name, title: x.quote.title, lines: x.quote.lines.length }))) })
  location.hash = '#tray/project'
}
