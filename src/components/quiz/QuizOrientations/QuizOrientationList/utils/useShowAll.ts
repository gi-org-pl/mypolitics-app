import { useCallback, useEffect, useRef, useState } from "react";

// Whether a list that starts with its first few items is shown whole. The
// button that shows it whole goes away when pressed, so the focus goes to the
// first control among the items that were not shown before, or to the list
// when they have none.
export const useShowAll = (previewCount: number) => {
  const [isOpen, setIsOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const showAll = useCallback(() => setIsOpen(true), []);

  useEffect(() => {
    const list = listRef.current;
    if (!isOpen || !list) return;

    const control = Array.from(list.children)
      .slice(previewCount)
      .map((item) => item.querySelector("button"))
      .find((button) => button !== null);

    (control ?? list).focus({ preventScroll: true });
  }, [isOpen, previewCount]);

  return { isOpen, listRef, showAll };
};
