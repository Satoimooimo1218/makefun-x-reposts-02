// makefun-x-reposts-02 entry bot.
//
// Validates POSTS.json, then copies it into the output directory.
//
// Validation: POSTS.json must parse as a JSON object with a non-empty
// `posts` array, and every entry must be a string of the form
// https://x.com/<handle>/status/<digits> (or the same on twitter.com).
// If validation fails, a clear error is printed to stderr and the
// program exits non-zero without writing anything. On success the file
// is copied byte-for-byte, exactly as before.
// Standard library only, no network access, deterministic.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const POST_URL = /^https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`Invalid POSTS.json: ${message}`);
  process.exit(1);
}

try {
  const inputPath = join(botDir, "POSTS.json");
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(inputPath, "utf8"));
  } catch (error) {
    fail(`could not read or parse ${inputPath}: ${error instanceof Error ? error.message : String(error)}`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("top level must be a JSON object");
  }
  const posts = (parsed as Record<string, unknown>).posts;
  if (!Array.isArray(posts) || posts.length === 0) {
    fail("`posts` must be a non-empty array");
  }
  for (const [index, entry] of posts.entries()) {
    if (typeof entry !== "string" || !POST_URL.test(entry)) {
      fail(`posts[${index}] is not an X status URL: ${JSON.stringify(entry)}`);
    }
  }

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(inputPath, join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(`Failed to copy POSTS.json: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
