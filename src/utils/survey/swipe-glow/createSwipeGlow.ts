import { SWIPE_DIRECTIONS } from "@/constants/survey-swipe";
import {
  SWIPE_GLOW_ATTRIBUTE,
  SWIPE_GLOW_DRIFT,
  SWIPE_GLOW_EBB_SPRING,
  SWIPE_GLOW_FOLLOW_SPRING,
  SWIPE_GLOW_LEAST,
  SWIPE_GLOW_PLACE_SPRING,
  SWIPE_GLOW_STIR,
  SWIPE_GLOW_SURGE_SPRING,
} from "@/constants/survey-swipe-glow";
import type { SwipeDirection } from "@/types/survey-swipe";
import type {
  SwipeGlow,
  SwipeGlowControl,
  SwipeGlowState,
  SwipeGlowTarget,
} from "@/types/survey-swipe-glow";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";
import { createFrameLoop } from "@/utils/survey/swipe-motion/createFrameLoop";
import { stepSpring } from "@/utils/survey/swipe-motion/stepSpring";

import { drawSwipeGlow } from "./drawSwipeGlow";
import { getStillSwipeGlow } from "./getStillSwipeGlow";
import { toSwipeGlow } from "./toSwipeGlow";

const getPlace = ({ direction, point }: SwipeGlowTarget) =>
  direction === "left" || direction === "right"
    ? point.y / window.innerHeight
    : point.x / window.innerWidth;

// The colour that spills from the side the card goes to. It has frames of its
// own: it runs after the card, still flows while the finger rests, and runs
// off the screen when the card is long back. A side that is left ebbs under
// the one that comes.
//
// Under reduced motion the colour stands still and only gets denser or fades.
export const createSwipeGlow = (): SwipeGlowControl => {
  const loop = createFrameLoop();
  const states = new Map<SwipeDirection, SwipeGlowState>();
  let target: SwipeGlowTarget | undefined;

  const draw = (glows: readonly SwipeGlow[]) =>
    drawSwipeGlow(
      document.querySelector<HTMLCanvasElement>(
        `canvas[${SWIPE_GLOW_ATTRIBUTE}]`,
      ),
      glows,
    );

  const clear = () => {
    loop.stop();
    states.clear();
    target = undefined;
    draw([]);
  };

  const step = (seconds: number) => {
    const isStill = isMotionReduced();

    for (const [direction, state] of states) {
      const chosen = target?.direction === direction ? target : undefined;
      const speed = Math.min(Math.abs(state.strength.velocity), 8);

      states.set(direction, {
        strength: stepSpring(
          state.strength,
          chosen?.strength ?? 0,
          chosen ? SWIPE_GLOW_FOLLOW_SPRING : SWIPE_GLOW_EBB_SPRING,
          seconds,
        ),
        place: chosen
          ? stepSpring(
              state.place,
              getPlace(chosen),
              SWIPE_GLOW_PLACE_SPRING,
              seconds,
            )
          : state.place,
        tilt: chosen
          ? stepSpring(
              state.tilt,
              chosen.tilt,
              SWIPE_GLOW_PLACE_SPRING,
              seconds,
            )
          : state.tilt,
        surge: stepSpring(
          state.surge,
          chosen?.isArmed ? 1 : 0,
          SWIPE_GLOW_SURGE_SPRING,
          seconds,
        ),
        drift:
          state.drift + seconds * (SWIPE_GLOW_DRIFT + SWIPE_GLOW_STIR * speed),
      });

      if (!chosen && state.strength.position < SWIPE_GLOW_LEAST) {
        states.delete(direction);
      }
    }

    draw(
      [...states].map(([direction, state]) =>
        isStill
          ? getStillSwipeGlow(direction, Math.min(state.strength.position, 1))
          : toSwipeGlow(direction, state),
      ),
    );

    return states.size > 0;
  };

  return {
    clear,

    follow: (next) => {
      const isRunning = states.size > 0;

      target = next;
      if (!states.has(next.direction)) {
        states.set(next.direction, {
          strength: { position: 0, velocity: 0 },
          place: { position: getPlace(next), velocity: 0 },
          tilt: { position: next.tilt, velocity: 0 },
          surge: { position: 0, velocity: 0 },
          drift: 0,
        });
      }
      if (!isRunning) loop.run(step);
    },

    ebb: () => {
      target = undefined;
    },

    showAll: () => {
      clear();
      draw(
        SWIPE_DIRECTIONS.map((direction) => getStillSwipeGlow(direction, 0.8)),
      );
    },
  };
};
