import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizOrientationRow } from "@/components/shared/QuizOrientationRow/QuizOrientationRow";
import { HERO_CLASS_NAME } from "@/constants/hero";
import { HOME_HERO_COLORS } from "@/constants/home";
import { HOW_IT_WORKS_SLUG } from "@/constants/how-it-works";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizBackgroundBase } from "@/utils/quiz-background/useQuizBackgroundBase";

import type { HowItWorksHeroProps } from "./HowItWorksHero.types";

// The first section of the page, built like the hero of /edu: the band on
// the pattern of the myPolitics blues with the title and one sentence, and
// the sides and characters of the example quiz peeking from its bottom edge.
export const HowItWorksHero = ({ orientations }: HowItWorksHeroProps) => {
  const textRef = useRef<HTMLDivElement>(null);
  const base = useQuizBackgroundBase(HOME_HERO_COLORS);
  const motion = useOrientationRowMotion<HTMLElement>(orientations.length);
  const shift = useOrientationShift(motion.step);

  return (
    <section ref={motion.ref} className={HERO_CLASS_NAME} {...motion.handlers}>
      <QuizBackground
        slug={HOW_IT_WORKS_SLUG}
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
            <Trans>Jak działa algorytm myPolitics</Trans>
          </h1>
          <p className="text-base leading-5.5 md:text-lg md:leading-6.5">
            <Trans>
              Odpowiedz na pięć pytań o wakacjach i zobacz, co z nich wyjdzie.
            </Trans>
          </p>
        </div>
      </div>
      <QuizOrientationRow
        orientations={orientations.map(({ name = "", color, avatar }) => ({
          name,
          color,
          avatar,
        }))}
        shift={shift}
        base={base}
        size="band"
      />
    </section>
  );
};
