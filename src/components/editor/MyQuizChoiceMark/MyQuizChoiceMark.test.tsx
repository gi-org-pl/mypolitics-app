import {
  fireEvent,
  render as renderPlain,
  screen,
} from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { MyQuizChoice } from "@/types/my-quizzes";
import { createMyQuizChoice } from "@/utils/vitest/my-quizzes/createMyQuizChoice";

import { MyQuizChoiceMark } from "./MyQuizChoiceMark";

const render = (overrides: Partial<MyQuizChoice> = {}) => {
  const choice = createMyQuizChoice(overrides);

  return {
    ...renderPlain(
      <>
        <h3 id="title">Miasto</h3>
        <MyQuizChoiceMark titleId="title" choice={choice} />
      </>,
    ),
    choice,
  };
};

describe("<MyQuizChoiceMark />", () => {
  describe("given a quiz that can be chosen", () => {
    it("is a checkbox with the quiz's name over the whole card", () => {
      const { choice } = render();
      const checkbox = screen.getByRole("checkbox", { name: "Miasto" });

      expect(checkbox).not.toBeChecked();
      expect(checkbox).toHaveClass("after:inset-0");

      fireEvent.click(checkbox);

      expect(choice.onToggle).toHaveBeenCalledTimes(1);
    });

    it("has an outline that is seen on white while it is empty", () => {
      render();

      expect(screen.getByRole("checkbox")).toHaveClass("border-gi-dark-gray");
      expect(screen.getByRole("checkbox")).not.toHaveClass(
        "border-gi-dark-ash",
      );
    });

    it("is ticked once chosen", () => {
      render({ isChosen: true });

      expect(screen.getByRole("checkbox")).toBeChecked();
    });
  });

  describe("while the batch runs", () => {
    it("cannot be changed", () => {
      render({ isChosen: true, isLocked: true });

      expect(screen.getByRole("checkbox")).toBeDisabled();
    });

    it("is a spinner on the quiz on its way", () => {
      const { container } = render({ isLocked: true, isSending: true });

      expect(screen.queryByRole("checkbox")).toBeNull();
      expect(container.querySelector("img")).toHaveClass(
        "animate-spin",
        "motion-reduce:animate-none",
      );
    });
  });

  describe("given a quiz that cannot be chosen", () => {
    it("has no checkbox", () => {
      render({ canChoose: false });

      expect(screen.queryByRole("checkbox")).toBeNull();
    });
  });
});
