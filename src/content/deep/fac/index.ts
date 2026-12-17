import type { DeepChapter } from '../types'
import { WELLPAD } from './wellpad'
import { WELLPAD_PARTS } from './wellpad2'

// In depth for each facility, read on that facility's page in the 3D explorer
export const DEEP_FAC: DeepChapter[] = [...WELLPAD, ...WELLPAD_PARTS]
// the chapters of each facility, in reading order: why it exists, how it all connects, each component
// along the flow, power, signal, hydraulic and chemical paths, then zones, the Ex products and operations
export const FAC_CH: Record<string, string[]> = {
  wellpad: ['wp-1', 'wp-map', 'wp-dh', 'wp-wh', 'wp-tree', 'wp-flow', 'wp-3', 'wp-beam', 'wp-esp', 'wp-gl', 'wp-whcp', 'wp-chem', 'wp-rtu',
    'wp-4', 'wp-5', 'wp-shelter', 'wp-light', 'wp-earth', 'wp-civil', 'wp-6', 'wp-7', 'wp-8'],
}
