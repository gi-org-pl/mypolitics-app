import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { moveMenuFocus } from "./moveMenuFocus";

// The open state of a menu that a pill opens over the page - or that
// another control opens for the pill: it closes on a press outside it and
// on Escape, which gives the focus back to the pill and does not reach what
// is around the menu.
// While it is open, the arrow keys, Home and End move the focus between its
// items.
export const useMenuPopover = () => {
  const menuId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        !menuRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);

    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen]);

  return {
    menuId,
    isOpen,
    menuRef,
    buttonRef,
    toggle: () => setIsOpen((open) => !open),
    open: () => setIsOpen(true),
    close: () => {
      close();
      buttonRef.current?.focus();
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (!isOpen) return;

      if (event.key === "Escape") {
        event.stopPropagation();
        setIsOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (moveMenuFocus(menuRef.current, event.key)) event.preventDefault();
    },
  };
};
