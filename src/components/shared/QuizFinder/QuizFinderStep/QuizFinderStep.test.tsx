import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CLICK_ANIMATION_MS } from "@/components/survey/SurveyAnswer/SurveyAnswer.constants";
import type { QuizFinderQuestion } from "@/types/quiz-finder";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFinderStep } from "./QuizFinderStep";

const ICON = { kind: "set", id: "fa-scroll", color: "#F89D37" } as const;

const QUESTION: QuizFinderQuestion = {
  id: "time",
  name: createMessage("Czas"),
  text: createMessage("Ile masz czasu?"),
  weight: 2,
  answers: [
    { id: "short", label: createMessage("do 10 min"), icon: ICON },
    { id: "any", label: createMessage("Wszystko jedno"), icon: ICON },
  ],
};

describe("<QuizFinderStep />", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given a question", () => {
    it("asks it with its place, and hands on the answer chosen and the way back", () => {
      const onAnswer = vi.fn();
      const onBack = vi.fn();

      renderWithI18n(
        <QuizFinderStep
          question={QUESTION}
          index={2}
          count={3}
          chosenId="short"
          onAnswer={onAnswer}
          onBack={onBack}
        />,
      );

      expect(screen.getByText("pytanie 3 z 3")).toBeInTheDocument();
      expect(
        screen.getByRole("radiogroup", { name: "Ile masz czasu?" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: "do 10 min" })).toHaveAttribute(
        "aria-checked",
        "true",
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Poprzednie pytanie" }),
      );
      vi.useFakeTimers();
      fireEvent.click(screen.getByRole("radio", { name: "Wszystko jedno" }));
      act(() => {
        vi.advanceTimersByTime(CLICK_ANIMATION_MS);
      });

      expect(onBack).toHaveBeenCalledTimes(1);
      expect(onAnswer).toHaveBeenCalledWith("any");
    });
  });
});
