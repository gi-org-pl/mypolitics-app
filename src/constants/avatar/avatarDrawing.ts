// The geometry of the avatar system's drawing: one 32 x 32 box, a disc of
// radius 16 in the orientation colour, drawn at every size.
export const AVATAR_VIEW_BOX = "0 0 32 32";

// The figure stands left of the centre, so that the badge never covers the
// face.
export const AVATAR_FIGURE_SHIFT = "translate(-2.6 0.4)";

// The badge of styles 01 and 04: a white circle tangent to the disc at 45
// degrees bottom right, inside the round crop, with the symbol in it. A
// ring in the disc colour separates it from the figure; the disc clips the
// ring, so the avatar has no outline.
export const AVATAR_BADGE_RADIUS = 7.3;
export const AVATAR_BADGE_GAP = 1.1;
export const AVATAR_BADGE_CENTRE = Number(
  (16 + (16 - AVATAR_BADGE_RADIUS) / Math.SQRT2).toFixed(2),
);
export const AVATAR_BADGE_SYMBOL_SCALE = 0.92;

// Style 05: the whole disc in a light tint of the orientation colour (this
// share of white), the symbol large in the middle.
export const AVATAR_EMBLEM_TINT = 0.8;
export const AVATAR_EMBLEM_SYMBOL_SCALE = 1.95;

// Style 04: the figure in dark shades of the disc colour, mixed with the
// avatar system's ink - the body darker than the head.
export const AVATAR_SILHOUETTE_INK = "#0B1A22";
export const AVATAR_SILHOUETTE_BODY_SHARE = 0.62;
export const AVATAR_SILHOUETTE_HEAD_SHARE = 0.42;
export const AVATAR_SILHOUETTE_BODY_PATH =
  "M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 34 23.4 34 26.6V40Z";

// The disc of an orientation whose colour is not a hex colour: the dark grey
// of the palette (gi-dark-gray), as a bar without a colour has.
export const AVATAR_FALLBACK_DISC = "#324C52";

// The family emoji avatars are drawn in, registered by loadEmojiFont.
export const EMOJI_FONT_FAMILY = "Emoji Avatar";
