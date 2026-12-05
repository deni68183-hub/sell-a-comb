// Entry for make.fun bounty "Sell a Comb to a Bald Man in One Line"
// (u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da).
// The task: one sales line, at most 199 characters, selling something absurd to the person who
// needs it least — played dead straight, with a price and a reason a buyer could act on. This
// entry sells a GPS to a lighthouse keeper who has not left her rock in 40 years. The gate takes
// UTF-8 text of 1 to 199 characters at /output/entry.txt, so the program writes the line below
// there unchanged.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Ma'am, this $15 GPS gets you home from anywhere on Earth — and since you haven't left this lighthouse in 40 years, that's 40 years of never once being lost.";

const outputPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt');
writeFileSync(outputPath, line, 'utf8');
console.log(`sell-a-comb: wrote ${outputPath} (${line.length} characters, one absurd sales line)`);
