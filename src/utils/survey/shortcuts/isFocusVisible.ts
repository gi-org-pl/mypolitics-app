// Whether an element shows keyboard focus (`:focus-visible`). An engine that
// cannot tell keyboard focus from a click counts the focus as the keyboard's,
// so a control never loses a key that is its own.
export const isFocusVisible = (element: Element): boolean => {
  try {
    return element.matches(":focus-visible");
  } catch {
    return true;
  }
};
