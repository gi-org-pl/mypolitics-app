import { useCallback, useEffect, useRef, useState } from "react";

// The open state of the orientation picker of a place - an axis end, an
// answer. It closes on a press outside both the place and the picker -
// which on a phone is a sheet outside the place - and gives the focus back
// to what opened it when it closes.
export const useOrientationPicker = () => {
  const [isOpen, setIsOpen] = useState(false);
  const areaRef = useRef<HTMLElement | null>(null);
  const pickerRef = useRef<HTMLElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setIsOpen(false);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        !areaRef.current?.contains(target) &&
        !pickerRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);

    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen]);

  return {
    isOpen,
    areaRef,
    pickerRef,
    open: () => {
      openerRef.current = document.activeElement as HTMLElement | null;
      setIsOpen(true);
    },
    close,
  };
};
