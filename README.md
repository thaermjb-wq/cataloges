# Oil, gas and Ex academy

An interactive learning app on oil and gas basics, the Middle East oil and gas business, and
hazardous-area (Ex) engineer-to-order products: control stations and LCSs, Ex distribution
boards, LV switchgear and cable tray.

## Modules

| Module | What the learner does |
|---|---|
| 3D product lab | Explode, assemble, disassemble and cut away 5 products; tap parts to learn them |
| Oil and gas 101 | Six-chapter animated explainer, rock to export, ending with where Ex equipment sits |
| Middle East business | NOCs, production, local content, how a product gets onto a project |
| Mind map | Foldable map from oil and gas to hazards, protection, products, market |
| Hazardous areas | Zones, gas groups, T-classes, protection concepts, Ex marking decoder |
| ETO products | Types, design requirements, standards, datasheet fields, common mistakes |
| Cable tray design | Selection steps and calculators from the catalogs: load/span, expansion joints, NEC fill width, cleat spacing, strut supports, GRP temperature derating and trunking fill |
| ETO workflow | Enquiry to site, design checks, client documents |
| Quiz | Retrieval practice with explanations |
| How this app is built | Methods, stack, CAD pipeline, roadmap |

Cable tray parts carry a catalog number (`pn`) and a source flag (`src`): `cat` when the
size comes from the catalog, `approx` when it is estimated from catalog drawings.

Progress (modules visited, parts explored, chapters seen, quiz answers) is saved in the
browser's localStorage under `exacademy.progress.v1`.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/, works from any folder (base './')
```

## Project layout

```
src/
  content/products3d.ts   3D products: parts, explode offsets, assembly steps, primitives
  content/cableSystems.ts 13 cable support assemblies (ladder, perforated, trunking, GRP, strut,
                          cleats) built from catalog dimensions in mm
  content/trayDesign.ts   catalog tables (ladder, GRP, B22 strut, rod, brackets, cleats, trunking
                          sizes, expansion) and the tray module text
  content/lessons.ts      all lesson text and data (move to a CMS later, same shapes)
  content/scene.svg       the explainer's illustrated scene (SMIL animations inside)
  lib/buildObject.ts      parts -> three.js objects (shared with the GLB exporter)
  lib/progress.tsx        learner progress store
  modules/Lab3D.tsx       3D lab: explode, assembly timeline, cutaway, picking, labels
  modules/Explainer.tsx   chapter player for the animated scene
  modules/TrayDesign.tsx  cable tray design calculators
  modules/Sections.tsx    the other modules
  App.tsx                 shell, navigation (#hash routes), completion tracking
scripts/export-glb.ts     exports a product's parts to a GLB with one node per part
public/models/            GLB files loaded at runtime
```

## Adding your own CAD models

Every part in `products3d.ts` has a `node` id. A product with a `glb` field loads its
geometry from that file and matches parts by node name; metadata (name, description,
explode offset, step, cutaway) stays in `products3d.ts`. The Ex d station already works
this way, using `public/models/exd-station.glb`.

1. Export STEP from SolidWorks or Inventor, one body per functional part.
2. In Blender: import, simplify (about 50k to 200k triangles per product), apply PBR
   materials, and **name each top-level object exactly as the part's `node`**
   (for example `body`, `cover`, `bolts`, `flamepath`). Put each object's origin at
   the world origin so the explode offset is measured from the assembled position.
3. Export glTF binary (`.glb`), optionally with Draco compression (then add a Draco
   decoder path to `useGLTF`).
4. Copy it to `public/models/` and set `glb: 'models/<file>.glb'` on the product.
   On hosts that only serve web file types (the claude.ai preview is one), wrap it as
   `{ "glb": "<base64>" }` in `<file>.glb.json` and point `glb` there; the exporter
   script writes both forms. The sample Ex d station uses the `.json` form.

A missing node falls back to the built-in geometry and logs a warning naming it.
To regenerate the sample: `npm run export:glb -- exd public/models/exd-station.glb`.

## Real product examples and photos

`src/content/references.ts` maps each product to a real product line (Eaton examples), with
key specs and links to the maker's pages, where the photos are. The lab shows them under
each product, and the ETO module shows them per family. The app does not copy the maker's
photos. Instead, each lab product has a photo slot: the learner adds a picture they have
the right to use, which is stored in their own browser (IndexedDB) and shown beside the
3D model. To ship licensed photos with the app, put them in `public/photos/` and show
them from `references.ts`.

## Catalog sources

The cable support content is built from these catalogs (not embedded in the app):
Eaton B-Line cable tray systems (incl. fibreglass section M), the B-Line Cable Tray Design
Considerations Guide, Eaton B-Line strut systems SS-18, Legrand Swifts cable ladder guide,
ABB T&B Cable Management Solutions (SA01012016) and the Metsec cable trunking catalogue 2020.
The 45% trunking space factor is the IET On-Site Guide rule, not a catalog figure.

## English and Arabic

The **العربية / English** button in the top bar switches the whole app, including the 3D part
names, the explainer scene, the quiz and the product examples. Arabic turns on right-to-left
layout and the IBM Plex Sans Arabic font. The choice is remembered in the browser.

- Interface text: `src/i18n.tsx` (`en` and `ar` dictionaries, same keys)
- Lessons: `src/content/lessons.ar.ts` (same exports as `lessons.ts`)
- 3D part names and descriptions: `src/content/products3d.ar.ts`, keyed by part `node`
- Product examples: `src/content/references.ar.ts`
- Text inside the explainer scene: `SCENE_AR` in `src/i18n.tsx`

Ex codes, standard numbers and acronyms (Ex db eb, IEC 60079-1, MCC, LCS) stay in Latin
script, as on nameplates and datasheets. The Arabic text was machine-assisted and is labelled
in the app as pending technical review: have a bilingual electrical engineer check it before
release.

## Next steps

- Narrated MP4 chapters (Remotion or Blender) beside the SVG explainer
- Technical review of the Arabic text, then remove the review notice in `src/App.tsx`
- Accounts, and xAPI statements to the company LMS from `lib/progress.tsx`
- AR view (model-viewer / WebXR) and a configurator that outputs GA drawings and a BOM

Content is for learning. Always design to the project's area classification, the client's
specifications and the current editions of IEC 60079, IEC 61439 and IEC 61537.

## AI teacher (3D lab)

Below the 3D model sits a teacher panel:

- **Lecture.** A standard presentation for the product and configuration on screen, built from the catalog data in `src/content/products3d.ts` and `references.ts`: overview, real product, each assembly step with its parts highlighted, the cutaway, and the assembly animation. It works everywhere. With the Claude voice it is read aloud.
- **Questions.** Typed, or spoken where dictation is available. Answers follow a strict source order:
  1. the course resources. `src/content/knowledge.ts` indexes every lesson, catalog part description, reference, tray-design text and load table, and retrieves the excerpts that match the question;
  2. a web search, run only when the resources do not cover the question, with the sources listed as links;
  3. general knowledge.
  Each sentence carries a marker: R for resources, W for web, G for general knowledge.
- **The 3D view follows the answer.** Each paragraph comes with a view command (`@@VIEW {...}`): highlight parts while the rest fades, explode, cut away, switch product or configuration, or play the assembly. Click a paragraph to see its view again.

The AI uses the claude.ai artifact runtime (`sample` with web search, `tts`, `dictation`). It runs on the viewer's own Claude account. Outside Claude the lecture still works and questions are switched off. Prompt building and answer parsing are in `src/lib/teacher.ts`; the UI is in `src/modules/Teacher.tsx`.

## RFQ review

Upload a client RFQ: requisition, datasheets and specifications as PDF, Word (.docx), Excel (.xlsx), text, or photos of pages.

- **Reading.** The files are read in the browser: `src/lib/rfqRead.ts` uses pdf.js on the page and fflate for Office files. A scanned PDF is sent as page pictures. Nothing is uploaded to a server; the text goes to Claude on the viewer's account.
- **Reviewing.** `src/lib/rfqReview.ts` works in two stages:
  1. extract the project, site conditions, standards, documents and items as JSON;
  2. review the site conditions and each batch of five items against the course resources first, then the web (opt-in, without client or project names in search terms), then general knowledge, with the same R/W/G markers.
- **Output.** Compliance per requirement (can be met, confirm, gap), what to offer, the closest 3D model, technical queries to send to the client, deviations, documents and certificates, and risks.
- **Explain on the 3D model.** This opens the item in the 3D lab, and the AI teacher explains it against its RFQ requirements (`src/lib/handoff.ts`).

## Academy memory (learning)

`src/lib/memory.ts` keeps what the academy learns in the artifact's shared database (`db` capability), or in the browser when the page is opened outside Claude:

- every answered question (`mem_qa`), with ratings and expert corrections;
- inputs estimators change in RFQ quotes (`mem_ql`), fed into the next RFQ's quote draft;
- RFQs reviewed (`mem_inq`): item titles and product types only;
- documents added on the Academy memory page (`mem_res`, text in `mem_res/<id>/pages/<n>`), studied by Claude into a summary and key facts.

Everything learned joins the retrieval index (`setLearned` in `src/content/knowledge.ts`): corrections rank first, added resources like catalogs, earlier answers last. Light theme is the default (`src/lib/theme.ts`); dark is one click away.
