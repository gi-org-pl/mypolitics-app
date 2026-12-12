import {
  MAX_QUIZ_TAGS,
  QUIZ_SPECIAL_TAG_OPTIONS,
  QUIZ_TAG_OPTIONS,
} from "@/constants/quiz-tags";

import type { AdminTagChip } from "../AdminQuizTags.types";

// The tags the review offers: every topic of the dictionary in its order,
// then every special tag (the quiz lists offer no filter for these), the
// quiz's own pressed, then the quiz's tags the dictionary does not know, as
// the API keeps them, so they can be taken off. Once the quiz has as many
// tags as the API keeps, the others cannot be chosen.
export const toAdminTagChips = (tags: readonly string[]): AdminTagChip[] => {
  const isFull = tags.length >= MAX_QUIZ_TAGS;
  const offered = [...QUIZ_TAG_OPTIONS, ...QUIZ_SPECIAL_TAG_OPTIONS];
  const known = new Set<string>(offered.map(({ value }) => value));

  return [
    ...offered.map(({ value, label }) => {
      const isChosen = tags.includes(value);

      return { value, label, isChosen, isDisabled: isFull && !isChosen };
    }),
    ...tags
      .filter((tag) => !known.has(tag))
      .map((value) => ({ value, isChosen: true, isDisabled: false })),
  ];
};
