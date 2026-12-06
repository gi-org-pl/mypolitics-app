import { Avatar } from "@gi-org-pl/athena";

import personGlyph from "@/assets/icons/person-glyph.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import {
  AVATAR_IMAGE_FIT_CLASS_NAMES,
  AVATAR_WITHOUT_PLACEHOLDER_CLASS_NAME,
} from "@/constants/image";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { getNolanColorStyle } from "@/utils/style/getNolanColorStyle";
import { getImageKind } from "@/utils/url/getImageKind";

import type { MarkerImageProps } from "./MarkerImage.types";

// What the other side is drawn as on the map: a person - a friend - as the
// person glyph on their tint, an orientation as its image on its colour, and
// anything without an image as the plain disc.
export const MarkerImage = ({ orientation }: MarkerImageProps) => {
  const color = getSafeColor(orientation?.color);
  const className = `size-6 rounded-full border-2 border-gi-primary ${color ? "bg-(--nolan-color)" : "bg-gi-dark-gray"}`;
  const style = getNolanColorStyle(color);

  if (orientation?.type === "person") {
    return (
      <div
        data-testid="nolan-chart-comparison-image"
        className={`${className} flex items-center justify-center text-gi-primary`}
        style={style}
      >
        <span
          className={`${ICON_MASK_CLASS_NAME} size-2.5 mask-contain forced-colors:bg-[color:CanvasText]`}
          style={getIconMaskStyle(personGlyph)}
        />
      </div>
    );
  }

  return orientation?.imageUrl ? (
    <Avatar
      size="small"
      src={orientation.imageUrl}
      dataTestId="nolan-chart-comparison-image"
      className={`${className} ${AVATAR_WITHOUT_PLACEHOLDER_CLASS_NAME} ${AVATAR_IMAGE_FIT_CLASS_NAMES[getImageKind(orientation.imageUrl)]}`}
      style={style}
    />
  ) : (
    <div
      data-testid="nolan-chart-comparison-image"
      className={className}
      style={style}
    />
  );
};
