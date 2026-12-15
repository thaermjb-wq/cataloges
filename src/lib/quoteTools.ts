// Page functions the AI teacher may call (where the viewer supports tools), so the
// part numbers it quotes come from the catalog engine, never from memory.
import { quoteEx, quoteTray } from '../content/quoteCatalog'
import { cleanSite, cleanTray, quoteBrief } from './rfqReview'

export const QUOTE_TOOLS = [
  {
    name: 'quote_cable_tray',
    description: 'Builds an Eaton B-Line cable ladder quotation (steel or fibreglass) from the catalog ordering rules and load tables: returns part numbers with quantities, engineering checks (series for load and span, expansion joints, trapeze and rod loads) and notes. Use it whenever the learner asks what to quote or order for a tray run.',
    inputSchema: {
      type: 'object',
      properties: {
        system: { type: 'string', enum: ['steel', 'frp'] }, finish: { type: 'string', enum: ['G', 'P'], description: 'G hot-dip galvanized (outdoor), P pre-galvanized (indoor)' },
        resin: { type: 'string', enum: ['F', 'FV'] }, widthIn: { type: 'number', description: 'inside width, inches: 6 9 12 18 24 30 36' }, rung: { type: 'number' },
        runM: { type: 'number' }, spanM: { type: 'number' }, loadKgM: { type: 'number' }, concKg: { type: 'number' }, levels: { type: 'number' },
        tMax: { type: 'number' }, tMin: { type: 'number' }, ambientC: { type: 'number' }, cover: { type: 'string', enum: ['none', 'solid', 'ventilated'] },
      },
    },
    execute: (i: Record<string, unknown>) => quoteBrief(quoteTray(cleanTray(i))),
  },
  {
    name: 'check_ex_product',
    description: 'Checks an Ex product series (st = Ex e/de control station, exd = Ex d station, db = Ex de distribution board, sg = LV switchgear) against site conditions and returns the series to quote, its certified marking and pass/fail checks for zone, gas group, T-class, ambient and IP.',
    inputSchema: {
      type: 'object', required: ['product'],
      properties: { product: { type: 'string', enum: ['st', 'exd', 'db', 'sg'] }, qty: { type: 'number' }, zone: { type: 'number' }, gas: { type: 'string', enum: ['IIA', 'IIB', 'IIC'] }, tclass: { type: 'number' }, taMax: { type: 'number' }, ip: { type: 'number' }, offshore: { type: 'boolean' } },
    },
    execute: (i: Record<string, unknown>) => {
      const q = quoteEx(String(i.product), cleanSite(i), Math.max(1, Number(i.qty) || 1))
      if (!q) throw new Error('unknown product')
      return quoteBrief(q)
    },
  },
]
