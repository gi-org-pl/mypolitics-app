import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import {
  QUIZ_CARD_FACTS_CLASS_NAMES,
  QUIZ_CARD_TITLE_CLASS_NAMES,
  QUIZ_ROW_CLASS_NAME,
  QUIZ_ROW_TEXT_CLASS_NAME,
} from "@/constants/quiz-card";
import { START_BUTTON_ROUND_SIZE_CLASS_NAMES } from "@/constants/start-button";

import type { QuizCardSkeletonLayoutProps } from "../QuizCardSkeleton.types";
import { getTitleLines } from "../utils/getTitleLines";

// The place of a phone row (`QuizCardRow`): the thumbnail with its one
// orientation, the name, the two facts and the play mark.
export const QuizCardRowSkeleton = ({
  index,
  titleLines,
}: QuizCardSkeletonLayoutProps) => (
  <div
    aria-hidden="true"
    data-testid="quiz-card-skeleton"
    className={`${QUIZ_ROW_CLASS_NAME} overflow-hidden`}
  >
    <span className="flex size-16 shrink-0 items-center justify-center rounded-[14px] bg-mp-dark-teal">
      <SkeletonShape tone="dark" className="size-11 rounded-full" />
    </span>
    <div className={QUIZ_ROW_TEXT_CLASS_NAME}>
      <div className={QUIZ_CARD_TITLE_CLASS_NAMES.row}>
        <SkeletonText tone="light" lines={getTitleLines(index, titleLines)} />
      </div>
      <div className={`text-sm leading-4.5 ${QUIZ_CARD_FACTS_CLASS_NAMES.row}`}>
        <SkeletonText tone="light" lines={["w-2/5"]} />
      </div>
    </div>
    <SkeletonShape
      tone="light"
      className={`rounded-full ${START_BUTTON_ROUND_SIZE_CLASS_NAMES.sm}`}
    />
    <SkeletonSweep tone="light" index={index} />
  </div>
);
