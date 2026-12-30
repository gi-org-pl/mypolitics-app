import { useLayoutEffect, useRef, useState } from "react";

import { MOTION_AMBIENT_DURATION_MS, MOTION_EASING } from "@/constants/motion";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";
import { subscribeToMotion } from "@/utils/motion/subscribeToMotion";

import type { QuizBackgroundFrame } from "../QuizBackground.types";

interface DrawnPicture {
  key: number; // counts the pictures, so that each one is an element of its own
  frame: QuizBackgroundFrame;
  isInSight: boolean;
}

// The pictures of a background, from the lowest to the topmost: the one of
// the frame it is given and, while that one fades in, the one it replaces. The
// replaced picture stays whole under the new one until the end, so the place
// is never empty or half empty between the two. The change comes from the size
// of the place, not from a click on the picture, so it goes at the ambient
// pace.
//
// There are never more than two pictures and one fade: a frame that arrives
// during a fade waits for its end, and only the last such frame is drawn.
// A picture that is still out of sight is replaced without a fade, so the
// first picture of a page never comes in as a swap. So is every picture under
// reduced motion, and stopping the movement ends a fade that is under way.
export const useQuizBackgroundPictures = (
  frame: QuizBackgroundFrame,
  isInSight: boolean,
) => {
  const [state, setState] = useState<DrawnPicture[]>([
    { key: 0, frame, isInSight },
  ]);
  const topRef = useRef<HTMLDivElement>(null);
  const top = state[state.length - 1];

  let pictures = state;

  if (state.length === 1 && top.frame !== frame) {
    pictures =
      top.isInSight && !isMotionReduced()
        ? [top, { key: top.key + 1, frame, isInSight }]
        : [{ key: top.key, frame, isInSight }];
    setState(pictures);
  }

  const fadingKey =
    pictures.length > 1 ? pictures[pictures.length - 1].key : undefined;

  useLayoutEffect(() => {
    const picture = topRef.current;

    if (fadingKey === undefined || !picture) return;

    const settle = () => setState((last) => last.slice(-1));

    if (typeof picture.animate !== "function") {
      settle();

      return;
    }

    const fade = picture.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: MOTION_AMBIENT_DURATION_MS,
      easing: MOTION_EASING,
    });
    const unsubscribe = subscribeToMotion(() => {
      if (isMotionReduced()) settle();
    });

    fade.onfinish = settle;

    return () => {
      unsubscribe();
      fade.cancel();
    };
  }, [fadingKey]);

  return { pictures, topRef };
};
