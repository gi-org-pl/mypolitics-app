import { describe, expect, it } from "vitest";

import { createTestContext } from "./aiReply.fixtures";
import { readAiKeys } from "./readAiKeys";

describe("readAiKeys()", () => {
  describe("given config and copies", () => {
    it("answers each pair in its list", () => {
      expect(
        readAiKeys(
          "answer",
          {
            config: [{ key: "step", value: "agree" }],
            copies: [{ key: "text", value: "Zgadzam się" }],
          },
          undefined,
          createTestContext(),
        ),
      ).toEqual({
        config: [{ key: "step", value: "agree" }],
        copies: [{ key: "text", lang: "pl", value: "Zgadzam się" }],
      });
    });
  });

  describe("given no lists", () => {
    it("answers empty lists", () => {
      expect(
        readAiKeys("category", {}, undefined, createTestContext()),
      ).toEqual({
        config: [],
        copies: [],
      });
    });
  });

  describe("given one key twice", () => {
    it("keeps the later pair", () => {
      expect(
        readAiKeys(
          "category",
          {
            config: [
              { key: "importance", value: 1 },
              { key: "importance", value: 2 },
            ],
            copies: [
              { key: "name", value: "A" },
              { key: "name", lang: "en", value: "B" },
              { key: "name", value: "C" },
            ],
          },
          undefined,
          createTestContext(),
        ),
      ).toEqual({
        config: [{ key: "importance", value: 2 }],
        copies: [
          { key: "name", lang: "pl", value: "C" },
          { key: "name", lang: "en", value: "B" },
        ],
      });
    });
  });

  describe("given a list that is not a list", () => {
    it("reports it and reads the other", () => {
      const context = createTestContext();
      const place = { list: "categories" as const, index: 0 };

      expect(
        readAiKeys(
          "category",
          { config: { importance: 2 }, copies: [{ key: "name", value: "A" }] },
          place,
          context,
        ),
      ).toEqual({
        config: [],
        copies: [{ key: "name", lang: "pl", value: "A" }],
      });
      expect(context.problems).toEqual([
        {
          code: "invalid-field",
          place,
          field: "config",
          value: '{"importance":2}',
        },
      ]);
    });
  });
});
