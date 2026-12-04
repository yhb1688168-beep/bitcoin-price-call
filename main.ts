// Bitcoin Price Call: One Number, One Case — a BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026, with reasoning.
// The program writes the forecast to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

// Basis (fresh, Dec 4 ~15:55 Beijing): BTC ~$50,376, after a flush from
// ~$59,600 to a $50,192 low on the quantum-encryption scare; Dec 3 close
// $51,956. Call: partial bounce toward the $52,884 realized price by
// 21:00 WIB Dec 5, capped under the $55,500 level; wrong if $50,192 breaks.
function entry(): string {
  return "Bitcoin trades at $52,400 at 21:00 WIB on Dec 5. After the Dec 3-4 flush from $59,600 to a $50,192 low on the quantum scare, sellers are spent and the low held; expect a dead-cat bounce toward $52,884 realized price, capped under $55,500. Wrong if $50,192 breaks: $48,000 next.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
