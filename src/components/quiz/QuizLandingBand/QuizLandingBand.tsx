import { useMemo, useRef } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { QuizBackground } from "../QuizBackground/QuizBackground";
import { QuizStartLink } from "../QuizStartLink/QuizStartLink";
import type { QuizLandingBandProps } from "./QuizLandingBand.types";
import { QuizLandingBandFacts } from "./QuizLandingBandFacts/QuizLandingBandFacts";
import { QuizLandingBandTitle } from "./QuizLandingBandTitle/QuizLandingBandTitle";
import { getQuizLogo } from "./utils/getQuizLogo";
import { useQuizFacts } from "./utils/useQuizFacts";

// The top of the landing page: the quiz's name (or logo) and its facts on the
// background generated from the quiz, dark, with its base tinted by the
// quiz's colour. The band is at least 320 px tall on a phone and 400 px from
// the tablet up (#457), and grows with its text. Under the facts stands the
// page's first start (the owner's feedback, #606), on the first screen at
// every width.
export const QuizLandingBand = ({
  survey,
  slug,
  start,
}: QuizLandingBandProps) => {
  const textRef = useRef<HTMLDivElement>(null);
  const facts = useQuizFacts(survey);
  const colors = useMemo(
    () => survey.orientations.map(({ color }) => color),
    [survey.orientations],
  );

  return (
    <section className="relative w-full overflow-hidden bg-mp-dark-teal">
      <QuizBackground
        slug={slug}
        colors={colors}
        mode="dark"
        textRef={textRef}
      />
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex min-h-80 items-center pt-6 pb-10 md:min-h-100 md:pt-14 md:pb-16`}
      >
        <div
          ref={textRef}
          className="flex min-w-0 flex-col items-start gap-6 md:max-w-160"
        >
          <QuizLandingBandTitle name={survey.name} logo={getQuizLogo(slug)} />
          <QuizLandingBandFacts facts={facts} />
          {start && <QuizStartLink start={start} appearance="light" />}
        </div>
      </div>
    </section>
  );
};
