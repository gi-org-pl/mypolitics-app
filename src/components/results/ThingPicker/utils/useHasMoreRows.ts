import { type RefObject, useLayoutEffect, useState } from "react";

import { FOCUS_ROOM, MAX_ROWS_HEIGHT } from "../ThingPicker.constants";

// Whether the things to pick take more rows than the picker shows at once, by
// where the last of them stands and not by the height of the picker, which is
// lower when they do. Measured again when the picker changes its size, since
// the rows follow its width.
export const useHasMoreRows = (
  rowRef: RefObject<HTMLElement | null>,
  count: number,
): boolean => {
  const [hasMoreRows, setHasMoreRows] = useState(false);

  useLayoutEffect(() => {
    const row = rowRef.current;

    if (!row || !count) return;

    const measure = () => {
      const last = row.lastElementChild as HTMLElement | null;

      setHasMoreRows(
        !!last &&
          last.offsetTop + last.offsetHeight + FOCUS_ROOM > MAX_ROWS_HEIGHT,
      );
    };

    measure();

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measure);
    observer.observe(row);

    return () => observer.disconnect();
  }, [rowRef, count]);

  return hasMoreRows;
};
