import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Bitcoin $250,000 by Christmas 2027, gold $6,000, and your AI agent files your taxes before you finish reading this sentence — it already deducted the lunch you have not eaten yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);

// Verify the write: read the file back and confirm it matches exactly,
// and that it is within the 1-200 character gate. Only the length is
// reported, never the text itself.
const written = readFileSync(outPath, "utf8");
if (written !== entry) {
  throw new Error("entry.txt verification failed: content mismatch");
}
const charCount = [...written].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry.txt verification failed: ${charCount} chars`);
}
console.log(`wrote entry.txt (${charCount} chars)`);
