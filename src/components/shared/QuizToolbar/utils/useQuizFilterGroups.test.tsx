import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";

import { useQuizFilterGroups } from "./useQuizFilterGroups";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const COUNTS = {
  resultKinds: { identity: 2, ideology: 11, party: 8, candidate: 1 },
  tags: { history: 2, entertainment: 1 },
  lengths: { short: 6, medium: 5, long: 2 },
};

describe("useQuizFilterGroups()", () => {
  describe("given chosen options", () => {
    it("gives every option of each group with its count and choice", () => {
      const { result } = renderHook(
        () =>
          useQuizFilterGroups(
            {
              ...DEFAULT_QUIZ_FILTERS,
              resultKinds: ["identity"],
              tags: ["entertainment"],
              lengths: ["long"],
              sort: "newest",
            },
            COUNTS,
          ),
        { wrapper },
      );

      expect(result.current.resultKinds[0]).toEqual({
        value: "identity",
        label: "Tożsamość",
        icon: expect.objectContaining({ kind: "set" }),
        count: 2,
        isChosen: true,
      });
      expect(
        result.current.tags.map(({ label, isChosen }) => [label, isChosen]),
      ).toEqual([
        ["Historia", false],
        ["Rozrywka", true],
      ]);
      expect(
        result.current.lengths.map(({ label, count, isChosen }) => [
          label,
          count,
          isChosen,
        ]),
      ).toEqual([
        ["do 10 min", 6, false],
        ["11-20 min", 5, false],
        ["20+ min", 2, true],
      ]);
      expect(
        result.current.sorts.map(({ value, isChosen }) => [value, isChosen]),
      ).toEqual([
        ["recommended", false],
        ["popular", false],
        ["newest", true],
        ["shortest", false],
      ]);
    });
  });

  describe("given a chosen tag no quiz of the list has", () => {
    it("still offers it, so it can be taken back", () => {
      const { result } = renderHook(
        () =>
          useQuizFilterGroups(
            { ...DEFAULT_QUIZ_FILTERS, tags: ["world"] },
            { ...COUNTS, tags: {} },
          ),
        { wrapper },
      );

      expect(
        result.current.tags.map(({ label, isChosen }) => [label, isChosen]),
      ).toEqual([["Świat", true]]);
    });
  });

  describe("given no counts, as the quizzes are still being read", () => {
    it("offers every topic and counts nothing", () => {
      const { result } = renderHook(
        () => useQuizFilterGroups(DEFAULT_QUIZ_FILTERS),
        { wrapper },
      );

      expect(result.current.tags).toHaveLength(QUIZ_TAG_OPTIONS.length);
      expect(result.current.resultKinds[0]?.count).toBeUndefined();
      expect(result.current.lengths[0]?.count).toBeUndefined();
    });
  });
});
