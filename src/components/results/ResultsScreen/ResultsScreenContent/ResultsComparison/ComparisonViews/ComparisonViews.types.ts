import type { DifferenceFilter } from "@/types/comparison";

import type {
  ComparisonView,
  ComparisonViewProps,
} from "../ResultsComparison.types";

export interface ComparisonViewsProps extends ComparisonViewProps {
  onViewChange: (view: ComparisonView) => void;
  onShowQuestions?: (filter: DifferenceFilter) => void; // the footer of a card of the overview. Absent = it opens the questions view, unfiltered
}
