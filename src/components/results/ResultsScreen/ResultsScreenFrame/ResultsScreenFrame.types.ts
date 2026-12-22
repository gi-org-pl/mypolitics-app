import type { ReactNode } from "react";

import type { ShortResults } from "@/types/short-results";
import type { Survey } from "@/types/survey";

export interface ResultsScreenFrameProps {
  survey?: Survey; // the quiz of the result; absent while it is on its way
  shortResults?: ShortResults; // what the band offers to download as a picture; absent: nothing
  children: ReactNode; // the sheet of the result, or its skeleton
}
