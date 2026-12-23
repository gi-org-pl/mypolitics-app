import type {
  ResolvedCategoryArrow,
  ResolvedTopAnswers,
} from "@/types/results";

export interface TopAnswersGroupProps {
  axis: "horizontal" | "vertical";
  name: string; // the axis's name, which heads the group
  top: ResolvedTopAnswers;
  arrows: readonly ResolvedCategoryArrow[]; // the categories, whose numbers mark the answers
}
