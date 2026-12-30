import { RESULT_OVERDUE_MS } from "@/constants/survey";
import type { SurveyResult } from "@/types/survey";

// Whether a result was stored so long ago that the API had the time of a
// whole wait to calculate it. A result that does not say when it was stored
// is not overdue.
export const isResultOverdue = ({
  createdAt = "",
}: Pick<SurveyResult, "createdAt">): boolean =>
  Date.now() - Date.parse(createdAt) >= RESULT_OVERDUE_MS;
