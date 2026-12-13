import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ReviewBanner } from "./ReviewBanner";

describe("<ReviewBanner />", () => {
  describe("given a quiz waiting for review", () => {
    it("says it waits, in full on a computer and in one line on a phone", () => {
      renderWithI18n(<ReviewBanner status="in_review" note="Stara uwaga" />);

      expect(screen.getByText("Quiz czeka na sprawdzenie")).toHaveClass(
        "hidden",
        "md:block",
      );
      expect(
        screen.getByText("Czeka na sprawdzenie. Edycja wróci po wycofaniu."),
      ).toHaveClass("md:hidden");
      expect(screen.queryByText("Stara uwaga")).toBeNull();
    });
  });

  describe("given an admin session's quiz waiting for review", () => {
    it("links to the quiz in the moderation panel instead of explaining the review", () => {
      renderWithI18n(
        <MemoryRouter>
          <ReviewBanner status="in_review" moderationPath="/admin/quizzes/s1" />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("link", { name: "Otwórz w panelu moderacji" }),
      ).toHaveAttribute("href", "/admin/quizzes/s1");
      expect(screen.getByText("Quiz czeka na sprawdzenie")).not.toHaveClass(
        "hidden",
      );
      expect(
        screen.queryByText("Czeka na sprawdzenie. Edycja wróci po wycofaniu."),
      ).toBeNull();
    });
  });

  describe("given an admin session's quiz published from the editor", () => {
    it("says it is published and links to it in the moderation panel", () => {
      renderWithI18n(
        <MemoryRouter>
          <ReviewBanner status="approved" moderationPath="/admin/quizzes/v2" />
        </MemoryRouter>,
      );

      expect(screen.getByText("Quiz opublikowany")).toBeVisible();
      expect(
        screen.getByRole("link", { name: "Otwórz w panelu moderacji" }),
      ).toHaveAttribute("href", "/admin/quizzes/v2");
    });
  });

  describe("given a draft with a review note", () => {
    it("shows the note", () => {
      renderWithI18n(<ReviewBanner status="draft" note="Popraw pytanie 2" />);

      expect(screen.getByRole("status")).toHaveTextContent(
        "Uwagi ze sprawdzeniaPopraw pytanie 2",
      );
    });
  });

  describe.each([
    ["a draft without a note", "draft", undefined],
    ["a draft with an empty note", "draft", "  "],
    ["an approved quiz", "approved", "Uwaga"],
  ] as const)("given %s", (_, status, note) => {
    it("shows nothing", () => {
      const { container } = renderWithI18n(
        <ReviewBanner status={status} note={note} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
