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
// a size container and the emoji is sized in its units. The colour emoji
// fonts of the systems come first; a device without one shows the emoji in
// its own font.
export const AVATAR_EMOJI_CLASS_NAME =
  "m-auto font-[Apple_Color_Emoji,Segoe_UI_Emoji,Noto_Color_Emoji,sans-serif] text-[60cqw] leading-none select-none";
