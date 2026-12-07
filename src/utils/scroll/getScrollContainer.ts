const SCROLLING = /auto|scroll|overlay/;

// The box that scrolls an element into and out of view: the nearest
// ancestor that scrolls its content vertically and has more of it than it
// shows - the editor's canvas, a dialog - or else the page itself.
export const getScrollContainer = (element: Element): Element => {
  for (
    let node = element.parentElement;
    node && node !== document.body && node !== document.documentElement;
    node = node.parentElement
  ) {
    if (
      SCROLLING.test(getComputedStyle(node).overflowY) &&
      node.scrollHeight > node.clientHeight
    ) {
      return node;
    }
  }

  return document.scrollingElement ?? document.documentElement;
};
