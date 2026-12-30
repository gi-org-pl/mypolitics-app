import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { toReviewedQuiz } from "@/utils/admin/quizzes/reviewedQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizReviewHeader } from "./AdminQuizReviewHeader";
import type { AdminQuizReviewHeaderProps } from "./AdminQuizReviewHeader.types";

const { survey } = toReviewedQuiz("waiting-1").details;

const setup = (props: Partial<AdminQuizReviewHeaderProps> = {}) => {
  const onOpen = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <AdminQuizReviewHeader
        survey={survey}
        slugs={["woda"]}
        status="READY_FOR_REVIEW"
        isPublic
        versions={[]}
        owner={{ kind: "none" }}
        canChangeOwner
        onOpen={onOpen}
        {...props}
      />
    </MemoryRouter>,
  );

  return onOpen;
};

describe("<AdminQuizReviewHeader />", () => {
  describe("given a quiz in review", () => {
    it("shows the way back, the title, and the way to its content", () => {
      setup();

      const back = screen.getByRole("link", { name: "Quizy" });

      expect(back).toHaveAttribute("href", "/admin/quizzes");
      expect(back).toHaveClass("hover:underline");
      expect(
        screen.getByRole("heading", { name: "Jak oszczędzać wodę w mieście?" }),
      ).toBeVisible();
      expect(
        screen.getByRole("link", { name: "Otwórz w edytorze" }),
      ).toHaveAttribute("href", "/admin/quizzes/waiting-1/editor");
      expect(screen.queryByRole("img", { name: "Oficjalny quiz" })).toBeNull();
    });
  });

  describe("given an official quiz", () => {
    it("is marked as one", () => {
      setup({ type: "OFFICIAL" });

      expect(screen.getByRole("img", { name: "Oficjalny quiz" })).toBeVisible();
    });
  });

  describe("given a published quiz that is not listed, without a title", () => {
    it("says so and names the quiz as untitled", () => {
      setup({
        status: "PUBLISHED",
        isPublic: false,
        survey: { ...survey, name: undefined },
      });

      expect(screen.getByText("Tylko z linkiem")).toBeVisible();
      expect(
        screen.getByRole("heading", { name: "Quiz bez tytułu" }),
      ).toBeVisible();
    });
  });

  describe("given a reviewer who is not an admin", () => {
    it("shows the account the API gave, without its change", () => {
      setup({
        canChangeOwner: false,
        owner: {
          kind: "account",
          account: { id: "a1", email: "ala@example.com", name: "Ala Nowak" },
        },
      });

      expect(screen.getByRole("region", { name: "Konto" })).toHaveTextContent(
        "Ala Nowak",
      );
      expect(screen.queryByRole("button", { name: /konto$/ })).toBeNull();
    });

    it("offers the moves alone when the API refused the account", () => {
      setup({
        canChangeOwner: false,
        owner: { kind: "unknown", accountId: "a1" },
      });

      expect(screen.queryByRole("region", { name: "Konto" })).toBeNull();
      expect(screen.getByRole("button", { name: "Opublikuj" })).toBeEnabled();
    });
  });

  describe("when a move or the account's button is pressed", () => {
    it("opens its dialog", () => {
      const onOpen = setup();

      fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));
      fireEvent.click(screen.getByRole("button", { name: "Przypisz konto" }));

      expect(onOpen.mock.calls).toEqual([["approve"], ["owner"]]);
    });
  });
});
