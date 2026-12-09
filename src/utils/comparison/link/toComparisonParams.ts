import {
  COMPARISON_LINK_PARAM,
  COMPARISON_NAME_PARAM,
} from "@/constants/paths";
import type { LinkedPerson } from "@/types/comparison";

import { encodeComparisonLink } from "./encodeComparisonLink";
import { toComparisonLinkPeople } from "./toComparisonLinkPeople";

// The parameters of an address that carry a comparison link: the result
// identifiers of its people, and - when any of them has a name - one name
// per person in the same order, empty for a default name, up to the last
// person named. Nothing when the people cannot make a link.
export const toComparisonParams = (
  people: readonly LinkedPerson[],
): URLSearchParams | undefined => {
  const linked = toComparisonLinkPeople(people);
  const ids =
    linked && encodeComparisonLink(linked.map(({ resultId }) => resultId));

  if (!linked || !ids) return undefined;

  const params = new URLSearchParams({ [COMPARISON_LINK_PARAM]: ids });
  const lastNamed = linked.reduce(
    (last, { name }, index) => (name ? index : last),
    -1,
  );

  for (const { name } of linked.slice(0, lastNamed + 1)) {
    params.append(COMPARISON_NAME_PARAM, name ?? "");
  }

  return params;
};
