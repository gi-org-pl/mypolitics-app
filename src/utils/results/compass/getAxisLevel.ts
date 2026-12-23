import type { NolanAxisLevel } from "@/components/results/NolanChart/NolanChart.types";
import {
  AXIS_EXTREME_COORDINATE,
  AXIS_MODERATE_COORDINATE,
} from "@/constants/compass";
import { LEVEL_TOLERANCE } from "@/constants/results";
import type { NolanLevel } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";

const getLevel = (distance: number): NolanLevel => {
  if (distance >= AXIS_EXTREME_COORDINATE - LEVEL_TOLERANCE) return "extreme";
  if (distance >= AXIS_MODERATE_COORDINATE - LEVEL_TOLERANCE) return "moderate";

  return "centre";
};

export const getAxisLevel = (coordinate: number): NolanAxisLevel => {
  const safeCoordinate = isNumber(coordinate) ? coordinate : 0;

  return {
    level: getLevel(Math.abs(safeCoordinate)),
    pole: safeCoordinate < 0 ? "start" : "end",
  };
};
