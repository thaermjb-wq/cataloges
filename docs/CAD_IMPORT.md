# Putting manufacturer CAD into the 3D lab

The 3D lab shows teaching models built from primitives, at approximate sizes. When you have the manufacturer's 3D CAD
for a product, the lab can show that instead, with the same exploded view, assembly order, cutaway and teacher.

## What to send

- The **STEP** file (`.stp` or `.step`) for each product, downloaded with your own login from the manufacturer's
  product page or CAD portal. STEP AP214 or AP242 both work. An assembly (several parts) is best, because each part
  can then be exploded and taught.
- Which configuration it is (for example "GHG 41, 2 operators, Start / Stop").
- Confirmation of what the CAD licence allows. Most portals let you use the files in your own work but not
  republish them.

## What happens to the file

1. `npm run step:glb -- <file.step> public/models/cad/<product>.glb --map map.json` converts it to a web 3D file.
   `map.json` links the STEP part names to the academy's part list (body, lid, glands, operators…), so the lab can
   explode and explain each one. Parts that are not mapped keep their teaching geometry.
2. `public/models/cad/index.json` lists which products have CAD, for example `{ "st": "models/cad/st.glb.json" }`.
3. The viewer then labels the model "Manufacturer CAD model" instead of "Teaching model, approximate sizes".

## Where it is kept

- `public/models/cad/` is in `.gitignore`: manufacturer CAD **never goes to the public GitHub repository**.
- It is included in the published artifact, which is private to you. Do not share the artifact publicly unless the
  CAD licence allows it.
