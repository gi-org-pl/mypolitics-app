import { type RefObject, useEffect, useRef } from "react";

import type { ActionShortcutKey } from "@/types/shortcuts";

import { isBehindDialog } from "./isBehindDialog";
import { isKeyboardFocusedControl } from "./isKeyboardFocusedControl";
import { isTypingTarget } from "./isTypingTarget";
import { useShortcutHint } from "./useShortcutHint";

interface KeyShortcut<Element extends HTMLElement> {
  ref: RefObject<Element | null>; // the control the key presses
  isHintShown: boolean; // Ctrl or Meta is held: the control shows its key
}

// A key that presses one control of the questionnaire, as a click does, so
// everything a press does applies: a disabled control does nothing, and the
// lock of the questionnaire ends the press during a transition. The key does
// nothing with Ctrl, Meta or Alt held, held down, typed into a field, for a
// control that is not on screen or that stands behind an open dialog. Space
// pressed on a control the keyboard has focused belongs to that control, as
// in any page; one focused by a click leaves Space to the shortcut. A key
// that presses the control does nothing else: the page does not scroll.
//
// The control should name the key in its `aria-keyshortcuts`.
export const useKeyShortcut = <Element extends HTMLElement>(
  key: ActionShortcutKey,
): KeyShortcut<Element> => {
  const ref = useRef<Element>(null);
  const isHintShown = useShortcutHint(ref);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const control = ref.current;

      if (event.code !== key || !control?.isConnected) return;
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) {
        return;
      }
      if (isTypingTarget(event.target)) return;
      if (key === "Space" && isKeyboardFocusedControl(event.target)) return;
      if (
        control.closest("[hidden], [aria-hidden='true'], [inert]") !== null ||
        isBehindDialog(control) ||
        (control instanceof HTMLButtonElement && control.disabled)
      ) {
        return;
      }

      event.preventDefault();
      control.click();
    };

    window.addEventListener("keydown", onKeyDown, true);

    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [key]);

  return { ref, isHintShown };
};
