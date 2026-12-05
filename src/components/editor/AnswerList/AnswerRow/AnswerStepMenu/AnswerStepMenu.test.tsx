import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerStepMenu } from "./AnswerStepMenu";

describe("<AnswerStepMenu />", () => {
  describe("when its mark is pressed", () => {
    it("opens the four steps with the custom answer in their middle, the current one checked and focused", () => {
      renderWithI18n(<AnswerStepMenu step="agree" onChange={vi.fn()} />);

      fireEvent.click(
        screen.getByRole("button", { name: "Stopień odpowiedzi: Zgadzam się" }),
      );

      const choices = screen.getAllByRole("menuitemradio");

      expect(
        choices.map((choice) => choice.getAttribute("aria-label")),
      ).toEqual([
        "Zdecydowanie się zgadzam",
        "Zgadzam się",
        "Własna odpowiedź",
        "Nie zgadzam się",
        "Zdecydowanie się nie zgadzam",
      ]);
      expect(choices[1].getAttribute("aria-checked")).toBe("true");
      expect(document.activeElement).toBe(choices[1]);
      expect(screen.getByRole("menu").getAttribute("aria-orientation")).toBe(
        "horizontal",
      );
    });
  });

  describe("when a choice is picked", () => {
    it("hands it on, closes and gives the focus back to the mark", () => {
      const onChange = vi.fn();

      renderWithI18n(<AnswerStepMenu step="agree" onChange={onChange} />);
      const mark = screen.getByRole("button", {
        name: "Stopień odpowiedzi: Zgadzam się",
      });

      fireEvent.click(mark);
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Własna odpowiedź" }),
      );

      expect(onChange).toHaveBeenCalledWith(null);
      expect(screen.queryByRole("menu")).toBeNull();
      expect(document.activeElement).toBe(mark);
    });
  });

  describe("when the right arrow is pressed in the open row", () => {
    it("moves to the next choice", () => {
      renderWithI18n(<AnswerStepMenu step="agree" onChange={vi.fn()} />);

      fireEvent.click(screen.getByRole("button"));
      fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowRight" });

      expect(document.activeElement?.getAttribute("aria-label")).toBe(
        "Własna odpowiedź",
      );
    });
  });

  describe("given a custom answer, or a step the table does not know", () => {
    it("shows it as a custom answer", () => {
      renderWithI18n(<AnswerStepMenu step="neutral" onChange={vi.fn()} />);

      fireEvent.click(
        screen.getByRole("button", {
          name: "Stopień odpowiedzi: Własna odpowiedź",
        }),
      );

      expect(
        screen
          .getByRole("menuitemradio", { name: "Własna odpowiedź" })
          .getAttribute("aria-checked"),
      ).toBe("true");
    });
  });
});
