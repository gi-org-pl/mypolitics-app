import { useMemo, useState } from "react";

import {
  MOTION_AMBIENT_DURATION_MS,
  MOTION_DURATION_MS,
} from "@/constants/motion";
import type { CompassPlanePoint } from "@/types/results";
import { getPaceStyle } from "@/utils/module-scene/getPaceStyle";
import { useArrival } from "@/utils/module-scene/useArrival";
import { useSceneValue } from "@/utils/module-scene/useSceneValue";

const CENTRE: CompassPlanePoint = { x: 0, y: 0 };

// The point of the scene. It arrives at the person's own result from the
// middle of the map, and returns there at the same slow pace; under a finger
// it follows at once, and after a press it takes the step of a click.
export const useScenePoint = (own: CompassPlanePoint = CENTRE) => {
  const [moved, move] = useSceneValue<CompassPlanePoint | null>(null);
  const [isHeld, setIsHeld] = useState(false);
  const hasArrived = useArrival();
  const isMoved = moved !== null;
  const pace = isHeld
    ? 0
    : isMoved
      ? MOTION_DURATION_MS
      : MOTION_AMBIENT_DURATION_MS;

  return {
    point: moved ?? (hasArrived ? own : CENTRE),
    isMoved,
    isAtOwn: !isMoved && hasArrived,
    move,
    setIsHeld,
    paceStyle: useMemo(() => getPaceStyle(pace), [pace]),
  };
};
