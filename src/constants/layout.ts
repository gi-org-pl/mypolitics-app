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

// A link of the footer is at least 24 px tall, the smallest target a finger
// can hit reliably (WCAG 2.5.8), whatever the height of its line,
// and it is underlined under the pointer.
export const FOOTER_LINK_CLASS_NAME =
  "inline-flex min-h-6 items-center underline-offset-2 hover:underline";
