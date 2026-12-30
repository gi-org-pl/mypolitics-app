import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { toReviewedQuiz } from "@/utils/admin/quizzes/reviewedQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizHeadline } from "./AdminQuizHeadline";

const { survey } = toReviewedQuiz("waiting-2").details;

const LOGO_URL = "https://example.com/logo.svg";

describe("<AdminQuizHeadline />", () => {
  describe("given a quiz whose logo replaces its title on the public pages", () => {
    it("shows the title in words", () => {
      renderWithI18n(
        <MemoryRouter>
          <AdminQuizHeadline
            survey={{ ...survey, logoUrl: LOGO_URL }}
            slugs={[]}
            status="READY_FOR_REVIEW"
            isPublic
            versions={[]}
          />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("heading", { name: survey.name }),
      ).toHaveTextContent(survey.name ?? "");
    });
  });

  describe("given a quiz with a long title", () => {
    it("shows the whole of it at every width", () => {
      renderWithI18n(
        <MemoryRouter>
          <AdminQuizHeadline
            survey={survey}
            slugs={[]}
            status="READY_FOR_REVIEW"
            isPublic
            versions={[]}
          />
        </MemoryRouter>,
      );
      const heading = screen.getByRole("heading", { name: survey.name });

      expect(heading.className).not.toMatch(/line-clamp|truncate/);
      expect(screen.getByText("Czeka na sprawdzenie")).toBeVisible();
    });
  });
});
