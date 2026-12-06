import { fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { MyQuiz, MyQuizAction } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createMyQuizHandlers } from "@/utils/vitest/my-quizzes/createMyQuizHandlers";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizCard } from "./MyQuizCard";

const render = (quiz: MyQuiz, action?: MyQuizAction) =>
  renderWithI18n(
    <MemoryRouter>
      <MyQuizCard
        quiz={quiz}
        preview={{
          colors: ["#945BA4", "#00B3DB"],
          orientations: [{ color: "#945BA4" }, { color: "#00B3DB" }],
          questionCount: 12,
        }}
        action={action}
        handlers={createMyQuizHandlers()}
      />
    </MemoryRouter>,
  );

describe("<MyQuizCard />", () => {
  describe("given a draft of this browser", () => {
    it("is an article named after the quiz with its status, mark, menu, link and facts", () => {
      render(createMyQuiz({ id: "d1", title: "Szkoła marzeń" }), {
        kind: "open",
        to: "/editor/d1",
      });

      const card = screen.getByRole("article", { name: "Szkoła marzeń" });

      expect(within(card).getByText("Szkic")).toBeVisible();
      expect(within(card).getByText("Na tym urządzeniu")).toBeVisible();
      expect(
        within(card).getByRole("link", { name: "Szkoła marzeń" }),
      ).toHaveAttribute("href", "/editor/d1");
      expect(
        within(card).getByRole("button", { name: "Więcej: Szkoła marzeń" }),
      ).toBeVisible();
      expect(within(card).getByText("12 pytań")).toBeInTheDocument();
      expect(
        screen.getAllByTestId("orientation-avatar").length,
      ).toBeGreaterThan(0);
    });
  });

  describe("given a quiz of the account", () => {
    it("has no device mark", () => {
      render(createMyQuiz({ source: "account", status: "in-review" }));

      expect(screen.queryByText("Na tym urządzeniu")).toBeNull();
    });
  });

  describe("when its menu is open", () => {
    it("rises over the cards around it", () => {
      render(createMyQuiz());

      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));

      expect(screen.getByRole("article")).toHaveClass(
        "has-[[aria-expanded=true]]:z-30",
      );
      expect(screen.getByRole("menu")).toBeVisible();
    });
  });
});
