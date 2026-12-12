import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import { PREVIEW_SIZE_CLASS_NAMES } from "../../AvatarPreview.constants";
import type { AvatarPreviewSizeProps } from "./AvatarPreviewSize.types";

// The orientation's look at one size, over that size in px.
export const AvatarPreviewSize = ({
  look,
  color,
  size,
}: AvatarPreviewSizeProps) => (
  <div className="flex flex-col items-center gap-1.5">
    <span className={`flex ${PREVIEW_SIZE_CLASS_NAMES[size]}`}>
      <OrientationAvatar {...look} color={color} size="fill" />
    </span>
    <span className="text-xs leading-3.5 font-bold text-gi-primary/50">
      {size}
    </span>
  </div>
);
