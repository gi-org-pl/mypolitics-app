import { Trans } from "@lingui/react/macro";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { QuizLearnRow } from "./QuizLearnRow/QuizLearnRow";
import type { QuizLearnSectionProps } from "./QuizLearnSection.types";
import { getLearnRowKinds } from "./utils/getLearnRowKinds";

// What a person learns about themselves from the quiz: one row per thing
// its result contains, each with an illustration played once when it comes
// into view, on white.
export const QuizLearnSection = ({
  survey,
  example,
}: QuizLearnSectionProps) => (
  <section className="w-full bg-white py-16 md:py-28">
    <div
      className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col gap-12 md:gap-16`}
    >
      <h2 className="text-center font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12">
        <Trans>Czego się o sobie dowiesz</Trans>
      </h2>
      {getLearnRowKinds(survey).map((kind, index) => (
        <QuizLearnRow
          key={kind}
          kind={kind}
          isReversed={index % 2 === 1}
          survey={survey}
          example={example}
        />
      ))}
    </div>
  </section>
);
