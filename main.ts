// main.ts — entrypoint for the make.fun news-image-20261127 entry.
//
// Copies the pre-built entry.png into $MAKEFUN_OUTPUT_DIR/entry.png.
// Deterministic by construction: no network, no randomness, no timestamps.
// The output is verified before writing: it must be a PNG and under 1 MiB.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const MAX_BYTES = 1048576;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const data = readFileSync(source);
if (data.length > MAX_BYTES) {
  throw new Error(
    `entry.png is ${data.length} bytes, over the 1 MiB limit`,
  );
}
if (!data.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png does not start with the PNG magic bytes");
}

// The competition caps the image at 1024x1024; verify the IHDR dimensions.
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
writeFileSync(target, data);
console.log(`wrote ${target} (${data.length} bytes)`);
