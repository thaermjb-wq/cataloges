// Opens the full 3D tray system built from a quote: the inputs rebuild the route, the lines label the parts,
// and (optionally) the teacher walks the learner through it.
import type { Quote, TraySpec } from '../content/quoteCatalog'
import { setHandoff, setTrayHandoff } from './handoff'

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
