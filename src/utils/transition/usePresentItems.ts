import { useEffect, useState } from "react";

import { MOTION_EXIT_DURATION_MS } from "@/constants/motion";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

export interface PresentItem<Item> {
  item: Item;
  key: string;
  renderKey: string; // the key to draw it with: an item that leaves is a new element, so one that comes back is never the one that faded out
  isLeaving: boolean; // taken out of the list, still drawn while it leaves
}

interface LeavingItem<Item> {
  item: Item;
  key: string;
  index: number; // where it stood in the list it left
}

interface PresenceState<Item> {
  keys: string[];
  items: Item[];
  leaving: LeavingItem<Item>[];
  version: number; // counts the changes, so that each one gives its leavers their full exit
}

const isSameList = (a: string[], b: string[]) =>
  a.length === b.length && a.every((key, index) => key === b[index]);

// The items of a list as they are drawn while it changes: the items given,
// and the items taken out,
// still in their old places and marked as leaving until their exit is over
// (`MOTION_EXIT_DURATION_MS`). Under reduced motion, and while the visitor
// has stopped the movement, an item taken out is gone at once.
export const usePresentItems = <Item>(
  items: Item[],
  getKey: (item: Item) => string,
): PresentItem<Item>[] => {
  const keys = items.map(getKey);
  const [state, setState] = useState<PresenceState<Item>>({
    keys,
    items,
    leaving: [],
    version: 0,
  });

  let current = state;

  if (!isSameList(keys, state.keys)) {
    const present = new Set(keys);
    const removed = isMotionReduced()
      ? []
      : state.items
          .map((item, index) => ({ item, key: state.keys[index], index }))
          .filter(({ key }) => !present.has(key));

    current = {
      keys,
      items,
      leaving: [
        ...state.leaving.filter(({ key }) => !present.has(key)),
        ...removed,
      ],
      version: state.version + 1,
    };
    setState(current);
  }

  const hasLeaving = current.leaving.length > 0;
  const { version } = current;

  useEffect(() => {
    if (!hasLeaving) return;

    const timer = setTimeout(
      () => setState((last) => ({ ...last, leaving: [] })),
      MOTION_EXIT_DURATION_MS,
    );

    return () => clearTimeout(timer);
  }, [hasLeaving, version]);

  const drawn: PresentItem<Item>[] = items.map((item, index) => ({
    item,
    key: keys[index],
    renderKey: keys[index],
    isLeaving: false,
  }));

  for (const { item, key, index } of [...current.leaving].sort(
    (a, b) => a.index - b.index,
  )) {
    drawn.splice(Math.min(index, drawn.length), 0, {
      item,
      key,
      renderKey: `${key}~leaving`,
      isLeaving: true,
    });
  }

  return drawn;
};
