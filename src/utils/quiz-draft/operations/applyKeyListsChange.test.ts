import { describe, expect, it } from "vitest";

import { applyKeyListsChange } from "./applyKeyListsChange";

describe("applyKeyListsChange()", () => {
  describe("given an entity and a change of its lists", () => {
    it("replaces the lists and keeps every other field", () => {
      const item = { id: "a", config: [], copies: [] };

      expect(
        applyKeyListsChange(item, (lists) => ({
          ...lists,
          config: [{ key: "k", value: 1 }],
        })),
      ).toEqual({ id: "a", config: [{ key: "k", value: 1 }], copies: [] });
    });
  });
});
