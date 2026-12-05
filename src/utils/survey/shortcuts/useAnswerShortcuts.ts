import { type RefObject, useEffect, useRef } from "react";

import { getShortcutDigit } from "./getShortcutDigit";
import { isBehindDialog } from "./isBehindDialog";
import { isTypingTarget } from "./isTypingTarget";
import { useShortcutHint } from "./useShortcutHint";

interface AnswerShortcuts<Element extends HTMLElement> {
  listRef: RefObject<Element | null>; // the element the answers are drawn in
  isHintShown: boolean; // Ctrl or Meta is held: the answers show their numbers
}

// Keys 1-9 choose the answer whose `aria-keyshortcuts` is that digit, in the
// list given by `listRef`, as a press does: the answer button is clicked, so
// its acknowledgement and the lock of the questionnaire apply. A digit with
// Ctrl, Meta or Alt belongs to the browser, one typed into a field to the
// field; a disabled answer, a digit with no answer, a list that is not on
// screen and a list behind an open dialog take nothing.
//
// While Ctrl or Meta is held, the answers show their numbers; letting go of
// it, or the window losing the focus, hides them.
export const useAnswerShortcuts = <
  Element extends HTMLElement,
>(): AnswerShortcuts<Element> => {
  const listRef = useRef<Element>(null);
  const isHintShown = useShortcutHint(listRef);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.repeat || isTypingTarget(event.target)) return;

      const digit = getShortcutDigit(event);
      const list = listRef.current;

      if (digit === undefined || !list?.isConnected) return;
      if (list.closest("[hidden]") !== null || isBehindDialog(list)) return;

      const answer = list.querySelector<HTMLButtonElement>(
        `button[aria-keyshortcuts="${digit}"]`,
      );

      if (!answer || answer.disabled) return;

      event.preventDefault();
      answer.click();
    };
    // Heard before anything on the page can stop it: a locked screen ends
    // the keys it gets. A digit pressed during a lock clicks the answer, and
    // the lock ends that click as it ends a press.
    window.addEventListener("keydown", onKeyDown, true);

    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);

  return { listRef, isHintShown };
};
