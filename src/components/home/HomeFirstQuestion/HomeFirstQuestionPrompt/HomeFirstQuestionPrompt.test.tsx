import { screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeFirstQuestionPrompt } from "./HomeFirstQuestionPrompt";

describe("<HomeFirstQuestionPrompt />", () => {
  describe("given a quiz and its first question", () => {
    it("names the quiz and the place of the question, over the question", () => {
      renderWithI18n(
        <HomeFirstQuestionPrompt
          quizName="Quiz Tożsamościowy"
          questionCount={102}
          text="Rząd powinien promować postawy patriotyczne wśród obywateli."
        />,
      );

      expect(screen.getByText("Quiz Tożsamościowy")).toBeInTheDocument();
      expect(screen.getByText("pytanie 1 z 102")).toBeInTheDocument();
      expect(
        screen.getByText(
          "Rząd powinien promować postawy patriotyczne wśród obywateli.",
        ),
      ).toBeInTheDocument();
    });

    it("hands its ref the text, for the pattern behind it", () => {
      const ref = createRef<HTMLDivElement>();

      renderWithI18n(
        <HomeFirstQuestionPrompt
          ref={ref}
          quizName="Quiz"
          questionCount={3}
          text="Pytanie"
        />,
      );

      expect(ref.current).toHaveTextContent("Pytanie");
    });
  });
});
