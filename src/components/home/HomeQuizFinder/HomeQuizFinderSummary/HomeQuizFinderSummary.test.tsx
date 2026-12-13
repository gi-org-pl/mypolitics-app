import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { QuizFinderQuestion } from "@/types/quiz-finder";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeQuizFinderSummary } from "./HomeQuizFinderSummary";

const QUESTIONS: QuizFinderQuestion[] = [
  {
    id: "topic",
    name: createMessage("Temat"),
    text: createMessage("Co Cię ciekawi?"),
    weight: 2,
    answers: [
      { id: "history", label: createMessage("Historia") },
      { id: "any", label: createMessage("Wszystko jedno") },
    ],
  },
  {
    id: "time",
    name: createMessage("Czas"),
    text: createMessage("Ile masz czasu?"),
    weight: 2,
    answers: [
      { id: "short", label: createMessage("do 10 min") },
      { id: "any", label: createMessage("Wszystko jedno") },
    ],
  },
];

describe("<HomeQuizFinderSummary />", () => {
  describe("given every answer", () => {
    it("lists a pill per answer, in the order of the questions", () => {
      renderWithI18n(
        <HomeQuizFinderSummary
          questions={QUESTIONS}
          answers={["history", "any"]}
          onEdit={vi.fn()}
          onRestart={vi.fn()}
        />,
      );

      expect(
        within(screen.getByRole("list", { name: "Twoje odpowiedzi" }))
          .getAllByRole("button")
          .map((chip) => chip.textContent),
      ).toEqual(["Temat: Historia", "Czas: Wszystko jedno"]);
    });
  });

  describe("when a pill or the button that starts over is pressed", () => {
    it("opens that question again, or starts over", () => {
      const onEdit = vi.fn();
      const onRestart = vi.fn();

      renderWithI18n(
        <HomeQuizFinderSummary
          questions={QUESTIONS}
          answers={["history", "short"]}
          onEdit={onEdit}
          onRestart={onRestart}
        />,
      );

      fireEvent.click(
        screen.getByRole("button", {
          name: "Zmień odpowiedź - Czas: do 10 min",
        }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Zacznij od nowa" }));

      expect(onEdit).toHaveBeenCalledWith(1);
      expect(onRestart).toHaveBeenCalledTimes(1);
    });
  });
});
