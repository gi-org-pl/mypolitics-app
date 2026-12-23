import { getPositionStyle } from "@/utils/results/compass/getPositionStyle";
import {
  MAP_CLIP_CLASS_NAME,
  MAP_POINT_CLASS_NAME,
} from "../CompassMap.constants";
import type { CompassMapPoint, MapLayer } from "../CompassMap.types";

interface TakerDotProps {
  position: CompassMapPoint; // the true point: the halo stands here
  dotPosition?: CompassMapPoint; // where the dot is drawn, when the marker layout moved it. Absent = the true point
  isOnDarkFill?: boolean; // a white ring keeps the dot apart from a dark quadrant
  layer?: MapLayer; // both = the halo and the dot. Default both
  hasHalo?: boolean; // false when the map draws the region of the result in its place
}

export const TakerDot = ({
  position,
  dotPosition,
  isOnDarkFill = false,
  hasHalo = true,
  layer = "both",
}: TakerDotProps) => {
  const style = getPositionStyle(position);
  const dotStyle = getPositionStyle(dotPosition ?? position);

  return (
    <>
      {hasHalo && layer !== "marker" && (
        <div className={MAP_CLIP_CLASS_NAME}>
          <div
            data-testid="nolan-chart-halo"
            className={`${MAP_POINT_CLASS_NAME} size-14 bg-gi-primary/25`}
            style={style}
          />
        </div>
      )}
      {layer !== "halo" && (
        <div
          data-testid="nolan-chart-dot"
          className={`${MAP_POINT_CLASS_NAME} size-6 border-2 border-gi-primary bg-gi-light-primary ${isOnDarkFill ? "ring-2 ring-white" : ""}`}
          style={dotStyle}
        />
      )}
    </>
  );
};
