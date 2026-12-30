import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { toScaleDrawing } from "../utils/toScaleDrawing";
import { PressableStops } from "./PressableStops";

const QUESTION = createSurveyQuestion("q1", [], {
  possibleAnswers: [
    {
      id: "a",
      text: "Tak",
      step: "strongly-agree",
      weight: 2,
      orientationIds: [],
    },
    { id: "b", text: "Nie", step: "disagree", weight: 0, orientationIds: [] },
  ],
});

describe("<PressableStops />", () => {
  describe("given a question that has not every answer of the scale", () => {
    it("has a button for each answer it has", () => {
      render(
        <PressableStops
          stops={toScaleDrawing(QUESTION, [[]]).stops}
          onAnswer={vi.fn()}
        />,
      );

      expect(
        screen.getAllByRole("button").map(({ textContent }) => textContent),
      ).toEqual(["Tak", "Nie"]);
    });
  });

  describe("given a question that already has an answer", () => {
    it("draws that answer pressed, and the others not", () => {
      render(
        <PressableStops
          stops={
            toScaleDrawing(QUESTION, [[QUESTION.possibleAnswers[1]]]).stops
          }
          onAnswer={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Nie", pressed: true }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Tak", pressed: false }),
      ).toBeInTheDocument();
    });
  });

  describe("given a question without an answer yet", () => {
    it("has buttons that are not switches", () => {
      render(
        <PressableStops
          stops={toScaleDrawing(QUESTION, [[]]).stops}
          onAnswer={vi.fn()}
        />,
      );

      for (const button of screen.getAllByRole("button")) {
        expect(button).not.toHaveAttribute("aria-pressed");
      }
    });
  });

  describe("when an answer is pressed", () => {
    it("says which stop it is, and which element was pressed", () => {
      const onAnswer = vi.fn();

      render(
        <PressableStops
          stops={toScaleDrawing(QUESTION, [[]]).stops}
          onAnswer={onAnswer}
        />,
      );

      const button = screen.getByRole("button", { name: "Nie" });
      fireEvent.click(button);

      expect(onAnswer).toHaveBeenCalledExactlyOnceWith(2, button);
    });
  });
});
