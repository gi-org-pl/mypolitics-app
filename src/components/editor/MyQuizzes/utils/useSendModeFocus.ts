import { useEffect, useRef } from "react";

// Choosing quizzes for review takes the place of the author's list, and the
// control that was pressed goes with it, so the focus moves to the title of
// what is shown now. The same when the batch starts, whose buttons turn into
// its progress - there without scrolling, as the author watches the bar. The
// returned ref goes on the title of both.
export const useSendModeFocus = (isOpen: boolean, isSending: boolean) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const last = useRef({ isOpen, isSending });

  useEffect(() => {
    const before = last.current;

    last.current = { isOpen, isSending };

    if (before.isOpen !== isOpen) titleRef.current?.focus();
    else if (isOpen && isSending && !before.isSending)
      titleRef.current?.focus({ preventScroll: true });
  }, [isOpen, isSending]);

  return titleRef;
};
