import { describe, expect, it } from "vitest";

import { getQuizDescription } from "./getQuizDescription";

describe("getQuizDescription()", () => {
  describe("given a quiz with a description", () => {
    it("returns it without the space around it", () => {
      expect(
        getQuizDescription({ name: "Europa", description: " 40 pytań. " }),
      ).toBe("40 pytań.");
    });
  });

  describe("given a description that is blank or repeats the name", () => {
    it("returns nothing", () => {
      expect(getQuizDescription({ name: "Europa" })).toBeUndefined();
      expect(
        getQuizDescription({ name: "Europa", description: " " }),
      ).toBeUndefined();
      expect(
        getQuizDescription({ name: "Europa", description: "Europa " }),
      ).toBeUndefined();
    });
  });
});
