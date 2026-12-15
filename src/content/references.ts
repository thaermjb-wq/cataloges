// Real product examples, one manufacturer (Eaton) per product family, with links to the
// maker's own pages where the product photos live. Facts were taken from Eaton's catalog
// pages in December 2026; always check the current datasheet and certificate.
// Eaton names are used to identify their products; this app is not affiliated with Eaton.

export type Ref = { line: string; facts: string[]; links: { t: string; url: string }[] }

export const REFS: Record<string, Ref[]> = {
  st: [{
    line: 'Eaton Crouse-Hinds CEAG GHG 41 control stations',
    facts: [
      'GHG 411 in polyamide, GHG 414 in 316L stainless steel for offshore and chemical sites',
      'Zone 1 and Zone 21; marked Ex II 2 G Ex ed ib m IIC T6; IP66; certificate IECEx BKI 04.0003',
      'Pushbuttons and lamps snap in and out; low side walls ease cable entry',
    ],
    links: [
      { t: 'Product page', url: 'https://www.eaton.com/us/en-us/catalog/low-voltage-power-distribution-controls-systems/ceag-ghg41-ex-e-explosion-protected-control-stations.html' },
      { t: 'Catalog page (PDF)', url: 'https://www.eaton.com/content/dam/eaton/products/low-voltage-power-distribution-controls-systems/crouse-hinds/catalog-pages/crouse-hinds-ghg41-control-stations-catalog-page.pdf' },
    ],
  }],
  exd: [{
    line: 'Eaton Crouse-Hinds CEAG EFS Ex d control stations',
    facts: [
      'Light-alloy flameproof housing with up to three operators, for Zones 1, 2, 21 and 22',
      'Ex d IIC T6, Ta −20 °C to +55 °C, IP67; up to 660 V AC and 20 A',
      'Entries 1 or 2 × ¾" ISO 7/1 threads (one plugged): the threads are part of the flamepath',
      'The North American EDS / EFS explosionproof stations are certified to a different scheme (Class I, Division 1)',
    ],
    links: [
      { t: 'Product page (IEC / ATEX)', url: 'https://www.eaton.com/us/en-us/catalog/low-voltage-power-distribution-controls-systems/ceag-efs-ex-d-control-stations.html' },
      { t: 'Catalog page (PDF)', url: 'https://www.eaton.com/content/dam/eaton/products/low-voltage-power-distribution-controls-systems/crouse-hinds/catalog-pages/crouse-hinds-efs-exd-control-station-catalog-page.pdf' },
      { t: 'EDS / EFS for North America', url: 'https://www.eaton.com/us/en-us/catalog/low-voltage-power-distribution-controls-systems/eds-and-efs-explosionproof-pushbutton--pilot-light--and-selector.html' },
    ],
  }],
  db: [{
    line: 'Eaton Crouse-Hinds AGP17 Ex de panelboards',
    facts: [
      'MCB distribution for lighting, heating and socket circuits, indoors and outdoors',
      'II 2 G Ex de IIC / IIB Gb; Zones 1, 2, 21 and 22; GRP or stainless steel versions',
      'Built on an Ex e enclosure, so the enclosure itself has no flamepath to maintain',
    ],
    links: [
      { t: 'AGP17 datasheet (PDF)', url: 'https://www.eaton.com/content/dam/eaton/products/low-voltage-power-distribution-controls-systems/crouse-hinds/literature/crouse-hinds-agp17-panelboard-datasheet.pdf' },
      { t: 'AGP17 GRP and stainless brochure (PDF)', url: 'https://www.eaton.com/content/dam/eaton/products/low-voltage-power-distribution-controls-systems/crouse-hinds/literature/crouse-hinds-agp17-grp-and-ss-panelboards-brochure-en.pdf' },
    ],
  }, {
    line: 'Eaton CEAG GHG 6277 Ex d MCCB and EJB / EJW Ex d panelboards',
    facts: [
      'GHG 6277: a 3- or 4-pole moulded-case breaker from 63 to 250 A in its own Ex d housing (Ex de IIB / IIC Gb). It is the incomer module in the 3D model',
      'EJB / EJW: flameproof enclosures that combine into large distribution systems for Zones 1 and 2',
    ],
    links: [
      { t: 'GHG 6277 MCCB brochure (PDF)', url: 'https://www.eaton.com/content/dam/eaton/products/low-voltage-power-distribution-controls-systems/crouse-hinds/literature/crouse-hinds-ghg627-mccb-brochure.pdf' },
      { t: 'EJB / EJW product page', url: 'https://www.eaton.com/us/en-us/catalog/low-voltage-power-distribution-controls-systems/ceag-ejb-and-ejw-iec-ex-d-explosion-protected-panelboards.html' },
    ],
  }],
  sg: [{
    line: 'Eaton xEnergy Main switchgear and MCC',
    facts: [
      'IEC 61439-2 assembly with fixed, removable or withdrawable power and motor-control units',
      'Main busbar up to 7100 A (older brochures say 6300 A), short circuit up to 105 kA for 1 s, IP55',
      'Arc-fault tested to IEC TR 61641; Power Xpert C445 motor management; type 2 coordinated starters',
    ],
    links: [
      { t: 'Product page', url: 'https://www.eaton.com/gb/en-gb/catalog/low-voltage-power-distribution-controls-systems/xenergy-main.html' },
      { t: 'Brochure (PDF)', url: 'https://www.eaton.com/content/dam/eaton/products/low-voltage-power-distribution-controls-systems/low-voltage-switchgear/xenergy-main/eaton-xenergy-main-brochure-br043003en-global-rev48-en-gb.pdf' },
      { t: 'MCC design guide (PDF)', url: 'https://www.eaton.com/content/dam/eaton/products/design-guides---consultant-audience/eaton-low-voltage-mcc-design-guide-dg043001en.pdf' },
    ],
  }],
  ct: [{
    line: 'Eaton B-Line series cable tray systems',
    facts: [
      'Steel ladder series 248 to 574: side rails 4 to 7 in, 18 to 14 gauge, widths 6 to 36 in, rungs on 6, 9, 12 or 18 in. Series 464 (6 in rail, 14 gauge) carries 183 kg/m on a 6.1 m span (NEMA 20C)',
      'Splice plates are UL-classified grounding conductors (8-hole, 3/8 in carriage bolts); bonding jumpers 99-N1 only at expansion splices and gaps',
      'Heavy-duty expansion splice 9G-6016 at quarter span needs no extra supports; standard 9G-8016 needs supports within 24 in each side',
      'Flextray wire basket, KwikSplice channel, fibreglass (F grey polyester, FV beige vinyl ester), 316L trefoil cleats to IEC 61914',
      'Hot-dip galvanised steel is not for saline air, so coastal Gulf sites need aluminium, 316L stainless or fibreglass',
    ],
    links: [
      { t: 'Cable tray system (imperial)', url: 'https://www.eaton.com/us/en-us/catalog/support-systems/imperial-cable-tray-and-ladder.html' },
      { t: 'Full cable tray catalog (PDF)', url: 'https://www.eaton.com/content/dam/eaton/products/support-systems/cable-management/cable-tray-management-catalog.pdf' },
      { t: 'Design considerations (PDF)', url: 'https://www.eaton.com/content/dam/eaton/products/support-systems/cable-management/b-line-cable-tray-design-considerations.pdf' },
    ],
  }, {
    line: 'Legrand Swifts cable ladder (IEC 61537)',
    facts: [
      'Topaz medium duty 100 mm rail, Sapphire heavy duty 125 mm, Emerald extra heavy duty 150 mm; widths 150 to 900 mm; 3 m lengths (6 m on request); rungs at 300 mm',
      'Couplers slide inside the rail returns: 4 (Topaz) or 8 (Sapphire, Emerald) M10 coach bolts at 40 Nm; fittings have integral couplers',
      'Finishes: G hot-dip galvanised to BS EN ISO 1461, D deep galvanised, S stainless 1.4404 (316L), E powder coated',
      'Flexible expansion couplers PEF give 10 mm per joint; spacing L = 909 / ΔT m for mild steel, 625 / ΔT for stainless',
      'Regional offices listed in the guide include Qatar, UAE, Kuwait and Jordan',
    ],
    links: [],
  }, {
    line: 'ABB T&B cable management (catalogue SA01012016)',
    facts: [
      'Factories include Dammam, Saudi Arabia; cable ladder, perforated tray, trunking, channel tray, Superstrut framing, wire and non-metallic tray, to BS EN 61537',
      'Perforated tray: siderail 25, 50, 75 or 100 mm, widths 50 to 900 mm, 1 to 2 mm; code e.g. SHP75450SL153 (HDG, 75 mm, 450 wide, 1.5 mm, 3 m)',
      'Joints at about 0.25 L from a support; fish plates with couplers on trays over 200 mm; FBJ bonding jumper 16 mm², 112 mm centres',
      'Threaded rod H104 design loads: 3/8 in 277 kg, 1/2 in 513 kg, 5/8 in 822 kg',
    ],
    links: [{ t: 'Catalogue (PDF)', url: 'https://library.e.abb.com/public/a23c0c6d7a3247e7aa8d1cd74f4ad6d5/16412_1810_ABB_9AKK106713A6719_ABB%20Cable%20Management%20Solutions%20CT_r1.pdf' }],
  }, {
    line: 'Eaton B-Line series strut systems (SS-18)',
    facts: [
      'B22 channel 41.3 x 41.3 mm, 12 gauge (2.6 mm), 2.83 kg/m; simple-beam load 5.05 kN at 914 mm, 3.03 kN at 1524 mm (25,000 psi design stress)',
      'Load factors: cantilever 0.25, mid-span point load 0.5, fixed ends 1.5; aluminium channel × 0.38',
      'B409 bracket safety factor 2.5; B441-22 beam clamps 8.23 kN a pair, safety factor 5; ATR 1/2 in rod 6.00 kN, safety factor 5',
    ],
    links: [{ t: 'Strut channel', url: 'https://www.eaton.com/us/en-us/catalog/support-systems/strut-channel.html' }],
  }, {
    line: 'Metsec cable trunking systems (2020)',
    facts: [
      'Standard trunking 50 x 50 to 300 x 300 mm, 3 m with lid and coupler, pre-galvanised steel to BS EN 10346; turnbuckle, screw-fix or tamper-proof lids',
      'To BS EN 50085-1 and 50085-2-1: impact 2 J, non-flame-propagating, electrical continuity, IP30 (IP4X kits); not to be used for equipotential bonding',
    ],
    links: [{ t: 'Cable trunking systems', url: 'https://www.metsec.com/products/cable-management/cable-trunking-systems/' }],
  }],
}

// ETO family tab -> product keys above
export const FAMILY_REFS: Record<string, string[]> = {
  'Control stations and LCS': ['st', 'exd'],
  'Ex distribution boards': ['db'],
  'LV switchgear and MCC': ['sg'],
  'Cable tray and support': ['ct'],
}
