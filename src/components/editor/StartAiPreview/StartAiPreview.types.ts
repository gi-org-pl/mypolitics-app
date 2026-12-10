import type { QuizOrientation } from "@/types/orientation";
import type { QuizDraft } from "@/types/quiz-draft";

export interface StartAiPreviewProps {
  draft: QuizDraft; // the quiz the reply became
  skipped: number; // settings the reply wrote that the editor does not take from it
}

// What the preview shows of a draft: its title, the first of its
// orientations and questions with how many more, and the names of its
// result modules.
export interface AiPreview {
  title?: string;
  orientations: QuizOrientation[];
  moreOrientations: number;
  questions: string[]; // their texts; blank for a question without one
  moreQuestions: number;
  modules: string[]; // the names of the module types, in order
}
