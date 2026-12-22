import { EMOJI_FONT_FAMILY } from "@/constants/avatar/avatarDrawing";

// The width the card is laid out at, on every screen: it is a picture, so a
// narrower place shows it smaller instead of laying it out again. The class
// and the number are the same 600 px.
export const CARD_WIDTH = 600;
export const CARD_WIDTH_CLASS_NAME = "w-150";

// A white block of the card.
export const BLOCK_CLASS_NAME = "rounded-2xl bg-white p-4";

// A block has one column of axes up to this many; above it two, with each
// name over its bar.
export const SINGLE_COLUMN_AXES_MAX = 6;

// Up to this many traits share their line with the branding; more of them
// take the whole width.
export const TRAITS_BESIDE_BRANDING_MAX = 3;

// The font of the app, and for what it has no character for - an emoji or a
// sign in a name - the emoji font of the avatars, before one of the device.
export const CARD_FONT_FAMILY = `"Roboto Variable", "Roboto", "${EMOJI_FONT_FAMILY}", ui-sans-serif, system-ui, sans-serif`;
