import { describe, expect, it } from "vitest";

import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { resolveHeader } from "@/utils/result-modules/leader/resolveHeader";
import { resolveModules } from "@/utils/result-modules/resolveModules";
import {
  moduleQuiz,
  moduleQuizResult,
} from "@/utils/result-modules/resolveResult.fixtures";
import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { createExampleAnswers } from "./createExampleAnswers";
import { getExampleResult } from "./getExampleResult";
import { getLeadingEntry } from "./getLeadingEntry";

// A ranking of three ideologies, and the same ranking grouped by category.
const RANKING = createResultModule("ranking", "horizontal_bar", {
  orientationIds: ["liberal", "socialist", "green"],
  copies: { title: "Ranking" },
});
const RANKING_BY_CATEGORY = createResultModule(
  "by-category",
  "horizontal_bar",
  {
    orientationIds: ["liberal", "socialist", "green"],
    config: { groupBy: "category" },
    copies: { title: "Ranking" },
  },
);

describe("getLeadingEntry()", () => {
  describe("given a quiz with a header", () => {
    it("returns the orientation the header names, with its confidence", () => {
      const result = getExampleResult(
        identityResultQuiz,
        createExampleAnswers(identityResultQuiz, "mypolitics", 0),
      );

      const header = resolveHeader({ survey: identityResultQuiz, result });

      expect(getLeadingEntry(identityResultQuiz, result)).toEqual({
        orientation: header?.orientation,
        value: header?.confidence,
      });
      expect(
        getLeadingEntry(identityResultQuiz, result)?.orientation.type,
      ).toBe("identity");
    });
  });

  describe("given a quiz with only a ranking", () => {
    it("returns the top of the first ranking, by value, whatever the order of its record", () => {
      for (const orientationIds of [
        ["liberal", "socialist", "green"],
        ["green", "socialist", "liberal"],
      ]) {
        const survey = {
          ...moduleQuiz,
          resultModules: [{ ...RANKING, orientationIds }],
        };
        const [ranking] = resolveModules({ survey, result: moduleQuizResult });
        const entries = "entries" in ranking ? ranking.entries : [];
        const leader = getLeadingEntry(survey, moduleQuizResult);

        expect(ranking.type).toBe("horizontal_bar");
        expect(entries).toContainEqual(leader);
        for (const entry of entries) {
          expect(leader?.value ?? 0).toBeGreaterThanOrEqual(entry.value ?? 0);
        }
      }
    });
  });

  describe("given a quiz whose first ranking groups by category", () => {
    it("returns the top of its first category, by value", () => {
      const survey = { ...moduleQuiz, resultModules: [RANKING_BY_CATEGORY] };
      const [ranking] = resolveModules({ survey, result: moduleQuizResult });

      const entries =
        ranking !== undefined && "categories" in ranking
          ? (ranking.categories[0]?.entries ?? [])
          : [];
      const leader = getLeadingEntry(survey, moduleQuizResult);

      expect(ranking !== undefined && "categories" in ranking).toBe(true);
      expect(entries).toContainEqual(leader);
      for (const entry of entries) {
        expect(leader?.value ?? 0).toBeGreaterThanOrEqual(entry.value ?? 0);
      }
    });
  });

  describe("given a quiz with identities and no header", () => {
    it("returns the top identity", () => {
      const survey = {
        ...moduleQuiz,
        resultModules: moduleQuiz.resultModules.filter(
          ({ type }) => type === "archetype",
        ),
      };
      const [archetype] = resolveModules({ survey, result: moduleQuizResult });

      expect(getLeadingEntry(survey, moduleQuizResult)).toEqual(
        archetype.type === "archetype" ? archetype.entries[0] : undefined,
      );
    });
  });

  describe("given a quiz whose modules name no orientation", () => {
    it("returns nothing", () => {
      const survey = {
        ...moduleQuiz,
        resultModules: [createResultModule("traits", "traits")],
      };

      expect(getLeadingEntry(survey, moduleQuizResult)).toBeUndefined();
    });
  });
});
