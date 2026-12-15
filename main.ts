// The 5 A.M. Alarm Clock Text-Off — make.fun one-liner entry.
// The alarm clock does not plead, negotiate, or snooze. It files a report.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One text, machine voice: a fraud alert for a crime you scheduled yourself.
const line: string =
  "FRAUD ALERT from your alarm clock: it's 5 A.M., you scheduled this last night, no refunds.";

const outDir: string = process.env.OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf-8");

console.log(line);
