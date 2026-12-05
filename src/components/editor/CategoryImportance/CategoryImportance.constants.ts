// The importances the editor offers, as ¼×, ⅔×, 1× and 2×. Any other
// positive number (from an import) is kept and shown as it is.
export const IMPORTANCE_OPTIONS = [
  { id: "0.25", value: 0.25, text: "¼×" },
  { id: "2/3", value: 2 / 3, text: "⅔×" },
  { id: "1", value: 1, text: "1×" },
  { id: "2", value: 2, text: "2×" },
] as const;

export const IMPORTANCE_VALUES: Record<string, number> = Object.fromEntries(
  IMPORTANCE_OPTIONS.map(({ id, value }) => [id, value]),
);

// Two numbers closer than this are the same preset: ⅔ comes back from a
// file or the API with a different last digit.
export const IMPORTANCE_TOLERANCE = 1e-6;
