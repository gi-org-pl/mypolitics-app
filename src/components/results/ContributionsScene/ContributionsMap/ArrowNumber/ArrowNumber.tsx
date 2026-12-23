import type { CompassPlanePoint, ResolvedCategoryArrow } from "@/types/results";

import { CategoryNumber } from "../../CategoryNumber/CategoryNumber";
import { getBadgePosition } from "../utils/getBadgePosition";
import { toPercent } from "../utils/toPercent";

interface ArrowNumberProps {
  arrow: ResolvedCategoryArrow;
  from: CompassPlanePoint; // in percentages of the map's side
  to: CompassPlanePoint;
  isHidden: boolean;
}

// The number of a category beside its arrow. It moves with the arrow, and
// comes and goes with it.
export const ArrowNumber = ({
  arrow,
  from,
  to,
  isHidden,
}: ArrowNumberProps) => {
  const place = getBadgePosition(from, to);

  return (
    <span
      data-testid="contributions-arrow-number"
      className={`absolute -translate-1/2 rounded-full ring-[1.5px] ring-white transition-[left,top,scale,opacity] duration-[var(--motion-value-duration,300ms)] ease-in-out motion-reduce:transition-none ${isHidden ? "scale-0 opacity-0" : ""}`}
      style={{ left: toPercent(place.x), top: toPercent(place.y) }}
    >
      <CategoryNumber arrow={arrow} />
    </span>
  );
};
