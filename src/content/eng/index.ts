// The engineering knowledge base: product types, their characteristics, and the link from an ordering-code
// segment to the characteristic it encodes.
import { COMMON } from './common'
import { LIGHT } from './light'
import { BOXES } from './boxes'
import { POWER } from './power'
import { GLAND } from './gland'
import { TRAY } from './tray'
import { TYPES } from './types.data'
import type { EChar, EType } from './types'
export type { EChar, EType, EOpt } from './types'

export const CHARS: Record<string, EChar> = Object.fromEntries([...COMMON, ...LIGHT, ...BOXES, ...POWER, ...GLAND, ...TRAY].map(c => [c.id, c]))
export const ETYPES: Record<string, EType> = Object.fromEntries(TYPES.map(t => [t.id, t]))

// which product type a stage group of the Ex products tree belongs to
const BY_GROUP: Record<string, string> = {
  'inc.tr': 'cprot', 'inc.main': 'cprot',
  'mcc.asm': 'db', 'mcc.enc': 'db', 'mcc.cmp': 'cprot',
  'db.empty': 'db', 'db.dbI': 'db', 'db.dbN': 'db', 'db.dbc': 'cprot',
  'motor.prot': 'cprot', 'motor.jb': 'jb', 'motor.lcsI': 'lcs', 'motor.lcsN': 'lcs', 'motor.lcsc': 'acc',
  'light.prot': 'cprot', 'light.jb': 'jb', 'light.lin': 'light', 'light.flood': 'light', 'light.bay': 'light', 'light.wall': 'light', 'light.em': 'light', 'light.spec': 'light', 'light.sp': 'acc', 'light.mnt': 'acc',
  'power.prot': 'cprot', 'power.jb': 'jb', 'power.sock': 'plug', 'power.sockn': 'plug', 'power.socka': 'acc',
  'inst.ijb': 'jb', 'inst.mar': 'jb', 'inst.fb': 'jb', 'inst.ic': 'acc',
  'acc.entry': 'gland', 'acc.mech': 'acc', 'acc.env': 'acc', 'acc.earth': 'acc',
}
// a group whose products carry only part of the type's characteristics (an empty enclosure has no breakers)
const BOX_ONLY = ['dbtype', 'size', 'mat', 'entry', 'earth', 'prot', 'epl', 'gas', 'tclass', 'amb', 'ip', 'ik', 'cert']
const GROUP_CHARS: Record<string, string[]> = { 'db.empty': BOX_ONLY, 'mcc.enc': BOX_ONLY }
export const charsFor = (stage?: string, group?: string): string[] | null => (stage && group ? GROUP_CHARS[`${stage}.${group}`] ?? null : null)
export const typeOf = (stage?: string, group?: string): EType | null => (stage && group && BY_GROUP[`${stage}.${group}`] ? ETYPES[BY_GROUP[`${stage}.${group}`]] : null)

// the characteristic an ordering-code segment encodes: an explicit id wins, else the first keyword match
// among the type's characteristics (fixed prefixes match nothing)
export function charOf(seg: { t: string; ch?: string; o?: unknown[] }, type: EType | null): EChar | null {
  if (seg.ch && CHARS[seg.ch]) return CHARS[seg.ch]
  if (/prefix|fixed|product\b|^series$|^product$/i.test(seg.t) && !seg.o?.length) return null
  const ids = type?.chars ?? Object.keys(CHARS)
  for (const id of ids) if (CHARS[id]?.kw.test(seg.t)) return CHARS[id]
  return null
}
