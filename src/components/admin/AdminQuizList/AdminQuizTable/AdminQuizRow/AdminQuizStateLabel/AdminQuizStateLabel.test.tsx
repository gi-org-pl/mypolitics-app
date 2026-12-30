import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizStateLabel } from "./AdminQuizStateLabel";

describe("<AdminQuizStateLabel />", () => {
  describe("given a published version", () => {
    it("names it quietly", () => {
      renderWithI18n(<AdminQuizStateLabel status="PUBLISHED" isPublic />);

      expect(screen.getByTitle("Opublikowany")).not.toHaveClass("font-bold");
    });
  });

  describe("given a published version that only its link opens", () => {
    it("says so", () => {
      renderWithI18n(
        <AdminQuizStateLabel status="PUBLISHED" isPublic={false} />,
      );

      expect(screen.getByText("Tylko z linkiem")).toBeInTheDocument();
    });
  });

  describe("given a version in another status", () => {
    it("names it in bold", () => {
      renderWithI18n(<AdminQuizStateLabel status="DRAFT" isPublic />);

      expect(screen.getByTitle("Szkic")).toHaveClass("font-bold");
    });
  });

  describe("given a shorter name for a phone", () => {
    it("shows it there and keeps the full name for assistive technology", () => {
      renderWithI18n(
        <AdminQuizStateLabel
          status="READY_FOR_REVIEW"
          isPublic
          phoneLabel="Czeka"
        />,
      );

      expect(screen.getByText("Czeka")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("Czeka na sprawdzenie")).toHaveClass(
        "max-md:sr-only",
      );
    });
  });
});
