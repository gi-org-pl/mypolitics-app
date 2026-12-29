import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerStage } from "./AnswerStage";

const draw = (answered: number, onAnswer = vi.fn()) => {
  renderWithI18n(
    <AnswerStage
      toy={<p>Zabawka</p>}
      statements={["Pierwsze.", "Drugie."]}
      answered={answered}
      line="Co się stało."
      toss={null}
      onAnswer={onAnswer}
    />,
  );

  return onAnswer;
};

const isAsked = (text: string) =>
  screen.getByText(text).closest(".invisible") === null;

describe("<AnswerStage />", () => {
  describe("given a module and its statements", () => {
    it("draws the module, the first statement and what is said", () => {
      draw(0);

      expect(screen.getByText("Zabawka")).toBeInTheDocument();
      expect(isAsked("Pierwsze.")).toBe(true);
      expect(isAsked("Drugie.")).toBe(false);
      expect(screen.getByRole("status")).toHaveTextContent("Co się stało.");
    });
  });

  describe("given as many answers as statements", () => {
    it("asks from the first again", () => {
      draw(2);

      expect(isAsked("Pierwsze.")).toBe(true);
    });
  });

  describe("when an answer is pressed", () => {
    it("says which one, and where it stands", () => {
      const onAnswer = draw(0);
      const button = screen.getByRole("button", { name: "Częściowo za" });

      fireEvent.click(button);

      expect(onAnswer).toHaveBeenCalledExactlyOnceWith(1, button);
    });
  });
});
