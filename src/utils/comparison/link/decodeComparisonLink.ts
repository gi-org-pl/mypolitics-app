import { COMPARISON_LINK_SEPARATOR } from "@/constants/comparison";

import { toComparisonLinkIds } from "./toComparisonLinkIds";

// The result identifiers a comparison link carries, from its value. Nothing
// when there is no value, or it is anything but up to six result identifiers
// joined by a dot; an identifier given twice counts once.
export const decodeComparisonLink = (
  value: string | null | undefined,
): string[] | undefined =>
  value
    ? toComparisonLinkIds(value.split(COMPARISON_LINK_SEPARATOR))
    : undefined;
