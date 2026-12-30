import { useLayoutEffect } from "react";

import { MOTION_ATTRIBUTE } from "@/constants/motion";

import { isMotionReduced } from "./isMotionReduced";
import { subscribeToMotion } from "./subscribeToMotion";

// Keeps the state of movement on the root element, where the stylesheet
// reads it (the `motion-reduce:` and `motion-safe:` variants of index.css).
// MOTION_SCRIPT puts it there before the first paint; this follows every
// change after that. Once, at the root of the app.
export const useMotionAttribute = (): void => {
  useLayoutEffect(() => {
    const mark = () =>
      document.documentElement.setAttribute(
        MOTION_ATTRIBUTE,
        isMotionReduced() ? "off" : "on",
      );

    mark();

    return subscribeToMotion(mark);
  }, []);
};
