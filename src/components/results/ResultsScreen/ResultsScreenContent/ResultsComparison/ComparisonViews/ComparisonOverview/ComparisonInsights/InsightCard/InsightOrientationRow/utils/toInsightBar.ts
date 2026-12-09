import type { RankedRowProps } from "@/components/results/RankedRow/RankedRow.types";
import type { AxisEntry } from "@/types/axis";
import type { InsightOrientation } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";

// The bar of one orientation of a card: the taker's value, and the others
// on it - one as the comparison of a pair, several as the markers of a
// group. Someone without a value is left out.
export const toInsightBar = (
  { orientation, values }: InsightOrientation,
  others: Orientation[],
): Pick<RankedRowProps, "entry" | "comparison" | "group"> => {
  const [value, ...otherValues] = values;
  const entries = otherValues.flatMap((otherValue, index): AxisEntry[] =>
    others[index] ? [{ orientation: others[index], value: otherValue }] : [],
  );

  return {
    entry: { orientation, value },
    ...(others.length > 1
      ? { group: entries }
      : entries[0] && { comparison: entries[0] }),
  };
};
