import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { HomePressEntry } from "@/types/home";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomePressCard } from "./HomePressCard";

const ARTICLE: HomePressEntry = {
  outlet: "Do Rzeczy",
  logoUrl: "/do-rzeczy.png",
  headline:
    "Oni nie czekają. Młodzi stworzyli najpopularniejsze narzędzie wyborcze w Polsce",
  date: "2025-05-13",
  url: "https://dorzeczy.pl/kraj/726312/article.html",
  kind: "article",
};

describe("<HomePressCard />", () => {
  describe("given an article", () => {
    it("is one link to the article that opens in a new tab, named by all it shows", () => {
      renderWithI18n(<HomePressCard entry={ARTICLE} />);

      const link = screen.getByRole("link", {
        // The date, the headline and the outlet, in the order they show.
        name: /^13\.05\.2025.*Oni nie czekają.*Do Rzeczy.*\(otwiera się w nowej karcie\)$/,
      });

      expect(link).toHaveAttribute("href", ARTICLE.url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("shows the headline in at most three lines and the outlet under it", () => {
      renderWithI18n(<HomePressCard entry={ARTICLE} />);

      expect(screen.getByText(ARTICLE.headline)).toHaveClass("line-clamp-3");
      expect(screen.getByText("Do Rzeczy")).toBeInTheDocument();
    });

    it("shows the date in digits as a machine-readable time", () => {
      renderWithI18n(<HomePressCard entry={ARTICLE} />);

      expect(screen.getByText("13.05.2025")).toHaveAttribute(
        "datetime",
        "2025-05-13",
      );
    });

    it("shows the outlet's logo as decoration, loaded when it is near", () => {
      const { container } = renderWithI18n(<HomePressCard entry={ARTICLE} />);
      const logo = container.querySelector("img");

      expect(logo).toHaveAttribute("src", "/do-rzeczy.png");
      expect(logo).toHaveAttribute("alt", "");
      expect(logo).toHaveAttribute("loading", "lazy");
    });
  });

  describe("given an outlet without a logo file", () => {
    it("shows no picture, the outlet named under the headline", () => {
      const { container } = renderWithI18n(
        <HomePressCard
          entry={{ ...ARTICLE, outlet: "Antyweb", logoUrl: undefined }}
        />,
      );

      expect(container.querySelector("img")).toBeNull();
      expect(screen.getByText("Antyweb")).toBeInTheDocument();
    });
  });

  describe("given a video", () => {
    it("says it is a video next to the outlet and in the link's name", () => {
      renderWithI18n(
        <HomePressCard
          entry={{ ...ARTICLE, outlet: "Zgrzyt", kind: "video" }}
        />,
      );

      expect(screen.getByText("Zgrzyt · wideo")).toBeInTheDocument();
      expect(
        screen.getByRole("link", {
          name: /Zgrzyt · wideo.*\(otwiera się w nowej karcie\)$/,
        }),
      ).toBeInTheDocument();
    });
  });
});
