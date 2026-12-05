import { COMPARISON_LINK_SEPARATOR } from "@/constants/comparison";

import { toComparisonLinkIds } from "./toComparisonLinkIds";

// The value a comparison link carries: the result identifiers of the people
// compared, joined by a dot - and nothing else. Names and tints stay in the
// browser: they were typed by the taker and would reach whoever gets the
// link. Nothing when the identifiers cannot make a link.
export const encodeComparisonLink = (
  ids: readonly string[],
): string | undefined =>
  toComparisonLinkIds(ids)?.join(COMPARISON_LINK_SEPARATOR);
