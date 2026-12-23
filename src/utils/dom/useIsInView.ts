import { type RefObject, useEffect, useRef, useState } from "react";

// Whether any part of an element is on screen now, kept up to date while the
// page scrolls. Until the browser has said, it is not; where the browser
// cannot tell (no IntersectionObserver) the element counts as on screen.
export const useIsInView = <Element extends HTMLElement>(): [
  RefObject<Element | null>,
  boolean,
] => {
  const ref = useRef<Element>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsInView(true);

      return;
    }

    // A busy page gets several reports at once: the last one is how it is now.
    const observer = new IntersectionObserver((entries) =>
      setIsInView(entries.at(-1)?.isIntersecting ?? false),
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return [ref, isInView];
};
