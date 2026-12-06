import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { MyQuiz } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createMyQuizHandlers } from "@/utils/vitest/my-quizzes/createMyQuizHandlers";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizMenu } from "./MyQuizMenu";

const render = (
  quiz: MyQuiz = createMyQuiz({ title: "Szkoła marzeń" }),
  isBusy = false,
) => {
  const handlers = createMyQuizHandlers();

  renderWithI18n(
    <MemoryRouter>
      <MyQuizMenu
        quiz={quiz}
        layout="card"
        isBusy={isBusy}
        handlers={handlers}
      />
    </MemoryRouter>,
  );

  return { handlers };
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
      const { handlers } = render(
        createMyQuiz({ id: "a1", source: "account", status: "in-review" }),
      );

      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Kopia na tym urządzeniu" }),
      );

      expect(handlers.onCopy).toHaveBeenCalledWith("a1");
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("when deleting a draft is chosen", () => {
    it("closes the menu and asks for the deletion", () => {
      const quiz = createMyQuiz({ id: "d1", title: "Szkoła marzeń" });
      const { handlers } = render(quiz);

      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń" }));

      expect(handlers.onDelete).toHaveBeenCalledWith(quiz);
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("while a task on the quiz runs", () => {
    it("is busy and opens nothing", () => {
      render(undefined, true);

      const button = screen.getByRole("button", { name: /Więcej/ });

      expect(button).toBeDisabled();
      expect(button).toHaveAttribute("aria-busy", "true");
    });
  });
});
