const CONTROL_SELECTOR =
  "button, a[href], input, textarea, select, summary, [role='button'], [role='checkbox'], [role='switch'], [role='tab'], [role='menuitem'], [contenteditable='true']";

const isFocusVisible = (element: Element): boolean => {
  try {
    return element.matches(":focus-visible");
  } catch {
    // An engine that cannot tell keyboard focus from a click: count it as
    // keyboard focus, so a control never loses a key that is its own.
    return true;
  }
};

// Whether a key goes to a control that the keyboard has focused: a button,
// a link, a field or anything that takes a press, with its focus ring shown.
// Space pressed there presses that control, as the browser does. A control
// focused by a click shows no ring: Space there is free for a shortcut.
export const isKeyboardFocusedControl = (
  target: EventTarget | null,
): boolean => {
  if (!(target instanceof Element)) return false;

  const control = target.closest(CONTROL_SELECTOR);

  return control !== null && isFocusVisible(control);
};
