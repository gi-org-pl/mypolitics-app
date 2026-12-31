import { describe, expect, it } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useAdminQuizFilterGroups } from "./useAdminQuizFilterGroups";

const getGroups = (hasSolves: boolean) =>
  renderHookWithI18n(() =>
    useAdminQuizFilterGroups(
      { ...DEFAULT_ADMIN_QUIZ_FILTERS, gaps: ["topic"], sort: "title" },
      {
        tabs: { "in-review": 1, approved: 0, draft: 0, closed: 0, all: 1 },
        topics: { history: 1 },
        specialTags: {},
        types: { COMMUNITY: 1 },
        gaps: { topic: 3 },
      },
      hasSolves,
    ),
  ).result.current;

describe("useAdminQuizFilterGroups()", () => {
  it("gives the options of every filter with their counts and choices", () => {
    const { gaps, topics, specialTags, types } = getGroups(true);

    expect(
      gaps.map(({ label, count, isChosen }) => [label, count, isChosen]),
    ).toEqual([
      ["Adres", 0, false],
      ["Temat", 3, true],
    ]);
    expect(topics.find(({ value }) => value === "history")?.count).toBe(1);
    expect(specialTags).toHaveLength(7);
    expect(types.map(({ count }) => count)).toEqual([0, 1]);
  });

  describe("given solves that are not known", () => {
    it("does not offer to order by them", () => {
      const { sorts } = getGroups(false);

      expect(sorts.map(({ label }) => label)).toEqual([
        "Najnowsze",
        "Najstarsze",
        "Tytuł A-Z",
        "Tytuł Z-A",
      ]);
      expect(sorts.find(({ isChosen }) => isChosen)?.value).toBe("title");
    });
  });
});
