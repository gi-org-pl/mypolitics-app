const isLeaving = (node: Element): node is HTMLElement =>
  node instanceof HTMLElement &&
  node.hasAttribute("inert") &&
  node.dataset.poppedOut === undefined;

// Takes an element that is leaving out of the flow where it stands, so that
// what follows it moves up at once (and its box can follow smoothly) while
// the element itself stays in place to fade out over it. Its siblings that
// leave with it (marked `inert`) are measured first and taken out together,
// so that none of them is measured after another one has already moved it.
// Its parent has to be its offset parent (positioned), which they are placed
// against.
export const popOut = (element: HTMLElement): void => {
  if (element.dataset.poppedOut !== undefined) return;

  const siblings = Array.from(element.parentElement?.children ?? []).filter(
    isLeaving,
  );
  const group = siblings.includes(element) ? siblings : [...siblings, element];
  const places = group.map(({ offsetTop, offsetLeft, offsetWidth }) => ({
    top: `${offsetTop}px`,
    left: `${offsetLeft}px`,
    width: `${offsetWidth}px`,
  }));

  group.forEach((leaving, index) => {
    Object.assign(leaving.style, {
      ...places[index],
      position: "absolute",
      margin: "0",
      pointerEvents: "none",
    });
    leaving.dataset.poppedOut = "";
  });
};
