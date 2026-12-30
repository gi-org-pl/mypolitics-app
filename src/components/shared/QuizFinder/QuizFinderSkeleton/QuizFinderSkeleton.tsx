import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import { SURVEY_STATEMENT_CLASS_NAME } from "@/constants/survey-question";

import {
  ANSWERS_CLASS_NAME,
  PROMPT_CLASS_NAME,
  PROMPT_ICON_CLASS_NAME,
  PROMPT_PLACE_CLASS_NAME,
  STEP_CLASS_NAME,
} from "../QuizFinder.constants";
import { ANSWER_WIDTHS, ICON_COUNT } from "./QuizFinderSkeleton.constants";

// The place of the finder's first question while the quizzes it chooses
// from are read, as `QuizFinderStep` lays it out: the way back, the place of
// the question and its pictures over its bubble, beside the answers.
export const QuizFinderSkeleton = () => (
  <div aria-hidden="true" className={STEP_CLASS_NAME}>
    <div className={PROMPT_CLASS_NAME}>
      <div className="flex items-center gap-3">
        <span className="size-12 shrink-0 rounded-full border border-gi-dark-ash bg-background" />
        <div className={PROMPT_PLACE_CLASS_NAME}>
          <SkeletonText tone="light" lines={["w-20"]} />
        </div>
        <span className="flex min-w-0 items-center">
          {Array.from({ length: ICON_COUNT }, (_, index) => (
            <span key={index} className={PROMPT_ICON_CLASS_NAME}>
              <span className="flex size-9 rounded-full bg-background p-0.5 md:size-12">
                <SkeletonShape
                  tone="light"
                  className="size-full rounded-full"
                />
              </span>
            </span>
          ))}
        </span>
      </div>
      <div
        className={`relative overflow-hidden ${SURVEY_STATEMENT_CLASS_NAME}`}
      >
        <SkeletonText tone="dark" lines={["w-1/2"]} />
        <SkeletonSweep tone="dark" />
      </div>
    </div>
    <div className={ANSWERS_CLASS_NAME}>
      {ANSWER_WIDTHS.map((width, index) => (
        <div
          key={index}
          data-testid="quiz-finder-skeleton-answer"
          className={`relative flex min-h-14 items-center gap-3 overflow-hidden rounded-3xl border border-gi-dark-ash bg-background p-[15px] text-base leading-[19px]`}
        >
          <SkeletonShape tone="light" className="-my-1 size-8 rounded-full" />
          <SkeletonText tone="light" lines={[width]} />
          <SkeletonSweep tone="light" index={index} />
        </div>
      ))}
    </div>
  </div>
);
