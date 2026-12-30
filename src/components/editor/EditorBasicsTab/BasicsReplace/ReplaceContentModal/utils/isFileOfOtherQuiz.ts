import type { QuizDraft } from "@/types/quiz-draft";

type Sourced = Pick<QuizDraft, "source">;

// Whether the file was read from a quiz of the API that the draft was not
// read from.
export const isFileOfOtherQuiz = (draft: Sourced, file: Sourced): boolean =>
  file.source?.kind === "api" &&
  (draft.source?.kind !== "api" || draft.source.ref !== file.source.ref);
