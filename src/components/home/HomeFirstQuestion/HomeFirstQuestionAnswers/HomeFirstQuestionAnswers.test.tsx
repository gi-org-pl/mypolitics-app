import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CLICK_ANIMATION_MS } from "@/components/survey/SurveyAnswer/SurveyAnswer.constants";
import { HOME_FIRST_QUESTION } from "@/constants/home";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeFirstQuestionAnswers } from "./HomeFirstQuestionAnswers";

const LABEL = "Rząd powinien promować postawy patriotyczne wśród obywateli.";

const renderAnswers = (onAnswer = vi.fn()) => {
  renderWithI18n(
    <HomeFirstQuestionAnswers
      label={LABEL}
      answers={HOME_FIRST_QUESTION.answers}
      onAnswer={onAnswer}
    />,
  );

  return onAnswer;
};

describe("<HomeFirstQuestionAnswers />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given the four answers of the scale", () => {
    it("is a radio group named by the question, with the answers in order, none chosen", () => {
      renderAnswers();

      const group = screen.getByRole("radiogroup", { name: LABEL });
      const radios = screen.getAllByRole("radio");

      expect(group).toHaveClass("md:grid-cols-2");
      expect(radios.map((radio) => radio.textContent)).toEqual([
        "Zdecydowanie za",
        "Częściowo za",
        "Częściowo przeciw",
        "Zdecydowanie przeciw",
      ]);
      for (const radio of radios) expect(radio).not.toBeChecked();
      expect(
        radios.filter((radio) => radio.getAttribute("tabindex") !== "-1"),
      ).toEqual([radios[0]]);
    });
  });

  describe("when an answer is chosen", () => {
    it("reports it once its press has played", () => {
      const onAnswer = renderAnswers();

      fireEvent.click(screen.getByRole("radio", { name: "Częściowo przeciw" }));

      expect(onAnswer).not.toHaveBeenCalled();

      act(() => {
        vi.advanceTimersByTime(CLICK_ANIMATION_MS);
      });

      expect(onAnswer).toHaveBeenCalledWith(
        "75cf6b16-bfce-4b74-baa4-03ea0f7e9a48",
      );
    });
  });

  describe("when an arrow is pressed", () => {
    it("moves the focus to the next answer without choosing it", () => {
      const onAnswer = renderAnswers();
      const [first, second] = screen.getAllByRole("radio");

      first?.focus();
      fireEvent.keyDown(first as HTMLElement, { key: "ArrowRight" });

      expect(second).toHaveFocus();
      expect(onAnswer).not.toHaveBeenCalled();
    });
  });
});
