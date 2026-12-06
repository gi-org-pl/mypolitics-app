import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { useQuizFilterGroups } from "./useQuizFilterGroups";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const COUNTS = {
  resultKinds: { identity: 2, ideology: 11, party: 8, candidate: 1 },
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
        count: 2,
        isChosen: true,
      });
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
        result.current.sorts.map(({ value, count, isChosen }) => [
          value,
          count,
          isChosen,
        ]),
      ).toEqual([
        ["popular", undefined, false],
        ["newest", undefined, true],
        ["shortest", undefined, false],
      ]);
    });
  });
});
