// The size in pixels of the picture of a promotion for each width of the
// screen, as the files of a promotion are drawn: the browser reserves the
// space of the picture before it arrives, so the page does not move.
export const PROMOTION_IMAGE_SIZES = {
  mobile: { width: 768, height: 256 },
  tablet: { width: 1536, height: 256 },
  desktop: { width: 2400, height: 300 },
} as const;

// From which width the medium and the wide picture are used: the `md` and
// `lg` breakpoints of Tailwind.
export const PROMOTION_TABLET_MEDIA = "(min-width: 48rem)";
export const PROMOTION_DESKTOP_MEDIA = "(min-width: 64rem)";
