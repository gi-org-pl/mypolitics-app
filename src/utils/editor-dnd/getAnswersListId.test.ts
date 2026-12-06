import { describe, expect, it } from "vitest";

import { getAnswersListId } from "./getAnswersListId";

describe("getAnswersListId()", () => {
  describe("given a question id", () => {
    it("names the list of its answers", () => {
      expect(getAnswersListId("q1")).toBe("answers:q1");
    });
  });
});
