// Checks that every image the upload bundles name answers: each address of
// every `quiz-bundle-<slug>.json` in the folder of temporary quiz data - the
// survey's logo and banner and the orientations' images, a packed image (JSON
// with one per form of the name) as each of its images - is asked for with a
// HEAD request. Icon ids of the app's set are not files and are skipped.
// Lists every address that does not answer 200, with the bundles that name
// it, and exits with 1 when there is one.
//
//   node scripts/quiz-bundles/check-bundle-images.mjs
//
// The unit test of the bundles (`quiz-bundles.test.ts`) checks the rest
// without the network, including that every address is on the own host or in the asset library.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

const FOLDER = "src/services/api/temporary-quiz-data";
const BUNDLE_PATTERN = /^quiz-bundle-(.+)\.json$/;
const CONCURRENCY = 8;

const unpack = (image) => {
  if (image === null || image === undefined) return [];

  try {
    const packed = JSON.parse(image);

    if (typeof packed === "object" && packed !== null) {
      return Object.values(packed).map(String);
    }
  } catch {
    // Not packed: a single image.
  }

  return [image];
};

const toImages = ({ survey }) => [
  ...unpack(survey.logoUrl),
  ...unpack(survey.imageUrl),
  ...survey.orientations.flatMap(({ logoUrl }) => unpack(logoUrl)),
];

const owners = new Map();

for (const name of readdirSync(FOLDER)) {
  const slug = BUNDLE_PATTERN.exec(name)?.[1];

  if (!slug) continue;

  const bundle = JSON.parse(readFileSync(join(FOLDER, name), "utf8"));

  for (const image of toImages(bundle)) {
    if (!/^https?:\/\//.test(image)) continue;

    owners.set(image, [...new Set([...(owners.get(image) ?? []), slug])]);
  }
}

const addresses = [...owners.keys()];
const failures = [];
let next = 0;

const check = async () => {
  while (next < addresses.length) {
    const address = addresses[next];

    next += 1;

    try {
      const response = await fetch(address, { method: "HEAD" });

      if (response.status !== 200) {
        failures.push({ address, status: response.status });
      }
    } catch (error) {
      failures.push({ address, status: String(error.cause ?? error) });
    }
  }
};

await Promise.all(Array.from({ length: CONCURRENCY }, check));

console.log(`${addresses.length} images checked, ${failures.length} failed`);

for (const { address, status } of failures) {
  console.log(`${status} ${address} (${owners.get(address).join(", ")})`);
}

process.exitCode = failures.length > 0 ? 1 : 0;
