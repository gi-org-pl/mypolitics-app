import type { QuestionCardPanel } from "@/components/editor/QuestionCard/QuestionCard.types";
import type { ListedOrientation, OrientationGroup } from "@/types/orientation";

import type { useQuestionActions } from "../utils/useQuestionActions";

export type QuestionActions = ReturnType<typeof useQuestionActions>;

export interface QuestionPanelProps {
  questionId: string;
  panel: QuestionCardPanel;
  groups: readonly OrientationGroup[];
  orientations: ReadonlyMap<string, ListedOrientation>;
  isReadOnly: boolean; // shown, not changed
  actions: QuestionActions;
}
