// The width of a picture drawn from an element, in px: what social networks
// show a post at, so it is posted without being scaled.
export const NODE_IMAGE_WIDTH = 1080;

// A picture is drawn again until two drawings are the same, since a browser
// may load the fonts and images inside an SVG only after it says it is ready:
// Safari does. The pause gives it the time; the limit ends a wait for
// something that never settles.
export const NODE_IMAGE_DRAW_PAUSE_MS = 50;
export const NODE_IMAGE_DRAWS_MAX = 8;
