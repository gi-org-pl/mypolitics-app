import type { QuizCardLayout } from "@/components/shared/QuizCard/QuizCard.types";

export interface QuizGridSkeletonProps {
  count: number; // how many cards it stands for
  phoneLayout?: Extract<QuizCardLayout, "row" | "tile">; // the card the list draws on a phone; default: row
}
