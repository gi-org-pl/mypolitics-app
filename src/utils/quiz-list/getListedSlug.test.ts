import { describe, expect, it } from "vitest";

import { getListedSlug } from "./getListedSlug";

describe("getListedSlug()", () => {
  describe("given slugs", () => {
    it("takes the first", () => {
      expect(getListedSlug({ slugs: ["us-states", "usa"] })).toBe("us-states");
    });
  });

  describe("given a first slug the app opens no quiz at", () => {
    it("takes the next one", () => {
      expect(getListedSlug({ slugs: ["mypolitics", "qt-2025"] })).toBe(
        "qt-2025",
      );
    });
  });

  describe("given none that can be read", () => {
    it.each([undefined, [], [" "], [5], ["mypolitics"]])(
      "gives nothing (%o)",
      (slugs) => {
        expect(getListedSlug({ slugs })).toBeUndefined();
      },
    );
  });
});
