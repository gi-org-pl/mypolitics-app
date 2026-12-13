import { msg } from "@lingui/core/macro";

import type { QuizImageField } from "./BasicsImages.types";

// The banner and the logo, as the Podstawy frame draws their fields.
export const QUIZ_IMAGE_FIELDS: readonly QuizImageField[] = [
  { key: "image.banner", label: msg`Baner (opcjonalnie)` },
  { key: "image.logo", label: msg`Logo (opcjonalnie)` },
];
