import { Trans } from "@lingui/react/macro";
import { useMemo } from "react";

import { HorizontalBarChartFlatList } from "@/components/results/HorizontalBarChart/HorizontalBarChartFlatList/HorizontalBarChartFlatList";
import { ResultsHeader } from "@/components/results/ResultsHeader/ResultsHeader";
import { MotionSwap } from "@/components/shared/MotionSwap/MotionSwap";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";

import { getBuildResult } from "../utils/getBuildResult";
import type { BuildResultProps } from "./BuildResult.types";

// The result page of the quiz as its takers get it, computed from the draft:
// it moves as soon as the matching changes.
export const BuildResult = ({ draft, isShown }: BuildResultProps) => {
  const { header, modules } = useMemo(() => getBuildResult(draft), [draft]);
  const ranking = sortRankedEntries(
    modules.flatMap((module) =>
      module.type === "horizontal_bar" && "entries" in module
        ? module.entries
        : [],
    ),
  );

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gi-dark-ash bg-white">
      <p className="px-4 py-3 text-sm leading-4.5 font-bold text-gi-primary">
        <Trans>Przykładowy wynik</Trans>
      </p>
      {header && (
        <div className="flex min-h-32 flex-col justify-center bg-gi-ash md:min-h-0">
          <MotionSwap viewKey={header.orientation?.id ?? "no-match"}>
            <ResultsHeader {...header} headingLevel={3} />
          </MotionSwap>
        </div>
      )}
      <div className="p-4">
        <HorizontalBarChartFlatList
          ranking={
            isShown ? ranking : ranking.map((entry) => ({ ...entry, value: 0 }))
          }
          visibleRows={ranking.length}
        />
      </div>
    </div>
  );
};
