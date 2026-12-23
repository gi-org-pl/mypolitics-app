import { type RefObject, useEffect, useRef, useState } from "react";

// How far below or above the screen an element still counts as near: about
// one screen of a phone, so what it loads is there before it scrolls in.
const NEAR_VIEW_MARGIN = "600px 0px";

// Whether an element has come near the screen once - on it, or within the
// margin of it. It stays true from then on, so what it starts loading is
// loaded once. Where the browser cannot tell (no IntersectionObserver) the
// element counts as near.
export const useIsNearViewOnce = <Element extends HTMLElement>(): [
  RefObject<Element | null>,
  boolean,
] => {
  const ref = useRef<Element>(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (isNear || !element) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsNear(true);

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // A busy page gets several reports at once, oldest first.
        if (entries.some(({ isIntersecting }) => isIntersecting)) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: NEAR_VIEW_MARGIN },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [isNear]);

  return [ref, isNear];
};
