import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { QuizLandingBand } from "../../QuizLandingBand/QuizLandingBand";
import { QuizStartLink } from "../../QuizStartLink/QuizStartLink";
import type { QuizLandingContentProps } from "./QuizLandingContent.types";

// The sections of the landing page of a migrated quiz, top to bottom: the
// band of the quiz, then the action that starts it - until the example
// results of #458 take its place and carry the action themselves.
export const QuizLandingContent = ({
  survey,
  slug,
}: QuizLandingContentProps) => (
  <>
    <QuizLandingBand survey={survey} slug={slug} />
    <section className="w-full bg-white py-16 md:py-28">
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex justify-center`}
      >
        <QuizStartLink slug={slug} />
      </div>
    </section>
  </>
);
