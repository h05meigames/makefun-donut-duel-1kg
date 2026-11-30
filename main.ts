// Donut Duel: The 1 kg High-Protein Recipe
// make.fun bounty: u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
//
// A single complete donut recipe for 1 kg of high-protein flour: exact
// amounts, timed kneading / proofing / frying steps, two toppings and
// three fail-proof tips. The judge compares recipes pairwise on
// deliciousness, beginner clarity and measurement accuracy, so every
// number in the recipe below is checkable against the others.
//
// Baker's percentages (against 1000 g flour) and why they hold together:
//   yeast 10 g = 1%    — a full, reliable rise without yeasty taste
//   sugar 120 g = 12%  — sweet, tender crumb; feeds the yeast. The
//                        1 tbsp sugar used to bloom the yeast comes
//                        from this 120 g total, nothing extra.
//   salt 20 g = 2%     — flavour plus gluten control; never skip it
//   butter 100 g = 10% — richness without weighing the dough down
//   liquid 600 g = 60% hydration (milk 500 g + 2 eggs ~100 g), right
//                        for enriched donut dough with strong flour:
//                        soft, not sticky.
//   total dough ~1850 g, about 40 donuts at ~45 g each.
// Strong flour needs the full knead to windowpane and both rests; that
// is what keeps the crumb tender instead of tough.
//
// The program writes the recipe to /output/entry.txt (via
// $MAKEFUN_OUTPUT_DIR), exactly as the judge reads it. The gate is
// strict: 1 to 1000 characters, not only whitespace — fail loudly
// instead of writing an invalid entry. recipe.txt gets the same copy.

import { mkdirSync, writeFileSync } from "node:fs";

// One line per string so the recipe stays readable in source and the
// joined output is exactly the entry the judge sees — no trailing
// newline, no extra blank lines. The 165 C floor in tip 1 is the line
// between golden and greasy: below it the crumb drinks oil.
const lines = [
  "1 KG HIGH-PROTEIN DONUTS",
  "INGREDIENTS",
  "Flour 1000 g; instant yeast 10 g (1%); sugar 120 g; salt 20 g (2%); milk 500 ml at 35-38 C; 2 eggs (~100 g); butter 100 g, softened. Liquid 600 g = 60% hydration.",
  "METHOD",
  "1. Bloom yeast + 1 tbsp of the sugar in warm milk 10 min, until foamy.",
  "2. Mix flour, sugar, salt; add eggs + yeast milk; knead 8-10 min until smooth.",
  "3. Beat in butter; knead 5 min to windowpane.",
  "4. Cover; proof 60-75 min at 26-28 C to double.",
  "5. Roll 1.5 cm; cut 8 cm rings; proof 30-40 min to puffy.",
  "6. Fry 175-180 C, 60-90 sec a side, golden; drain.",
  "TOPPINGS",
  "A. Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip warm.",
  "B. Cinnamon sugar: toss warm donuts in 150 g sugar + 2 tsp cinnamon.",
  "TIPS",
  "1. Not greasy: oil 175-180 C, thermometer; below 165 C donuts soak oil; fry 3-4 at a time.",
  "2. Full rise: float-test a pinch - it must float in water in 10 sec; never over-proof, or rings collapse.",
  "3. Stay soft: stop at windowpane; cool on a rack; store airtight once cool.",
];
const recipe = lines.join("\n");

// The gate is strict: 1 to 1000 characters, not only whitespace.
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`Recipe is ${recipe.length} characters; must be 1-1000.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe, "utf8");
writeFileSync(`${outDir}/recipe.txt`, recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to ${outDir}/entry.txt`);
