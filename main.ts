// SPDX-License-Identifier: MIT
// One-line Yelp review of its owner's 2am life choices, from a single
// pack of instant noodles: the rating, the stealth boiling, the verdict.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "★★☆☆☆ Would not return: he whispered 'last one' at 2:07, boiled me in the rice cooker so Mia wouldn't hear the kettle, then texted his ex over the sink:";
const PUNCH = " 'u up?'";
const review = SETUP + PUNCH;

function checkGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 199 || text.trim().length === 0) {
    throw new Error(`gate check failed: ${count} characters`);
  }
  return count;
}

const charCount = checkGate(review);

function writeAndVerify(text: string): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, text, "utf8");
  if (readFileSync(outputPath, "utf8") !== text) {
    throw new Error("read-back verification failed");
  }
  return outputPath;
}

const outputPath = writeAndVerify(review);
console.log(`wrote ${charCount} characters to ${outputPath}`);
