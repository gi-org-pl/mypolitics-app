import { useLingui } from "@lingui/react";
import { useId } from "react";
import { Link } from "react-router";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizOrientationRow } from "@/components/shared/QuizOrientationRow/QuizOrientationRow";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizBackgroundBase } from "@/utils/quiz-background/useQuizBackgroundBase";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";
import { QuizCardFacts } from "../QuizCardFacts/QuizCardFacts";
import { QuizCardPlay } from "../QuizCardPlay/QuizCardPlay";
import { QuizCardTitle } from "../QuizCardTitle/QuizCardTitle";
import type { QuizCardTileProps } from "./QuizCardTile.types";

// The tile of a grid (the "c+b" card the owner chose): one link to the
// quiz's page on its own generated picture, the name or the logo with the
// play mark, the facts pinned to the bottom of the text, and the row of
// orientations peeking from the bottom edge. It fills its grid cell, so the
// tiles of a row are as tall as the tallest.
export const QuizCardTile = ({ quiz }: QuizCardTileProps) => {
  const { i18n } = useLingui();
  const titleId = useId();
  const factsId = useId();
  const facts = useQuizCatalogueFacts(quiz);
  const base = useQuizBackgroundBase(quiz.colors);
  const motion = useOrientationRowMotion<HTMLAnchorElement>(
    quiz.orientations.length,
  );
  const shift = useOrientationShift(motion.step);

  return (
    <Link
      ref={motion.ref}
      to={PATHS.quiz(quiz.slug)}
      aria-labelledby={titleId}
      aria-describedby={facts.length > 0 ? factsId : undefined}
      className={`group relative isolate flex size-full flex-col overflow-hidden rounded-3xl bg-mp-dark-teal text-white transition-shadow duration-200 hover:shadow-[0_12px_24px_-8px_rgb(0_30_36/0.5)] ${FOCUS_CLASS_NAME}`}
      {...motion.handlers}
    >
      <QuizBackground slug={quiz.slug} colors={quiz.colors} mode="dark" />
      <div
        className={`relative flex flex-1 flex-col gap-3.5 px-5 pt-5 md:gap-4 md:px-6 md:pt-6 ${
          quiz.orientations.length > 0 ? "pb-2.5 md:pb-3" : "pb-5 md:pb-6"
        }`}
      >
        <div className="flex min-h-12 items-center justify-between gap-3">
          <QuizCardTitle
            id={titleId}
            name={i18n._(quiz.name)}
            logoUrl={quiz.logoUrl}
            layout="tile"
          />
          <QuizCardPlay layout="tile" />
        </div>
        <QuizCardFacts id={factsId} facts={facts} layout="tile" />
      </div>
      {quiz.orientations.length > 0 && (
        <QuizOrientationRow
          orientations={quiz.orientations}
          shift={shift}
          base={base}
        />
      )}
    </Link>
  );
};
