import type { QuizIconOption } from "@/constants/quiz-filters";
import { MAX_QUIZ_TAGS, QUIZ_SPECIAL_TAG_OPTIONS } from "@/constants/quiz-tags";

import type { AdminSpecialTag } from "../AdminQuizTags.types";

// The tags of one dictionary the review offers as switches - the special tags,
// or the funding tags it is handed - in the order of the dictionary, each on
// while the quiz has it. Once the quiz has as many tags as the API keeps, the
// ones that are off cannot be switched on; switching one off always works.
export const toAdminSpecialTags = (
  tags: readonly string[],
  options: readonly QuizIconOption<
    AdminSpecialTag["value"]
  >[] = QUIZ_SPECIAL_TAG_OPTIONS,
): AdminSpecialTag[] => {
  const isFull = tags.length >= MAX_QUIZ_TAGS;

  return options.map((option) => {
    const isOn = tags.includes(option.value);

    return { ...option, isOn, isDisabled: isFull && !isOn };
  });
};
