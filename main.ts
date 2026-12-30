import { readFileSync } from "node:fs";

// Entry for the make.fun bounty "Boost make.fun's newest posts on X".
// POSTS.json lists the quote posts handed in for scoring; this program
// validates the list so a malformed entry fails loudly before submission.

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw);
const posts: string[] = data.posts ?? [];

if (!Array.isArray(posts)) throw new Error("POSTS.json: posts must be an array");
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json: expected 1-4 posts, got ${posts.length}`);
}

const seen = new Set<string>();
for (const p of posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p)) {
    throw new Error(`bad post url: ${p}`);
  }
  if (seen.has(p)) throw new Error(`duplicate post url: ${p}`);
  seen.add(p);
}

for (const [i, p] of posts.entries()) {
  console.log(`post ${i + 1}: ${p}`);
}
console.log(`posts: ${posts.length}`);
