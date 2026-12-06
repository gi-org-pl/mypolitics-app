import { describe, expect, it } from "vitest";

import { getAnswersListId } from "./getAnswersListId";
import { readAnswersListId } from "./readAnswersListId";

describe("readAnswersListId()", () => {
  describe("given the id of a question's answers", () => {
    it("returns the question id", () => {
      expect(readAnswersListId(getAnswersListId("q1"))).toBe("q1");
    });
  });

  describe("given an id that is not a question's answers", () => {
    it.each([
      ["another list", "questions"],
      ["another prefix", "axes:q1"],
      ["no question id", "answers:"],
      ["no separator", "answers"],
      ["extra parts", "answers:q1:x"],
      ["an empty string", ""],
    ])("returns null for %s", (_, listId) => {
      expect(readAnswersListId(listId)).toBeNull();
    });
  });
});
