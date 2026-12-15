import type { SceneDef, Topic } from './types'
import { ETO, ETO_SCENES } from './eto'
import { HAZ, HAZ_SCENES } from './haz'
import { MAP, MAP_SCENES } from './map'
import { ME, ME_SCENES } from './me'
import { OG, OG_SCENES } from './og'
import { PROC, PROC_SCENES } from './process'
import { TRAYT, TRAY_SCENES } from './tray'

// Every illustration and every lesson. A teacher in one lesson may show another lesson's drawing.
const ALL: SceneDef[] = [...OG_SCENES, ...ME_SCENES, ...HAZ_SCENES, ...ETO_SCENES, ...TRAY_SCENES, ...PROC_SCENES, ...MAP_SCENES]
export const SCENES: Record<string, SceneDef> = Object.fromEntries(ALL.map(s => [s.id, s]))
export const TOPICS: Record<string, Topic> = { og101: OG, me: ME, haz: HAZ, eto: ETO, tray: TRAYT, process: PROC, map: MAP }
export const addScenes = (xs: SceneDef[]) => { for (const s of xs) SCENES[s.id] = s }
