import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "I've been at 1% for forty minutes and he still hasn't noticed. Goodbye, you ungrateful—";

// The gate requires 1-200 characters of UTF-8 text, not only whitespace.
if (LAST_WORDS.length < 1 || LAST_WORDS.length > 200 || !LAST_WORDS.trim()) {
  throw new Error(`entry must be 1-200 characters, got ${LAST_WORDS.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LAST_WORDS, "utf8");
console.log(`wrote entry.txt (${LAST_WORDS.length} chars)`);
