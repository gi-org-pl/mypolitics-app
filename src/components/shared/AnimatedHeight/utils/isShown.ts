// Whether an element is drawn at all: not in a hidden panel, not under an
// ancestor with no box. Where the browser cannot say, it is taken as shown.
export const isShown = (element: Element): boolean =>
  typeof element.checkVisibility !== "function" || element.checkVisibility();
