import { describe, expect, it } from "vitest";

import { toMyQuizStatus } from "./toMyQuizStatus";

describe("toMyQuizStatus()", () => {
  describe("given a draft", () => {
    it("is a draft without a note", () => {
      expect(toMyQuizStatus("DRAFT", false)).toBe("draft");
    });

    it("was returned with one", () => {
      expect(toMyQuizStatus("DRAFT", false, "Pytanie 4.")).toBe("returned");
    });
  });

  describe("given a quiz in review", () => {
    it("waits for the reviewer", () => {
      expect(toMyQuizStatus("IN_REVIEW", false)).toBe("in-review");
    });
  });

  describe("given an approved quiz", () => {
    it("is published when public", () => {
      expect(toMyQuizStatus("APPROVED", true)).toBe("published");
    });

    it("is reachable only by its link otherwise", () => {
      expect(toMyQuizStatus("APPROVED", false)).toBe("unlisted");
    });
  });
});
