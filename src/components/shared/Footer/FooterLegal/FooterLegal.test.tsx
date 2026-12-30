import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { FooterLegal } from "./FooterLegal";
import { LoopingPlace } from "./FooterMotionButton/FooterMotionButton.fixtures";

const renderLegal = () =>
  renderWithI18n(
    <MemoryRouter>
      <FooterLegal />
    </MemoryRouter>,
  );

describe("<FooterLegal />", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("given any page", () => {
    it("renders a navigation landmark named as the footer navigation", () => {
      renderLegal();

      expect(
        screen.getByRole("navigation", { name: "Nawigacja w stopce" }),
      ).toBeInTheDocument();
    });

    it("lists the educational section, how results are calculated, terms, privacy and about in that order", () => {
      renderLegal();

      expect(
        within(screen.getByRole("navigation"))
          .getAllByRole("link")
          .map((link) => link.textContent),
      ).toEqual([
        "Edukacja",
        "Jak liczymy wyniki",
        "Regulamin",
        "Prywatność",
        "O nas",
      ]);
    });

    it("links each of them to its page", () => {
      renderLegal();

      expect(screen.getByRole("link", { name: "Edukacja" })).toHaveAttribute(
        "href",
        PATHS.edu,
      );
      expect(
        screen.getByRole("link", { name: "Jak liczymy wyniki" }),
      ).toHaveAttribute("href", PATHS.howItWorks);
      expect(screen.getByRole("link", { name: "Regulamin" })).toHaveAttribute(
        "href",
        PATHS.terms,
      );
      expect(screen.getByRole("link", { name: "Prywatność" })).toHaveAttribute(
        "href",
        PATHS.privacy,
      );
      expect(screen.getByRole("link", { name: "O nas" })).toHaveAttribute(
        "href",
        PATHS.generacjaInnowacja,
      );
    });

    it("shows keyboard focus on every link as the shared outline", () => {
      renderLegal();

      for (const link of screen.getAllByRole("link")) {
        expect(link).toHaveClass(...FOCUS_CLASS_NAME.split(" "));
      }
    });

    it("underlines every link under the pointer", () => {
      renderLegal();

      for (const link of screen.getAllByRole("link")) {
        expect(link).toHaveClass("hover:underline");
      }
    });
  });

  describe("given a page where something moves by itself", () => {
    it("ends with the stop-motion button, the last stop of the keyboard on the page", () => {
      stubReducedMotion(false);
      renderWithI18n(
        <MemoryRouter>
          <LoopingPlace />
          <FooterLegal />
        </MemoryRouter>,
      );

      expect(screen.getAllByRole("button").at(-1)).toHaveAccessibleName(
        "Zatrzymaj ruch",
      );
    });
  });
});
