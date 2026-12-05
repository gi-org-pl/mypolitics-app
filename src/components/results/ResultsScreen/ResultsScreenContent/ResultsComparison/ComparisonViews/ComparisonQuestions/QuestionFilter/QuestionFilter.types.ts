import type { DifferenceFilter } from "@/types/comparison";

export interface QuestionFilterProps {
  filter: DifferenceFilter; // which questions are listed
  counts: Record<DifferenceFilter, number>; // how many each filter lists
  onChange: (filter: DifferenceFilter) => void;
}
