import { useLingui } from "@lingui/react";
import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizOrientationRow } from "@/components/shared/QuizOrientationRow/QuizOrientationRow";
import { SkeletonOrientationRow } from "@/components/shared/SkeletonOrientationRow/SkeletonOrientationRow";
import { SkeletonSwap } from "@/components/shared/SkeletonSwap/SkeletonSwap";
import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";
import { HERO_CLASS_NAME } from "@/constants/hero";
import { HOME_HERO_COLORS } from "@/constants/home";
import { mergeHandlers } from "@/utils/dom/mergeHandlers";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizBackgroundBase } from "@/utils/quiz-background/useQuizBackgroundBase";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";

import {
  NO_ORIENTATIONS,
  SAMPLE_CONFIDENCE,
  SAMPLE_IDENTITY_NAME,
  SAMPLE_PLACE_CLASS_NAME,
  SAMPLE_STEP_MS,
} from "./HomeHero.constants";
import type { HomeHeroProps } from "./HomeHero.types";
import { HomeHeroIntro } from "./HomeHeroIntro/HomeHeroIntro";
import { HomeHeroIntroSkeleton } from "./HomeHeroIntroSkeleton/HomeHeroIntroSkeleton";
import { HomeHeroSample } from "./HomeHeroSample/HomeHeroSample";
import { HomeHeroSampleSkeleton } from "./HomeHeroSampleSkeleton/HomeHeroSampleSkeleton";
import { findSampleOrientation } from "./utils/findSampleOrientation";
import { useFittingSampleOrientations } from "./utils/useFittingSampleOrientations";
import { useSampleCycle } from "./utils/useSampleCycle";

// The first section of the home page: the quiz tagged for it - the identity
// quiz - on its own pattern in the myPolitics blues, its logo as the page's
// heading, the copy, the facts, the start and an example result; its
// orientations peek from the bottom edge,
// dimmed, and move one place along at a random interval, like the rows of the
// quiz cards. The example result gives way to another identity of the quiz
// at a steady beat - one whose name fits the card's height at its width
// now, so the card never grows. Both stop while the pointer or the focus is
// on the hero, while it is off screen or the tab is hidden, and never start
// under reduced motion or after the stop-motion button. The band is as wide
// as the page and as tall as its content. Only the API says which quiz it is,
// so until it answers the whole hero is a skeleton on the plain band.
export const HomeHero = ({ quiz }: HomeHeroProps) => {
  const { i18n } = useLingui();
  const textRef = useRef<HTMLDivElement>(null);
  const isLoading = !quiz;
  const orientations = quiz?.orientations ?? NO_ORIENTATIONS;
  const facts = useQuizCatalogueFacts(quiz);
  const base = useQuizBackgroundBase(HOME_HERO_COLORS);
  const motion = useOrientationRowMotion<HTMLElement>(orientations.length);
  const shift = useOrientationShift(motion.step);
  const sample = findSampleOrientation(orientations, SAMPLE_IDENTITY_NAME);
  const sampleMotion = useOrientationRowMotion<HTMLElement>(
    orientations.length,
    { minMs: SAMPLE_STEP_MS, maxMs: SAMPLE_STEP_MS },
  );
  const fitting = useFittingSampleOrientations(orientations);
  const examples = useSampleCycle(
    fitting.orientations,
    sample,
    sampleMotion.step,
  );

  return (
    <section
      ref={motion.ref}
      className={HERO_CLASS_NAME}
      {...mergeHandlers(motion.handlers, sampleMotion.handlers)}
    >
      {quiz && (
        <QuizBackground
          slug={quiz.slug}
          colors={HOME_HERO_COLORS}
          mode="dark"
          textRef={textRef}
        />
      )}
      <SkeletonSwap
        isLoading={isLoading}
        skeleton={<SkeletonSweep tone="dark" />}
        className="pointer-events-none absolute inset-0"
      />
      <div className="relative flex flex-col gap-6 px-5 pt-6 pb-4 md:px-12 md:pt-12 md:pb-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <SkeletonSwap
          isLoading={isLoading}
          skeleton={<HomeHeroIntroSkeleton />}
          className="relative w-full min-w-0 lg:max-w-140"
        >
          {quiz && (
            <HomeHeroIntro
              ref={textRef}
              name={readQuizText(quiz.name, i18n)}
              description={
                quiz.description && readQuizText(quiz.description, i18n)
              }
              logoUrl={quiz.logoUrl}
              slug={quiz.slug}
              projectId={quiz.projectId}
              facts={facts}
            />
          )}
        </SkeletonSwap>
        {(isLoading || sample) && (
          <SkeletonSwap
            isLoading={isLoading}
            skeleton={<HomeHeroSampleSkeleton />}
            className={SAMPLE_PLACE_CLASS_NAME}
          >
            {sample && (
              <HomeHeroSample
                ref={sampleMotion.ref}
                orientation={sample}
                confidence={SAMPLE_CONFIDENCE}
                examples={examples}
                names={fitting.names}
                sizerRef={fitting.ref}
              />
            )}
          </SkeletonSwap>
        )}
      </div>
      {(isLoading || orientations.length > 0) && (
        <SkeletonSwap
          isLoading={isLoading}
          skeleton={<SkeletonOrientationRow size="band" />}
        >
          <QuizOrientationRow
            orientations={orientations}
            shift={shift}
            base={base}
            size="band"
          />
        </SkeletonSwap>
      )}
    </section>
  );
};
