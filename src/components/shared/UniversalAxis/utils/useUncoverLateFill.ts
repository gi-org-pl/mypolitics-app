import { useCallback, useEffect, useMemo, useRef } from "react";

import { FILL_UNCOVER } from "@/constants/motion";
import { prefersReducedMotion } from "@/utils/motion/prefersReducedMotion";

import type { AxisSide } from "../UniversalAxis.types";

type FillRef = (element: HTMLDivElement | null) => void;

// The refs of the two fills of an axis. A fill drawn together with the axis
// - on its first render, on a remount, in a panel shown again - is simply
// there. A fill that appears later in an axis already on screen (a masked
// bar uncovered after a guess) is uncovered from its own end, once. Nothing
// moves under reduced motion, or where the browser cannot animate.
export const useUncoverLateFill = (): Record<AxisSide, FillRef> => {
  const isOnScreenRef = useRef(false);

  useEffect(() => {
    isOnScreenRef.current = true;

    return () => {
      isOnScreenRef.current = false;
    };
  }, []);

  const uncover = useCallback(
    (side: AxisSide, element: HTMLDivElement | null) => {
      if (
        !element ||
        !isOnScreenRef.current ||
        typeof element.animate !== "function" ||
        prefersReducedMotion()
      ) {
        return;
      }

      element.animate(
        [{ clipPath: FILL_UNCOVER.from[side] }, { clipPath: FILL_UNCOVER.to }],
        { duration: FILL_UNCOVER.durationMs, easing: FILL_UNCOVER.easing },
      );
    },
    [],
  );

  return useMemo(
    () => ({
      start: (element) => uncover("start", element),
      end: (element) => uncover("end", element),
    }),
    [uncover],
  );
};
