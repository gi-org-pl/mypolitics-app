import { Trans } from "@lingui/react/macro";

import { SkeletonChips } from "@/components/shared/SkeletonChips/SkeletonChips";
import { SkeletonOrientationRow } from "@/components/shared/SkeletonOrientationRow/SkeletonOrientationRow";
import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import {
  QUIZ_BAND_CLASS_NAME,
  QUIZ_BAND_FACTS_CLASS_NAME,
  QUIZ_BAND_NAME_CLASS_NAME,
  QUIZ_BAND_ROW_CLASS_NAME,
  QUIZ_BAND_SPACE_CLASS_NAME,
  QUIZ_BAND_TEXT_CLASS_NAME,
  QUIZ_BAND_TITLE_CLASS_NAME,
} from "@/constants/quiz-landing-layout";
import { getQuizBackgroundBase } from "@/utils/quiz-background/getQuizBackgroundBase";

import { FACT_WIDTHS, TITLE_LINES } from "./QuizLandingLoading.constants";
import type { QuizLandingLoadingProps } from "./QuizLandingLoading.types";

// The quiz is on its way: the band of the quiz (`QuizLandingBand`) with the
// shapes of its name, its facts, its start and its orientations. Nothing to
// press; assistive technology is told what is going on. A quiz a list has
// already shown keeps its name, in the place of the bars, and its colour.
export const QuizLandingLoading = ({
  name,
  colors = [],
}: QuizLandingLoadingProps) => (
  <div role="status" className="w-full">
    <span className="sr-only">
      <Trans>Wczytywanie quizu</Trans>
    </span>
    <div
      aria-hidden="true"
      className={QUIZ_BAND_CLASS_NAME}
      style={
        colors.length > 0
          ? { backgroundColor: getQuizBackgroundBase(colors, "dark") }
          : undefined
      }
    >
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} ${QUIZ_BAND_SPACE_CLASS_NAME}`}
      >
        <div className={`w-full ${QUIZ_BAND_TEXT_CLASS_NAME}`}>
          <div className={`w-full ${QUIZ_BAND_TITLE_CLASS_NAME}`}>
            {name ? (
              <p className={QUIZ_BAND_NAME_CLASS_NAME}>{name}</p>
            ) : (
              <SkeletonText tone="dark" lines={TITLE_LINES} />
            )}
          </div>
          <SkeletonChips
            tone="dark"
            widths={FACT_WIDTHS}
            className={QUIZ_BAND_FACTS_CLASS_NAME}
          />
          <SkeletonShape tone="dark" className="h-14 w-45 rounded-full" />
        </div>
      </div>
      <div className={QUIZ_BAND_ROW_CLASS_NAME}>
        <SkeletonOrientationRow size="hero" />
      </div>
      <SkeletonSweep tone="dark" />
    </div>
  </div>
);
