import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import type { RankedComparison } from "@/types/results";
import { withKeys } from "@/utils/array/withKeys";
import { getComparisonEntry } from "@/utils/results/getComparisonEntry";
import { getGroupEntries } from "@/utils/results/getGroupEntries";
import { RankedRow } from "../../../RankedRow/RankedRow";
import type { ArchetypeEntry } from "../../Archetype.types";
import { toRankedEntry } from "../../utils/toRankedEntry";
import { getArchetypeId } from "./utils/getArchetypeId";

interface ArchetypeRankingProps {
  ranking: ArchetypeEntry[];
  comparison?: RankedComparison;
  comparisons?: RankedComparison[];
}

export const ArchetypeRanking = ({
  ranking,
  comparison,
  comparisons,
}: ArchetypeRankingProps) => (
  <ol className={`flex flex-col gap-4 ${FADE_IN_CLASS_NAME}`}>
    {withKeys(ranking, getArchetypeId).map(({ item, key }) => (
      <li key={key}>
        <RankedRow
          entry={toRankedEntry(item)}
          comparison={getComparisonEntry(comparison, item.orientation?.id)}
          group={getGroupEntries(comparisons, item.orientation?.id)}
        />
      </li>
    ))}
  </ol>
);
