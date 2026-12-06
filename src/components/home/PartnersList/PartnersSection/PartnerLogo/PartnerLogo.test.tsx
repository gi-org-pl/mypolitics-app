import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PartnerLogo } from "./PartnerLogo";

const DEMAGOG = {
  title: "Stowarzyszenie Demagog",
  logoUrl: "/assets/demagog.png",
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
    });
  });

  describe("given a partner without a page", () => {
    it("shows the logo alone, named by the partner", () => {
      renderWithI18n(
        <PartnerLogo
          partner={{ title: "Polskie Radio", logoUrl: "/pr.png" }}
        />,
      );

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(
        screen.getByRole("img", { name: "Polskie Radio" }),
      ).toHaveAttribute("src", "/pr.png");
    });
  });

  describe("given any logo", () => {
    it("is grey at rest, in colour on hover and focus, and loads lazily", () => {
      renderWithI18n(<PartnerLogo partner={DEMAGOG} />);

      const logo = screen.getByRole("img", { name: "Stowarzyszenie Demagog" });

      expect(logo).toHaveClass(
        "grayscale",
        "opacity-70",
        "group-hover:grayscale-0",
        "group-focus-within:grayscale-0",
      );
      expect(logo).toHaveAttribute("loading", "lazy");
      expect(logo).toHaveClass("h-5.5", "md:h-7");
    });
  });

  describe("given a square mark", () => {
    it("gives it more height than a wordmark", () => {
      renderWithI18n(
        <PartnerLogo
          partner={{ title: "Młode Kresy", logoUrl: "/mk.png", isSquare: true }}
        />,
      );

      expect(screen.getByRole("img", { name: "Młode Kresy" })).toHaveClass(
        "h-9",
        "md:h-11",
      );
    });
  });
});
