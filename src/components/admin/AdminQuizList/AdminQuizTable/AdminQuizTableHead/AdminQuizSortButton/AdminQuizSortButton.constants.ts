import type { AdminQuizSort } from "@/types/admin-quizzes";

// The orders from the least to the most, whose arrow points up.
export const ASCENDING_SORTS: readonly AdminQuizSort[] = [
  "title",
  "least-solved",
  "oldest",
];
