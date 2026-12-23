import { type RefObject, useEffect, useRef, useState } from "react";

// At least this share of the element on screen counts as in view.
const IN_VIEW_SHARE = 0.5;

// Whether an element has been at least half on screen once. It stays true
// from then on - scrolling away and back changes nothing. Where the browser
// cannot tell (no IntersectionObserver) the element counts as seen.
export const useInViewOnce = <Element extends HTMLElement>(): [
  RefObject<Element | null>,
  boolean,
] => {
  const ref = useRef<Element>(null);
  const [isSeen, setIsSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (isSeen || !element) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsSeen(true);

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // A busy page gets several reports at once, oldest first. The first
        // report comes for any overlap, whatever the threshold.
        if (
          entries.some(
            ({ isIntersecting, intersectionRatio }) =>
              isIntersecting && intersectionRatio >= IN_VIEW_SHARE,
          )
        ) {
          setIsSeen(true);
          observer.disconnect();
        }
      },
      { threshold: IN_VIEW_SHARE },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [isSeen]);

  return [ref, isSeen];
};
