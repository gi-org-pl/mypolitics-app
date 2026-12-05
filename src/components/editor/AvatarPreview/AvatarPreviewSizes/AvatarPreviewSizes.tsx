import { PREVIEW_SIZES } from "../AvatarPreview.constants";
import { AvatarPreviewSize } from "./AvatarPreviewSize/AvatarPreviewSize";
import type { AvatarPreviewSizesProps } from "./AvatarPreviewSizes.types";

// The avatar at each size the app draws it, largest first.
export const AvatarPreviewSizes = ({
  config,
  color,
}: AvatarPreviewSizesProps) => (
  <div className="flex items-end gap-4">
    {PREVIEW_SIZES.map((size) => (
      <AvatarPreviewSize key={size} config={config} color={color} size={size} />
    ))}
  </div>
);
