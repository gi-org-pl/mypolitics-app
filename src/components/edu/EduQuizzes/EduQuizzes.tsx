import { useId } from "react";

import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";
import { QuizGridSkeleton } from "@/components/shared/QuizGridSkeleton/QuizGridSkeleton";
import { SkeletonSwap } from "@/components/shared/SkeletonSwap/SkeletonSwap";
import {
  EDU_PLACEHOLDER_CHIP_COUNT,
  EDU_PLACEHOLDER_TITLE_LINES,
} from "@/constants/quiz-placeholders";

import type { EduQuizzesProps } from "./EduQuizzes.types";

// One group of quizzes on /edu, as the home page's quiz section without its
// toolbar: the heading, then the grid of cards, or their skeletons while the
// quizzes are read. Nothing when the group has no quiz.
export const EduQuizzes = ({
  heading,
  quizzes,
  placeholderCount,
  isLoading = false,
}: EduQuizzesProps) => {
  const headingId = useId();

  if (quizzes.length === 0 && !isLoading) return null;

  return (
    <section
      aria-labelledby={headingId}
      aria-busy={isLoading}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        {heading}
      </h2>
      <SkeletonSwap
        isLoading={isLoading}
        skeleton={
          <QuizGridSkeleton
            count={placeholderCount}
            titleLines={EDU_PLACEHOLDER_TITLE_LINES}
            chipCount={EDU_PLACEHOLDER_CHIP_COUNT}
          />
        }
      >
        <QuizGrid quizzes={quizzes} />
      </SkeletonSwap>
    </section>
  );
};
