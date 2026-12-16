import { DEEP_OG } from './og'
import { DEEP_EX } from './ex'
import { DEEP_TRAY } from './tray'
import type { DeepChapter, Track } from './types'
export * from './types'
export const DEEP: DeepChapter[] = [...DEEP_OG, ...DEEP_EX, ...DEEP_TRAY]
export const deepFor = (t: Track) => DEEP.filter(c => c.track === t)
