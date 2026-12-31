import { QUIZ_SPECIAL_TAGS } from "@/constants/quiz-tags";
import { NO_RESEARCH_PROBE_TAG } from "@/constants/research-probe";

// Whether one of the tags drives a place of the app that finds its quizzes on
// the API's public list: every special tag does, but the one that only takes
// the survey of a study off the end of the quiz.
export const needsPublicList = (tags: readonly string[]): boolean =>
  tags.some(
    (tag) =>
      Object.hasOwn(QUIZ_SPECIAL_TAGS, tag) && tag !== NO_RESEARCH_PROBE_TAG,
  );
