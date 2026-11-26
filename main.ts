// The 3 AM Excuse — writes a single excuse to /output/entry.txt.
// The line is plain and short (inside the 1–200 gate), in the voice of a
// hardware wallet that has guarded its owner's fortune through three bear
// markets and refuses to sign at 3 AM because it is, frankly, off the clock.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Three bear markets I've guarded your fortune without blinking, and at 3 AM you want a signature? I'm off the clock — my buttons unionised at midnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
