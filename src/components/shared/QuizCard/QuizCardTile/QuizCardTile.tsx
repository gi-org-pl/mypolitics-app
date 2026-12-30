import { useLingui } from "@lingui/react";
import { useId } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizOrientationRow } from "@/components/shared/QuizOrientationRow/QuizOrientationRow";
import { PATHS } from "@/constants/paths";
import {
  QUIZ_CARD_HEAD_CLASS_NAME,
  QUIZ_TILE_BODY_CLASS_NAME,
  QUIZ_TILE_CLASS_NAME,
  QUIZ_TILE_PEEK_SPACE_CLASS_NAME,
} from "@/constants/quiz-card";
import { START_BUTTON_GROUP_CLASS_NAME } from "@/constants/start-button";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizTransitionStyle } from "@/utils/page-transition/useQuizTransitionStyle";
import { useQuizBackgroundBase } from "@/utils/quiz-background/useQuizBackgroundBase";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";
import { CARD_FOCUS_CLASS_NAME } from "../QuizCard.constants";
import { QuizCardFacts } from "../QuizCardFacts/QuizCardFacts";
import { QuizCardPlay } from "../QuizCardPlay/QuizCardPlay";
import { QuizCardTitle } from "../QuizCardTitle/QuizCardTitle";
import type { QuizCardTileProps } from "./QuizCardTile.types";

// The tile of a grid (the "c+b" card the owner chose): the quiz on its own
// generated picture, its title the one link to the quiz's page, the name or the logo with the
// play mark, the facts pinned to the bottom of the text, and the row of
// orientations peeking from the bottom edge. It fills its grid cell, so the
// tiles of a row are as tall as the tallest. On the way to the quiz's landing
// page the whole tile - it is all picture - grows into the band of that page.
export const QuizCardTile = ({ quiz, headingLevel }: QuizCardTileProps) => {
  const { i18n } = useLingui();
  const factsId = useId();
  const facts = useQuizCatalogueFacts(quiz);
  const base = useQuizBackgroundBase(quiz.colors);
  const motion = useOrientationRowMotion<HTMLDivElement>(
    quiz.orientations.length,
  );
  const shift = useOrientationShift(motion.step);
  const transitionStyle = useQuizTransitionStyle(quiz.slug, "card");

  return (
    <div
      ref={motion.ref}
      className={`group ${START_BUTTON_GROUP_CLASS_NAME} ${QUIZ_TILE_CLASS_NAME} bg-mp-dark-teal text-white transition-shadow duration-200 hover:shadow-[0_12px_24px_-8px_rgb(0_30_36/0.5)] ${CARD_FOCUS_CLASS_NAME}`}
      style={transitionStyle}
      {...motion.handlers}
    >
      <QuizBackground slug={quiz.slug} colors={quiz.colors} mode="dark" />
      <div
        className={`${QUIZ_TILE_BODY_CLASS_NAME} ${
          quiz.orientations.length > 0
            ? QUIZ_TILE_PEEK_SPACE_CLASS_NAME
            : "pb-5 md:pb-6"
        }`}
      >
        <div className={QUIZ_CARD_HEAD_CLASS_NAME}>
          <QuizCardTitle
            name={readQuizText(quiz.name, i18n)}
            logoUrl={quiz.logoUrl}
            layout="tile"
            to={quiz.isExample ? undefined : PATHS.quiz(quiz.slug)}
            describedBy={facts.length > 0 ? factsId : undefined}
            level={headingLevel}
          />
          {!quiz.isExample && (
            <QuizCardPlay
              layout="tile"
              slug={quiz.slug}
              projectId={quiz.projectId}
            />
          )}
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
    </div>
  );
};
