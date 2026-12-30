// One item of a menu (the "more" menu of a quiz, the sort of a list): a line
// of at least 44 px. The item with the focus is shaded, as under the pointer - the menu
// focuses its first item when it opens, so an outline would mark it at
// every opening; forced colours, which drop the shade, get the outline. The
// colour of its words is the caller's (see below).
export const MENU_ITEM_CLASS_NAME =
  "flex min-h-11 w-full shrink-0 cursor-pointer items-center gap-3 rounded-[10px] px-3 py-1.5 text-left text-[15px] leading-5 font-medium outline-none hover:bg-gi-ash focus-visible:bg-gi-ash forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-solid transition-[color,background-color] duration-300 ease-in-out motion-reduce:transition-none";

// The words of a menu item: the page's colour, red for one that deletes.
export const MENU_ITEM_TEXT_CLASS_NAMES = {
  default: "text-gi-primary",
  danger: "text-gi-red",
} as const;
