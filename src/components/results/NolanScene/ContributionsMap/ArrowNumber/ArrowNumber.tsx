import { CategoryNumber } from "@/components/results/CategoryNumber/CategoryNumber";
import type { CompassPlanePoint, ResolvedCategoryArrow } from "@/types/results";

import { getBadgePosition } from "../utils/getBadgePosition";
import { toPercent } from "../utils/toPercent";

interface ArrowNumberProps {
  arrow: ResolvedCategoryArrow;
  from: CompassPlanePoint; // in percentages of the map's side
  to: CompassPlanePoint;
  isHidden: boolean;
  isMuted: boolean; // another category is the picked one
}

// The number of a category beside its arrow. It moves with the arrow, and
// comes and goes with it.
export const ArrowNumber = ({
  arrow,
  from,
  to,
  isHidden,
  isMuted,
}: ArrowNumberProps) => {
  const place = getBadgePosition(from, to);
  const restClassName = isMuted ? "opacity-25" : "";

  return (
    <span
      data-testid="contributions-arrow-number"
      className={`absolute -translate-1/2 rounded-full ring-[1.5px] ring-white transition-[left,top,scale,opacity] duration-[var(--motion-value-duration,300ms)] ease-in-out motion-reduce:transition-none ${isHidden ? "scale-0 opacity-0" : restClassName}`}
      style={{ left: toPercent(place.x), top: toPercent(place.y) }}
    >
      <CategoryNumber number={arrow.number} color={arrow.color} />
    </span>
  );
};
