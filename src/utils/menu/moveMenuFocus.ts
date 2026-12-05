// The keys that move the focus between the items of an open menu.
const MENU_FOCUS_KEYS = ["ArrowDown", "ArrowUp", "Home", "End"];

const MENU_ITEM_SELECTOR =
  '[role^="menuitem"]:not([aria-disabled="true"]):not(:disabled)';

// Moves the focus to the next or previous item of a menu, or to its first or
// last one, wrapping round at the ends. Items that cannot be used are
// skipped. Returns whether the key was one of the menu's keys, so that the
// caller can stop the page from scrolling.
export const moveMenuFocus = (menu: HTMLElement | null, key: string) => {
  if (!MENU_FOCUS_KEYS.includes(key)) return false;

  const items = [
    ...(menu?.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR) ?? []),
  ];

  if (items.length === 0) return true;

  const current = items.indexOf(document.activeElement as HTMLElement);
  const last = items.length - 1;
  const next = {
    ArrowDown: current === last ? 0 : current + 1,
    ArrowUp: current <= 0 ? last : current - 1,
    Home: 0,
    End: last,
  }[key] as number;

  items[next].focus();

  return true;
};
