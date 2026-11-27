// X-Reposts-02 hand-in program.
// Copies POSTS.json — the list of the entrant's published X posts — from
// this repository into the output directory, byte for byte. It reads
// nothing else, writes nothing else, and never removes anything.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const handIn = join(repoDir, "POSTS.json");

mkdirSync(outputDir, { recursive: true });
copyFileSync(handIn, join(outputDir, "POSTS.json"));

console.log(`handed in ${handIn} -> ${join(outputDir, "POSTS.json")}`);
