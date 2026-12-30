import { QUIZ_FUNDING_TAG_PREFIX } from "@/constants/quiz-tags";

// Whether a tag of the API names a programme that paid for a quiz. Which of
// these have a marking is for `getQuizFunding` alone to say.
export const isFundingTag = (value: unknown): value is string =>
  typeof value === "string" && value.startsWith(QUIZ_FUNDING_TAG_PREFIX);
