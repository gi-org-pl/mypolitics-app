import { msg } from "@lingui/core/macro";

import type { QuizImageField } from "./BasicsImages.types";

const MEGABYTE = 1024 * 1024;

// The banner and the logo, as the Podstawy frame draws their fields.
export const QUIZ_IMAGE_FIELDS: readonly QuizImageField[] = [
  {
    key: "image.banner",
    label: msg`Baner (opcjonalnie)`,
    requirements: msg`JPG lub PNG · 1200 × 630 px · do 2 MB`,
    shape: "wide",
    rules: {
      types: ["image/jpeg", "image/png"],
      maxBytes: 2 * MEGABYTE,
      width: 1200,
      height: 630,
    },
  },
  {
    key: "image.logo",
    label: msg`Logo (opcjonalnie)`,
    requirements: msg`SVG lub PNG · 512 × 512 px`,
    shape: "square",
    rules: { types: ["image/svg+xml", "image/png"], width: 512, height: 512 },
  },
];
