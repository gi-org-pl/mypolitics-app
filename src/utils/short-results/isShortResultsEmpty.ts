import type { ShortResults } from "@/types/short-results";

// Whether the result gives the card nothing beyond the name of the quiz.
export const isShortResultsEmpty = ({
  identity,
  position,
  axes,
  matches,
  traits,
}: ShortResults): boolean =>
  !identity &&
  !position &&
  axes.length === 0 &&
  matches.length === 0 &&
  traits.length === 0;
