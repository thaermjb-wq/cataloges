// The facility knowledge base: every facility in the oil and gas chain, what is inside it (the skids and
// buildings), whether each is indoor or outdoor, its hazardous-area classification, and the electrical
// items it needs. The 3D site, the lecture, the teacher, the summaries and the RFQ site view all read it.
//
// Sources: Devold, "Oil and gas production handbook" ed. 3 (ABB, 2013-2016); ABB midstream brochure;
// IEC 60079-10-1 and -14; API RP 505 / RP 500; EI 15 (IP 15); Saudi Aramco SAES-A-010 (GOSP) outline; general
// industry practice. Quantities are TYPICAL for teaching: every project's own drawings and datasheets decide.

export type Tx = [string, string]
export type Seg = 'up' | 'mid' | 'down' | 'util'
export type Loc = 'out' | 'in' | 'shelter'          // outdoor process area, inside a building, under a shelter/canopy
export type Zone = '0' | '1' | '2' | '21' | '22' | 'safe'
export type Gas = 'IIA' | 'IIB' | 'IIC' | '—'
// How a skid looks in 3D
export type Shape = 'wellhead' | 'pumpjack' | 'esp' | 'manifold' | 'hsep' | 'vsep' | 'column' | 'furnace' | 'pumps' | 'comp' | 'aircool' | 'exch'
  | 'tank' | 'sphere' | 'flare' | 'bldg' | 'shelter' | 'meter' | 'pig' | 'valve' | 'loading' | 'jetty' | 'cooltower' | 'gt' | 'skid' | 'lngtank' | 'coldbox' | 'reactor' | 'silo'

// The electrical items an Ex supplier sells into a facility
export type It = 'lcs' | 'esd' | 'cs' | 'jb' | 'ijb' | 'light' | 'flood' | 'emlt' | 'sock' | 'db' | 'ldb' | 'htp' | 'ht' | 'motor' | 'heater'
  | 'mcc' | 'swg' | 'vsd' | 'ups' | 'tray' | 'gland' | 'mac' | 'beacon' | 'pa' | 'cctv' | 'fgd' | 'tr' | 'cp'

export type Skid = {
  id: string
  n: Tx                 // name
  d: Tx                 // what it is and what it does (2-4 sentences)
  shape: Shape
  loc: Loc
  zone: Zone
  gas?: Gas             // when different from the facility
  t?: string            // temperature class needed
  items: Partial<Record<It, number>>   // typical quantities for ONE such skid
  x?: Tx                // the electrical point to remember on this skid
  n2?: number           // how many such skids are in a typical facility
}
export type Facility = {
  id: string
  seg: Seg
  n: Tx
  d: Tx[]               // lecture paragraphs: what it is, how it works, where it sits in the chain
  feeds: string[]       // facilities it sends product to
  area: Tx              // the hazardous-area picture
  gas: Gas
  t: string
  env: Tx               // environment: desert, offshore, coastal; what that means for materials
  skids: Skid[]
  opp: Tx[]             // opportunities for an Ex electrical supplier
  pos: [number, number] // position on the value-chain map (x along the chain, z across)
  sea?: boolean         // offshore: built on a jacket over the sea (Upstream splits into Onshore and Offshore)
  color: string
}
