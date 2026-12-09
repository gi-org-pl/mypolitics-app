import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PartnerMark } from "./PartnerMark";

describe("<PartnerMark />", () => {
  describe("given an organisation with a logo", () => {
    it("shows the logo named by the organisation, loaded lazily", () => {
      renderWithI18n(
        <PartnerMark partner={{ title: "Onet", logoUrl: "/onet.svg" }} />,
      );

      const logo = screen.getByRole("img", { name: "Onet" });

      expect(logo).toHaveAttribute("src", "/onet.svg");
      expect(logo).toHaveAttribute("loading", "lazy");
    });

    it("is grey at rest and in colour on hover and focus", () => {
      renderWithI18n(
        <PartnerMark partner={{ title: "Onet", logoUrl: "/onet.svg" }} />,
      );

      expect(screen.getByRole("img")).toHaveClass(
        "grayscale",
        "opacity-70",
        "group-hover:grayscale-0",
        "group-focus-within:grayscale-0",
        "h-5.5",
        "md:h-7",
      );
    });
  });

  describe("given a square mark", () => {
    it("gives it more height than a wordmark", () => {
      renderWithI18n(
        <PartnerMark
          partner={{ title: "Młode Kresy", logoUrl: "/mk.png", isSquare: true }}
        />,
      );

      expect(screen.getByRole("img")).toHaveClass("h-9", "md:h-11");
    });
  });

  describe("given an organisation without a logo file", () => {
    it("shows its name in grey bold type that takes the colour on hover and focus", () => {
      renderWithI18n(<PartnerMark partner={{ title: "Zgrzyt" }} />);

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(screen.getByText("Zgrzyt")).toHaveClass(
        "font-bold",
        "text-gi-dark-gray",
        "group-hover:text-gi-primary",
        "group-focus-within:text-gi-primary",
      );
    });
  });
});
