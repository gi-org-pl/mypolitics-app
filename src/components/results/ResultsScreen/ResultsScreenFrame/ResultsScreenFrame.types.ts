import type { ReactNode } from "react";

import type { Survey } from "@/types/survey";

export interface ResultsScreenFrameProps {
  survey?: Survey; // the quiz of the result; absent while it is on its way
  children: ReactNode; // the sheet of the result, or its skeleton
}
