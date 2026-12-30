import { useLingui } from "@lingui/react";
import { useId } from "react";

import { QuizThumbnail } from "@/components/shared/QuizThumbnail/QuizThumbnail";
import { PATHS } from "@/constants/paths";
import {
  QUIZ_ROW_CLASS_NAME,
  QUIZ_ROW_TEXT_CLASS_NAME,
} from "@/constants/quiz-card";
import { START_BUTTON_GROUP_CLASS_NAME } from "@/constants/start-button";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";
import { useQuizTransitionStyle } from "@/utils/page-transition/useQuizTransitionStyle";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";
import { CARD_FOCUS_CLASS_NAME } from "../QuizCard.constants";
import { QuizCardFacts } from "../QuizCardFacts/QuizCardFacts";
import { QuizCardPlay } from "../QuizCardPlay/QuizCardPlay";
import { QuizCardTitle } from "../QuizCardTitle/QuizCardTitle";
import { toRowFacts } from "../utils/toRowFacts";
import type { QuizCardRowProps } from "./QuizCardRow.types";

// The row of a list on a phone, its title the one link to the quiz's
// page: the thumbnail, the name (wrapping, never cut) or the logo, the questions and
// the time, and the play mark. On the way to the quiz's landing page the
// thumbnail grows into the band of that page.
export const QuizCardRow = ({ quiz, headingLevel }: QuizCardRowProps) => {
  const { i18n } = useLingui();
  const factsId = useId();
  const facts = toRowFacts(useQuizCatalogueFacts(quiz));
  const name = readQuizText(quiz.name, i18n);
  const motion = useOrientationRowMotion<HTMLDivElement>(
    quiz.orientations.length,
  );
  const shift = useOrientationShift(motion.step);
  const transitionStyle = useQuizTransitionStyle(quiz.slug, "card");

  return (
    <div
      ref={motion.ref}
      className={`group ${START_BUTTON_GROUP_CLASS_NAME} ${QUIZ_ROW_CLASS_NAME} transition-colors duration-200 hover:bg-gi-ash-hover ${CARD_FOCUS_CLASS_NAME}`}
      {...motion.handlers}
    >
      <QuizThumbnail
        slug={quiz.slug}
        name={name}
        colors={quiz.colors}
        orientations={quiz.orientations}
        shift={shift}
        style={transitionStyle}
      />
      <div className={QUIZ_ROW_TEXT_CLASS_NAME}>
        <QuizCardTitle
          name={name}
          logoUrl={quiz.logoUrl}
          layout="row"
          to={quiz.isExample ? undefined : PATHS.quiz(quiz.slug)}
          describedBy={facts.length > 0 ? factsId : undefined}
          level={headingLevel}
        />
        <QuizCardFacts id={factsId} facts={facts} layout="row" />
      </div>
      {!quiz.isExample && (
        <QuizCardPlay
          layout="row"
          slug={quiz.slug}
          projectId={quiz.projectId}
        />
      )}
    </div>
  );
};
