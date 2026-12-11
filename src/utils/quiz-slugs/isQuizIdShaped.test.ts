import { describe, expect, it } from "vitest";

import { isQuizIdShaped } from "./isQuizIdShaped";

describe("isQuizIdShaped()", () => {
  describe("given an identifier of the API", () => {
    it("is shaped like one, in either letter case", () => {
      expect(isQuizIdShaped("4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b")).toBe(true);
      expect(isQuizIdShaped("4F1E2D3C-5B6A-4798-8A9B-0C1D2E3F4A5B")).toBe(true);
    });
  });

  describe("given a slug", () => {
    it("is not", () => {
      expect(isQuizIdShaped("kompas-polityczny")).toBe(false);
      expect(isQuizIdShaped("4f1e2d3c-5b6a-4798-8a9b")).toBe(false);
      expect(isQuizIdShaped("")).toBe(false);
    });
  });
});
