// One Line: The Moon's Review of Earth
// Slug: u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e
// Entry: 127 characters, gate 1-140 characters, one line, English, UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Four stars: lovely oceans and tides I can set my watch by, but the tenants learned to stare back and never turn the lights off.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf-8");
