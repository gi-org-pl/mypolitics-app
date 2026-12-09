import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router";

import { PAGE_TRANSITION_ATTRIBUTE } from "@/constants/page-transition";
import type {
  PageTransitionEntry,
  PageTransitionKind,
} from "@/types/page-transition";

import { getHistoryIndex } from "./getHistoryIndex";
import { getPageTransitionKind } from "./getPageTransitionKind";
import { useIsPageTransitionAllowed } from "./useIsPageTransitionAllowed";

interface VisitedEntry extends PageTransitionEntry {
  key: string;
}

// Tells the stylesheet how the view on screen came (`PageTransitionKind`), on
// the root element, in the same commit that draws the view: the browser
// takes the picture of the new view and starts the animation only after it,
// so the animation runs in the right direction - also when the browser's back
// or forward replays a transition. With motion reduced or stopped it says
// "off", and the stylesheet swaps the views at once. Once, at the root of the
// app.
export const usePageTransitionMark = (): void => {
  const { key, pathname } = useLocation();
  const isAllowed = useIsPageTransitionAllowed();
  const visited = useRef<VisitedEntry>(undefined);
  const kind = useRef<PageTransitionKind>("forward");

  useLayoutEffect(() => {
    if (visited.current?.key !== key) {
      const entry = {
        key,
        pathname,
        index: getHistoryIndex(window.history.state),
      };

      kind.current = getPageTransitionKind(visited.current, entry);
      visited.current = entry;
    }

    document.documentElement.setAttribute(
      PAGE_TRANSITION_ATTRIBUTE,
      isAllowed ? kind.current : "off",
    );
  }, [key, pathname, isAllowed]);
};
