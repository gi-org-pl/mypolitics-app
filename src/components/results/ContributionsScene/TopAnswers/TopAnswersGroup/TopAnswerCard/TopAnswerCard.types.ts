import type {
  ResolvedCategoryArrow,
  ResolvedContributionAnswer,
} from "@/types/results";

export interface TopAnswerCardProps {
  answer: ResolvedContributionAnswer;
  axis: "horizontal" | "vertical";
  arrow?: ResolvedCategoryArrow; // the arrow of the answer's category, when the map draws one
}
