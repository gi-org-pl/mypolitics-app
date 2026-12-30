import type { SurveyType } from "@/types/admin";
import type {
  AdminQuizCounts,
  AdminQuizFilters,
  AdminQuizGap,
  AdminQuizSort,
} from "@/types/admin-quizzes";
import type { QuizToolbarOption } from "@/types/quiz-filters";
import type { QuizSpecialTag, QuizTag } from "@/types/quiz-tags";

export interface AdminQuizToolbarProps {
  filters: AdminQuizFilters;
  counts?: AdminQuizCounts; // absent until the quizzes are read
  resultCount: number; // how many quizzes the list shows with these filters
  hasSolves: boolean; // whether the list can be ordered by them
  onChange: (change: Partial<AdminQuizFilters>) => void;
}

// The options of every filter. The orders have no picture and no count.
export interface AdminQuizFilterGroups {
  gaps: QuizToolbarOption<AdminQuizGap>[];
  topics: QuizToolbarOption<QuizTag>[];
  specialTags: QuizToolbarOption<QuizSpecialTag>[];
  types: QuizToolbarOption<SurveyType>[];
  sorts: Omit<QuizToolbarOption<AdminQuizSort>, "icon" | "count">[];
}
