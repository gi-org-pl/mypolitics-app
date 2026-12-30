import { type RefObject, useEffect, useRef } from "react";

import { PHASE_FOCUS_ATTRIBUTE } from "@/constants/focus";

interface PhaseFocus {
  topRef: RefObject<HTMLDivElement | null>; // the top of the screen
  contentRef: RefObject<HTMLDivElement | null>; // the top of the content
}

// When the content changes, the view returns to the top of the screen - only
// as far as needed, so nothing moves while the top is in sight - and the focus
// goes to the top of the new content, so a screen reader starts with what the
// phase is. A content that marks an element of its own for it gets the focus
// there instead: a checkpoint card is read from its text, not from its
// visual. The content that is on screen when the screen appears is left
// alone: nothing changed, and the page keeps its own focus and scroll. The
// focus is put on the target again when it is on it already, so every change
// is announced, also after a key that leaves the focus where it was. A dialog
// that has the focus keeps it: the dialog of a control of the screen is its
// child for React, so its effects run before this one.
export const usePhaseFocus = (contentKey: string): PhaseFocus => {
  const topRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const shownKey = useRef(contentKey);

  useEffect(() => {
    if (shownKey.current === contentKey) return;

    const content = contentRef.current;
    const target =
      content?.querySelector<HTMLElement>(`[${PHASE_FOCUS_ATTRIBUTE}]`) ??
      content;

    shownKey.current = contentKey;
    topRef.current?.scrollIntoView({ block: "nearest" });
    if (document.activeElement?.closest("[aria-modal=true]")) return;

    // A target that has the focus already gets no focus event from focus(), and
    // a screen reader would say nothing of the new content.
    if (target && document.activeElement === target) target.blur();

    target?.focus({ preventScroll: true });
  }, [contentKey]);

  return { topRef, contentRef };
};
