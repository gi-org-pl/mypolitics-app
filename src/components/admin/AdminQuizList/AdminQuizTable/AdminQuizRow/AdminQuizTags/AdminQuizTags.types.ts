import type { QuizSpecialTag, QuizTag } from "@/types/quiz-tags";

export interface AdminQuizTagsProps {
  topics: QuizTag[];
  specialTags: QuizSpecialTag[];
  isAfterState: boolean; // the state of the quiz stands before them in the line
}
