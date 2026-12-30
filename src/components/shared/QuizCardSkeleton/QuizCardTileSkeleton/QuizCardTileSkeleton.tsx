import { SkeletonChips } from "@/components/shared/SkeletonChips/SkeletonChips";
import { SkeletonOrientationRow } from "@/components/shared/SkeletonOrientationRow/SkeletonOrientationRow";
import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import {
  QUIZ_CARD_FACTS_CLASS_NAMES,
  QUIZ_CARD_HEAD_CLASS_NAME,
  QUIZ_CARD_TITLE_CLASS_NAMES,
  QUIZ_TILE_BODY_CLASS_NAME,
  QUIZ_TILE_CLASS_NAME,
  QUIZ_TILE_PEEK_SPACE_CLASS_NAME,
} from "@/constants/quiz-card";
import { START_BUTTON_ROUND_SIZE_CLASS_NAMES } from "@/constants/start-button";

import { CHIP_WIDTHS } from "../QuizCardSkeleton.constants";
import type { QuizCardSkeletonLayoutProps } from "../QuizCardSkeleton.types";
import { getTitleLines } from "../utils/getTitleLines";

// The place of a tile (`QuizCardTile`): the name with the play mark, the
// facts at the bottom of the text and the row of orientations at the edge,
// in light tints on the dark teal a tile has under its picture.
export const QuizCardTileSkeleton = ({
  index,
  titleLines,
  chipCount,
}: QuizCardSkeletonLayoutProps) => (
  <div
    aria-hidden="true"
    data-testid="quiz-card-skeleton"
    className={`${QUIZ_TILE_CLASS_NAME} bg-mp-dark-teal`}
  >
    <div
      className={`${QUIZ_TILE_BODY_CLASS_NAME} ${QUIZ_TILE_PEEK_SPACE_CLASS_NAME}`}
    >
      <div className={QUIZ_CARD_HEAD_CLASS_NAME}>
        <div className={`${QUIZ_CARD_TITLE_CLASS_NAMES.tile} flex-1`}>
          <SkeletonText tone="dark" lines={getTitleLines(index, titleLines)} />
        </div>
        <SkeletonShape
          tone="dark"
          className={`rounded-full ${START_BUTTON_ROUND_SIZE_CLASS_NAMES.md}`}
        />
      </div>
      <SkeletonChips
        tone="dark"
        widths={CHIP_WIDTHS.slice(0, chipCount)}
        className={QUIZ_CARD_FACTS_CLASS_NAMES.tile}
      />
    </div>
    <SkeletonOrientationRow size="card" />
    <SkeletonSweep tone="dark" index={index} />
  </div>
);
