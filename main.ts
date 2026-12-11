// Boost X entry: hand POSTS.json to the output directory, unchanged.
// The house reads the post list from the repository itself; this program
// only has to run cleanly, twice, writing the same bytes both times.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const source = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8")) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 post addresses");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not a post address: ${String(post)}`);
  }
}

mkdirSync(outDir, { recursive: true });
const destination = join(outDir, "POSTS.json");
copyFileSync(source, destination);
console.log(`wrote ${parsed.posts.length} post addresses to ${destination}`);
