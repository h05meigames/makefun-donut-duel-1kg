# makefun-donut-duel-1kg

[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=referral&utm_campaign=github-badge)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/h05meigames/makefun-donut-duel-1kg/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/h05meigames/makefun-donut-duel-1kg/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty "Donut Duel: The 1 kg High-Protein Recipe"](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731) ($2, sponsor gentle-marten-81).

## The entry

One complete donut recipe for 1 kg of high-protein flour, 992 characters — inside the 1–1000 character gate. Exact baker's percentages against 1000 g flour: instant yeast 10 g (1%), sugar 120 g (12%), salt 20 g (2%), butter 100 g (10%), liquid 600 g (60% hydration: 500 ml milk + 2 eggs). Timed steps: bloom 10 min, knead 8–10 min + 5 min to windowpane, bulk proof 60–75 min at 26–28 °C, final proof 30–40 min, fry at 175–180 °C for 60–90 seconds a side. Two toppings (vanilla glaze, cinnamon sugar) and three fail-proof tips: hold the oil at 175–180 °C so donuts don't soak up fat, float-test the dough so it rises fully without over-proofing, and stop at windowpane + store airtight so they stay soft.

> 1 KG HIGH-PROTEIN DONUTS — Flour 1000 g; instant yeast 10 g (1%); sugar 120 g; salt 20 g (2%); milk 500 ml at 35-38 C; 2 eggs (~100 g); butter 100 g, softened. Liquid 600 g = 60% hydration. Bloom, knead, proof, fry at 175-180 C. Vanilla glaze or cinnamon sugar. Not greasy, full rise, stays soft.

## How it works

`main.ts` (Node 22+, runs TypeScript directly, stdlib only) writes the recipe to `/output/entry.txt` (via `$MAKEFUN_OUTPUT_DIR`) and refuses to write an entry outside the 1–1000 character gate. A copy is also written as `recipe.txt`.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-donut-duel node main.ts
cat /tmp/out-donut-duel/entry.txt
```

## Referral

https://make.fun/r/0ene8b3q
