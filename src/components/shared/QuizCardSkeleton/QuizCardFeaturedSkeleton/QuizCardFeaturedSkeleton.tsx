import { SkeletonChips } from "@/components/shared/SkeletonChips/SkeletonChips";
import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import {
  QUIZ_CARD_FACTS_CLASS_NAMES,
  QUIZ_CARD_HEAD_CLASS_NAME,
  QUIZ_CARD_TITLE_CLASS_NAMES,
  QUIZ_FEATURED_CLASS_NAME,
  QUIZ_FEATURED_DESCRIPTION_CLASS_NAME,
  QUIZ_FEATURED_DETAILS_CLASS_NAME,
  QUIZ_FEATURED_PICTURE_CLASS_NAME,
  QUIZ_FEATURED_PITCH_CLASS_NAME,
  QUIZ_FEATURED_TEXT_CLASS_NAME,
} from "@/constants/quiz-card";
import { START_BUTTON_ROUND_SIZE_CLASS_NAMES } from "@/constants/start-button";

import { CHIP_WIDTHS } from "../QuizCardSkeleton.constants";
import type { QuizCardSkeletonLayoutProps } from "../QuizCardSkeleton.types";
import { getTitleLines } from "../utils/getTitleLines";
import {
  DESCRIPTION_LINES,
  PICTURE_CIRCLES_CLASS_NAME,
} from "./QuizCardFeaturedSkeleton.constants";

// The place of a featured card (`QuizCardFeatured`): the picture with its big
// orientations, beside the text or above it, the name with the play mark, the
// description and the facts.
export const QuizCardFeaturedSkeleton = ({
  index,
  titleLines,
  chipCount,
}: QuizCardSkeletonLayoutProps) => (
  <div
    aria-hidden="true"
    data-testid="quiz-card-skeleton"
    className={QUIZ_FEATURED_CLASS_NAME}
  >
    <span className={QUIZ_FEATURED_PICTURE_CLASS_NAME}>
      <span
        className={`${PICTURE_CIRCLES_CLASS_NAME} ${QUIZ_FEATURED_PITCH_CLASS_NAME}`}
      />
      <SkeletonSweep tone="dark" index={index} />
    </span>
    <div
      className={`relative overflow-hidden ${QUIZ_FEATURED_TEXT_CLASS_NAME}`}
    >
      <div className={QUIZ_CARD_HEAD_CLASS_NAME}>
        <div className={`${QUIZ_CARD_TITLE_CLASS_NAMES.featured} flex-1`}>
          <SkeletonText
            tone="light"
            lines={getTitleLines(index + 1, titleLines)}
          />
        </div>
        <SkeletonShape
          tone="light"
          className={`rounded-full ${START_BUTTON_ROUND_SIZE_CLASS_NAMES.md}`}
        />
      </div>
      <div className={QUIZ_FEATURED_DETAILS_CLASS_NAME}>
        <div className={QUIZ_FEATURED_DESCRIPTION_CLASS_NAME}>
          <SkeletonText tone="light" lines={DESCRIPTION_LINES} />
        </div>
        <SkeletonChips
          tone="light"
          widths={CHIP_WIDTHS.slice(0, chipCount)}
          className={QUIZ_CARD_FACTS_CLASS_NAMES.featured}
        />
      </div>
      <SkeletonSweep tone="light" index={index + 1} />
    </div>
  </div>
);
