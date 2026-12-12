import { msg } from "@lingui/core/macro";

import type { QuizImageField } from "./BasicsImages.types";

// The banner and the logo, as the Podstawy frame draws their fields.
export const QUIZ_IMAGE_FIELDS: readonly QuizImageField[] = [
  { key: "image.banner", label: msg`Baner (opcjonalnie)` },
  { key: "image.logo", label: msg`Logo (opcjonalnie)` },
];

// The type a draft's asset gets for an image the browser has no file of: the
// address says nothing certain about it.
export const QUIZ_IMAGE_URL_MIME = "image/*";
