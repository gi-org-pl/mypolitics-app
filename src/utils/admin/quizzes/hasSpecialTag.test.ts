import { describe, expect, it } from "vitest";

import { hasSpecialTag } from "./hasSpecialTag";

describe("hasSpecialTag()", () => {
  describe("given a tag that drives a place of the app", () => {
    it.each(["listing", "hero", "featured", "edu-programme", "edu-partner"])(
      "is true for %s",
      (tag) => {
        expect(hasSpecialTag(["history", tag])).toBe(true);
      },
    );
  });

  describe("given topics, unknown tags or none", () => {
    it.each([
      { tags: ["history", "politics"] },
      { tags: ["toString", "wellbeing"] },
      { tags: [] },
    ])("is false for $tags", ({ tags }) => {
      expect(hasSpecialTag(tags)).toBe(false);
    });
  });
});
