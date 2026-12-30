import { useEffect, useRef } from "react";

// Brings the picked thing to the middle of a row that is swiped, and the
// sheet around it back to its top, where the picture and the result of the
// new pick are.
export const useShownPick = (picked: string) => {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.querySelector<HTMLElement>('[aria-pressed="true"]');

    if (!picked || !row || !chip) return;

    row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;

    const sheet = row.closest('[role="dialog"]');

    if (sheet) sheet.scrollTop = 0;
  }, [picked]);

  return rowRef;
};
