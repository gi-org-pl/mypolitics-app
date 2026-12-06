import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { AdminQuizQuestion } from "./AdminQuizQuestion";

const [question] = createSurvey().questions;

describe("<AdminQuizQuestion />", () => {
  describe("given a question", () => {
    it("shows its number, statement and every answer in order", () => {
      render(
        <ol>
          <AdminQuizQuestion number={3} question={question} />
        </ol>,
      );

      expect(screen.getByText("3.")).toBeTruthy();
      expect(screen.getByText(question.text)).toBeTruthy();
      expect(
        screen
          .getAllByRole("listitem")
          .slice(1)
          .map((item) => item.textContent),
      ).toEqual(question.possibleAnswers.map(({ text }) => text));
    });
  });

  describe("given an explanation", () => {
    it("shows it under the statement", () => {
      render(
        <ol>
          <AdminQuizQuestion
            number={1}
            question={{ ...question, explanation: "Chodzi o podatki lokalne." }}
          />
        </ol>,
      );

      expect(screen.getByText("Chodzi o podatki lokalne.")).toBeTruthy();
    });
  });
});
