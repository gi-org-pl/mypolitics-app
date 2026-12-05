import type { AvatarConfig } from "@/types/avatar";

// The sizes of the avatar system, in px: the editor's preview and the
// result header (96), the style tiles (48), lists and markers (32), pills
// (28). "fill": the size of the place it is put in (a ring, a marker, the
// disc of an orientation's mark).
export type AvatarRendererSize = 96 | 48 | 32 | 28 | "fill";

export interface AvatarRendererProps {
  config?: AvatarConfig; // the drawing; none: only the disc
  emoji?: string; // an emoji avatar, drawn on the disc in place of a drawing
  color?: string; // the orientation colour: the disc
  size?: AvatarRendererSize;
  label?: string; // names the avatar; without it the avatar is decoration
}
