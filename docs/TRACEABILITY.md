# Traceability matrix — Master Project Specification

Status key: **Done** = implemented and tested in this release · **Partial** = implemented with stated limits · **Missing** = not implemented.
"Tested" means checked by TypeScript, ESLint, a production build and scripted browser runs (Playwright) unless noted.

| § | Requirement | Status | Where / evidence | Limits and next step |
|---|---|---|---|---|
| Structure | Exactly four primary sections | Done | `src/App.tsx` MODS/GROUPS: 01 Oil & Gas Academy, 02 Product Engineering Academy (ETO, Cable tray, Other Ex), 03 My Maps, 04 AI Intelligence Centre | — |
| Structure | RFQ not a primary section; inside each product family over one engine | Done | `#eto/rfq`, `#tray/rfq`, `#ex/rfq` → `RfqReview family=…`; old `#rfq` links redirect | The engine is shared; family only changes the header today |
| O&G | Oil & Gas 101 deep lecture: every facility, how they connect, indoor/outdoor, skids, electrical needs | Done | `content/facilities/*` (12 facilities, ~90 skids), `facilityLecture()` — 266 steps, ~81k characters EN / ~71k AR | Quantities are typical, stated on every page |
| O&G | Realistic interactive 3D, "go inside the facility" | Partial | `modules/FacilityExplorer.tsx`: value chain → facility → skid, equipment shapes, pipe rack with cable tray, Ex item markers, zones overlay, indoor buildings | Procedural primitives, not CAD; no walk-through inside buildings yet |
| O&G | Industry → Facility → Area → Skid → Equipment → Installation → Product → Component | Partial | Explorer breadcrumb (chain › facility › skid) → item list → product page link → product 3D parts | No single unified breadcrumb across pages |
| O&G | Opportunity identification | Done | `#og/opp` matrix of typical quantities; per-facility opportunity text | Typical, not market data |
| O&G | Middle East business | Done (existing) | `#og/me` | No dated market figures added this release |
| Products | ETO: lecture → 3D → teacher → RFQ → maps | Done | `#eto/3d`, `#eto/rules`, `#eto/flow`, `#eto/rfq`, master map "ETO" | No component-level register like B-Line yet |
| Products | Cable management (highest priority) | Done | `#tray/*`: project builder in 3D, route, parts, 493-family register, design, RFQ | — |
| Products | Other Ex products (lighting, sockets, JBs, glands…) | Partial | `#ex/products`: lecture, teacher, where installed, link to facility 3D | No manufacturer catalog loaded → no part numbers |
| RFQ | Understand → application → site → PNs → 3D → BOM → offer → lessons | Partial | Extract, map to engine, quote lines with PNs and reasons, 3D handoff, BOM copy, site locator (`lib/rfqSite.ts`), lessons saved to My Maps (private) | No priced techno-commercial offer (no price lists; prices never invented) |
| RFQ | Bidirectional BOM ↔ 3D sync | Partial | Tray project: BOM row ↔ 3D selection both ways; ETO quote → 3D labels one way | ETO 3D → BOM edit not implemented |
| Maps | Master maps, ask & generate, cheat sheets | Done | `modules/MyMaps.tsx`, `content/masterMap.ts` | AI generation needs Claude; local keyword fallback otherwise |
| Maps | Illustrated nodes, three summary levels, revision, presentation | Done | Shared icons (`modules/Icon.tsx`) used in 3D, lectures and maps | — |
| Maps | Export PDF/PNG/SVG, A4/A3 | Done | SVG/PNG download; print-to-PDF with A4/A3 page size | PDF via browser print dialog |
| Maps | Update detection that keeps personal notes | Done | Fingerprint of master maps; notes/stars/hidden stored separately and kept | Only master-map copies can be updated |
| Maps | Keep confidential info out of shared maps/exports | Done | RFQ-derived nodes tagged `src:'rfq'`; client/project names never saved; "customer-facing export" drops notes and RFQ nodes | — |
| AI Centre | Agents, library, coverage, gaps, history, releases, approvals | Partial | `modules/IntelCentre.tsx` — all figures computed from app data; agent status shown honestly | See "Autonomous agents" |
| Agents | Autonomous agents, daily cycle, 3-day publication | Partial | `docs/UPDATE_CYCLE.md` playbook (all sections incl. lectures, product engineering, 3D, pictures, missing products, catalog images, mind maps); `content/updates.ts` log drives New badges, What's new (`#ai/updates`) and NEW marks on master-map branches | Needs the source in a GitHub repository and owner approval to create scheduled tasks; then a Chief agent session can run daily with validation and human approval gates |
| Catalog | Internal ID never confused with manufacturer PN; coverage; validation status | Done | Register keeps `XCT-…` IDs separate from catalog numbers; coverage table in AI Centre | Validation is spot-check against page screenshots |
| Graph | Facility → unit → skid → equipment → function → product → component → PN | Partial | Facility/skid/item data → `ITEMS.prod` → product 3D → parts → PNs (tray) | Not a queryable graph store yet |
| Sources | Never fabricate PNs, specs, certs, prices; verified/typical/assumed | Done | Teacher tiers [R]/[W]/[G]; "typical" labels; "confirm" markers; no prices | — |
| Security | RFQs stay in browser; external content untrusted; copyright | Done | RFQ files read locally; web search opt-in without client names; no manufacturer photos published | — |
| UX | Viewer and controls together | Done | Toolbars directly under every viewer | — |

## Backlog (priority order)
1. Autonomous agent schedule (after GitHub repository + approval).
2. Manufacturer catalogs for Other Ex products → part numbers.
3. ETO component-level register (stations, DBs, switchgear) like the B-Line register.
4. ETO 3D ↔ BOM two-way edit.
5. Walk-through inside buildings (substation, control room) in the facility explorer.
6. Priced offers once an approved price list exists (human approval required).

## Gap register
See the AI Intelligence Centre → Gap register (computed live).

## Decision log
- 2026-12-15 — Facilities are representative, procedurally built models, labelled as such; no client plot plans are used.
- 2026-12-15 — RFQ-derived map nodes are private by default and excluded from customer-facing exports.
- 2026-12-15 — Agents are listed with their real status; none are described as autonomous until scheduled execution exists.
- 2026-12 — Manufacturer catalog photos stay out of the published app until rights are confirmed.
- 2026-12-15 — The three-day update covers every section and the mind maps; it ends in a pull request that a person approves before publishing.
- 2026-12-15 — Realism comes from detailed procedural equipment at typical proportions, not invented manufacturer dimensions; product sizes stay marked "estimated" until a catalog or CAD gives them.
- 2026-12-15 — Manufacturer CAD (STEP) is converted locally and kept in `public/models/cad/`, ignored by git, so it never reaches the public repository; see docs/CAD_IMPORT.md.
- 2026-12-15 — Real-world photos come only from freely licensed sources (Wikimedia Commons and Flickr via Openverse: CC0, public domain, CC BY, CC BY-SA), shown unchanged except for resizing, each with author, licence and source link; listed in docs/PHOTO_CREDITS.md. Manufacturer product photos are still not used. Google Images is not used: most results there are copyrighted and Google does not allow automated scraping.
- 2026-12-15 — Equipment models are rebuilt from what a reference photo shows (structure, proportions, members, colours), never copied from it; each model lists its observations and credits the photo. See docs/PHOTO_TO_MODEL.md.
