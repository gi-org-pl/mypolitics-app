import { useCallback, useLayoutEffect, useRef } from "react";

import { isReordered } from "@/utils/array/isReordered";

import { getValueDurationMs } from "./getValueDurationMs";
import { slideFrom } from "./slideFrom";

type ItemRef = (element: HTMLElement | null) => void;

// The items of a list that changes its order - a ranking whose values
// changed - slide from where they stood to their new places instead of
// jumping there, at the pace of the place the list is in
// (`getValueDurationMs`). Each item is attached with the ref returned for its
// key. Places are read from the layout (`offsetTop`), so neither a running
// slide nor a scroll of the page moves them; they are kept after every
// render. Only a change of order moves anything: an item that comes or goes
// and the items it pushes are left to the list. Nothing slides under reduced
// motion (`slideFrom`).
export const useSlideOnReorder = (
  keys: readonly string[],
): ((key: string) => ItemRef) => {
  const elementsRef = useRef(new Map<string, HTMLElement>());
  const refsRef = useRef(new Map<string, ItemRef>());
  const topsRef = useRef(new Map<string, number>());
  const keysRef = useRef(keys);

  useLayoutEffect(() => {
    const isNewOrder = isReordered(keysRef.current, keys);
    const tops = new Map<string, number>();

    keysRef.current = keys;

    for (const key of keys) {
      const element = elementsRef.current.get(key);

      if (!element) continue;

      const top = element.offsetTop;
      const from = topsRef.current.get(key);

      tops.set(key, top);

      if (isNewOrder && from !== undefined) {
        slideFrom(element, 0, from - top, getValueDurationMs(element));
      }
    }

    topsRef.current = tops;
  });

  return useCallback((key: string) => {
    const known = refsRef.current.get(key);

    if (known) return known;

    const ref: ItemRef = (element) => {
      if (element) elementsRef.current.set(key, element);
      else elementsRef.current.delete(key);
    };

    refsRef.current.set(key, ref);

    return ref;
  }, []);
};
