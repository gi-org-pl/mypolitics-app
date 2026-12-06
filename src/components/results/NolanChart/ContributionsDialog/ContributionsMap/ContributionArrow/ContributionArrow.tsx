import type { ContributionArrowProps } from "./ContributionArrow.types";
import { getArrowShape } from "./utils/getArrowShape";
import { toPoints } from "./utils/toPoints";

// One category's straight arrow on the zoomed map, inside its SVG: the line
// in the category's colour on a white edge, and the head with a white
// outline, its tip `gap` before the arrow's end.
export const ContributionArrow = ({
  from,
  to,
  gap,
  color,
}: ContributionArrowProps) => {
  const { line, head } = getArrowShape(from, to, gap);
  const [start, end] = line;

  return (
    <g data-testid="contributions-arrow">
      <line
        x1={start.x}
        y1={start.y}
        x2={end.x}
        y2={end.y}
        className="stroke-white"
        strokeWidth={7}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={start.x}
        y1={start.y}
        x2={end.x}
        y2={end.y}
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
