import type { QuizBackgroundFrame } from "../QuizBackground.types";

// Whether two measurements of a band are the same: its size and the zone of
// its text.
export const isSameFrame = (
  first: QuizBackgroundFrame,
  second: QuizBackgroundFrame,
): boolean =>
  first.width === second.width &&
  first.height === second.height &&
  first.safe?.x === second.safe?.x &&
  first.safe?.y === second.safe?.y &&
  first.safe?.width === second.safe?.width &&
  first.safe?.height === second.safe?.height;
