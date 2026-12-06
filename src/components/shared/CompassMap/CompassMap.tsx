import { getSafeColor } from "@/utils/color/getSafeColor";
import { isDarkFill } from "@/utils/color/isDarkFill";
import { MIN_REGION_POINTS } from "./CompassMap.constants";
import type { CompassMapProps } from "./CompassMap.types";
import { CompassMapRegion } from "./CompassMapRegion/CompassMapRegion";
import { CompassMapTrail } from "./CompassMapTrail/CompassMapTrail";
import { OrientationMarker } from "./OrientationMarker/OrientationMarker";
import { QuadrantGrid } from "./QuadrantGrid/QuadrantGrid";
import { TakerDot } from "./TakerDot/TakerDot";
import { getMarkerPositions } from "./utils/getMarkerPositions";
import { getSideRegion } from "./utils/getSideRegion";

// The square map of a compass: four quadrants, the one the taker stands in
// filled when the position is moderate or extreme, the route travelled so
// far as a dotted line, the uncertainty regions - of every other side of a
// comparison that has one, in its colour, and the taker's, outlined when
// there are others - then every halo - the taker's and the hatched disc of
// each other side at its true point, each left out where its region is
// drawn - and
// above all of them the taker's dot and the mark of every other side. The dot
// and the marks are placed by the marker layout, so none covers another; the
// halos stay on the true points and may overlap. On a filled quadrant that is
// dark, or has no colour of its own, the dot gets a white ring. It is as wide
// as its parent and always square. Nothing on it can be pressed, hovered or
// focused.
//
// With a description the map is one image. Without one it has no role and no
// name of its own, and the parent describes it.
export const CompassMap = ({
  quadrants,
  position,
  trail,
  region,
  otherOrientation,
  otherPosition,
  others,
  description,
}: CompassMapProps) => {
  const filledQuadrant =
    position && position.level !== "centre" ? position.quadrant : null;
  const sides =
    others ??
    (otherPosition
      ? [{ orientation: otherOrientation, position: otherPosition }]
      : []);
  const points = [
    ...(position ? [position] : []),
    ...sides.map((side) => side.position),
  ];
  // Alone, the taker's dot stands exactly on its point.
  const marks = sides.length > 0 ? getMarkerPositions(points) : points;
  const sideMarks = position ? marks.slice(1) : marks;
  const isOnDarkFill =
    filledQuadrant !== null &&
    isDarkFill(getSafeColor(quadrants?.[filledQuadrant]?.color));
  const hasRegion = Boolean(
    position && region && region.length >= MIN_REGION_POINTS,
  );
  const sideRegions = sides.map(getSideRegion);

  return (
    <div
      data-testid="nolan-chart-map"
      role={description ? "img" : undefined}
      aria-label={description || undefined}
      className="relative aspect-square w-full min-w-0 rounded-xl bg-white"
    >
      <QuadrantGrid quadrants={quadrants} filledQuadrant={filledQuadrant} />
      <CompassMapTrail trail={trail} />
      {sideRegions.map(
        (sideRegion, index) =>
          sideRegion && (
            <CompassMapRegion
              key={sides[index].orientation?.id ?? index}
              region={sideRegion.region}
              color={sideRegion.color}
            />
          ),
      )}
      {hasRegion && region && (
        <CompassMapRegion region={region} isOutlined={sides.length > 0} />
      )}
      {position && (
        <TakerDot
          position={position}
          isOnDarkFill={isOnDarkFill}
          hasHalo={!hasRegion}
          layer="halo"
        />
      )}
      {sides.map((side, index) => (
        <OrientationMarker
          key={side.orientation?.id ?? index}
          orientation={side.orientation}
          position={side.position}
          layer="halo"
          hasHalo={sideRegions[index] === null}
        />
      ))}
      {position && (
        <TakerDot
          position={position}
          dotPosition={marks[0]}
          isOnDarkFill={isOnDarkFill}
          layer="marker"
        />
      )}
      {sides.map((side, index) => (
        <OrientationMarker
          key={side.orientation?.id ?? index}
          orientation={side.orientation}
          position={side.position}
          markerPosition={sideMarks[index]}
          layer="marker"
        />
      ))}
    </div>
  );
};
