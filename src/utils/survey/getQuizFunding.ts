import type { FundingMarksSet } from "@/constants/funding";
import {
  QUIZ_FUNDING_TAG_OPTIONS,
  QUIZ_FUNDING_TAGS,
} from "@/constants/quiz-funding-tags";

// The markings of the programmes that paid for a quiz, one for each of its
// funding tags, in the order of the dictionary.
export const getQuizFunding = (
  tags: readonly string[] = [],
): FundingMarksSet[] =>
  QUIZ_FUNDING_TAG_OPTIONS.filter(({ value }) => tags.includes(value)).map(
    ({ value }) => QUIZ_FUNDING_TAGS[value].marks,
  );
