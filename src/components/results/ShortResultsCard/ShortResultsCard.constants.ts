import { EMOJI_FONT_FAMILY } from "@/constants/avatar/avatarDrawing";

import type { ShortResultsLayout } from "./ShortResultsCard.types";

// The width the card is laid out at, on every screen: it is a picture, so a
// narrower place shows it smaller instead of laying it out again. The class
// and the number are the same 600 px.
export const CARD_WIDTH = 600;
export const CARD_WIDTH_CLASS_NAME = "w-150";

// The card is posted on social media, so it is never lower than a square.
export const CARD_MIN_HEIGHT_CLASS_NAME = "min-h-150";

// The size the background of the quiz is drawn for: a portrait post (4:5),
// between the lowest cards and the tallest. A card shows the middle of it, on
// screen and in the saved picture alike.
export const CARD_BACKGROUND_FRAME = { width: CARD_WIDTH, height: 750 };

// The background behind the panel once more, out of focus. It reaches over the
// padding of the card, so it lies exactly over the sharp one, and the panel
// cuts it to its own shape. A `backdrop-filter` is not drawn in the saved
// picture by every browser.
export const CARD_PADDING_CLASS_NAME = "p-5";
export const PANEL_BLUR_CLASS_NAME = "absolute -inset-5 blur-[24px]";

// The height for the content of the panel in a card that is a square: 600 px
// without the padding of the card (20 px a side) and of the panel (12 px).
export const SQUARE_ROOM = 536;

// The space between two parts of the card, in px (`gap-3`).
export const PARTS_GAP = 12;

// The height of the signs of a programme that paid for the quiz. NIW-CRSO wants
// its short set at least 70 px tall on a screen: the saved picture is 1.8 times
// the size of the card (`NODE_IMAGE_WIDTH`), so 48 px here are 86 px there.
export const FUNDING_SIGNS_HEIGHT = 48;
export const FUNDING_SIGNS_HEIGHT_CLASS_NAME = "h-12";

// The sizes the card is drawn at, from the largest: the first whose content
// fits into a square is taken, and the last where none does.
export const CARD_LAYOUTS: readonly ShortResultsLayout[] = [
  { identity: "huge", zoom: 2 },
  { identity: "large", zoom: 2 },
  { identity: "large", zoom: 1.5 },
  { identity: "medium", zoom: 1.5 },
  { identity: "large", zoom: 1.25 },
  { identity: "medium", zoom: 1.25 },
  { identity: "large", zoom: 1 },
  { identity: "medium", zoom: 1 },
  { identity: "row", zoom: 1 },
];

// A block has one column of axes up to this many; above it two, with each
// name over its bar.
export const SINGLE_COLUMN_AXES_MAX = 6;

// Up to this many traits share their line with the branding; more of them
// take the whole width.
export const TRAITS_BESIDE_BRANDING_MAX = 3;

// The font of the app, and for what it has no character for - an emoji or a
// sign in a name - the emoji font of the avatars, before one of the device.
export const CARD_FONT_FAMILY = `"Roboto Variable", "Roboto", "${EMOJI_FONT_FAMILY}", ui-sans-serif, system-ui, sans-serif`;
