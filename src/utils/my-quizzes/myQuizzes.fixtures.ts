import type { DraftSummary } from "@/types/draft-store";
import type { MyQuiz, OwnedQuiz } from "@/types/my-quizzes";

// Fictional quizzes of one author, in every status.
export const DRAFT_SUMMARY: DraftSummary = {
  id: "d1",
  title: "Szkoła marzeń",
  status: "draft",
  updatedAt: "2026-12-06T08:00:00.000Z",
  questionCount: 12,
  orientationCount: 4,
};

export const OWNED_QUIZ: OwnedQuiz = {
  id: "a1",
  title: "Klimat i Ty",
  createdAt: "2026-12-03T09:00:00.000Z",
  isPublic: false,
  status: "READY_FOR_REVIEW",
  reviewNote: null,
};

export const createMyQuiz = (overrides: Partial<MyQuiz> = {}): MyQuiz => ({
  id: "q",
  source: "device",
  title: "Quiz",
  status: "draft",
  changedAt: "2026-12-01T00:00:00.000Z",
  ...overrides,
});
