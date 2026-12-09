import { describe, expect, it } from "vitest";

import { quoteReplyValue } from "./quoteReplyValue";

describe("quoteReplyValue()", () => {
  describe("given a short text", () => {
    it("answers it as it is", () => {
      expect(quoteReplyValue("zielony")).toBe("zielony");
    });
  });

  describe("given anything but a text", () => {
    it("answers it as JSON", () => {
      expect(quoteReplyValue({ a: [1] })).toBe('{"a":[1]}');
      expect(quoteReplyValue(2)).toBe("2");
    });

    it("answers undefined as a word", () => {
      expect(quoteReplyValue(undefined)).toBe("undefined");
    });
  });

  describe("given a text over the length", () => {
    it("cuts it and marks the cut", () => {
      expect(quoteReplyValue("abcdefghij", 5)).toBe("abcd…");
    });
  });
});
