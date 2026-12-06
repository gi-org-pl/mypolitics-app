import { MAX_COMPARED_PEOPLE } from "@/constants/comparison";

import { encodeComparisonLink } from "./encodeComparisonLink";

// The link of a comparison someone joins with their own result: theirs
// first - the result the comparison is then read on - and the people of the
// comparison after it, as many as a comparison holds. Nothing when the
// identifiers cannot make a link.
export const toJoinedLink = (
  ownId: string,
  ids: readonly string[],
): string | undefined => {
  const own = ownId.trim().toLowerCase();

  return encodeComparisonLink(
    [own, ...ids.filter((id) => id.trim().toLowerCase() !== own)].slice(
      0,
      MAX_COMPARED_PEOPLE,
    ),
  );
};
