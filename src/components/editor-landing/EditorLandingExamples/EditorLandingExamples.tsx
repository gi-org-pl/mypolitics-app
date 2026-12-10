import { useId } from "react";

import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";
import { QuizCard } from "@/components/shared/QuizCard/QuizCard";

import type { EditorLandingExamplesProps } from "./EditorLandingExamples.types";

// The example quizzes of an editor landing page, the way the home page puts
// its quizzes forward: featured cards, each with the use it was made for as
// its line, one under the other up to the laptop and side by side from
// there.
export const EditorLandingExamples = ({
  heading,
  quizzes,
}: EditorLandingExamplesProps) => {
  const headingId = useId();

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
      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {quizzes.map((quiz) => (
          <li key={quiz.slug} className="min-w-0">
            <QuizCard quiz={quiz} layout="featured" />
          </li>
        ))}
      </ul>
    </section>
  );
};
