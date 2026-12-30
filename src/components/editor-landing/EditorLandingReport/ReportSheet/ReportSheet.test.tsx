import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ENERGY_QUIZ } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ReportSheet } from "./ReportSheet";
import { SAMPLE_ANSWERS, SAMPLE_SHARES } from "./ReportSheet.constants";

const getSum = (values: readonly number[]) =>
  values.reduce((sum, value) => sum + value, 0);

const renderSheet = () =>
  renderWithI18n(<ReportSheet quiz={getLandingQuizzes([ENERGY_QUIZ]).lead} />);

describe("<ReportSheet />", () => {
  describe("given an example quiz", () => {
    it("is named after the quiz and marked as an example", () => {
      renderSheet();

      expect(screen.getByText(ENERGY_QUIZ.title)).toBeVisible();
      expect(screen.getByText("Przykład")).toBeVisible();
    });

    it("lists how often each result came up, the most frequent first", () => {
      renderSheet();

      const rows = within(screen.getAllByRole("list")[0]).getAllByRole(
        "listitem",
      );

      expect(rows.map(({ textContent }) => textContent)).toEqual([
        expect.stringMatching(/^Prosument.*38%/),
        expect.stringMatching(/^Oszczędny praktyk.*27%/),
        expect.stringMatching(/^Strażnik krajobrazu.*21%/),
        expect.stringMatching(/^Innowator.*14%/),
      ]);
    });

    it("shows how people answered one question of the quiz", () => {
      renderSheet();

      expect(
        screen.getByText(
          "Wiatraki mogą stać bliżej domów, jeśli prąd będzie tańszy.",
        ),
      ).toBeVisible();
      expect(screen.getByText("Zgadzam się 47%")).toBeVisible();
      expect(screen.getByText("Nie zgadzam się 41%")).toBeVisible();
      expect(screen.getByText("Nie mam zdania 12%")).toBeVisible();
    });
  });

  describe("given the sample numbers", () => {
    it("puts everyone in one result and gives each one answer", () => {
      expect(getSum(SAMPLE_SHARES)).toBe(100);
      expect(getSum(Object.values(SAMPLE_ANSWERS))).toBe(100);
    });
  });
});
