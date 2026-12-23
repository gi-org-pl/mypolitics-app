import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleExplanation } from "./ModuleExplanation";

describe("<ModuleExplanation />", () => {
  describe("given an explanation and the author's words", () => {
    it("draws the illustration, then both texts with the line breaks of the author", () => {
      renderWithI18n(
        <ModuleExplanation
          id="texts"
          type="traits"
          explanation="Cechy wyniku."
          description={"Pierwszy wiersz.\nDrugi wiersz."}
        />,
      );

      expect(screen.getByTestId("module-illustration")).toBeInTheDocument();
      expect(screen.getByText("Cechy wyniku.").parentElement).toHaveAttribute(
        "id",
        "texts",
      );
      expect(
        screen.getByText(/Pierwszy wiersz\.\s+Drugi wiersz\./),
      ).toHaveClass("whitespace-pre-line");
    });
  });

  describe("given no texts", () => {
    it("draws the illustration alone", () => {
      const { container } = renderWithI18n(
        <ModuleExplanation id="texts" type="traits" />,
      );

      expect(container.querySelector("#texts")).toBeEmptyDOMElement();
    });
  });
});
