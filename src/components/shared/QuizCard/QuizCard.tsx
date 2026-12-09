import type { QuizCardProps } from "./QuizCard.types";
import { QuizCardFeatured } from "./QuizCardFeatured/QuizCardFeatured";
import { QuizCardRow } from "./QuizCardRow/QuizCardRow";
import { QuizCardTile } from "./QuizCardTile/QuizCardTile";

// A quiz of the lists with one link to its page: a tile of a grid on its own
// generated picture with its orientations peeking from the bottom edge, a
// row of a list on a phone with one orientation in the thumbnail, or a
// featured card with its orientations big in a picture of their own. Every
// way the orientations move along by themselves.
export const QuizCard = ({
  quiz,
  layout = "tile",
  headingLevel,
}: QuizCardProps) => {
  if (layout === "row")
    return <QuizCardRow quiz={quiz} headingLevel={headingLevel} />;

  if (layout === "featured")
    return <QuizCardFeatured quiz={quiz} headingLevel={headingLevel} />;

  return <QuizCardTile quiz={quiz} headingLevel={headingLevel} />;
};
