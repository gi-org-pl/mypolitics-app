import type { ReadDraftFile } from "@/types/draft-file";
import type { QuizDraft } from "@/types/quiz-draft";

// A file read and checked, beside the draft as it was when it was picked.
export interface PickedDraftFile {
  fileName: string;
  file: ReadDraftFile;
  current: QuizDraft;
}
