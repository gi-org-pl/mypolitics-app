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

  describe("given every filter", () => {
    it("reads each of them", () => {
      expect(
        readQuizFilters(
          new URLSearchParams(
            "q=lata&kategoria=social&wynik=party,identity&temat=history,elections&dlugosc=long&sort=newest",
          ),
        ),
      ).toEqual({
        query: "lata",
        category: "social",
        resultKinds: ["identity", "party"],
        tags: ["elections", "history"],
        lengths: ["long"],
        sort: "newest",
      });
    });
  });

  describe("given values that are not options", () => {
    it("leaves them out and keeps the defaults", () => {
      expect(
        readQuizFilters(
          new URLSearchParams(
            "kategoria=sport&wynik=party,horoscope,party&temat=history,Historia,sport&dlugosc=&sort=random",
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
