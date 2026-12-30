import { useLayoutEffect } from "react";

// Tells the page the funding tags of the quiz answered now: the study's while
// it is taken, and none while the invitation to it draws its own marking, so
// the same programme is never marked twice. Before paint, so the page never
// shows the marking of another phase.
export const useFundingReport = (
  tags: string[] | undefined,
  onFundingChange?: (tags: string[] | undefined) => void,
) => {
  useLayoutEffect(() => {
    onFundingChange?.(tags);
  }, [tags, onFundingChange]);
};
