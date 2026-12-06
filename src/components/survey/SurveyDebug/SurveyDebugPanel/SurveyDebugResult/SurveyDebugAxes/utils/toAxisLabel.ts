import type { AxisEntry } from "@/types/axis";
import type { RunningAxis } from "@/types/checkpoint";
import { formatScoreValue } from "@/utils/survey/debug/formatScoreValue";

const toEntryLabel = ({ orientation, value }: AxisEntry): string =>
  `${orientation.name ?? orientation.id} ${formatScoreValue(value)}`;

// An axis as one line: both sides with their values, or the one side it has.
export const toAxisLabel = (axis: RunningAxis): string =>
  axis.kind === "two-sided"
    ? `${toEntryLabel(axis.start)} / ${toEntryLabel(axis.end)}`
    : toEntryLabel(axis.entry);
