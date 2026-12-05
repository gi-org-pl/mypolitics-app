import { type RefObject, useEffect, useState } from "react";

import { isBehindDialog } from "./isBehindDialog";

const HINT_KEYS = new Set(["Control", "Meta"]);

// Whether the keys of the controls are shown: while Ctrl or Meta is held,
// unless a dialog is open over the element given. Letting go of the key, or
// the window losing the focus, hides them. Heard before anything on the page
// can stop it, so a key held through the lock of the questionnaire shows them
// too.
export const useShortcutHint = (
  elementRef: RefObject<HTMLElement | null>,
): boolean => {
  const [isShown, setShown] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!HINT_KEYS.has(event.key)) return;

      const element = elementRef.current;

      setShown(!element || !isBehindDialog(element));
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if (HINT_KEYS.has(event.key)) setShown(false);
    };
    const hide = () => setShown(false);

    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("keyup", onKeyUp, true);
    window.addEventListener("blur", hide);

    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("keyup", onKeyUp, true);
      window.removeEventListener("blur", hide);
    };
  }, [elementRef]);

  return isShown;
};
