import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { readQuizFilters } from "./readQuizFilters";

describe("readQuizFilters()", () => {
  describe("given an address without filters", () => {
    it("gives the defaults", () => {
      expect(readQuizFilters(new URLSearchParams())).toEqual(
        DEFAULT_QUIZ_FILTERS,
      );
    });
  });

  describe("given an address with the order by popularity", () => {
    it("keeps that order", () => {
      expect(readQuizFilters(new URLSearchParams("sort=popular")).sort).toBe(
        "popular",
      );
    });
  });

  describe("given every filter", () => {
    it("reads each of them", () => {
      expect(
        readQuizFilters(
          new URLSearchParams(
            "q=lata&result=party,identity&topic=history,elections&length=long&sort=newest",
          ),
        ),
      ).toEqual({
        query: "lata",
        resultKinds: ["identity", "party"],
        tags: ["elections", "history"],
        lengths: ["long"],
        sort: "newest",
      });
    });
  });

  describe("given the tab and the finder's answers of an earlier version", () => {
    it("reads them as the filters of today", () => {
      expect(
        readQuizFilters(new URLSearchParams("category=electoral")),
      ).toEqual({ ...DEFAULT_QUIZ_FILTERS, tags: ["elections"] });
      expect(
        readQuizFilters(new URLSearchParams("finder=world.any.any")),
      ).toEqual({ ...DEFAULT_QUIZ_FILTERS, tags: ["world"] });
    });
  });

  describe("given values that are not options", () => {
    it("leaves them out and keeps the defaults", () => {
      expect(
        readQuizFilters(
          new URLSearchParams(
            "result=party,horoscope,party&topic=history,Historia,sport&length=&sort=random",
          ),
        ),
      ).toEqual({
        ...DEFAULT_QUIZ_FILTERS,
        resultKinds: ["party"],
        tags: ["history"],
      });
    });
  });
});
