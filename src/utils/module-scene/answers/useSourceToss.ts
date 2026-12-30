import { type RefObject, useEffect, useState } from "react";

import type { Toss } from "@/components/results/PointThrow/PointThrow.types";
import {
  MAX_THROWN_DISCS,
  THROWN_ANSWERS,
  TOSS_PACE_MS,
  TOSS_START_MS,
} from "@/constants/module-scene";
import {
  MOTION_DURATION_MS,
  POINT_FLIGHT_DURATION_MS,
} from "@/constants/motion";
import type { OrientationAnswer } from "@/types/module-scene";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

interface SourceTossOptions {
  picked: string; // what the answers count for; another one plays again
  answers: readonly OrientationAnswer[]; // in the order of their places in the picture
  listRef: RefObject<HTMLElement | null>; // where the answers are listed
  getTarget: (place: number) => Element | null;
  color?: string;
}

interface Play {
  picked: string;
  tosses: Toss[];
  landed: number; // how many of the thrown answers are in the picture
  isSettled: boolean;
}

export interface SourceToss {
  tosses: Toss[]; // all of them, so that a new one cuts none in the air
  hasLanded: (place: number) => boolean; // whether the picture has the points of the answer
  progress: number; // how much of all the points the picture has, from 0 to 1
  isSettled: boolean; // the picture stopped moving
}

// The points of the answers come into the picture they make: the first ones
// that gave something are thrown one after another, and the rest is there
// with the last of them. An answer that is not on the screen throws no disc
// and its points still come. All is there at once where nothing may move.
export const useSourceToss = ({
  picked,
  answers,
  listRef,
  getTarget,
  color,
}: SourceTossOptions): SourceToss => {
  const isMotionReduced = useIsMotionReduced();
  const [play, setPlay] = useState<Play | null>(null);
  const thrown = answers
    .map(({ questionId, points }, place) => ({ questionId, points, place }))
    .filter(({ points }) => points > 0)
    .slice(0, THROWN_ANSWERS);

  useEffect(() => {
    if (isMotionReduced) return;

    let current: Play = { picked, tosses: [], landed: 0, isSettled: false };
    const advance = (change: Partial<Play>) => {
      current = { ...current, ...change };
      setPlay(current);
    };
    const timers = thrown.flatMap(({ questionId, points, place }, index) => {
      const startMs = TOSS_START_MS + index * TOSS_PACE_MS;

      return [
        setTimeout(() => {
          const from = listRef.current?.querySelector(
            `[data-effect-of="${CSS.escape(questionId)}"]`,
          );

          if (from)
            advance({
              tosses: [
                ...current.tosses,
                {
                  id: index,
                  from,
                  count: Math.min(Math.ceil(points), MAX_THROWN_DISCS),
                  targets: [{ to: getTarget(place), color }],
                },
              ],
            });
        }, startMs),
        setTimeout(
          () => advance({ landed: index + 1 }),
          startMs + POINT_FLIGHT_DURATION_MS,
        ),
      ];
    });
    const lastLandingMs =
      thrown.length > 0
        ? TOSS_START_MS +
          (thrown.length - 1) * TOSS_PACE_MS +
          POINT_FLIGHT_DURATION_MS
        : TOSS_START_MS;

    if (thrown.length === 0)
      timers.push(setTimeout(() => advance({ landed: 1 }), lastLandingMs));

    timers.push(
      setTimeout(
        () => advance({ isSettled: true }),
        lastLandingMs + MOTION_DURATION_MS,
      ),
    );

    return () => timers.forEach(clearTimeout);
    // The answers of a saved result do not change, and their list is new on
    // every render, so a throw starts again only for another pick.
  }, [picked, isMotionReduced]);

  const now = play?.picked === picked ? play : null;
  const landed = now?.landed ?? 0;
  const isComplete = isMotionReduced || landed >= Math.max(thrown.length, 1);

  return {
    tosses: now?.tosses ?? [],
    hasLanded: (place) =>
      isComplete ||
      thrown.slice(0, landed).some((answer) => answer.place === place),
    progress: isComplete ? 1 : landed / Math.max(thrown.length, 1),
    isSettled: isMotionReduced || Boolean(now?.isSettled),
  };
};
