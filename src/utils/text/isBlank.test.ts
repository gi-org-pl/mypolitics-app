import { describe, expect, it } from "vitest";

import { isBlank } from "./isBlank";

describe("isBlank()", () => {
  describe("given nothing, an empty text or only spaces", () => {
    it("is blank", () => {
      expect(isBlank(undefined)).toBe(true);
      expect(isBlank("")).toBe(true);
      expect(isBlank(" \n\t")).toBe(true);
    });
  });

  describe("given a text with a character", () => {
    it("is not blank", () => {
      expect(isBlank(" a ")).toBe(false);
    });
  });
});
