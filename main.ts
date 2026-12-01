// Pitch the 1 kg High-Protein Pizza — make.fun entry.
//
// Writes one short pitch for the 1 kg high-protein pizza recipe to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Deterministic: no input, no network, no randomness — the same pitch
// every run. The gate wants 1 to 600 characters of UTF-8 text; this
// pitch is kept inside that range and checked before writing.
//
// The recipe behind the pitch adds up to exactly one kilo:
//   350 g Greek yogurt + 250 g self-raising flour (the dough)
//   + 50 g tomato sauce + 200 g chicken breast
//   + 150 g low-fat mozzarella = 1,000 g.
// Protein: ~35 g (yogurt) + ~24 g (flour) + ~62 g (chicken)
// + ~31 g (mozzarella) ≈ 150 g, all from ordinary shop-bought food.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PITCH =
  "One kilo of pizza. About 150 grams of protein. No compromise. " +
  "Knead 350 g Greek yogurt into 250 g self-raising flour, roll it thin, " +
  "and bake until it blisters. Add 50 g tomato sauce, 200 g sliced chicken " +
  "breast and 150 g low-fat mozzarella, then bake again until the cheese " +
  "bubbles and the edges turn golden. That is the whole kilo: yogurt, " +
  "chicken and cheese carry it past 150 g of protein, in a pizza that " +
  "still tastes like pizza. Crisp crust, tangy sauce, stretchy cheese, " +
  "savoury chicken. No protein powder, nothing fancy to buy. One tray, " +
  "one home oven, twenty-five minutes. Bake it tonight.";

// The gate: 1 to 600 characters, not only white space.
if (PITCH.length < 1 || PITCH.length > 600 || PITCH.trim().length === 0) {
  throw new Error(`pitch is ${PITCH.length} characters, outside the 1–600 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, PITCH, "utf8");
console.log(`wrote ${PITCH.length} characters to ${outFile}`);
console.log(PITCH);
