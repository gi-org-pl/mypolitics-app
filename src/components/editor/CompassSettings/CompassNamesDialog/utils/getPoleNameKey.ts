import type { NolanPoleSide } from "@/types/results";

import type { CompassNameLevel } from "../CompassNamesDialog.types";
import { toLevelSuffix } from "./toLevelSuffix";

// The name of an end of an axis at a level ("horizontalStartModerate").
export const getPoleNameKey = (
  axis: "horizontal" | "vertical",
  side: NolanPoleSide,
  level: CompassNameLevel,
): string =>
  `${axis}${side === "start" ? "Start" : "End"}${toLevelSuffix(level)}`;
