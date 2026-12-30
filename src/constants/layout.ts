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

// An item of a column of the footer, a link or a control: 44 px tall under a
// finger, 32 px under a mouse in a wide window, and underlined under the
// pointer. A label of two lines makes it taller and keeps its distance from
// the next one.
export const FOOTER_ITEM_CLASS_NAME =
  "inline-flex min-h-11 items-center py-1.5 underline-offset-2 hover:underline md:pointer-fine:min-h-8";
