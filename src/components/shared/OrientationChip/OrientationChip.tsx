import type { CSSProperties } from "react";

import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";
import {
  IMAGE_FIT_CLASS_NAMES,
  PILL_IMAGE_CLASS_NAMES,
} from "@/constants/image";
import { toAvatarRendererProps } from "@/utils/avatar/toAvatarRendererProps";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { isLightColor } from "@/utils/color/isLightColor";
import { toSingleLine } from "@/utils/text/toSingleLine";
import { getImageKind } from "@/utils/url/getImageKind";
import { useUrlFailure } from "@/utils/url/useUrlFailure";

import { LOOK_CLASS_NAMES } from "./OrientationChip.constants";
import type { OrientationChipProps } from "./OrientationChip.types";
import { OrientationChipName } from "./OrientationChipName/OrientationChipName";

export const OrientationChip = ({
  name,
  imageUrl,
  color,
  avatar,
  look = "emphasised",
  secondName,
  shortName,
}: OrientationChipProps) => {
  const displayName = toSingleLine(name);
  const { hasFailed, markFailed } = useUrlFailure(imageUrl);
  const displayImageUrl =
    look === "neutral" || hasFailed ? undefined : imageUrl;

  const displayAvatar = look === "neutral" ? undefined : avatar;

  if (!displayName && !displayImageUrl && !displayAvatar) return null;

  const safeColor = look === "emphasised" ? getSafeColor(color) : undefined;
  const isLight = isLightColor(safeColor);
  const fillClassName = safeColor ? "bg-(--chip-color)" : "bg-gi-dark-gray";
  const imageKind = getImageKind(displayImageUrl);

  return (
    <div
      data-testid="orientation-chip"
      data-look={look}
      className={`flex h-8 w-full min-w-0 items-center justify-center gap-2 rounded-lg px-4 ${isLight ? "text-gi-primary" : LOOK_CLASS_NAMES[look]} ${look === "emphasised" ? fillClassName : ""}`}
      style={
        safeColor ? ({ "--chip-color": safeColor } as CSSProperties) : undefined
      }
    >
      {displayAvatar && (
        <span
          data-testid="orientation-chip-avatar"
          className={`-ml-2 flex shrink-0 ${look === "quiet" ? "opacity-40 grayscale" : ""}`}
        >
          <AvatarRenderer
            {...toAvatarRendererProps(displayAvatar)}
            color={color}
            size={28}
          />
        </span>
      )}
      {!displayAvatar && displayImageUrl && (
        <img
          data-testid="orientation-chip-image"
          onError={markFailed}
          src={displayImageUrl}
          alt=""
          className={`${PILL_IMAGE_CLASS_NAMES[imageKind]} shrink-0 ${IMAGE_FIT_CLASS_NAMES[imageKind]} ${look === "quiet" ? "opacity-20 brightness-0" : ""} ${isLight && imageKind === "glyph" ? "brightness-0" : ""}`}
        />
      )}
      {displayName && (
        <OrientationChipName
          name={displayName}
          secondName={toSingleLine(secondName)}
          shortName={toSingleLine(shortName)}
        />
      )}
    </div>
  );
};
