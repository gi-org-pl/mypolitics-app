import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useEduHeroFacts } from "./useEduHeroFacts";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const labelsOf = (quizCount: number, scenarioCount: number) =>
  renderHook(() => useEduHeroFacts(quizCount, scenarioCount), {
    wrapper,
  }).result.current.map((fact) => fact.label);

describe("useEduHeroFacts", () => {
  describe("given three quizzes and four scenarios", () => {
    it("counts both and says it is free", () => {
      expect(labelsOf(3, 4)).toEqual([
        "3 quizy",
        "4 scenariusze lekcji",
        "Bezpłatnie",
      ]);
    });
  });

  describe("given no quiz yet", () => {
    it("leaves the count of quizzes out", () => {
      expect(labelsOf(0, 4)).toEqual(["4 scenariusze lekcji", "Bezpłatnie"]);
    });
  });

  describe("given five quizzes", () => {
    it("uses the plural form of five", () => {
      expect(labelsOf(5, 1)[0]).toBe("5 quizów");
    });
  });
});
