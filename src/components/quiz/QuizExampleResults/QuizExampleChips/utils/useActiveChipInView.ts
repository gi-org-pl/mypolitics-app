import { type RefObject, useEffect } from "react";

// Keeps the active chip in the middle of the row's view when the row
// scrolls (on a phone), without scrolling the page.
export const useActiveChipInView = (
  rowRef: RefObject<HTMLElement | null>,
  activeIndex: number,
) => {
  useEffect(() => {
    const row = rowRef.current;
    const active = row?.children[activeIndex];

    if (!row || !(active instanceof HTMLElement)) return;

    row.scrollLeft = Math.max(
      0,
      active.offsetLeft - (row.clientWidth - active.clientWidth) / 2,
    );
  }, [rowRef, activeIndex]);
};
