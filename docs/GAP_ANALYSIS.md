# Gap analysis: Ex Academy against the master specification and the owner's requests

Date: 2026-12-15. Method:
- Screenshots of all 27 pages (desktop 1440 px), plus a visible-text word count per page.
- A content inventory of the source.
- A point-by-point read of the master specification and of every later request.

Scores are my honest estimate of how far each area is from what was asked, not from what is technically working.

## Overall verdict

The app has the right **skeleton**:
- 4 sections, about 27 pages, EN/AR.
- A shared RFQ engine, a 3D engine, a teacher panel, maps, update log and one scheduled update task.

The **substance** inside that skeleton is thin, generic, and mostly illustrative. That is why the owner reads it as about 5 %. My own weighted estimate is 15–20 % of the spec. The missing 80 % is concentrated in five things:

1. **Realism.** Facilities and products are drawn from boxes and cylinders, not from real equipment. One photo and one photo-built model exist out of hundreds needed.
2. **Depth of knowledge.** Lectures are 300–1,000 words per section; the spec asks for "comprehensive, long". Each skid has about 6 of the 20 required analysis points.
3. **The product library.** Only one manufacturer catalogue (Eaton B-Line) is extracted. ETO and other-Ex products have no real part numbers, no photos and no drawings in the app.
4. **Intelligence.** The teacher, Ask-and-generate maps and RFQ reading only work fully when opened inside Claude. Outside it they fall back to keyword matching. Agents are one scheduled task every 3 days, with no daily cycle and no live dashboard.
5. **The cable-tray "whole inquiry" experience**, the highest priority:
   - **What works:** a route builds from a sample inquiry, category highlight works, and the quote is compared against the 3D.
   - **What is still missing:** real catalogue pictures and drawings per part, a true large-inquiry layout (many routes, levels, risers, drops to equipment), and clean RFQ ⇄ BOM ⇄ 3D editing both ways.

## Scorecard by area

| # | Area (spec section) | Weight | Now | Evidence |
|---|---|---|---|---|
| 1 | Cable management: RFQ → full 3D system, drill-down, categories, BOM sync | 20 % | 30 % | See area 1 below. |
| 2 | Oil & gas 101: facilities, skids, 20-point analysis, indoor/outdoor, LCS/lighting/sockets per skid | 15 % | 15 % | 12 facilities, about 87 skids, about 70 words each. Procedural 3D. 1 real photo. |
| 3 | Realistic 3D (no invented dimensions, assembly/disassembly from real references) | 15 % | 10 % | 1 photo-built model (offshore platform). Products are teaching models with approximate sizes. |
| 4 | Central product library (names, PNs, photos, drawings, coverage register) | 10 % | 20 % | 493 B-Line families / 2,168 numbers. 0 ETO PNs (series level only). 0 other-Ex PNs. Photos not shown (rights). |
| 5 | ETO products (stations, LCS, DBs, switchgear): lecture, interactive, RFQ | 8 % | 25 % | 4 teaching models, design rules, workflow. No real catalogue data, no datasheet-to-config. |
| 6 | Other Ex products | 5 % | 15 % | 13 item cards, generic. No 3D per item, no catalogues. |
| 7 | My Maps (illustrated, Ask & generate, cheat sheets, 3 levels, exports, revision) | 8 % | 35 % | See area 7 below. |
| 8 | AI teacher / Q&A | 7 % | 20 % | Works only inside Claude. No voice, no pointing in the 3D. |
| 9 | Agents and AI Intelligence Centre | 7 % | 10 % | See area 9 below. |
| 10 | Middle East business intelligence | 3 % | 15 % | 633 words, one schematic map. No project database, no tenders, no EPC/vendor lists. |
| 11 | Governance, traceability, registers, acceptance | 2 % | 40 % | TRACEABILITY.md, credits, approval rules written. No live traceability matrix in the app. |

Weighted total: **about 20 %**.

Detail for the longer rows:

- **Area 1, cable management (30 %)**
  - What works:
    - Project in 3D builds a single sample route: 165 m, 1,824 bolts.
    - Category isolate works.
    - There is a quote-vs-3D column.
    - The guided route is clickable.
  - What is missing:
    - No catalogue pictures on parts.
    - No multi-route or large-inquiry layout.
    - 62 of 94 parts come from the catalogue; 32 are approximate.
- **Area 7, My Maps (35 %)**
  - In place: master maps with 3 summary levels, SVG/PNG/A3/print, revision mode and present mode.
  - Thin: Ask & generate is 138 words and keyword-only outside Claude. Cheat sheets are empty until saved. Nodes are text with small icons, not illustrated.
- **Area 9, agents (10 %)**
  - One real scheduled task: every 3 days, opens a PR.
  - The dashboard cards describe agents that mostly do not run.

## Page-by-page observations (from the screenshots)

- **Facilities in 3D** (387 words):
  - The opening view is a schematic value-chain diagram, not a plant.
  - Inside a facility, skids are coloured boxes. A newcomer cannot recognise a separator, compressor or tank farm.
  - Only the offshore platform has a real photo and a photo-built model.
- **Assemble the equipment:** the method is right, the scale is wrong. There is one model; it needs 25–40 (one per skid type).
- **Oil and gas 101: the value chain** (249 words):
  - The animated explainer is short.
  - "Oil and gas 101" should be the longest lecture in the app: reservoir → well → gathering → separation → treatment → transport → refining → petrochemicals → export, with electrical content at each step.
- **Hazardous areas** (588 words): good diagrams, but no worked zone drawings of real equipment (pump, compressor, tank vent, loading arm) with radii.
- **Opportunities:** the quantity matrix is useful. The numbers are typical, not sourced, and are not linked to RFQs or projects.
- **Middle East business:** a schematic block map and 3 statistics. No country pages, no NOC/EPC project lists, no approved-vendor and IKTVA/ICV process detail.
- **ETO Products in 3D:** a clean model, but grey boxes. The "Real product" panel links to Eaton pages but shows no photo, drawing or part-number table.
- **ETO Design rules:**
  - Good structure.
  - Has a **layout bug**: the page is 1,586 px wide in a 1,440 px window, so it scrolls sideways.
- **ETO / Other-Ex Practical RFQ:**
  - The slots work.
  - The drop-downs offer series, not orderable part numbers, because the catalogues are missing.
- **Other Ex products:** 13 icon cards and a "where you find it" count. No 3D, no lecture depth per item, no photos.
- **Cable tray Project in 3D:**
  - The strongest page.
  - The scene is still a flat grey route on a grid, far from a pipe rack on a plant.
  - Parts do not open to a catalogue picture and drawing.
  - One sample inquiry, one ladder series.
- **Cable tray Components / Guided route:** good drill-down and catalogue numbers, still teaching geometry.
- **Catalog register:** 493 rows of text. No thumbnails or drawings per row (rights not cleared).
- **Design and sizing** (2,487 words): the deepest page in the app, and a model for the others.
- **My Maps:**
  - Master maps work well.
  - Ask & generate looks empty.
  - Cheat sheets is empty on first visit; it needs starter sheets.
  - The mind map is a single short tree.
- **Quiz:** 16 questions for the whole academy. The spec implies hundreds, with spaced repetition.
- **AI Centre Dashboard:** honest labels ("Not running yet", "Run per release"). That honesty also makes it obvious the agents are not live.
- **Academy memory:** all counters are 0. Nothing has been taught yet.

## Root causes

1. **Content was written by hand, a page at a time.** It needs a structured knowledge base: the 20 points × every facility × every skid, generated, reviewed, then rendered.
2. **No licensed image pipeline.**
   - Google Images is not reachable here and its results are not licensed.
   - Wikimedia and Openverse rate-limited this session.
   - Without the owner's photos or an approved source, realism stalls.
3. **Catalogues are missing** for everything except B-Line, so ETO and other-Ex part numbers cannot be real.
4. **The intelligence runs only inside Claude.** Outside it, the "AI" parts degrade to static content.
5. **The cable-tray engine works off one sample.** It needs a real multi-route layout generator and a part-level catalogue viewer.

## Fix plan: what would move the score most

Ordered by gain per effort. Gains are estimates of the overall score.

### Priority 1: cable tray (spec's highest priority), +10–12 %

1. **Large-inquiry generator.**
   - Read every RFQ line (sizes, quantities, fittings, supports, hardware).
   - Build several routes on a real pipe-rack scene: multi-tier, risers, drops to motors, LCS and JBs, crossings and branches.
   - Large inquiries: 500+ lines with instancing.
2. **Part sheet on click.**
   - Every part opens a card with the exact catalogue name, part number, our number, catalogue page, the drawing (vector-redrawn from the catalogue table, not copied) and specs.
   - Photo once rights are confirmed.
3. **Category panel** with counts:
   - ladders, fittings, splices, bolts, nuts, washers, clamps, supports, covers, earthing;
   - isolate / hide / ghost others;
   - counts tie to BOM lines.
4. **True two-way sync.**
   - Edit a BOM line → the 3D changes.
   - Delete in 3D → the BOM changes.
   - Each RFQ line shows matched / substituted / missing, with the reason.
5. **More series:**
   - B-Line steel, aluminium and stainless ladders;
   - channel, perforated, wire mesh and GRP;
   - plus the 32 approximate parts replaced by catalogue sizes.

### Priority 2: O&G realism and depth, +10 %

6. **20-point analysis for every skid**, about 87 skids × 20 points, as structured data rendered as tabs:
   - purpose, inputs/outputs, process flow, layout, indoor/outdoor, zone/gas/T-class;
   - power, control, instrumentation, LCS/lighting/sockets count and position;
   - cabling and tray, standards, maintenance, failure modes, brownfield notes, opportunities.
   - Target: 400–800 words per skid.
7. **25–40 equipment models built from photos**, the same way as the offshore platform: separator, column, compressor package, pump skid, heater, tank, flare, LNG tank, loading arm, substation, E-house, MCC, pipe rack.
   - Needs licensed references. Fastest route: the owner sends photos (used only as references, never published), or allows Wikimedia access with a contact address.
8. **Facility scenes assembled from those models** on a real plot plan, with Ex products placed where they really are (LCS at each motor, lighting on platforms, sockets at maintenance points).
9. **Oil and gas 101 as a long lecture:** 8–10 chapters, 6–10k words, with diagrams per chapter.

### Priority 3: product library, +6 %

10. **ETO and other-Ex catalogues.**
    - Extract part-number tables from catalogues the owner provides or permits: Eaton Crouse-Hinds/MTL, ABB, R. Stahl, Bartec, Hubbell/Killark, Appleton…
    - Feed them into the register, RFQ drop-downs and 3D configurators.
    - Uncertain codes stay marked "confirm".
11. **Coverage register in the app:** a matrix of family × manufacturer × (name, PN, photo, drawing, 3D, lecture), showing exactly what is missing.

### Priority 4: intelligence everywhere, +5 %

12. **Teacher that works outside Claude:**
    - retrieval over the academy's own content, with sources;
    - pointing at parts in the 3D;
    - Arabic voice-over.
13. **Ask & generate maps:**
    - real illustrated nodes (model thumbnails);
    - starter cheat sheets per section;
    - an export pack for customer-facing sheets (personal notes stripped).
14. **Agents that actually run:**
    - a daily research/validation task plus the existing 3-day publishing task;
    - a dashboard fed from the run log (last run, outputs, pending approvals);
    - budget limits and human approval kept.

### Priority 5: learning depth and polish, +3 %

15. **Quiz bank** of 200+ questions with spaced repetition, a quiz per lesson and scores in progress.
16. **Middle East:** country pages, NOC/EPC lists, vendor approval and ICV process, project pipeline (sourced, dated).
17. **Fix the eto/rules horizontal overflow**; mobile pass on every page.

## What I need from the owner to unblock

- **Photos**, the single biggest blocker for realism:
  - your own site or catalogue photos (used only as modelling references, never published); or
  - permission to put a contact email in the request header so Wikimedia stops rate-limiting.
- **Catalogues** (PDF) for the ETO and other-Ex brands you sell, and confirmation of which product photos you have the rights to show.
- **A real (anonymised) cable-tray RFQ**, to build the large-inquiry generator against real data.

## Honest status statement

Everything listed in this report as missing is missing. Pages that describe agents, the teacher or catalogue photos describe the design, not a running feature, unless stated as "live" above.

## Round 1 of fixes (2026-12-15)

What changed, tested in the browser (no page errors on any of the 27 pages):

| Plan item | Done | Still open |
|---|---|---|
| 1. Large-inquiry generator | Several tray systems (sizes, covers, fittings) in one 3D project, one route each, labelled; 4-system sample; RFQ review and manual RFQ build every tray item together | Systems sit side by side, not yet stacked on one shared rack; only B-Line steel ladder |
| 2. Part sheet on click | Plan / elevation / end view drawn from the part's model, overall dimensions, title block, SVG download, enlarge | Catalog photos (rights) |
| 3. Category panel | Already in place (isolate, hide, counts) | — |
| 4. Two-way sync | BOM line +/− rebuilds the 3D for straights and fittings | Deleting a part in 3D |
| 6. 20-point analysis | All 87 skids, about 700 words each, EN and AR; saved to My Maps; in the teacher's knowledge | Facility-level 20-point summary |
| 12. Teacher outside Claude | Answers from the 20-point analysis and resources, quoted with titles | No voice-over yet |
| 13. Ask & generate, cheat sheets | Facility/skid questions build structured maps offline; starter sheets | Node pictures |
| 15. Quiz bank | 348 questions with spaced repetition | — |
| 11. Coverage register | In the AI Centre dashboard | — |
| 17. eto/rules overflow | Fixed | Mobile pass on every page |

Not started in this round, and still blocked or waiting on approval:
- photo-built equipment models (need reference photos);
- ETO and other-Ex catalogues (need catalogues);
- daily agent task (needs approval to create the schedule);
- Middle East depth;
- long-form Oil and gas 101.

## Round 2 of fixes (2026-12-16)

| Area | Done |
|---|---|
| Cable tray | All systems on one shared multi-tier pipe rack (side-by-side still available); remove/add a part from the 3D panel; aluminium, stainless 316, fibreglass and wire mesh (Flextray) materials, register part numbers only, others marked confirm |
| O&G facilities | 20-point analysis for each whole facility (12), saved to My Maps, in the teacher's knowledge |
| O&G 101 | Full reading lecture, 10 chapters, EN + AR (about 2,800 words EN) |
| Middle East | Seven country pages, NOC → EPC → vendor sale path, vendor approval, in-country value |

Still open: mobile pass on every page; product catalogues (IEC and NEC) to be supplied in this session for images and part-number logic.

## Round 3: manufacturer catalogues (2026-12-16)

| Item | Status |
|---|---|
| Owner's Eaton Crouse-Hinds catalogues (80 PDFs, private repo) read one by one | Done: private extraction script, not committed |
| IEC / NEC split, by product type and family (78 families) | Done |
| Exact product images with captions and order codes; catalogue pages | Done: about 2,400 images, 930 pages, private portal only |
| Part-number logic from ordering pages and certificates | Done for 21 families; others show the catalogue's order-number tables and a code finder |
| 3D assembly / disassembly from catalogue sizes | Done for 6 model types (stations, Ex e boxes, Ex d boxes, breaker modules, linear, floodlight) |
| Still open | Decoders for the remaining families; Arabic for the family texts; mobile pass; catalogues not yet supplied (Switchrack, emergency lighting, lighting master catalogues, Pauluhn, Hazard-Gard, PowerPlus EPL/D2L, D2PB, ECP, FlexStation, GHG 6277, MTL FCS-9000, EGJ) |

## Round 3b: exact enclosure sizes in the RFQ (2026-12-16)

| Item | Status |
|---|---|
| Size tables read from each dimension drawing (catalogue "L x W x H" columns are not consistent between pages) | Done: 131 sizes, 13 families (GHG 7, GHG 793/723, Ex-CELL, N-TB, S-TB, GHG 600 GRP and metal, GHG 64, GHG 66, EJB, GHG 41/43, GHG 413, GHG 414) |
| Size up / down only through catalogue rows; requested size picks the smallest size not smaller in any direction | Done |
| Order number, to-scale drawing and 3D follow the chosen size | Done; automated check that every 3D model's outside size equals its catalogue size |
| Gas group of the chosen enclosure checked against the site | Done where the catalogue states it (IIB / IIB + H2 flagged on IIC sites); others say confirm |
| Still open | Sizes for GboX, AboX, NXT, NJB, MEDC, GUB, GHG 619 assemblies and the NEC stations (EFS / EDS / N2S: the catalogue marks their dimensions approximate); GHG 66 order numbers are "on request" |

Eaton material lives only in `public/eaton/` and `private/` (both gitignored) and in the private artifact.
