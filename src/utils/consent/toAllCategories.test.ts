import { describe, expect, it } from "vitest";

import { CONSENT_OPTIONAL_CATEGORIES } from "@/constants/consent";

import { toAllCategories } from "./toAllCategories";

describe("toAllCategories()", () => {
  describe.each([true, false])("given %s", (isAllowed) => {
    it("gives every script that answer", () => {
      const categories = toAllCategories(isAllowed);

      expect(Object.keys(categories)).toEqual([...CONSENT_OPTIONAL_CATEGORIES]);
      expect(new Set(Object.values(categories))).toEqual(new Set([isAllowed]));
    });
  });
});
