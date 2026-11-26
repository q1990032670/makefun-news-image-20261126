// main.ts — news-image-20261126 entry for make.fun
//
// Purpose: write the entry's newspaper front-page image to the output
// location the grader expects. The image itself (entry.png, held next
// to this file in the repository) is the whole entry: an original
// broadsheet front page summing up the world news of
// Thursday 26 November 2026.
//
// Design notes:
// - Node.js standard library only; no network access is needed or used.
// - The program is a plain, deterministic file copy, so running it
//   twice always writes exactly the same bytes.
// - The output directory comes from MAKEFUN_OUTPUT_DIR when that
//   variable is set (local testing), and defaults to "/output"
//   (the grader's mount point) otherwise.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the folder this program lives in, so the bundled image can
// be found no matter what the caller's working directory happens to be.
const here = dirname(fileURLToPath(import.meta.url));

// The source image bundled with this repository.
const sourceImage = join(here, "entry.png");

// Where the grader (or the local test harness) wants the image.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputImage = join(outputDir, "entry.png");

// Make sure the output directory exists before copying into it.
mkdirSync(outputDir, { recursive: true });

// Copy the bundled front page, byte for byte, to the output location.
copyFileSync(sourceImage, outputImage);

// Report what was written, so a local run is easy to sanity-check:
// the byte count should match the bundled image exactly.
const { size } = statSync(outputImage);
console.log(`wrote ${outputImage} (${size} bytes)`);
