import { useId } from "react";

import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";
import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";

import type { EduQuizzesProps } from "./EduQuizzes.types";

// One group of quizzes on /edu, as the home page's quiz section without its
// toolbar: the heading with the button that stops the cards' movement, then
// the grid of cards. Nothing when the group has no quiz.
export const EduQuizzes = ({ heading, quizzes }: EduQuizzesProps) => {
  const headingId = useId();

  if (quizzes.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          {heading}
        </h2>
        <MotionPauseButton />
      </div>
      <QuizGrid quizzes={quizzes} />
    </section>
  );
};
