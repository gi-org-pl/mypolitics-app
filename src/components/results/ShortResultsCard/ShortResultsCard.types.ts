import type { Ref } from "react";

import type { QuizBackgroundSource } from "@/types/quiz-background";
import type { ShortResults } from "@/types/short-results";

export interface ShortResultsCardProps {
  results: ShortResults;
  quizName: string;
  background: QuizBackgroundSource; // of the quiz; keep it stable between renders
  tags?: readonly string[]; // of the quiz; a funding tag draws the signs of its programme
  ref?: Ref<HTMLDivElement>;
}

// How large the card says who the taker is: on one line over the blocks, or
// centred in one of three sizes.
export type ShortResultsIdentitySize = "row" | "medium" | "large" | "huge";

export interface ShortResultsLayout {
  identity: ShortResultsIdentitySize;
  zoom: number; // of the axes and the matches; above 1 a name is over its bar
}
