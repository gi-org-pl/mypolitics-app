import { createContext, useContext } from "react";

import type { OrientationComparison } from "@/types/comparison";

export const OrientationComparisonContext = createContext<
  OrientationComparison | undefined
>(undefined);

// The comparison a mark can start, where there is one: on a result screen
// with a comparison tab. Elsewhere - a checkpoint, a story - none.
export const useOrientationComparison = (): OrientationComparison | undefined =>
  useContext(OrientationComparisonContext);
