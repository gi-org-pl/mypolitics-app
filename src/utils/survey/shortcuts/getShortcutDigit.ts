const SHORTCUT_CODE = /^(?:Digit|Numpad)([1-9])$/;

// The digit an answer shortcut stands for: 1-9 from the digit row or the
// numeric keypad, whatever the layout of the keyboard. Anything else,
// including 0, is none.
export const getShortcutDigit = (event: Pick<KeyboardEvent, "code">) => {
  const match = SHORTCUT_CODE.exec(event.code);

  return match ? Number(match[1]) : undefined;
};
