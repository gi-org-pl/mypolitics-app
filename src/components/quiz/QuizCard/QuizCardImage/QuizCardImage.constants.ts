// An image that only a narrow screen shows leaves the layout and the
// accessibility tree from the wide breakpoint up. CSS decides, so the markup
// is the same on the server and in the browser.
export const IMAGE_HIDDEN_ON_WIDE_SCREEN_CLASS_NAME = "md:hidden";

// The wide breakpoint of `md:hidden` (Tailwind's `md`, 48rem, which the app
// keeps; a test fails if the two drift apart), as a media
// query for the markup.
export const WIDE_SCREEN_MEDIA = "(min-width: 48rem)";

// A transparent 1 x 1 GIF. A priority picture that a wide screen hides gives
// wide screens this instead, so they do not download a picture nobody sees.
export const EMPTY_IMAGE_SOURCE =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
