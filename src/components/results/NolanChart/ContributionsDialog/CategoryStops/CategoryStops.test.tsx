import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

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
});
