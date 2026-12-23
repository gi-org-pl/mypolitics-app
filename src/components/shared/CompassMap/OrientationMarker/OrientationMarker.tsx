import { HATCH_CLASS_NAME } from "@/constants/hatch";
import { getPositionStyle } from "@/utils/results/compass/getPositionStyle";
import { MAP_CLIP_CLASS_NAME } from "../CompassMap.constants";
import { MarkerImage } from "./MarkerImage/MarkerImage";
import { CLAMPED_POINT_CLASS_NAME } from "./OrientationMarker.constants";
import type { OrientationMarkerProps } from "./OrientationMarker.types";

// The other side of a comparison on the map: a hatched disc - its halo - at
// its true point, clipped to the map, and its image. Drawn whole, the image
// sits in the middle of the disc. A map with several marks draws the layers
// apart: every halo first, then every image, each image where the marker
// layout put it, so no image covers another or the taker's dot. When the map
// draws this side's region, the halo is left out.
export const OrientationMarker = ({
  orientation,
  position,
  markerPosition,
  layer = "both",
  hasHalo = true,
}: OrientationMarkerProps) => {
  if (layer === "marker" || (layer === "both" && !hasHalo)) {
    return (
      <div
        data-testid="nolan-chart-comparison-marker"
        className={`${CLAMPED_POINT_CLASS_NAME} flex`}
        style={getPositionStyle(markerPosition ?? position)}
      >
        <MarkerImage orientation={orientation} />
      </div>
    );
  }

  if (!hasHalo) return null;

  return (
    <div className={MAP_CLIP_CLASS_NAME}>
      <div
        data-testid="nolan-chart-comparison"
        className={`${CLAMPED_POINT_CLASS_NAME} flex size-14 items-center justify-center rounded-full ${HATCH_CLASS_NAME}`}
        style={getPositionStyle(position)}
      >
        {layer === "both" && <MarkerImage orientation={orientation} />}
      </div>
    </div>
  );
};
