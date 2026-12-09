import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Friday 5 PM production hotfix: name the fix, keep the weekend intact.
const entry = "hotfix: revert Friday, keep the weekend, blame the cache";

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
const length = [...entry].length;
if (length < 1 || length > 100 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-100 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
