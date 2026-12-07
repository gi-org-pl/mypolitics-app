let reservedBottom = 0;
let userCount = 0;

const getRoot = () => document.documentElement;

// Where the content of the page ends without the room kept below it.
const getContentBottom = () =>
  document.body.getBoundingClientRect().bottom + window.scrollY;

// Lets go of the room at once. Also called when the app moves to another
// page, which the room was not made for, and when the last component that
// could have kept it is gone (see `retainScrollRoom`).
export const releaseScrollRoom = (): void => {
  if (reservedBottom === 0) return;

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

  if (reservedBottom <= getContentBottom()) releaseScrollRoom();
  else getRoot().style.minHeight = `${reservedBottom}px`;
}

// Keeps the page at least as long as it is now seen down to, so that content
// which gets shorter under the window - a list folded, a view closed - does
// not pull the page down with it: when a page is shorter than where it is
// scrolled to, the browser scrolls it up, and everything on screen that did
// not change jumps. The room is empty space at the very end of the page,
// below the footer; it goes as the visitor scrolls up, on a move to another
// page, or once no component that may keep it is left on screen.
export const reserveScrollRoom = (): void => {
  reservedBottom = Math.max(
    reservedBottom,
    window.scrollY + window.innerHeight,
  );
  getRoot().style.minHeight = `${reservedBottom}px`;
  window.addEventListener("scroll", onScroll, { passive: true });
};

// Counts a component that may keep the room. The function it returns
// uncounts it, and lets go of the room when it was the last one, so that the
// room does not outlive what it was kept for.
export const retainScrollRoom = (): (() => void) => {
  let isRetained = true;

  userCount += 1;

  return () => {
    if (!isRetained) return;

    isRetained = false;
    userCount -= 1;
    if (userCount === 0) releaseScrollRoom();
  };
};
