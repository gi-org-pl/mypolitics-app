import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeHeroSample } from "./HomeHeroSample";

const ORIENTATION = {
  name: "Zielony postępowiec",
  imageUrl: "/zielony-postepowiec-m.png",
};

describe("<HomeHeroSample />", () => {
  describe("given an identity and a confidence", () => {
    it("shows the identity's symbol and name", () => {
      renderWithI18n(
        <HomeHeroSample orientation={ORIENTATION} confidence={87} />,
      );

      expect(screen.getByTestId("orientation-avatar")).toHaveClass(
        "size-18",
        "md:size-22",
      );
      expect(screen.getByText("Zielony postępowiec")).toBeInTheDocument();
    });

    it("draws the confidence as a bar and a percentage", () => {
      renderWithI18n(
        <HomeHeroSample orientation={ORIENTATION} confidence={87} />,
      );

      expect(screen.getByTestId("home-hero-sample-bar")).toHaveStyle({
        width: "87%",
      });
      expect(screen.getByText("87%")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("87% pewności")).toHaveClass("sr-only");
    });

    it("is announced as an example, with no visible label", () => {
      renderWithI18n(
        <HomeHeroSample orientation={ORIENTATION} confidence={87} />,
      );

      expect(
        screen.getByRole("figure", { name: "Przykładowy wynik" }),
      ).toBeInTheDocument();
      expect(screen.queryByText("Przykładowy wynik")).not.toBeInTheDocument();
    });
  });

  describe("given a confidence outside 0-100", () => {
    it("keeps the bar within its track", () => {
      renderWithI18n(
        <HomeHeroSample orientation={ORIENTATION} confidence={120.4} />,
      );

      expect(screen.getByTestId("home-hero-sample-bar")).toHaveStyle({
        width: "100%",
      });
    });
  });
});
