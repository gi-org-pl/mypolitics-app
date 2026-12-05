import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ResolvedCategoryArrow } from "@/types/results";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { RESULT_ARROWS } from "../ContributionsDialog.fixtures";
import { CategoryStops } from "./CategoryStops";

describe("<CategoryStops />", () => {
  describe("given the arrows of a result", () => {
    it("gives each category that moved the position its number, its name and a sentence", () => {
      renderWithI18n(<CategoryStops arrows={RESULT_ARROWS} />);

      const stops = screen.getAllByTestId("contributions-stop");

      expect(stops).toHaveLength(2);
      expect(stops[0]).toHaveTextContent("1");
      expect(stops[0]).toHaveTextContent("Światopogląd");
      expect(
        screen.getByText(
          "Pytania 1-43 przesunęły Cię lekko w prawo i wyraźnie w dół.",
        ),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          "Pytania 64-81 przesunęły Cię wyraźnie w lewo i lekko w dół.",
        ),
      ).toBeInTheDocument();
    });

    it("names the categories that hardly moved it and the ones with no compass question", () => {
      renderWithI18n(<CategoryStops arrows={RESULT_ARROWS} />);

      expect(
        screen.getByText("Ustrój, Polityka zagraniczna: prawie bez wpływu."),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Ekologia: nie wpływa na kompas."),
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

      renderWithI18n(<CategoryStops arrows={[single]} />);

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

      renderWithI18n(<CategoryStops arrows={[small]} />);

      expect(
        screen.getByText("Pytania 1-43 przesunęły Cię lekko w dół."),
      ).toBeInTheDocument();
    });
  });
});
