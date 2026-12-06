import type { OrientationChoice } from "@/types/comparison";

// The closest first: by agreement, highest to lowest, choices without one
// last; equal ones keep their order. The given list is not changed.
export const sortChoicesByScore = <
  Choice extends Pick<OrientationChoice, "score">,
>(
  choices: readonly Choice[],
): Choice[] =>
  [...choices].sort(
    (first, second) => (second.score ?? -1) - (first.score ?? -1),
  );
