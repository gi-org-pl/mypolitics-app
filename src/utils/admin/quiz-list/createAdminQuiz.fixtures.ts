import type { AdminQuizEntry } from "@/types/admin-quizzes";

// A version for a test: waiting for a review, with an address and a topic,
// changed where the test says.
export const createAdminQuiz = (
  change: Partial<AdminQuizEntry> = {},
): AdminQuizEntry => ({
  id: "quiz",
  title: "Budżet mojej gminy",
  status: "READY_FOR_REVIEW",
  isPublic: true,
  type: "COMMUNITY",
  topics: ["politics"],
  specialTags: [],
  slugs: ["budzet"],
  createdAt: "2026-12-01T10:00:00.000Z",
  ...change,
});
