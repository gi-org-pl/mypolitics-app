import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingAudiences } from "./EditorLandingAudiences";

describe("<EditorLandingAudiences />", () => {
  describe("when it is rendered", () => {
    it("leads to the page of each kind of author, the whole card the link", () => {
      renderWithI18n(
        <MemoryRouter>
          <EditorLandingAudiences />
        </MemoryRouter>,
      );

      const section = screen.getByRole("region", { name: "Dla kogo" });

      expect(
        within(section)
          .getAllByRole("link")
          .map((link) => [
            link.getAttribute("href"),
            link.textContent?.startsWith("Nauczyciele") ||
              link.textContent?.startsWith("Rady młodzieżowe") ||
              link.textContent?.startsWith("Organizacje") ||
              link.textContent?.startsWith("Twórcy"),
          ]),
      ).toEqual([
        [PATHS.editorLandingTeachers, true],
        [PATHS.editorLandingYouthCouncils, true],
        [PATHS.editorLandingOrganisations, true],
        [PATHS.editorLandingCreators, true],
      ]);
    });
  });
});
