import type { QuizSpecialTag, QuizTag } from "@/types/quiz-tags";

export interface AdminQuizTagsProps {
  topics: QuizTag[];
  specialTags: QuizSpecialTag[];
}
