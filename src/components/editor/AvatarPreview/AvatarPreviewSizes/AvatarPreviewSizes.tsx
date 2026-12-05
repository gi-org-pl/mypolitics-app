import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";

import { PREVIEW_SIZES } from "../AvatarPreview.constants";
import type { AvatarPreviewSizesProps } from "./AvatarPreviewSizes.types";

// The avatar at each size the app draws it, largest first, each over its
// size in px.
export const AvatarPreviewSizes = ({
  config,
  color,
}: AvatarPreviewSizesProps) => (
  <div className="flex items-end gap-4">
    {PREVIEW_SIZES.map((size) => (
      <div key={size} className="flex flex-col items-center gap-1.5">
        <AvatarRenderer config={config} color={color} size={size} />
        <span className="text-xs leading-3.5 font-bold text-gi-primary/50">
          {size}
        </span>
      </div>
    ))}
  </div>
);
