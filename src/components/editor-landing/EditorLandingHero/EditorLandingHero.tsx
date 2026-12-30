import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizOrientationRow } from "@/components/shared/QuizOrientationRow/QuizOrientationRow";
import { StartButton } from "@/components/shared/StartButton/StartButton";
import { HOME_HERO_COLORS } from "@/constants/home";
import { PATHS } from "@/constants/paths";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizBackgroundBase } from "@/utils/quiz-background/useQuizBackgroundBase";

import type { EditorLandingHeroProps } from "./EditorLandingHero.types";

// The first section of an editor landing page, built like the band of /edu:
// the pattern of the myPolitics blues, the page's title, one paragraph with
// its first sentence bold and the white start of a new quiz. The
// orientations of the page's example quizzes peek from the bottom edge and
// move along like the cards' rows.
export const EditorLandingHero = ({
  title,
  lead,
  text,
  quizzes,
  slug,
  onStart,
}: EditorLandingHeroProps) => {
  const textRef = useRef<HTMLDivElement>(null);
  const base = useQuizBackgroundBase(HOME_HERO_COLORS);
  const orientations = quizzes.flatMap((quiz) => quiz.orientations);
  const motion = useOrientationRowMotion<HTMLElement>(orientations.length);
  const shift = useOrientationShift(motion.step);

  return (
    <section
      ref={motion.ref}
      className="group relative isolate flex w-full flex-col overflow-hidden rounded-4xl bg-mp-dark-teal text-white"
      {...motion.handlers}
    >
      <QuizBackground
        slug={slug}
        colors={HOME_HERO_COLORS}
        mode="dark"
        textRef={textRef}
      />
      <div className="relative flex flex-col gap-6 px-5 pt-6 pb-6 md:px-12 md:pt-12 md:pb-10">
        <div
          ref={textRef}
          className="flex min-w-0 flex-col items-start gap-6 lg:max-w-160"
        >
          <div className="flex flex-col gap-4">
            <h1 className="font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold md:text-[56px] md:leading-16">
              {title}
            </h1>
            <p className="text-base leading-5.5 md:text-lg md:leading-6.5">
              <strong>{lead}</strong> {text}
            </p>
          </div>
          <StartButton
            shape="pill"
            tone="white"
            label={<Trans>Stwórz quiz</Trans>}
            to={PATHS.editorNew}
            onClick={onStart}
            isCreate
            className="h-14 px-6 text-lg"
          />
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
