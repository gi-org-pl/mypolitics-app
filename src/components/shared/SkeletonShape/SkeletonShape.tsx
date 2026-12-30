import { TONE_CLASS_NAMES } from "./SkeletonShape.constants";
import type { SkeletonShapeProps } from "./SkeletonShape.types";

// One shape of a skeleton: a quiet fill in the place of a mark, a picture, a
// chip or a button that is still on its way. Forced colours drop the fill, so
// they draw its edge.
export const SkeletonShape = ({ tone, className }: SkeletonShapeProps) => (
  <span
    className={`block shrink-0 forced-colors:border forced-colors:border-[GrayText] ${TONE_CLASS_NAMES[tone]} ${className}`}
  />
);
