import type { DraftCopyPart } from "@/types/quiz-draft";

import type {
  SourceDraftState,
  StartCopyChoice,
  StartSource,
} from "../EditorStart.types";

export interface StartCopyFormProps {
  title: string;
  onTitleChange: (title: string) => void;
  sources: readonly StartSource[];
  query: string;
  onQueryChange: (query: string) => void;
  sourceKey?: string;
  onSourceChange: (key: string) => void;
  sourceDraft: SourceDraftState;
  choice: StartCopyChoice;
  onTogglePart: (part: DraftCopyPart) => void;
  onPickQuestions: (ids: string[]) => void;
}
