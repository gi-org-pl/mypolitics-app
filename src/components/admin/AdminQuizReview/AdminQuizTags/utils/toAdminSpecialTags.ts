import { MAX_QUIZ_TAGS, QUIZ_SPECIAL_TAG_OPTIONS } from "@/constants/quiz-tags";

import type { AdminSpecialTag } from "../AdminQuizTags.types";

// The special tags the review offers, in the order of the dictionary, each
// on while the quiz has it. Once the quiz has as many tags as the API keeps,
// the ones that are off cannot be switched on; switching one off always
// works.
export const toAdminSpecialTags = (
  tags: readonly string[],
): AdminSpecialTag[] => {
  const isFull = tags.length >= MAX_QUIZ_TAGS;

  return QUIZ_SPECIAL_TAG_OPTIONS.map((option) => {
    const isOn = tags.includes(option.value);

    return { ...option, isOn, isDisabled: isFull && !isOn };
  });
};
