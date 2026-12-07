// Prints the one-line cat-name entry in entry.txt, byte for byte.
// Node 22, standard library only. No network, no dependencies.
import { readFileSync } from "node:fs";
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

// Write the exact bytes to stdout; a failed write must not look like success.
process.stdout.write(data, (err) => {
  if (err) {
    console.error(`error: failed to write entry to stdout: ${err.message}`);
    process.exit(1);
  }
});
