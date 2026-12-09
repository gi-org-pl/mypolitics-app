import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { EDU_SCENARIOS } from "@/constants/edu";
import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduGuideTeaser } from "./EduGuideTeaser";

const renderTeaser = (guideUrl?: string) =>
  renderWithI18n(
    <MemoryRouter>
      <EduGuideTeaser
        scenarios={EDU_SCENARIOS.slice(0, 3)}
        guidePath={PATHS.eduGuide}
        guideUrl={guideUrl}
      />
    </MemoryRouter>,
  );

describe("<EduGuideTeaser />", () => {
  describe("given three scenarios", () => {
    it("is a section named by its heading, listing them", () => {
      renderTeaser();

      const section = screen.getByRole("region", {
        name: "Dla nauczycieli i liderów",
      });

      expect(within(section).getAllByRole("listitem")).toHaveLength(3);
    });

    it("leads to the guide's page", () => {
      renderTeaser();

      expect(
        screen.getByRole("link", { name: "Zobacz wszystkie materiały" }),
      ).toHaveAttribute("href", PATHS.eduGuide);
    });
  });

  describe("given the guide's file", () => {
    it("offers its download", () => {
      renderTeaser("https://assets.mypolitics.pl/mypolitics/edu/poradnik.pdf");

      const link = screen.getByRole("link", { name: "Pobierz poradnik" });

      expect(link).toHaveAttribute(
        "href",
        "https://assets.mypolitics.pl/mypolitics/edu/poradnik.pdf",
      );
      expect(link).toHaveAttribute("download");
    });
  });

  describe("given no file of the guide yet", () => {
    it("offers no download", () => {
      renderTeaser();

      expect(
        screen.queryByRole("link", { name: "Pobierz poradnik" }),
      ).not.toBeInTheDocument();
    });
  });
});
