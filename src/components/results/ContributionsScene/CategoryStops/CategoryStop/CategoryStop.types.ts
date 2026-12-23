import type { ResolvedCategoryArrow } from "@/types/results";

export interface CategoryStopProps {
  arrow: ResolvedCategoryArrow; // a category that moved the position
  isOn: boolean; // whether the category counts on the map now
  onToggle: () => void;
}
