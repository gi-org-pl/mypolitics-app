import { PREVIEW_SIZES } from "../AvatarPreview.constants";
import { AvatarPreviewSize } from "./AvatarPreviewSize/AvatarPreviewSize";
import type { AvatarPreviewSizesProps } from "./AvatarPreviewSizes.types";

// The orientation's look at each size the app draws it, largest first.
export const AvatarPreviewSizes = ({
  look,
  color,
}: AvatarPreviewSizesProps) => (
  <div className="flex items-end gap-4">
    {PREVIEW_SIZES.map((size) => (
      <AvatarPreviewSize key={size} look={look} color={color} size={size} />
    ))}
  </div>
);
