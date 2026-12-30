import type { ContributionArrowProps } from "./ContributionArrow.types";
import { getArrowShape } from "./utils/getArrowShape";
import { toPoints } from "./utils/toPoints";

const START = { x: 0, y: 0 };

// One category's straight arrow on the zoomed map, inside its SVG: the line
// in the category's colour on a white edge, and the head with a white
// outline, its tip `gap` before the arrow's end. It is drawn from its own
// start, so it grows out of the start, goes back into it, and slides when
// the start moves.
export const ContributionArrow = ({
  from,
  to,
  gap,
  color,
  isHidden = false,
  isMuted = false,
}: ContributionArrowProps) => {
  const end = { x: to.x - from.x, y: to.y - from.y };
  const { line, head } = getArrowShape(START, end, gap);
  const [, base] = line;
  const restOpacity = isMuted ? 0.25 : 1;

  return (
    <g
      data-testid="contributions-arrow"
      className="origin-[0_0] transition-[transform,opacity] duration-[var(--motion-value-duration,300ms)] ease-in-out motion-reduce:transition-none"
      style={{
        transform: `translate(${from.x}px, ${from.y}px) scale(${isHidden ? 0 : 1})`,
        opacity: isHidden ? 0 : restOpacity,
      }}
    >
      <line
        x2={base.x}
        y2={base.y}
        className="stroke-white"
        strokeWidth={7}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x2={base.x}
        y2={base.y}
        stroke={color}
        strokeWidth={3.5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <polygon
        points={toPoints(head)}
        fill={color}
        className="stroke-white"
        strokeWidth={1.5}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
};
