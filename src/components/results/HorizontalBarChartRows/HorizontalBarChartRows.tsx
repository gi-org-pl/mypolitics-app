import { RankedRow } from "@/components/results/RankedRow/RankedRow";
import type { RankedEntry } from "@/components/results/RankedRow/RankedRow.types";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import type { RankedComparison } from "@/types/results";
import { type KeyedItem, withKeys } from "@/utils/array/withKeys";
import { getComparisonEntry } from "@/utils/results/getComparisonEntry";
import { getGroupEntries } from "@/utils/results/getGroupEntries";
import { animateExit } from "@/utils/transition/animateExit";
import { usePresentItems } from "@/utils/transition/usePresentItems";
import { useSlideOnReorder } from "@/utils/transition/useSlideOnReorder";
import { getEntryId } from "./utils/getEntryId";
import { hasBars } from "./utils/hasBars";

interface HorizontalBarChartRowsProps {
  ranking: RankedEntry[];
  comparison?: RankedComparison;
  comparisons?: RankedComparison[]; // every other of a group, each a marker on every row
  pickedId?: string; // the orientation that is read about; its row stands on a surface of its own
  hasDetails?: boolean; // false = the marks of the bars do not open their orientations
}

const PICKED_CLASS_NAME =
  "data-[picked=true]:relative data-[picked=true]:isolate data-[picked=true]:before:absolute data-[picked=true]:before:-inset-x-2.5 data-[picked=true]:before:-inset-y-1.5 data-[picked=true]:before:-z-1 data-[picked=true]:before:rounded-xl data-[picked=true]:before:bg-white";

const getKey = ({ key }: KeyedItem<RankedEntry>) => key;

// The rows of a ranking, with bars or - for a ranking with no values - as a
// list of names. The entries come sorted by value, so the rows that show
// before a fold have a value whenever any entry has one.
//
// A row fades in when it is drawn; a row that goes - the ranking folded - is taken out of the flow where
// it stands and fades out there, so the list closes up smoothly under it.
// When the values change the order of the rows - the example results of a
// quiz's landing page moving on - each row slides to its new place.
// The list they are in is the place they are put against (`relative`).
export const HorizontalBarChartRows = ({
  ranking,
  comparison,
  comparisons,
  pickedId,
  hasDetails,
}: HorizontalBarChartRowsProps) => {
  const isRanked = hasBars(ranking, comparison, comparisons);
  const keyed = withKeys(ranking, getEntryId);
  const rows = usePresentItems(keyed, getKey);
  const attachRow = useSlideOnReorder(keyed.map(getKey));

  return rows.map(({ item: { item }, key, renderKey, isLeaving }) => (
    <li
      key={renderKey}
      ref={isLeaving ? animateExit : attachRow(key)}
      inert={isLeaving}
      data-picked={pickedId ? item.orientation?.id === pickedId : undefined}
      className={`${FADE_IN_CLASS_NAME} ${PICKED_CLASS_NAME}`}
    >
      <RankedRow
        entry={item}
        comparison={getComparisonEntry(comparison, item.orientation?.id)}
        group={getGroupEntries(comparisons, item.orientation?.id)}
        hasDetails={hasDetails}
        hasBar={isRanked}
      />
    </li>
  ));
};
