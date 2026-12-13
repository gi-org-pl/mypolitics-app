import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";

import type { QuizFinderResultsProps } from "./QuizFinderResults.types";
import { useFirstLinkFocus } from "./utils/useFirstLinkFocus";

// The quizzes the finder found, the best fit first, as the cards of the quiz
// lists. Right after the last answer the first card's link takes the focus:
// it is where the person goes next.
export const QuizFinderResults = ({
  quizzes,
  isFocusedOnMount,
}: QuizFinderResultsProps) => {
  const ref = useFirstLinkFocus<HTMLDivElement>(isFocusedOnMount);

  return (
    <div ref={ref} className="w-full px-1 pt-3 pb-1 md:px-2 md:pt-4 md:pb-2">
      <QuizGrid quizzes={quizzes} />
    </div>
  );
};
