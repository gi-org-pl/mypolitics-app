import { useEffect, useRef } from "react";

import type { EntryFocus } from "../../ResultsComparison.types";

// Where the focus goes when the entry of one more friend opens or closes:
// into its field when it opens - the place for one more person that had the
// focus is gone - and back to the summary when it closes, whether a friend
// was added or the entry was cancelled. It goes to the summary too when a
// friend is removed from a group: the control that removed them went with
// them. Nothing moves when the tab is first drawn, or when the comparison
// with friends ends.
export const useEntryFocus = (
  isEntryOpen: boolean,
  friendCount: number,
): EntryFocus => {
  const summaryRef = useRef<HTMLDivElement>(null);
  const entryRef = useRef<HTMLElement>(null);
  const wasOpen = useRef(isEntryOpen);
  const lastCount = useRef(friendCount);

  useEffect(() => {
    if (wasOpen.current === isEntryOpen) return;

    wasOpen.current = isEntryOpen;

    const entry = entryRef.current;
    const target = isEntryOpen
      ? (entry?.querySelector("input") ?? entry)
      : summaryRef.current;

    target?.focus({ preventScroll: true });
  }, [isEntryOpen]);

  useEffect(() => {
    const isRemoval = friendCount > 0 && friendCount < lastCount.current;

    lastCount.current = friendCount;

    if (isRemoval) summaryRef.current?.focus({ preventScroll: true });
  }, [friendCount]);

  return { summaryRef, entryRef };
};
