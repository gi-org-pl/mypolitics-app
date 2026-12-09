import type { DraftImportError } from "@/types/draft-file";
import type { QuizDraft } from "@/types/quiz-draft";
import { migrateQuizDraft } from "@/utils/quiz-draft/migrations/migrateQuizDraft";

// A draft file's text read as a draft, without storing anything - what the
// draft-file way shows before the draft is created. Text that is not JSON,
// or JSON that is not a draft this app can read, answers why.
export const readDraftText = (
  text: string,
): { ok: true; draft: QuizDraft } | { ok: false; error: DraftImportError } => {
  let input: unknown;

  try {
    input = JSON.parse(text);
  } catch {
    return { ok: false, error: "not-json" };
  }

  const read = migrateQuizDraft(input);

  return read.ok
    ? { ok: true, draft: read.draft }
    : { ok: false, error: read.error };
};
