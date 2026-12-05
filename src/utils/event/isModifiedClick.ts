import type { MouseEvent } from "react";

// Whether a click asks the browser for something of its own: a press with a
// modifier key (a new tab, a new window, a download) or with another button
// than the main one.
export const isModifiedClick = (event: MouseEvent): boolean =>
  event.button !== 0 ||
  event.metaKey ||
  event.ctrlKey ||
  event.shiftKey ||
  event.altKey;
