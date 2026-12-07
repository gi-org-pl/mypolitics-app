// Whether the box that scrolls is the page itself rather than a box in it.
export const isPageScroller = (scroller: Element): boolean =>
  scroller === document.scrollingElement ||
  scroller === document.documentElement ||
  scroller === document.body;
