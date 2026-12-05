import { PATHS } from "@/constants/paths";
import { encodeComparisonLink } from "@/utils/comparison/link/encodeComparisonLink";

// The address of a comparison to pass on: the result of its first person,
// with everyone of it in the link - identifiers only, no names. Nothing when
// there is nobody to compare, or the identifiers cannot make a link.
export const toComparisonAddress = (
  origin: string,
  ids: readonly string[],
): string | undefined => {
  const link = ids.length > 1 ? encodeComparisonLink(ids) : undefined;

  return link ? `${origin}${PATHS.result(ids[0], link)}` : undefined;
};
