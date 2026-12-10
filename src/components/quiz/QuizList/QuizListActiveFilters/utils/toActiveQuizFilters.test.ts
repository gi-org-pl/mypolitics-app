import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { toActiveQuizFilters } from "./toActiveQuizFilters";

const labelsOf = (filters: ReturnType<typeof toActiveQuizFilters>) =>
  filters.map(({ group, option }) => `${i18n._(group)}: ${i18n._(option)}`);

describe("toActiveQuizFilters()", () => {
  describe("given no chosen option", () => {
    it("is empty, even with a search, a tab and an order", () => {
      expect(
        toActiveQuizFilters({
          ...DEFAULT_QUIZ_FILTERS,
          query: "lata",
          category: "social",
          sort: "newest",
        }),
      ).toEqual([]);
    });
  });

  describe("given chosen result kinds, tags and lengths", () => {
    const filters = {
      ...DEFAULT_QUIZ_FILTERS,
      resultKinds: ["party" as const, "identity" as const],
      tags: ["history" as const, "elections" as const],
      lengths: ["long" as const],
    };

    it("lists them in the order the filters draw them, each named with its group", () => {
      expect(labelsOf(toActiveQuizFilters(filters))).toEqual([
        "Wynik: Tożsamość",
        "Wynik: Partie",
        "Temat: Wybory",
        "Temat: Historia",
        "Czas: 20+ min",
      ]);
    });

    it("gives each one a key of its own", () => {
      expect(toActiveQuizFilters(filters).map(({ key }) => key)).toEqual([
        "resultKinds:identity",
        "resultKinds:party",
        "tags:elections",
        "tags:history",
        "lengths:long",
      ]);
    });

    it("takes back only that option when it is removed", () => {
      expect(
        toActiveQuizFilters(filters).map(({ removal }) => removal),
      ).toEqual([
        { resultKinds: ["party"] },
        { resultKinds: ["identity"] },
        { tags: ["history"] },
        { tags: ["elections"] },
        { lengths: [] },
      ]);
    });
  });
});
