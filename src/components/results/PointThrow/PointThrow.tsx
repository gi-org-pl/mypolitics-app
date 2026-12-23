import { type CSSProperties, useEffect, useRef } from "react";

import { getSafeColor } from "@/utils/color/getSafeColor";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

import { FLIGHT_GAP_MS, FLIGHT_MS } from "./PointThrow.constants";
import type { PointThrowProps } from "./PointThrow.types";
import { getFlight } from "./utils/getFlight";

// The points of an answer on their way to what they count for: discs in its
// colour that fly from one element to another over whatever this layer lies
// on. They only show what the values do anyway, so they are hidden from
// assistive technology, and nothing flies where nothing may move.
export const PointThrow = ({ toss }: PointThrowProps) => {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;

    if (!toss || !layer || isMotionReduced()) return;

    const flight = getFlight(
      toss.from.getBoundingClientRect(),
      toss.to.getBoundingClientRect(),
      layer.getBoundingClientRect(),
    );

    [...layer.children].forEach((point, index) => {
      point.animate?.(flight, {
        duration: FLIGHT_MS,
        delay: index * FLIGHT_GAP_MS,
        easing: "ease-in-out",
      });
    });
  }, [toss]);

  const color = getSafeColor(toss?.color);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      data-testid="point-throw"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {Array.from({ length: toss?.count ?? 0 }, (_, index) => (
        <span
          key={`${toss?.id}-${index}`}
          className={`absolute -top-2 -left-2 size-4 rounded-full border-2 border-white opacity-0 shadow ${color ? "bg-(--point-color)" : "bg-gi-dark-gray"}`}
          style={
            color ? ({ "--point-color": color } as CSSProperties) : undefined
          }
        />
      ))}
    </div>
  );
};
