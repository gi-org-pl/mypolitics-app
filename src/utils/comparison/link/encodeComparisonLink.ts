import { COMPARISON_LINK_SEPARATOR } from "@/constants/comparison";

import { toComparisonLinkIds } from "./toComparisonLinkIds";

// The identifiers of a comparison link as one value: the result identifiers
// of the people compared, joined by a dot - the parameter of the link that
// names them, and the key a copy of the link's comparison is kept under.
// Nothing when the identifiers cannot make a link.
export const encodeComparisonLink = (
  ids: readonly string[],
): string | undefined =>
  toComparisonLinkIds(ids)?.join(COMPARISON_LINK_SEPARATOR);
