import { Trans, useLingui } from "@lingui/react/macro";
import { useMemo, useRef, useState } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import { QuizBackground } from "../QuizBackground/QuizBackground";
import { QuizStartLink } from "../QuizStartLink/QuizStartLink";
import { QuizExampleChips } from "./QuizExampleChips/QuizExampleChips";
import { QuizExamplePoster } from "./QuizExamplePoster/QuizExamplePoster";
import { PHONE_MEDIA_QUERY } from "./QuizExampleResults.constants";
import type { QuizExampleResultsProps } from "./QuizExampleResults.types";
import { getQuizExamples } from "./utils/getQuizExamples";

// The example results of a quiz's landing page: real results of the quiz,
// computed from random answer sets seeded by the quiz's slug and drawn by the
// result modules, on a light band. Chips switch between the examples in place; the
// page's primary action stands under the poster.
export const QuizExampleResults = ({
  survey,
  slug,
}: QuizExampleResultsProps) => {
  const { t } = useLingui();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const examples = useMemo(() => getQuizExamples(survey, slug), [survey, slug]);
  const colors = useMemo(
    () => survey.orientations.map(({ color }) => color),
    [survey.orientations],
  );
  const active = examples[activeIndex] ?? examples[0];
  const number = activeIndex + 1;
  const count = examples.length;

  return (
    <section className="relative w-full overflow-hidden py-16 md:py-28">
      <QuizBackground
        slug={slug}
        colors={colors}
        mode="light"
        textRef={headingRef}
      />
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col items-center gap-8 md:gap-10`}
      >
        <h2
          ref={headingRef}
          className="text-center font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          <Trans>Tak może wyglądać Twój wynik</Trans>
        </h2>
        <QuizExampleChips
          examples={examples}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
        />
        <QuizExamplePoster
          key={active.seed}
          resolved={active.resolved}
          isPhone={isPhone}
        />
        <div className="flex flex-col items-center gap-3">
          <QuizStartLink slug={slug} />
          <p className="text-base leading-[22px] text-gi-primary">
            {t`Przykładowy wynik ${number} z ${count}`}
          </p>
        </div>
      </div>
    </section>
  );
};
