import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugFill } from "./SurveyDebugFill";

const [firstQuestion] = debugSurvey.questions;

const renderFill = () => {
  const onFill = vi.fn();

  renderWithI18n(<SurveyDebugFill survey={debugSurvey} onFill={onFill} />);

  return onFill;
};

const openSources = () => {
  const select = screen.getByRole("button", { name: "Odpowiadaj jako" });

  select.focus();
  fireEvent.keyDown(select, { key: "Enter" });
};

describe("<SurveyDebugFill />", () => {
  describe("given no choice yet", () => {
    it("answers at random, for the remaining questions", () => {
      const onFill = renderFill();

      expect(
        screen.getByRole("button", { name: "Odpowiadaj jako" }),
      ).toHaveTextContent("Losowe odpowiedzi");
      expect(screen.getByRole("radio", { name: "Pozostałe" })).toHaveAttribute(
        "aria-checked",
        "true",
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Wypełnij do końca" }),
      );

      expect(onFill).toHaveBeenCalledWith(expect.any(Function), "remaining");
      expect(firstQuestion.possibleAnswers.map(({ id }) => id)).toContain(
        onFill.mock.calls[0][0](firstQuestion),
      );
    });
  });

  it("warns that a finished quiz is saved as an ordinary result", () => {
    renderFill();

    expect(
      screen.getByText(
        "Ukończony quiz zapisuje się jak każdy inny wynik i liczy się w statystykach.",
      ),
    ).toBeInTheDocument();
  });

  describe("given the sources", () => {
    it("lists random answers first, then the orientations by name", () => {
      renderFill();
      openSources();

      expect(
        screen.getAllByRole("menuitemradio").map((item) => item.textContent),
      ).toEqual(["Losowe odpowiedzi", "Centrum", "Lewica", "Prawica"]);
    });
  });

  describe("when an orientation and all questions are chosen", () => {
    it("fills every question as that orientation", () => {
      const onFill = renderFill();

      openSources();
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Prawica" }));
      fireEvent.click(screen.getByRole("radio", { name: "Wszystkie" }));
      fireEvent.click(
        screen.getByRole("button", { name: "Wypełnij do końca" }),
      );

      expect(onFill).toHaveBeenCalledWith(expect.any(Function), "all");
      expect(onFill.mock.calls[0][0](firstQuestion)).toBe("q1-a4");
    });
  });

  describe("when a question number is given", () => {
    it("jumps to it: the questions before it are filled", () => {
      const onFill = renderFill();
      const jump = screen.getByRole("button", { name: "Przejdź" });

      expect(jump).toBeDisabled();

      fireEvent.change(
        screen.getByRole("spinbutton", { name: "Przejdź do pytania" }),
        { target: { value: "3" } },
      );
      fireEvent.click(jump);

      expect(onFill).toHaveBeenCalledWith(expect.any(Function), "remaining", 2);
    });

    it("does not jump past the quiz", () => {
      renderFill();

      fireEvent.change(
        screen.getByRole("spinbutton", { name: "Przejdź do pytania" }),
        { target: { value: "4" } },
      );

      expect(screen.getByRole("button", { name: "Przejdź" })).toBeDisabled();
    });
  });
});
