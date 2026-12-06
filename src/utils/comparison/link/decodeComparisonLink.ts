import { COMPARISON_LINK_SEPARATOR } from "@/constants/comparison";
import {
  COMPARISON_LINK_PARAM,
  COMPARISON_NAME_PARAM,
  LEGACY_COMPARISON_LINK_PARAM,
} from "@/constants/paths";
import type { LinkedPerson } from "@/types/comparison";

import { toComparisonLinkPeople } from "./toComparisonLinkPeople";

// The people a comparison link carries, from the parameters of an address:
// the result identifiers - under the parameter's name, or its legacy one
// when that is absent - each with the name given in the same place, if any.
// Nothing when there is no link, or it is anything but up to six result
// identifiers joined by a dot; an identifier given twice counts once.
export const decodeComparisonLink = (
  params: URLSearchParams,
): LinkedPerson[] | undefined => {
  const value =
    params.get(COMPARISON_LINK_PARAM) ??
    params.get(LEGACY_COMPARISON_LINK_PARAM);
  const names = params.getAll(COMPARISON_NAME_PARAM);

  return value
    ? toComparisonLinkPeople(
        value
          .split(COMPARISON_LINK_SEPARATOR)
          .map((resultId, index) => ({ resultId, name: names[index] })),
      )
    : undefined;
};
