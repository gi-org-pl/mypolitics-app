import { describe, expect, it } from "vitest";

import { isQuestionShown } from "./isQuestionShown";

const question = { text: "Centrum bez samochodów?", categoryId: "c1" };

describe("isQuestionShown()", () => {
  describe("given no search and no category", () => {
    it("shows every question", () => {
      expect(isQuestionShown(question, { search: "", categoryId: null })).toBe(
        true,
      );
    });
  });

  describe("given a search", () => {
    it("shows the question whose text contains it", () => {
      expect(
        isQuestionShown(question, { search: "samochod", categoryId: null }),
      ).toBe(true);
    });

    it("hides the question whose text does not", () => {
      expect(
        isQuestionShown(question, { search: "rower", categoryId: null }),
      ).toBe(false);
    });
  });

  describe("given a category", () => {
    it("shows the questions of that category only", () => {
      expect(isQuestionShown(question, { search: "", categoryId: "c1" })).toBe(
        true,
      );
      expect(isQuestionShown(question, { search: "", categoryId: "c2" })).toBe(
        false,
      );
      expect(
        isQuestionShown(
          { text: "x", categoryId: null },
          { search: "", categoryId: "c1" },
        ),
      ).toBe(false);
    });
  });

  describe("given a search and a category", () => {
    it("needs both to match", () => {
      expect(
        isQuestionShown(question, { search: "rower", categoryId: "c1" }),
      ).toBe(false);
    });
  });
});
