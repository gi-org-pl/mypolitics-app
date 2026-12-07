import { fadeOut } from "./fadeOut";
import { popOut } from "./popOut";

// A ref for an element that is leaving a list: it is taken out of the flow
// where it stands, so that the list closes up smoothly under it, and fades
// out in place until it is removed.
export const animateExit = (element: HTMLElement | null): void => {
  if (!element) return;

  popOut(element);
  fadeOut(element);
};
