import { DEEP_OG } from './og'
import { DEEP_EX } from './ex'
import { DEEP_TRAY } from './tray'
import { DEEP_FAC } from './fac'
import type { DeepChapter, Track } from './types'
export * from './types'
export const DEEP: DeepChapter[] = [...DEEP_OG, ...DEEP_EX, ...DEEP_TRAY, ...DEEP_FAC]
// facility chapters are read on each facility's page, not in the section's general library
export const deepFor = (t: Track) => DEEP.filter(c => c.track === t && !DEEP_FAC.includes(c))
