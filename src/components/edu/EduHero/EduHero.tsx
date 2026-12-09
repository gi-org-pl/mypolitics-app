import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";
import { QuizOrientationRow } from "@/components/shared/QuizOrientationRow/QuizOrientationRow";
import { HOME_HERO_COLORS } from "@/constants/home";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizBackgroundBase } from "@/utils/quiz-background/useQuizBackgroundBase";

import { EDU_HERO_SLUG } from "./EduHero.constants";
import type { EduHeroProps } from "./EduHero.types";
import { useEduHeroFacts } from "./utils/useEduHeroFacts";

// The first section of /edu, built like the home page's hero: the band on
// the pattern of the myPolitics blues, the page's title, one paragraph with
// its first sentence bold and the facts. The orientations of the educational
// quizzes peek from the bottom edge and move along like the cards' rows.
// No start here - the quizzes follow right below.
export const EduHero = ({ quizzes, scenarioCount }: EduHeroProps) => {
  const textRef = useRef<HTMLDivElement>(null);
  const base = useQuizBackgroundBase(HOME_HERO_COLORS);
  const orientations = quizzes.flatMap((quiz) => quiz.orientations);
  const motion = useOrientationRowMotion<HTMLElement>(orientations.length);
  const shift = useOrientationShift(motion.step);
  const facts = useEduHeroFacts(quizzes.length, scenarioCount);

  return (
    <section
      ref={motion.ref}
      className="group relative isolate flex w-full flex-col overflow-hidden rounded-4xl bg-mp-dark-teal text-white"
      {...motion.handlers}
    >
      <QuizBackground
        slug={EDU_HERO_SLUG}
        colors={HOME_HERO_COLORS}
        mode="dark"
        textRef={textRef}
      />
      <div className="relative flex flex-col gap-6 px-5 pt-6 pb-6 md:px-12 md:pt-12 md:pb-10">
        <div
          ref={textRef}
          className="flex min-w-0 flex-col items-start gap-4 lg:max-w-160"
        >
          <h1 className="font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold md:text-[56px] md:leading-16">
            <Trans>Quizy Edukacyjne</Trans>
          </h1>
          <p className="text-base leading-5.5 md:text-lg md:leading-6.5">
            <Trans>
              <strong>Quizy obywatelskie, które uczą przez zabawę.</strong> Na
              lekcję, do samorządu i dla siebie.
            </Trans>
          </p>
          <ul className="flex flex-wrap gap-1.5 md:gap-2">
            {facts.map((fact) => (
              <QuizFactChip
                key={fact.key}
                icon={fact.icon}
                label={fact.label}
              />
            ))}
          </ul>
        </div>
      </div>
      {orientations.length > 0 && (
        <QuizOrientationRow
          orientations={orientations}
          shift={shift}
          base={base}
          size="band"
        />
      )}
    </section>
  );
};
