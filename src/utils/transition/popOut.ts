// Takes an element that is leaving out of the flow where it stands, so that
// what follows it moves up at once (and its box can follow smoothly) while
// the element itself stays in place to fade out over it. Its parent has to
// be its offset parent (positioned), which is what it is placed against.
export const popOut = (element: HTMLElement): void => {
  const { offsetTop, offsetLeft, offsetWidth } = element;

  Object.assign(element.style, {
    position: "absolute",
    top: `${offsetTop}px`,
    left: `${offsetLeft}px`,
    width: `${offsetWidth}px`,
    margin: "0",
    pointerEvents: "none",
  });
};
