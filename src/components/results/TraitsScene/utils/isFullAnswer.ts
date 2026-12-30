import type { OrientationAnswer } from "@/types/module-scene";

// Whether a question gave all the points it could.
export const isFullAnswer = ({
  points,
  maximum,
}: Pick<OrientationAnswer, "points" | "maximum">): boolean =>
  points === maximum;
