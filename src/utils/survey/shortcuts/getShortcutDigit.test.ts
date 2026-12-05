import { describe, expect, it } from "vitest";

import { getShortcutDigit } from "./getShortcutDigit";

describe("getShortcutDigit()", () => {
  it.each([
    ["Digit1", 1],
    ["Digit9", 9],
    ["Numpad3", 3],
  ])("reads %s as %i", (code, digit) => {
    expect(getShortcutDigit({ code })).toBe(digit);
  });

  it.each([
    ["Digit0"],
    ["Numpad0"],
    ["KeyA"],
    ["NumpadEnter"],
    [""],
  ])("reads %s as no shortcut", (code) => {
    expect(getShortcutDigit({ code })).toBeUndefined();
  });
});
