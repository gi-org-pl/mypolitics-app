// The share images are drawn outside the browser, when the app is built:
// the component that lays one out and the code that renders it both use
// these.

// The size of a link preview image, as Open Graph and X expect it.
export const SHARE_IMAGE_WIDTH = 1200;
export const SHARE_IMAGE_HEIGHT = 630;
export const SHARE_IMAGE_TYPE = "image/png";

// The myPolitics brand colours the image uses (`--color-mp-*` of
// `src/index.css`): the image is drawn outside the browser, so it cannot read
// the CSS tokens.
export const SHARE_IMAGE_COLORS = {
  darkTeal: "#003642",
  darkBlue: "#00718f",
  lightBlue: "#00b3db",
  background: "#f2f8fa",
} as const;

// Poppins, in two faces: its Latin subset, and its Latin Extended subset for
// the Polish letters. Satori looks a letter up in the faces of the family
// list in order.
export const SHARE_IMAGE_FONT_FAMILY = "Poppins";
export const SHARE_IMAGE_FONT_FAMILY_EXTENDED = "Poppins Latin Ext";
export const SHARE_IMAGE_FONT_FAMILIES = `${SHARE_IMAGE_FONT_FAMILY}, ${SHARE_IMAGE_FONT_FAMILY_EXTENDED}`;
