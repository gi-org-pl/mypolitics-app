import type { Orientation } from "@/types/orientation";
import type { QuizResult } from "@/types/results";
import type { Survey } from "@/types/survey";
import { resolveHeader } from "@/utils/result-modules/leader/resolveHeader";
import { resolveModules } from "@/utils/result-modules/resolveModules";

// What leads a result, as an example's chip names it: the orientation its
// header names, or - for a quiz without a header - the top of its first
// ranking. The header is resolved alone first, so the modules are resolved
// only for a quiz that has none.
export const getLeadingOrientation = (
  survey: Survey,
  result: QuizResult,
): Orientation | undefined => {
  const header = resolveHeader({ survey, result });

  if (header !== undefined) return header.orientation;

  for (const module of resolveModules({ survey, result })) {
    if (module.type === "archetype") return module.entries[0]?.orientation;
    if (module.type === "horizontal_bar") {
      return "entries" in module
        ? module.entries[0]?.orientation
        : module.categories[0]?.entries[0]?.orientation;
    }
  }

  return undefined;
};
