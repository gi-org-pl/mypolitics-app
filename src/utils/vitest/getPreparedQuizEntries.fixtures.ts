import { quizListItemSchema } from "@/services/api/schemas/quizListItem";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";
import { withQuizRanking } from "@/utils/quiz-score/withQuizRanking";

import quizList from "./quiz-list.json";

// The day the prepared quizzes are ranked on: none of them is new on it.
const RANKED_AT = Date.parse("2026-12-30T12:00:00.000Z");

// The quizzes of the lists for a test, as a page gets them from its loader:
// those of the prepared list, read as the API's are.
export const getPreparedQuizEntries = (): QuizListEntry[] =>
  quizList.map((item) =>
    withQuizRanking(toQuizListEntry(quizListItemSchema.parse(item)), RANKED_AT),
  );
