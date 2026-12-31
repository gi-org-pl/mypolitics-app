import { quizListItemSchema } from "@/services/api/schemas/quizListItem";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";

import { STUDY_QUIZ_ITEM } from "./studyQuizItem.fixtures";

// The quiz of the youth democracy survey for a test or a story, as a page
// gets it from its loader.
export const getStudyQuizEntry = (): QuizListEntry =>
  toQuizListEntry(quizListItemSchema.parse(STUDY_QUIZ_ITEM));
