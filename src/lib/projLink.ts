// Links between sections: find the market-register projects (RADAR / HAZEL) that a piece of text names, such as an RFQ's
// project block, a question to Claude or an approved conversation, so the portal can point to the project with one click.
// A match needs the project's own name (or two of its distinctive words, or its Arabic name); generic words never match.
import { memory } from './memory'
import type { MProject } from './marketTypes'

const GENERIC = new Set(('project projects phase stage development field fields plant plants oil gas lng lpg ngl crude facility facilities ' +
  'station stations upgrade expansion new the and of for in at to a an by with on from package packages epc feed works work ' +
  'company co ltd llc pjsc saoc saog national north south east west central upstream midstream downstream offshore onshore ' +
  'pipeline pipelines unit units system systems area areas complex terminal refinery processing treatment power main').split(' '))
const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const words = (s: string) => norm(s).split(' ').filter(w => w.length > 2 && !GENERIC.has(w) && !/^\d+$/.test(w))

export const projHref = (p: MProject) => `#mi/learn?c=${p.country}&s=${p.stream}&p=${p.id}`

export function findProjects(text: string, max = 3): MProject[] {
  const t = ' ' + norm(text) + ' '
  if (t.trim().length < 4) return []
  const have = new Set(t.split(' '))
  const scored = memory().mp.filter(p => !p.archived).map(p => {
    const n = norm(p.name), ar = p.nameAr ? norm(p.nameAr) : ''
    let s = 0
    if (n.length > 5 && t.includes(' ' + n + ' ')) s += 10
    if (ar.length > 3 && t.includes(' ' + ar + ' ')) s += 10
    const ws = [...new Set(words(p.name))]
    const hit = ws.filter(w => have.has(w)).length
    if (hit >= 2 || (hit === 1 && ws.length === 1 && ws[0].length > 5)) s += hit * 2
    return { p, s }
  }).filter(x => x.s >= 2).sort((a, b) => b.s - a.s)
  return scored.slice(0, max).map(x => x.p)
}
