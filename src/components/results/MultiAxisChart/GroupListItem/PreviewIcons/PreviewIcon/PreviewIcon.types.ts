import type { Orientation } from "@/types/orientation";

export type PreviewIconProps = Pick<
  Orientation,
  "imageUrl" | "avatar" | "color"
>;
