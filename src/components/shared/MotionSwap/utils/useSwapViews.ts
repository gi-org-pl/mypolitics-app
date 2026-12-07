import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { MOTION_EXIT_DURATION_MS } from "@/constants/motion";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

import type { SwapView } from "../MotionSwap.types";

interface LeavingView {
  key: string;
  content: ReactNode;
}

// The views drawn while one replaces another: the view of the current key,
// and the views it replaced, as they were last drawn, until their exit is
// over (`MOTION_EXIT_DURATION_MS`). Coming back to a view that is still
// leaving draws it anew. Under reduced motion, and while the visitor has
// stopped the movement, a replaced view is gone at once.
export const useSwapViews = (
  viewKey: string,
  content: ReactNode,
): SwapView[] => {
  const lastRef = useRef<LeavingView>({ key: viewKey, content });
  const [state, setState] = useState<{ key: string; leaving: LeavingView[] }>({
    key: viewKey,
    leaving: [],
  });

  let { leaving } = state;

  if (viewKey !== state.key) {
    const last = lastRef.current;

    leaving = isMotionReduced()
      ? []
      : [
          ...state.leaving.filter(
            ({ key }) => key !== viewKey && key !== last.key,
          ),
          last,
        ];
    setState({ key: viewKey, leaving });
  }

  useLayoutEffect(() => {
    lastRef.current = { key: viewKey, content };
  });

  const hasLeaving = leaving.length > 0;

  useEffect(() => {
    if (!hasLeaving) return;

    const timer = setTimeout(
      () => setState((current) => ({ ...current, leaving: [] })),
      MOTION_EXIT_DURATION_MS,
    );

    return () => clearTimeout(timer);
  }, [hasLeaving, viewKey]);

  return [
    { key: viewKey, content, isLeaving: false },
    ...leaving.map((view) => ({ ...view, isLeaving: true })),
  ];
};
