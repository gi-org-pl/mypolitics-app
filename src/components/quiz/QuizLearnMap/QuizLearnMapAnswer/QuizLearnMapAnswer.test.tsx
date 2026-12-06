import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizLearnMapAnswer } from "./QuizLearnMapAnswer";

describe("<QuizLearnMapAnswer />", () => {
  describe("before it comes in", () => {
    it("is out of sight, to the left", () => {
      render(
        <ul>
          <QuizLearnMapAnswer
            color="#4eb96f"
            widthClassName="w-1/2"
            isShown={false}
          />
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveClass(
        "opacity-0",
        "-translate-x-6",
      );
    });
  });

  describe("once it came in", () => {
    it("is shown, with its colour and bar", () => {
      render(
        <ul>
          <QuizLearnMapAnswer color="#4eb96f" widthClassName="w-1/2" isShown />
        </ul>,
      );

      const answer = screen.getByRole("listitem");

      expect(answer).toHaveClass("opacity-100");
      expect(answer.firstElementChild).toHaveStyle({
        "--answer-color": "#4eb96f",
      });
      expect(answer.lastElementChild).toHaveClass("w-1/2");
    });
  });
});
