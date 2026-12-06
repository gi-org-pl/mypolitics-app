import { SURVEY_HANDED_OVER_ANSWER_STORAGE_KEY } from "@/constants/survey";

// One record per quiz, by the project the quiz belongs to: the page that
// takes the answer knows the quiz by its address, not by its latest survey.
export const getHandedOverAnswerKey = (projectId: string): string =>
  `${SURVEY_HANDED_OVER_ANSWER_STORAGE_KEY}:${projectId}`;
