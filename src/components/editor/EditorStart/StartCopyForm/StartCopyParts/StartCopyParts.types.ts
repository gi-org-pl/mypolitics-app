import type { DraftCopyPart, QuizDraft } from "@/types/quiz-draft";

import type { StartCopyChoice } from "../../EditorStart.types";

export interface StartCopyPartsProps {
  source: QuizDraft;
  choice: StartCopyChoice;
  onTogglePart: (part: DraftCopyPart) => void;
  onPickQuestions: (ids: string[]) => void;
}
