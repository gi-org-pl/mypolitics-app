import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// Whether "Do uzupełnienia" is open. A press outside it or Escape closes it
// and gives the focus back to its button; choosing an item closes it and
// leaves the focus to the place the item leads to.
export const useTodoPopover = () => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback((isFocusReturned = true) => {
    setIsOpen(false);
    if (isFocusReturned) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const closeOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener("mousedown", closeOutside);

    return () => document.removeEventListener("mousedown", closeOutside);
  }, [isOpen]);

  return {
    isOpen,
    rootRef,
    buttonRef,
    toggle: () => setIsOpen((open) => !open),
    close,
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        event.stopPropagation();
        close();
      }
    },
  };
};
