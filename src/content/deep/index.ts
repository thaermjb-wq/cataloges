import { DEEP_OG } from './og'
import { DEEP_EX } from './ex'
import { DEEP_TRAY } from './tray'
import { DEEP_GROUPS } from './groups'
import type { DeepChapter, Track } from './types'
export * from './types'
export const DEEP: DeepChapter[] = [...DEEP_OG, ...DEEP_EX, ...DEEP_TRAY, ...DEEP_GROUPS]
export const deepFor = (t: Track) => DEEP.filter(c => c.track === t)
export const deepIds = (ids: string[]) => ids.map(id => DEEP.find(c => c.id === id)).filter((c): c is DeepChapter => !!c)
