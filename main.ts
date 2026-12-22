// Author: 书童. Node.js 22+ entry: writes the line to /output/entry.txt.
// Probation, With One New Leaf — the houseplant's performance review.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const line = "Performance review: exceeds expectations at apologising, meets expectations at rotating me toward the window, and needs improvement on the 19-day 'business trip' I spent drinking from a wine glass — rating: probation, with one new leaf as a warning.";
writeFileSync("/output/entry.txt", line + "\n");
console.log(`Review filed (${line.length} chars): ${line}`);
