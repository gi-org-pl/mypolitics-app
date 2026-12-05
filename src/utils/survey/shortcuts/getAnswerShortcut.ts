// The digit that chooses the answer at a place of a list, from 1: the first
// nine answers have one, the others none.
export const getAnswerShortcut = (index: number): number | undefined =>
  index >= 0 && index < 9 ? index + 1 : undefined;
