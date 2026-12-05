import type { CSSProperties } from "react";

import { AVATAR_RENDERER_SIZE_CLASS_NAMES } from "./AvatarRenderer.constants";
import type { AvatarRendererProps } from "./AvatarRenderer.types";
import { useAvatarDrawing } from "./utils/useAvatarDrawing";

// An orientation's avatar drawn from its keys, sharp at every size from one
// drawing. The disc in the orientation colour shows at once; the drawing
// follows when its style's library is loaded. The drawing is our own markup
// shown as an image - no SVG from outside is ever drawn.
export const AvatarRenderer = ({
  config,
  color,
  size = 32,
  label,
}: AvatarRendererProps) => {
  const { disc, source } = useAvatarDrawing(config, color);

  return (
    <span
      data-testid="avatar-renderer"
      role={label ? "img" : undefined}
      aria-label={label}
      className={`flex shrink-0 overflow-hidden rounded-full bg-(--avatar-disc) ${AVATAR_RENDERER_SIZE_CLASS_NAMES[size]}`}
      style={{ "--avatar-disc": disc } as CSSProperties}
    >
      {source && <img src={source} alt="" className="size-full" />}
    </span>
  );
};
