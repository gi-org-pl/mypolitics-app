import type { Orientation } from "@/types/orientation";

export type OrientationAvatarSize =
  | "small"
  | "pill"
  | "regular"
  | "large"
  | "portrait"
  | "hero"
  | "example"
  | "card"
  | "thumbnail"
  | "smallThumbnail"
  | "band"
  | "sample"
  | "fill";

export interface OrientationAvatarProps
  extends Pick<Orientation, "imageUrl" | "color" | "avatar"> {
  size?: OrientationAvatarSize; // small: beside a name in a list. regular: beside the name of a side
  isLazy?: boolean; // the image waits until it comes near the window (rows of many avatars)
}
