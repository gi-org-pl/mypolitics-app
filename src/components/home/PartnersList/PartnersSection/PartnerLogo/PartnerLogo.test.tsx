import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PartnerLogo } from "./PartnerLogo";

const DEMAGOG = {
  title: "Stowarzyszenie Demagog",
  logoUrl: "/assets/demagog.svg",
  www: "https://demagog.org.pl/analiza",
};

describe("<PartnerLogo />", () => {
  describe("given a partner with a page", () => {
    it("makes the tile one link to the page, opened in a new tab", () => {
      renderWithI18n(<PartnerLogo partner={DEMAGOG} />);

      const link = screen.getByRole("link", {
        name: "Stowarzyszenie Demagog (otwiera się w nowej karcie)",
      });

      expect(link).toHaveAttribute("href", DEMAGOG.www);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link).toHaveClass("size-full");
      // The mark takes its colour while its group is hovered.
      expect(link).toHaveClass("group");
      expect(
        screen.getByRole("img", { name: "Stowarzyszenie Demagog" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a partner without a page", () => {
    it("shows its mark alone, without a link, and keeps it grey", () => {
      const { container } = renderWithI18n(
        <PartnerLogo
          partner={{ title: "Polskie Radio", logoUrl: "/pr.svg" }}
        />,
      );

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(
        screen.getByRole("img", { name: "Polskie Radio" }),
      ).toBeInTheDocument();
      expect(container.querySelector(".group")).toBeNull();
    });
  });

  describe("given a partner without a logo file", () => {
    it("names the link by the partner and shows the name in the tile", () => {
      renderWithI18n(
        <PartnerLogo
          partner={{ title: "Zgrzyt", www: "https://youtu.be/qfGTeHu4uss" }}
        />,
      );

      expect(
        screen.getByRole("link", {
          name: "Zgrzyt (otwiera się w nowej karcie)",
        }),
      ).toHaveTextContent("Zgrzyt");
    });
  });
});
