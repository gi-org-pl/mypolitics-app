// Whether a key goes to something the person types into: a text field, a
// list of options, an editable area. A digit there is text, not a shortcut.
export const isTypingTarget = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    target.closest("input, textarea, select, [contenteditable='true']") !==
      null);
