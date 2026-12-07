// Where the top of an element is in the window, as the layout puts it: a
// translation the element is moving by right now - a part sliding to its new
// place - is left out, so the place it is heading to is measured, not the
// place it is passing through.
export const getLayoutTop = (element: Element): number => {
  const { transform } = getComputedStyle(element);
  const shift =
    transform && transform !== "none" && typeof DOMMatrix === "function"
      ? new DOMMatrix(transform).m42
      : 0;

  return element.getBoundingClientRect().top - shift;
};
