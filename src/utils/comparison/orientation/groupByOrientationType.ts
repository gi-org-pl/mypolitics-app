import type { OrientationTypeGroup } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";

// Items by the type of their orientation, the groups in the order the quiz
// first uses each type, the items of a group in the order given. A type no
// item has has no group.
export const groupByOrientationType = <
  Item extends { orientation: Pick<Orientation, "type"> },
>(
  items: readonly Item[],
): OrientationTypeGroup<Item>[] => {
  const groups = new Map<Orientation["type"], Item[]>();

  for (const item of items) {
    groups.set(item.orientation.type, [
      ...(groups.get(item.orientation.type) ?? []),
      item,
    ]);
  }

  return Array.from(groups, ([type, grouped]) => ({ type, items: grouped }));
};
