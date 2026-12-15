# From a reference photo to an assembly model

Photos are references. They are not copied into the models. For each piece of equipment:

1. **Find a freely licensed reference photo**: Wikimedia Commons or Openverse, with a CC0, public domain, CC BY or CC BY-SA licence. Record it in `src/content/photos.json` with its author, licence and source page, so it is credited (see `docs/PHOTO_CREDITS.md`).
2. **Read the photo**: write down what it actually shows.
   - Structure: legs, bracing pattern, levels.
   - Components and their positions.
   - Proportions relative to a known size, such as a handrail at 1.1 m, a stair rise or a 6 m container.
   - Colours and finishes, and visible wear such as splash-zone rust.
   These observations go in the product's `ref.seen` list and are shown to the learner.
3. **Build the parts** in `src/content/equipment3d.ts`.
   - Use primitives: `box`, `cyl`, `sph`, and `rod` for members between two points.
   - Give each part an assembly `step` in real construction order and an explode `off` (offset).
   - Size the parts from the photo's proportions.
4. **Say what is not from the photo.** Underwater members, piles, internals and the academy's Ex items follow typical practice, and the part's description says so. Never invent owner dimensions, tag numbers or names: a name board gets a made-up name.
5. **Check it**: render the model next to the photo and compare the silhouette, levels and colours. Then check assembly, disassembly, the exploded view, the drawing and the Arabic text.

The 3-day update cycle (docs/UPDATE_CYCLE.md) uses the same method when it adds equipment.
