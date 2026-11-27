// makefun-x-reposts-02 entry bot.
//
// Copies POSTS.json from the repository root into the output directory.
// Standard library only, no network access, deterministic.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(`Failed to copy POSTS.json: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
