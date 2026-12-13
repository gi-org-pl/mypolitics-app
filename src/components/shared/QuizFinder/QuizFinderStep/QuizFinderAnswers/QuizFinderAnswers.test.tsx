import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CLICK_ANIMATION_MS } from "@/components/survey/SurveyAnswer/SurveyAnswer.constants";
import type { QuizFinderAnswer } from "@/types/quiz-finder";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFinderAnswers } from "./QuizFinderAnswers";

const ICON = { kind: "set", id: "fa-scroll", color: "#F89D37" } as const;

const ANSWERS: QuizFinderAnswer[] = [
  { id: "short", label: createMessage("do 10 min"), icon: ICON },
  { id: "medium", label: createMessage("11-20 min"), icon: ICON },
  { id: "any", label: createMessage("Wszystko jedno"), icon: ICON },
];

const renderAnswers = (
  props: Partial<Parameters<typeof QuizFinderAnswers>[0]> = {},
) =>
  renderWithI18n(
    <QuizFinderAnswers
      label="Ile masz czasu?"
      answers={ANSWERS}
      onAnswer={vi.fn()}
      {...props}
    />,
  );

describe("<QuizFinderAnswers />", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given answers and none chosen", () => {
    it("is one radio group named by the question, nothing checked, Tab on the first", () => {
      renderAnswers();

      const radios = screen.getAllByRole("radio");

      expect(
        screen.getByRole("radiogroup", { name: "Ile masz czasu?" }),
      ).toBeInTheDocument();
      expect(radios.map((radio) => radio.textContent)).toEqual([
        "do 10 min",
        "11-20 min",
        "Wszystko jedno",
      ]);
      expect(radios.map((radio) => radio.getAttribute("aria-checked"))).toEqual(
        ["false", "false", "false"],
      );
      expect(radios[0]).not.toHaveAttribute("tabindex");
      expect(radios[1]).toHaveAttribute("tabindex", "-1");
      expect(document.body).toHaveFocus();
    });

    it("lets the last answer, alone in its row, run across both columns", () => {
      renderAnswers();

      expect(
        screen.getByRole("radio", { name: "Wszystko jedno" }).parentElement,
      ).toHaveClass("md:col-span-2");
      expect(
        screen.getByRole("radio", { name: "do 10 min" }).parentElement,
      ).not.toHaveClass("md:col-span-2");
    });
  });

  describe("given an answer chosen before", () => {
    it("marks it, and Tab and the focus go to it", () => {
      renderAnswers({ chosenId: "medium", isFocusedOnMount: true });

      const chosen = screen.getByRole("radio", { name: "11-20 min" });

      expect(chosen).toHaveAttribute("aria-checked", "true");
      expect(chosen).not.toHaveAttribute("tabindex");
      expect(screen.getByRole("radio", { name: "do 10 min" })).toHaveAttribute(
        "tabindex",
        "-1",
      );
      expect(chosen).toHaveFocus();
    });
  });

  describe("when an answer is chosen", () => {
    it("reports it once its press has played", () => {
      const onAnswer = vi.fn();

      renderAnswers({ onAnswer });
      vi.useFakeTimers();
      fireEvent.click(screen.getByRole("radio", { name: "Wszystko jedno" }));

      expect(onAnswer).not.toHaveBeenCalled();

      act(() => {
        vi.advanceTimersByTime(CLICK_ANIMATION_MS);
      });

      expect(onAnswer).toHaveBeenCalledWith("any");
    });
  });
});
