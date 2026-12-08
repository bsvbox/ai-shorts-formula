import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// A compact, repeatable formula for a 30-second faceless Short, applied
// beat by beat to "I Let My AI Farm a Testnet While I Slept".
// 279 characters: hook template (first 2 seconds), caption system,
// second-by-second retention map with re-hooks, tool chain, and the
// series rule that carries the three locks to the next Short.
const ENTRY =
  "HOOK 0-2s: alarm 06:00, wallet +$41 'My AI farmed while I slept - one trade nearly broke it' CAP word-by-word Anton Bold bottom, yellow $/time. MAP 2-8 balance 8-18 2/3:30/5 18-24 fail 24-30 balance+Q; rehook 8,18. TOOLS Sora/ElevenLabs/CapCut, 9:16/30fps. Same locks, new Q/day.";

// Self-check gate: the sealed scorer accepts UTF-8 text of 1 to 280
// characters, not only whitespace. Fail loudly instead of writing an
// entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-280`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
