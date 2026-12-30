import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import gridIcon from "@/assets/icons/grid.svg";
import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  QUIZ_CARD_FACTS_CLASS_NAMES,
  QUIZ_CARD_HEAD_CLASS_NAME,
  QUIZ_CARD_TITLE_CLASS_NAMES,
  QUIZ_TILE_BODY_CLASS_NAME,
  QUIZ_TILE_CLASS_NAME,
  QUIZ_TILE_PEEK_SPACE_CLASS_NAME,
} from "@/constants/quiz-card";

import { HomeQuizzesTileArrow } from "../HomeQuizzesTileArrow/HomeQuizzesTileArrow";
import type { HomeQuizzesTileCardProps } from "./HomeQuizzesTileCard.types";
import { HomeQuizzesTilePeek } from "./HomeQuizzesTilePeek/HomeQuizzesTilePeek";

// The tile of all quizzes in the grid, built like a quiz's tile so that it
// lines up with its neighbours: the same body (24 px of padding, 12 below,
// a 48 px head, 16 px gap), the count chip pinned to the bottom of the text
// on the chip line of the row, and the pictures of the other quizzes
// peeking from the bottom edge where a tile has its orientations - on a
// light surface instead of a picture.
export const HomeQuizzesTileCard = ({
  href,
  countLabel,
  pictures,
}: HomeQuizzesTileCardProps) => (
  <Link
    to={href}
    className={`group ${QUIZ_TILE_CLASS_NAME} border border-gi-light-gray-dark bg-gi-ash text-gi-primary transition-shadow duration-200 hover:shadow-[0_12px_24px_-8px_rgb(0_30_36/0.25)] ${FOCUS_CLASS_NAME}`}
  >
    <span
      className={`${QUIZ_TILE_BODY_CLASS_NAME} ${
        pictures.length > 0 ? QUIZ_TILE_PEEK_SPACE_CLASS_NAME : "pb-5 md:pb-6"
      }`}
    >
      <span className={QUIZ_CARD_HEAD_CLASS_NAME}>
        <span className={QUIZ_CARD_TITLE_CLASS_NAMES.tile}>
          <Trans>Wszystkie quizy</Trans>
        </span>
        <HomeQuizzesTileArrow size="card" />
      </span>
      <ul className={QUIZ_CARD_FACTS_CLASS_NAMES.tile}>
        <QuizFactChip icon={gridIcon} label={countLabel} tone="light" />
      </ul>
    </span>
    {pictures.length > 0 && <HomeQuizzesTilePeek pictures={pictures} />}
  </Link>
);
