import { type RefObject, useId, useRef, useState } from "react";

import { useScrollAnchor } from "@/utils/scroll/useScrollAnchor";

export interface OpenRowsState {
  isOpen: boolean;
  rowsId: string;
  controlRef: RefObject<HTMLButtonElement | null>;
  toggle: () => void;
}

// Whether the axes under the map are shown, with the scroll kept where the
// visitor is while they open and close (`useScrollAnchor`).
export const useOpenRows = (): OpenRowsState => {
  const rowsId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const controlRef = useRef<HTMLButtonElement>(null);
  const holdScroll = useScrollAnchor();

  return {
    isOpen,
    rowsId,
    controlRef,
    toggle: () => {
      holdScroll(controlRef.current);
      setIsOpen((wasOpen) => !wasOpen);
    },
  };
};
