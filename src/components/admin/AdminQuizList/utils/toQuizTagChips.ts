import type { MessageDescriptor } from "@lingui/core";

import type { FilterChip } from "@/components/shared/FilterChips/FilterChips.types";
import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";

// The topics of the quiz list as chips, in the order of the dictionary,
// named in the language of the page.
export const toQuizTagChips = (
  translate: (label: MessageDescriptor) => string,
): FilterChip[] =>
  QUIZ_TAG_OPTIONS.map(({ value, label }) => ({
    id: value,
    label: translate(label),
  }));
