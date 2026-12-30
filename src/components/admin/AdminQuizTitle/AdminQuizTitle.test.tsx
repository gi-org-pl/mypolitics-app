import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import type { AdminQuizEntry } from "@/types/admin-quizzes";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";

import { AdminQuizTitle } from "./AdminQuizTitle";

const renderTitle = (change: Partial<AdminQuizEntry>) =>
  renderInRoutes(
    <AdminQuizTitle quiz={createAdminQuiz({ id: "quiz", ...change })} />,
    [PATHS.adminQuiz("quiz")],
  );

describe("AdminQuizTitle", () => {
  it("links the title to the review of the quiz, with its address", () => {
    renderTitle({ title: "Klimat", slugs: ["klimat", "pogoda"] });

    expect(screen.getByRole("link", { name: "Klimat" })).toHaveAttribute(
      "href",
      PATHS.adminQuiz("quiz"),
    );
    expect(screen.getByText(/klimat \+1/)).toBeInTheDocument();
  });

  it("marks an official quiz only", () => {
    const { unmount } = renderTitle({ type: "OFFICIAL" });

    expect(
      screen.getByRole("img", { name: "Oficjalny quiz" }),
    ).toBeInTheDocument();

    unmount();
    renderTitle({ type: "COMMUNITY" });

    expect(
      screen.queryByRole("img", { name: "Oficjalny quiz" }),
    ).not.toBeInTheDocument();
  });

  it("keeps the official mark beside the last word of the title", () => {
    renderTitle({ title: "Kompas wartości 2026", type: "OFFICIAL" });

    expect(
      screen
        .getByText("2026")
        .parentElement?.contains(
          screen.getByRole("img", { name: "Oficjalny quiz" }),
        ),
    ).toBe(true);
  });

  describe("given no address", () => {
    it("shows the one it takes over", () => {
      renderTitle({ slugs: [], takenOverSlugs: ["klimat"] });

      expect(screen.getByText("klimat")).toBeInTheDocument();
      expect(screen.queryByText("Brak adresu")).not.toBeInTheDocument();
    });

    it("says so while the quiz can still be published", () => {
      renderTitle({ slugs: [], status: "READY_FOR_REVIEW" });

      expect(screen.getByText("Brak adresu")).toBeInTheDocument();
    });

    it("says nothing once the quiz is closed", () => {
      renderTitle({ slugs: [], status: "REJECTED" });

      expect(screen.queryByText("Brak adresu")).not.toBeInTheDocument();
    });
  });
});
