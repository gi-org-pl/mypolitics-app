import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import { QUIZ_BACKGROUND_LIGHT_BASE } from "@/constants/quiz-background";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import {
  QUIZ_EXAMPLES_CLASS_NAME,
  QUIZ_EXAMPLES_COLUMN_CLASS_NAME,
  QUIZ_EXAMPLES_HEADING_CLASS_NAME,
  QUIZ_EXAMPLES_PICKER_CLASS_NAME,
} from "@/constants/quiz-landing-layout";
import {
  RESULTS_PANEL_PADDING_CLASS_NAME,
  RESULTS_SHEET_CLASS_NAME,
} from "@/constants/results";

import {
  HEADING_LINES,
  MODULES,
  PICKER_WIDTHS,
} from "./QuizLandingExamplesSkeleton.constants";

// The place of `QuizExampleResults`: the heading and the picker over the
// sheet of an example, with the header of a result and the first module of each
// of its columns.
export const QuizLandingExamplesSkeleton = () => (
  <div
    className={QUIZ_EXAMPLES_CLASS_NAME}
    style={{ backgroundColor: QUIZ_BACKGROUND_LIGHT_BASE }}
  >
    <div
      className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} ${QUIZ_EXAMPLES_COLUMN_CLASS_NAME}`}
    >
      <div
        className={`flex w-full justify-center ${QUIZ_EXAMPLES_HEADING_CLASS_NAME}`}
      >
        <div className="w-full max-w-160">
          <SkeletonText tone="light" lines={HEADING_LINES} />
        </div>
      </div>
      <div className={QUIZ_EXAMPLES_PICKER_CLASS_NAME}>
        {PICKER_WIDTHS.map((width) => (
          <SkeletonShape
            key={width}
            tone="light"
            className={`size-16 rounded-full md:h-14 ${width}`}
          />
        ))}
      </div>
      <div className={`${RESULTS_SHEET_CLASS_NAME} max-w-178`}>
        <div className="flex min-h-[99px] items-center gap-4 bg-gi-ash p-4 @xl:min-h-[115px] @xl:px-6">
          <SkeletonShape tone="light" className="size-[65px] rounded-full" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <SkeletonShape tone="light" className="h-6 w-3/5 rounded-full" />
            <SkeletonShape tone="light" className="h-4 w-2/5 rounded-full" />
          </div>
        </div>
        <div className={RESULTS_PANEL_PADDING_CLASS_NAME}>
          <div className="flex w-full min-w-0 flex-col gap-4 @[44rem]:grid @[44rem]:grid-cols-2 @[44rem]:gap-6">
            {MODULES.map(({ id, className, rows }) => (
              <div
                key={id}
                className={`flex min-w-0 flex-col gap-4 rounded-2xl border border-gi-ash p-4 ${className}`}
              >
                <div className="flex h-8 items-center justify-center rounded-lg border border-gi-ash">
                  <SkeletonShape
                    tone="light"
                    className="h-3 w-1/3 rounded-full"
                  />
                </div>
                <hr className="-mx-4 border-gi-ash" />
                {rows.map((width) => (
                  <div
                    key={width}
                    className="flex flex-col gap-2 text-base leading-6"
                  >
                    <SkeletonText tone="light" lines={[width]} />
                    <SkeletonShape
                      tone="light"
                      className="h-8 w-full rounded-full"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <SkeletonSweep tone="light" index={2} />
  </div>
);
