import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { QuizStatusLabel } from "./QuizStatusPill.types";

// The colour of each label: waiting in amber, returned and rejected in red,
// listed in green, link-only in blue; a draft, a removed quiz and a version
// a newer one replaced in grey.
export const STATUS_BADGE_TYPES: Record<
  QuizStatusLabel,
  "default" | "info" | "warning" | "error" | "success"
> = {
  draft: "default",
  returned: "error",
  "in-review": "warning",
  published: "success",
  "link-only": "info",
  replaced: "default",
  rejected: "error",
  removed: "default",
};

// The words of each label, shared with the author's own list of quizzes.
export const STATUS_LABEL_TEXTS: Record<QuizStatusLabel, MessageDescriptor> = {
  draft: msg`Szkic`,
  returned: msg`Do poprawy`,
  "in-review": msg`Czeka na sprawdzenie`,
  published: msg`Opublikowany`,
  "link-only": msg`Tylko z linkiem`,
  replaced: msg`Zastąpiony nowszą wersją`,
  rejected: msg`Odrzucony`,
  removed: msg`Usunięty`,
};
