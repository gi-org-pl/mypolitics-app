import { useCallback, useEffect, useRef, useState } from "react";

import { ORIENTATION_GROUP_PREVIEW } from "@/constants/comparison";

// Whether a group of orientations is shown whole. The control that shows it
// whole goes away when pressed, so the focus goes to the first orientation
// that was not shown before.
export const useShowAll = () => {
  const [isOpen, setIsOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const showAll = useCallback(() => setIsOpen(true), []);

  useEffect(() => {
    if (!isOpen) return;

    listRef.current?.children[ORIENTATION_GROUP_PREVIEW]
      ?.querySelector("button")
      ?.focus({ preventScroll: true });
  }, [isOpen]);

  return { isOpen, listRef, showAll };
};
