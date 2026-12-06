const MENU_ITEM_SELECTOR =
  '[role^="menuitem"]:not([aria-disabled="true"]):not(:disabled)';

// Moves the focus to the next or previous item of a menu, or to its first or
// last one, wrapping round at the ends. Items that cannot be used are
// skipped. A menu laid out in a row (`aria-orientation="horizontal"`) moves
// with the left and right arrows, any other with the up and down arrows.
// Returns whether the key was one of the menu's keys, so that the caller can
// stop the page from scrolling.
export const moveMenuFocus = (menu: HTMLElement | null, key: string) => {
  const isRow = menu?.getAttribute("aria-orientation") === "horizontal";
  const nextKey = isRow ? "ArrowRight" : "ArrowDown";
  const previousKey = isRow ? "ArrowLeft" : "ArrowUp";

  if (![nextKey, previousKey, "Home", "End"].includes(key)) return false;

  const items = [
    ...(menu?.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR) ?? []),
  ];

  if (items.length === 0) return true;

  const current = items.indexOf(document.activeElement as HTMLElement);
  const last = items.length - 1;
  const next = {
    [nextKey]: current === last ? 0 : current + 1,
    [previousKey]: current <= 0 ? last : current - 1,
    Home: 0,
    End: last,
  }[key] as number;

  items[next].focus();

  return true;
};
