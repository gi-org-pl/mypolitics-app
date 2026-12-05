import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ResolvedCategoryArrow } from "@/types/results";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { RESULT_ARROWS } from "../../ContributionsDialog.fixtures";
import { CategoryStop } from "./CategoryStop";

describe("<CategoryStop />", () => {
  describe("given a category of several questions", () => {
    it("gives its number, its name and which questions moved the taker how", () => {
      renderWithI18n(<CategoryStop arrow={RESULT_ARROWS[0]} />);

      const stop = screen.getByTestId("contributions-stop");

      expect(stop).toHaveTextContent("1");
      expect(stop).toHaveTextContent("Światopogląd");
      expect(
        screen.getByText(
          "Pytania 1-43 przesunęły Cię lekko w prawo i wyraźnie w dół.",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given a category of one question", () => {
    it("speaks of one question", () => {
      const single: ResolvedCategoryArrow = {
        ...RESULT_ARROWS[0],
        firstQuestionNumber: 5,
        lastQuestionNumber: 5,
        vertical: null,
      };

      renderWithI18n(<CategoryStop arrow={single} />);

      expect(
        screen.getByText("Pytanie 5 przesunęło Cię lekko w prawo."),
      ).toBeInTheDocument();
    });
  });

  describe("given an arrow whose moves along each axis are too small to name", () => {
    it("names its larger move as slight", () => {
      const small: ResolvedCategoryArrow = {
        ...RESULT_ARROWS[0],
        from: { x: 0, y: 0 },
        to: { x: 0.012, y: -0.018 },
        horizontal: null,
        vertical: null,
      };

      renderWithI18n(<CategoryStop arrow={small} />);

      expect(
        screen.getByText("Pytania 1-43 przesunęły Cię lekko w dół."),
      ).toBeInTheDocument();
    });
  });
});
