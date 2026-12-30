import { SIDE_ARROW_ICONS } from "@/constants/compass";
import type { AxisScale } from "@/types/axis";
import type { Orientation } from "@/types/orientation";
import type {
  NolanAxisDirection,
  NolanAxisValues,
  NolanPoleSide,
} from "@/types/results";
import { getPoleName } from "@/utils/results/compass/getPoleName";
import { getRowEntry } from "@/utils/results/compass/getRowEntry";
import { getRowSideColor } from "@/utils/results/compass/getRowSideColor";
import { toSingleLine } from "@/utils/text/toSingleLine";
import { AxisRow } from "../../../AxisRow/AxisRow";
import type { NolanAxis } from "../../NolanChart.types";
import { getRowComparison } from "../../utils/getRowComparison";
import { NolanSideDialog } from "./NolanSideDialog/NolanSideDialog";
import { useSideDialog } from "./utils/useSideDialog";

interface NolanRowProps {
  axis: NolanAxis;
  direction: NolanAxisDirection;
  coordinate?: number;
  lean?: NolanPoleSide;
  color?: string;
  axisScale?: AxisScale;
  otherOrientation?: Orientation;
  otherValues?: NolanAxisValues;
}

// One axis of the opened card. Its caps are arrows in the direction their
// side lies on the map, and each opens what moves the taker that way.
export const NolanRow = ({
  axis,
  direction,
  coordinate,
  lean,
  color,
  axisScale,
  otherOrientation,
  otherValues,
}: NolanRowProps) => {
  const { side, isOpen, close, markActions } = useSideDialog(direction);
  const icons = SIDE_ARROW_ICONS[direction];

  return (
    <div className="border-t border-gi-ash p-4">
      <AxisRow
        name={axis.name}
        leadName={getPoleName(axis, lean, coordinate)}
        start={getRowEntry(
          axis.start,
          icons.start,
          getRowSideColor("start", lean, color),
        )}
        end={getRowEntry(
          axis.end,
          icons.end,
          getRowSideColor("end", lean, color),
        )}
        scale={axisScale}
        comparison={getRowComparison(otherOrientation, otherValues)}
        markActions={markActions}
      />
      <NolanSideDialog
        axisName={toSingleLine(axis.name)}
        pole={axis[side]}
        side={side}
        direction={direction}
        isOpen={isOpen}
        onClose={close}
      />
    </div>
  );
};
