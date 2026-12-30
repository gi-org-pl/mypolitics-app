import type { NolanChartProps } from "@/components/results/NolanChart/NolanChart.types";
import type {
  CompassPlanePoint,
  NolanPosition,
  ResolvedNolanContributions,
} from "@/types/results";

export interface CompassToyProps {
  chart: Pick<
    NolanChartProps,
    "horizontal" | "vertical" | "quadrants" | "region"
  >;
  title: string; // the name of the place, or empty
  position: NolanPosition;
  contributions?: ResolvedNolanContributions; // absent = nobody knows the way, so the place alone
  pickedId?: string; // the category whose arrow stays while the others step back
  walk: {
    isWalking: boolean;
    stepMs: number;
    point: CompassPlanePoint;
    aheadIds: readonly string[];
  };
}
