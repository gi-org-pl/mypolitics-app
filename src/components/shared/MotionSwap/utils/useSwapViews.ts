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

type DrawnView = Omit<SwapView, "isLeaving">;

interface SwapState {
  key: string;
  generation: number; // counts the changes of key, so that each drawing of a view is a new element
  leaving: DrawnView[];
}

const toRenderKey = (key: string, generation: number) => `${key}#${generation}`;

// The views drawn while one replaces another: the view of the current key,
// and the views it replaced, as they were last drawn, until their exit is
// over (`MOTION_EXIT_DURATION_MS`). Coming back to a view that is still
// leaving draws it anew: every drawing of a view has a render key of its
// own, so the element that faded out is never reused. Under reduced motion,
// and while the visitor has stopped the movement, a replaced view is gone at
// once.
export const useSwapViews = (
  viewKey: string,
  content: ReactNode,
): SwapView[] => {
  const [state, setState] = useState<SwapState>({
    key: viewKey,
    generation: 0,
    leaving: [],
  });
  const lastRef = useRef<DrawnView>({
    key: viewKey,
    renderKey: toRenderKey(viewKey, 0),
    content,
  });

  let current = state;

  if (viewKey !== state.key) {
    const last = lastRef.current;

    current = {
      key: viewKey,
      generation: state.generation + 1,
      leaving: isMotionReduced()
        ? []
        : [
            ...state.leaving.filter(({ key }) => key !== viewKey),
            ...(last.key === viewKey ? [] : [last]),
          ],
    };
    setState(current);
  }

  const renderKey = toRenderKey(viewKey, current.generation);

  useLayoutEffect(() => {
    lastRef.current = { key: viewKey, renderKey, content };
  });

  const hasLeaving = current.leaving.length > 0;
  const { generation } = current;

  useEffect(() => {
    if (!hasLeaving) return;

    const timer = setTimeout(
      () => setState((last) => ({ ...last, leaving: [] })),
      MOTION_EXIT_DURATION_MS,
    );

    return () => clearTimeout(timer);
  }, [hasLeaving, generation]);

  return [
    { key: viewKey, renderKey, content, isLeaving: false },
    ...current.leaving.map((view) => ({ ...view, isLeaving: true })),
  ];
};
