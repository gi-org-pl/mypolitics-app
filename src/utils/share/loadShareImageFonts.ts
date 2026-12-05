import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import type { SatoriOptions } from "satori";

import {
  SHARE_IMAGE_FONT_FAMILY,
  SHARE_IMAGE_FONT_FAMILY_EXTENDED,
} from "@/constants/share";

// The files of Poppins that the share images are set in: regular and bold, in
// the Latin and Latin Extended subsets, as two families, so that Polish
// letters are drawn too.
// Satori reads WOFF but not WOFF2.
const FONT_FILES = [
  {
    name: SHARE_IMAGE_FONT_FAMILY,
    weight: 400,
    file: "poppins-latin-400-normal.woff",
  },
  {
    name: SHARE_IMAGE_FONT_FAMILY_EXTENDED,
    weight: 400,
    file: "poppins-latin-ext-400-normal.woff",
  },
  {
    name: SHARE_IMAGE_FONT_FAMILY,
    weight: 700,
    file: "poppins-latin-700-normal.woff",
  },
  {
    name: SHARE_IMAGE_FONT_FAMILY_EXTENDED,
    weight: 700,
    file: "poppins-latin-ext-700-normal.woff",
  },
] as const;

// The fonts of the share images, read from `@fontsource/poppins` when the app
// is built.
export const loadShareImageFonts = async (): Promise<
  SatoriOptions["fonts"]
> => {
  const require = createRequire(import.meta.url);

  return Promise.all(
    FONT_FILES.map(async ({ name, weight, file }) => ({
      name,
      weight,
      style: "normal" as const,
      data: await readFile(
        require.resolve(`@fontsource/poppins/files/${file}`),
      ),
    })),
  );
};
