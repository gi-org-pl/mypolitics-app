import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { QuizStartLink } from "../../QuizStartLink/QuizStartLink";
import type { QuizLandingContentProps } from "./QuizLandingContent.types";

// The sections of the landing page of a migrated quiz, top to bottom. For now
// the name of the quiz and the action that starts it; the band, the example
// results and the other sections of #454 take their places here.
export const QuizLandingContent = ({
  survey,
  slug,
}: QuizLandingContentProps) => (
  <section className="w-full bg-mp-dark-teal text-white">
    <div
      className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex min-h-80 flex-col items-start justify-center gap-6 py-10 md:min-h-100 md:py-16`}
    >
      <h1 className="font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold wrap-break-word md:text-[56px] md:leading-16">
        {survey.name}
      </h1>
      <QuizStartLink slug={slug} />
    </div>
  </section>
);
