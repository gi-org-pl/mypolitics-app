import { vi } from "vitest";

import type { QuizCatalogueStore } from "@/utils/quiz-list/createQuizCatalogueStore";

// The store of the quizzes for a test of a page: it knows none and the API
// never answers, so the page shows what it came with. A test in which the
// API answers replaces `read`.
export const createSilentQuizCatalogueStore = () => ({
  peek: vi.fn<QuizCatalogueStore["peek"]>(() => undefined),
  restore: vi.fn<QuizCatalogueStore["restore"]>(async () => undefined),
  keep: vi.fn<QuizCatalogueStore["keep"]>(),
  read: vi.fn<QuizCatalogueStore["read"]>(() => new Promise(() => {})),
});
