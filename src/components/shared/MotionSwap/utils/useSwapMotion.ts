import { type RefObject, useLayoutEffect, useRef } from "react";

import { SWAP_VIEW_ATTRIBUTE } from "../MotionSwap.constants";
import { animateSwap } from "./animateSwap";

const findView = (
  box: HTMLElement,
  key: string,
  isLeaving: boolean,
): HTMLElement | undefined =>
  Array.from(box.children).find(
    (child): child is HTMLElement =>
      child instanceof HTMLElement &&
      child.getAttribute(SWAP_VIEW_ATTRIBUTE) === key &&
      child.hasAttribute("inert") === isLeaving,
  );

// Animates the change from one view to the next in the box it returns a ref
// for (`animateSwap`), whenever the key of the view changes - never for the
// first view, which is simply there.
export const useSwapMotion = (
  viewKey: string,
): RefObject<HTMLDivElement | null> => {
  const boxRef = useRef<HTMLDivElement>(null);
  const lastKeyRef = useRef(viewKey);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const lastKey = lastKeyRef.current;

    lastKeyRef.current = viewKey;

    if (!box || lastKey === viewKey) return;

    const entering = findView(box, viewKey, false);

    if (entering) animateSwap(entering, findView(box, lastKey, true));
  }, [viewKey]);

  return boxRef;
};
