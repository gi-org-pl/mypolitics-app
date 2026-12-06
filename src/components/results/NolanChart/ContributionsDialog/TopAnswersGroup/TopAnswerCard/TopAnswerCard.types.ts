import type { ResolvedContributionAnswer } from "@/types/results";

export interface TopAnswerCardProps {
  answer: ResolvedContributionAnswer;
  axis: "horizontal" | "vertical";
}
