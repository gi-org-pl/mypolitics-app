import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AvatarStyle } from "@/types/avatar";

// The styles in the order of the tiles, with their names.
export const AVATAR_STYLE_OPTIONS: readonly {
  style: AvatarStyle;
  label: MessageDescriptor;
}[] = [
  { style: "01", label: msg`Postać` },
  { style: "04", label: msg`Sylwetka` },
  { style: "05", label: msg`Emblemat` },
];

// Three tiles side by side, 8 px apart.
export const STYLE_TILES_CLASS_NAME = "flex w-full gap-2";

// A tile: the avatar over the style's name, centred. The radio inside it is
// hidden, so the tile shows the keyboard focus for it.
export const STYLE_TILE_CLASS_NAME =
  "flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl text-center text-sm leading-4.5 font-bold text-gi-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gi-primary";

// The chosen tile is grey with a 2 px edge; the edge takes 1 px of the
// padding, so the tiles keep their size.
export const CHOSEN_STYLE_TILE_CLASS_NAME =
  "border-2 border-gi-primary bg-gi-ash p-[7px]";

export const OTHER_STYLE_TILE_CLASS_NAME =
  "border border-gi-dark-ash bg-white p-2 hover:bg-gi-ash";
