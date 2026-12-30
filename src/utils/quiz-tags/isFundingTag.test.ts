import { describe, expect, it } from "vitest";

import { QUIZ_FUNDING_TAGS } from "@/constants/quiz-funding-tags";

import { isFundingTag } from "./isFundingTag";

describe("isFundingTag()", () => {
  describe("given a funding tag of the app", () => {
    it.each(Object.keys(QUIZ_FUNDING_TAGS))("knows %s", (tag) => {
      expect(isFundingTag(tag)).toBe(true);
    });
  });

  describe("given anything else", () => {
    it.each(["history", "listing", "fund", 5, undefined])(
      "says no to %j",
      (value) => {
        expect(isFundingTag(value)).toBe(false);
      },
    );
  });
});
