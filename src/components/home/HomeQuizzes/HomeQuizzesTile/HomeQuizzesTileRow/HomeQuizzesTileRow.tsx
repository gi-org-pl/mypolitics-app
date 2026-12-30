import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  QUIZ_CARD_TITLE_CLASS_NAMES,
  QUIZ_ROW_CLASS_NAME,
  QUIZ_ROW_TEXT_CLASS_NAME,
} from "@/constants/quiz-card";
import { STACK_LENGTH } from "../HomeQuizzesTile.constants";
import { HomeQuizzesTileArrow } from "../HomeQuizzesTileArrow/HomeQuizzesTileArrow";
import type { HomeQuizzesTileRowProps } from "./HomeQuizzesTileRow.types";
import { HomeQuizzesTileStack } from "./HomeQuizzesTileStack/HomeQuizzesTileStack";

// The tile of all quizzes as the last row of the phone list, built like a
// quiz's row: a stack of pictures of other quizzes, "Wszystkie quizy" with
// the count under it, and the round arrow.
export const HomeQuizzesTileRow = ({
  href,
  countLabel,
  pictures,
}: HomeQuizzesTileRowProps) => (
  <Link
    to={href}
    className={`${QUIZ_ROW_CLASS_NAME} transition-colors duration-200 hover:bg-gi-ash-hover ${FOCUS_CLASS_NAME}`}
  >
    {pictures.length > 0 && (
      <HomeQuizzesTileStack pictures={pictures.slice(0, STACK_LENGTH)} />
    )}
    <span className={QUIZ_ROW_TEXT_CLASS_NAME}>
      <span className={`${QUIZ_CARD_TITLE_CLASS_NAMES.row} text-gi-primary`}>
        <Trans>Wszystkie quizy</Trans>
      </span>{" "}
      <span className="text-sm leading-5 font-medium text-gi-dark-gray">
        {countLabel}
      </span>
    </span>
    <HomeQuizzesTileArrow size="row" />
  </Link>
);
