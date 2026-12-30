import { createContext } from "react";

import type { QuizResult } from "@/types/results";
import type { Survey } from "@/types/survey";

// What the modules on the screen were counted from: a quiz and the result of
// one person.
export interface ResultSource {
  survey: Survey;
  result: QuizResult;
  isOwn: boolean; // handed in from this browser, so its answers may be shown
}

// Nothing where a module is an example and is nobody's result.
export const ResultSourceContext = createContext<ResultSource | null>(null);
