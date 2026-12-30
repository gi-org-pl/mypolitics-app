import { useLingui } from "@lingui/react/macro";
import { useContext, useRef, useState } from "react";

import { AnswersStage } from "@/components/results/AnswersStage/AnswersStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { ThingPicker } from "@/components/results/ThingPicker/ThingPicker";
import { MAX_RANKING_ROWS } from "@/constants/module-scene";
import type { SceneRanking } from "@/types/module-scene";
import { getSourceAnswers } from "@/utils/module-scene/answers/getSourceAnswers";
import { useOnceTrue } from "@/utils/module-scene/answers/useOnceTrue";
import { useSourceToss } from "@/utils/module-scene/answers/useSourceToss";
import { useWorthGroups } from "@/utils/module-scene/answers/useWorthGroups";
import { getResultThings } from "@/utils/module-scene/ranking/getResultThings";
import { getSceneRanking } from "@/utils/module-scene/ranking/getSceneRanking";
import { useRankedResults } from "@/utils/module-scene/ranking/useRankedResults";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { RankingToy } from "./RankingToy/RankingToy";
import { getShownRows } from "./utils/getShownRows";
import { useRankingWords } from "./utils/useRankingWords";

const NOBODY: SceneRanking = { entries: [] };

interface HorizontalBarSceneProps {
  module: ResolvedModuleOf<"horizontal_bar">;
}

// A ranking, explained one result at a time: the picked one among the first
// rows, and the answers that gave it points before the ones that did not.
// The bars grow to the result once, and the points fly to the picked row.
export const HorizontalBarScene = ({ module }: HorizontalBarSceneProps) => {
  const { t } = useLingui();
  const source = useContext(ResultSourceContext);
  const rowsRef = useRef<HTMLOListElement>(null);
  const listRef = useRef<HTMLElement>(null);
  const { entries, category } = getSceneRanking(module) ?? NOBODY;
  const categoryName = toSingleLine(category?.name);
  const results = useRankedResults(entries);
  const [picked, setPicked] = useState(results[0].orientation.id);
  const result =
    results.find(({ orientation }) => orientation.id === picked) ?? results[0];
  const answers = getSourceAnswers(source, picked, category?.id);
  const groups = useWorthGroups(answers);
  const { tosses, progress, isSettled } = useSourceToss({
    picked,
    answers,
    listRef,
    getTarget: () =>
      rowsRef.current?.querySelector("[data-picked=true]") ?? null,
    color: result.orientation.color,
  });
  const hasArrived = useOnceTrue(isSettled);

  return (
    <AnswersStage
      picker={
        results.length > 1 && (
          <ThingPicker
            label={t`Miejsca w rankingu`}
            things={getResultThings(results)}
            picked={picked}
            onPick={setPicked}
          />
        )
      }
      toy={
        <RankingToy
          rows={getShownRows(results, picked, hasArrived ? 1 : progress)}
          category={categoryName}
          pickedId={picked}
          isCut={results.length > MAX_RANKING_ROWS}
          isApart={results.indexOf(result) >= MAX_RANKING_ROWS}
          listRef={rowsRef}
        />
      }
      picked={picked}
      {...useRankingWords(result, categoryName, source)}
      groups={source?.isOwn ? groups : []}
      listRef={listRef}
      play={{ tosses, isSettled: hasArrived }}
    />
  );
};
