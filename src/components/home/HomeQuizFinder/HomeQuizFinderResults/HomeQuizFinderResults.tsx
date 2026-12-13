import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";

import type { HomeQuizFinderResultsProps } from "./HomeQuizFinderResults.types";
import { useFirstLinkFocus } from "./utils/useFirstLinkFocus";

// The quizzes the finder found, the best fit first, as the cards of the quiz
// lists. Right after the last answer the first card's link takes the focus:
// it is where the person goes next.
export const HomeQuizFinderResults = ({
  quizzes,
  isFocusedOnMount,
}: HomeQuizFinderResultsProps) => {
  const ref = useFirstLinkFocus<HTMLDivElement>(isFocusedOnMount);

  return (
    <div ref={ref} className="w-full">
      <QuizGrid quizzes={quizzes} />
    </div>
  );
};
