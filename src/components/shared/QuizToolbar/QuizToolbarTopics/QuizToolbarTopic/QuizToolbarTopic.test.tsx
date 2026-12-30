import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { QuizToolbarTopic } from "./QuizToolbarTopic";

describe("<QuizToolbarTopic />", () => {
  describe("given a chosen topic", () => {
    it("is a pressed button named by the topic, with its picture", () => {
      render(
        <QuizToolbarTopic
          label="Historia"
          icon={{ kind: "set", id: "fa-scroll", color: "#F89D37" }}
          isChosen
          onClick={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Historia", pressed: true }),
      ).toBeInTheDocument();
      expect(screen.getByTestId("orientation-avatar")).toBeInTheDocument();
    });
  });

  describe("given no picture", () => {
    it("draws the one of all quizzes, for a phone and for the eye only", () => {
      const { container } = render(
        <QuizToolbarTopic
          label="Wszystkie"
          isChosen={false}
          onClick={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Wszystkie", pressed: false }),
      ).toBeInTheDocument();
      expect(
        container.querySelector("[aria-hidden='true']")?.parentElement,
      ).toHaveClass("md:hidden");
    });
  });

  describe("when it is pressed", () => {
    it("calls back", () => {
      const onClick = vi.fn();

      render(
        <QuizToolbarTopic label="Świat" isChosen={false} onClick={onClick} />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
