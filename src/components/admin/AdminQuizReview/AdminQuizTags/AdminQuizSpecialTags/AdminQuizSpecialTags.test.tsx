import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AdminSurvey } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { toAdminSpecialTags } from "../utils/toAdminSpecialTags";
import { AdminQuizSpecialTags } from "./AdminQuizSpecialTags";

// A fictional published quiz tagged hero.
const IDENTITY: AdminSurvey = {
  id: "quiz-identity",
  title: "Quiz Tożsamościowy",
  status: "PUBLISHED",
};

const renderSpecialTags = (heroElsewhere: AdminSurvey[] = []) =>
  renderWithI18n(
    <MemoryRouter>
      <AdminQuizSpecialTags
        heading="Tagi specjalne"
        specialTags={toAdminSpecialTags(["listing"])}
        heroElsewhere={heroElsewhere}
        onToggle={vi.fn()}
      />
    </MemoryRouter>,
  );

describe("<AdminQuizSpecialTags />", () => {
  describe("given the special tags of a quiz", () => {
    it("lists each under its heading as a switch, in the order of the dictionary", () => {
      renderSpecialTags();

      const region = screen.getByRole("region", { name: "Tagi specjalne" });

      expect(
        within(region)
          .getAllByRole("switch")
          .map((toggle) => toggle.getAttribute("aria-checked")),
      ).toEqual(["false", "false", "true", "false", "false", "false", "false"]);
      expect(
        within(region).getByRole("switch", { name: "Na liście" }),
      ).toBeChecked();
      expect(
        within(region).getByRole("switch", { name: "Quiz edukacyjny" }),
      ).not.toBeChecked();
      expect(
        within(region).getByRole("switch", { name: "Quiz partnera" }),
      ).not.toBeChecked();
      expect(
        within(region).getByRole("switch", { name: "Sonda badawcza" }),
      ).not.toBeChecked();
      expect(
        within(region).getByRole("switch", { name: "Bez sondy badawczej" }),
      ).not.toBeChecked();
    });
  });

  describe("given another quiz that is the hero", () => {
    it("names it under the hero only", () => {
      renderSpecialTags([IDENTITY]);

      expect(
        screen.getByRole("switch", { name: "Główny quiz" }),
      ).toHaveAccessibleDescription(
        "Głównym quizem jest teraz Quiz Tożsamościowy.",
      );
      expect(
        screen.getByRole("switch", { name: "Wyróżnione" }),
      ).not.toHaveAccessibleDescription();
      expect(screen.getAllByRole("link")).toHaveLength(1);
    });
  });
});
