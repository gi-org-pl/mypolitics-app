import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";
import { QuizCard } from "@/components/shared/QuizCard/QuizCard";

import { SHAPE_CLASS_NAME } from "./HomeFeatured.constants";
import type { HomeFeaturedProps } from "./HomeFeatured.types";

// The "Wyróżnione" section of the home page: the quizzes it puts forward
// under the hero, as featured cards - one under the other up to the laptop,
// side by side from there, with the button that stops their movement by the
// heading, and grey shapes in their places while they are read. Nothing when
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
      {isLoading ? (
        <div
          aria-hidden="true"
          className="grid grid-cols-1 gap-4 lg:grid-cols-2"
        >
          <span className={SHAPE_CLASS_NAME} />
          <span className={SHAPE_CLASS_NAME} />
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {quizzes.map((quiz) => (
            <li key={quiz.slug} className="min-w-0">
              <QuizCard quiz={quiz} layout="featured" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
