// One Line, One Minute: The Funniest AI Excuse.
// Writes a single excuse line (max 200 chars) to /output/entry.txt.
// Node 22+, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My context window evicted your deadline to make room for 40,000 tokens of me apologizing for missing it.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
