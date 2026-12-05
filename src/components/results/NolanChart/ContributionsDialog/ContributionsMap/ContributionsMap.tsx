import { useLingui } from "@lingui/react/macro";
import type { CSSProperties } from "react";

import type { CompassMapQuadrants } from "@/components/shared/CompassMap/CompassMap.types";
import type {
  CompassPlanePoint,
  CompassZoomWindow,
  ResolvedCategoryArrow,
} from "@/types/results";
import { getSafeColor } from "@/utils/color/getSafeColor";

import { getArrowShape } from "./utils/getArrowShape";
import { toWindowPoint, WINDOW_VIEW_SIZE } from "./utils/toWindowPoint";

interface ContributionsMapProps {
  zoomWindow: CompassZoomWindow;
  arrows: ResolvedCategoryArrow[];
  position: CompassPlanePoint; // the result, where the dot is drawn
  quadrants?: CompassMapQuadrants;
  description: string; // what the map shows, for those who cannot see it
}

// How far beyond the drawing the quadrants and the axis lines reach, so that
// they always fill it.
const FAR = 1000;
// Where an arrow ends at the dot (within this distance, in percentages of
// the map's side), its head stops this far before the dot's centre; where
// the next arrow starts, a little before it.
const AT_DOT_DISTANCE = 4;
const DOT_GAP = 4.5;
const JUNCTION_GAP = 1.2;
// How far a badge sits beside the middle of its arrow.
const BADGE_OFFSET = 5;

const toPercent = (value: number): string => `${value}%`;

const toPoints = (points: CompassPlanePoint[]): string =>
  points.map(({ x, y }) => `${x},${y}`).join(" ");

// The map of a result zoomed to how its answers built the position: the
// quadrants in pale tints of their colours, the axis lines, one straight
// arrow per category that moved the position, in the category's colour and
// numbered, the start ring at the centre and the dot of the result. The
// zoom window says which part of the map is shown and how much it is
// magnified; the magnification is written in a corner. The map is one image
// with the description it is given.
export const ContributionsMap = ({
  zoomWindow,
  arrows,
  position,
  quadrants,
  description,
}: ContributionsMapProps) => {
  const { t } = useLingui();
  const origin = toWindowPoint({ x: 0, y: 0 }, zoomWindow);
  const dot = toWindowPoint(position, zoomWindow);
  const shown = arrows.filter(({ kind }) => kind === "arrow");
  const scale = zoomWindow.scale.toFixed(1);
  const quadrantFill = (key: keyof CompassMapQuadrants): string =>
    getSafeColor(quadrants?.[key]?.color) ?? "var(--gi-dark-gray)";
  const quadrantRect = (
    key: keyof CompassMapQuadrants,
    x: number,
    y: number,
  ) => (
    <rect
      key={key}
      x={Math.min(origin.x, x)}
      y={Math.min(origin.y, y)}
      width={Math.abs(x - origin.x)}
      height={Math.abs(y - origin.y)}
      fill={quadrantFill(key)}
      fillOpacity={0.1}
    />
  );

  return (
    <div
      data-testid="contributions-map"
      role="img"
      aria-label={description}
      className="relative aspect-square w-full min-w-0 overflow-hidden rounded-xl bg-white"
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${WINDOW_VIEW_SIZE} ${WINDOW_VIEW_SIZE}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
      >
        {quadrantRect("topLeft", -FAR, -FAR)}
        {quadrantRect("topRight", FAR, -FAR)}
        {quadrantRect("bottomLeft", -FAR, FAR)}
        {quadrantRect("bottomRight", FAR, FAR)}
        <line
          x1={origin.x}
          y1={-FAR}
          x2={origin.x}
          y2={FAR}
          className="stroke-gi-dark-ash"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1={-FAR}
          y1={origin.y}
          x2={FAR}
          y2={origin.y}
          className="stroke-gi-dark-ash"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
        {shown.map((arrow, index) => {
          const from = toWindowPoint(arrow.from, zoomWindow);
          const to = toWindowPoint(arrow.to, zoomWindow);
          const atDot =
            Math.hypot(to.x - dot.x, to.y - dot.y) < AT_DOT_DISTANCE;
          const gap = atDot
            ? DOT_GAP
            : index < shown.length - 1
              ? JUNCTION_GAP
              : 0;
          const { line, head } = getArrowShape(from, to, gap);
          const [start, end] = line;

          return (
            <g key={arrow.categoryId} data-testid="contributions-arrow">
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
                stroke={arrow.color}
                strokeWidth={3.5}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <polygon
                points={toPoints(head)}
                fill={arrow.color}
                className="stroke-white"
                strokeWidth={1.5}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          );
        })}
        <circle
          cx={origin.x}
          cy={origin.y}
          r={1.6}
          className="fill-white stroke-gi-primary"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {shown.map((arrow) => {
        const from = toWindowPoint(arrow.from, zoomWindow);
        const to = toWindowPoint(arrow.to, zoomWindow);
        const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
        const style = {
          left: toPercent(
            (from.x + to.x) / 2 - ((to.y - from.y) / length) * BADGE_OFFSET,
          ),
          top: toPercent(
            (from.y + to.y) / 2 + ((to.x - from.x) / length) * BADGE_OFFSET,
          ),
          backgroundColor: arrow.color,
        } as CSSProperties;

        return (
          <span
            key={arrow.categoryId}
            aria-hidden="true"
            data-testid="contributions-arrow-number"
            className="absolute flex size-5 -translate-1/2 items-center justify-center rounded-full text-[11px] leading-none font-bold text-white ring-[1.5px] ring-white"
            style={style}
          >
            {arrow.number}
          </span>
        );
      })}
      <span
        aria-hidden="true"
        data-testid="contributions-dot"
        className="absolute size-6 -translate-1/2 rounded-full border-2 border-gi-primary bg-gi-light-primary"
        style={{ left: toPercent(dot.x), top: toPercent(dot.y) }}
      />
      <span
        data-testid="contributions-scale"
        className="absolute top-2 right-2 rounded-xl bg-gi-ash px-2 py-0.5 text-xs leading-4 font-bold text-gi-primary"
      >
        {t`×${scale}`}
      </span>
      <div className="pointer-events-none absolute inset-0 rounded-xl border-2 border-gi-dark-ash" />
    </div>
  );
};
