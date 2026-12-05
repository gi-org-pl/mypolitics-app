import { MAX_COMPARED_PEOPLE } from "@/constants/comparison";
import { isResultId } from "@/utils/results/isResultId";

// The result identifiers a comparison link may carry: each one in lower
// case, once, in the order given, at least one and at most the people of a
// comparison. Nothing when any of them is not a result identifier, or there
// are none or too many.
export const toComparisonLinkIds = (
  ids: readonly string[],
): string[] | undefined => {
  const normalized = ids.map((id) => id.trim().toLowerCase());

  if (!normalized.every(isResultId)) return undefined;

  const unique = [...new Set(normalized)];

  return unique.length > 0 && unique.length <= MAX_COMPARED_PEOPLE
    ? unique
    : undefined;
};
