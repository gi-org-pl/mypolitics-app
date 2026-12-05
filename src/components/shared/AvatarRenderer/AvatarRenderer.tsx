// Noto Color Emoji, split by code point ranges: a browser downloads only the
// part with the emoji it draws, and none until an emoji avatar is drawn.
import "@fontsource/noto-color-emoji";

import type { CSSProperties } from "react";

import {
  AVATAR_EMOJI_CLASS_NAME,
  AVATAR_RENDERER_SIZE_CLASS_NAMES,
} from "./AvatarRenderer.constants";
import type { AvatarRendererProps } from "./AvatarRenderer.types";
import { useAvatarDrawing } from "./utils/useAvatarDrawing";

// An orientation's avatar drawn from its keys, sharp at every size from one
// drawing. The disc in the orientation colour shows at once; the drawing
// follows when its style's library is loaded. The drawing is our own markup
// shown as an image - no SVG from outside is ever drawn. An emoji avatar is
// the emoji on the disc, as large as the disc allows at every size.
export const AvatarRenderer = ({
  config,
  emoji,
  color,
  size = 32,
  label,
}: AvatarRendererProps) => {
  const { disc, source } = useAvatarDrawing(emoji ? undefined : config, color);

  return (
    <span
      data-testid="avatar-renderer"
      role={label ? "img" : undefined}
      aria-label={label}
      className={`@container flex shrink-0 overflow-hidden rounded-full bg-(--avatar-disc) ${AVATAR_RENDERER_SIZE_CLASS_NAMES[size]}`}
      style={{ "--avatar-disc": disc } as CSSProperties}
    >
      {emoji ? (
        <span aria-hidden className={AVATAR_EMOJI_CLASS_NAME}>
          {emoji}
        </span>
      ) : (
        source && <img src={source} alt="" className="size-full" />
      )}
    </span>
  );
};
