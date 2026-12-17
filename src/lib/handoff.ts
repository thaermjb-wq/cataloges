// Passes an RFQ item from the RFQ review to the 3D lab's teacher.
import type { View } from './teacher'
import type { Quote, TraySpec } from '../content/quoteCatalog'
import type { TraySys } from './trayLayout'

export type Handoff = { view: View; question: string; context: string }
let pending: Handoff | null = null
export const HANDOFF_EVENT = 'ex-teacher-handoff'
export const setHandoff = (h: Handoff) => { pending = h; window.dispatchEvent(new Event(HANDOFF_EVENT)) }
export const takeHandoff = () => { const h = pending; pending = null; return h }

// A cable tray quote sent to the full 3D tray system: its inputs rebuild the route, its lines label the parts.
export type TrayHandoff = { spec: TraySpec; quote: Quote; systems?: TraySys[] }
let trayPending: TrayHandoff | null = null
let trayLast: TrayHandoff | null = null
export const peekTrayHandoff = () => trayLast
export const TRAY_EVENT = 'ex-tray-handoff'
export const setTrayHandoff = (h: TrayHandoff) => { trayPending = h; trayLast = h; window.dispatchEvent(new Event(TRAY_EVENT)) }
export const takeTrayHandoff = () => { const h = trayPending; trayPending = null; return h }
