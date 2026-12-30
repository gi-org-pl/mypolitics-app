import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";
import { QuizCard } from "@/components/shared/QuizCard/QuizCard";
import { QuizCardSkeleton } from "@/components/shared/QuizCardSkeleton/QuizCardSkeleton";
import { SkeletonSwap } from "@/components/shared/SkeletonSwap/SkeletonSwap";
import { QUIZ_FEATURED_GRID_CLASS_NAME } from "@/constants/quiz-card";
import { QUIZ_PLACEHOLDER_COUNTS } from "@/constants/quiz-placeholders";

import type { HomeFeaturedProps } from "./HomeFeatured.types";

// The "Wyróżnione" section of the home page: the quizzes it puts forward
// under the hero, as featured cards - one under the other up to the laptop,
// side by side from there, with the button that stops their movement by the
// heading, and their skeletons while they are read. Nothing when
// there is no quiz to show.
export const HomeFeatured = ({
  quizzes,
  isLoading = false,
}: HomeFeaturedProps) => {
  const { t } = useLingui();
  const headingId = useId();

  if (quizzes.length === 0 && !isLoading) return null;

  return (
    <section
      aria-labelledby={headingId}
      aria-busy={isLoading}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          {t`Wyróżnione`}
        </h2>
        <MotionPauseButton />
      </div>
      <SkeletonSwap
        isLoading={isLoading}
        skeleton={
          <div aria-hidden="true" className={QUIZ_FEATURED_GRID_CLASS_NAME}>
            {Array.from(
              { length: QUIZ_PLACEHOLDER_COUNTS.featured },
              (_, index) => (
                <QuizCardSkeleton key={index} layout="featured" index={index} />
              ),
            )}
          </div>
        }
      >
        <ul className={QUIZ_FEATURED_GRID_CLASS_NAME}>
          {quizzes.map((quiz) => (
            <li key={quiz.slug} className="min-w-0">
              <QuizCard quiz={quiz} layout="featured" />
            </li>
          ))}
        </ul>
      </SkeletonSwap>
    </section>
  );
};
