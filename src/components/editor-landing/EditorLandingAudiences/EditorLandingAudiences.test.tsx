import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingAudiences } from "./EditorLandingAudiences";

describe("<EditorLandingAudiences />", () => {
  describe("when it is rendered", () => {
    it("leads to the page of each kind of author, the whole card with its line the link", () => {
      renderWithI18n(
        <MemoryRouter>
          <EditorLandingAudiences />
        </MemoryRouter>,
      );

      const section = screen.getByRole("region", { name: "Dla kogo" });

      expect(
        within(section)
          .getAllByRole("link")
          .map((link) => [link.getAttribute("href"), link.textContent]),
      ).toEqual([
        [PATHS.editorLandingTeachers, "NauczycieleEdukacja poprzez zabawę."],
        [
          PATHS.editorLandingYouthCouncils,
          "Rady młodzieżowePoznaj głos lokalnej społeczności.",
        ],
        [
          PATHS.editorLandingOrganisations,
          "OrganizacjeZwiększ wpływ kampanii bądź warsztatu.",
        ],
        [
          PATHS.editorLandingCreators,
          "TwórcyQuiz dla widzów, czytelników albo Twojej społeczności.",
        ],
      ]);
    });
  });
});
