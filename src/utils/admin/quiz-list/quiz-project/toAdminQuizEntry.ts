import type { ReviewQueueItem } from "@/types/admin";
import type { AdminQuizEntry } from "@/types/admin-quizzes";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { isQuizSpecialTag } from "@/utils/quiz-tags/isQuizSpecialTag";
import { toQuizTag } from "@/utils/quiz-tags/toQuizTag";

// A quiz of the review queue with its card, its topics and its special tags
// apart. A tag the app does not know is left out.
export const toAdminQuizEntry = (
  { tags, reviewNote: _note, ...item }: ReviewQueueItem,
  card?: QuizListEntry,
): AdminQuizEntry => ({
  ...item,
  topics: tags.flatMap((tag) => toQuizTag(tag) ?? []),
  specialTags: tags.filter(isQuizSpecialTag),
  ...(card && { card }),
});
