import { describe, expect, it } from "vitest";

import { toEmojiCodePoints } from "./toEmojiCodePoints";

describe("toEmojiCodePoints()", () => {
  describe("given an emoji", () => {
    it("writes its code points in lower-case hexadecimal joined by -", () => {
      expect(toEmojiCodePoints("\u{1f1f5}\u{1f1f1}")).toBe("1f1f5-1f1f1");
      expect(toEmojiCodePoints("\u{1f469}\u{1f3fd}‍\u{1f33e}")).toBe(
        "1f469-1f3fd-200d-1f33e",
      );
      expect(toEmojiCodePoints("❤️")).toBe("2764-fe0f");
    });
  });

  describe("given nothing", () => {
    it("is empty", () => {
      expect(toEmojiCodePoints("")).toBe("");
    });
  });
});
