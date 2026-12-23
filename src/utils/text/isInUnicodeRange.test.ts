import { describe, expect, it } from "vitest";

import { isInUnicodeRange } from "./isInUnicodeRange";

describe("isInUnicodeRange()", () => {
  it.each([
    ["a", "U+0-FF", true],
    ["ą", "U+0-FF", false],
    ["ą", "u+100-24f", true],
    ["ı", "U+0-FF, U+131", true],
    ["ĳ", "U+0-FF, U+131", false],
    ["Ж", "U+4??", true],
    ["Ԁ", "U+4??", false],
    ["\u{1F1F5}", "U+1f1e6-1f1ff", true],
    ["", "U+0-10FFFF", false],
  ])("answers for %j in %s: %s", (character, range, expected) => {
    expect(isInUnicodeRange(character, range)).toBe(expected);
  });
});
