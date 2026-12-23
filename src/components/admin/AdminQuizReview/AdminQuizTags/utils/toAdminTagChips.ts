import { QUIZ_FUNDING_TAGS } from "@/constants/quiz-funding-tags";
import {
  MAX_QUIZ_TAGS,
  QUIZ_SPECIAL_TAGS,
  QUIZ_TAG_OPTIONS,
} from "@/constants/quiz-tags";

import type { AdminTagChip } from "../AdminQuizTags.types";

// The topics the review offers: every topic of the dictionary in its order,
// the quiz's own pressed, then the quiz's tags the dictionary does not know,
// as the API keeps them, so they can be taken off. Special and
// funding tags are not topics and have groups of their own
// (toAdminSpecialTags). Once the quiz has as many tags as the API keeps, the
// others cannot be chosen.
export const toAdminTagChips = (tags: readonly string[]): AdminTagChip[] => {
  const isFull = tags.length >= MAX_QUIZ_TAGS;
  const known = new Set<string>([
    ...QUIZ_TAG_OPTIONS.map(({ value }) => value),
    ...Object.keys(QUIZ_SPECIAL_TAGS),
    ...Object.keys(QUIZ_FUNDING_TAGS),
  ]);

  return [
    ...QUIZ_TAG_OPTIONS.map(({ value, label }) => {
      const isChosen = tags.includes(value);

      return { value, label, isChosen, isDisabled: isFull && !isChosen };
    }),
    ...tags
      .filter((tag) => !known.has(tag))
      .map((value) => ({ value, isChosen: true, isDisabled: false })),
  ];
};
