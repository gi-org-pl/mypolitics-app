import { TITLE_WIDTHS } from "../QuizCardSkeleton.constants";

// The widths of the lines of a card's name: all full but the last one, whose
// width goes by the card's place in the list.
export const getTitleLines = (index: number, count: number): string[] => [
  ...Array.from({ length: count - 1 }, () => "w-full"),
  TITLE_WIDTHS[index % TITLE_WIDTHS.length],
];
