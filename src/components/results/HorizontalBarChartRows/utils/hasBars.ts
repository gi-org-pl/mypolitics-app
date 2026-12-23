import type { RankedEntry } from "@/components/results/RankedRow/RankedRow.types";
import type { RankedComparison } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";
import { getComparisonEntry } from "@/utils/results/getComparisonEntry";
import { getGroupEntries } from "@/utils/results/getGroupEntries";

// Whether the rows of a ranking draw bars: as soon as one of its entries, or
// the other side of a comparison - or anyone of a group - on one of them, has
// a value. A ranking with
// no value on either side - the parties linked to the identity of a result -
// is a list of names, and an empty track under each name would say nothing.
export const hasBars = (
  ranking: RankedEntry[],
  comparison?: RankedComparison,
  comparisons?: readonly RankedComparison[],
): boolean =>
  ranking.some(
    ({ value, orientation }) =>
      isNumber(value) ||
      getComparisonEntry(comparison, orientation?.id) !== undefined ||
      (getGroupEntries(comparisons, orientation?.id)?.length ?? 0) > 0,
  );
