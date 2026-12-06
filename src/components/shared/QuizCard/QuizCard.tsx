import type { QuizCardProps } from "./QuizCard.types";
import { QuizCardRow } from "./QuizCardRow/QuizCardRow";
import { QuizCardTile } from "./QuizCardTile/QuizCardTile";

// A quiz of the lists as one link to its page: a tile of a grid on its own
// generated picture with its orientations peeking from the bottom edge, or a
// row of a list on a phone with one orientation in the thumbnail. Either
// way the orientations move along by themselves.
export const QuizCard = ({ quiz, layout = "tile" }: QuizCardProps) =>
  layout === "row" ? <QuizCardRow quiz={quiz} /> : <QuizCardTile quiz={quiz} />;
