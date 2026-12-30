import { POINT_FLIGHT_DURATION_MS } from "@/constants/motion";

import { FLIGHT_GAP_MS } from "../PointThrow.constants";
import type { Toss } from "../PointThrow.types";

interface TossedPoint {
  key: string;
  to: Element;
  color?: string;
  timing: KeyframeAnimationOptions;
}

// Every single point of an answer: as many for each target, the points of one
// target one after the other and the targets at the same time.
export const toPoints = (toss: Toss | null): TossedPoint[] =>
  (toss?.targets ?? []).flatMap(({ to, color }, target) =>
    to
      ? Array.from({ length: toss?.count ?? 0 }, (_, index) => ({
          key: `${toss?.id}-${target}-${index}`,
          to,
          color,
          timing: {
            duration: POINT_FLIGHT_DURATION_MS,
            delay: index * FLIGHT_GAP_MS,
            easing: "ease-in-out",
          },
        }))
      : [],
  );
