import type { CSSProperties } from "react";

import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";
import { IMAGE_FIT_CLASS_NAMES } from "@/constants/image";
import { toAvatarRendererProps } from "@/utils/avatar/toAvatarRendererProps";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { getImageKind } from "@/utils/url/getImageKind";
import { useUrlFailure } from "@/utils/url/useUrlFailure";

import { AVATAR_SIZE_CLASS_NAMES } from "./OrientationAvatar.constants";
import type { OrientationAvatarProps } from "./OrientationAvatar.types";

// The mark of an orientation beside its name: its avatar, drawn from its
// avatar keys, or else a disc in its colour with its image on it. It is
// decoration - the name beside it says who it is. An image that fails to
// load leaves the disc alone, and an orientation with no colour gets the
// grey one a bar has. A lazy one is fetched and decoded only when it comes
// near the window, so rows of many avatars far down a page cost nothing up
// front; the disc keeps its size meanwhile, so nothing moves.
export const OrientationAvatar = ({
  imageUrl,
  color,
  avatar,
  size = "small",
  isLazy = false,
}: OrientationAvatarProps) => {
  const { hasFailed, markFailed } = useUrlFailure(imageUrl);
  const safeColor = getSafeColor(color);

  if (avatar) {
    return (
      <span
        data-testid="orientation-avatar"
        className={`flex shrink-0 ${AVATAR_SIZE_CLASS_NAMES[size]}`}
      >
        <AvatarRenderer
          {...toAvatarRendererProps(avatar)}
          color={color}
          size="fill"
        />
      </span>
    );
  }

  return (
    <span
      data-testid="orientation-avatar"
      className={`flex shrink-0 overflow-hidden rounded-full ${AVATAR_SIZE_CLASS_NAMES[size]} ${safeColor ? "bg-(--avatar-color)" : "bg-gi-dark-gray"}`}
      style={
        safeColor
          ? ({ "--avatar-color": safeColor } as CSSProperties)
          : undefined
      }
    >
      {imageUrl && !hasFailed && (
        <img
          src={imageUrl}
          alt=""
          loading={isLazy ? "lazy" : undefined}
          decoding={isLazy ? "async" : undefined}
          className={`size-full ${IMAGE_FIT_CLASS_NAMES[getImageKind(imageUrl)]}`}
          onError={markFailed}
        />
      )}
    </span>
  );
};
