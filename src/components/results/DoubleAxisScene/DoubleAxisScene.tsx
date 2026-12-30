import { useLingui } from "@lingui/react/macro";
import { type ReactNode, useContext, useRef, useState } from "react";

import { AnswersStage } from "@/components/results/AnswersStage/AnswersStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { ThingPicker } from "@/components/results/ThingPicker/ThingPicker";
import type { PoleSide } from "@/types/module-scene";
import { getSideAnswers } from "@/utils/module-scene/answers/getSideAnswers";
import { useOnceTrue } from "@/utils/module-scene/answers/useOnceTrue";
import { useSourceToss } from "@/utils/module-scene/answers/useSourceToss";
import { getOwnValue } from "@/utils/module-scene/getOwnValue";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { usePoleNames } from "@/utils/module-scene/usePoleNames";
import { getShownAxisLead } from "@/utils/results/getShownAxisLead";

import { DoubleAxisToy } from "./DoubleAxisToy/DoubleAxisToy";
import { getMovingValues } from "./utils/getMovingValues";
import { getPoleThings } from "./utils/getPoleThings";
import { useAxisWords } from "./utils/useAxisWords";
import { useSideGroups } from "./utils/useSideGroups";

interface DoubleAxisSceneProps {
  module: ResolvedModuleOf<"double_axis">;
  picker?: ReactNode; // picks the axis itself; the side that leads is then the one explained
}

// An axis and every answer behind it: the points fly to the side they are
// for, and the bar goes from its middle to the result, once. The side that
// leads is picked first. Picking a side sorts the answers, so where none are
// listed there is nothing to pick. Another axis plays its own bar.
export const DoubleAxisScene = ({
  module: { axis, marker, axisScale: scale },
  picker,
}: DoubleAxisSceneProps) => {
  const { t } = useLingui();
  const source = useContext(ResultSourceContext);
  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLElement>(null);
  const portraitRefs = { start: startRef, end: endRef };
  const names = usePoleNames()(axis);
  const own = { start: getOwnValue(axis.start), end: getOwnValue(axis.end) };
  const lead = getShownAxisLead(own.start, own.end, scale) ?? "start";
  const [side, setSide] = useState<PoleSide>(lead);
  const picked = picker ? lead : side;
  const play = `${axis.id}-${picked}`;
  const answers = {
    start: getSideAnswers(source, axis, "start"),
    end: getSideAnswers(source, axis, "end"),
  };
  const groups = useSideGroups(answers, names, picked);
  const { tosses, progress, isSettled } = useSourceToss({
    picked: play,
    answers: answers[picked],
    listRef,
    getTarget: () => portraitRefs[picked].current,
    color: axis[picked].orientation.color,
  });
  const hasArrived = useOnceTrue(isSettled, axis.id);
  const hasList = source?.isOwn && source.result.answers.length > 0;

  return (
    <AnswersStage
      picker={
        picker ??
        (hasList && (
          <ThingPicker
            label={t`Strony osi`}
            things={getPoleThings(axis, names)}
            picked={picked}
            onPick={(id) => setSide(id === "start" ? "start" : "end")}
          />
        ))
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
      picked={play}
      {...useAxisWords({ names, own, scale, source })}
      groups={hasList ? groups : []}
      listRef={listRef}
      play={{ tosses, isSettled: hasArrived }}
    />
  );
};
