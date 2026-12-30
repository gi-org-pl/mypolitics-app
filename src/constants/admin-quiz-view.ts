import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AdminQuizPart } from "@/types/admin-quiz-view";

export const ADMIN_QUIZ_PART_PARAM = "view";

// Open when the address names no part.
export const DEFAULT_ADMIN_QUIZ_PART: AdminQuizPart = "settings";

// The parts of one quiz in the panel, in the order of their tabs.
export const ADMIN_QUIZ_PARTS: readonly {
  value: AdminQuizPart;
  label: MessageDescriptor;
}[] = [
  { value: "settings", label: msg`Ustawienia` },
  { value: "results", label: msg`Wyniki` },
  { value: "statistics", label: msg`Statystyki` },
];
