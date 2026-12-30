import { useLingui } from "@lingui/react/macro";

import { AxisRow } from "@/components/results/AxisRow/AxisRow";
import type { NolanAxis } from "@/components/results/NolanChart/NolanChart.types";
import { SIDE_ARROW_ICONS } from "@/constants/compass";
import type { AxisScale } from "@/types/axis";
import type { NolanAxisDirection, NolanPoleSide } from "@/types/results";
import { useSceneName } from "@/utils/module-scene/useSceneName";
import { getPoleName } from "@/utils/results/compass/getPoleName";
import { getRowEntry } from "@/utils/results/compass/getRowEntry";
import { getRowSideColor } from "@/utils/results/compass/getRowSideColor";

import { ROW_STEP } from "../NolanScene.constants";

interface NolanSceneRowProps {
  axis: NolanAxis; // with its point where it now stands
  direction: NolanAxisDirection;
  coordinate: number;
  lean: NolanPoleSide;
  color?: string;
  axisScale?: AxisScale;
  onStep: (step: number) => void; // the arrow at an end was pressed: by how much to move
}

// One axis of the map as the row of the opened card, in step with the point:
// the arrow at each end pushes the point that way.
export const NolanSceneRow = ({
  axis,
  direction,
  coordinate,
  lean,
  color,
  axisScale,
  onStep,
}: NolanSceneRowProps) => {
  const { t } = useLingui();
  const names = {
    start: useSceneName(axis.start.entry.orientation),
    end: useSceneName(axis.end.entry.orientation),
  };

  const drawSide = (side: NolanPoleSide) =>
    getRowEntry(
      axis[side],
      SIDE_ARROW_ICONS[direction][side],
      getRowSideColor(side, lean, color),
    );
  const pushTo = (side: NolanPoleSide) => {
    const pole = names[side];

    return {
      label: t`Przesuń w stronę: ${pole}`,
      opensDialog: false,
      onClick: () => onStep(side === "start" ? -ROW_STEP : ROW_STEP),
    };
  };

  return (
    <AxisRow
      name={axis.name}
      leadName={getPoleName(axis, lean, coordinate)}
      start={drawSide("start")}
      end={drawSide("end")}
      scale={axisScale}
      markActions={{ start: pushTo("start"), end: pushTo("end") }}
    />
  );
};
