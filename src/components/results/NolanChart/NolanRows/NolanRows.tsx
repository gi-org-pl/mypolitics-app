import type { AxisScale } from "@/types/axis";
import type { NolanPosition } from "@/types/results";
import type { NolanAxis, NolanComparison } from "../NolanChart.types";
import { NolanRow } from "./NolanRow/NolanRow";

interface NolanRowsProps {
  id: string;
  horizontal: NolanAxis;
  vertical: NolanAxis;
  position: NolanPosition | null;
  color?: string;
  axisScale?: AxisScale;
  comparison?: NolanComparison;
}

export const NolanRows = ({
  id,
  horizontal,
  vertical,
  position,
  color,
  axisScale,
  comparison,
}: NolanRowsProps) => (
  <div id={id} data-testid="nolan-chart-rows">
    <NolanRow
      axis={horizontal}
      direction="horizontal"
      coordinate={position?.x}
      lean={position?.poles.horizontal}
      color={color}
      axisScale={axisScale}
      otherOrientation={comparison?.orientation}
      otherValues={comparison?.horizontal}
    />
    <NolanRow
      axis={vertical}
      direction="vertical"
      coordinate={position?.y}
      lean={position?.poles.vertical}
      color={color}
      axisScale={axisScale}
      otherOrientation={comparison?.orientation}
      otherValues={comparison?.vertical}
    />
  </div>
);
