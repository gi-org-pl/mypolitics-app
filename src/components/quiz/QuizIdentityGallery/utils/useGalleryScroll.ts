import { type RefObject, useCallback, useEffect, useState } from "react";

// A step of the buttons: this share of the row's visible width.
const STEP_SHARE = 0.8;

// Where the row can scroll to, kept up to date while it scrolls and while
// it or its content changes size, and the steps of the buttons. The step
// follows the page's scroll behaviour, so it is smooth only without reduced
// motion (the row's CSS decides).
export const useGalleryScroll = (rowRef: RefObject<HTMLElement | null>) => {
  const [edges, setEdges] = useState({ canGoBack: false, canGoForward: false });

  useEffect(() => {
    const row = rowRef.current;

    if (!row) return;

    const update = () => {
      const canGoBack = row.scrollLeft > 1;
      const canGoForward =
        row.scrollLeft + row.clientWidth < row.scrollWidth - 1;

      setEdges((previous) =>
        previous.canGoBack === canGoBack &&
        previous.canGoForward === canGoForward
          ? previous
          : { canGoBack, canGoForward },
      );
    };
    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(update);

    update();
    row.addEventListener("scroll", update, { passive: true });
    observer?.observe(row);

    return () => {
      row.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, [rowRef]);

  const step = useCallback(
    (direction: -1 | 1) => {
      const row = rowRef.current;

      row?.scrollBy({ left: direction * row.clientWidth * STEP_SHARE });
    },
    [rowRef],
  );

  return {
    ...edges,
    goBack: useCallback(() => step(-1), [step]),
    goForward: useCallback(() => step(1), [step]),
  };
};
