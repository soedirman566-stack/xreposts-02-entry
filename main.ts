// Hand-in program for the makefun-x-reposts-02 entry (Node 22, standard
// library only, no network).
//
// The real entry is a set of posts on X: each one quotes, or replies
// directly to, a different recent post by @makefunai, and each carries
// make.fun and a play code in its own words. This program does the one
// small job the bounty gives it — it copies POSTS.json, the file at the
// repository root that lists those posts' addresses, into the output
// directory, where the house reads the posts themselves from X and the
// sealed scorer reads the list. Nothing else is written, and nothing the
// program could say about the posts would count anyway.
//
// Run it the way the grader does, with the repository as the bot dir:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const destination = join(outputDir, 'POSTS.json');

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(source, destination);
} catch {
  // A missing POSTS.json means the entry was never assembled; fail loudly
  // here rather than hand the grader an empty output to puzzle over.
  console.error(`main.ts: no POSTS.json to copy at ${source}`);
  process.exit(1);
}
console.log(`main.ts: POSTS.json handed in from ${source} to ${destination}`);
