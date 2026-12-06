import { useLingui } from "@lingui/react";
import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizOrientationRow } from "@/components/shared/QuizOrientationRow/QuizOrientationRow";
import { HOME_HERO_COLORS } from "@/constants/home";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizBackgroundBase } from "@/utils/quiz-background/useQuizBackgroundBase";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";

import { SAMPLE_CONFIDENCE, SAMPLE_IDENTITY_NAME } from "./HomeHero.constants";
import type { HomeHeroProps } from "./HomeHero.types";
import { HomeHeroIntro } from "./HomeHeroIntro/HomeHeroIntro";
import { HomeHeroSample } from "./HomeHeroSample/HomeHeroSample";
import { findSampleOrientation } from "./utils/findSampleOrientation";

// The first section of the home page: the identity quiz on its own pattern in
// the myPolitics blues, its logo as the page's heading, the copy, the facts,
// the start and an example result; its identities peek from the bottom edge,
// dimmed, and move one place along at a random interval, like the rows of the
// quiz cards. The band is as wide as the page and as tall as its content.
export const HomeHero = ({ quiz }: HomeHeroProps) => {
  const { i18n } = useLingui();
  const textRef = useRef<HTMLDivElement>(null);
  const facts = useQuizCatalogueFacts(quiz);
  const base = useQuizBackgroundBase(HOME_HERO_COLORS);
  const motion = useOrientationRowMotion<HTMLElement>(quiz.orientations.length);
  const shift = useOrientationShift(motion.step);
  const sample = findSampleOrientation(quiz.orientations, SAMPLE_IDENTITY_NAME);

  return (
    <section
      ref={motion.ref}
      className="group relative isolate flex w-full flex-col overflow-hidden rounded-4xl bg-mp-dark-teal text-white"
      {...motion.handlers}
    >
      <QuizBackground
        slug={quiz.slug}
        colors={HOME_HERO_COLORS}
        mode="dark"
        textRef={textRef}
      />
      <div className="relative flex flex-col gap-6 px-5 pt-6 pb-4 md:px-12 md:pt-12 md:pb-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <HomeHeroIntro
          ref={textRef}
          name={i18n._(quiz.name)}
          slug={quiz.slug}
          facts={facts}
        />
        {sample && (
          <HomeHeroSample orientation={sample} confidence={SAMPLE_CONFIDENCE} />
        )}
      </div>
      {quiz.orientations.length > 0 && (
        <QuizOrientationRow
          orientations={quiz.orientations}
          shift={shift}
          base={base}
          size="band"
        />
      )}
    </section>
  );
};
