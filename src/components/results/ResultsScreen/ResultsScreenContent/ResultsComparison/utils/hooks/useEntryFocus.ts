import { useEffect, useRef } from "react";

import type { EntryFocus } from "../../ResultsComparison.types";

// Where the focus goes when the entry of one more friend opens or closes:
// into its field when it opens - the place for one more person that had the
// focus is gone - and back to the summary when it closes, whether a friend
// was added or the entry was cancelled. Nothing moves when the tab is first
// drawn.
export const useEntryFocus = (isEntryOpen: boolean): EntryFocus => {
  const summaryRef = useRef<HTMLDivElement>(null);
  const entryRef = useRef<HTMLElement>(null);
  const wasOpen = useRef(isEntryOpen);

  useEffect(() => {
    if (wasOpen.current === isEntryOpen) return;

    wasOpen.current = isEntryOpen;

    const entry = entryRef.current;
    const target = isEntryOpen
      ? (entry?.querySelector("input") ?? entry)
      : summaryRef.current;

    target?.focus({ preventScroll: true });
  }, [isEntryOpen]);

  return { summaryRef, entryRef };
};
