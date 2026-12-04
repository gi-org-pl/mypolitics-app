import { Trans } from "@lingui/react/macro";

import {
  RESULTS_PANEL_PADDING_CLASS_NAME,
  RESULTS_SHEET_CLASS_NAME,
} from "@/constants/results";

import {
  SKELETON_BLOCK_CLASS_NAME,
  SKELETON_COLUMNS,
} from "./ResultsScreenSkeleton.constants";
import { ResultsSkeletonColumn } from "./ResultsSkeletonColumn/ResultsSkeletonColumn";
import { ResultsSkeletonHeader } from "./ResultsSkeletonHeader/ResultsSkeletonHeader";

// The result while it is on its way: the sheet of the result with grey
// shapes where the header, the modules and the name of the quiz will be, so
// that the page does not jump when the result arrives. The shapes pulse
// slowly, and stand still under reduced motion.
//
// The shapes are for the eye only. Assistive technology is told, as a
// status, that the result is loading.
export const ResultsScreenSkeleton = () => (
  <div role="status" className="w-full min-w-0">
    <span className="sr-only">
      <Trans>Wczytujemy wynik…</Trans>
    </span>
    <div aria-hidden="true" className={RESULTS_SHEET_CLASS_NAME}>
      <div
        data-testid="results-skeleton"
        className="animate-pulse motion-reduce:animate-none"
      >
        <ResultsSkeletonHeader />
        <div
          className={`${RESULTS_PANEL_PADDING_CLASS_NAME} border-t border-gi-dark-ash`}
        >
          <div className="flex w-full min-w-0 flex-col gap-4 @[44rem]:grid @[44rem]:grid-cols-2 @[44rem]:items-start @[44rem]:gap-6">
            {SKELETON_COLUMNS.map(({ id, cards }) => (
              <ResultsSkeletonColumn key={id} cards={cards} />
            ))}
          </div>
        </div>
        <div className="flex justify-center border-t border-gi-ash px-6 py-4">
          <div className={`h-[19px] w-40 ${SKELETON_BLOCK_CLASS_NAME}`} />
        </div>
      </div>
    </div>
  </div>
);
