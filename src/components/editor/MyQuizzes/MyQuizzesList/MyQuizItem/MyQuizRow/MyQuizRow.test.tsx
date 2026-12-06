import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { MyQuiz, MyQuizAction } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createMyQuizHandlers } from "@/utils/vitest/my-quizzes/createMyQuizHandlers";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizRow } from "./MyQuizRow";

const render = (quiz: MyQuiz, action?: MyQuizAction) =>
  renderWithI18n(
    <MemoryRouter>
      <MyQuizRow
        quiz={quiz}
        action={action}
        handlers={createMyQuizHandlers()}
      />
    </MemoryRouter>,
  );

describe("<MyQuizRow />", () => {
  describe("given a draft of this browser", () => {
    it("is an article with the link, the status line, the device icon and the menu", () => {
      render(createMyQuiz({ id: "d1", title: "Szkoła marzeń" }), {
        kind: "open",
        to: "/editor/d1",
      });

      const row = screen.getByRole("article", { name: "Szkoła marzeń" });

      expect(
        within(row).getByRole("link", { name: "Szkoła marzeń" }),
      ).toBeVisible();
      expect(within(row).getByText("Szkic")).toBeVisible();
      expect(
        within(row).getByRole("img", { name: "Na tym urządzeniu" }),
      ).toBeVisible();
      expect(
        within(row).getByRole("button", { name: "Więcej: Szkoła marzeń" }),
      ).toHaveClass("border");
      expect(row).toHaveClass("hover:bg-gi-ash-hover");
    });
  });

  describe("given a quiz with nothing to open", () => {
    it("does not light up under the pointer", () => {
      render(createMyQuiz({ source: "account", status: "published" }));

      expect(screen.getByRole("article")).not.toHaveClass(
        "hover:bg-gi-ash-hover",
      );
    });
  });
});
