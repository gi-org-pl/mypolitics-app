import { type RefObject, useRef, useState } from "react";

import { useScrollAnchor } from "@/utils/scroll/useScrollAnchor";

import type { RankedEntry } from "../../../RankedRow/RankedRow.types";
import { getVisibleRows } from "./getVisibleRows";

interface FoldedRanking {
  rows: RankedEntry[];
  hasFold: boolean;
  isFolded: boolean;
  controlRef: RefObject<HTMLButtonElement | null>;
  toggle: () => void;
}

// A ranking shown up to its fold, unfolded and folded again by the control
// under it. The scroll is kept where the visitor is (`useScrollAnchor`):
// nothing above the list moves, and when folding a long list would take
// the control out of sight above the window, the page follows it instead.
export const useFoldedRanking = (
  ranking: RankedEntry[],
  visibleRows?: number,
): FoldedRanking => {
  const [isOpen, setIsOpen] = useState(false);
  const controlRef = useRef<HTMLButtonElement>(null);
  const holdScroll = useScrollAnchor();

  const limit = getVisibleRows(visibleRows);
  const hasFold = ranking.length > limit;
  const isFolded = hasFold && !isOpen;

  return {
    rows: isFolded ? ranking.slice(0, limit) : ranking,
    hasFold,
    isFolded,
    controlRef,
    toggle: () => {
      holdScroll(controlRef.current);
      setIsOpen(isFolded);
    },
  };
};
