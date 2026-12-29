import { type RefObject, useLayoutEffect, useState } from "react";

// Whether a text folded to a number of lines has more of it below: measured
// again when its box changes, since its lines follow the width.
export const useIsClipped = (
  ref: RefObject<HTMLElement | null>,
  text: string,
): boolean => {
  const [isClipped, setIsClipped] = useState(false);

  useLayoutEffect(() => {
    const element = ref.current;

    if (!element || !text) return;

    const measure = () =>
      setIsClipped(element.scrollHeight > element.clientHeight + 1);

    measure();

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measure);
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, text]);

  return isClipped;
};
