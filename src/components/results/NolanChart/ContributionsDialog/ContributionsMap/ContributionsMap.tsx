import { useLingui } from "@lingui/react/macro";

import { ContributionArrow } from "./ContributionArrow/ContributionArrow";
import {
  BEYOND_THE_DRAWING,
  QUADRANT_CORNERS,
  WINDOW_VIEW_SIZE,
} from "./ContributionsMap.constants";
import type { ContributionsMapProps } from "./ContributionsMap.types";
import { MapQuadrant } from "./MapQuadrant/MapQuadrant";
import { MapRegion } from "./MapRegion/MapRegion";
import { getArrowGap } from "./utils/getArrowGap";
import { getBadgePosition } from "./utils/getBadgePosition";
import { getQuadrantFill } from "./utils/getQuadrantFill";
import { toPercent } from "./utils/toPercent";
import { toWindowPoint } from "./utils/toWindowPoint";

// The map of a result zoomed to how its answers built the position: the
// quadrants in pale tints of their colours, the uncertainty region of the
// result when it has one, the axis lines, one straight
// arrow per category that moved the position, in the category's colour and
// numbered, the start ring at the centre and the dot of the result. The
// zoom window says which part of the map is shown and how much it is
// magnified; the magnification is written in a corner, under the dot when
// they meet. The map is one image with the description it is given.
export const ContributionsMap = ({
  zoomWindow,
  arrows,
  position,
  quadrants,
  description,
  region,
}: ContributionsMapProps) => {
  const { t } = useLingui();
  const origin = toWindowPoint({ x: 0, y: 0 }, zoomWindow);
  const dot = toWindowPoint(position, zoomWindow);
  const shown = arrows
    .filter(({ kind }) => kind === "arrow")
    .map((arrow) => ({
      arrow,
      from: toWindowPoint(arrow.from, zoomWindow),
      to: toWindowPoint(arrow.to, zoomWindow),
    }));
  const scale = zoomWindow.scale.toFixed(1);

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
        {QUADRANT_CORNERS.map(([key, corner]) => (
          <MapQuadrant
            key={key}
            origin={origin}
            corner={corner}
            color={getQuadrantFill(quadrants, key)}
          />
        ))}
        {region && <MapRegion region={region} zoomWindow={zoomWindow} />}
        <line
          x1={origin.x}
          y1={-BEYOND_THE_DRAWING}
          x2={origin.x}
          y2={BEYOND_THE_DRAWING}
          className="stroke-gi-dark-ash"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1={-BEYOND_THE_DRAWING}
          y1={origin.y}
          x2={BEYOND_THE_DRAWING}
          y2={origin.y}
          className="stroke-gi-dark-ash"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
        {shown.map(({ arrow, from, to }, index) => (
          <ContributionArrow
            key={arrow.categoryId}
            from={from}
            to={to}
            gap={getArrowGap(to, dot, index === shown.length - 1)}
            color={arrow.color}
          />
        ))}
        <circle
          cx={origin.x}
          cy={origin.y}
          r={1.6}
          className="fill-white stroke-gi-primary"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {shown.map(({ arrow, from, to }) => {
        const badge = getBadgePosition(from, to);

        return (
          <span
            key={arrow.categoryId}
            aria-hidden="true"
            data-testid="contributions-arrow-number"
            className="absolute flex size-5 -translate-1/2 items-center justify-center rounded-full text-[11px] leading-none font-bold text-white ring-[1.5px] ring-white"
            style={{
              left: toPercent(badge.x),
              top: toPercent(badge.y),
              backgroundColor: arrow.color,
            }}
          >
            {arrow.number}
          </span>
        );
      })}
      <span
        data-testid="contributions-scale"
        className="absolute top-2 right-2 rounded-xl bg-gi-ash px-2 py-0.5 text-xs leading-4 font-bold text-gi-primary"
      >
        {t`×${scale}`}
      </span>
      <span
        aria-hidden="true"
        data-testid="contributions-dot"
        className="absolute size-6 -translate-1/2 rounded-full border-2 border-gi-primary bg-gi-light-primary"
        style={{ left: toPercent(dot.x), top: toPercent(dot.y) }}
      />
      <div className="pointer-events-none absolute inset-0 rounded-xl border-2 border-gi-dark-ash" />
    </div>
  );
};
