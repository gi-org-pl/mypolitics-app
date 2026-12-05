import type { QuizDraftMigrations } from "@/types/quiz-draft";

// One step per change of the quiz draft shape, keyed by the version it starts
// from: step `n` turns a document of version `n` into one of version `n + 1`.
// A step is a pure function of the document; `migrateQuizDraft` sets the new
// version after it. Every step ships with a fixture test: the old document in,
// the new document out. Version 1 is the first shape, so there is no step yet.
export const QUIZ_DRAFT_MIGRATIONS: QuizDraftMigrations = {};
