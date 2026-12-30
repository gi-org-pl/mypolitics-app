import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizDeleteDescription } from "./MyQuizDeleteDescription";

describe("<MyQuizDeleteDescription />", () => {
  describe.each([
    [12, 4, "12 pytań i 4 wyniki zostaną usunięte z tego urządzenia."],
    [1, 1, "1 pytanie i 1 wynik zostaną usunięte z tego urządzenia."],
    [3, 5, "3 pytania i 5 wyników zostaną usunięte z tego urządzenia."],
  ])("given %i questions and %i results", (questions, results, text) => {
    it("counts what goes with the draft", () => {
      renderWithI18n(
        <MyQuizDeleteDescription
          questionCount={questions}
          orientationCount={results}
        />,
      );

      expect(screen.getByText(text)).toBeVisible();
    });
  });

  describe.each([
    [
      false,
      "Szkic zostanie usunięty z tego urządzenia. Zniknie też kopia na Twoim koncie.",
    ],
    [
      true,
      "Szkic zostanie usunięty z tego urządzenia. Zgłoszenie do sprawdzenia zostanie wycofane, a kopia na Twoim koncie usunięta.",
    ],
  ])("given a copy on the account, in review: %s", (isInReview, text) => {
    it("says the copy goes too", () => {
      const { container } = renderWithI18n(
        <MyQuizDeleteDescription
          questionCount={0}
          orientationCount={0}
          hasAccountCopy
          isInReview={isInReview}
        />,
      );

      expect(container).toHaveTextContent(text);
    });
  });

  describe.each([
    [0, 0],
    [5, 0],
    [0, 2],
  ])("given %i questions and %i results", (questions, results) => {
    it("says only that the draft leaves this device", () => {
      renderWithI18n(
        <MyQuizDeleteDescription
          questionCount={questions}
          orientationCount={results}
        />,
      );

      expect(
        screen.getByText("Szkic zostanie usunięty z tego urządzenia."),
      ).toBeVisible();
    });
  });
});
