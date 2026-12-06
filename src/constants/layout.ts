// The room a bar fixed to the bottom of the screen takes, kept after the end
// of the page (`useBottomBarSpace`): a custom property of the root element
// that the page frame reads as its bottom padding.
export const BOTTOM_BAR_SPACE_PROPERTY = "--bottom-bar-space";

// The page frame of the app: the full height of the screen, and the room of
// a fixed bottom bar after the footer (none when there is no such bar).
export const PAGE_FRAME_CLASS_NAME =
  "flex min-h-dvh flex-col pb-(--bottom-bar-space)";

// The widths below the tablet breakpoint (md, 768 px): a phone.
export const PHONE_MEDIA_QUERY = "(max-width: 767.98px)";
