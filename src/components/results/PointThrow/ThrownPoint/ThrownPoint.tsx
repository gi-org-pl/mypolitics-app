import type { CSSProperties } from "react";

import { getSafeColor } from "@/utils/color/getSafeColor";

interface ThrownPointProps {
  color?: string;
}

// One point of an answer: a disc in the colour of who it counts for, seen
// only while it flies.
export const ThrownPoint = ({ color }: ThrownPointProps) => {
  const safeColor = getSafeColor(color);

  return (
    <span
      className={`absolute -top-2 -left-2 size-4 rounded-full border-2 border-white opacity-0 shadow ${safeColor ? "bg-(--point-color)" : "bg-gi-dark-gray"}`}
      style={
        safeColor
          ? ({ "--point-color": safeColor } as CSSProperties)
          : undefined
      }
    />
  );
};
