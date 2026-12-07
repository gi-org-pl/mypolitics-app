import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import type { RankedComparison } from "@/types/results";
import { type KeyedItem, withKeys } from "@/utils/array/withKeys";
import { getComparisonEntry } from "@/utils/results/getComparisonEntry";
import { getGroupEntries } from "@/utils/results/getGroupEntries";
import { animateExit } from "@/utils/transition/animateExit";
import { usePresentItems } from "@/utils/transition/usePresentItems";
import { RankedRow } from "../../RankedRow/RankedRow";
import type { RankedEntry } from "../../RankedRow/RankedRow.types";
import { getEntryId } from "./utils/getEntryId";
import { hasBars } from "./utils/hasBars";

interface HorizontalBarChartRowsProps {
  ranking: RankedEntry[];
  comparison?: RankedComparison;
  comparisons?: RankedComparison[]; // every other of a group, each a marker on every row
}

const getKey = ({ key }: KeyedItem<RankedEntry>) => key;

// The rows of a ranking, with bars or - for a ranking with no values - as a
// list of names. The entries come sorted by value, so the rows that show
// before a fold have a value whenever any entry has one.
//
// A row fades in when it is drawn; a row that goes - the ranking folded - is taken out of the flow where
// it stands and fades out there, so the list closes up smoothly under it.
// The list they are in is the place they are put against (`relative`).
export const HorizontalBarChartRows = ({
  ranking,
  comparison,
  comparisons,
}: HorizontalBarChartRowsProps) => {
  const isRanked = hasBars(ranking, comparison, comparisons);
  const rows = usePresentItems(withKeys(ranking, getEntryId), getKey);

  return rows.map(({ item: { item }, renderKey, isLeaving }) => (
    <li
      key={renderKey}
      ref={isLeaving ? animateExit : undefined}
      inert={isLeaving}
      className={FADE_IN_CLASS_NAME}
    >
      <RankedRow
        entry={item}
        comparison={getComparisonEntry(comparison, item.orientation?.id)}
        group={getGroupEntries(comparisons, item.orientation?.id)}
        hasBar={isRanked}
      />
    </li>
  ));
};
