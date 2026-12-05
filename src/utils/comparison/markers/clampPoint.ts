import type { PixelBox, PixelPoint } from "@/types/comparison";
import { clamp } from "@/utils/number/clamp";

// The nearest point inside a box; the point itself when there is no box.
export const clampPoint = (point: PixelPoint, bounds?: PixelBox): PixelPoint =>
  bounds
    ? {
        x: clamp(point.x, bounds.left, bounds.right),
        y: clamp(point.y, bounds.top, bounds.bottom),
      }
    : point;
