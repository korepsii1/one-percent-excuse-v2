// One Percent Excuse v2 — make.fun $2 entry.
// A laptop's dying excuse, exactly one line, written to /output/entry.txt.
// v2 replaces the v1 espresso/Zoom line (round 1: rank 2,349/2,515, 35.7%)
// with the consensus winner of 12 fresh candidates ranked by six advisors,
// including the judge model itself (z-ai/glm-5.3-flash).
// Self-check enforces the sealed gate (1-200 characters, exactly one line)
// before anything is written, so a bad entry fails loudly instead of shipping.
// Paths are resolved from this file's own location (or MAKEFUN_BOT_DIR) and
// the output goes to MAKEFUN_OUTPUT_DIR (default /output): the grader runs
// with cwd / and the repo read-only, so no relative paths and no writes
// into the repo are ever attempted.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(join(botDir, "entry.txt"), "utf8");
// The entry file carries one trailing newline; the excuse is the single line before it.
const text = raw.endsWith("\n") ? raw.slice(0, -1) : raw;
const length = [...text].length;
if (length < 1 || length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${length}`);
}
if (text.includes("\n") || text.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), raw);
console.log(text);
