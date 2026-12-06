import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { MyQuiz } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizMenu } from "./MyQuizMenu";

const render = (quiz: MyQuiz = createMyQuiz({ title: "Szkoła marzeń" })) => {
  const onCopy = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <MyQuizMenu quiz={quiz} layout="card" onCopy={onCopy} />
    </MemoryRouter>,
  );

  return { onCopy };
};

describe("<MyQuizMenu />", () => {
  describe("given a quiz", () => {
    it("is a closed button named after the quiz", () => {
      render();

      const button = screen.getByRole("button", {
        name: "Więcej: Szkoła marzeń",
      });

      expect(button).toHaveAttribute("aria-haspopup", "menu");
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("given a quiz without a title", () => {
    it("names it as the list does", () => {
      render(createMyQuiz({ title: undefined }));

      expect(
        screen.getByRole("button", { name: "Więcej: Bez tytułu" }),
      ).toBeVisible();
    });
  });

  describe("when it is pressed", () => {
    it("opens the menu of the quiz", () => {
      render();

      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));

      expect(screen.getByRole("button", { name: /Więcej/ })).toHaveAttribute(
        "aria-expanded",
        "true",
      );
      expect(screen.getByRole("menuitem", { name: "Wypróbuj" })).toBeVisible();
    });
  });

  describe("when Escape is pressed in the open menu", () => {
    it("closes it and gives the focus back to the button", () => {
      render();
      const button = screen.getByRole("button", { name: /Więcej/ });

      fireEvent.click(button);
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });

      expect(screen.queryByRole("menu")).toBeNull();
      expect(button).toHaveFocus();
    });
  });

  describe("when the copy of an account's quiz is chosen", () => {
    it("closes the menu and asks for the copy", () => {
      const { onCopy } = render(
        createMyQuiz({ id: "a1", source: "account", status: "in-review" }),
      );

      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Kopia na tym urządzeniu" }),
      );

      expect(onCopy).toHaveBeenCalledWith("a1");
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });
});
