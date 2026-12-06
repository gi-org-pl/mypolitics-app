import type { AvatarRendererSize } from "./AvatarRenderer.types";

export const AVATAR_RENDERER_SIZE_CLASS_NAMES: Record<
  AvatarRendererSize,
  string
> = {
  96: "size-24",
  48: "size-12",
  32: "size-8",
  28: "size-7",
  fill: "size-full",
};

// An emoji fills about 60% of the disc's width whatever its size: the disc is
// a size container and the emoji is sized in its units. Noto Color Emoji
// (registered as the emoji avatar family) comes first, so an emoji looks the
// same on every device (Windows' own font has no flags); the systems' colour
// emoji fonts are the fallback while it loads.
export const AVATAR_EMOJI_CLASS_NAME =
  "m-auto font-[Emoji_Avatar,Apple_Color_Emoji,Segoe_UI_Emoji,Noto_Color_Emoji,sans-serif] text-[60cqw] leading-none select-none";
