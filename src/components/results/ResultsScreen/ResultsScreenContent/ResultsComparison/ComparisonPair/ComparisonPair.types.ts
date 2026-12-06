import type { DifferenceFilter } from "@/types/comparison";

import type { ComparisonView, OpenedPair } from "../ResultsComparison.types";

export interface ComparisonPairProps {
  pair: OpenedPair;
  onBack: () => void; // back to the group the pair was opened from
  onViewChange: (view: ComparisonView) => void;
  onShowQuestions: (filter: DifferenceFilter) => void; // the footer of a card
  onQuestionFilterChange: (filter: DifferenceFilter) => void;
}
