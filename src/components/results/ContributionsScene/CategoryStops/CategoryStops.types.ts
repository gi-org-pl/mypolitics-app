import type { ResolvedCategoryArrow } from "@/types/results";

export interface CategoryStopsProps {
  arrows: ResolvedCategoryArrow[];
  leftOutIds: readonly string[]; // the categories that do not count now
  onToggle: (categoryId: string) => void;
}
