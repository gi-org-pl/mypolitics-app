import type { ResolvedResult } from "@/types/results";
import type { ShortResultsIdentity } from "@/types/short-results";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";
import { getHeaderResult } from "@/utils/results/header/getHeaderResult";

// Who the card names: the header of the result, or - in a quiz with no header -
// the first archetype. A quiz with neither names nobody.
export const getShortResultsIdentity = ({
  header,
  modules,
}: Pick<ResolvedResult, "header" | "modules">):
  | ShortResultsIdentity
  | undefined => {
  if (header) {
    return {
      result: getHeaderResult(
        header.orientation,
        header.confidence,
        header.lowMatch,
      ),
    };
  }

  const archetype = modules.find((module) => module.type === "archetype");

  if (!archetype) return undefined;

  const [top] = sortRankedEntries(archetype.entries);

  return {
    result: getHeaderResult(top?.orientation, top?.value, archetype.lowMatch),
  };
};
