import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { EduQuizScreens } from "../EduQuizScreens/EduQuizScreens";
import { EduLessonStep } from "./EduLessonStep/EduLessonStep";
import { EDU_LESSON_STEPS } from "./EduLessonSteps.constants";

// How a lesson with a quiz goes, on white: the four numbered steps on the
// left and, beside them from the wide breakpoint (under them before), the
// two screens the students work with.
export const EduLessonSteps = () => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="w-full bg-white py-12 md:py-16"
    >
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-center lg:gap-16`}
      >
        <div className="flex flex-col gap-6 text-gi-primary">
          <h2
            id={headingId}
            className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold md:text-[40px] md:leading-12"
          >
            <Trans>Lekcja z quizem krok po kroku</Trans>
          </h2>
          <ol className="flex flex-col gap-5">
            {EDU_LESSON_STEPS.map((step, index) => (
              <EduLessonStep key={step.id} step={step} number={index + 1} />
            ))}
          </ol>
        </div>
        <EduQuizScreens />
      </div>
    </section>
  );
};
