import type { OrientationChoice } from "@/types/comparison";

// The closest first: by agreement, highest to lowest, choices without one
// last; equal ones keep their order. The given list is not changed.
export const sortChoicesByScore = (
  choices: readonly OrientationChoice[],
): OrientationChoice[] =>
  [...choices].sort(
    (first, second) => (second.score ?? -1) - (first.score ?? -1),
  );
