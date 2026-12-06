import { type KeyboardEvent, type RefObject, useEffect, useRef } from "react";

// Closes a panel that opened under a button: on Escape inside it, with the
// focus back on the button, and on a press anywhere outside both of them
// (a press on the button itself is the button's own toggle).
export const usePopoverDismiss = (
  buttonRef: RefObject<HTMLButtonElement | null>,
  onClose: () => void,
) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        panelRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      )
        return;

      onClose();
    };

    document.addEventListener("pointerdown", onPointerDown);

    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [buttonRef, onClose]);

  return {
    panelRef,
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      event.stopPropagation();
      onClose();
      buttonRef.current?.focus();
    },
  };
};
