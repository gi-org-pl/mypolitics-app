import { useMemo, useRef } from "react";

import { QuizOrientationRow } from "@/components/shared/QuizOrientationRow/QuizOrientationRow";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizBackgroundBase } from "@/utils/quiz-background/useQuizBackgroundBase";

import { QuizBackground } from "../QuizBackground/QuizBackground";
import { QuizStartLink } from "../QuizStartLink/QuizStartLink";
import type { QuizLandingBandProps } from "./QuizLandingBand.types";
import { QuizLandingBandFacts } from "./QuizLandingBandFacts/QuizLandingBandFacts";
import { QuizLandingBandTitle } from "./QuizLandingBandTitle/QuizLandingBandTitle";
import { getBandOrientations } from "./utils/getBandOrientations";
import { getQuizLogo } from "./utils/getQuizLogo";
import { useQuizFacts } from "./utils/useQuizFacts";

// The top of the landing page: the quiz's name (or logo) and its facts on the
// background generated from the quiz, dark, with its base tinted by the
// quiz's colour. The band is only as tall as its text needs. Under the facts stands the
// page's first start (the owner's feedback, #606), on the first screen at
// every width. The quiz's orientations peek from the bottom as on its card.
export const QuizLandingBand = ({
  survey,
  slug,
  start,
}: QuizLandingBandProps) => {
  const textRef = useRef<HTMLDivElement>(null);
  const facts = useQuizFacts(survey, slug);
  const colors = useMemo(
    () => survey.orientations.map(({ color }) => color),
    [survey.orientations],
  );
  const orientations = useMemo(
    () => getBandOrientations(survey.orientations),
    [survey.orientations],
  );
  const base = useQuizBackgroundBase(colors);
  const motion = useOrientationRowMotion<HTMLElement>(orientations.length);
  const shift = useOrientationShift(motion.step);

  return (
    <section
      ref={motion.ref}
      className="group relative w-full overflow-hidden bg-mp-dark-teal"
      {...motion.handlers}
    >
      <QuizBackground
        slug={slug}
        colors={colors}
        mode="dark"
        textRef={textRef}
      />
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex min-h-58 items-center pt-6 pb-8 md:min-h-52 md:pt-14 md:pb-10`}
      >
        <div
          ref={textRef}
          className="flex min-w-0 flex-col items-start gap-6 md:max-w-240"
        >
          <QuizLandingBandTitle name={survey.name} logo={getQuizLogo(slug)} />
          <QuizLandingBandFacts facts={facts} />
          {start && <QuizStartLink start={start} appearance="light" />}
        </div>
      </div>
      {orientations.length > 0 && (
        <div className="mx-auto w-full max-w-300 mask-x-from-90%">
          <QuizOrientationRow
            orientations={orientations}
            shift={shift}
            base={base}
            size="hero"
          />
        </div>
      )}
    </section>
  );
};
