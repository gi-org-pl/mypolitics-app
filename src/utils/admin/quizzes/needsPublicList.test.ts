import { describe, expect, it } from "vitest";

import { needsPublicList } from "./needsPublicList";

describe("needsPublicList()", () => {
  describe("given a tag that drives a place of the app", () => {
    it.each([
      "listing",
      "hero",
      "featured",
      "edu-programme",
      "edu-partner",
      "research-probe",
    ])("is true for %s", (tag) => {
      expect(needsPublicList(["history", tag])).toBe(true);
    });
  });

  describe("given the tag of a quiz without the survey of a study", () => {
    it("is false, and true beside a tag of a place", () => {
      expect(needsPublicList(["no-research-probe"])).toBe(false);
      expect(needsPublicList(["no-research-probe", "listing"])).toBe(true);
    });
  });

  describe("given topics, unknown tags or none", () => {
    it.each([
      { tags: ["history", "politics"] },
      { tags: ["toString", "wellbeing"] },
      { tags: [] },
    ])("is false for $tags", ({ tags }) => {
      expect(needsPublicList(tags)).toBe(false);
    });
  });
});
