import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbarMenuOption } from "./QuizToolbarMenuOption";
import type { QuizToolbarMenuOptionProps } from "./QuizToolbarMenuOption.types";

const renderOption = (props: Partial<QuizToolbarMenuOptionProps> = {}) => {
  const onClick = vi.fn();

  renderWithI18n(
    <QuizToolbarMenuOption
      label="20+ min"
      icon={{ kind: "clock", minutes: 40, color: "#0092B8" }}
      count={2}
      isChosen={false}
      onClick={onClick}
      {...props}
    />,
  );

  return onClick;
};

describe("<QuizToolbarMenuOption />", () => {
  describe("given an option that is not chosen", () => {
    it("says how many quizzes it lists, and reacts to a press", () => {
      const onClick = renderOption();
      const option = screen.getByRole("button", {
        name: /^20\+ min.*\(2 quizy\)$/,
        pressed: false,
      });

      fireEvent.click(option);

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a chosen option", () => {
    it("is pressed, without a count", () => {
      renderOption({ isChosen: true });

      expect(
        screen.getByRole("button", { name: "20+ min", pressed: true }),
      ).toBeInTheDocument();
    });
  });

  describe("given an option that would list nothing", () => {
    it("does not react, and can still be focused", () => {
      const onClick = renderOption({ count: 0 });
      const option = screen.getByRole("button", { name: /\(0 quizów\)$/ });

      option.focus();
      fireEvent.click(option);

      expect(option).toHaveFocus();
      expect(option).toHaveAttribute("aria-disabled", "true");
      expect(onClick).not.toHaveBeenCalled();
    });

    it("can be taken back while it is chosen", () => {
      const onClick = renderOption({ count: 0, isChosen: true });

      fireEvent.click(screen.getByRole("button", { name: "20+ min" }));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("given quizzes that are still being read", () => {
    it("shows no count", () => {
      renderOption({ count: undefined });

      expect(
        screen.getByRole("button", { name: "20+ min" }),
      ).toBeInTheDocument();
    });
  });
});
