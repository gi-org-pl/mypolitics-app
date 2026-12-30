import { CLOSED_QUIZ_STATUSES } from "@/constants/admin";
import type { AdminQuizEntry, AdminQuizGap } from "@/types/admin-quizzes";

// What a quiz still lacks before it can be published. An address it takes
// over from its previous version is as good as its own, and a closed quiz
// lacks nothing.
export const getAdminQuizGaps = ({
  status,
  slugs,
  takenOverSlugs = [],
  topics,
}: Pick<
  AdminQuizEntry,
  "status" | "slugs" | "takenOverSlugs" | "topics"
>): AdminQuizGap[] =>
  CLOSED_QUIZ_STATUSES.includes(status)
    ? []
    : [
        ...(slugs.length + takenOverSlugs.length === 0
          ? (["address"] as const)
          : []),
        ...(topics.length === 0 ? (["topic"] as const) : []),
      ];
