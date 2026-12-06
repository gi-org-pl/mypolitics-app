import { describe, expect, it } from "vitest";

import { hasText } from "./hasText";

describe("hasText()", () => {
  describe("given a key with a text in one language", () => {
    it("says it has one", () => {
      expect(
        hasText(
          [
            { key: "explanation", lang: "pl", value: "" },
            { key: "explanation", lang: "en", value: "Why" },
          ],
          "explanation",
        ),
      ).toBe(true);
    });
  });

  describe("given a key with only blank texts", () => {
    it("says it has none", () => {
      expect(
        hasText(
          [{ key: "explanation", lang: "pl", value: "  " }],
          "explanation",
        ),
      ).toBe(false);
    });
  });

  describe("given a text under another key only", () => {
    it("says it has none", () => {
      expect(
        hasText([{ key: "text", lang: "pl", value: "Pytanie" }], "explanation"),
      ).toBe(false);
    });
  });
});
