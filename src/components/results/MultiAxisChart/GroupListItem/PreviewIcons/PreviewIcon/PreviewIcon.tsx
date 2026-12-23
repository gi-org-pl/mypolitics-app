import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { IMAGE_FIT_CLASS_NAMES } from "@/constants/image";
import { getImageKind } from "@/utils/url/getImageKind";
import { useUrlFailure } from "@/utils/url/useUrlFailure";

import type { PreviewIconProps } from "./PreviewIcon.types";

// The icon of a pole as a preview: what stands on the cap of its bar, at half
// the size. The image is laid out in the 32 px of a cap and drawn at half
// scale, so a glyph keeps the share of the disc it has on the cap instead of
// filling it. An avatar is drawn as it is, on its own disc. An icon that
// fails to load is left out, as an orientation without an icon is.
export const PreviewIcon = ({ imageUrl, avatar, color }: PreviewIconProps) => {
  const { hasFailed, markFailed } = useUrlFailure(imageUrl);

  if (avatar) {
    return (
      <span className="-ml-1 flex size-4 shrink-0">
        <OrientationAvatar avatar={avatar} color={color} size="fill" />
      </span>
    );
  }

  return !imageUrl || hasFailed ? null : (
    <span className="-ml-1 flex size-4 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-gi-ash ring-inset">
      <img
        src={imageUrl}
        alt=""
        className={`size-8 max-w-none shrink-0 origin-top-left scale-50 opacity-40 brightness-0 ${IMAGE_FIT_CLASS_NAMES[getImageKind(imageUrl)]}`}
        onError={markFailed}
      />
    </span>
  );
};
