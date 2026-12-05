import { createContext, useContext } from "react";

// What a result screen offers to the marks of its bars: whether an
// orientation can be compared with, and the way to start that comparison.
export interface OrientationComparison {
  canCompare: (orientationId: string) => boolean;
  compare: (orientationId: string) => void; // shows the comparison tab, comparing with that orientation
}

export const OrientationComparisonContext = createContext<
  OrientationComparison | undefined
>(undefined);

// The comparison a mark can start, where there is one: on a result screen
// with a comparison tab. Elsewhere - a checkpoint, a story - none.
export const useOrientationComparison = (): OrientationComparison | undefined =>
  useContext(OrientationComparisonContext);
