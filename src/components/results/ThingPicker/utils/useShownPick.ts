import { useEffect, useRef } from "react";

import { clamp } from "@/utils/number/clamp";

import { FADED_HEIGHT, FOCUS_ROOM } from "../ThingPicker.constants";

// Brings the picked thing to the middle of a row that is swiped, or out of the
// edges of rows that scroll, and the sheet around it back to its top, where
// the picture and the result of the new pick are.
export const useShownPick = (picked: string) => {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.querySelector<HTMLElement>('[aria-pressed="true"]');

    if (!picked || !row || !chip) return;

    row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
    row.scrollTop = clamp(
      row.scrollTop,
      chip.offsetTop + chip.offsetHeight + FADED_HEIGHT - row.clientHeight,
      chip.offsetTop - FOCUS_ROOM,
    );

    const sheet = row.closest('[role="dialog"]');

    if (sheet) sheet.scrollTop = 0;
  }, [picked]);

  return rowRef;
};
