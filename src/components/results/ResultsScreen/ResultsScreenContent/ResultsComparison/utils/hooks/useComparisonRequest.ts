import { useEffect } from "react";

import type { ComparisonRequest } from "../../ResultsComparison.types";

// Starts the comparison asked for from outside the tab, once per request.
export const useComparisonRequest = (
  request: ComparisonRequest | undefined,
  compareWithOrientation: (orientationId: string) => void,
): void => {
  useEffect(() => {
    if (request) compareWithOrientation(request.orientationId);
  }, [request, compareWithOrientation]);
};
