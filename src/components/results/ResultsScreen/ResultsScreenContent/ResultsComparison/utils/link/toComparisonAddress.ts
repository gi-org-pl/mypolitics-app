import { PATHS } from "@/constants/paths";
import type { LinkedPerson } from "@/types/comparison";
import { toComparisonParams } from "@/utils/comparison/link/toComparisonParams";

// The address of a comparison to pass on: the result of its first person,
// with everyone of it in the link, under the names they go by. Nothing when
// there is nobody to compare, or the identifiers cannot make a link.
export const toComparisonAddress = (
  origin: string,
  people: readonly LinkedPerson[],
): string | undefined => {
  const params = people.length > 1 ? toComparisonParams(people) : undefined;

  return params
    ? `${origin}${PATHS.result(people[0].resultId, params)}`
    : undefined;
};
