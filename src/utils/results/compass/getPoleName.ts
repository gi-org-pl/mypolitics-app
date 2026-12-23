import type { NolanAxis } from "@/components/results/NolanChart/NolanChart.types";
import type { NolanPoleSide } from "@/types/results";
import { toSingleLine } from "@/utils/text/toSingleLine";
import { getAxisLevel } from "./getAxisLevel";

export const getPoleName = (
  axis: NolanAxis,
  lean?: NolanPoleSide,
  coordinate?: number,
): string => {
  if (!lean || coordinate === undefined) return "";

  const { level } = getAxisLevel(coordinate);

  return level === "centre" ? "" : toSingleLine(axis[lean]?.names?.[level]);
};
