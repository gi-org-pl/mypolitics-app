import { SWIPE_FOREIGN_CONTROLS } from "@/constants/survey-swipe";

// Whether a finger put down on this is there for something of its own: a
// field, a slider, a thing to put in order, or a list that scrolls sideways.
export const isForeignDrag = (
  target: EventTarget | null,
  card: HTMLElement,
): boolean => {
  let element = target instanceof Element ? target : null;

  if (element?.closest(SWIPE_FOREIGN_CONTROLS)) return true;

  while (element && element !== card) {
    const { touchAction, overflowX } = getComputedStyle(element);
    // It keeps the browser from moving the page sideways, to move itself.
    const isDraggable = /none|pan-y|^pinch-zoom/.test(touchAction);
    const isScroller =
      /auto|scroll/.test(overflowX) &&
      element.scrollWidth > element.clientWidth;

    if (isDraggable || isScroller) return true;
    element = element.parentElement;
  }

  return false;
};
