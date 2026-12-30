import {
  SWIPE_ARRIVAL_FADE_MS,
  SWIPE_ARRIVAL_FROM,
  SWIPE_ARRIVAL_SPRING,
  SWIPE_BACK_SPRING,
  SWIPE_DEMO_LEAN,
  SWIPE_DEMO_OUT_MS,
  SWIPE_DEMO_REACH,
  SWIPE_DEMO_SPRING,
  SWIPE_DIRECTIONS,
  SWIPE_LEAN_DEG,
  SWIPE_LEAVE_FILL_MS,
  SWIPE_LEAVE_MS,
  SWIPE_SLOP_PX,
  SWIPE_STILL_ATTRIBUTE,
  SWIPE_THRESHOLD_FILL,
  SWIPED_ATTRIBUTE,
} from "@/constants/survey-swipe";
import type {
  Spring,
  SpringState,
  SwipeDirection,
  SwipeFrame,
  SwipeMotion,
  SwipePoint,
  SwipeRest,
} from "@/types/survey-swipe";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

import { clearSwipeFrame } from "./clearSwipeFrame";
import { createFrameLoop } from "./createFrameLoop";
import { drawSwipeFrame } from "./drawSwipeFrame";
import { getLeavingCourse } from "./getLeavingCourse";
import { getSwipeDirection } from "./getSwipeDirection";
import { getSwipeReach } from "./getSwipeReach";
import { getSwipeThreshold } from "./getSwipeThreshold";
import { stepSpring } from "./stepSpring";

const MIDDLE: SwipePoint = { x: 0, y: 0 };

// The way out of the screen, and a little further for the corner of a card
// that leans.
const CORNER_PX = 24;

// Moves the card of the questionnaire on springs of its own, outside of React:
// the content of the card may be replaced, or its component gone, while the
// card is still on its way.
//
// Under reduced motion the card still follows the finger, and nothing moves by
// itself: let go of, it is back at once; given, it fades where it is.
export const createSwipeMotion = (card: HTMLElement): SwipeMotion => {
  const root = document.documentElement;
  const loop = createFrameLoop();
  let x: SpringState = { position: 0, velocity: 0 };
  let y: SpringState = { position: 0, velocity: 0 };
  let rest: SwipeRest = { x: 0, y: 0, width: 1, height: 1 };
  let threshold = 1;
  let lean = 0;
  let direction: SwipeDirection = "right";
  let isAway = false; // the card is drawn frame by frame
  let isShowing = false; // the demonstration is under way

  const place = (
    position: SwipePoint,
    velocity: SwipePoint = { x: 0, y: 0 },
  ) => {
    x = { position: position.x, velocity: velocity.x };
    y = { position: position.y, velocity: velocity.y };
  };

  const settle = () => {
    loop.stop();
    place(MIDDLE);
    isAway = false;
    isShowing = false;
    clearSwipeFrame(card);
    card.removeAttribute(SWIPED_ATTRIBUTE);
    card.style.willChange = "";
    card.style.zIndex = "";
    root.removeAttribute(SWIPE_STILL_ATTRIBUTE);
    root.style.overflowX = "";
  };

  const start = () => {
    loop.stop();
    root.removeAttribute(SWIPE_STILL_ATTRIBUTE);
    if (isAway) return;

    const { left, top, width, height } = card.getBoundingClientRect();

    rest = { x: left, y: top, width, height };
    threshold = getSwipeThreshold(width);
    isAway = true;
    card.style.willChange = "transform, opacity";
    card.style.zIndex = "1"; // over the strip below it
    // The card goes off the sides of the screen, which must not get wider.
    root.style.overflowX = "clip";
  };

  const getOffset = () => ({ x: x.position, y: y.position });

  const getFill = () =>
    Math.min(
      (Math.max(getSwipeReach(getOffset(), direction), 0) / threshold) *
        SWIPE_THRESHOLD_FILL,
      1,
    );

  // The colour and the fill follow the way the card has gone, unless they are
  // told what to be.
  const draw = (changes: Partial<SwipeFrame> = {}) => {
    const fill = getFill();

    drawSwipeFrame(card, rest, {
      ...getOffset(),
      degrees: (x.position / rest.width) * SWIPE_LEAN_DEG * lean,
      scale: 1,
      opacity: 1,
      direction,
      glow: fill,
      fill,
      ...changes,
    });
  };

  const pull = (spring: Spring, target: SwipePoint, seconds: number) => {
    x = stepSpring(x, target.x, spring, seconds);
    y = stepSpring(y, target.y, spring, seconds);
  };

  const isSettled = () =>
    [x, y].every(
      ({ position, velocity }) =>
        Math.abs(position) < 0.3 && Math.abs(velocity) < 8,
    );

  const springBack: SwipeMotion["springBack"] = (velocity) => {
    if (!isAway || isMotionReduced()) {
      settle();
      return;
    }
    if (velocity) place(getOffset(), velocity);

    loop.run((seconds) => {
      pull(SWIPE_BACK_SPRING, MIDDLE, seconds);
      if (!isSettled()) {
        draw();
        return true;
      }
      settle();
      return false;
    });
  };

  const arrive = () => {
    let elapsed = 0;

    lean = 0;
    place({ x: 0, y: isMotionReduced() ? 0 : SWIPE_ARRIVAL_FROM.y });

    loop.run((seconds) => {
      elapsed += seconds * 1000;
      pull(SWIPE_ARRIVAL_SPRING, MIDDLE, seconds);

      const progress = Math.min(elapsed / SWIPE_ARRIVAL_FADE_MS, 1);
      const left = y.position / SWIPE_ARRIVAL_FROM.y;

      if (progress < 1 || !isSettled()) {
        draw({
          opacity: progress,
          scale: 1 - (1 - SWIPE_ARRIVAL_FROM.scale) * left,
          glow: (1 - progress) ** 2,
          fill: 0,
        });
        return true;
      }
      settle();
      return false;
    });
  };

  return {
    getOffset,
    springBack,

    hold: () => {
      loop.stop();
      root.removeAttribute(SWIPE_STILL_ATTRIBUTE);
      card.removeAttribute(SWIPED_ATTRIBUTE);
      if (isAway) draw();

      const isCaught =
        isShowing || Math.hypot(x.position, y.position) > SWIPE_SLOP_PX;

      isShowing = false;
      return isCaught;
    },

    moveTo: (offset, axis, nextLean) => {
      start();
      place(offset);
      lean = isMotionReduced() ? 0 : nextLean;
      direction = getSwipeDirection(offset, axis);
      draw();
    },

    leave: (side, velocity, onGone) => {
      start();
      direction = side;

      const isStill = isMotionReduced();
      const from = getOffset();
      const fillFrom = getFill();
      const box = card.getBoundingClientRect();
      const distance = {
        right: window.innerWidth - box.left,
        left: box.right,
        up: box.bottom,
        down: window.innerHeight - box.top,
      }[side];
      const getWay = getLeavingCourse(
        distance + CORNER_PX,
        getSwipeReach(velocity, side),
      );
      const isSideways = side === "left" || side === "right";
      const sign = side === "right" || side === "down" ? 1 : -1;
      let elapsed = 0;

      loop.run((seconds) => {
        elapsed += seconds * 1000;

        const progress = Math.min(elapsed / SWIPE_LEAVE_MS, 1);

        if (progress < 1) {
          const way = isStill ? 0 : sign * getWay(elapsed / 1000);
          const fill =
            fillFrom +
            (1 - fillFrom) * Math.min(elapsed / SWIPE_LEAVE_FILL_MS, 1);

          place(
            isSideways
              ? { x: from.x + way, y: from.y }
              : { x: from.x, y: from.y + way },
          );
          draw({
            glow: fill,
            fill,
            opacity: isStill ? Math.min(2 - 2 * progress, 1) : 1,
          });
          return true;
        }

        // The new content is put in while the card stands unseen in its
        // place, so whatever measures the content measures it at rest.
        clearSwipeFrame(card);
        card.style.opacity = "0";
        card.setAttribute(SWIPED_ATTRIBUTE, "");
        onGone();
        if (card.isConnected) arrive();
        else settle();
        return false;
      });
    },

    demonstrate: () => {
      if (isMotionReduced()) {
        root.setAttribute(SWIPE_STILL_ATTRIBUTE, "");
        return;
      }

      start();
      isShowing = true;
      lean = SWIPE_DEMO_LEAN;

      const far = threshold * SWIPE_DEMO_REACH;
      const targets: Record<SwipeDirection, SwipePoint> = {
        right: { x: far, y: 0 },
        left: { x: -far, y: 0 },
        up: { x: 0, y: -far },
        down: { x: 0, y: far },
      };
      let turn = 0;
      let elapsed = 0;

      loop.run((seconds) => {
        elapsed += seconds * 1000;
        direction = SWIPE_DIRECTIONS[turn] ?? direction;

        const isOut = elapsed < SWIPE_DEMO_OUT_MS;

        pull(SWIPE_DEMO_SPRING, isOut ? targets[direction] : MIDDLE, seconds);
        draw();

        // Back in the middle, the card swings straight on to the next side.
        if (!isOut && getSwipeReach(getOffset(), direction) < 1) {
          turn += 1;
          elapsed = 0;
        }
        if (turn < SWIPE_DIRECTIONS.length) return true;

        springBack();
        return false;
      });
    },

    dispose: () => {
      if (!card.hasAttribute(SWIPED_ATTRIBUTE)) settle();
    },
  };
};
