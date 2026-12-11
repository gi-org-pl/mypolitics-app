import { describe, expect, it } from "vitest";

import { isEduPath } from "./isEduPath";

describe("isEduPath", () => {
  describe("given the landing of the educational section", () => {
    it("is part of it", () => {
      expect(isEduPath("/edu")).toBe(true);
    });
  });

  describe("given a page under it", () => {
    it("is part of it", () => {
      expect(isEduPath("/edu/poradnik")).toBe(true);
    });
  });

  describe("given an address that only starts the same way", () => {
    it("is not part of it", () => {
      expect(isEduPath("/education")).toBe(false);
    });
  });

  describe("given another page", () => {
    it("is not part of it", () => {
      expect(isEduPath("/quizzes")).toBe(false);
    });
  });
});
