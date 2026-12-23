import { describe, expect, it } from "vitest";

import {
  QUIZ_FUNDING_TAG_OPTIONS,
  QUIZ_FUNDING_TAGS,
} from "./quiz-funding-tags";
import { QUIZ_SPECIAL_TAGS, QUIZ_TAG_OPTIONS, QUIZ_TAGS } from "./quiz-tags";

// The tags the API takes, as in quiz-tags.test.ts.
const API_TAG_PATTERN = /^[\p{L}\p{N}]+(?:[ -][\p{L}\p{N}]+)*$/u;

describe("QUIZ_FUNDING_TAGS", () => {
  describe("given every funding tag", () => {
    it("has an id the API stores as it is, that no other tag uses", () => {
      for (const id of Object.keys(QUIZ_FUNDING_TAGS)) {
        expect(id).toMatch(API_TAG_PATTERN);
        expect(id).toBe(id.toLowerCase());
        expect(id.length).toBeLessThanOrEqual(32);
        expect(QUIZ_TAGS).not.toHaveProperty([id]);
        expect(QUIZ_SPECIAL_TAGS).not.toHaveProperty([id]);
      }
    });

    it("is offered once by the review, and never as a filter", () => {
      const filters: string[] = QUIZ_TAG_OPTIONS.map(({ value }) => value);

      expect(QUIZ_FUNDING_TAG_OPTIONS.map(({ value }) => value)).toEqual([
        "funding-fm",
        "funding-proo",
      ]);
      for (const { value } of QUIZ_FUNDING_TAG_OPTIONS) {
        expect(filters).not.toContain(value);
      }
    });
  });
});
