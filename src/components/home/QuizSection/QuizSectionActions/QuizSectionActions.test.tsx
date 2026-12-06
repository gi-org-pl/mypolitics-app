import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizSectionActions } from "./QuizSectionActions";

const SHOW_MORE_NAME = "Zobacz więcej";

const renderActions = () => {
  const onShowMore = vi.fn();

  renderWithI18n(<QuizSectionActions onShowMore={onShowMore} />);

  return { onShowMore };
};

describe("<QuizSectionActions />", () => {
  describe("when it is rendered", () => {
    it("renders the one button for more quizzes, and none for an own quiz", () => {
      renderActions();

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual([SHOW_MORE_NAME]);
    });

    it("draws keyboard focus on the button as the shared outline", () => {
      renderActions();

      expect(screen.getByRole("button", { name: SHOW_MORE_NAME })).toHaveClass(
        ...FOCUS_CLASS_NAME.split(" "),
      );
    });
  });

  describe("when the button for more quizzes is pressed", () => {
    it("calls onShowMore", () => {
      const { onShowMore } = renderActions();

      fireEvent.click(screen.getByRole("button", { name: SHOW_MORE_NAME }));

      expect(onShowMore).toHaveBeenCalledTimes(1);
    });
  });
});
