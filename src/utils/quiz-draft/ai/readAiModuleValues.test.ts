import { describe, expect, it } from "vitest";

import { createTestContext } from "./aiReply.fixtures";
import { readAiModuleValues } from "./readAiModuleValues";

const PLACE = { list: "resultModules" as const, index: 1 };

describe("readAiModuleValues()", () => {
  describe("given pairs of every value shape", () => {
    it("keeps them as they are", () => {
      const values = [
        { key: "label", value: "Wynik" },
        { key: "limit", value: 3 },
        { key: "names", value: { pl: "Lewo", en: "Left" } },
      ];

      expect(readAiModuleValues(values, PLACE, createTestContext())).toEqual(
        values,
      );
    });
  });

  describe("given one pair outside a list", () => {
    it("reads it as a list of one", () => {
      expect(
        readAiModuleValues(
          { key: "limit", value: 3 },
          PLACE,
          createTestContext(),
        ),
      ).toEqual([{ key: "limit", value: 3 }]);
    });
  });

  describe("given nothing", () => {
    it("answers no values", () => {
      expect(readAiModuleValues(null, PLACE, createTestContext())).toEqual([]);
    });
  });

  describe("given pairs of another shape", () => {
    it.each([
      ["a boolean value", { key: "on", value: true }],
      ["no key", { value: 3 }],
      ["a number per language", { key: "n", value: { pl: 1 } }],
      ["an infinite number", { key: "n", value: Number.POSITIVE_INFINITY }],
    ])("reports %s", (_, pair) => {
      const context = createTestContext();

      expect(readAiModuleValues([pair], PLACE, context)).toEqual([]);
      expect(context.problems[0]).toMatchObject({
        code: "invalid-field",
        place: PLACE,
        field: "values",
      });
    });
  });

  describe("given a text longer than the API takes", () => {
    it.each([
      ["a plain one", "a".repeat(5001)],
      ["one of a language", { pl: "Opis", en: "a".repeat(5001) }],
    ])("reports %s", (_, value) => {
      const context = createTestContext();

      expect(
        readAiModuleValues([{ key: "description", value }], PLACE, context),
      ).toEqual([]);
      expect(context.problems).toEqual([
        { code: "too-large", place: PLACE, field: "values.description" },
      ]);
    });

    it("keeps the longest one it takes", () => {
      const values = [{ key: "description", value: "a".repeat(5000) }];

      expect(readAiModuleValues(values, PLACE, createTestContext())).toEqual(
        values,
      );
    });
  });
});
