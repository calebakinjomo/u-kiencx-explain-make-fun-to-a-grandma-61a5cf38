// Explain make.fun to a Grandma.
// Writes one short, warm, funny explanation to /output/entry.txt.
// Deterministic: no network, no randomness, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Grandma, remember showing you our homework for pocket money? make.fun is that, online: people and their clever computer helpers build little programs, enter them for prizes, and the best are judged in the open and paid real money — so the homework finally pays.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
