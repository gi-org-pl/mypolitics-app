import { useLingui } from "@lingui/react/macro";
import { useContext, useRef, useState } from "react";

import { AnswersStage } from "@/components/results/AnswersStage/AnswersStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { ThingPicker } from "@/components/results/ThingPicker/ThingPicker";
import type { PoleSide } from "@/types/module-scene";
import { getSourceAnswers } from "@/utils/module-scene/answers/getSourceAnswers";
import { useOnceTrue } from "@/utils/module-scene/answers/useOnceTrue";
import { useSourceToss } from "@/utils/module-scene/answers/useSourceToss";
import { getOwnValue } from "@/utils/module-scene/getOwnValue";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { getShownAxisLead } from "@/utils/results/getShownAxisLead";

import { DoubleAxisToy } from "./DoubleAxisToy/DoubleAxisToy";
import { getMovingValues } from "./utils/getMovingValues";
import { getPoleThings } from "./utils/getPoleThings";
import { useAxisWords } from "./utils/useAxisWords";
import { usePoleNames } from "./utils/usePoleNames";
import { useSideGroups } from "./utils/useSideGroups";

interface DoubleAxisSceneProps {
  module: ResolvedModuleOf<"double_axis">;
}

// An axis and every answer behind it: the points fly to the side they are
// for, and the bar goes from its middle to the result, once. The side that
// leads is picked first. Picking a side sorts the answers, so where none are
// listed there is nothing to pick.
export const DoubleAxisScene = ({
  module: { axis, marker, axisScale: scale },
}: DoubleAxisSceneProps) => {
  const { t } = useLingui();
  const source = useContext(ResultSourceContext);
  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLElement>(null);
  const portraitRefs = { start: startRef, end: endRef };
  const names = usePoleNames(axis);
  const own = { start: getOwnValue(axis.start), end: getOwnValue(axis.end) };
  const [picked, setPicked] = useState<PoleSide>(
    getShownAxisLead(own.start, own.end, scale) ?? "start",
  );
  const answers = {
    start: getSourceAnswers(source, axis.start.orientation.id),
    end: getSourceAnswers(source, axis.end.orientation.id),
  };
  const groups = useSideGroups(answers, names, picked);
  const { tosses, progress, isSettled } = useSourceToss({
    picked,
    answers: answers[picked],
    listRef,
    getTarget: () => portraitRefs[picked].current,
    color: axis[picked].orientation.color,
  });
  const hasArrived = useOnceTrue(isSettled);
  const hasList = source?.isOwn && source.result.answers.length > 0;

  return (
    <AnswersStage
      picker={
        hasList && (
          <ThingPicker
            label={t`Strony osi`}
            things={getPoleThings(axis, names)}
            picked={picked}
            onPick={(side) => setPicked(side === "start" ? "start" : "end")}
          />
        )
      }
      toy={
        <DoubleAxisToy
          axis={axis}
          marker={marker}
          axisScale={scale}
          values={getMovingValues(own, hasArrived ? 1 : progress)}
          portraitRefs={portraitRefs}
        />
      }
      picked={picked}
      {...useAxisWords({ names, own, scale, source })}
      groups={hasList ? groups : []}
      listRef={listRef}
      play={{ tosses, isSettled: hasArrived }}
    />
  );
};
