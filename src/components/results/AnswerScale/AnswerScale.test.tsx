import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerScale } from "./AnswerScale";
import {
  agree,
  choiceQuestion,
  council,
  people,
  scaleQuestion,
  stronglyDisagree,
  taxes,
} from "./AnswerScale.fixtures";

const getWords = () => screen.getByTestId("answer-words").textContent?.trim();

describe("<AnswerScale />", () => {
  describe("given a question on the scale", () => {
    it("draws the four stops, everyone's icon above their answer, and the gap in red", () => {
      renderWithI18n(
        <AnswerScale
          question={scaleQuestion}
          answers={[[agree], [stronglyDisagree]]}
          people={people.slice(0, 2)}
        />,
      );

      expect(screen.getByTestId("answer-scale")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByTestId("answer-scale-gap")).toBeInTheDocument();
      expect(screen.getByText("Częściowo przeciw")).toBeInTheDocument();
    });

    it("says each person's answer in words", () => {
      renderWithI18n(
        <AnswerScale
          question={scaleQuestion}
          answers={[[agree], []]}
          people={people.slice(0, 2)}
        />,
      );

      expect(getWords()).toBe("Ty: Częściowo za. Znajomy A: brak odpowiedzi.");
    });
  });

  describe("given a question without a scale", () => {
    it("draws a chip per answer with who chose it, one chip for a shared one", () => {
      renderWithI18n(
        <AnswerScale
          question={choiceQuestion}
          answers={[[council], [council], [taxes]]}
          people={people.slice(0, 3)}
        />,
      );

      // The drawing is hidden from assistive technology, which hears the
      // answers in words.
      const chips = within(screen.getByTestId("answer-scale")).getAllByRole(
        "listitem",
        { hidden: true },
      );

      expect(chips.map((chip) => chip.textContent)).toEqual([
        "Budować mieszkania komunalne",
        "Obniżyć podatki",
      ]);
      expect(
        within(chips[0]).getAllByRole("img", { hidden: true }),
      ).toHaveLength(2);
    });
  });

  describe("given a scale to answer on", () => {
    it("draws its stops as buttons, which are its only words", () => {
      const onAnswer = vi.fn();

      renderWithI18n(
        <AnswerScale
          question={scaleQuestion}
          answers={[[]]}
          people={people.slice(0, 1)}
          onAnswer={onAnswer}
        />,
      );

      const button = screen.getByRole("button", { name: "Częściowo za" });
      fireEvent.click(button);

      expect(onAnswer).toHaveBeenCalledExactlyOnceWith(1, button);
      expect(screen.queryByTestId("answer-words")).not.toBeInTheDocument();
    });
  });
});
