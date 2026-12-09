import type { DifferenceFilter } from "@/types/comparison";

import type { ComparisonViewProps } from "../../../ResultsComparison.types";

export interface ComparisonInsightsProps extends ComparisonViewProps {
  onShowQuestions?: (filter: DifferenceFilter) => void; // the footer of a card: every question of its side. Absent = the cards have no footer
}
