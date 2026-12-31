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
  SWIPED_ATTRIBUTE,
} from "@/constants/survey-swipe";
import { SWIPE_GLOW_WAY } from "@/constants/survey-swipe-glow";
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
import { getSwipeDirection } from "@/utils/survey/swipe/getSwipeDirection";
import { getSwipeFill } from "@/utils/survey/swipe/getSwipeFill";
import { getSwipeReach } from "@/utils/survey/swipe/getSwipeReach";
import { getSwipeThreshold } from "@/utils/survey/swipe/getSwipeThreshold";
import { getSwipeTilt } from "@/utils/survey/swipe/getSwipeTilt";
import { swipeGlow } from "@/utils/survey/swipe-glow/swipeGlow";
import { clearSwipeFrame } from "./clearSwipeFrame";
import { createFrameLoop } from "./createFrameLoop";
import { drawSwipeFrame } from "./drawSwipeFrame";
import { getLeavingCourse } from "./getLeavingCourse";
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
  let finger: SwipePoint = MIDDLE; // on the screen
  let isAway = false; // the card is drawn frame by frame
  let isShowing = false; // the demonstration is under way
  let isLeaving = false;
  let hasColor = true;

  const place = (
    position: SwipePoint,
    velocity: SwipePoint = { x: 0, y: 0 },
  ) => {
    x = { position: position.x, velocity: velocity.x };
    y = { position: position.y, velocity: velocity.y };
  };

  // The still picture of the demonstration, which any touch ends.
  const endPicture = () => {
    if (!root.hasAttribute(SWIPE_STILL_ATTRIBUTE)) return;

    root.removeAttribute(SWIPE_STILL_ATTRIBUTE);
    swipeGlow.clear();
  };

  const start = () => {
    loop.stop();
    endPicture();
    if (isAway) return;

    const { left, top, width, height } = card.getBoundingClientRect();

    rest = { x: left, y: top, width, height };
    finger = { x: left + width / 2, y: top + height / 2 };
    threshold = getSwipeThreshold(width);
    isAway = true;
    // Not the opacity too: said to change, it would cut the glass of the card
    // off from what is behind it.
    card.style.willChange = "transform";
    card.style.zIndex = "1"; // over the strip below it
    // The card goes off the sides of the screen, which must not get wider.
    root.style.overflowX = "clip";
  };

  const getOffset = () => ({ x: x.position, y: y.position });

  const getFill = () => getSwipeFill(getOffset(), direction, threshold);

  // The fill follows the way the card has gone, unless it is told what to be.
  const draw = (changes: Partial<SwipeFrame> = {}) => {
    drawSwipeFrame(card, rest, {
      ...getOffset(),
      degrees: (x.position / rest.width) * SWIPE_LEAN_DEG * lean,
      scale: 1,
      opacity: 1,
      direction,
      finger,
      fill: getFill(),
      ...changes,
    });
  };

  // The colour goes on growing when the answer is full already.
  const pourColor = () => {
    if (!hasColor) return;

    swipeGlow.follow({
      direction,
      strength: getSwipeFill(
        getOffset(),
        direction,
        threshold * SWIPE_GLOW_WAY,
      ),
      point: finger,
      tilt: getSwipeTilt(getOffset(), direction),
      isArmed: getFill() === 1,
    });
  };

  const settle = () => {
    loop.stop();
    place(MIDDLE);
    if (isAway) draw({ degrees: 0, fill: 0 });
    swipeGlow.ebb();
    isAway = false;
    isShowing = false;
    isLeaving = false;
    clearSwipeFrame(card);
    card.removeAttribute(SWIPED_ATTRIBUTE);
    card.style.willChange = "";
    card.style.zIndex = "";
    endPicture();
    root.style.overflowX = "";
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
    swipeGlow.ebb();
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
    swipeGlow.ebb();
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
    isLeaving: () => isLeaving,

    hold: () => {
      loop.stop();
      endPicture();
      card.removeAttribute(SWIPED_ATTRIBUTE);
      if (isAway) draw();

      const isCaught =
        isShowing || Math.hypot(x.position, y.position) > SWIPE_SLOP_PX;

      isShowing = false;
      return isCaught;
    },

    moveTo: ({ offset, axis, ...hold }) => {
      start();
      finger = hold.finger;
      hasColor = hold.hasColor;
      place(offset);
      lean = isMotionReduced() ? 0 : hold.lean;
      direction = getSwipeDirection(offset, axis);
      draw();
      pourColor();
    },

    leave: (side, velocity, onGone) => {
      start();
      direction = side;
      isLeaving = true;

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
          draw({ fill, opacity: isStill ? Math.min(2 - 2 * progress, 1) : 1 });
          pourColor();
          return true;
        }

        // The new content is put in while the card stands unseen in its
        // place, so whatever measures the content measures it at rest.
        clearSwipeFrame(card);
        card.style.opacity = "0";
        card.setAttribute(SWIPED_ATTRIBUTE, "");
        isLeaving = false;
        onGone();
        if (card.isConnected) arrive();
        else settle();
        return false;
      });
    },

    demonstrate: () => {
      if (isMotionReduced()) {
        root.setAttribute(SWIPE_STILL_ATTRIBUTE, "");
        swipeGlow.showAll();
        return;
      }

      start();
      isShowing = true;
      hasColor = true;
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
        pourColor();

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
