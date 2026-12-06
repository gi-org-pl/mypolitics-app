import { describe, expect, it } from "vitest";

import { getQuizLength } from "./getQuizLength";

describe("getQuizLength()", () => {
  describe("given a time up to 10 minutes", () => {
    it("is short", () => {
      expect(getQuizLength(1)).toBe("short");
      expect(getQuizLength(10)).toBe("short");
    });
  });

  describe("given a time of 11 to 20 minutes", () => {
    it("is medium", () => {
      expect(getQuizLength(11)).toBe("medium");
      expect(getQuizLength(20)).toBe("medium");
    });
  });

  describe("given more than 20 minutes", () => {
    it("is long", () => {
      expect(getQuizLength(21)).toBe("long");
    });
  });

  describe("given no time or none at all", () => {
    it("is no length", () => {
      expect(getQuizLength()).toBeUndefined();
      expect(getQuizLength(0)).toBeUndefined();
    });
  });
});
