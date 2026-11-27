// Hand-in program for the make.fun "X Reposts 02" bounty.
//
// The entry itself is POSTS.json, the list of the fifteen X posts being
// handed in. This program's single job is to deliver that file: copy it
// from the directory this script sits in into the output directory.
//
// - Output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// - The output directory is created (recursively) when it does not exist.
// - Nothing is ever deleted — not the output directory, not its contents.
import { copyFileSync, mkdirSync } from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const homeDir = path.dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const sourceFile = path.join(homeDir, "POSTS.json");
const targetFile = path.join(targetDir, "POSTS.json");

mkdirSync(targetDir, { recursive: true });
copyFileSync(sourceFile, targetFile);

console.log(`delivered POSTS.json to ${targetFile}`);
