import { useLingui } from "@lingui/react/macro";
import { useContext, useRef, useState } from "react";

import { AnswersStage } from "@/components/results/AnswersStage/AnswersStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { ThingPicker } from "@/components/results/ThingPicker/ThingPicker";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { getAxisValues } from "@/utils/results/compass/getAxisValues";
import { toNolanChartProps } from "@/utils/results/compass/toNolanChartProps";
import { useNolanTitle } from "@/utils/results/compass-title/useNolanTitle";
import { getNolanPosition } from "@/utils/results/getNolanPosition";

import { CompassToy } from "./CompassToy/CompassToy";
import { WHOLE_RESULT_ID } from "./NolanScene.constants";
import { getCategoryThings } from "./utils/getCategoryThings";
import { getCompassAnswers } from "./utils/getCompassAnswers";
import { useCompassWords } from "./utils/useCompassWords";
import { useMoveGroups } from "./utils/useMoveGroups";
import { useWalk } from "./utils/useWalk";

interface NolanSceneProps {
  module: ResolvedModuleOf<"nolan_chart">;
}

// The place on the compass and the way to it in one: the point walks from the
// centre to the result, category by category, and beside it are the answers
// that moved it. A picked category keeps its arrow, and the others step back.
export const NolanScene = ({ module }: NolanSceneProps) => {
  const { t } = useLingui();
  const source = useContext(ResultSourceContext);
  const listRef = useRef<HTMLElement>(null);
  const [picked, setPicked] = useState<string>(WHOLE_RESULT_ID);
  const { contributions } = module;
  const chart = toNolanChartProps(module);
  const position = getNolanPosition(
    getAxisValues(chart.horizontal),
    getAxisValues(chart.vertical),
  );
  const { name: place } = useNolanTitle(
    position,
    chart.quadrants,
    chart.centreName,
  );
  const arrows = contributions?.arrows ?? [];
  const category = arrows.find(({ categoryId }) => categoryId === picked);
  const walk = useWalk(arrows);
  const groups = useMoveGroups(
    getCompassAnswers(source, module).filter(
      ({ categoryId }) => !category || categoryId === picked,
    ),
    contributions?.position ?? { x: 0, y: 0 },
  );
  const words = useCompassWords({ place, arrows, category, source });
  const hasList = source?.isOwn && source.result.answers.length > 0;

  if (!position) return null;

  return (
    <AnswersStage
      picker={
        hasList && (
          <ThingPicker
            label={t`Kategorie pytań`}
            things={[
              { id: WHOLE_RESULT_ID, name: t`Cały wynik`, hasPicture: false },
              ...getCategoryThings(arrows),
            ]}
            picked={picked}
            onPick={setPicked}
          />
        )
      }
      toy={
        <CompassToy
          chart={chart}
          title={place}
          position={position}
          contributions={contributions}
          pickedId={category?.categoryId}
          walk={walk}
        />
      }
      picked={picked}
      {...words}
      groups={hasList ? groups : []}
      listRef={listRef}
      play={{ tosses: [], isSettled: !walk.isWalking }}
    />
  );
};
