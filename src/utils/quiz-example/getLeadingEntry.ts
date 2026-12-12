import type { QuizResult, ResultEntry } from "@/types/results";
import type { Survey } from "@/types/survey";
import { resolveHeader } from "@/utils/result-modules/leader/resolveHeader";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";
import { resolveModules } from "@/utils/result-modules/resolveModules";

// What leads a result, with its value, as an example's chip names it: the
// orientation its header names with its confidence, or - for a quiz without
// a header - the top of its first ranking (or of its first category) as the
// chart ranks it (`sortRankedEntries`; a resolved ranking keeps the order of
// its record), or of its identities. The header is resolved alone first, so
// the modules are resolved only for a quiz that has none.
export const getLeadingEntry = (
  survey: Survey,
  result: QuizResult,
): ResultEntry | undefined => {
  const header = resolveHeader({ survey, result });

  if (header !== undefined) {
    return header.orientation === undefined
      ? undefined
      : { orientation: header.orientation, value: header.confidence };
  }

  for (const module of resolveModules({ survey, result })) {
    if (module.type === "archetype") return module.entries[0];
    if (module.type === "horizontal_bar") {
      return sortRankedEntries(
        "entries" in module ? module.entries : module.categories[0]?.entries,
      )[0];
    }
  }

  return undefined;
};
