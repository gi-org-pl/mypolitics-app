import { QuizCardFeaturedSkeleton } from "./QuizCardFeaturedSkeleton/QuizCardFeaturedSkeleton";
import { QuizCardRowSkeleton } from "./QuizCardRowSkeleton/QuizCardRowSkeleton";
import { CHIP_WIDTHS } from "./QuizCardSkeleton.constants";
import type { QuizCardSkeletonProps } from "./QuizCardSkeleton.types";
import { QuizCardTileSkeleton } from "./QuizCardTileSkeleton/QuizCardTileSkeleton";

const LAYOUTS = {
  tile: QuizCardTileSkeleton,
  row: QuizCardRowSkeleton,
  featured: QuizCardFeaturedSkeleton,
};

// The place of a quiz card (`QuizCard`) while its quiz is on its way: the
// shapes of what the card holds, where the card holds it, at the card's own
// size. Decoration: whoever draws it says that the quizzes are being read.
export const QuizCardSkeleton = ({
  layout,
  index = 0,
  titleLines = 1,
  chipCount = CHIP_WIDTHS.length,
}: QuizCardSkeletonProps) => {
  const Layout = LAYOUTS[layout];

  return <Layout index={index} titleLines={titleLines} chipCount={chipCount} />;
};
