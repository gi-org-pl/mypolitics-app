import { QuizFactChipSkeleton } from "@/components/shared/QuizFactChip/QuizFactChipSkeleton/QuizFactChipSkeleton";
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
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";

import type { QuizCardSkeletonLayoutProps } from "../QuizCardSkeleton.types";
import {
  DESCRIPTION_LINES,
  NAME_LINES,
  PICTURE_CIRCLES_CLASS_NAME,
  QUIZZES,
} from "./QuizCardFeaturedSkeleton.constants";

// The place of a featured card (`QuizCardFeatured`): the picture with its big
// orientations, beside the text or above it, the name with the play mark, the
// description and the facts, all sized by the texts of the quiz that comes to
// this place.
export const QuizCardFeaturedSkeleton = ({
  index,
}: Pick<QuizCardSkeletonLayoutProps, "index">) => {
  const { name, description, facts } = QUIZZES[index % QUIZZES.length];
  const chips = useQuizCatalogueFacts(facts);

  return (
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
              lines={name === undefined ? NAME_LINES.slice(0, 1) : NAME_LINES}
              text={name}
            />
          </div>
          <SkeletonShape
            tone="light"
            className={`rounded-full ${START_BUTTON_ROUND_SIZE_CLASS_NAMES.md}`}
          />
        </div>
        <div className={QUIZ_FEATURED_DETAILS_CLASS_NAME}>
          <div className={QUIZ_FEATURED_DESCRIPTION_CLASS_NAME}>
            <SkeletonText
              tone="light"
              lines={DESCRIPTION_LINES}
              text={description}
            />
          </div>
          <span className={QUIZ_CARD_FACTS_CLASS_NAMES.featured}>
            {chips.map(({ key, label }) => (
              <QuizFactChipSkeleton key={key} tone="light" label={label} />
            ))}
          </span>
        </div>
        <SkeletonSweep tone="light" index={index + 1} />
      </div>
    </div>
  );
};
