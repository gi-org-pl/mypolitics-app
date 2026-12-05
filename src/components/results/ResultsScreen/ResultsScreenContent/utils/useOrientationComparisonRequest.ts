import { useMemo, useState } from "react";

import type { ResultsTab } from "@/components/results/ResultsHeader/ResultsHeader.types";
import type { Survey } from "@/types/survey";
import { getOfferedOrientations } from "@/utils/comparison/getOfferedOrientations";
import type { OrientationComparison } from "@/utils/comparison/useOrientationComparison";

import type { ComparisonRequest } from "../ResultsComparison/ResultsComparison.types";

interface OrientationComparisonRequest {
  comparison?: OrientationComparison; // none where the screen has no comparison tab
  request?: ComparisonRequest; // the last comparison asked for
}

// What the marks of the bars are offered on a result screen: an orientation
// the comparison offers can be compared with, and comparing with it shows
// the comparison tab and asks the tab to compare with it.
export const useOrientationComparisonRequest = (
  survey: Survey,
  hasTabs: boolean,
  showTab: (tab: ResultsTab) => void,
): OrientationComparisonRequest => {
  const [request, setRequest] = useState<ComparisonRequest>();
  const comparison = useMemo<OrientationComparison | undefined>(() => {
    if (!hasTabs) return undefined;

    const offered = new Set(getOfferedOrientations(survey).map(({ id }) => id));

    return {
      canCompare: (orientationId) => offered.has(orientationId),
      compare: (orientationId) => {
        showTab("comparison");
        setRequest((current) => ({
          orientationId,
          count: (current?.count ?? 0) + 1,
        }));
      },
    };
  }, [survey, hasTabs, showTab]);

  return { comparison, request };
};
