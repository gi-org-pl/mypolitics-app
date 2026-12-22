import { quizListItemSchema } from "@/services/api/schemas/quizListItem";
import quizList from "@/services/api/temporary-quiz-data/quiz-list.json";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";

// The quizzes of the lists for a test, as a page gets them from its loader:
// those of the prepared list, read as the API's are.
export const getPreparedQuizEntries = (): QuizListEntry[] =>
  quizList.map((item) => toQuizListEntry(quizListItemSchema.parse(item)));
