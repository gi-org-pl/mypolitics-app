import { useEffect, useRef } from "react";

import { isMotionReduced } from "@/utils/motion/isMotionReduced";

import type { PointThrowProps } from "./PointThrow.types";
import { ThrownPoint } from "./ThrownPoint/ThrownPoint";
import { getFlight } from "./utils/getFlight";
import { toPoints } from "./utils/toPoints";

// The points of an answer on their way to what they count for: discs in its
// colour that fly from one element to others over whatever this layer lies
// on. They only show what the values do anyway, so they are hidden from
// assistive technology, and nothing flies where nothing may move.
export const PointThrow = ({ toss }: PointThrowProps) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const points = toPoints(toss);

  useEffect(() => {
    const layer = layerRef.current;

    if (!toss || !layer || isMotionReduced()) return;

    const from = toss.from.getBoundingClientRect();
    const layerBox = layer.getBoundingClientRect();

    toPoints(toss).forEach(({ to, timing }, index) => {
      const flight = getFlight(from, to.getBoundingClientRect(), layerBox);

      layer.children[index]?.animate?.(flight, timing);
    });
  }, [toss]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      data-testid="point-throw"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {points.map(({ key, color }) => (
        <ThrownPoint key={key} color={color} />
      ))}
    </div>
  );
};
