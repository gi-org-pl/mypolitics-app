import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import {
  toReviewedQuiz,
  toReviewedVersions,
} from "@/utils/admin/quizzes/reviewedQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizFacts } from "./AdminQuizFacts";
import type { AdminQuizFactsProps } from "./AdminQuizFacts.types";

const { survey } = toReviewedQuiz("waiting-2").details;

const setup = (props: Partial<AdminQuizFactsProps> = {}) =>
  renderWithI18n(
    <MemoryRouter>
      <AdminQuizFacts
        survey={survey}
        slugs={["transport", "autobusy"]}
        status="READY_FOR_REVIEW"
        isPublic
        versions={[]}
        {...props}
      />
    </MemoryRouter>,
  );

describe("<AdminQuizFacts />", () => {
  describe("given a quiz in review with two addresses", () => {
    it("shows the status, the main address, the questions and the day", () => {
      const { container } = setup();

      expect(screen.getByText("Czeka na sprawdzenie")).toBeVisible();
      expect(screen.getByText("transport +1")).toBeVisible();
      expect(screen.queryByRole("link")).toBeNull();
      expect(screen.getByRole("listitem")).toHaveTextContent(
        `${survey.questions.length} pyta`,
      );
      expect(container.querySelector("time")).toHaveTextContent("27.12.2026");
    });
  });

  describe("given a published quiz", () => {
    it("leads to its page", () => {
      setup({ status: "PUBLISHED" });

      expect(screen.getByRole("link")).toHaveAttribute(
        "href",
        "/quizzes/transport",
      );
    });
  });

  describe("given neither an address nor a day", () => {
    it("leaves both out", () => {
      const { container } = setup({
        slugs: [],
        survey: { ...survey, createdAt: undefined },
      });

      expect(screen.queryByText("Brak adresu")).toBeNull();
      expect(container.querySelector("time")).toBeNull();
    });
  });

  describe("given a quiz with versions", () => {
    it("has the switch between them", () => {
      setup({ versions: toReviewedVersions(3) });

      expect(
        screen.getByRole("button", { name: "Wersja 3 z 3" }),
      ).toBeEnabled();
    });
  });
});
