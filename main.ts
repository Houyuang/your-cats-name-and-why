// Writes the one-line cat-name entry in entry.txt to the grader's output
// file and prints it to stdout, byte for byte.
// Node 22, standard library only. No network, no dependencies.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(dir, "entry.txt");

let data: Buffer;
try {
  data = readFileSync(entryPath);
} catch {
  console.error(`error: entry.txt not found next to main.ts (${entryPath})`);
  process.exit(1);
}

if (data.length === 0) {
  console.error("error: entry.txt is empty");
  process.exit(1);
}

// GATE (pool rules, sealed scorer): the program must write the entry to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt). A program
// that only prints to stdout is never judged: the gate gives Valid 0,
// the entry ranks below every judged entry and takes no prize. So write
// the exact bytes to the output file as well as to stdout.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), data);
} catch (err) {
  console.error(`error: cannot write entry to ${outDir}: ${(err as Error).message}`);
  process.exit(1);
}

// Write the exact bytes to stdout; a failed write must not look like success.
process.stdout.write(data, (err) => {
  if (err) {
    console.error(`error: failed to write entry to stdout: ${err.message}`);
    process.exit(1);
  }
});
