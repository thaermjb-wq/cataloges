// Locate an RFQ on the facility model: which facility and which skid areas its items belong to,
// and which electrical item types it asks for. Pure keyword matching in the browser: nothing leaves it.
import { FAC, FACILITIES, type Facility, type It, type Skid } from '../content/facilities'

const FAC_KEYS: Record<string, RegExp> = {
  wellpad: /\b(well ?pad|wellhead|well site|christmas tree|pump ?jack|rod pump|esp\b|artificial lift)/i,
  manifold: /\b(manifold|trunk ?line|flowline|gathering)/i,
  gosp: /\b(gosp|gas[- ]oil separation|production facilit|cpf|central processing|degassing|crude stabili[sz])/i,
  offshore: /\b(offshore|jacket|wellhead platform|whp)\b/i,
  offprod: /\b(production platform|cpp|topsides?|fpso|platform)\b/i,
  offlq: /\b(living quarters|accommodation (platform|module)|helideck|lifeboat)/i,
  gasplant: /\b(gas plant|gas processing|gas treat|acid gas|amine|sulphur recovery|sulfur recovery|ngl|fractionat)/i,
  pipeline: /\b(pipeline|pump(ing)? station|compressor station|block valve|pig(ging)? (station|launcher|receiver)|scraper trap)/i,
  tankfarm: /\b(tank ?farm|tankage|storage tank|terminal|bund|truck loading|loading gantry|vapou?r recovery)/i,
  jetty: /\b(jetty|marine|berth|loading arm|quay|wharf|sea ?island)/i,
  lng: /\b(lng|liquefaction|cryogenic|boil[- ]off|regasification)/i,
  refinery: /\b(refinery|refining|crude (distillation|unit)|cdu|hydrocrack|fcc|reformer|hydrotreat|alkylation|coker)/i,
  petchem: /\b(petrochemical|cracker|ethylene|polymer|polyethylene|polypropylene|olefin|aromatics)/i,
  power: /\b(power (plant|station)|cogeneration|gas turbine generator|utilities plant|desalination)/i,
}
const ITEM_KEYS: Partial<Record<It, RegExp>> = {
  lcs: /\b(lcs|local control station|push ?button station|control station)/i,
  esd: /\b(esd|emergency stop|e-stop)/i,
  cs: /\b(control panel|operator panel|ex ?d panel)/i,
  jb: /\b(junction box|power jb|terminal box)/i,
  ijb: /\b(instrument (jb|junction))/i,
  db: /\b(distribution board|lighting panel|lighting board|power panel|panelboard|\bldb\b)/i,
  sock: /\b(socket|receptacle|plug)/i,
  light: /\b(luminaire|light fitting|lighting fixture|well ?glass)/i,
  flood: /\b(flood ?light|high ?mast)/i,
  emlt: /\b(emergency light|escape light|exit sign)/i,
  htp: /\b(heat[- ]?trac)/i,
  mcc: /\b(mcc|motor control cent)/i,
  swg: /\b(switchgear|switchboard|pcc)/i,
  tray: /\b(cable tray|cable ladder|tray|ladder rack|cable management|trunking)/i,
  gland: /\b(gland)/i,
}
const SKID_HINT: Record<string, RegExp> = {
  tank: /\b(tank|storage)/i, pump: /\bpump/i, comp: /\bcompress/i, sub: /\b(substation|switch ?room|mcc room|electrical room)/i,
  load: /\b(loading|gantry|truck)/i, flare: /\bflare/i, sep: /\bseparat/i, heater: /\b(heater|furnace)/i, cool: /\b(air cooler|fin fan|cooling)/i,
}

export type Located = { fac: Facility | null; score: number; why: string[]; items: It[]; skids: Skid[]; indoor: number; outdoor: number }

export function locateRfq(text: string): Located {
  const sc = FACILITIES.map(f => {
    const m = text.match(new RegExp(FAC_KEYS[f.id]?.source ?? '$^', 'gi'))
    return { f, n: m?.length ?? 0, why: [...new Set((m ?? []).map(x => x.toLowerCase()))].slice(0, 4) }
  }).sort((a, b) => b.n - a.n)
  const best = sc[0].n > 0 ? sc[0] : null
  const items = (Object.keys(ITEM_KEYS) as It[]).filter(k => ITEM_KEYS[k]!.test(text))
  const fac = best?.f ?? null
  const skids = fac ? fac.skids.filter(s => {
    const name = s.n[0] + ' ' + s.d[0]
    const hint = Object.values(SKID_HINT).some(r => r.test(text) && r.test(name))
    const want = items.some(k => s.items[k])
    return hint && want
  }) : []
  return {
    fac, score: best?.n ?? 0, why: best?.why ?? [], items, skids,
    indoor: skids.filter(s => s.loc !== 'out').length, outdoor: skids.filter(s => s.loc === 'out').length,
  }
}

// The hash that opens the facility explorer on this location
export const siteHash = (l: Located) => `#og/facilities?f=${l.fac?.id ?? ''}${l.skids[0] ? '&s=' + l.skids[0].id : ''}${l.items.length ? '&i=' + l.items.join(',') : ''}&z=1`
export const facById = (id: string) => FAC[id]
