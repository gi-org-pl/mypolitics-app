let reservedBottom = 0;

const getRoot = () => document.documentElement;

// Where the content of the page ends without the room kept below it.
const getContentBottom = () =>
  document.body.getBoundingClientRect().bottom + window.scrollY;

const release = () => {
  reservedBottom = 0;
  getRoot().style.minHeight = "";
  window.removeEventListener("scroll", onScroll);
};

// While the visitor scrolls back up, the room shrinks with the bottom of the
// window, and it is let go of once the content reaches that far by itself.
function onScroll() {
  reservedBottom = Math.min(
    reservedBottom,
    window.scrollY + window.innerHeight,
  );

  if (reservedBottom <= getContentBottom()) release();
  else getRoot().style.minHeight = `${reservedBottom}px`;
}

// Keeps the page at least as long as it is now seen down to, so that content
// which gets shorter under the window - a list folded, a view closed - does
// not pull the page down with it: when a page is shorter than where it is
// scrolled to, the browser scrolls it up, and everything on screen that did
// not change jumps. The room is empty space at the very end of the page,
// below the footer; it goes as the visitor scrolls up, never by itself.
export const reserveScrollRoom = (): void => {
  reservedBottom = Math.max(
    reservedBottom,
    window.scrollY + window.innerHeight,
  );
  getRoot().style.minHeight = `${reservedBottom}px`;
  window.addEventListener("scroll", onScroll, { passive: true });
};
