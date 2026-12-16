// The 3 A.M. Outage Status Page: One Calm Line
// Writes a single calm, funny, honest 3 A.M. status-page line to entry.txt.
// Deterministic: no clock, no randomness, no network, no environment reads.
// Usage: node main.ts [output-dir-or-entry.txt]  (default: /output/entry.txt)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";

// Beats (one breath, 136 chars): 1) the hour + production down — the status
// anchor; 2) an engineer is awake and hunting the fault — honest and useful;
// 3) coffee brewing — the 3 A.M. concrete detail; 4) the servers couldn't
// stay awake tonight — the joke, only funny at 3 A.M. No fix is promised.
const ENTRY =
  "3 A.M.: production is down. Our on-call engineer is up, coffee brewing, hunting the fault; even the servers couldn't stay awake tonight.";

// Gate: UTF-8 text, 1-140 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry failed gate: ${chars} characters`);
}

const target = process.argv[2] ?? "/output/entry.txt";
const outPath = extname(target) === ".txt" ? target : join(target, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
