import { describe, expect, it } from "vitest";

import { getListedSlug } from "./getListedSlug";

describe("getListedSlug()", () => {
  describe("given slugs", () => {
    it("takes the first", () => {
      expect(getListedSlug({ slugs: ["us-states", "usa"] })).toBe("us-states");
    });
  });

  describe("given none that can be read", () => {
    it.each([undefined, [], [" "], [5]])("gives nothing (%o)", (slugs) => {
      expect(getListedSlug({ slugs })).toBeUndefined();
    });
  });
});
