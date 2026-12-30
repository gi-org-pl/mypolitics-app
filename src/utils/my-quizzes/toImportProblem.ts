import type { DraftImportError } from "@/types/draft-file";
import type { MyQuizzesImportProblem } from "@/types/my-quizzes";

// Why a quiz file was not taken, as the author is told: it was saved by a
// newer editor, or the browser would not store it; anything else counts as a
// file that is not a quiz of the editor.
export const toImportProblem = (
  error: DraftImportError,
): MyQuizzesImportProblem =>
  error === "newer-version" || error === "storage" ? error : "not-a-quiz";
