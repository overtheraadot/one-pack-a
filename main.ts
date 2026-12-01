// One Pack, One Seriously Upgraded Bowl — make.fun entry (account A).
// Writes the complete upgraded instant-noodle recipe to /output/entry.txt.
// Deterministic: no input, no network, no randomness — the same text every run.
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `BROWN-BUTTER MISO NOODLES, ONE PACK
Broth boost: 1 tsp white miso, 1 tbsp butter, 1 tsp soy sauce, 1/2 tsp chilli crisp, juice of 1/2 lime.
Protein: 1 egg; 60 g firm tofu, cubed.
Veg: 1 spring onion, sliced; a handful of spinach.
Toppings: 1 tsp sesame seeds; 1 tsp fried garlic.
1. Boil 400 ml water; cook egg 6.5 min, cool, peel, halve.
2. Brown butter in a small pan, medium heat, 2 min, until nutty and amber; off heat, stir in miso and chilli crisp.
3. Cook noodles in same water 3 min; stir in sachet, miso butter and soy sauce.
4. Add tofu and spinach, 30 sec, until spinach just wilts.
5. Serve in a warm bowl; top with egg, spring onion, sesame, fried garlic, lime juice.
Variations: (1) swap tofu for 60 g drained tinned tuna; (2) swap lime for 1 tsp rice vinegar + pinch of sugar.
Tips: (1) brown butter, don't burn it — pull off heat at amber; (2) spinach goes in last so it stays bright, never boiled limp; (3) eat at once — noodles drink broth fast, so serve in a warm bowl.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = ENTRY.trim() + "\n";
if (text.length > 1000) {
  throw new Error(`entry is ${text.length} chars, over the 1000-char gate`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
