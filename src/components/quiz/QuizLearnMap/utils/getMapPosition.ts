import type {
  CompassMapPoint,
  CompassMapPosition,
} from "@/components/shared/CompassMap/CompassMap.types";

// The dot of the map at a point of the centre level: the quadrant by the
// signs of its coordinates. At the centre level no quadrant is filled.
export const getMapPosition = ({
  x,
  y,
}: CompassMapPoint): CompassMapPosition => ({
  x,
  y,
  level: "centre",
  quadrant:
    x < 0
      ? y < 0
        ? "bottomLeft"
        : "topLeft"
      : y < 0
        ? "bottomRight"
        : "topRight",
});
