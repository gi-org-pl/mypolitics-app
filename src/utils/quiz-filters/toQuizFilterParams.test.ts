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

  describe("given a search with space around it", () => {
    it("keeps the search without the space", () => {
      expect(
        toQuizFilterParams({ ...DEFAULT_QUIZ_FILTERS, query: "  lata " }).get(
          "q",
        ),
      ).toBe("lata");
    });
  });

  describe("given every filter", () => {
    it("gives the parameters that readQuizFilters reads back", () => {
      const filters = {
        query: "lata",
        category: "electoral" as const,
        resultKinds: ["identity" as const, "party" as const],
        lengths: ["short" as const],
        sort: "shortest" as const,
      };

      const params = toQuizFilterParams(filters);

      expect(params.toString()).toBe(
        "q=lata&kategoria=electoral&wynik=identity%2Cparty&dlugosc=short&sort=shortest",
      );
      expect(readQuizFilters(params)).toEqual(filters);
    });
  });
});
