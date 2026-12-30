import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { QuestionStops } from "./QuestionStops";

const [{ possibleAnswers }] = createHolidayExample().quiz.questions;

describe("<QuestionStops />", () => {
  describe("given a question that has an answer", () => {
    it("draws that answer pressed, and the others not", () => {
      render(
        <QuestionStops
          possibleAnswers={possibleAnswers}
          given={possibleAnswers[1]}
          onAnswer={vi.fn()}
        />,
      );

      expect(
        screen
          .getAllByRole("button")
          .map((button) => button.getAttribute("aria-pressed")),
      ).toEqual(["false", "true", "false", "false"]);
    });
  });

  describe("given a skipped question", () => {
    it("has the four answers of the scale, none of them pressed", () => {
      render(
        <QuestionStops possibleAnswers={possibleAnswers} onAnswer={vi.fn()} />,
      );

      expect(screen.getAllByRole("button", { pressed: false })).toHaveLength(4);
    });
  });

  describe("when an answer is pressed", () => {
    it("says which step of the scale it is", () => {
      const onAnswer = vi.fn();

      render(
        <QuestionStops possibleAnswers={possibleAnswers} onAnswer={onAnswer} />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: possibleAnswers[3].text }),
      );

      expect(onAnswer).toHaveBeenCalledExactlyOnceWith("strongly-disagree");
    });
  });
});
