// Bitcoin Price Call: One Number, One Case — a BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026, with reasoning.
// The program writes the forecast to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "Bitcoin trades at $52,400 at 21:00 WIB on Dec 5. After the Dec 3-4 flush from $59,600 to a $50,192 low on the quantum scare, sellers are spent and the low held; expect a dead-cat bounce toward $52,884 realized price, capped below $55,500. Wrong if $50,192 breaks - then $48,000.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
