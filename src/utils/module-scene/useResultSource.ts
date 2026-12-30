import { useMemo } from "react";

import type { QuizResult } from "@/types/results";
import type { Survey } from "@/types/survey";
import { isOwnResult } from "@/utils/comparison/own-results/isOwnResult";
import { getComparisonStorage } from "@/utils/comparison/people/getComparisonStorage";

import type { ResultSource } from "./resultSourceContext";

// The source of the modules of a saved result. Anybody with its address can
// open a result, so it is the viewer's own only when it was handed in from
// this browser.
export const useResultSource = (
  survey: Survey,
  result: QuizResult,
): ResultSource =>
  useMemo(
    () => ({
      survey,
      result,
      isOwn: Boolean(
        result.id && isOwnResult(getComparisonStorage(), result.id),
      ),
    }),
    [survey, result],
  );
