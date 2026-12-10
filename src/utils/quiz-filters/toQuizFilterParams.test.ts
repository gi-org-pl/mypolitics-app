import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { readQuizFilters } from "./readQuizFilters";
import { toQuizFilterParams } from "./toQuizFilterParams";

describe("toQuizFilterParams()", () => {
  describe("given the defaults", () => {
    it("gives no parameter", () => {
      expect(toQuizFilterParams(DEFAULT_QUIZ_FILTERS).toString()).toBe("");
    });
  });

  describe("given a search being typed, with a space after its first word", () => {
    it("keeps the space, so the next word can follow it", () => {
      expect(
        toQuizFilterParams({ ...DEFAULT_QUIZ_FILTERS, query: "kompas " }).get(
          "q",
        ),
      ).toBe("kompas ");
    });
  });

  describe("given a search of spaces alone", () => {
    it("gives no parameter", () => {
      expect(
        toQuizFilterParams({
          ...DEFAULT_QUIZ_FILTERS,
          query: "   ",
        }).toString(),
      ).toBe("");
    });
  });

  describe("given every filter", () => {
    it("gives the parameters that readQuizFilters reads back", () => {
      const filters = {
        query: "lata",
        category: "electoral" as const,
        resultKinds: ["identity" as const, "party" as const],
        tags: ["elections" as const, "history" as const],
        lengths: ["short" as const],
        sort: "shortest" as const,
      };

      const params = toQuizFilterParams(filters);

      expect(params.toString()).toBe(
        "q=lata&kategoria=electoral&wynik=identity%2Cparty&temat=elections%2Chistory&dlugosc=short&sort=shortest",
      );
      expect(readQuizFilters(params)).toEqual(filters);
    });
  });
});
