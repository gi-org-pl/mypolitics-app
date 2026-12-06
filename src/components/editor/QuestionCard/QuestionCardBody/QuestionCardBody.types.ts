import type { ReactNode } from "react";

import type { QuestionCardPanel, QuestionCardTab } from "../QuestionCard.types";

export interface QuestionCardBodyProps {
  id: string; // what "Pytanie n" of the card points at
  questionId: string;
  number: number;
  tab: QuestionCardTab;
  explanation: string;
  isReadOnly: boolean; // the panel can be read, not changed
  renderPanel: (panel: QuestionCardPanel) => ReactNode;
  onTabChange: (tab: QuestionCardTab) => void;
  onExplanationChange: (explanation: string) => void;
}
