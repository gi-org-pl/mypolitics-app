import { useState } from "react";

import { ResultsColumns } from "@/components/results/ResultsColumns/ResultsColumns";
import { ResultsHeader } from "@/components/results/ResultsHeader/ResultsHeader";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import {
  RESULTS_PANEL_PADDING_CLASS_NAME,
  RESULTS_SHEET_CLASS_NAME,
} from "@/constants/results";
import { doNothing } from "@/utils/function/doNothing";

import type { QuizExamplePosterProps } from "./QuizExamplePoster.types";
import { QuizExamplePosterFold } from "./QuizExamplePosterFold/QuizExamplePosterFold";
import { getPosterModules } from "./utils/getPosterModules";

// One example result as a poster: the real header and modules of the result
// screen, at their own size, on the sheet of a result (at most 712 px wide).
// The header's tabs have nothing to switch to here, so they are not shown,
// and the result is named under the section's heading, not as the page's.
// On a phone the poster first shows the short modules, and the rest opens in
// place.
export const QuizExamplePoster = ({
  resolved,
  isPhone,
}: QuizExamplePosterProps) => {
  const [isWhole, setIsWhole] = useState(false);
  const shown = getPosterModules(resolved.modules, isPhone && !isWhole);
  const canUnfold =
    isPhone &&
    getPosterModules(resolved.modules, false).length >
      getPosterModules(resolved.modules, true).length;

  return (
    <div
      className={`${RESULTS_SHEET_CLASS_NAME} max-w-178 [&_[role=tablist]]:hidden`}
    >
      {resolved.header && (
        <ResultsHeader
          {...resolved.header}
          headingLevel={3}
          activeTab="results"
          onTabChange={doNothing}
        />
      )}
      <AnimatedHeight>
        <div className={RESULTS_PANEL_PADDING_CLASS_NAME}>
          <ResultsColumns modules={shown} />
        </div>
      </AnimatedHeight>
      {canUnfold && (
        <QuizExamplePosterFold
          isExpanded={isWhole}
          onToggle={() => setIsWhole((value) => !value)}
        />
      )}
    </div>
  );
};
