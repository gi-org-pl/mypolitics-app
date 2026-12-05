import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

// The open state of the weight menu: it closes on a press outside it and on
// Escape, which gives the focus back to the pill that opened it.
export const useWeightMenu = () => {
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
    close: () => {
      close();
      buttonRef.current?.focus();
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !isOpen) return;

      setIsOpen(false);
      buttonRef.current?.focus();
    },
  };
};
