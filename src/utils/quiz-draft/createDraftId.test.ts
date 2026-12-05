import { describe, expect, it } from "vitest";

import { createDraftId } from "./createDraftId";

const LOWER_CASE_UUID_V4 =
  /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/;

describe("createDraftId()", () => {
  describe("when called", () => {
    it("returns a lower-case UUID v4", () => {
      expect(createDraftId()).toMatch(LOWER_CASE_UUID_V4);
    });
  });

  describe("when called twice", () => {
    it("returns two different identifiers", () => {
      expect(createDraftId()).not.toBe(createDraftId());
    });
  });
});
