import { describe, expect, it } from "vitest";

import { readEmojiCodePoints } from "./readEmojiCodePoints";

describe("readEmojiCodePoints()", () => {
  describe("given code points of an emoji", () => {
    it("spells the emoji", () => {
      expect(readEmojiCodePoints("1f1f5-1f1f1")).toBe("\u{1f1f5}\u{1f1f1}");
      expect(readEmojiCodePoints("1f469-1f3fd-200d-1f33e")).toBe(
        "\u{1f469}\u{1f3fd}‍\u{1f33e}",
      );
    });
  });

  describe("given something that is not a sequence of valid code points", () => {
    it.each([
      ["nothing", undefined],
      ["an empty text", ""],
      ["an empty part", "1f1f5--1f1f1"],
      ["upper case", "1F1F5"],
      ["more than six digits", "0001f1f5"],
      ["zero", "0"],
      ["beyond Unicode", "110000"],
      ["a lone surrogate", "d83c"],
      ["not hexadecimal", "1g"],
    ])("is nothing for %s", (_, text) => {
      expect(readEmojiCodePoints(text)).toBeUndefined();
    });
  });
});
