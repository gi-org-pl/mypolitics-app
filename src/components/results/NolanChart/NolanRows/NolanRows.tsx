import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import type { NolanPosition } from "@/types/results";
import type { NolanAxis, NolanComparison } from "../NolanChart.types";
import { NolanRow } from "./NolanRow/NolanRow";

interface NolanRowsProps {
  id: string;
  horizontal: NolanAxis;
  vertical: NolanAxis;
  position: NolanPosition | null;
  color?: string;
  comparison?: NolanComparison;
}

export const NolanRows = ({
  id,
  horizontal,
  vertical,
  position,
  color,
  comparison,
}: NolanRowsProps) => (
  <div id={id} data-testid="nolan-chart-rows" className={FADE_IN_CLASS_NAME}>
    <NolanRow
      axis={horizontal}
      coordinate={position?.x}
      lean={position?.poles.horizontal}
      color={color}
      otherOrientation={comparison?.orientation}
      otherValues={comparison?.horizontal}
    />
    <NolanRow
      axis={vertical}
      coordinate={position?.y}
      lean={position?.poles.vertical}
      color={color}
      otherOrientation={comparison?.orientation}
      otherValues={comparison?.vertical}
    />
  </div>
);
