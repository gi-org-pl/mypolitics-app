import type { Ref } from "react";

import type { ShortResults } from "@/types/short-results";

export interface ShortResultsCardProps {
  results: ShortResults;
  quizName: string;
  ref?: Ref<HTMLDivElement>;
}
