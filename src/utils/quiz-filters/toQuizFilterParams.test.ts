import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import type { QuizSort } from "@/types/quiz-catalogue";

import { readQuizFilters } from "./readQuizFilters";
import { toQuizFilterParams } from "./toQuizFilterParams";

describe("toQuizFilterParams()", () => {
  describe("given the defaults", () => {
    it("gives no parameter", () => {
      expect(toQuizFilterParams(DEFAULT_QUIZ_FILTERS).toString()).toBe("");
    });
  });

  describe("given an order", () => {
    it("names it, except the recommended one, which the list has anyway", () => {
      const toAddress = (sort: QuizSort) =>
        toQuizFilterParams({ ...DEFAULT_QUIZ_FILTERS, sort }).toString();

      expect(toAddress("recommended")).toBe("");
      expect(toAddress("popular")).toBe("sort=popular");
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
        resultKinds: ["identity" as const, "party" as const],
        tags: ["elections" as const, "history" as const],
        lengths: ["short" as const],
        sort: "shortest" as const,
      };

      const params = toQuizFilterParams(filters);

      expect(params.toString()).toBe(
        "q=lata&result=identity%2Cparty&topic=elections%2Chistory&length=short&sort=shortest",
      );
      expect(readQuizFilters(params)).toEqual(filters);
    });
  });
});
