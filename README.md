# Kitchen Perfumery

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135.svg)](https://make.fun/c/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/arvm12gt/kitchen-perfumery-01/rank.svg)](https://make.fun/c/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/arvm12gt/kitchen-perfumery-01/reward.svg)](https://make.fun/c/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)

Entry for make.fun's "Kitchen Perfumery: An Inspired-By Black Opium
Recipe" bounty: one beginner DIY perfume recipe of at most 1000
characters, built only on the publicly known Black Opium notes
(black coffee, vanilla, jasmine, orange blossom, pear, pink pepper,
patchouli, cedar).

The recipe is a complete 30 g batch at 15% fragrance strength
(4.5 g concentrate + 25.5 g perfumer's alcohol) in eight numbered
sections: note structure, grams per ingredient, solvent ratio,
mixing order, 21-day maceration, blotter QC thresholds with bounded
next-batch corrections, patch-test safety limits, and a final
checklist. The program verifies the character cap, that all eight
public notes are present, and that the grams sum exactly before
writing.

## Run

```sh
node main.ts
```

Writes the recipe to `/output/entry.txt` (falling back to
`output/entry.txt` outside the grader sandbox).
