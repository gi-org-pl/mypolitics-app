import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { Footer } from "./Footer";
import { LONG_COLUMNS } from "./Footer.fixtures";

const renderFooter = () =>
  renderWithConsent(<Footer />, createConsentValue(), PATHS.terms);

const getNavigation = () =>
  within(screen.getByRole("navigation", { name: "Nawigacja w stopce" }));

describe("<Footer />", () => {
  describe("given any page", () => {
    it("renders the brand row with the current year and both logos", () => {
      renderFooter();

      const footer = within(screen.getByRole("contentinfo"));

      expect(
        footer.getByText(`© ${new Date().getFullYear()}`),
      ).toBeInTheDocument();
      expect(
        footer.getByRole("img", { name: "myPolitics" }),
      ).toBeInTheDocument();
      expect(
        footer.getByRole("link", { name: "Generacja Innowacja" }),
      ).toHaveAttribute("href", PATHS.generacjaInnowacja);
    });

    it("renders a link to every social profile", () => {
      renderFooter();

      const footer = within(screen.getByRole("contentinfo"));

      expect(
        footer.getAllByRole("link", { name: /^Odwiedź nasz/ }),
      ).toHaveLength(7);
    });

    it("names its columns, in the order of the design", () => {
      renderFooter();

      expect(
        getNavigation()
          .getAllByRole("heading", { level: 2 })
          .map((heading) => heading.textContent),
      ).toEqual(["myPolitics", "Dokumenty", "Fundacja", "Ustawienia"]);
    });

    it("links every page of its columns", () => {
      renderFooter();

      expect(
        getNavigation()
          .getAllByRole("link")
          .map((link) => [link.textContent, link.getAttribute("href")]),
      ).toEqual([
        ["Quizy", PATHS.quizzes],
        ["Edukacja", PATHS.edu],
        ["Stwórz quiz", PATHS.editorLanding],
        ["Jak liczymy wyniki", PATHS.howItWorks],
        ["Dane", PATHS.data],
        ["Regulamin", PATHS.terms],
        ["Prywatność", PATHS.privacy],
        ["RODO", PATHS.gdpr],
        ["O nas", PATHS.generacjaInnowacja],
        ["Kontakt", PATHS.generacjaInnowacjaContact],
      ]);
    });

    it("opens only the pages outside the app in a new tab", () => {
      renderFooter();

      expect(
        getNavigation()
          .getAllByRole("link")
          .filter((link) => link.getAttribute("target") === "_blank")
          .map((link) => link.textContent),
      ).toEqual(["Dane", "O nas", "Kontakt"]);
    });

    it("ends with the cookie settings and the stop-motion button, also where nothing moves", () => {
      renderFooter();

      const buttons = getNavigation().getAllByRole("button");

      expect(buttons).toHaveLength(2);
      expect(buttons[0]).toHaveAccessibleName("Ustawienia cookies");
      expect(buttons[1]).toHaveAccessibleName(/ruch$/);
    });
  });

  describe("given other columns", () => {
    it("renders each of them with all its items", () => {
      renderWithI18n(
        <MemoryRouter>
          <Footer columns={LONG_COLUMNS} />
        </MemoryRouter>,
      );

      const lists = getNavigation().getAllByRole("list");

      expect(
        lists.map((list) => within(list).getAllByRole("listitem").length),
      ).toEqual(LONG_COLUMNS.map(({ items }) => items.length));
    });
  });
});
