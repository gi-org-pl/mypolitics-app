import { isNumber } from "@/utils/number/isNumber";

// Items sorted by difference: the largest distance first, items with the
// same distance in the order given, items with no distance last. The given
// list is left as it is.
export const sortByDistance = <Item extends { distance?: number }>(
  items: readonly Item[],
): Item[] =>
  [...items].sort((first, second) => {
    if (!isNumber(first.distance)) return isNumber(second.distance) ? 1 : 0;
    if (!isNumber(second.distance)) return -1;

    return second.distance - first.distance;
  });
