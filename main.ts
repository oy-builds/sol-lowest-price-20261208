import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Prediction: Solana's lowest price in USD over the next 24 hours.
// Grounded in the live market on 8 Dec 2026: SOL near $59.84, down ~2%
// in 24h and ~17% over 7 days, with today's low at $58.68 and the
// 6 Dec low at $56.49. The call: the slide continues into the $57s,
// retesting the flush zone from 6 Dec.

// Final call — sharper reason: name the 7-day slide and the fact that
// today's low already cracked, so the flush into the $57s reads as a
// continuation, not a guess.
const entry =
  "Lowest SOL in the next 24h: $57.42 — the 7-day slide (-17%) retests the Dec 6 flush zone after today's $58.68 low already cracked.";

if (entry.length < 1 || entry.length > 180 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-180 gate`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
