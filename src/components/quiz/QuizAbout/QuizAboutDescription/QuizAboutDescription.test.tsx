import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizAboutDescription } from "./QuizAboutDescription";

describe("<QuizAboutDescription />", () => {
  describe("given several paragraphs", () => {
    it("shows the whole text in one size", () => {
      renderWithI18n(
        <QuizAboutDescription
          text={"Jak działa rada? Sprawdź swoją wiedzę.\nPowodzenia."}
        />,
      );

      const first = screen.getByText("Jak działa rada? Sprawdź swoją wiedzę.");

      expect(first).toBeInTheDocument();
      expect(screen.getByText("Powodzenia.").className).toBe(first.className);
    });
  });
});
