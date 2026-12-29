import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { useQuizCatalogueFacts } from "./useQuizCatalogueFacts";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useQuizCatalogueFacts()", () => {
  describe("given every fact", () => {
    it("gives the questions, the takers and the time, short and in full", () => {
      const { result } = renderHook(
        () => useQuizCatalogueFacts(createCatalogueQuiz()),
        { wrapper },
      );

      expect(
        result.current.map(({ key, label, accessibleLabel }) => [
          key,
          label,
          accessibleLabel,
        ]),
      ).toEqual([
        ["questions", "102", "102 pytania"],
        ["takers", "398 tys.", "398 tys. rozwiązań"],
        ["time", "15 min", "ok. 15 min"],
      ]);
      expect(result.current.every(({ icon }) => icon.length > 0)).toBe(true);
    });
  });

  describe("given how many times the quiz was solved", () => {
    it.each([
      [1, "1 rozwiązanie"],
      [3, "3 rozwiązania"],
      [5, "5 rozwiązań"],
      [1002, "1 tys. rozwiązań"],
    ])("says %i in its own form", (takers, expected) => {
      const { result } = renderHook(
        () => useQuizCatalogueFacts(createCatalogueQuiz({ takers })),
        { wrapper },
      );

      expect(
        result.current.find(({ key }) => key === "takers")?.accessibleLabel,
      ).toBe(expected);
    });
  });

  describe("given a quiz whose takers and time are not known", () => {
    it("leaves them out", () => {
      const { result } = renderHook(
        () =>
          useQuizCatalogueFacts(
            createCatalogueQuiz({ takers: undefined, minutes: undefined }),
          ),
        { wrapper },
      );

      expect(result.current.map(({ key }) => key)).toEqual(["questions"]);
    });
  });

  describe("given no questions and no takers", () => {
    it("leaves them out", () => {
      const { result } = renderHook(
        () =>
          useQuizCatalogueFacts(
            createCatalogueQuiz({ questionCount: 0, takers: 0 }),
          ),
        { wrapper },
      );

      expect(result.current.map(({ key }) => key)).toEqual(["time"]);
    });
  });
});
