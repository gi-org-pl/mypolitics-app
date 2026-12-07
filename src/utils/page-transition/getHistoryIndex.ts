// The place of the current entry in the history of the tab, as React Router
// keeps it in the entry's state (`idx`); nothing when the state does not say,
// as for an entry the app did not make.
export const getHistoryIndex = (state: unknown): number | undefined => {
  if (typeof state !== "object" || state === null || !("idx" in state)) {
    return undefined;
  }

  const { idx } = state;

  return typeof idx === "number" && Number.isFinite(idx) ? idx : undefined;
};
